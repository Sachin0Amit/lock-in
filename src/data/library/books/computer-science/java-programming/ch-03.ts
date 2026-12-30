import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Java Programming - chapter 3 "Objects and Classes" (whole-chapter
 * 4-of-4: CS RUN 48, 2026-12-10). The pins engine ALL GREEN 49/49 before
 * any prose: the roster becomes objects (class Member with 6 fields name
 * age city tier fee km, the roster Asha 34 Pune G 2,400 412 / Bala 28
 * Nashik T 1,800 265 / Chetan 41 Pune M 2,000 388 / Divya 25 Delhi T
 * 1,800 154 / Esha 31 Delhi G 2,400 301; class Trail name/altitude/fee
 * with Kalsubai 1,646 m fee 500 / Harishchandragad 1,422 m fee 450 /
 * Rajgad 1,318 m fee 400). The constructor census (three constructors
 * with this(...) chaining, the initialization ladder static once ->
 * instance fields -> body, the static counter reaching 5, static
 * factories named from Effective Java item 1, encapsulation, the null
 * reference and NPE, the toString discipline); equals and hashCode
 * PROVED inseparable on the HashSet census (the 5 equals laws + the
 * hashCode law; 1 entry with the override, 2 without - the identity-hash
 * bucket separation, the contains() lie, EJ items 10-11); and records
 * with the package census (the record's 6 generated artifacts, the
 * compact constructor, package stc.roster, the 4 access levels, the JAR
 * and javadoc walks, the 8-object closing census). The palette is the
 * DLD slate scheme - the library-wide standard since 2284c81f.)
 *
 * PROVENANCE: ground = cs-jav-cj12e (Horstmann, Core Java 12e vol 1
 * ch.4 'Objects and Classes' + ch.5 §5.2 Object the cosmic superclass -
 * the jav-src extracts) + cs-jav-ej3e (Bloch, Effective Java 3e items
 * 1-11 - static factories, builders, equals, hashCode). STUDY-NEVER-
 * REPRODUCE absolute: every class, roster, program, output, figure,
 * quiz item and exercise below is OUR OWN, engine-pinned in
 * scripts/pins_jav3.py and closed per-lesson by the Z census
 * (verify-cs-jav-ch03.ts).
 */
// ---------------------------------------------------------------------------
// seat 31 part part-jav31-a.ts
// ---------------------------------------------------------------------------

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
    text: 'Chapter 2 priced every roster column with a type. It walked the members through decisions. It spelled their names as strings. It lined their rows into arrays. But here is the problem that stayed all season. The club kept a member as five loose facts — an age here, a fee there — held together only by the good faith of whoever wrote the loop. This chapter merges the whole row into one thing a program can carry around. And lesson 3.1 owns the moment of birth: how a description of a shape becomes five living roster members. That moment has a name every Java programmer says daily. It is the **constructor** — the birth ritual of an object, the code that runs while it is being born. This lesson takes a full census of the doors the club’s Member class offers. Ready to go count them?',
  },
  {
    kind: 'para',
    text: 'Picture the club’s paperwork shelf first. One blank form sits on it, printed once, with a box for every fact. That blank form is the **class** — a blueprint: a named description of a shape, saying which fields exist and which methods work on them. Now picture the filled forms, one per member. Each filled sheet is an **object** — one constructed thing built from that shape. An object is also called an **instance**; the two words mean the same thing. So the club’s own paperwork says it best: the class is the blank census form printed once, and the objects are the filled forms, one per member. The class Member describes six **instance fields** — fields that live inside one object, one per roster column. The name and city fields are String references. The age, fee and km fields are int values. The tier field is a single char letter. Declare the class once, then construct from it freely. The 2026 roster is five objects of the one class Member. Every future joiner will be another object of the same shape. One blank master; as many filled sheets as the club needs.',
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
    text: 'Walk the six fields as ch. 2 priced them. The type census survives the move into a class unchanged. Where does each field live? The name and city fields are references. A Member object does not contain its name. It contains a reference that names a String object living elsewhere on the heap. The age, fee and km fields are int values. The numbers 34, 2,400 and 412 sit inside the object itself, in the value world. The tier field is a char — one letter. G for guide. T for trekker. M for maintenance. A single code unit from a three-letter alphabet. So ch. 2’s two worlds echo inside every object. Reference fields hold addresses. Primitive fields hold values. An object is an honest container that mixes both kinds. The old law did not retire; it just got a bigger house.',
  },
  {
    kind: 'para',
    text: 'The object itself is reached exactly the way ch. 2 reached every object: through a reference. Try a tiny scene. At the club desk someone says Member m;. Did that make a member? No. It made a variable that can name one — a label with nothing stuck on it yet. Until something is constructed, it names nothing at all. Now the same breath: the expression new Member(...) does two things at once. It allocates a fresh object on the heap. Then it runs the matching constructor to fill the object’s fields. And the value of the whole expression is a reference to the newborn object. Assign that reference — Member asha = new Member(...) — and the variable names the object. Copy it — Member alias = asha — and something quiet happens. Two variables now name one object. Why? Because assignment copies the reference, never the object. That is the string world of ch. 2 keeping its promise, one more time.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Class',
        def: 'A named blueprint that bundles fields and the methods that operate on them. In Java every piece of code lives inside some class. The class describes the shape — never the individual facts. One blank form, printed once, and every filled sheet copies its shape.',
      },
      {
        term: 'Object (instance)',
        def: 'One constructed thing built from a class’s shape. Also called an instance — the two words mean the same. The 2026 roster is five objects of the one class Member. Each carries its own copy of the six instance fields.',
      },
      {
        term: 'Instance field',
        def: 'A field declared in the class but holding its value inside one object. Every object of the class carries its own six. Asha’s fee and Bala’s fee live in different objects. They never touch. Two filled forms, two separate fee boxes.',
      },
      {
        term: 'State',
        def: 'The current values of an object’s instance fields. State is set at construction. Afterwards it changes only through the object’s methods — never spontaneously, never on its own.',
      },
      {
        term: 'Constructor',
        def: 'The birth ritual of an object: a block declared with the class’s own name, no return type, invoked only in combination with new. Its one job is to leave every instance field holding an honest starting value — born finished, never half-enrolled, never half-paid.',
      },
      {
        term: 'new operator',
        def: 'The stamp: it allocates a fresh object on the heap and runs the matching constructor. The value of the whole expression is a reference to the newborn object. new never returns the object itself — only its address. The stamp comes down; a reference comes back.',
      },
      {
        term: 'Constructor census',
        def: 'The count and classification of the constructors a class offers — which doors exist, which arguments each takes, and where every door’s work actually happens. This lesson is that census, taken door by door.',
      },
    ],
  },
  {
    kind: 'figure',
    caption: 'The blueprint and its instances. One class Member — the blueprint — carries the six instance fields as a shape. The new operator stamps five objects of that one class, one per roster member. Each object carries its own six values. The bottom strip states the law this lesson keeps returning to: one class, many objects, and a Member variable holds a reference to a heap object. Say the law once more, slowly — the label never holds the thing, only its address.',
    svg: jav31BlueprintSvg(),
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Two shelves, one idea — the ideas live on one shelf, the Java lives here',
    text: 'Where do the big ideas live? On another shelf. The Object-Oriented Programming volume owns the IDEAS — what a class is, what an object is, why **encapsulation** (data kept safe behind the class’s own methods) matters as a design principle. Cross-reference it for the concepts. This chapter owns the Java of them — the keywords, the braces, the constructor census, the exact rules the compiler enforces. And ch. 2’s two-worlds law is the ground everything here stands on. Every reference field inside an object is a line to another heap object. Every primitive field is a value in place. Is an object a departure from that law? No. It is the law’s biggest customer — two reference fields and four value fields in every Member.',
  },
  {
    kind: 'algorithm',
    title: 'The Member class — the shape, drawn before any member exists',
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
    note: 'The private markers are there from the very start — the honest form. The final section of this lesson prices exactly why they must be there. And Ch. 1’s file census still governs. The public class lives in Member.java and compiles to Member.class. One blueprint per file, one file per public class. The old laws do not retire; they keep working quietly.',
  },
  {
    kind: 'para',
    text: 'Six fields declared. Zero members alive. The skeleton compiles — but no object exists anywhere in the program. Why? A class declaration describes. Only construction produces. The blank form on the shelf is not a member. The club needs the moment the pen moves. That moment is the constructor’s entire job: set every instance field to an honest starting state. The object must be born finished — never half-enrolled, never half-paid. Java gives the club three ways to ask for that moment. The constructor census begins now.',
  },
  {
    kind: 'heading',
    text: 'The constructor census: three doors into one room',
  },
  {
    kind: 'para',
    text: 'How do you recognise a constructor? It is easy to recognise — and easy to get wrong. Look at its name first. It is the class name: Member. Now look for a return type. There is none. Not void — nothing at all. It is invoked only in combination with the new operator, never on an existing object. Its parameter list is chosen from the facts at hand. The club’s full door takes all six facts: new Member("Asha", 34, "Pune", \'G\', 2400, 412). Read the call like a sentence. The name Asha. The age 34. The city Pune. The tier letter G. The fee 2,400. The 412 logged kilometres. Six assignments later, Asha’s object is born complete. One door, every fact — the renewal form of the census.',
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
    note: 'The this keyword names the implicit parameter — the object being constructed. So this.name is the field, while the bare name is the parameter. And beware the tempting shortcut name = name. That would assign the parameter to itself — a silent no-op the compiler cannot flag. The pen would move; nothing would happen.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The four constructor facts every exam asks',
    text: 'Exams adore these questions. AP CS A and the OCA/OCP registers both drill the recognition drill. Recite the four facts with me. First: the constructor’s name equals the class name — always, no exceptions. Second: it has no return type. Write public void Member(...) and you have declared an ordinary METHOD that happens to share the class’s name — a classic trap. Third: it is always invoked with new. Fourth: a constructor cannot be applied to an existing object to reset it. asha.Member(...) is a compile-time error, because construction happens once, at birth. All four facts are standing multiple-choice material. The void trap is the one people miss under pressure — say it to yourself twice.',
  },
  {
    kind: 'para',
    text: 'Why three doors rather than one? Look at how the club’s paperwork arrives — in three shapes. The renewal form carries all six facts. The full door serves it. The newcomer form carries three: name, age and city. Think of Farid here. He has paid nothing yet. He has walked nothing yet. So his honest defaults are fee 0, km 0, and the trekker tier letter T — a trekker until the committee promotes him. The blank census form carries nothing at all. Its placeholder name is Newcomer. Its age is the club’s minimum joining age, 18. Its city is the home city, Pune. Then come the same newcomer defaults. Three real situations. Three constructors. One class. Java calls this **overloading** — one name, several parameter lists — and the constructor census is the club’s first act of design.',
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
    note: 'One rule here is absolute: a this(...) call must be the FIRST statement of the constructor. Why? Order. The chained constructor finishes the birth before the caller adds anything. The 6-arg body is the one room where all six fields are assigned. The 3-arg inserts the newcomer defaults and delegates. The no-arg delegates again. Handshakes all the way down — and every handshake ends at the same desk.',
  },
  {
    kind: 'para',
    text: 'Watch the novice first. The novice writes three constructors as three unrelated rituals. And quietly, the newcomer defaults get written twice — once in each of two bodies. The craft answer is the chain above. The 3-arg door’s single statement is this(...), carrying the newcomer facts plus the honest defaults, so it CALLS the 6-arg door. The no-arg door chains through the 3-arg. One room — the 6-arg body — holds all six assignments. No default is ever written twice. Now imagine the committee someday changes the newcomer tier. How many lines change? Exactly one. That is the pinned law of the census: one initialization path, never duplicated.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Build the roster through all three doors — and predict every field first',
    steps: [
      'Take the paperwork door by door. The five renewals carry every fact, so each walks the full door. For Asha, the call supplies six arguments — the name Asha, age 34, city Pune, tier letter G, fee 2,400 and km 412 — and the one room assigns all six fields, in order. One door, six facts, no guessing anywhere.',
      'So, predict Asha before running anything. Her object is born with name Asha, age 34, city Pune, tier G, fee 2,400 and km 412. Six assignments. One construction. No defaults consulted. No surprises possible.',
      'Now, Farid walks the newcomer door. new Member("Farid", 26, "Pune") supplies the three facts he actually has. The chain inserts the honest defaults — the trekker tier letter, fee 0, km 0. Nothing collected. Nothing walked. And the program does not pretend otherwise. Honest zeros, honestly earned.',
      'Check the blank form next. The no-arg door chains through the newcomer door with the placeholder facts — Newcomer, 18, Pune — and inherits the same newcomer defaults. So every one of the six fields is still predictable before the program runs. Even the emptiest form is no mystery.',
      'Hence the census holds through the object world. The five renewals carry fees 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 rupees — the ch. 2 fee pin riding the constructors, unchanged. Farid’s honest 0 and the blank form’s 0 add nothing to it. The arithmetic does not bend for the object world.',
    ],
    answer: 'Asha is born 34, Pune, G, fee 2,400, km 412. Farid is born a Pune trekker with fee 0 and km 0. The blank form is Newcomer, 18, Pune, with the same newcomer defaults. And the five roster fees total 10,400 rupees — the pin held, through the whole object world.',
  },
  {
    kind: 'equation',
    latex: '2400 + 1800 + 2000 + 1800 + 2400 = 10400',
    note: 'The fee census rides the constructors. The five renewal doors carry the same five fees ch. 2 totalled, and the sum is the same 10,400. The arithmetic does not care that objects now hold it. Paper or heap, five honest fees still add to one honest total.',
  },
  {
    kind: 'table',
    caption: 'The three doors of the constructor census, and the state each one produces. Read a row, predict a birth — every field is settled before the program runs.',
    head: ['Door', 'The call', 'The state produced'],
    rows: [
      ['the full form', 'new Member with six arguments — Asha, 34, Pune, G, 2,400, 412', 'Asha · 34 · Pune · G · fee 2,400 · km 412'],
      ['the newcomer form', 'new Member with three arguments — Farid, 26, Pune', 'Farid · 26 · Pune · T · fee 0 · km 0'],
      ['the blank form', 'new Member with no arguments', 'Newcomer · 18 · Pune · T · fee 0 · km 0'],
    ],
  },
  {
    kind: 'para',
    text: 'Every construction, whatever door it enters, ends in the same room. Now the next questions belong to the compiler. Three constructors share one name. When a call arrives, how does the compiler choose among them? And here is a small mystery. What became of the free constructor the compiler used to hand out, back before the club declared its first door? The first question is **overloading resolution** — the choosing — and the **signature**, the name-plus-types list that decides it. The second is the honest trap that has caught every Java programmer at least once. Both answers, and the whole ladder a construction climbs, wait just ahead. Keep walking.',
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
    text: 'The compiler’s side of the census comes first. Three doors share one name. So when a call arrives, the compiler must choose among them — a process called overloading resolution. The mechanism is honest bookkeeping. Match the argument list, value by value, against each constructor’s parameter list. Pick the door that fits. The matching is described by the signature — a method’s signature is its name plus its parameter types, in order, and nothing else. Try the call new Member("Farid", 26, "Pune"). It offers a String, an int and a String. So it matches the three-parameter signature and no other. Six arguments would match the full door. None matches the no-arg door exactly. One key, one lock — that is the whole game.',
  },
  {
    kind: 'table',
    caption: 'The signature census of Member — three doors, three signatures, one shared name. And remember: a return type is no part of a signature, and constructors have none anyway.',
    head: ['Door', 'Signature', 'Serves'],
    rows: [
      ['the full form', 'Member(String, int, String, char, int, int)', 'the renewal — all six facts'],
      ['the newcomer form', 'Member(String, int, String)', 'name, age, city — honest defaults for the rest'],
      ['the blank form', 'Member()', 'the placeholder census form'],
    ],
  },
  {
    kind: 'para',
    text: 'Now watch the resolution fail — failure is instructive here. The call new Member("Farid", 26) offers two arguments. But no door offers a two-parameter signature. The compile stops right there, and the compiler reports that no constructor matches the given types. Two equally good matches would stop the compile just as firmly. The compiler refuses to guess between doors — a fair referee, but a firm one. And here is a signature fact worth pinning. Parameter NAMES are not part of the signature. So two constructors that differ only in what they call their parameters do not differ at all. Only the types, in order, distinguish doors. (String, int, String) and (String, String, int) are different signatures, even though they involve the same three types. Order is part of the key.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The signature traps the registers plant',
    text: 'OCA and OCP questions love one recognition drill: which constructor does THIS call invoke? Recite the signature law before answering. Name plus parameter types, in order — and the return type is not part of it. Now the planted traps, one at a time. Trap one: two same-signature constructors differing only in parameter names — the compiler rejects them as duplicates. Trap two: a call with a missing or extra argument — it matches nothing. Trap three: the void trap from the previous section — public void Member(...) is not a constructor at all, so it never enters the census. AP CS A asks the same drill in its class-and-object units. Match the call to the header — types first, names never.',
  },
  {
    kind: 'para',
    text: 'Now for the honest trap of the whole subject: the vanishing default constructor. Here is the gift first. A class that declares NO constructor at all receives one from the compiler, free of charge. It is a no-argument constructor, and it sets every field to the language defaults: numbers to 0, booleans to false, references to **null** — the word for a reference that names no object at all. But the gift is conditional in the strictest way. The moment you declare any constructor of your own — the full door, say — the free one vanishes. Gone. The club lived this trap. Their first draft declared only the 6-arg door. That very afternoon, the enrolment desk’s blank-form line, new Member(), stopped compiling. The remedy is the census’s third door: the club declares its own no-arg constructor, and the blank form works again. Gift given, gift withdrawn, gift rebuilt by hand.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The free constructor vanishes — and the invisible defaults stay',
    text: 'Two cautions travel together — hold one in each hand. First: the free no-arg constructor exists ONLY while the class declares no constructor at all. One declaration of your own withdraws the gift entirely, and new ClassName() becomes a compile-time error. Second: even when defaults exist — the free ones, or a forgotten assignment in your own body — relying on them is poor practice. A field initialized invisibly to 0, false or null makes every reader of the code do mental archaeology. What did this zero mean? Who set it? When? The club’s rule is stricter and simpler: every field assigned on every path. The one room guarantees that. And here is the last distinction, one the exams also ask. Fields always get defaults. Local variables never do — a local must be explicitly initialized before use. The blank box gets a default; the empty hand gets nothing. In five-year-old words: the free rule exists only while you write none of your own. Write one, and the free rule disappears. Boxes always start with a value inside. Empty hands start with nothing — you must fill them yourself.',
  },
  {
    kind: 'table',
    caption: 'The field-default census — what an unassigned field quietly holds. And a reminder that stings: local variables obey none of this. They must be initialized before use, or the compile fails.',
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
    text: 'Where does initialization actually happen? Java offers three places, and the ladder pins their order. Climb it slowly with me. Rung one: **static** field initializers and static blocks — static means class-level, one copy for the whole class. These run ONCE per class, when the class is first loaded, before any object exists. Rung two: instance field initializers — these run for EVERY object, in declaration order, after every field has taken its language default. Rung three: the constructor body — every object again. And one rule glues the census to the ladder. A construction that begins with this(...) runs the chained constructor FIRST, with the arguments supplied. Watch Farid climb. His 3-arg door hands its newcomer facts to the 6-arg room. The room walks rungs two and three on the object’s behalf. Only after the room finishes does the caller’s own body run — and the 3-arg body is empty. The ladder never varies: once, then every time, then the room.',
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
    note: 'One increment line, placed in the one room, counts every construction from every door. Now try a thought experiment. Move it to the 3-arg body instead. What happens? The full door would dodge the count — and that is exactly why the census keeps one room. One counter, one room, no dodging.',
  },
  {
    kind: 'para',
    text: 'The static counter deserves its own reading, because it is the chapter’s first class-level field. The line private static int count = 0 declares ONE copy. That copy belongs to the class, not to any object. It is not present inside any of the five roster objects. It exists even when no object does — the way Math.PI and System.out exist before any program constructs anything. The class owns the tally; the members just pass by. Because count++ lives in the one room, every door pays it. The 3-arg chains into the room. The no-arg chains through the 3-arg into the room. No construction can dodge the line. So the pinned census falls out. Construct the five roster members, and Member.count == 5 — five increments on one shared field, read through the class name, never through an object.',
  },
  {
    kind: 'figure',
    caption: 'The initialization ladder, drawn. Rung 1 — static field initializers and static blocks — runs once per class, at first load, setting the shared counter to 0. Rung 2 — the language defaults, then instance field initializers in declaration order — runs for every object: city = Pune before any body. Rung 3 — the one room — assigns all six fields and increments the counter. The witness panel walks one construction of Divya, step by step. And the census: five constructions leave Member.count at 5. The climb never changes; only the climber does.',
    svg: jav31LadderSvg(),
  },
  {
    kind: 'para',
    text: 'Rung two’s witness is one small line: private String city = "Pune";. Every object, before any body runs, gets its city field set to Pune. The room then overwrites it for Divya and Esha, whose Delhi arrives as a constructor argument. So why want a rung two at all? Because when every constructor needs the same initial value, the initializer states it once — at the declaration, right where the field itself is described. That is the honest alternative to writing the same assignment into every door. The club keeps exactly one instance initializer. Everything else the club needs to say about a newborn member is said in the room. The three rungs are not in competition. They are a division of labour. And knowing which rung a line belongs to? That is half of reading anyone else’s class.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Why the keyword is static — a holdover with three past lives',
    text: 'Why is the word static, of all words? History. The word arrived in C meaning "stays put": a local variable that survives between calls to its block. C then reused it for a second, unrelated job — globals and functions invisible outside their file. And C++ reused it again for a third: members that belong to a class but to no object of it. Java kept the keyword with only that third meaning. That is why "static" feels meaningless here. What Java wants to say is simply CLASS-LEVEL — and some object-oriented languages indeed call these class fields. So when you read static in Java, translate it on sight: one copy, at class level, shared. An old word, quietly doing its third job.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Climb the ladder on one construction — counter in hand',
    steps: [
      'Take the program’s first construction to be Divya’s renewal — new Member("Divya", 25, "Delhi", T, 1800, 154) — and note one quiet fact: the class has never been loaded before this moment. This is the very first step onto the ladder.',
      'So, rung 1 fires exactly once, right now. The class loads. The static initializer sets count = 0. The static block prints its "class loaded" line. That line will never appear again — this is the only time.',
      'Now, rungs 2 and 3 run for Divya’s object. Every field first takes its language default. Then the city initializer sets "Pune". Then the room gets to work: name Divya, age 25, city Delhi — overwriting the initializer — tier T, fee 1,800, km 154. And finally count++ lifts the shared counter from 0 to 1.',
      'Check the census against the roster. The other four members’ constructions each repeat rungs 2 and 3 — four more increments, 2, 3, 4, 5. And rung 1? It never runs again. Once means once.',
      'Hence the pinned verdict. After constructing the five roster members, Member.count == 5 — one class-level copy, five increments. And a sixth construction, Farid’s, would take it to 6 — one step past the census. Count on your fingers if you like; the counter never lies.',
    ],
    answer: 'One construction costs: one class load (rung 1, once ever), one pass of defaults-plus-initializers (rung 2), one pass of the body (rung 3). Five constructions leave Member.count == 5. Farid’s would make it 6.',
  },
  {
    kind: 'table',
    caption: 'The ladder census — when each rung runs, what it runs, and the Member witness, all on one page.',
    head: ['Rung', 'When it runs', 'What runs', 'The Member witness'],
    rows: [
      ['1 · static', 'once per class, at first load', 'static field initializers + static blocks, in order', 'count = 0 · the "class loaded" line'],
      ['2 · instance fields', 'every object', 'language defaults, then field initializers, in order', 'city = "Pune" before any body'],
      ['3 · constructor body', 'every object', 'the one room — all six assignments, then count++', 'Divya: 25, Delhi, T, 1,800, 154 · count 0 → 1'],
    ],
  },
  {
    kind: 'para',
    text: 'Predict-the-output questions turn the ladder into a standing exam format. So walk one program aloud, before the exercises do it for you. The ladder-annotated class prints "class loaded" from its static block, and "born: " plus the name from the room. Now the program: a main method constructs Divya first, then Asha, then prints Member.count. What does the console say? Four lines. The class-load line arrives with the FIRST construction — and never again. The two birth lines arrive with each body. And the counter reports 2 — two increments on the one shared copy. The trap is believing the static block re-runs per object. It does not. The table below is the whole proof.',
  },
  {
    kind: 'table',
    caption: 'The console census of the two-construction program — every line, and the rung that printed it. Read them together; the ladder stands still, visible.',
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
    text: 'The OCA register’s favourite drill pairs with the ladder. Here it is. A static method has no this parameter — it does not operate on an object. So it may read and write static fields, but never instance fields, which exist only inside objects. Calling a static method through an object reference is legal but misleading — which is why the house style writes Member.count and Math.pow, never asha.count. AP CS A asks the same census from the other side. Static members belong to the class — one copy. Instance members belong to each object — one copy apiece. Five roster members, five age fields, one count field. That arithmetic is the whole distinction. Count the copies, and the question answers itself.',
  },
  {
    kind: 'para',
    text: 'The census and the ladder together are the entire story of new. Three doors, resolved by signature. One room, where the work happens. A fixed order of initialization that no construction can reorder. Now the craft literature asks an uncomfortable question. Should the club be handing out objects through constructors at all? Look closely. A constructor cannot even say what it builds. Its name is frozen at the class name. A second door with the same signature is illegal. The factory door answers that — and beyond it waits the builder, for the day the parameter list grows long. Both wait in the next section. So does the wall the club builds around its fee field. Three good things are coming.',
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
    text: 'Fix the whole constructor census in one plate before this section prices its alternative. Three doors stand side by side. The full form carries six arguments. The newcomer form carries three. The blank form carries none. Now follow each door to the room. The full door enters directly. The newcomer door enters through a single this(...) call that inserts the honest defaults. The blank door chains through the newcomer door, and onward into the same room. The room itself is the 6-arg body — the only place all six fields are assigned, and the home of the shared counter’s one increment. Every door ends there. No door duplicates a single assignment. One room, three hallways, zero wasted lines.',
  },
  {
    kind: 'figure',
    caption: 'The constructor census, drawn as a house. Door 1 — the full form — enters the one room directly, six arguments in hand. Door 2 — the newcomer form — chains with this(...), inserting the trekker tier letter and zeros for fee and km. Door 3 — the blank form — chains through door 2 with the placeholder facts. And the one room holds all six assignments and the counter’s increment. One initialization path, never duplicated — every hallway ends at the same desk.',
    svg: jav31CensusSvg(),
  },
  {
    kind: 'heading',
    text: 'Static factories: naming what gets built',
  },
  {
    kind: 'para',
    text: 'A constructor has one naming problem it can never solve. Its name is frozen at the class name. So a call can say THAT a Trail is being built — but never WHICH Trail, or from what. The club met the escape already. Ch. 2’s date work used LocalDate.now() and LocalDate.of(1999, 12, 31) to obtain objects, with no new in sight. That shape is the **static factory** — a static method that returns an instance of the class. The craft counsel prices it seriously: consider static factory methods instead of, or alongside, public constructors. The club’s trail registry is the natural place to try it. Trail.of("Kalsubai", 1646) names what it builds — where a second constructor never could. The name finally says the thing.',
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
    note: 'The factory is a static method — no this, no implicit parameter — that hands back an instance. And note what did NOT change: construction itself. The factory DELEGATES to the constructor. What changed is the calling side, where of now says what the call means. Same room inside; a friendlier name on the doorbell.',
  },
  {
    kind: 'table',
    caption: 'The factory-name census — the conventional names, and what each one promises. The full list runs longer in the craft literature; these three carry most clubs’ weight.',
    head: ['Name', 'Promises', 'The club’s witness'],
    rows: [
      ['from', 'a type-conversion — one parameter, converted into this type', 'from a saved ledger line, parsed into a Trail'],
      ['of', 'an aggregation — several parameters, combined into this type', 'of("Kalsubai", 1646) — the trail registry call'],
      ['valueOf', 'the verbose twin of from and of', 'valueOf — the same call, spelled out for tradition'],
    ],
  },
  {
    kind: 'para',
    text: 'The wins are priced one at a time. Win one: naming. A class can have only ONE constructor with a given signature. Programmers who need two same-shaped doors resort to swapping parameter order — which no caller can ever remember. The craft counsel calls that out as a trap, and the factory answers it: two factories with two names, no collision possible. Win two: instance control. A factory is not required to build a new object each call. Boolean.valueOf never creates anything — it hands back one of two pre-built objects. The club could cache its three standard trails, so that two calls of Trail.of("Kalsubai", 1646) name ONE object. A constructor can never make that guarantee. Combined with new, it always allocates. Win three: return-type freedom. A factory may return an object of a SUBCLASS of its declared type. The formatting classes hand back a specific formatter through a general factory, hiding the implementing class entirely. Three wins, priced honestly.',
  },
  {
    kind: 'para',
    text: 'The costs are honest too. A class without public or protected constructors cannot be subclassed — the factory-only class closes that door. And factories hide in documentation, where constructors stand out. That is precisely why the naming conventions in the table above exist: a known name is a promise you can find. The counsel lands in the middle. Static factories and constructors both have their uses. Understand the trade before reflexively writing public constructors. The club keeps both: the Trail constructor for full control, and the factory for the registry call the ledger actually reads. Two doors, chosen on purpose.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The builder, named now and built in ch. 8 — the day the parameters multiply',
    text: 'One more shape belongs in this census — named here, fully built in ch. 8. It is the **builder**. When does a class need one? When it grows past a handful of parameters — the craft rule of thumb says four or more. Telescoping constructor chains stop scaling there. The honest cure is a static member class whose setter-like methods each return the builder, ending in a build method that produces the object. The club’s itinerary is the standing case. An Itinerary built through its builder — Builder("Kalsubai") first, then .date(...), .seats(...) and .fee(...) one call at a time, each returning the builder, and finally .build(). Every fact is named. Every order is allowed. No comma-counting anywhere. The full pattern — including the immutable objects it protects — is ch. 8’s doorstep. For now, know its name and its reason.',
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
    note: 'The ellipses mark the arguments elided — the shape is the lesson here, not the values. Now compare the telescoping alternative: one constructor, every parameter positional. Swap two same-typed facts there, and you silently produce a wrong-but-compiling call. The builder chain has no such trap — every fact carries its own name.',
  },
  {
    kind: 'para',
    text: 'Factories and constructors both decide who gets objects — and the club’s registry now has both. The next worry is different. What happens AFTER birth? Who may write to an object once it exists? Picture the trouble. A public fee field would let any line in the program rewrite any member’s dues. And the ledger would never know which line lied. The cure is the access boundary, and it closes the lesson. The wall goes up next.',
  },
  {
    kind: 'heading',
    text: 'The access boundary: private fields and honest objects',
  },
  {
    kind: 'para',
    text: 'Encapsulation is the boundary, and its Java recipe is short. Private instance fields. Public **accessor** methods — getters, the little doors that let reads pass. And the constructors that set the fields at birth. What does private mean? Only code inside the class itself may mention a field by its name. Everything else must knock at a method. Now price the alternative honestly. Were fee public, one rogue line — asha.fee = 0 — would erase Asha’s 2,400 in a single assignment. The fee census would read 8,000 instead of 10,400. No gate. No check. No clue which of a thousand lines wrote it. With fee private and a getFee() accessor, reads pass at the door and return the honest 2,400. The only legitimate writers are the one room, and any **mutator** — a method that changes state — the club deliberately writes. And a mutator can check its argument before assigning. A bare public field never can. That is the whole case for the wall.',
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
    note: 'The getters are accessors — they read state without changing it. A mutator, if the club ever writes one, is a method that changes state. And the mutator is where argument checking lives. A setFee that rejects negatives turns corruption into a refused call at the gate. The wall does not forbid change — it just asks who is knocking.',
  },
  {
    kind: 'para',
    text: 'The **null reference** — a reference that names no object — is the boundary’s failure mode. Picture an empty name tag. A Member variable that has not been constructed yet holds null. It names no object. Now call any method on it — pending.getFee() — and the program throws **NullPointerException** at run time. Walk the little sequence once. Member pending; declares a variable that names nothing. Then pending.getFee() fails at the call itself, because there is no object to receive it. Why is this a run-time exception, not a compile error? Because the compiler cannot, in general, know whether a variable names an object. Since Java 17, the message helpfully names the variable or method that was null, which narrows the hunt. The disciplines are two. Construct before use. And when a constructor accepts reference arguments, reject null at the gate — Objects.requireNonNull(name, "The name cannot be null") fails at the door with a message, instead of letting null seep into the object and fail later, far from the cause.',
  },
  {
    kind: 'para',
    text: 'Printing closes the census. Every class inherits from Object. Object’s **toString** — the method the printer asks for the words — prints the class name, an at-sign, and the object’s identity hash code in hexadecimal. For one Member, that reads Member@1b6d3586. What is that trailing hex? The **identity hash** — a label unique to the object for its lifetime, though not its memory address. And it tells the ledger nothing worth knowing. The honest override in the code above returns "Asha (G, Pune, 412 km)" — name, tier, city, km. That is the form a human reads in one glance. The discipline generalises. Every class the club prints gets a toString that says what the object IS. The default inherited form only says that an object EXISTS. Which would you rather read?',
  },
  {
    kind: 'table',
    caption: 'The printing census — the same object, printed before and after the override. Same Asha, two very different lines.',
    head: ['The call', 'Prints', 'Why'],
    rows: [
      ['println(asha) — no override', 'Member@1b6d3586', 'Object’s default: class name, at-sign, identity hash in hex'],
      ['println(asha) — with the override', 'Asha (G, Pune, 412 km)', 'the honest form: name, tier, city, km — state, not existence'],
    ],
  },
  {
    kind: 'para',
    text: 'The chapter’s doorstep is now visible. Try it yourself. Build two trails from the same facts — new Trail("Kalsubai", 1646, 500) twice — and two objects exist, at two addresses. The test t1 == t2 compares references. It reads false, however identical the contents. So are they EQUAL? The == operator cannot say. That question belongs to equals — and equals drags hashCode with it. The HashSet proof, the two-bucket bug, and the whole identity-versus-equality craft wait in lesson 3.2. The DBMS shelf walks the same divide in its key/identity work. A primary key NAMES a row. Equality of contents is a separate question entirely. Two worlds, one distinction — and the objects chapter owns its Java half.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The collected OCA lens for this lesson',
    text: 'Three question families ride everything above. Family one: the constructor-order predict-the-output. Walk the ladder aloud — static once, instance initializers, body — and remember that a this(...) construction runs the chained constructor first. Family two: the static-versus-instance trivia. One copy at class level, against one copy per object — and a static method has no this, so it never touches instance fields. Family three: the default-constructor trap. The free no-arg exists only in a class with no declared constructors; one declaration withdraws it. AP CS A asks the same census in its class-and-object units. The shapes differ; the laws do not.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club’s first draft of Member declares exactly one constructor — the full 6-arg door. What happens when the enrolment desk runs new Member()? Think about the compiler’s free gift before you answer.',
        options: [
          'It compiles and runs: the compiler always supplies a no-argument constructor, whatever else the class declares.',
          'It compiles and runs, with every field at the language defaults — name null, age 0, fee 0, km 0.',
          'It compiles but throws NullPointerException at run time, because the object was built without a constructor.',
          'It does not compile: the free no-argument constructor exists only while a class declares no constructor at all, and declaring the 6-arg door made it vanish.',
          'It compiles and runs the 3-arg constructor instead, quietly passing null and 0 for the missing facts.',
        ],
        answer: 3,
        explain: 'Option 3 is the honest trap. The compiler writes the free no-arg constructor only for a class that declares NO constructor. One declaration of your own — any declaration — withdraws the gift. So new Member() finds no matching door, and the compile fails. Option 0 states the law backwards — the gift is conditional, not permanent. Option 1 describes exactly what the FREE constructor would have done — numbers 0, references null. The behaviour is right. But the door no longer exists to produce it. Option 2 invents a run-time failure where the failure is at compile time — the compiler refuses the call before any object exists. Option 4 invents an argument-filling service Java never offers. Overloading resolution never invents missing arguments; the signature must match a declared door.',
      },
      {
        q: 'The club adds a class-level counter — private static int count = 0 — and increments it with one line in the 6-arg body. A program constructs the five roster members through that door. What does Member.count read, and why? Count the copies first, then the increments.',
        options: [
          '5 — count is static, ONE copy shared at class level, and each of the five constructions ran the one room where the increment lives, so five increments from 0 land at 5.',
          '1 — the static field is created when the class loads, so only the first construction writes it; the other four write to their own copies.',
          '4 — the counter increments after the object is handed back, so the last construction’s increment never lands.',
          'The program does not compile — a constructor body may assign instance fields but never a static field.',
          '6 — the counter starts at 1 when the class loads, and five constructions carry it to 6.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned census. A static field is one class-level copy, not present in any object. And because the increment sits in the one room, every construction pays it — five increments from 0 land at 5. Option 1 confuses static with per-object. There are no per-object copies of count. Every construction writes the same single field. Option 2 invents a lost increment — the body completes before the reference is returned, so nothing is dropped. Option 3 states a non-rule: a constructor may freely read and write static fields. The restriction runs the other way — a static METHOD cannot touch instance fields. Option 4 is the off-by-one the id-counter patterns plant. This counter is initialised to 0, and five increments give 5, never 6.',
      },
      {
        q: 'The club writes its 3-arg convenience constructor as a single this(...) statement, supplying the trekker tier letter and honest zeros for fee and km. What does the call new Member("Farid", 26, "Pune") actually do? Follow the chain before you choose.',
        options: [
          'It builds the object directly, assigning the three argument fields and leaving fee and km to Java’s silent field defaults — the six assignments duplicated in the 3-arg body.',
          'It compiles the object half-formed, deferring the tier, fee and km assignments until the first accessor call.',
          'It calls the no-arg constructor first, then runs the 3-arg body over that object.',
          'It is illegal Java — one constructor may never call another.',
          'It calls the 6-arg constructor with the newcomer facts and the honest defaults inserted — so all six fields are assigned on ONE path, in the 6-arg body, with no assignment duplicated anywhere.',
        ],
        answer: 4,
        explain: 'Option 4 is the pinned chain. A constructor whose first statement is this(...) hands its work to the matching constructor of the same class. The 3-arg inserts the honest newcomer defaults and delegates. So the six assignments live in exactly one room. Option 0 describes the duplication the chain exists to prevent — and silent field defaults are no substitute for writing the assignment where a reader can see it. Option 1 invents lazy assignment. Every field is settled when construction ends, not at first read. Option 2 invents a detour through the blank-form door; the chain matches the argument list supplied, which is the 6-arg signature. Option 3 states the law backwards. this(...) chaining is precisely the legal, idiomatic way to share one initialization path. Languages in the C++ family lack it — Java does not.',
      },
      {
        q: 'The club writes Trail.of("Kalsubai", 1646) instead of a second constructor. What does the static factory buy that a constructor cannot? Price the wins, not the spelling.',
        options: [
          'It is the only way to construct an object without the new operator appearing somewhere in the program.',
          'It runs before the class is loaded, so the trail exists before any code does.',
          'It has a NAME — of says what is built — and it need not build a fresh object each call: it may hand back a cached instance, a control over instances no constructor has.',
          'It is required by the compiler whenever a class has three or more fields.',
          'It constructs the object on the stack instead of the heap, making the trail cheaper.',
        ],
        answer: 2,
        explain: 'Option 2 prices the two wins together. Constructors are frozen at the class name — a second same-signature door is impossible without parameter-order tricks — while of names its product. And unlike a constructor, a factory may return a previously built instance, as Boolean.valueOf does, or the club’s cached Kalsubai. That is control over instances. Option 0 overstates. The new operator still does the allocating inside the factory. The caller avoids writing new; the program does not abandon it. Option 1 invents a load-order power — factories run when the class loads, like any static code, never before. Option 3 invents a rule. Factories are a design choice at any field count, and the club’s Member thrives on plain constructors. Option 4 invents a memory promise. All objects live on the heap. A factory changes who hands out objects, not where they live.',
      },
      {
        q: 'The club prints a Member object with System.out.println(asha), before anyone overrides toString. What appears — and what is that trailing hex part?',
        options: [
          'Asha (G, Pune, 412 km) — the honest form, printed by every object automatically.',
          'A compile-time error — println does not accept objects.',
          'The six field values in declaration order, separated by commas.',
          'Member@1b6d3586 — the class name, an at-sign, and the object’s identity hash code rendered in hexadecimal.',
          'A blank line — an object with no toString prints nothing.',
        ],
        answer: 3,
        explain: 'Option 3 is the default inheritance. Every class extends Object, whose toString prints the class name, an at-sign, and the identity hash code in hexadecimal — a stable label for the object’s lifetime, though not its memory address. Option 0 is what the club wrote once it OVERRODE toString. The honest Asha (G, Pune, 412 km) is a deliberate choice, not a default. Option 1 fails because println accepts any object. It quietly calls toString on it — which is exactly why the default form appears at all. Option 2 invents field-aware printing the language never promised. The default toString does not know the fields exist. Option 4 understates the default. Object’s toString always prints something — it simply says nothing honest about the state.',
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
            q: 'Construct the 2026 roster through the full door. Then construct Farid through the newcomer door — new Member("Farid", 26, "Pune"). Then one blank form through the no-arg door. Predict every field of each construction that is not a roster member, and state what the five roster fees total.',
            solution: [
              'Take the doors in turn, and read what each supplies before running anything. The full door assigns every field from its six arguments. The newcomer door supplies the honest defaults — the trekker tier letter, fee 0 and km 0 — through this(...). The blank door supplies the placeholder facts, then inherits the same newcomer defaults. Three doors, one room, all predictable.',
              'So, Farid: name "Farid", age 26, city "Pune", the trekker tier letter, fee 0 and km 0. Honest, because nothing has been collected and nothing walked. The zeros tell the truth.',
              'Now, the blank form. new Member() chains through the newcomer door with the placeholder facts — name "Newcomer", age 18, city "Pune" — and inherits the same defaults. So all six fields are predictable, even for the emptiest form.',
              'Check the roster side. Each of the five renewals walks the full door and is born with the filed facts — Asha 34, Pune, G, 2,400, 412, through to Esha 31, Delhi, G, 2,400, 301. Six assignments each, all in the one room.',
              'Hence the fee census through the object world: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 rupees — the ch. 2 pin held exactly. Farid’s honest 0 and the blank form’s 0 add nothing to it. The arithmetic survived the move into objects.',
            ],
            answer: 'Farid: "Farid", 26, "Pune", trekker tier, fee 0, km 0. Blank form: "Newcomer", 18, "Pune", trekker tier, fee 0, km 0. The five roster fees total 10,400 rupees — the pin rides the constructors unchanged.',
          },
          {
            q: 'A first draft of the club’s TripLog class declares only one constructor: TripLog(int days). (a) What happens when some desk runs new TripLog()? (b) What did the free constructor do, back when the class declared no constructors at all? (c) Write the door that restores the blank form.',
            solution: [
              'Take the draft’s declaration census first. Exactly one constructor, the int door — which means the class is no longer constructor-free. The gift is already gone.',
              'So, (a): new TripLog() does not compile. The compiler’s free no-arg constructor exists only while a class declares no constructor at all. One declaration of your own withdraws the gift.',
              'Now, (b): while the class had no declarations, the free constructor built objects with every field at the language defaults — numbers 0, booleans false, references null.',
              'Check the remedy the club chooses. Declare the no-arg door by hand — TripLog() with an empty body. The blank form is restored as a real door of the census.',
              'Hence the census holds two doors: the int door and the no-arg door. new TripLog() matches the second, and the compile is restored. Trap priced; cure written.',
            ],
            answer: '(a) A compile-time failure — the free no-arg constructor vanished with the first declaration. (b) It set every field to the language defaults: numbers 0, booleans false, references null. (c) Declare TripLog() by hand — the blank-form door, restored.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The club adds private static int count = 0 and increments it in the 6-arg body. A program constructs Asha, Bala, Chetan, Divya and Esha through the full door. Then Farid through the newcomer door. Then one blank form through the no-arg door. (a) Which rung runs once, and when? (b) What does Member.count read at the end? (c) Why can no door dodge the increment?',
            solution: [
              'Take the ladder in order. Rung 1 — static field initializers and static blocks — runs ONCE, when the class is first loaded. Rungs 2 and 3 — the instance field initializers and the constructor body — run for every construction. Once, then every time.',
              'So, rung 1 fires at the first construction, Asha’s, setting the shared count to 0. Each of the five roster constructions then pays rungs 2 and 3, and each body’s increment lifts the one counter: 1, 2, 3, 4, 5.',
              'Now, Farid’s newcomer door. Its single this(...) statement hands control straight to the 6-arg room, so the increment lands again — 6. And the blank form follows the same road through the newcomer door: 7.',
              'Check the arithmetic. Member.count reads 7 — the pinned five-member census, plus two more constructions. Exactly one increment apiece. None lost, none doubled.',
              'Hence no door dodges. The increment lives in the one room every door chains into. A door that bypassed the room would have to duplicate all six assignments elsewhere — the very duplication the census forbids. The room is the toll booth, and every road leads through it.',
            ],
            answer: '(a) Rung 1 — the static initializers — runs once, at class load, triggered by the first construction. (b) 7: five roster increments (the pinned 5) plus Farid and the blank form. (c) Every door chains into the 6-arg body, where the single increment lives.',
            figures: [
              {
                caption: 'The static counter walk. The class-level count — one copy, not present in any object — starts at 0 and takes one increment per construction. The five roster members lift it 0 → 5. Farid plus the blank form carry it to 7. One counter, seven knocks.',
                svg: jav31CounterSvg(),
              },
            ],
          },
          {
            q: 'The fee field is private, with a public getFee() accessor. (a) Why must fee be private? Price the corruption if it were public. (b) What exactly does the boundary let through? (c) Where can the fee still legitimately change?',
            solution: [
              'Take the boundary as a wall. private means the only code that may mention asha.fee by name is code inside the Member class itself. Everything else must knock at a method.',
              'So, (a) the corruption, priced. Were fee public, one rogue line — asha.fee = 0 — would drop the fee census from 10,400 to 8,000 in a single assignment. No gate to refuse it. No clue which of a thousand lines wrote it.',
              'Now, (b) the boundary lets reads pass at the door. ledger.getFee() returns the honest 2,400. The value leaves; the field stays behind the wall.',
              'Check (c): the legitimate writers are the one room — the constructor body — and any mutator the club deliberately writes. A mutator can check its argument before assigning. The boundary forbids unvetted change, not change itself.',
              'Hence the encapsulation census holds — private fields, public accessors, constructors — and the fee census stays 10,400. Every write that could move it had to pass a door the club controls. The wall keeps the honest total standing.',
            ],
            answer: '(a) A public fee admits unvetted writes — one assignment drops the census 10,400 → 8,000. (b) Reads, through getFee(). (c) The constructor body — the one room — and any validating mutator the club writes.',
            figures: [
              {
                caption: 'The access boundary. The private fields sit behind the wall. getFee() is the door reads pass through, returning 2,400. The rogue write asha.fee = 0 is refused at the gate — and the fee census stays 10,400. One wall, one door, one honest ledger.',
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
            q: 'The club gives Trail a static factory — Trail.of("Kalsubai", 1646) builds the Kalsubai trail at its standard fee 500 (Harishchandragad 450, Rajgad 400). (a) Name the two wins the factory prices over a constructor. (b) The club then caches its standard trails, so two calls of Trail.of("Kalsubai", 1646) hand back one object. What would == say, and why? (c) Why could a constructor never make that guarantee?',
            solution: [
              'Take the two wins one at a time. First, naming: the factory’s name, of, says what it builds, where a constructor’s name is frozen at the class name. Second, instance control: a factory need not build a fresh object per call — it may consult a cache.',
              'So, (b) the two calls name ONE object — the cached Kalsubai. And == on references compares addresses. Same address, same object — so the test reads true.',
              'Now, (c): a constructor combined with new ALWAYS allocates a fresh object. Every construction is a new address. So two new Trail(...) expressions are two objects, however identical their fields — and == must read false.',
              'Check the doorstep this opens. That false is lesson 3.2’s opening fact: two trails with identical content are still two objects. And the question a cache cannot answer for arbitrary trails — what EQUALS should mean — is the very next lesson’s business.',
              'Hence the design lesson. Factories and constructors differ in who controls instances. The factory may share; the constructor never can. And the club prices that control deliberately, not by accident.',
            ],
            answer: '(a) Names — of names its product where a constructor cannot; instance control — a factory may return a cached instance. (b) true — both calls name the one cached object, and == compares references. (c) new always allocates: two constructions are two objects, so == reads false.',
          },
          {
            q: 'Predict the output, line by line. Member carries the ladder-annotated census: a static block printing "class loaded", a constructor body ending with count++ and printing "born: " plus the name, and the honest toString. The main method constructs Divya, then Asha, prints both objects, then prints "count: " + Member.count — and finally calls getFee() on a Member variable that was never constructed. Walk the ladder in order.',
            solution: [
              'Take the ladder order first. The static block is rung 1 — it runs ONCE, when the class loads, which the FIRST construction (Divya’s) triggers. So "class loaded" prints before any birth line.',
              'So, the two constructions each print their body line in order — "born: Divya", then "born: Asha". And each body’s increment lifts the one shared counter: 1, then 2.',
              'Now, the two println calls invoke the honest toString on each object — "Divya (T, Delhi, 154 km)" and "Asha (G, Pune, 412 km)". The pinned form — not identity-hash labels like Member@1b6d3586.',
              'Check the counter line: "count: 2". One class-level copy, two increments, read through the class name because no object owns it.',
              'Hence the last line fails at run time. The never-constructed variable holds null — a reference to no object. Calling getFee() on it throws NullPointerException, at the call itself, not at the declaration. The empty label cannot carry a message.',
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

export const blocks32a: Block[] = [
  {
    kind: 'heading',
    text: 'Two trails, one question',
  },
  {
    kind: 'para',
    text: 'Think back to lesson 3.1. The club built its classes. Member got six fields. Trail got three. The constructors chained through this(...). The fields stayed private behind their accessors. All good. But one question was never asked — and the season catalog now forces it. What does it mean for two trails to be the same trail? Here is the scene. Divya keeps the ledger. The same peak reaches her twice in one week. Once it comes from the morning batch. Once it comes from the confirmation email. Can you see the problem? If the catalog cannot tell the second entry from the first, the club books Kalsubai twice. It pays the permit twice. It walks one ridge twice in one season. So the club tries an honest test. It writes the trail down twice, exactly as the two sources describe it. Then it asks the machine: what do you see?',
  },
  {
    kind: 'para',
    text: 'Here is the class, exactly as lesson 3.1 left it. And here are the two entries. The fields are private. The accessors are public. The constructor sets every field. But notice one big silence. Nothing in the class yet has an opinion about equality. That silence is the whole point of this lesson. The opinion must be written. It must be priced. It must be proved. Ready? Let us go.'
  },
  {
    kind: 'algorithm',
    title: 'The catalog’s Trail — three fields, one constructor, no opinions yet',
    lines: [
      { code: 'public class Trail {', note: 'lesson 3.1’s carrier — encapsulated, constructed, silent on equality' },
      { code: '    private String name;', note: 'the peak — a String, compared field by field one day' },
      { code: '    private int altitude;' },
      { code: '    private int fee;', note: 'this season’s price — NOT part of the trail’s identity, as the committee is about to decide' },
      { code: '' },
      { code: '    public Trail(String name, int altitude, int fee) {', note: 'the canonical constructor of the 3-constructor census' },
      { code: '        this.name = name;' },
      { code: '        this.altitude = altitude;' },
      { code: '        this.fee = fee;' },
      { code: '    }' },
      { code: '' },
      { code: '    public String getName()  { return name; }' },
      { code: '    public int getAltitude() { return altitude; }' },
      { code: '    public int getFee()      { return fee; }' },
      { code: '}' },
    ],
  },
  {
    kind: 'algorithm',
    title: 'Two constructions — the morning batch and the confirmation email',
    lines: [
      { code: '// typed Monday, from the morning batch' },
      { code: 'Trail t1 = new Trail("Kalsubai", 1646, 500);', note: 'a new expression: the constructor runs, the heap gains one object' },
      { code: '// typed Friday, from the confirmation email' },
      { code: 'Trail t2 = new Trail("Kalsubai", 1646, 500);', note: 'a second new expression: the constructor runs again — a second object' },
      { code: '' },
      { code: 'System.out.println(t1 == t2);       // the identity question' },
      { code: 'System.out.println(t1.equals(t2));  // the inherited question' },
    ],
  },
  {
    kind: 'para',
    text: 'Now ask the machine the question. Are these two the same trail? Its first answer disappoints everyone. False. Why? Chapter 2’s two worlds decide the question before it is even asked. t1 and t2 are reference variables — boxes that hold the address of an object, never the object itself. Look at the two constructions again. Each new expression ran the constructor one more time. So the **heap** — the big storage room where objects live — now holds two Trail objects. Two full copies of the same three facts. Two different addresses. The == operator, applied to references, compares those addresses. Nothing else. No field is ever read. Two addresses, so the answer is false. t1 == t2 is false, however identical the fields look.',
  },
  {
    kind: 'table',
    caption: 'What the machine actually answers — the identity verdicts on two content-identical trails.',
    head: ['The club asks', 'The machine answers', 'Why'],
    rows: [
      ['t1 == t2', 'false', 'two new expressions built two objects at two addresses'],
      ['t1.equals(t2)', 'false', 'the default equals inherited from Object compares references too'],
      ['t1.equals(t1)', 'true', 'one reference, one address — identity holds'],
      ['t1.equals(null)', 'false', 'null names no object, so the identity comparison fails quietly'],
      ['t1.toString()', 'Trail@1b6d3586', 'the class name at the identity hash in hex — a storage code, not content'],
    ],
  },
  {
    kind: 'para',
    text: 'And now the second surprise. t1.equals(t2) is false as well. Why? Every class in Java has one ancestor at the very top. Its name is **Object** — the cosmic parent every class extends, whether or not the extension is written down. Trail extends it too. And the equals method Trail inherits from Object compares references, exactly as == does. Same question, same false. The printed identity t1.toString() makes the same point in another alphabet. It reads Trail@1b6d3586. Can you decode it? The class name. An at-sign. Then the object’s identity hash code in hexadecimal — a short code drawn from where the object sits, not from what it holds. Where you live, says the machine. Not what you carry.',
  },
  {
    kind: 'para',
    text: 'Put the three side by side. The inherited trio — ==, the default equals, the default toString — all speak one sentence. The sentence is **identity**: am I the very same object as you? But the club needs a different question. It needs **content equality**: do I describe the same trail as you? Same peak, same height? That question does not arrive by inheritance. Nobody hands it to you. It must be written. That is this lesson’s job.',
  },
  {
    kind: 'figure',
    caption: 'The two trails. Each new expression built its own object: t1 names object #1, t2 names object #2. The two objects hold identical fields — Kalsubai, 1,646 metres, fee 500. The crossed red arrow is the == verdict. The references hold two different addresses, so t1 == t2 is false. And the default equals, which compares references too, answers false as well.',
    svg: jav32TrailsSvg(),
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Identity',
        def: 'Two references name the very same object. The == operator tests it. Object’s default equals tests it too. And two new expressions can never produce it — each builds its own object at its own address.',
      },
      {
        term: 'Content equality',
        def: 'Two objects describe the same value — the same trail, in the club’s sense. An overridden equals tests it, field by field. And it is the question the hash-based collections need answered.',
      },
      {
        term: 'Override',
        def: 'A subclass writes its own implementation of a method the parent class already declares — Trail overriding Object’s equals, say. The @Override annotation asks the compiler to verify that a real override is happening. It is your guard against sneaky mistakes.',
      },
      {
        term: 'Contract',
        def: 'The promises a method must keep in every implementation — the five equals laws and the hashCode law below. Collections trust those promises. Break one, and the failure surfaces far from the cause.',
      },
      {
        term: 'Equivalence relation',
        def: 'A comparison that sorts objects into groups whose members can stand in for each other — reflexive, symmetric and transitive. Java’s equals must be one, and it must also be consistent and non-null.',
      },
      {
        term: 'Equivalence class',
        def: 'One group of that sorting: all the objects equals calls mutually equal — every catalog entry describing Kalsubai at 1,646 metres, however many were typed.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Object — the cosmic superclass',
    text: 'Every Java class has one great ancestor at the very top. Its name is Object. Write extends Object or leave it out — it does not matter. Object sits at the top of the chain either way. Arrays ride along too. And that answers a small secret. Why did t1.equals, t1.hashCode and t1.toString all run in this lesson’s very first program, without a single import? Because they arrived with the object. They were inherited. The defaults are honest identity tools. equals compares references. hashCode derives a code from storage. toString prints the storage code in hex. The craft of this chapter is one small decision at a time, class by class: which of those defaults should be replaced?',
  },
  {
    kind: 'para',
    text: 'Before anyone writes the override, the club must decide something first. What should content equality mean for a trail? The decision matters, because equals is where it gets encoded. The committee settles it in one meeting. A trail is a peak on the map. So the name and the altitude identify it. Kalsubai at 1,646 metres is one trail. A second entry describing Kalsubai at 1,646 metres is that same trail again. And the fee? The fee is not the trail. It is this season’s price for walking it. The committee may revise a fee without changing which ridge the trail climbs. So the verdict is short. equals will compare name and altitude. equals will ignore fee. Hold that decision tightly — it runs through the whole lesson. Whatever equals reads, hashCode must read too.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The DBMS echo — picking equality fields is picking a key',
    text: 'Here is a friendly echo from another book. The DBMS book’s key craft (its chapter 2.4) faces the very same decision, in different words. Which columns identify a row? Which ones merely describe it? A candidate key uniquely identifies. Everything else is a descriptive fact. Now look at what the club just did. It chose the key of Trail — (name, altitude) — and demoted fee to a description. And the DBMS lesson about indexes returns in the next section. An index that files rows by a rule different from the key’s rule answers queries with silence. equals is the key. hashCode is about to be the index.',
  },
  {
    kind: 'para',
    text: 'So what does writing content equality mean? It means **overriding equals** — writing, in a subclass, a new implementation of a method the parent class already declares. One formality is non-negotiable. The parameter type must be Object, exactly as Object declares it. Now the sneaky trap. An equals that takes a Trail parameter overrides nothing. It **overloads** — it defines a second, unrelated method the collections never call. That trap is priced two sections down. The @Override annotation is the guard that defuses it. But an override written blind is worse than none at all. Why? The collections assume the method obeys a **contract** — five laws, each priced on a trail below. Break one, and HashSet, HashMap and every cousin misbehave in ways the compiler cannot see. So we go in order. The contract comes first.',
  },
  {
    kind: 'heading',
    text: 'The equals contract — five laws',
  },
  {
    kind: 'list',
    items: [
      'Reflexive — x.equals(x) must return true, for any non-null reference x.',
      'Symmetric — x.equals(y) returns true exactly when y.equals(x) returns true.',
      'Transitive — if x.equals(y) and y.equals(z) both return true, then x.equals(z) must return true.',
      'Consistent — repeated calls of x.equals(y) keep returning the same answer while no field involved in the comparison changes.',
      'Non-nullity — x.equals(null) must return false: never true, and never an exception.',
    ],
  },
  {
    kind: 'para',
    text: 'Law one, **reflexivity**. Every object must be equal to itself. Hard to break by accident — unless the override tries to be clever. Picture the scene. The club guards against placeholder entries by refusing any trail whose fee is 500. A well-meant check. But Kalsubai’s fee is exactly 500. So the guard now refuses t1 to itself. t1.equals(t1): false. Oops. Now watch the casualty arrive. A set has just stored the trail. Someone asks: do you contain this very object? The set consults equals. And equals has just perjured itself. The set may honestly answer no. Reflexivity broken, the collection’s own bookkeeping lies about its own shelves.',
  },
  {
    kind: 'para',
    text: 'Law two, **symmetry**. This is the law that bites the careless subclass. The club runs the experiment. GuidedTrail extends Trail and adds a guide — Asha, tier G, who walks the group up. Now write a careless GuidedTrail.equals. It accepts any Trail by instanceof and compares name and altitude. Meanwhile the club’s Trail.equals compares classes with getClass and refuses anything that is not exactly a Trail. Two honest-sounding methods. Now ask the question both ways. g.equals(t) is true — the guided entry describes the same peak. t.equals(g) is false — Trail sees a different class. The two directions disagree. That is the entire violation. The contract demands x.equals(y) exactly when y.equals(x). And a collection may ask its question in either order. So contains becomes weather — true, false, or worse, depending on which side happens to speak first.',
  },
  {
    kind: 'para',
    text: 'Now try the obvious repair. Let GuidedTrail.equals ignore the guide whenever the other object is a plain Trail. A colour-blind comparison, generous in both directions. Does it work? Symmetry returns. **Transitivity** leaves — the law that two trues must force a true. Here is the witness. Take g1 guided by Asha. Take the plain entry t. Take g2 guided by Esha. All three describe Kalsubai at 1,646 metres. Now ask three questions. g1.equals(t) is true. t.equals(g2) is true. But g1.equals(g2) is false the moment the guides are compared. Two trues forcing a false — precisely what the third law forbids. And it gets worse. Two sibling subclasses, each deferring to the other, can chase each other forever and exhaust the call stack. Underneath sits an honest theorem: you cannot extend an instantiable class, add a value component that equality can see, and keep the contract. The cure is not a smarter comparison. The cure is composition — a guided walk has a Trail — or a class that cannot be subclassed at all.',
  },
  {
    kind: 'para',
    text: 'Law four, **consistency**. Repeated calls of x.equals(y) must keep answering the same thing — while no field in the comparison changes. The law sounds idle. It is not. Wait until an override reaches outside the object. An equals that reads the fee from a live permit portal can answer true on Monday and false on Tuesday — while both objects stand perfectly still. An equals that consults the clock, or asks the network, drifts the same way. Now picture the poor set. It stored the pair on Monday. On Tuesday it holds a contradiction it cannot see. No error message will ever say so. The discipline is simple to state. equals must be a deterministic function of the object’s own fields. Computed in memory. Identical on every call.',
  },
  {
    kind: 'para',
    text: 'Law five, **non-nullity**. The smallest law, with the largest trap. x.equals(null) must return false. Never true. Never an exception. Just a quiet, honest false. Now meet the trap. An override that casts its parameter to Trail before checking what it is dies on the very first null. It throws NullPointerException exactly where the contract demands a quiet false. Is there a free guard? Yes — the instanceof operator. Applied to null, instanceof returns false for every type. So a type check written with instanceof has already handled null, with no separate test. The recipe in the next section leans on exactly that.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA lens — name the broken law',
    text: 'The certification exams love this lesson. The shape never changes. A printed override is shown; name the broken law. Learn the standing three. The instanceof pair whose two directions answer differently — that breaks symmetry. The colour-blind subclass that mixes two trues into a false — that breaks transitivity. The cast-before-check override that throws on null — that breaks non-nullity. Reflexivity appears as the guard that refuses the object to itself. Consistency appears as the comparison that reads a changing ledger. The AP CS A reader meets the same ground as the equals-versus-== distinction on references. Learn the five laws as a ledger, and the exam questions read themselves.',
  },
  {
    kind: 'para',
    text: 'Why so absolute? Because no class is an island. Trail objects will be handed to HashSet. To HashMap. To library methods the club will never read. Every one of them calls equals on the club’s behalf, in an order the club does not choose. The contract is the admission price of that world. Keep all five laws, and every collection behaves. Break one, and the failure surfaces far from its cause — months later, in a contains call nobody suspected. Now a fair question. What does any of this have to do with hashCode, a method nobody has mentioned yet? The next section answers. The collections consult hashCode first. And a broken hashCode can silence a perfectly correct equals. Let that sink in. Your equals can be perfect — and the set still lies.',
  },
]

// ---------------------------------------------------------------------------
// seat 32 part part-jav32-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE BUCKET BOARD: the HashSet census both ways.     */
/* Left: WITH hashCode both Kalsubai trails land in bucket 7 and the  */
/* set collapses to 1 entry. Right: WITHOUT it the identity hashes     */
/* separate them into buckets 3 and 9 — 2 entries, the silent bug.    */
/* ------------------------------------------------------------------ */

function jav32BucketsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 460" role="img" aria-label="The bucket board — the HashSet census both ways. Left panel, with hashCode overridden: two trails t1 and t2, both Kalsubai at 1,646 metres, hash to the same code and land in bucket 7; equals is asked inside the bucket and confirms the duplicate, so the set holds one entry and size reports 1 — the honest set. Right panel, without hashCode: the default identity hash codes differ, so t1 lands in bucket 3 and t2 in bucket 9; equals is never consulted and the set holds both — size reports 2, the silent bug, and contains will lie later. The bottom law strip states: the hash picks the bucket — equals confirms inside it; both questions must agree: override equals and hashCode together, or neither.">`)
  parts.push(`<defs>`)
  parts.push(`<marker id="jav32bBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker>`)
  parts.push(`<marker id="jav32bRed" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker>`)
  parts.push(`</defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the HashSet census — the same two adds, both ways</text>`)
  // left panel — WITH hashCode
  parts.push(`<rect x="24" y="48" width="364" height="300" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="206" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">WITH hashCode — Objects.hash(name, altitude)</text>`)
  parts.push(`<rect x="44" y="90" width="150" height="40" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="119" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">t1 · Kalsubai 1,646</text>`)
  parts.push(`<rect x="204" y="90" width="150" height="40" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="279" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">t2 · Kalsubai 1,646</text>`)
  parts.push(`<line x1="119" y1="130" x2="119" y2="214" stroke="#2563eb" stroke-width="2" marker-end="url(#jav32bBlue)"/>`)
  parts.push(`<line x1="279" y1="130" x2="279" y2="214" stroke="#2563eb" stroke-width="2" marker-end="url(#jav32bBlue)"/>`)
  parts.push(`<text x="206" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">same hash → same room</text>`)
  parts.push(`<text x="206" y="180" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">equals: duplicate</text>`)
  parts.push(`<rect x="48" y="220" width="316" height="48" rx="6" fill="#2563eb"/>`)
  parts.push(`<text x="206" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">bucket 7 — ONE entry</text>`)
  parts.push(`<text x="206" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">Kalsubai · 1,646</text>`)
  parts.push(`<text x="206" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">size() → 1 — the honest set</text>`)
  parts.push(`<text x="206" y="320" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">and contains() stays truthful</text>`)
  // right panel — WITHOUT hashCode (the bug)
  parts.push(`<rect x="412" y="48" width="364" height="300" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="594" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">WITHOUT hashCode — the bug</text>`)
  parts.push(`<rect x="432" y="90" width="150" height="40" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="507" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">t1 · Kalsubai 1,646</text>`)
  parts.push(`<rect x="592" y="90" width="150" height="40" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="667" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">t2 · Kalsubai 1,646</text>`)
  parts.push(`<line x1="507" y1="130" x2="507" y2="214" stroke="#dc2626" stroke-width="2" marker-end="url(#jav32bRed)"/>`)
  parts.push(`<line x1="667" y1="130" x2="667" y2="214" stroke="#dc2626" stroke-width="2" marker-end="url(#jav32bRed)"/>`)
  parts.push(`<text x="594" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">identity codes differ</text>`)
  parts.push(`<text x="594" y="180" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">equals never asked</text>`)
  parts.push(`<rect x="436" y="220" width="150" height="48" rx="6" fill="#dc2626"/>`)
  parts.push(`<text x="511" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">bucket 3</text>`)
  parts.push(`<text x="511" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">t1 sits here</text>`)
  parts.push(`<rect x="602" y="220" width="150" height="48" rx="6" fill="#dc2626"/>`)
  parts.push(`<text x="677" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">bucket 9</text>`)
  parts.push(`<text x="677" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">t2 sits here</text>`)
  parts.push(`<text x="594" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">size() → 2 — the silent bug</text>`)
  parts.push(`<text x="594" y="320" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">and contains() will lie</text>`)
  // the law strip
  parts.push(`<rect x="24" y="372" width="752" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="394" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the hash picks the bucket — equals confirms inside it</text>`)
  parts.push(`<text x="400" y="414" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">both questions must agree: override equals AND hashCode together, or neither</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks32b: Block[] = [
  {
    kind: 'heading',
    text: 'The hashCode contract — and the proof',
  },
  {
    kind: 'para',
    text: 'A **hash code** is one number standing for a whole object — an integer computed by the hashCode method every class inherits from Object. Think of it as a nickname made of digits. When a class derives the number from its content, equal content yields the equal number. The characters of a String decide its code. So two strings spelling Kalsubai share one. But Object’s own default works differently. It derives the code from the object’s storage — from where it sits, not from what it holds. And that is why the two content-identical trails of the first section differ. They are two objects. The default hands two objects two different numbers. The hex tail of Trail@1b6d3586 is exactly such a storage code. Content-derived codes are the useful ones. They are the ones the club must now learn to write. Why the urgency? Because the **hash-based collections** — the sets and maps that file objects by code — trust them absolutely.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The hashCode contract',
    text: 'Three provisions, from the specification of Object. First: within one execution of the program, hashCode must keep returning the same number for an unchanged object. Second — the load-bearing one — if x.equals(y) is true, then x.hashCode() and y.hashCode() must be the same number. Equal objects, equal codes. Third: unequal objects do not need unequal codes. The contract permits sharing. But the better unequal objects spread their codes, the faster the hash-based collections run. In five-year-old words: equal trails must always land in the same room. Two different trails may share a room by accident, and that only slows things down. But two equal trails sent to different rooms? Never allowed.',
  },
  {
    kind: 'equation',
    latex: 'x \\text{ equals } y \\;\\Longrightarrow\\; x.hashCode() = y.hashCode()',
    note: 'The one-way law. Equality forces equal codes. Equal codes do not force equality — unequal trails may legally share a number, and only performance suffers.',
  },
  {
    kind: 'para',
    text: 'Provision 2 carries the lesson. Notice its shape — a one-way street. Equality forces equal codes. Equal codes force nothing back. Why so soft? Because forcing distinct codes for distinct objects is impossible. There are only so many integers, and far more possible trails. So unequal objects must be allowed to share. But what provision 2 forbids is narrower and sharper. Two objects the club calls equal must not carry different numbers. Never. Why does that single direction matter so much? You need to see how a HashSet actually stores. And a HashSet is a two-question machine.',
  },
  {
    kind: 'para',
    text: 'Picture a HashSet as a board of **buckets** — a long shelf of numbered rooms. To store an object, the set asks its first question: hashCode. The answer picks the bucket. One number, one room on the board. Only inside that room does it ask the second question: equals. The newcomer is compared against whoever already sits there. If someone equal is present, the add is refused. Two questions, in that order, always. The hash picks the bucket. Equals confirms inside it. Say that out loud once — it is the whole machine. The design buys speed; the set never walks the whole board. And it sells one assumption: that equals and hashCode tell the same story. The moment they do not, the machine files objects where it will never look for them again.',
  },
  {
    kind: 'figure',
    caption: 'The bucket board, both ways. Left: with equals and hashCode overridden together, both Kalsubai entries hash to the same code, land in bucket 7, and equals confirms the duplicate — the set holds exactly 1 entry. Right: with hashCode forgotten, the two identity codes differ. t1 files into bucket 3 and t2 into bucket 9. equals is never consulted. The set holds both — 2 entries, the silent bug.',
    svg: jav32BucketsSvg(),
  },
  {
    kind: 'para',
    text: 'Now the proof — both ways, on the two Kalsubai entries. Way one: the pair correctly overridden. equals compares name and altitude. hashCode is computed from the same two fields. Add t1, and the set files it under its code. Add t2, and the set computes the very same code. Why? The fields are the same. So the set walks to the very same bucket (bucket 7 on our board). There it asks equals. equals answers true. The add is refused as a duplicate. The set holds exactly 1 entry. The census is honest: one trail, one entry, one truthful set.',
  },
  {
    kind: 'algorithm',
    title: 'The fixed Trail — equals and hashCode, one field list',
    lines: [
      { code: 'import java.util.Objects;', note: 'the utility class with the null-safe helpers' },
      { code: '' },
      { code: '@Override', note: 'the annotation that verifies: this really overrides Object’s method' },
      { code: 'public boolean equals(Object otherObject) {', note: 'the parameter type is Object — non-negotiable' },
      { code: '    if (this == otherObject) return true;', note: 'the identity shortcut — cheap and reflexive' },
      { code: '    if (otherObject == null) return false;', note: 'non-nullity: quiet false, never an exception' },
      { code: '    if (getClass() != otherObject.getClass()) return false;', note: 'the exact-class rule — the GuidedTrap defused' },
      { code: '    Trail other = (Trail) otherObject;', note: 'now safe to cast — the checks above have earned it' },
      { code: '    return altitude == other.altitude', note: 'a primitive field: == compares the value' },
      { code: '        && name.equals(other.name);', note: 'an object field: equals compares the content' },
      { code: '}' },
      { code: '' },
      { code: '@Override', note: 'the inseparable companion' },
      { code: 'public int hashCode() {', note: 'the SAME field list equals reads — the whole discipline' },
      { code: '    return Objects.hash(name, altitude);', note: 'null-safe per field, order-sensitive in the mix' },
      { code: '}' },
    ],
  },
  {
    kind: 'para',
    text: 'Walk the recipe with me, because each line earns its place. Line one, the identity shortcut: when both sides are the same object, it answers true before any field is read. Cheap — and reflexivity for free. Line two, the null check: it returns false quietly. Line three, the getClass comparison: it refuses any object of a different class. That is the exact-class rule, and it prices the GuidedTrail story correctly. Then the fields. Use == for primitives like altitude. Use equals for objects like name. And use the utility Objects.equals(a, b) for any field that might be null — it treats two nulls as equal and one null as unequal, without throwing. Look back over the whole recipe. Every line is one of the five laws wearing working clothes.',
  },
  {
    kind: 'algorithm',
    title: 'The census program — the same two adds, printed',
    lines: [
      { code: 'import java.util.HashSet;' },
      { code: '' },
      { code: 'Trail t1 = new Trail("Kalsubai", 1646, 500);' },
      { code: 'Trail t2 = new Trail("Kalsubai", 1646, 500);' },
      { code: 'HashSet<Trail> catalog = new HashSet<>();', note: 'the board of buckets, empty' },
      { code: 'System.out.println(catalog.add(t1));', note: 'true — bucket 7 was empty, the entry is stored' },
      { code: 'System.out.println(catalog.add(t2));', note: 'false — the second Kalsubai is a refused duplicate' },
      { code: 'System.out.println(catalog.size());', note: '1 — the census WITH hashCode' },
    ],
  },
  {
    kind: 'para',
    text: 'Now do the one thing this whole lesson exists to prove. Delete the hashCode override. equals is still correct. Still reflexive. Still symmetric. Still transitive. Still consistent. Still false for null. No equals law was touched. But the two trails now carry Object’s storage codes. And two objects mean two different codes. So the board files t1 in one bucket (bucket 3 on our board) and t2 in another (bucket 9). Watch the second add, step by step. It computes t2’s code. It walks to bucket 9. It finds the room empty. It stores. equals is never consulted at all — nobody equal sits in that room. The set holds both: 2 entries. Nothing throws. Nothing warns. The set is simply, silently wrong. And the verdict lands. Overriding equals without hashCode breaks every hash-based collection it touches. HashMap keys misfile exactly the same way. That is the inseparability verdict.',
  },
  {
    kind: 'table',
    caption: 'The HashSet census, both ways — the two numbers to memorise.',
    head: ['Version', 'equals overridden', 'hashCode', 'add(t2) returns', 'size()', 'contains(probe)'],
    rows: [
      ['WITH the pair', 'yes — name and altitude', 'Objects.hash(name, altitude)', 'false', '1', 'true'],
      ['WITHOUT — the bug', 'yes — name and altitude', 'not overridden — identity codes', 'true', '2', 'false'],
    ],
  },
  {
    kind: 'para',
    text: 'When does the lie surface? The day the club asks the membership question. Divya builds a third entry — t3, Kalsubai at 1,646 metres with fee 500, typed from the email yet again. She asks: catalog.contains(t3)? The set consults the hash first. Always. t3’s storage code names a third room. Neither stored trail sits there. So equals is never asked. The answer is false. And yet — t1.equals(t3) is true, by the club’s own correct equals. The trail is present. The set says it is not. Present but not found: that is the exact shape of the silent bug, and the standing exam pair with it. Predict the cardinality, then predict contains.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the HashSet census both ways and count the entries',
    steps: [
      'Take two content-identical trails — t1 and t2, both ("Kalsubai", 1646, 500) — an empty HashSet of Trail, and the fixed class whose equals reads name and altitude.',
      'So, the WITH version first: add(t1) computes Objects.hash(name, altitude) and files the entry in that code’s bucket. Then add(t2) computes the identical code — identical fields, identical mix — and walks to the identical bucket, bucket 7 on our board.',
      'Now, inside that one bucket, the set asks its second question: t1.equals(t2) — name matches name, altitude matches altitude — so the answer is true, and t2 is refused as a duplicate.',
      'Check the count: the set holds exactly 1 entry, and a later probe, hashed to the same bucket and confirmed by equals, is found — contains answers true.',
      'Hence the WITHOUT version, with hashCode deleted: the two storage codes differ, t1 files into bucket 3 and t2 into bucket 9, no room ever holds both, equals is never asked — and the same two adds leave 2 entries, with contains about to lie. That is the inseparability verdict in two numbers, 1 and 2.',
    ],
    answer: 'WITH hashCode overridden the set holds 1 entry; WITHOUT it the set holds 2 — and the membership test consults the hash first, so it lies.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The overload trap — equals(Trail other) overrides nothing',
    text: 'Here is the trap up close. A parameter of type Trail does not override Object’s equals. It overloads it — a second, unrelated method that the collections never call, while the identity version keeps running underneath. The program compiles. The set keeps both trails. And the bug hunts its author for hours. The guard is the @Override annotation. Tag the method, and the compiler refuses the mistake. @Override public boolean equals(Trail other) does not compile — and the error says exactly why. Keep the parameter Object, and let @Override prove it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Item 11 — the inseparability verdict',
    text: 'Effective Java item 11 states the whole section in one line: always override hashCode when you override equals. That is this lesson’s law, said by the grown-ups. The DBMS book made the same point in its key craft. An index that files rows by a rule different from the key’s rule answers queries with silence. equals is the rule; hashCode is the index. An index that disagrees with its rule returns silence for present rows — the contains() lie, wearing a database hat. So hold the pair in one hand. It is not two decisions. It is one decision with two spellings.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Hash code',
        def: 'One integer standing for a whole object, computed by hashCode. In a well-designed class it is derived from content — equal content, equal code. In Object’s default it is derived from storage identity instead.',
      },
      {
        term: 'Bucket',
        def: 'One room of a hash-based collection’s board. The hash code picks the bucket. Only inside it does equals compare the newcomer with the residents.',
      },
      {
        term: 'Hash-based collection',
        def: 'A collection that files objects by hash code — HashSet and HashMap are the standing pair. Their speed and their honesty both assume equals and hashCode agree. When the pair disagrees, the collection quietly breaks.',
      },
      {
        term: 'Collision',
        def: 'Two unequal objects landing in the same bucket. The contract permits it. equals sorts it out. Only performance pays — which is why a good hash spreads.',
      },
      {
        term: 'Objects.hash',
        def: 'The utility that hashes each argument null-safely and combines the per-field codes with an order-sensitive mix. It is the one-line hashCode for ordinary classes.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The craft — same fields, no cleverness',
  },
  {
    kind: 'para',
    text: 'So what should the good hashCode look like? One discipline, no cleverness. Use the same fields equals uses — no more, no fewer. The club’s equals reads name and altitude. So the club’s hashCode is **Objects.hash**(name, altitude) — one line. What does the utility do for you? It handles each argument null-safely. A null field contributes a fixed number, not an exception. And it combines the per-field codes with a mixing that is sensitive to field order and that spreads unequal objects across the board. Is it the fastest hash in the world? No. It builds a varargs array and boxes its primitives. For the club’s three trails, that cost is invisible. A genuinely hot path could hand-mix the same fields with the primitive helpers the wrapper classes provide. But hold the priorities straight. Correct first. Fast enough, always.',
  },
  {
    kind: 'para',
    text: 'The exclusion binds just as hard as the inclusion. Fee is not in equals. So fee must not be in hashCode. What happens if you include it — Objects.hash(name, altitude, fee)? Consider two catalog entries describing the one Kalsubai. One carries this season’s fee of 500. One carries last season’s 450. The club’s equals calls them equal — that was the committee’s own decision. But the fee-drinking hash hands them different codes. Equal objects, unequal codes. Provision 2, broken. And the census bug returns by the back door: the set files the two Kalsubais in different rooms and holds 2 entries again. The rule is short enough to chant. Whatever equals ignores, hashCode must ignore. The two methods read from one field list — or the proof collapses.',
  },
]

// ---------------------------------------------------------------------------
// seat 32 part part-jav32-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE CONTRACT PLATE: the five equals laws plus the  */
/* hashCode law as a six-line ledger, each with its Trail witness.    */
/* ------------------------------------------------------------------ */

function jav32ContractSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 470" role="img" aria-label="The contract plate — six laws, one Trail witness each. Row one, reflexive: x.equals(x) is true; witness: t.equals(t) returns true, and a set finds its own entry. Row two, symmetric: x.equals(y) exactly when y.equals(x); witness: two Kalsubai copies agree both ways. Row three, transitive: x equal to u and u equal to v force x equal to v; witness: three copies, every pair true. Row four, consistent: equal stays equal while the fields stand still; witness: contains answers the same on every call. Row five, non-nullity: x.equals(null) is false, never a throw; witness: t.equals(null) answers false, quietly. Row six, highlighted in emerald, the hash code law: equal objects have equal hash codes; witness: the same fields hashed, the codes agree. The bottom strip states: the five equals laws hold the door — the hash code law decides which door; the pair is inseparable — always override hashCode when you override equals.">`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the contract plate — six laws, one Trail witness each</text>`)
  parts.push(`<rect x="24" y="44" width="752" height="26" fill="#334155"/>`)
  parts.push(`<text x="107" y="61" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">LAW</text>`)
  parts.push(`<text x="365" y="61" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">THE DEMAND</text>`)
  parts.push(`<text x="658" y="61" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">TRAIL WITNESS</text>`)
  // row 1 — reflexive
  parts.push(`<rect x="24" y="72" width="752" height="48" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
  parts.push(`<text x="107" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">REFLEXIVE</text>`)
  parts.push(`<text x="365" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">x.equals(x) is true</text>`)
  parts.push(`<text x="658" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">t.equals(t) → true</text>`)
  parts.push(`<text x="658" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a set finds its own entry</text>`)
  // row 2 — symmetric
  parts.push(`<rect x="24" y="124" width="752" height="48" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
  parts.push(`<text x="107" y="154" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">SYMMETRIC</text>`)
  parts.push(`<text x="365" y="154" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">x.equals(y) exactly when y.equals(x)</text>`)
  parts.push(`<text x="658" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">two Kalsubai copies</text>`)
  parts.push(`<text x="658" y="166" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">agree both ways</text>`)
  // row 3 — transitive
  parts.push(`<rect x="24" y="176" width="752" height="48" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
  parts.push(`<text x="107" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">TRANSITIVE</text>`)
  parts.push(`<text x="365" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">x~u and u~v force x~v</text>`)
  parts.push(`<text x="658" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">three copies:</text>`)
  parts.push(`<text x="658" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">every pair true</text>`)
  // row 4 — consistent
  parts.push(`<rect x="24" y="228" width="752" height="48" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
  parts.push(`<text x="107" y="258" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">CONSISTENT</text>`)
  parts.push(`<text x="365" y="258" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">equal stays equal while fields stand still</text>`)
  parts.push(`<text x="658" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">contains answers the same</text>`)
  parts.push(`<text x="658" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">on every call</text>`)
  // row 5 — non-nullity
  parts.push(`<rect x="24" y="280" width="752" height="48" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
  parts.push(`<text x="107" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">NON-NULLITY</text>`)
  parts.push(`<text x="365" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">x.equals(null) is false — never a throw</text>`)
  parts.push(`<text x="658" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">t.equals(null) → false,</text>`)
  parts.push(`<text x="658" y="322" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">quietly</text>`)
  // row 6 — the hash code law (the inseparable star)
  parts.push(`<rect x="24" y="332" width="752" height="48" fill="#059669"/>`)
  parts.push(`<text x="107" y="362" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">THE HASH CODE LAW</text>`)
  parts.push(`<text x="365" y="362" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">equal objects have equal hash codes</text>`)
  parts.push(`<text x="658" y="356" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">same fields hashed —</text>`)
  parts.push(`<text x="658" y="374" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the codes agree</text>`)
  // the law strip
  parts.push(`<rect x="24" y="396" width="752" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="418" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the five equals laws hold the door — the hash code law decides which door</text>`)
  parts.push(`<text x="400" y="438" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the pair is inseparable — always override hashCode when you override equals</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure A — THE CONTAINS() LIE: the broken set answers     */
/* false to a present member because the hash is consulted first.    */
/* ------------------------------------------------------------------ */

function jav32ContainsLieSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 400" role="img" aria-label="The contains lie. A broken HashSet — equals overridden, hashCode not — holds t1 in bucket 3 and t2 in bucket 9. A third content-identical probe, t3, carries its own identity hash, which names bucket 6; the set walks there, finds the room empty, never asks equals, and answers contains false — even though t1.equals(t3) is true. The bottom strip states: t1.equals(t3) is true, yet the set answers contains false — the hash is consulted first, and equals never is.">`)
  parts.push(`<defs><marker id="jav32cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the contains() lie — present but not found</text>`)
  parts.push(`<rect x="80" y="48" width="200" height="44" rx="6" fill="#7c3aed"/>`)
  parts.push(`<text x="180" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">t3 · Kalsubai 1,646 — the probe</text>`)
  parts.push(`<rect x="560" y="48" width="200" height="44" rx="6" fill="#059669"/>`)
  parts.push(`<text x="660" y="68" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">t1.equals(t3) → true</text>`)
  parts.push(`<text x="660" y="86" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">same fields, says equals</text>`)
  parts.push(`<text x="388" y="58" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">t3’s identity hash names bucket 6</text>`)
  parts.push(`<path d="M 280 70 L 496 70 L 496 252" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#jav32cArrow)"/>`)
  parts.push(`<text x="304" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">t1 — equal to t3</text>`)
  parts.push(`<text x="496" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">the probe looks here</text>`)
  parts.push(`<text x="688" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">t2 — equal to t3</text>`)
  for (let i = 0; i < 10; i++) {
    const x = 80 + 64 * i
    const cx = x + 32
    if (i === 3 || i === 9) {
      parts.push(`<rect x="${x}" y="280" width="64" height="50" fill="#334155" stroke="#334155" stroke-width="1"/>`)
      parts.push(`<text x="${cx}" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${i}</text>`)
      parts.push(`<text x="${cx}" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${i === 3 ? 't1' : 't2'}</text>`)
    } else if (i === 6) {
      parts.push(`<rect x="${x}" y="280" width="64" height="50" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/>`)
      parts.push(`<text x="${cx}" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">6</text>`)
      parts.push(`<text x="${cx}" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">empty</text>`)
    } else {
      parts.push(`<rect x="${x}" y="280" width="64" height="50" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>`)
      parts.push(`<text x="${cx}" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${i}</text>`)
    }
  }
  parts.push(`<rect x="24" y="350" width="752" height="36" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="372" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">t1.equals(t3) is true — yet contains(t3) answers false: the hash is consulted first, and equals never is</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure B — THE MUTABLE-KEY STRANDING: the stored trail    */
/* sits in the room its OLD hash named; its NEW hash points at the   */
/* wrong room; no probe can reach it.                                 */
/* ------------------------------------------------------------------ */

function jav32StrandSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 400" role="img" aria-label="The mutable-key stranding. Top panel, insertion day with fee 450: the trail Harishchandragad at 1,422 metres with fee 450 is hashed from name, altitude and fee, and filed in bucket B; size reports 1 and contains finds it. Bottom panel, after setFee to 400: the stored trail still sits in bucket B, but its hash is now computed from fee 400 and names a different bucket, B prime. A probe with fee 400 hashes to B prime and finds it empty; a probe with fee 450 reaches B but equals compares 450 with 400 and answers false. The bottom strip states: stranded — size still counts it and iteration still lists it, but no probe can reach it.">`)
  parts.push(`<defs>`)
  parts.push(`<marker id="jav32sB" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker>`)
  parts.push(`<marker id="jav32sR" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker>`)
  parts.push(`</defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the mutable-key hazard — the trail outgrows its room</text>`)
  // top panel — insertion day
  parts.push(`<rect x="24" y="44" width="752" height="140" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="70" y="68" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">INSERTION DAY — fee 450</text>`)
  parts.push(`<rect x="60" y="86" width="200" height="40" rx="6" fill="#334155"/>`)
  parts.push(`<text x="160" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">Harishchandragad · 1,422 · 450</text>`)
  parts.push(`<line x1="260" y1="106" x2="396" y2="106" stroke="#2563eb" stroke-width="2" marker-end="url(#jav32sB)"/>`)
  parts.push(`<rect x="400" y="86" width="170" height="48" rx="6" fill="#2563eb"/>`)
  parts.push(`<text x="485" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">bucket B</text>`)
  parts.push(`<text x="485" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">filed and stored</text>`)
  parts.push(`<text x="640" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">size() → 1</text>`)
  parts.push(`<text x="640" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">contains finds it</text>`)
  parts.push(`<text x="400" y="162" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the code was computed from (name, altitude, fee 450) — and the trail filed accordingly</text>`)
  // bottom panel — after the revision
  parts.push(`<rect x="24" y="196" width="752" height="140" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="70" y="220" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">AFTER setFee(400) — the mid-season revision</text>`)
  parts.push(`<rect x="60" y="236" width="200" height="40" rx="6" fill="#334155"/>`)
  parts.push(`<text x="160" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">same object — fee now 400</text>`)
  parts.push(`<rect x="400" y="236" width="170" height="48" rx="6" fill="#2563eb"/>`)
  parts.push(`<text x="485" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">bucket B</text>`)
  parts.push(`<text x="485" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the trail still sits here</text>`)
  parts.push(`<text x="633" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">its hash now names B′</text>`)
  parts.push(`<line x1="570" y1="260" x2="696" y2="260" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 4" marker-end="url(#jav32sR)"/>`)
  parts.push(`<rect x="700" y="236" width="64" height="48" rx="6" fill="#dc2626"/>`)
  parts.push(`<text x="732" y="260" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">B′</text>`)
  parts.push(`<text x="400" y="298" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">probe with fee 400 hashes to B′ — that room is empty — not found</text>`)
  parts.push(`<text x="400" y="320" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">probe with fee 450 reaches B — equals compares 450 with 400 — still not found</text>`)
  // the verdict strip
  parts.push(`<rect x="24" y="352" width="752" height="36" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="374" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">stranded: size() still counts it and iteration still lists it — no probe can reach it</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks32c: Block[] = [
  {
    kind: 'para',
    text: 'What is the cheapest legal hashCode? A constant. return 2026 — the season year — satisfies every provision of the contract. It is consistent within the run. Equal objects trivially share it, because every object shares it. Legal, then. And also a small disaster. Follow the picture. One code for everything, so the board has one occupied bucket, and the set degenerates into a line. Every add files into the same room. Every contains walks the whole room, asking equals of each resident. A set built to answer in one step now answers in n — the O(n) set, priced. Would the club’s three trails notice the difference? Never. Would a national registry of thousands crawl? It would. The contract permits the constant. Performance prices it. The craft refuses it.',
  },
  {
    kind: 'algorithm',
    title: 'The constant hashCode — legal, and legally awful',
    lines: [
      { code: '@Override' },
      { code: 'public int hashCode() {', note: 'provisions 1 and 2 hold trivially…' },
      { code: '    return 2026;', note: '…because every object shares the code — one bucket, one line, every lookup walks it' },
      { code: '}' },
    ],
  },
  {
    kind: 'table',
    caption: 'Four candidate hashCode methods for a Trail whose equals reads name and altitude — one correct, one broken, one legal but slow, one legal but weak.',
    head: ['Candidate', 'The contract', 'The price'],
    rows: [
      ['Objects.hash(name, altitude)', 'holds — equal trails hash alike', 'the discipline: the same field list equals reads, well spread'],
      ['Objects.hash(name, altitude, fee)', 'broken — fee is not in equals', 'equal trails with fees 500 and 450 hash differently; the set keeps both — the census bug returns'],
      ['return 2026;', 'holds, trivially', 'every object in one bucket; contains walks the line — the O(n) set'],
      ['Objects.hash(name)', 'holds — a subset can never disagree', 'weak spread: same-named trails collide in one bucket; equals sorts them out, but every lookup pays'],
    ],
  },
  {
    kind: 'para',
    text: 'The recipe’s third line hides a debate — the one the ground books argue in full: getClass or instanceof? The **getClass** rule compares classes exactly. A Trail is equal only to a Trail, never to a subclass. That keeps transitivity safe when subclasses add fields equality can see. The price: a subclass entry loses the right to be equal to anything at all. The **instanceof** rule is more generous — a GuidedTrail can equal a plain Trail. But it is the right choice only when equality is fixed once in the superclass and equals is declared final there, so no subclass can contradict it. The standard library carries the cautionary tale. java.sql.Timestamp extends java.util.Date and adds a nanoseconds value. The two equals implementations cannot both be honest — a museum exhibit of symmetry broken by a value component. Effective Java item 10 prices both sides and lands where the club lands: for a value class, make the subclassing question disappear.',
  },
  {
    kind: 'para',
    text: 'For Trail, the committee writes the verdict into the class itself. The equality of a trail is fixed at the peak — name and altitude — and no subclass may add a value component to it. The honest enforcements are three. One: declare the class final, so no subclass exists to disagree. Two: compose instead of inherit, so a guided walk has a Trail rather than is one. Three: make the carrier a record, where the question cannot arise. That is where this lesson is heading. Any of the three dissolves the debate. None of them is optional. Remember the colour-blind GuidedTrail of the first section? That is what an unresolved debate looks like at run time.',
  },
  {
    kind: 'para',
    text: 'One hazard remains. And it is the club’s own first draft that teaches it. The draft Trail put fee inside both methods. equals compared name, altitude and fee. hashCode drank from the same three fields. And the draft offered setFee, because the committee revises permit fees mid-season. Now walk the season with me. In March, the committee inserts Harishchandragad with its fee of 450. The set computes the code from the name, the altitude 1,422 and the fee 450 — and files the trail in the room that code names. In June, the permit is renegotiated and the fee becomes 400. The stored object is still in the set. But it now sits in a room its current code no longer names. Can you feel the bug arriving?',
  },
  {
    kind: 'para',
    text: 'Now ask the set anything. Go on — try any question. A probe built with the new fee 400 hashes to the new code, walks to the new room, and finds it empty. The stored trail is elsewhere. A probe built with the old fee 450 hashes to the old room, finds the stored trail, and asks equals. But equals now compares the probe’s 450 against the stored trail’s current 400 — and answers false. Both probes miss. size() still counts the trail. Iteration still lists it. And remove() fails exactly as contains() did, so the entry cannot even be cleaned out. The trail is stranded — present, counted, and unreachable. The cure is structural. Whatever equals and hashCode read must never change while the object lives in a hash-based collection. Keep the key fields immutable. Let mutable facts like fees live outside the pair. And notice — that is exactly what the club’s final decision, fee out of both methods, already did.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The mutable-key hazard',
    text: 'Never mutate a field that equals or hashCode reads while the object sits in a hash-based collection. Never. The set filed the entry under the code it had at insertion. Change the code, and the entry becomes a ghost — counted by size(), visible to iteration, unreachable by contains() and remove(). The safe sets key on immutable data. The club’s final Trail keys on name and altitude, which a mountain does not change, and lets the fee be a mutable, non-key fact.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Break each equals law on a Trail and name what breaks',
    steps: [
      'Take the five laws one at a time. For each, write the smallest override that breaks it on a Trail.',
      'So, reflexivity: an equals that refuses any trail whose fee is 500 — a placeholder guard — makes t.equals(t) false for Kalsubai. And a set that just added the trail can deny containing it: the collection’s bookkeeping lies about its own shelves.',
      'Now, symmetry: GuidedTrail.equals accepting any Trail by instanceof while Trail.equals demands the exact class — g.equals(t) is true, t.equals(g) is false, and contains answers differently depending on which side speaks first.',
      'Check transitivity: the colour-blind repair — GuidedTrail ignoring its guide against plain trails — gives g1.equals(t) true and t.equals(g2) true but g1.equals(g2) false when the guides differ. Two trues forcing a false.',
      'Then consistency: an equals reading the fee from a live permit portal answers true on Monday and false on Tuesday while the object stands still — the set holds a contradiction no error message names. And non-nullity: an equals that casts before it checks throws NullPointerException on t.equals(null), where the contract demands a quiet false.',
      'Hence the ledger: five laws, five breaks, five names — and every hash-based collection assumes all five at once. One break, and contains, remove and size all become weather reports.',
    ],
    answer: 'Reflexivity breaks on the self-refusing guard; symmetry on the instanceof pair; transitivity on the colour-blind subclass; consistency on the outside-reading comparison; non-nullity on the cast-before-check override.',
  },
  {
    kind: 'heading',
    text: 'The record verdict — equality for free',
  },
  {
    kind: 'para',
    text: 'And now the cure that needs no discipline at all. Java’s **record** declares a data carrier in one line — the components in parentheses, nothing else. From that one line the compiler generates six artifacts. The private final fields. The canonical constructor. The accessors name(), altitude() and fee() — accessors, not getters; note the spelling. equals. hashCode. toString. Six gifts, one line. And here is the beautiful part. The pair this lesson proved inseparable arrives generated from one component list, always in agreement. They cannot fight, because neither was written by hand. The bug class of the whole lesson — equals without hashCode, hash fields that equals ignores, a key that drifts after insertion — cannot be written on a record. None of those lines is yours to write wrong.',
  },
  {
    kind: 'algorithm',
    title: 'The record Trail — one line, the whole data carrier',
    lines: [
      { code: 'public record Trail(String name, int altitude, int fee) { }', note: 'the components in parentheses — six artifacts generated from this one line' },
    ],
  },
  {
    kind: 'algorithm',
    title: 'The census on records — the pair, generated',
    lines: [
      { code: 'Trail r1 = new Trail("Kalsubai", 1646, 500);' },
      { code: 'Trail r2 = new Trail("Kalsubai", 1646, 500);' },
      { code: '' },
      { code: 'System.out.println(r1.equals(r2));                  // true', note: 'the generated equals compared all three components' },
      { code: 'System.out.println(r1.hashCode() == r2.hashCode()); // true', note: 'the generated hashCode derives from the same components' },
      { code: '' },
      { code: 'HashSet<Trail> catalog = new HashSet<>();' },
      { code: 'catalog.add(r1);', note: 'filed under the component code' },
      { code: 'catalog.add(r2);', note: 'same code, same room, equals confirms — refused' },
      { code: 'System.out.println(catalog.size());               // 1', note: 'the census, free and correct' },
    ],
  },
  {
    kind: 'table',
    caption: 'The record census — the two numbers of the proof, returned by the generated pair.',
    head: ['The question', 'The answer', 'Why'],
    rows: [
      ['r1.equals(r2)', 'true', 'the generated equals compared all three components'],
      ['r1.hashCode() == r2.hashCode()', 'true', 'the generated hashCode derives from the same components'],
      ['catalog.size() after both adds', '1', 'same code, same room, equals confirms — one entry'],
    ],
  },
  {
    kind: 'para',
    text: 'Run the census on the record, and the two numbers of the proof appear in their honest order. Two records built with ("Kalsubai", 1646, 500) are equals-true. Why? The generated equals compared every component. Their hash codes match. Why? The generated hashCode derives from the same components. A HashSet holding both reports exactly 1 entry: same code, same room, equals confirms, the second add refused. Is free-and-correct an accident? Not at all. The compiler writes both methods from one list, so the one-way law holds by construction. And the components are implicitly final, so no setFee can ever exist — the mutable-key hazard is structurally extinct. Say it plainly: a record cannot even express the bugs this lesson priced.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Record',
        def: 'A data carrier declared in one line — record Trail(String name, int altitude, int fee) — for which the compiler writes the fields, the canonical constructor, the accessors, equals, hashCode and toString, all by itself.',
      },
      {
        term: 'Component',
        def: 'One named value in a record’s header — name, altitude, fee. The components are implicitly final, and they are the one field list that both generated equals and generated hashCode read.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The record verdict',
    text: 'Every bug this lesson priced — the forgotten hashCode, the extra field in the hash, the drifting key — is a handwriting bug. Records remove the handwriting. No pen, no typo. When the carrier is a plain, immutable bundle of values, the honest default is a record, and the equality question answers itself. The next lesson declares them properly: the component list, the compact constructor that validates it, and the packages that ship it.',
  },
  {
    kind: 'para',
    text: 'Close the ledger with me. Two content-identical constructions build two objects, and identity — == and the default equals — answers false. The club defined content equality on name and altitude, obeyed the five laws, and paid the one inseparable companion: hashCode from the same fields, or every hash-based collection lies. The contract plate below gathers the six laws one last time. Read it slowly. The exam questions write themselves from here. Which law does a given override break? What is the cardinality of a set built with and without hashCode? — the two numbers to memorise, 1 and 2. And the contains() lie. And the trail itself? It is ready to become what it always wanted to be: a one-line record, declared properly in lesson 3.3, alongside the packages and the jar the club ships.',
  },
  {
    kind: 'figure',
    caption: 'The contract plate. Five equals laws and the hashCode law, drawn as a six-line ledger. Each line carries its Trail witness: reflexive, symmetric, transitive, consistent, non-null — and beneath them, highlighted, the one-way law that unlocks the hash-based collections: equal objects must have equal hash codes.',
    svg: jav32ContractSvg(),
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club builds t1 = new Trail("Kalsubai", 1646, 500) and t2 = new Trail("Kalsubai", 1646, 500). What does t1 == t2 evaluate to, and why?',
        options: [
          'false — == on references compares addresses, and two new expressions built two objects at two different addresses.',
          'true — the fields match in all three components, so == approves the comparison.',
          'The comparison does not compile — == is not defined for reference types.',
          'true — the compiler recognises identical constructor arguments and reuses one object.',
          'It throws — comparing two distinct objects with == must be guarded by an equals call.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned verdict. Each new expression built its own object on the heap. The two references hold two different addresses. And == compares exactly those addresses — so the answer is false. Option 1 confuses content with identity. == never reads the fields. Reading them is equals’ business. Option 2 fails because == is defined on every reference type — it is the one comparison that cannot fail to compile. Option 3 invents a caching the language does not do for ordinary constructors. Only string literals are pooled, and even there it is the pool at work, not the compiler’s argument-checking. Option 4 fails because == is the safest operation on references — it never throws, not even on null.',
      },
      {
        q: 'GuidedTrail extends Trail with a guide field. Trail’s equals uses getClass and rejects GuidedTrail; GuidedTrail’s equals uses instanceof Trail and compares name and altitude. For t = new Trail("Kalsubai", 1646, 500) and g = new GuidedTrail("Kalsubai", 1646, 500, "Asha"), t.equals(g) is false and g.equals(t) is true. Which law is broken?',
        options: [
          'Reflexive — g.equals(g) might now return false.',
          'Transitive — a third trail would complete a broken chain.',
          'Consistent — the two calls answer differently on repeated runs.',
          'Non-nullity — one of the two calls must have received null.',
          'Symmetric — x.equals(y) and y.equals(x) must agree, and these two calls disagree.',
        ],
        answer: 4,
        explain: 'Option 4 is the verdict. Symmetry demands x.equals(y) exactly when y.equals(x). Here GuidedTrail’s instanceof accepts the plain trail, while Trail’s getClass rejects the guided one. The two directions disagree, because each side asks a different question. Option 0 fails because both classes still return true when compared with themselves — reflexivity is untouched. Option 1 names the law the colour-blind repair would break next, but this pair of calls shows no third object. Option 2 fails because both calls are perfectly stable. Repeat them a hundred times and the answers stay false and true. The problem is contradiction, not drift. Option 3 fails because neither call involved null — non-nullity is about x.equals(null) returning false, and both overrides handle that.',
      },
      {
        q: 'The club overrides equals on Trail to compare name and altitude, forgets hashCode, and adds two content-identical Kalsubai entries to a HashSet of Trail. What does size() report, and why?',
        options: [
          '1 — the set consults equals before storing, and the two trails are equal.',
          '0 — a HashSet refuses objects whose equals is overridden but whose hashCode is not.',
          '2 — a HashSet can never store two objects that a custom equals calls equal.',
          '2 — the default hash codes differ, the two trails file into different buckets, and equals is never asked: the set keeps both.',
          '1 — the set re-examines its buckets after every insert and merges entries that equals now calls equal.',
        ],
        answer: 3,
        explain: 'Option 3 is the pinned proof. With hashCode left inherited, the two objects carry two different identity codes. So the set files them in different buckets, never consults equals, and stores both — 2 entries, the silent bug. Option 0 fails because the hash is consulted first. equals is only asked inside one bucket, and different buckets mean it is never asked at all. Option 1 fails because the set stores such objects gladly — it just counts them separately, which is worse than refusing. Option 2 inverts the truth. A HashSet can store whatever it is handed; it is the set’s own bookkeeping that goes wrong, not the store. Option 4 invents a re-merge pass that no hash-based collection performs — entries are filed once, at insertion, by the code they carry that day.',
      },
      {
        q: 'The committee’s final Trail equals compares name and altitude only — the fee is a season’s price and may change without changing the trail. Which hashCode is correct?',
        options: [
          'Objects.hash(name, altitude, fee) — hash every field, so the code can never disagree with equals.',
          'Objects.hash(name, altitude) — exactly the fields equals reads, so equal trails always hash alike.',
          'return 2026; — a constant code is trivially consistent, and buckets never matter.',
          'Objects.hash(name) — one field is enough for any code the club needs.',
          'Leave hashCode unoverridden — Object’s default is always safe because it is the default.',
        ],
        answer: 1,
        explain: 'Option 1 is the pinned discipline. The good hashCode uses the same fields equals uses — here Objects.hash(name, altitude) — so any two trails equals calls equal hash alike, and the one-way law holds. Option 0 does disagree with equals, in the dangerous direction. Two equal trails carrying fees 500 and 450 would hash differently — equal objects, unequal codes — and the census bug returns by the back door. Option 2 is legal but collapses every object into one bucket, degrading contains to a linear walk — the O(n) set. Option 3 is legal too. A subset of the equals fields can never produce disagreeing codes. But it wastes the altitude’s spread, piling same-named trails into one bucket where every lookup pays a comparison. Option 4 is the very bug this lesson proved. The identity default hands two equal-but-distinct trails two different codes, and the set holds both.',
      },
      {
        q: 'The club rewrites the carrier as a record: record Trail(String name, int altitude, int fee) { }. Two instances are built with ("Kalsubai", 1646, 500) and added to a HashSet. Which statement is true?',
        options: [
          'equals returns true and the two hash codes match — both generated from the components — so the set holds exactly 1 entry.',
          'equals returns true but the generated hash codes differ, so the set holds 2 entries.',
          'equals returns false — a record compares references, exactly like Object’s default.',
          'The record cannot join a HashSet, because the compiler generates no hashCode for records.',
          'equals returns true only after the club hand-writes a matching hashCode.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned record census. The generated equals compares all three components — true. The generated hashCode derives from the same components — the codes match. And the set, asked the same two questions in the same order, refuses the second add and holds exactly 1 entry. Option 1 describes the handwritten bug. The generated pair reads one component list, so it cannot disagree with itself. Option 2 fails because records compare component values, not references. Reference equality is what records exist to move beyond. Option 3 fails because hashCode is one of the six artifacts the compiler generates from the record’s one line. Option 4 fails because nothing needs handwriting. That is the whole verdict: the bug class cannot be written on a record.',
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
            q: 'On a Trail with no overrides at all, the club builds t1 = new Trail("Kalsubai", 1646, 500) and t2 = new Trail("Kalsubai", 1646, 500). Predict t1 == t2, t1.equals(t2), t1.equals(t1), t1.equals(null), and say how many objects exist.',
            solution: [
              'Take the two declarations first. Two new expressions — so the constructor runs twice, and the heap gains two Trail objects. Identical fields, two addresses.',
              'So, t1 == t2 compares the two references, address against address. Two different addresses — the answer is false.',
              'Now, the inherited equals. Object’s default compares references exactly as == does, so t1.equals(t2) is false as well. Meanwhile t1.equals(t1) is true — one reference, one address. And t1.equals(null) is false, quietly, with no exception.',
              'Check the count. Exactly 2 objects exist — each new expression built one. And they are named by exactly 2 references.',
              'Hence the four answers — false, false, true, false — on 2 objects. Identity is not content. And the inherited pair never asks about content.',
            ],
            answer: 't1 == t2 false; t1.equals(t2) false; t1.equals(t1) true; t1.equals(null) false — 2 objects on the heap.',
          },
          {
            q: 'With equals overridden to compare name and altitude and hashCode written as Objects.hash(name, altitude), the club adds t1 and t2 — both ("Kalsubai", 1646, 500) — to a HashSet, then asks contains(t3) for a third content-identical trail. Give size() and contains(t3) for this version, then the same two answers for the version with hashCode forgotten.',
            solution: [
              'Take the WITH version first: add(t1) computes the code from name and altitude and files the entry. Then add(t2) computes the identical code — identical fields, identical mix — and walks to the identical bucket.',
              'So, inside that one bucket the set asks its second question, t1.equals(t2). Name matches name. Altitude matches altitude. The answer is true, the duplicate is refused — size() is 1.',
              'Now, contains(t3): the probe hashes to the same bucket, and equals confirms it. The answer is true — the set is honest both ways.',
              'Check the WITHOUT version: the two identity codes differ, so t1 files into one bucket and t2 into another. Neither room holds anyone equal. equals is never asked. Both adds succeed — size() is 2.',
              'Hence contains(t3) in the broken set: the probe’s identity code names yet another room. Neither stored trail sits there. The answer is false — present but not found, the silent lie.',
            ],
            answer: 'WITH hashCode: size() 1, contains(t3) true. WITHOUT hashCode: size() 2, contains(t3) false — the two numbers of the proof.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'State precisely why the broken set — equals overridden, hashCode not — answers false to contains(t3) even though t1.equals(t3) is true. Walk the two questions the set asks, in the order it asks them.',
            solution: [
              'Take the set’s discipline as the ruler. The hash is consulted first, and it picks the bucket. equals is consulted second, and only inside that bucket.',
              'So, t3 is a third new expression: its identity hash code differs from t1’s and from t2’s — three objects, three storage codes.',
              'Now, the set walks to the room t3’s code names. It is empty. t1 sits in the room its own code named. t2 sits in another. Neither shares a room with the probe.',
              'Check the consequence: the confirmation question is only asked of the residents of the chosen room. So equals never runs at all.',
              'Hence the answer is false while the trail is plainly present. t1 and t2, both equal to t3 by the club’s correct equals, sit in the set — size() stays 2. And contains(t3) says no: present but not found.',
            ],
            answer: 'The hash is consulted first: t3’s identity code names an empty bucket, so equals is never asked — contains(t3) is false although t1.equals(t3) is true.',
            figures: [
              {
                caption: 'The contains() lie on the broken board. t1 sits in bucket 3. t2 sits in bucket 9. The probe t3 — equal to both by equals — hashes to bucket 6, an empty room. The set never asks its second question.',
                svg: jav32ContainsLieSvg(),
              },
            ],
          },
          {
            q: 'The committee drafts four candidate hashCode methods for a Trail whose equals compares name and altitude only: (a) Objects.hash(name, altitude); (b) Objects.hash(name, altitude, fee); (c) return 2026; (d) Objects.hash(name). Price each against the contract and name the correct one.',
            solution: [
              'Take the contract as the ruler: equal objects must have equal hash codes. And equals calls two trails equal when name and altitude agree, whatever the fee says.',
              'So, (a) hashes exactly the fields equals reads: any two equal trails produce identical codes — the contract holds, and the spread is good.',
              'Now, (b) drinks from a field equals ignores: two equal trails — same name, same altitude — carrying fees 500 and 450 hash differently. Equal objects, unequal codes, the one-way law broken. And a HashSet would file them apart and hold both.',
              'Check (c): the constant returns the same code for every object, so equal objects trivially agree — legal. But every trail lands in one bucket, and contains walks the whole line: the O(n) set.',
              'Hence (d) is legal but weak: hashing a subset of the equals fields can never disagree with equals. But it throws away the altitude’s spread — any two same-named trails collide in one bucket, and every lookup pays the comparison. The discipline is (a), the same field list, no more, no fewer.',
            ],
            answer: '(a) is correct. (b) breaks the contract — equal trails with fees 500 and 450 hash differently. (c) is legal but collapses all objects into one bucket — the O(n) set. (d) is legal but weak — same-named trails collide.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The club’s first draft puts fee inside equals and hashCode — Objects.hash(name, altitude, fee) — and offers setFee. In March, Harishchandragad is inserted with fee 450; in June the fee is revised to 400. Predict size(), what iteration shows, and what contains() answers for a probe built with fee 400 and for a probe built with fee 450. Name the hazard.',
            solution: [
              'Take insertion day: the set computes the code from (Harishchandragad, 1,422, 450) and files the trail in the room that code names. size() is 1, contains finds it — all honest.',
              'So, the June revision to 400 changes what the stored object’s hashCode computes. The object still sits in the old room. But its current code now names a different one.',
              'Now, the probe built with fee 400: it hashes with the new code, walks to the new room, and finds it empty — the stored trail is not there — not found.',
              'Check the probe built with fee 450: it hashes to the old room, finds the stored trail, and asks equals. equals compares the probe’s 450 against the stored trail’s current 400 and answers false — not found either way.',
              'Hence the full stranding: size() still counts the trail. Iteration still lists it. remove() fails exactly as contains() did. And no probe can reach it — the mutable-key hazard. The cure is immutable key fields, with fee kept out of the pair entirely.',
            ],
            answer: 'size() stays 1 and iteration still shows the trail, but contains() answers false for both probes — present, counted, unreachable: the mutable-key hazard.',
            figures: [
              {
                caption: 'The stranding. Filed under the code its fee 450 produced, the stored trail still sits in bucket B after setFee(400) — but its current hash names B′. The 400-probe finds an empty room. The 450-probe fails equals’ 450-with-400 comparison.',
                svg: jav32StrandSvg(),
              },
            ],
          },
          {
            q: 'The club rewrites the carrier as a record: record Trail(String name, int altitude, int fee) { }. (a) Name the artifacts the compiler generates. (b) Predict equals, the agreement of the two hash codes, and the HashSet size for two instances built with ("Kalsubai", 1646, 500). (c) Explain why the stranding hazard met above cannot happen on this record.',
            solution: [
              'Take the one line and read what the compiler writes from it: the private final fields, the canonical constructor, the accessors name(), altitude() and fee(), equals, hashCode and toString. Six artifacts, none of them the club’s to write wrong.',
              'So, for (b): the generated equals compares all three components of the two instances — true. The generated hashCode derives from the same components, so the two codes match. And the HashSet files both under one code, asks equals inside one room, refuses the second add — size() is 1.',
              'Now, for (a)’s consequence: the generated pair reads one component list, so the one-way law — equal objects, equal codes — holds by construction, not by diligence.',
              'Check (c): the components are implicitly final — no setFee exists, no field a hashCode reads can ever change after construction, so an entry’s code can never drift from the room it was filed in.',
              'Hence the record’s verdict on the whole lesson: the forgotten hashCode, the mismatched field list and the drifting key are all handwriting bugs, and a record has no handwriting — the bug class is extinct by construction.',
            ],
            answer: '(a) The final fields, the canonical constructor, the accessors, equals, hashCode and toString. (b) equals true, hash codes match, size 1. (c) The final components cannot change, so the code can never drift from its bucket — no stranding.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 33 part part-jav33-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE ONE-LINE EXPANSION: record Trail(...) {} on    */
/* the left, unfolding into the six artifacts the compiler writes on   */
/* the right (constructor, accessors, equals, hashCode, toString,     */
/* deconstruction).                                                   */
/* ------------------------------------------------------------------ */

function jav33ExpandSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 460" role="img" aria-label="The one-line expansion. On the left, the record declaration — record Trail with components String name, int altitude, int fee, in an empty-bodied one line. An arrow labelled compiler writes leads to six artifact boxes on the right: one, the canonical constructor Trail of String name, int altitude, int fee; two, the component accessors name, altitude and fee — component-style, with no get prefix; three, equals — every component compared, all five laws held; four, hashCode — the same components hashed, the 3.2 law by construction; five, toString printing Trail[name=Kalsubai, altitude=1646, fee=500]; six, the deconstruction — the header as a recipe pattern matching consumes. The bottom strip states: one line in, six artifacts out — the 3.2 bug class, equals written without hashCode, cannot happen on a record.">`)
  parts.push(`<defs><marker id="jav33exViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="430" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the one-line expansion — one line of record, six artifacts written by the compiler</text>`)
  // left card — the one line
  parts.push(`<rect x="24" y="56" width="220" height="308" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="134" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">THE ONE LINE</text>`)
  parts.push(`<text x="134" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the whole declaration</text>`)
  parts.push(`<rect x="44" y="118" width="180" height="132" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="134" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">record Trail(</text>`)
  parts.push(`<text x="134" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">String name,</text>`)
  parts.push(`<text x="134" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">int altitude,</text>`)
  parts.push(`<text x="134" y="220" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">int fee) { }</text>`)
  parts.push(`<text x="134" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the header names every</text>`)
  parts.push(`<text x="134" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">component — the compiler</text>`)
  parts.push(`<text x="134" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">writes the rest</text>`)
  parts.push(`<text x="134" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">JDK 14 preview · JDK 16 final</text>`)
  // the arrow
  parts.push(`<line x1="250" y1="210" x2="320" y2="210" stroke="#7c3aed" stroke-width="2" marker-end="url(#jav33exViolet)"/>`)
  parts.push(`<text x="285" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">compiler</text>`)
  parts.push(`<text x="285" y="232" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">writes</text>`)
  // the six artifact boxes
  const boxes: { x: number; y: number; n: string; name: string; color: string; d1: string; d2: string }[] = [
    { x: 330, y: 56, n: '1', name: 'the canonical constructor', color: '#2563eb', d1: 'Trail(String name,', d2: 'int altitude, int fee)' },
    { x: 590, y: 56, n: '2', name: 'the component accessors', color: '#059669', d1: 'name() · altitude() · fee()', d2: 'component-style — no get prefix' },
    { x: 330, y: 162, n: '3', name: 'equals', color: '#7c3aed', d1: 'every component compared —', d2: 'all five laws held' },
    { x: 590, y: 162, n: '4', name: 'hashCode', color: '#7c3aed', d1: 'the same components hashed —', d2: 'the 3.2 law by construction' },
    { x: 330, y: 268, n: '5', name: 'toString', color: '#7c3aed', d1: 'Trail[name=Kalsubai,', d2: 'altitude=1646, fee=500]' },
    { x: 590, y: 268, n: '6', name: 'the deconstruction', color: '#d97706', d1: 'the header as a recipe —', d2: 'pattern matching consumes it' },
  ]
  for (const b of boxes) {
    parts.push(`<rect x="${b.x}" y="${b.y}" width="246" height="92" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<rect x="${b.x + 12}" y="${b.y + 12}" width="24" height="24" rx="5" fill="#1e293b"/>`)
    parts.push(`<text x="${b.x + 24}" y="${b.y + 29}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">${b.n}</text>`)
    parts.push(`<text x="${b.x + 123}" y="${b.y + 32}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${b.color}">${b.name}</text>`)
    parts.push(`<text x="${b.x + 123}" y="${b.y + 58}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${b.d1}</text>`)
    parts.push(`<text x="${b.x + 123}" y="${b.y + 78}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${b.d2}</text>`)
  }
  // the bottom law strip
  parts.push(`<rect x="24" y="384" width="812" height="62" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="430" y="409" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">one line in — six artifacts out: constructor · accessors · equals · hashCode · toString · deconstruction</text>`)
  parts.push(`<text x="430" y="431" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the 3.2 bug class — equals written without hashCode — cannot happen on a record</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks33a: Block[] = [
  {
    kind: 'heading',
    text: 'Data that is just data',
  },
  {
    kind: 'para',
    text: 'Chapter 3 gave the club’s facts a home in the language. Do you remember the two builders? Lesson 3.1 built Member. It gave her six fields. It gave her three chained constructors. Its static counter reached 5. Lesson 3.2 put Trail on the witness stand. It proved equals and hashCode inseparable. The hand-written class with both overridden held 1 entry in the HashSet. The class that forgot hashCode silently held 2. Now stand back from all that honest work. Ask a small question. What was most of it *for*? The Trail of 3.2 never really had behaviour. It held a name, an altitude and a fee. Every method it carried — the constructor, the accessors, equals, hashCode, toString — existed only to serve those three values. That shape is everywhere in the club’s books. A fee entry is that shape. A season tuple is that shape. A row of the trail table is that shape. Data. Ceremony around the data. Nothing else. Once you see the shape, you cannot unsee it.',
  },
  {
    kind: 'para',
    text: 'Give the shape its name. A **data carrier** is a type whose whole job is to hold values honestly. It constructs them. It reads them back. It compares them, hashes them and prints them. It has no behaviour of its own beyond that service. Can you write such a type by hand? Java let programmers do it for most of the language’s life. And the cost was never the typing. The cost was the forgetting. A tired programmer skips one method, and the compiler says nothing. The 3.2 proof showed a Trail class whose equals was overridden while its hashCode was not. The class compiled happily. It ran happily. It answered the HashSet question wrongly — two entries where one was true. Why? Equal objects had landed in different buckets. The ceremony was the bug surface. So picture a form of declaration that makes the ceremony impossible to get wrong. It would kill the whole bug class at one stroke.',
  },
  {
    kind: 'para',
    text: 'Java 16 shipped exactly that form. It is called a **record** — the language’s one-line way to declare a data carrier. The record was previewed in JDK 14. It was delivered as a final language feature in JDK 16. A record has two parts. The **header** names every value the carrier holds. Then comes the body, and the body is usually empty. Empty, because the compiler fills in the work. Here is the club’s Trail as a record:',
  },
  {
    kind: 'algorithm',
    title: 'The one line — Trail as a record',
    lines: [
      { code: 'record Trail(String name, int altitude, int fee) { }', note: 'the whole declaration: a header of three components, an empty body — nothing else to write' },
    ],
    note: 'One line stands for everything 3.2 wrote by hand — and, as the census below shows, for one artifact more than the hand-written version ever carried.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Record',
        def: 'A class-like declaration for transparent, immutable data — data anyone may read and nobody may change. You write a header listing the carrier’s components. From that header the compiler writes the fields and six artifacts: the constructor, the accessors, equals, hashCode, toString and the deconstruction. Declared with the record keyword. A final form of class, so it cannot be extended.',
      },
      {
        term: 'Component',
        def: 'One named value in a record’s header. Name, altitude and fee are Trail’s three components. Each one becomes a private final field of the record. Each one also grows a component-style accessor with the same name.',
      },
      {
        term: 'Data carrier',
        def: 'A type whose whole job is to hold values. It constructs them, reads them, compares them, hashes them and prints them. It has no behaviour of its own. The season book’s trail rows are the picture: each holds a name, a height and a fee — and does nothing else. The record is the language’s dedicated declaration for this shape.',
      },
      {
        term: 'Immutable',
        def: 'Unchangeable after construction. An immutable object sits in exactly one state — the state it was born in. So you can share it freely, even between threads, with no locking. Ch. 2 met the idea in String. Records make it the default, not a discipline.',
      },
      {
        term: 'Canonical constructor',
        def: 'The constructor whose parameter list matches the record header exactly — Trail(String name, int altitude, int fee). Every record has one. The compiler writes it for you, unless the body asks to help — and that helper is the compact constructor of the next section.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'JDK 14 preview, JDK 16 final — the record’s short road',
    text: 'Records entered the language as a preview feature in JDK 14. They were delivered as a final feature in JDK 16. By Java standards, that is a short road. The question behind them was old. For years the community had circled it. How should a language say "this type is nothing but its data" without a page of ceremony? The answer that shipped is the one this lesson walks. Its parts: immutable components, generated equality, and a header pattern matching can consume. The preview year mattered too. The form landed only after its semantics had been argued honest.',
  },
  {
    kind: 'para',
    text: 'The craft pole said it first, and it is worth hearing the echo. Effective Java item 17 says: minimise mutability. It prices the immutable class by five rules. Provide no mutator methods. Prevent subclassing. Make all fields final. Make all fields private. Keep exclusive access to any mutable component. Now watch the record. It is the language itself compressing the first four rules into a single header. The components are final by law. The class cannot be extended. And no mutator can be declared, because no field can be reassigned. The fifth rule — the mutable-component hazard — the record cannot enforce for you. This lesson prices that hazard honestly below. And what does the record add beyond the craft? One guarantee, the one this chapter needs most: the equality ceremony is generated, not remembered. That is the gift you are about to open.',
  },
  {
    kind: 'heading',
    text: 'The record census: six artifacts from one line',
  },
  {
    kind: 'para',
    text: 'Here is the census that gives the lesson its name. From the single line record Trail(String name, int altitude, int fee) { }, the compiler generates six artifacts. Count them on your fingers. The **canonical constructor** carries the header’s exact shape. The **component accessors** come one per component. They are named name(), altitude() and fee(). The equals compares every component. The hashCode hashes exactly the same components. The toString prints the honest bracketed form. And the sixth artifact, the **deconstruction**, is not a method at all. It is the header itself. Pattern matching can consume it to take a record back apart, one component at a time. Six artifacts. And not one of them typed by the club.',
  },
  {
    kind: 'list',
    items: [
      '**The canonical constructor** — Trail(String name, int altitude, int fee): the header’s shape, the only door a Trail comes through.',
      '**The component accessors** — name(), altitude(), fee(): one per component, component-style, never get-prefixed.',
      '**equals** — every component compared, all five laws of the 3.2 contract held.',
      '**hashCode** — the same components hashed: the 3.2 law obeyed by construction, never by discipline.',
      '**toString** — the honest bracketed census, Trail[name=Kalsubai, altitude=1646, fee=500].',
      '**The deconstruction** — the header as a recipe pattern matching consumes to pull a record apart.',
    ],
  },
  {
    kind: 'figure',
    caption: 'The one-line expansion. Left: the whole declaration — record Trail(String name, int altitude, int fee) { }. Right: the six artifacts the compiler writes from it. The canonical constructor. The component accessors name(), altitude() and fee(). equals. hashCode. toString. And the deconstruction. The bottom strip states the verdict: the 3.2 bug class — equals written without hashCode — cannot happen on a record.',
    svg: jav33ExpandSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the naming law first. It startles programmers who grew up on getters. The accessors are component-style. They are name(), altitude(), fee() — the same word as the component. Not getName(), getAltitude(), getFee(). So where does the get prefix come from? From the **bean convention** — the get-prefixed naming style of the mutable class world, where getters and setters travel in pairs. A record has no setters to pair with. So Java chose the component name over the prefix. And yes, a field and a method may share a name. The parentheses tell them apart. The result reads well at the call site. kalsubai.altitude() names exactly the component it returns. Try saying it out loud. It sounds like the header.',
  },
  {
    kind: 'table',
    caption: 'The accessor census — component-style, by the record’s law, beside the bean convention a hand-written class would carry.',
    head: ['Component', 'The record generates', 'The bean convention would say'],
    rows: [
      ['name — a String', 'String name()', 'String getName()'],
      ['altitude — an int', 'int altitude()', 'int getAltitude()'],
      ['fee — an int', 'int fee()', 'int getFee()'],
    ],
  },
  {
    kind: 'para',
    text: 'The census names the callable artifacts. Underneath them sits the state. Each component becomes a private final field. It is **implicitly final** — final by the language’s own law, not by the programmer’s discipline. That is why no setter can ever exist. That is why the record is called an immutable data carrier. What follows is the compiler’s equivalent, written as you would have had to write it. It is the listing a hand-author produces to stand in for the one line above. Read it twice. Once for respect. Once for suspicion. Every line in it is a line the 3.2 proof showed a human can forget.',
  },
  {
    kind: 'algorithm',
    title: 'The compiler’s equivalent — what the one line stands for',
    lines: [
      { code: 'final class Trail {', note: 'records are implicitly final — no subclasses, ch. 4’s doorstep' },
      { code: '  private final String name;', note: 'the header’s first component — a field, immutable by law' },
      { code: '  private final int altitude;', note: 'the second — the same three words every time' },
      { code: '  private final int fee;', note: 'the third' },
      { code: '  Trail(String name, int altitude, int fee) {', note: 'ARTIFACT 1 — the canonical constructor, the header’s shape' },
      { code: '    this.name = name;', note: 'the implicit assignments, written by the compiler' },
      { code: '    this.altitude = altitude;' },
      { code: '    this.fee = fee;' },
      { code: '  }' },
      { code: '  public String name() { return name; }', note: 'ARTIFACT 2 — the accessors, component-style' },
      { code: '  public int altitude() { return altitude; }', note: 'no get prefix — the record’s naming law' },
      { code: '  public int fee() { return fee; }', note: 'one accessor per component, three in all' },
      { code: '  public boolean equals(Object other) {', note: 'ARTIFACT 3 — every component compared' },
      { code: '    return other instanceof Trail t', note: 'the type test and the cast in one — pattern matching' },
      { code: '        && t.name.equals(name) && t.altitude == altitude' },
      { code: '        && t.fee == fee;' },
      { code: '  }' },
      { code: '  public int hashCode() {', note: 'ARTIFACT 4 — the same components hashed' },
      { code: '    return Objects.hash(name, altitude, fee);', note: 'the 3.2 law held by construction' },
      { code: '  }' },
      { code: '  public String toString() {', note: 'ARTIFACT 5 — the honest form' },
      { code: '    return "Trail[name=" + name + ", altitude=" + altitude' },
      { code: '        + ", fee=" + fee + "]";' },
      { code: '  }' },
      { code: '}', note: 'ARTIFACT 6 — the deconstruction — is not a method: the header itself teaches pattern matching to take a Trail apart, so it has no line in this listing' },
    ],
    note: 'The listing is the contract made visible: same fields, same assignments, same comparisons, same hash inputs, same printed form — but written by the compiler, every time, from one line.',
  },
  {
    kind: 'para',
    text: 'Print one record. Read what comes back. The generated toString is honest. It names the record. It brackets the state. It lists every component in declaration order — Trail[name=Kalsubai, altitude=1646, fee=500]. Now compare. 3.1 buried an identity hex: Member@1b6d3586. That is a class name at an address. It says nothing the club cared about. Then compare the hand-written member form "Asha (G, Pune, 412 km)" — the honest override 3.1 priced. The record’s form is a census. Every component, by name, in order, nothing hidden. A toString that forgets a component is a small lie. A generated one cannot forget.',
  },
  {
    kind: 'table',
    caption: 'The record session — one record, every generated method answering in turn.',
    head: ['Expression', 'Value', 'The artifact answering'],
    rows: [
      ['new Trail("Kalsubai", 1646, 500)', 'the record k', 'the canonical constructor — artifact 1'],
      ['k.name()', 'Kalsubai', 'the component accessor — artifact 2'],
      ['k.altitude()', '1646', 'the component accessor — artifact 2'],
      ['k.fee()', '500', 'the component accessor — artifact 2'],
      ['k.toString()', 'Trail[name=Kalsubai, altitude=1646, fee=500]', 'the honest toString — artifact 5'],
      ['k.equals(new Trail("Kalsubai", 1646, 500))', 'true', 'generated equals — artifact 3'],
      ['k.hashCode() == new Trail("Kalsubai", 1646, 500).hashCode()', 'true', 'generated hashCode — artifact 4'],
    ],
  },
  {
    kind: 'para',
    text: 'Now cash the verdict 3.2 paid for. Build two records from the same three components. k1 = new Trail("Kalsubai", 1646, 500). k2 = new Trail("Kalsubai", 1646, 500). Now ask the generated methods. equals answers true. Every component agrees. The hashCodes match. The same three components feed the same hash. Drop both into a HashSet. The set holds exactly 1 entry. The hash lands both in one bucket. equals confirms. The census closes. Remember the hand-written class that forgot hashCode? It held 2. The record cannot forget. That is the whole promise of the record, kept by the compiler. So the inseparability verdict — override equals, and hashCode must follow — changes shape. It stops being a discipline the programmer maintains. It becomes a fact the compiler maintains.',
  },
  {
    kind: 'equation',
    latex: 'x \\equiv y \\;\\Rightarrow\\; h(x) = h(y)',
    note: 'The record law, cashed. If two Trail records are equal — every component agrees — then their hash codes are equal too. Both methods are generated from the same header. So the implication cannot fail. The 3.2 discipline is now a guarantee.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Expand the record into its artifacts and name each',
    steps: [
      'Take the one line — record Trail(String name, int altitude, int fee) { } — and read its header as an order form. Three components: name a String, altitude an int, fee an int. The empty braces say "write everything for me."',
      'So, the first artifact: the canonical constructor Trail(String name, int altitude, int fee). It has the exact shape of the header. It is the only door through which a Trail comes into existence.',
      'Now, the second: the three component accessors — name(), altitude() and fee(). One per component. Component-style. No get prefix anywhere. The hand-written class would carry the trio getName(), getAltitude(), getFee().',
      'Check the middle three. equals compares all three components. hashCode hashes exactly the same three — the 3.2 law, same fields as equals, obeyed by construction. toString prints the honest census Trail[name=Kalsubai, altitude=1646, fee=500].',
      'Hence the sixth: the deconstruction. The same header doubles as a recipe. Pattern matching consumes that recipe to take a Trail back apart. Six artifacts from one line, and the compiler wrote every one.',
    ],
    answer: 'The six artifacts: the canonical constructor; the accessors name(), altitude(), fee(); equals; hashCode; toString; the deconstruction. The honest toString reads Trail[name=Kalsubai, altitude=1646, fee=500], and two same-component records are equals-true with matching hashCodes.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The record census is standing exam material',
    text: 'The OCA and OCP registers ask it straight. Which methods does a record generate? The constructor, the accessors, equals, hashCode, toString — six artifacts with the header’s deconstruction. What are the accessors called? Component-style — name(), not getName(). May a record be extended? No. May its components be reassigned? No again — implicitly final, both. The AP CS A Class-and-Object units ride the same census one register down. They ask you to write a record, read the generated toString, and predict whether two same-component instances are equal. Learn the census as a list you can recite. The options on the paper are always the near-misses.',
  },
  {
    kind: 'para',
    text: 'Honesty cuts both ways. So price the wrong tool too. When is a record wrong? When the data is not the whole story. A fee ledger that must accumulate a running total is mutable state. And Member behaves. It counts its own population with a static field. It owns a constructor census. So Member remains a class, not a row. A record is wrong when the representation may evolve. A class can change its private fields without touching a single caller. A record’s header is a public promise about its shape. The craft tip is the one the ground gives. Use a record for immutable data that is completely described by a set of values. Use a class when the data is mutable or the representation may change. And what the club keeps in records — Trail above all — is exactly that completely-described, never-changing shape.',
  },
]

// ---------------------------------------------------------------------------
// seat 33 part part-jav33-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE COMPACT GATE: the compact constructor as a      */
/* gate the parameter values pass before the fields set; the green    */
/* exit (the record born) and the red exit (the exception card).      */
/* ------------------------------------------------------------------ */

function jav33GateSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 470" role="img" aria-label="The compact gate. Two calls approach the gate panel: the passing call, new Trail of Kalsubai, 1646, 500, and the failing call, new Trail of Rajgad, minus 1318, 400 — a sign error. The gate is the compact constructor, Trail with no parameter list: if altitude is at most zero, throw new IllegalArgumentException with the message altitude must be positive. The green exit: 1646 passes, the implicit assignments run, and the record is born — Trail[name=Kalsubai, altitude=1646, fee=500], immutable from birth. The red exit: minus 1318 fails the check, the exception is thrown before the fields set, and no Trail object exists. The bottom strip states the prelude law: the compact body may read and fix the parameter variables, never this.altitude; the compiler writes the field assignments after the body.">`)
  parts.push(`<defs><marker id="jav33gtGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker><marker id="jav33gtRed" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/></marker></defs>`)
  parts.push(`<text x="430" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the compact gate — the check runs before the fields set</text>`)
  // left: the two calls
  parts.push(`<rect x="24" y="56" width="232" height="104" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="140" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">THE CALL THAT PASSES</text>`)
  parts.push(`<text x="140" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">new Trail(</text>`)
  parts.push(`<text x="140" y="126" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">"Kalsubai", 1646, 500)</text>`)
  parts.push(`<rect x="24" y="232" width="232" height="104" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="140" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">THE CALL THAT FAILS</text>`)
  parts.push(`<text x="140" y="280" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">new Trail(</text>`)
  parts.push(`<text x="140" y="302" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">"Rajgad", −1318, 400)</text>`)
  // the gate
  parts.push(`<rect x="308" y="56" width="236" height="280" rx="10" fill="#1e293b"/>`)
  parts.push(`<text x="426" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">THE COMPACT GATE</text>`)
  parts.push(`<text x="426" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">Trail { … } — no parameter list</text>`)
  parts.push(`<text x="426" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">Trail {</text>`)
  parts.push(`<text x="426" y="154" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">if (altitude &lt;= 0)</text>`)
  parts.push(`<text x="426" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">throw new</text>`)
  parts.push(`<text x="426" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">IllegalArgumentException(</text>`)
  parts.push(`<text x="426" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">"altitude must be</text>`)
  parts.push(`<text x="426" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">positive");</text>`)
  parts.push(`<text x="426" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">}</text>`)
  parts.push(`<text x="426" y="294" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">the prelude — it reads and</text>`)
  parts.push(`<text x="426" y="312" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">fixes the parameters,</text>`)
  parts.push(`<text x="426" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">never the fields</text>`)
  // arrows: calls into the gate
  parts.push(`<line x1="260" y1="108" x2="302" y2="108" stroke="#059669" stroke-width="2" marker-end="url(#jav33gtGreen)"/>`)
  parts.push(`<line x1="260" y1="284" x2="302" y2="284" stroke="#dc2626" stroke-width="2" marker-end="url(#jav33gtRed)"/>`)
  // green exit: the record is born
  parts.push(`<line x1="548" y1="120" x2="594" y2="120" stroke="#059669" stroke-width="2" marker-end="url(#jav33gtGreen)"/>`)
  parts.push(`<text x="571" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">1646</text>`)
  parts.push(`<text x="571" y="140" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">passes</text>`)
  parts.push(`<rect x="600" y="64" width="236" height="132" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="718" y="86" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">THE RECORD IS BORN</text>`)
  parts.push(`<text x="718" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">Trail[name=Kalsubai,</text>`)
  parts.push(`<text x="718" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">altitude=1646, fee=500]</text>`)
  parts.push(`<text x="718" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the implicit assignments ran —</text>`)
  parts.push(`<text x="718" y="178" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">immutable from birth</text>`)
  // red exit: the refusal
  parts.push(`<line x1="548" y1="300" x2="594" y2="300" stroke="#dc2626" stroke-width="2" marker-end="url(#jav33gtRed)"/>`)
  parts.push(`<text x="571" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">−1318</text>`)
  parts.push(`<text x="571" y="322" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">fails</text>`)
  parts.push(`<rect x="600" y="252" width="236" height="128" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="718" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">REFUSED — NO OBJECT</text>`)
  parts.push(`<text x="718" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">IllegalArgumentException:</text>`)
  parts.push(`<text x="718" y="320" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">"altitude must be positive"</text>`)
  parts.push(`<text x="718" y="350" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">thrown before the fields set —</text>`)
  parts.push(`<text x="718" y="368" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">no Trail object exists</text>`)
  // the law strip
  parts.push(`<rect x="24" y="404" width="812" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="430" y="427" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the compact body is the prelude — it may read and fix the parameter variables, never this.altitude</text>`)
  parts.push(`<text x="430" y="449" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">after the body, the compiler itself writes this.name = name · this.altitude = altitude · this.fee = fee</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks33b: Block[] = [
  {
    kind: 'heading',
    text: 'The compact constructor: a gate before the fields',
  },
  {
    kind: 'para',
    text: 'The one-line record has one blind spot. Honesty demands it be named. A header cannot check its own inputs. It only lists names and types. It cannot look at the values. And the club’s data carries laws. An altitude is positive. A fee is a whole number of rupees. A trail has a name. A carrier that accepts any int at all can hold nonsense as easily as it holds Kalsubai. In the class world, validation lives in the constructor body. It is an if that throws. The record keeps the same law, with a strange and beautiful form. It is called the **compact constructor** — validation without a parameter list. The club’s gate refuses any Trail whose altitude is not positive. And it does so inside a declaration whose header is still written exactly once.',
  },
  {
    kind: 'para',
    text: 'Read the form slowly. Every deliberate difference from an ordinary constructor is a rule. The compact constructor repeats nothing. No parameter list — the header already names the parameters. Its body is a **prelude** — a part that runs before the fields are set. It works over the parameter variables themselves. It may read them. It may even reassign them. What it may never do is read or assign the instance fields. this.altitude is out of bounds, because the fields do not exist yet. When the body ends, the compiler writes the assignments itself. this.name = name. this.altitude = altitude. this.fee = fee. The gate checks. The compiler sets.',
  },
  {
    kind: 'algorithm',
    title: 'The gate — Trail with a compact constructor',
    lines: [
      { code: 'record Trail(String name, int altitude, int fee) {', note: 'the header — unchanged, still the whole state, written once' },
      { code: '  Trail {', note: 'the compact constructor: no parameter list — the header is never repeated' },
      { code: '    if (altitude <= 0)', note: 'the gate reads the PARAMETER — not this.altitude, which does not exist yet' },
      { code: '      throw new IllegalArgumentException(', note: 'the refusal — thrown before any object is born' },
      { code: '          "altitude must be positive");', note: 'the message the exception card carries' },
      { code: '  }', note: 'the prelude ends here — the compiler now writes the field assignments' },
      { code: '}', note: 'the body closes — everything else was generated' },
    ],
    note: 'The compact form exists so the header is written exactly once. Assigning this.altitude inside the body would be a compile-time error — the fields are the compiler’s to set, after the gate.',
  },
  {
    kind: 'figure',
    caption: 'The compact gate. Two calls walk up to the gate. One is new Trail("Kalsubai", 1646, 500). The other is a sign-error call: new Trail("Rajgad", −1318, 400). The gate’s body checks the parameter altitude before the fields set. The green exit: 1646 passes, the implicit assignments run, and the record is born — immutable from its first breath. The red exit: −1318 fails the check. The gate throws IllegalArgumentException("altitude must be positive"). No object exists at all. The bottom strip states the prelude law.',
    svg: jav33GateSvg(),
  },
  {
    kind: 'table',
    caption: 'The gate verdicts — every club trail passes; the sign error is refused before any object exists.',
    head: ['The call', 'The gate checks', 'The verdict'],
    rows: [
      ['new Trail("Kalsubai", 1646, 500)', '1646 > 0 — passes', 'born: Trail[name=Kalsubai, altitude=1646, fee=500]'],
      ['new Trail("Harishchandragad", 1422, 450)', '1422 > 0 — passes', 'born: Trail[name=Harishchandragad, altitude=1422, fee=450]'],
      ['new Trail("Rajgad", 1318, 400)', '1318 > 0 — passes', 'born: Trail[name=Rajgad, altitude=1318, fee=400]'],
      ['new Trail("Rajgad", −1318, 400)', '−1318 fails the check', 'IllegalArgumentException: "altitude must be positive" — no object'],
    ],
  },
  {
    kind: 'para',
    text: 'The gate can heal as well as refuse. The compact body may reassign the parameter variables. So it can normalise a value on its way in. name = name.trim(); strips the stray spaces a tired trekker typed. The trimmed name is what the compiler later assigns to the field. The ground’s teaching example swaps two bounds that arrive in the wrong order. A low and a high are exchanged in the prelude, before they ever become fields. Every assignment inside the compact constructor routes through to the implicit fields. Fix the parameter, and the fixed value is what gets stored. One discipline to keep: know the difference between refusing and quietly rewriting. A gate that refuses teaches its caller. A gate that silently invents data teaches nobody. Refusing is the honest gate.',
  },
  {
    kind: 'para',
    text: 'Why can no setter exist, even for the healer? Because the components are implicitly final. The language pins them, not the programmer. A final field can be assigned exactly once — in construction. And the compact constructor is construction. After the prelude and the implicit assignments, the record is sealed. Here is the deep reason records are called immutable data carriers. Not because mutation is discouraged. Because mutation is structurally impossible. Chapter 2 met the pattern in String. Every modification produced a new object, never an edit. Effective Java item 17 prices it as the quiet advantage. An immutable object is in exactly one state — the state it was created in. So you can share it freely between threads, with no locking and no surprises.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The mutable-component leak',
    text: 'Implicitly final is not the same as deeply immutable. Picture a record whose component is a reference to a mutable object — an array, a list, a date-like type. The record holds that reference forever. But it cannot freeze the object it names. A caller can reach through the accessor and mutate the state the record appears to own. Item 17’s fifth clause prices the repair. Keep exclusive access to mutable components. For a record, the honest counsel is simply this: do not put mutable component types in the header at all. Trail’s String, int and int are safe. A record carrying a list of boot sizes would not be — however final its field.',
  },
  {
    kind: 'para',
    text: 'One artifact of the census was deferred. Here is its paragraph. The **deconstruction** is the header read backwards. Pattern matching — the preview-era feature that arrived alongside records — can take a record apart as easily as the constructor put it together. 3.2 wrote the type test and the cast as two steps. The pattern era writes if (t instanceof Trail(String n, int a, int f)) instead. That one line binds all three components in one breath. Now n, a and f name the trail’s state, taken back out of the record. So the header is a recipe in both directions. Construct from components. Deconstruct to components. That two-way symmetry is the sixth artifact of the census.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The gate makes nonsense unrepresentable',
    text: 'A class with a validating constructor still lets a bad value reach the fields. How? Any constructor can forget to validate. And 3.1’s census counted three constructors. Each one had to remember. A record has one door — the canonical constructor — and the compact gate stands in it. After the gate, an invalid Trail cannot be constructed. It cannot be printed, compared or hashed. Why? Because it cannot exist. So validation moved house. It used to say "every constructor must remember." Now it says "the one door remembers for everyone." The whole failure mode of forgotten ceremony — which the record census killed for equality — the gate kills for validity. One form, two whole bug classes dead. In five-year-old words: a record has one door. A guard stands in that door. He checks every single bag. So a bad bag never gets inside. It cannot be lost later, because it never existed.',
  },
  {
    kind: 'heading',
    text: 'The package census: namespaces and doors',
  },
  {
    kind: 'para',
    text: 'Data carriers still need somewhere to live. And the club now owns a small estate: Member, Trail, RosterMain, and the season book that ties them together. Java’s estate law is the **package** — a named collection of classes. A package is a **namespace**, a named home for names. Its first job is the one databases solve with keys: uniqueness of names. Picture two clubs in two cities. Both write a Trail class. In one directory, their class files would collide. In different packages, both are fine. Why? A class’s full name is its package plus its own name. The convention the ground teaches is the reversed Internet domain — com.horstmann for a company. The club’s own estate is named the same honest way: package stc.roster. stc for the Sahyadri Trek Club. roster for the season book. The declaration is one line. It is the first line of the file, before any code.',
  },
  {
    kind: 'para',
    text: 'The package statement brings a filing law with it. The directory must match the package. A class declared package stc.roster; lives in the source file stc/roster/Trail.java. The compiler writes its class file to stc/roster/Trail.class. Dots in the package name. Slashes in the path. One level per name. Work from the base directory — the one containing stc — and the compiler finds sources through the tree. And what about a file with no package statement? It belongs to the unnamed package. Every program so far in this book has quietly lived there. Two cautions from the ground complete the law. First: a source file can hold only one public class, and the file’s name must match that class. Second: nested packages are unrelated. java.util and java.util.jar share a prefix and nothing else, for the compiler treats each package as its own collection. And here is a trap. The compiler will even compile a misfiled source without complaint. It is the virtual machine that refuses. It hunts stc/roster/Trail.class through the class path and finds nothing. So file the sources where the package says, and both programs stay happy.',
  },
  {
    kind: 'algorithm',
    title: 'Trail.java, filed — the package declaration as the first line',
    lines: [
      { code: 'package stc.roster;', note: 'the first line of the file — the namespace, declared before anything else' },
      { code: 'record Trail(String name, int altitude, int fee) {', note: 'the record — now a resident of stc.roster' },
      { code: '  Trail {', note: 'the gate, from the section above' },
      { code: '    if (altitude <= 0)', note: 'the gate’s law, unchanged by the move' },
      { code: '      throw new IllegalArgumentException("altitude must be positive");' },
      { code: '  }' },
      { code: '}', note: 'the file is Trail.java, filed at stc/roster/Trail.java' },
    ],
    note: 'One package statement per file, first line. The compiled twin lands at stc/roster/Trail.class — the directory matching the package, the rule the JAR walk below depends on.',
  },
  {
    kind: 'para',
    text: 'Residents of one package may use each other freely. From outside, a class must be named. Java offers three disciplines for the naming. The first is the fully qualified name. It writes the package at every use — stc.roster.Trail t = new stc.roster.Trail(...); — honest and exhausting. The second is the **single-type import**. It names one class once, at the top of the file: import stc.roster.Trail; From then on, the bare name Trail means that class and no other. The third is the **on-demand import**. It names the package once: import stc.roster.*; Now every class in that package is reachable by its bare name. But mind the star. The star is one package deep. It does not reach into subpackages. And there is no double star for a tree of packages.',
  },
  {
    kind: 'table',
    caption: 'The import census — three disciplines for naming a class from another package, plus the static cousin.',
    head: ['Form', 'Written as', 'What it does'],
    rows: [
      ['fully qualified name', 'stc.roster.Trail t;', 'names the package at every use — never wrong, never brief'],
      ['single-type import', 'import stc.roster.Trail;', 'imports exactly one class — the reader sees precisely which'],
      ['on-demand import', 'import stc.roster.*;', 'reaches every class in one package — one level only, never subpackages'],
      ['static import', 'import static java.lang.System.out;', 'imports a static member by its own name — out.println(...) with no System prefix'],
    ],
  },
  {
    kind: 'para',
    text: 'The on-demand import carries the one trap in the census. It is a compile-time trap. That is the kindest kind. Here is the scene. Both java.util and java.sql — two real, ordinary packages of the standard library — carry a class named Date. Import both on demand. Then write the bare name Date d;. The compiler finds two candidates. It cannot choose between them. It refuses the file with a compile-time error — not a run-time surprise. Two escapes exist. Both are census answers. Escape one: add the single-type import — import java.util.Date; — which beats the on-demand form. Escape two: write the fully qualified name at every use, and let no import decide at all. And note what does not matter. The order of the imports. Fully qualified names must be unique. So ordering can never be the tiebreaker.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The ambiguity trap, priced',
    text: 'The Date collision — java.util against java.sql under two on-demand imports — is the standing exam witness. The escape families are exactly two. One: a specific import. Two: the fully qualified name at every use. And here is the deeper counsel. Import specifically when you can. Why? The specific import is documentation. The reader of the file sees exactly which classes the file uses. No wildcard can promise that later — when a package grows a new name that collides with yours.',
  },
  {
    kind: 'para',
    text: 'Close the census with the tool law that trips beginners. Two programs, two languages. The compiler operates on files. javac stc/roster/Trail.java reads a path, with slashes, and writes stc/roster/Trail.class. The launcher loads classes. java stc.roster.RosterMain names a class, with dots, and the virtual machine hunts for it through the **class path** — the list of places to look. Until this lesson, that list has simply been the current directory. Slashes for files. Dots for classes. One estate, two addressing systems. And carry one fact into the next section. In the bytecode itself, every reference to another class uses the fully qualified name. So the imports were convenience for the compiler’s human, all along. The machine never needed them.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The import census on the exam papers',
    text: 'OCA-style registers ask the forms cold. Single-type against on-demand. What the star reaches — one package, never a tree. What two on-demand imports sharing one class name produce — a compile-time error. And which escape wins — the single-type import. The AP CS A papers ride the same census one step earlier. They ask the order of the lines. Package statement first. Imports below it. Type declarations below those. Recite the order until it is reflex: package, imports, types.',
  },
]

// ---------------------------------------------------------------------------
// seat 33 part part-jav33-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE PACKAGE MAP: the directory room stc/roster      */
/* with its class files inside, the import arrows from the using      */
/* file outside, and the four access-level doors labeled.             */
/* ------------------------------------------------------------------ */

function jav33PackageSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 470" role="img" aria-label="The package map. Left: the using file SeasonReport.java, which lives outside the room in the unnamed package, carrying the two import forms — the single-type import of stc.roster.Trail and the on-demand import of stc.roster — drawn as two arrows into the room. Centre: the room — the package stc.roster, whose directory stc/roster holds Trail.class, Member.class and RosterMain.class, one class file per class, the directory matching the package. Right: the four access doors — private, the declaring class only; package-private with no modifier, every class inside stc.roster; protected, the room plus subclasses anywhere; public, everyone in every package. The bottom strip states that package stc.roster declares the namespace and the directory stc/roster must match it, and that the second door is the package boundary itself.">`)
  parts.push(`<defs><marker id="jav33pkBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker><marker id="jav33pkAmber" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#d97706"/></marker></defs>`)
  parts.push(`<text x="430" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the package map — a room, its import arrows, and the four access doors</text>`)
  // left: the using file
  parts.push(`<rect x="24" y="56" width="222" height="252" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="135" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">THE USING FILE</text>`)
  parts.push(`<text x="135" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">SeasonReport.java</text>`)
  parts.push(`<text x="135" y="124" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">lives outside the room —</text>`)
  parts.push(`<text x="135" y="142" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the unnamed package</text>`)
  parts.push(`<rect x="40" y="156" width="190" height="122" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="135" y="182" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">import stc.roster.Trail;</text>`)
  parts.push(`<text x="135" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">import stc.roster.*;</text>`)
  parts.push(`<text x="135" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">single-type · on-demand</text>`)
  parts.push(`<text x="135" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">the two import forms</text>`)
  // centre: the room
  parts.push(`<rect x="300" y="56" width="280" height="316" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="440" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">THE ROOM — package stc.roster</text>`)
  parts.push(`<text x="440" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the directory stc/roster/</text>`)
  const chips: { label: string }[] = [
    { label: 'Trail.class' },
    { label: 'Member.class' },
    { label: 'RosterMain.class' },
  ]
  const chipY = [116, 164, 212]
  for (let k = 0; k < 3; k++) {
    parts.push(`<rect x="340" y="${chipY[k]}" width="200" height="40" rx="6" fill="#1e293b"/>`)
    parts.push(`<text x="440" y="${chipY[k] + 25}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">${chips[k].label}</text>`)
  }
  parts.push(`<text x="440" y="280" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">one class file per class —</text>`)
  parts.push(`<text x="440" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the directory must match</text>`)
  parts.push(`<text x="440" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the package name</text>`)
  // the import arrows
  parts.push(`<line x1="250" y1="182" x2="294" y2="182" stroke="#2563eb" stroke-width="2" marker-end="url(#jav33pkBlue)"/>`)
  parts.push(`<line x1="250" y1="206" x2="294" y2="206" stroke="#d97706" stroke-width="2" marker-end="url(#jav33pkAmber)"/>`)
  // right: the four doors
  parts.push(`<text x="723" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">THE FOUR DOORS</text>`)
  const doors: { y: number; title: string; color: string; who: string }[] = [
    { y: 92, title: 'private', color: '#64748b', who: 'the declaring class only' },
    { y: 168, title: 'package-private — no modifier', color: '#059669', who: 'every class inside stc.roster' },
    { y: 244, title: 'protected', color: '#d97706', who: 'the room plus subclasses anywhere' },
    { y: 320, title: 'public', color: '#2563eb', who: 'everyone, in every package' },
  ]
  for (const d of doors) {
    parts.push(`<rect x="610" y="${d.y}" width="226" height="66" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
    parts.push(`<text x="723" y="${d.y + 22}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${d.color}">${d.title}</text>`)
    parts.push(`<text x="723" y="${d.y + 44}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${d.who}</text>`)
  }
  // the law strip
  parts.push(`<rect x="24" y="404" width="812" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="430" y="427" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">package stc.roster; declares the namespace — the directory stc/roster must match it</text>`)
  parts.push(`<text x="430" y="449" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the second door is the package boundary itself: no modifier means the room, and only the room</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE HONESTY PLATE: the class with hand-written    */
/* boilerplate on one side, the record one-liner on the other, the    */
/* same behaviour.                                                    */
/* ------------------------------------------------------------------ */

function jav33HonestySvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 430" role="img" aria-label="The honesty plate. Left panel, the class written by hand: the three private final fields written by hand, the constructor assigning every field, three get-prefixed accessors, equals comparing every component with every law obeyed, hashCode built with Objects.hash over the same fields, toString in the honest bracketed form — and any line of it can be forgotten: forget hashCode and the HashSet holds two. Right panel, the record in one line — record Trail of String name, int altitude, int fee, with an empty body — from which the compiler writes the fields, the constructor, the accessors, equals, hashCode, toString and the deconstruction; equals-true with matching hashCodes, the set holds one, correct by construction. The bottom strip: same behaviour — the class costs the whole left panel, the record costs one line, and only the record makes the forgotten hashCode impossible.">`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the honesty plate — the class written by hand, the record in one line</text>`)
  // left panel — the class by hand
  parts.push(`<rect x="24" y="56" width="360" height="280" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="204" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">THE CLASS, BY HAND</text>`)
  const hand = [
    'the three private final fields, written by hand',
    'the constructor — assign every field, no typo',
    'three accessors — the get-prefixed trio',
    'equals — every component compared, every law obeyed',
    'hashCode — Objects.hash over the same fields',
    'toString — the honest bracketed form',
  ]
  const handY = [112, 136, 160, 184, 208, 232]
  for (let k = 0; k < hand.length; k++) {
    parts.push(`<text x="44" y="${handY[k]}" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${hand[k]}</text>`)
  }
  parts.push(`<text x="204" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">and any line of it can be forgotten —</text>`)
  parts.push(`<text x="204" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">forget hashCode: the HashSet holds 2</text>`)
  // right panel — the record, one line
  parts.push(`<rect x="416" y="56" width="360" height="280" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="596" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">THE RECORD, ONE LINE</text>`)
  parts.push(`<rect x="432" y="98" width="328" height="80" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="596" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">record Trail(String name,</text>`)
  parts.push(`<text x="596" y="150" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">int altitude, int fee) { }</text>`)
  const free = [
    'the compiler writes the fields,',
    'the constructor, the accessors,',
    'equals, hashCode, toString —',
    'and the deconstruction',
  ]
  const freeY = [196, 216, 236, 256]
  for (let k = 0; k < free.length; k++) {
    parts.push(`<text x="596" y="${freeY[k]}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${free[k]}</text>`)
  }
  parts.push(`<text x="596" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">equals-true, hashCodes matching —</text>`)
  parts.push(`<text x="596" y="308" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">the set holds 1 — correct by construction</text>`)
  // the verdict strip
  parts.push(`<rect x="24" y="356" width="752" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="379" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">same behaviour — the class costs the whole left panel, the record costs one line</text>`)
  parts.push(`<text x="400" y="401" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">and only the record makes the forgotten hashCode impossible</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE JAR PACKAGING WALK: the .class files boxed    */
/* into roster.jar, and the classpath walk to RosterMain.              */
/* ------------------------------------------------------------------ */

function jav33JarSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 440" role="img" aria-label="The JAR walk. Left: the class files in the directory stc/roster — Trail.class, Member.class and RosterMain.class, one class file per class, bytecode only. Centre top: the command jar cvf roster.jar stc/roster/*.class — c to create, v for verbose, f for the file name. Centre bottom: the archive roster.jar, holding META-INF/MANIFEST.MF and the three class files under their stc/roster path, compressed in place and never extracted. Right top: the run command java -cp roster.jar stc.roster.RosterMain — the -cp flag names the class path. Right bottom: the loader looks inside the archive for stc/roster/RosterMain.class, the directory matching the package — slashes for files, dots for classes — and one JVM runs the book anywhere. The bottom strip: three class files boxed into one archive, the manifest along for the ride; the loader reads the archive in place, and stc/roster inside the JAR mirrors the package.">`)
  parts.push(`<defs><marker id="jav33jrBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker><marker id="jav33jrGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker><marker id="jav33jrViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="430" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the JAR walk — the class files boxed, the classpath run</text>`)
  // left: the class files
  parts.push(`<rect x="24" y="56" width="210" height="280" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="129" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">THE CLASS FILES</text>`)
  parts.push(`<text x="129" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">stc/roster/</text>`)
  const files = ['Trail.class', 'Member.class', 'RosterMain.class']
  const fileY = [118, 166, 214]
  for (let k = 0; k < 3; k++) {
    parts.push(`<rect x="40" y="${fileY[k]}" width="178" height="40" rx="6" fill="#1e293b"/>`)
    parts.push(`<text x="129" y="${fileY[k] + 25}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${files[k]}</text>`)
  }
  parts.push(`<text x="129" y="278" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one class file per class —</text>`)
  parts.push(`<text x="129" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">bytecode only</text>`)
  // centre top: the jar command
  parts.push(`<rect x="276" y="56" width="250" height="96" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="401" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">&gt; jar cvf roster.jar</text>`)
  parts.push(`<text x="401" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">stc/roster/*.class</text>`)
  parts.push(`<text x="401" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">c create · v verbose · f file</text>`)
  parts.push(`<line x1="401" y1="156" x2="401" y2="176" stroke="#2563eb" stroke-width="2" marker-end="url(#jav33jrBlue)"/>`)
  // centre bottom: the archive
  parts.push(`<rect x="276" y="180" width="250" height="156" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="401" y="204" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">roster.jar — the archive</text>`)
  parts.push(`<rect x="292" y="220" width="218" height="32" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="401" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">META-INF/MANIFEST.MF</text>`)
  parts.push(`<rect x="292" y="260" width="218" height="32" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="401" y="280" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">stc/roster/ — the 3 class files</text>`)
  parts.push(`<text x="401" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">compressed in place — never extracted</text>`)
  // right top: the run command
  parts.push(`<rect x="574" y="56" width="262" height="96" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="705" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">&gt; java -cp roster.jar</text>`)
  parts.push(`<text x="705" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">stc.roster.RosterMain</text>`)
  parts.push(`<text x="705" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">-cp names the class path</text>`)
  parts.push(`<line x1="705" y1="156" x2="705" y2="176" stroke="#059669" stroke-width="2" marker-end="url(#jav33jrGreen)"/>`)
  // right bottom: the loader
  parts.push(`<rect x="574" y="180" width="262" height="156" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="705" y="204" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">THE LOADER LOOKS INSIDE</text>`)
  parts.push(`<text x="705" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">stc/roster/RosterMain.class</text>`)
  parts.push(`<text x="705" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the directory matches the package —</text>`)
  parts.push(`<text x="705" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">slashes for files · dots for classes</text>`)
  parts.push(`<text x="705" y="308" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one JVM — the book runs anywhere</text>`)
  parts.push(`<line x1="530" y1="258" x2="568" y2="258" stroke="#7c3aed" stroke-width="2" marker-end="url(#jav33jrViolet)"/>`)
  // the law strip
  parts.push(`<rect x="24" y="364" width="812" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="430" y="387" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">three class files boxed into one archive — the manifest along for the ride</text>`)
  parts.push(`<text x="430" y="409" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the loader reads the archive in place — stc/roster inside the JAR mirrors the package</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks33c: Block[] = [
  {
    kind: 'para',
    text: 'The package is also a wall. And walls need doors. Java’s access census counts exactly four levels. The second one is invisible. You will see why in a moment. **private** opens the name to the declaring class only. No modifier at all — the package-private default — opens it to every class in the same package, and nothing else. **protected** opens it to the package plus every subclass, wherever a subclass may live. **public** opens it to everyone. The four levels answer one question. Who may see this name? And the answer is a census of trust. Myself. My room. My room and my heirs. The world.',
  },
  {
    kind: 'table',
    caption: 'The access census — four levels, one question: who may see this name?',
    head: ['Modifier', 'Who may see it', 'The club’s example'],
    rows: [
      ['private', 'the declaring class only', 'Member’s fee field — 3.1’s encapsulation census'],
      ['(no modifier) — package-private', 'every class in the same package — the boundary', 'a season helper inside stc.roster, invisible outside'],
      ['protected', 'the package, plus subclasses anywhere', 'a hook left for ch. 4’s subclasses to inherit'],
      ['public', 'every class, in every package', 'the record Trail — the door the season book walks through'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The package map. Left: the using file SeasonReport.java, outside the room. It carries the two import forms — the single-type import stc.roster.Trail and the on-demand import stc.roster — drawn as arrows into the room. Centre: the room itself. The directory stc/roster holds Trail.class, Member.class and RosterMain.class — one class file per class, the directory matching the package. Right: the four access doors — private, package-private, protected, public — and who may pass each. The bottom strip states the boundary law.',
    svg: jav33PackageSvg(),
  },
  {
    kind: 'para',
    text: 'Now walk the doors on the club’s own estate. The record Trail is public. Its whole point is to be imported by whoever writes the next season’s book. Member’s fee field is private. 3.1’s encapsulation census left it exactly that way: private fields, public accessors, one boundary. Now picture a helper the club writes with no modifier at all — a package-private season counter, say. It is visible to every class inside stc.roster. It is visible to nobody else. The package boundary is the wall. And protected waits for ch. 4. A class built for extension marks its hooks protected. Then subclasses anywhere can reach them, while strangers cannot. Four levels, one estate. And the level people forget is the invisible one.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'No modifier is not private',
    text: 'The most-forgotten door is the one you do not type. A field declared with no modifier is not private. It is package-private — visible to every class in the package. In a codebase you do not control, that is a hole. The ground tells a true story. A standard-library window class kept its warning field at package-access for more than twenty years. About half the fields that joined it later were just as open. And the moral is worse than carelessness. Packages are not closed. A stranger can declare a class into your package with one package line. Then that stranger can read everything package-private you own. The JDK itself had to forbid user classes from the java. packages by name, to keep its own house shut. The modern repair is the module system, which seals packages properly. This book points at it and keeps walking.',
  },
  {
    kind: 'heading',
    text: 'JAR, javadoc and the chapter’s closing census',
  },
  {
    kind: 'para',
    text: 'The estate is written. Now ship it. Picture a club handing its season book to another city. It does not hand over a directory tree. It hands over one file. One file is easy to carry. A tree is not. Java’s form for one file is the **JAR** — a Java archive in the familiar ZIP format, holding class files, their directory structure, and whatever else the program needs. The tool is jar. The club’s census command is jar cvf roster.jar stc/roster/*.class. Read the flags with me. c creates a new archive. v narrates what goes in. f names the file roster.jar. The class files are boxed under their stc/roster/ path, so the archive mirrors the estate. Inside every JAR lives the **manifest** — META-INF/MANIFEST.MF. Its minimum legal content is a single line: Manifest-Version: 1.0. The manifest can also name the entry point — Main-Class: stc.roster.RosterMain, written without the .class extension. Then java -jar roster.jar runs the archive with no further ceremony.',
  },
  {
    kind: 'para',
    text: 'Running from the archive is the classpath walk. The command is java -cp roster.jar stc.roster.RosterMain. The -cp flag — short for classpath — names roster.jar as the class path. The class path is the list of places the loader will search. Until this lesson, it was simply the current directory. Now watch the loader work. It opens the archive. It looks for stc/roster/RosterMain.class — slashes building the path, the directory law intact. It loads the class. The season book runs, and the class files are never extracted to disk. One caution: prefer the flag to the CLASSPATH environment variable. The variable persists after the shell forgets it. Programs that compiled happily but will not run are the classic inheritance of a global class path. And notice what you just saw. This is ch. 1’s platform census cashed at distribution scale. Bytecode written once. Archived once. Run by any JVM that is handed the file.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the packaging and the classpath of the roster JAR',
    steps: [
      'Take the club’s sources where they live. Trail.java, Member.java and RosterMain.java. Each begins package stc.roster;. Each is filed under stc/roster/ — the directory matching the package, the rule the package census set.',
      'So, compile from the base directory — javac stc/roster/*.java. The compiler writes the class files into the same stc/roster/ tree: Trail.class, Member.class, RosterMain.class. Bytecode only. One class file per class.',
      'Now, box them: jar cvf roster.jar stc/roster/*.class. c creates. v narrates. f names the file roster.jar. The archive carries the three class files under their stc/roster/ path, plus META-INF/MANIFEST.MF, whose minimum legal content is the single line Manifest-Version: 1.0.',
      'Check the run: java -cp roster.jar stc.roster.RosterMain. The -cp names roster.jar as the class path — the single place the loader searches. Inside it, the loader seeks stc/roster/RosterMain.class. Slashes for files. Dots for the class. The directory still matching the package.',
      'Hence the whole walk. Three sources. Three class files. One archive. One command. The season book runs on any machine with a JVM. That is ch. 1’s write-once promise, kept.',
    ],
    answer: 'javac stc/roster/*.java; jar cvf roster.jar stc/roster/*.class; java -cp roster.jar stc.roster.RosterMain — the class files boxed under stc/roster/ inside roster.jar with META-INF/MANIFEST.MF along, and the loader finding stc/roster/RosterMain.class inside the archive.',
  },
  {
    kind: 'algorithm',
    title: 'The season book shipped — four commands, the toolchain census',
    lines: [
      { code: 'javac stc/roster/*.java', note: 'compile from the base directory — the class files land in stc/roster/' },
      { code: 'jar cvf roster.jar stc/roster/*.class', note: 'box the class files under their package path — manifest included' },
      { code: 'java -cp roster.jar stc.roster.RosterMain', note: 'the classpath walk — the loader searches the archive for stc/roster/RosterMain.class' },
      { code: 'javadoc -d docsrc stc/roster/*.java', note: 'the documentation, generated from the source — the next paragraph’s walk' },
    ],
    note: 'The same two programs ch. 1 named — javac and java — now with jar and javadoc alongside for packaging and documentation. Files for the compiler (slashes), classes for the launcher (dots): every command above obeys the tool law.',
  },
  {
    kind: 'para',
    text: 'The fourth command documents the estate. A **documentation comment** — /** to open, */ to close — sits immediately above the class, constructor, field or method it describes. The javadoc tool turns every such comment into HTML pages. That is the very form the standard library’s own documentation takes. The pages you browse for the standard library begin life exactly here. Why keep the comments in the file? The ground makes the argument best. Documentation kept in a separate file drifts away from the code. Documentation living directly above what it describes gets edited when the code gets edited. The first sentence of a comment is the summary the index pages extract. The tags carry the structure. @param for each parameter. @return for the result. @throws for the failure a caller must expect. And {@code …} for names that should print in code form. Run javadoc -d docsrc stc/roster/*.java. The club’s season book acquires a documentation directory, docsrc/, generated entirely from the source it documents.',
  },
  {
    kind: 'algorithm',
    title: 'The Trail record documented — a doc comment as javadoc reads it',
    lines: [
      { code: '/**', note: 'the comment opens — two stars, not one' },
      { code: ' * A walking trail of the season book, carrying its name, its', note: 'the first sentence is the summary the index pages extract' },
      { code: ' * summit altitude in metres and its permit fee in rupees.' },
      { code: ' *' },
      { code: ' * @param name the trail name, for example "Kalsubai"', note: 'one tag per component of the canonical constructor' },
      { code: ' * @param altitude the summit altitude in metres, strictly positive', note: 'the tag documents the gate’s law in words' },
      { code: ' * @param fee the season permit fee in rupees' },
      { code: ' */', note: 'the comment closes — javadoc turns these lines into an HTML page' },
    ],
    note: 'The comment sits above the record declaration, inside the same file: the code and its documentation edited together, never allowed to drift.',
  },
  {
    kind: 'table',
    caption: 'The toolchain census cashed — ch. 1’s two programs plus the two this lesson adds.',
    head: ['Tool', 'The command', 'What it produces'],
    rows: [
      ['javac — the compiler', 'javac stc/roster/*.java', 'the class files in stc/roster/ — bytecode, one file per class'],
      ['jar — the archiver', 'jar cvf roster.jar stc/roster/*.class', 'roster.jar — the estate in one file, manifest included'],
      ['java — the launcher', 'java -cp roster.jar stc.roster.RosterMain', 'the run — the class loaded from inside the archive'],
      ['javadoc — the documenter', 'javadoc -d docsrc stc/roster/*.java', 'docsrc/ — HTML documentation generated from the doc comments'],
    ],
  },
  {
    kind: 'para',
    text: 'Now count what the chapter built. The chapter deserves its own census. The club’s season book walks with exactly 8 objects. First, 5 Member objects: Asha, Bala, Chetan, Divya and Esha. Each is a class instance with private fields, hand-written accessors, and the static counter resting at 5. Then 3 Trail records: Kalsubai at 1,646 metres with fee 500. Harishchandragad at 1,422 with 450. Rajgad at 1,318 with 400. Each record was generated from a single line. One line each. Three lines in all. The 5 cost the whole of 3.1’s craft: three constructors, this-chaining, the initialization ladder. The 3 cost one line each. Each carries six artifacts, all correct, none remembered. Five class instances. Three record instances. One estate — packaged in roster.jar, documented in docsrc/, shipped.',
  },
  {
    kind: 'para',
    text: 'Recite the chapter in one breath, the way the review lesson will demand it. Constructors: three for Member, chained through this(...), walking the ladder — static once, instance fields, then the body — with the static counter reaching 5. Equality: the five equals laws, the one hashCode law, and the proof. A HashSet holding 1 entry when hashCode was overridden. 2 when it was not. And the inseparability verdict that follows. Records: one line, six artifacts, the compact gate, components implicitly final. Packages: the namespace declared. The directory matching it. The import census with its ambiguity trap. The four access doors. The JAR that ships the estate. The javadoc that documents it. That is the chapter: from fields, to carriers, to a shipped and documented book.',
  },
  {
    kind: 'para',
    text: 'Chapter 4 opens the door this lesson kept pointing at. Inheritance — the constructor chain traced upward through super. Abstract classes against interfaces. Default methods. Generics and the type erasure that carries them. The record, it turns out, was the honest floor to build on. An immutable, correctly-equal, self-documenting carrier is exactly what a tower of types wants at its base. The club’s Members will gain a common ancestor. The trails will keep their one line. The estate is packaged. The tower begins.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA lens, closed',
    text: 'Three registers close this lesson’s exam file. First, the record trivia. Which six artifacts are generated? What are the component-style accessor names? What are the compact constructor’s rules? No parameter list. No this-assignments. The prelude runs before the fields set. Second, the import census. Single-type against on-demand. The ambiguity verdict when two on-demand imports share a name. And the two escape hatches. Third, the access table. All four levels, with the invisible package-private default as the trap. That trap separates the informed guess from the reflex. Each of the three appears on OCA-style papers in essentially this form. And the AP CS A Class-and-Object units walk the same ground one register down.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'From the single line record Trail(String name, int altitude, int fee) { }, what exactly does the compiler generate?',
        options: [
          'Nothing but the three fields — a record is only a field list, and the club must still write the constructor and the accessors by hand.',
          'The constructor and the accessors only — equals, hashCode and toString stay unwritten unless the club overrides them itself.',
          'The constructor, the get-prefixed accessors getName(), getAltitude() and getFee(), equals, hashCode and toString — the bean convention, generated.',
          'The constructor, the accessors, equals and toString — hashCode is deliberately left to the programmer, because only she knows which fields matter.',
          'The canonical constructor, the component accessors name(), altitude() and fee(), equals, hashCode, toString and the deconstruction — six artifacts, and not one get-prefixed getter among them.',
        ],
        answer: 4,
        explain: 'Option 4 is the pinned census. One line buys the canonical constructor, the component-style accessors, equals, hashCode, toString and the header’s deconstruction. Six artifacts, generated correct. Option 0 fails because the header is an order form, not a field list. The constructor and accessors are written for you. Option 1 fails on the 3.2 verdict. The three Object methods are generated — which is exactly why the record cannot forget its hashCode. Option 2 fails on the naming law. Component-style accessors: name(), not getName(). The get prefix is the bean convention of the mutable class world. Option 3 fails on the same ground. hashCode is generated over every component. That is the whole point: the bug class is dead.',
      },
      {
        q: 'The club wants a Trail record that refuses a non-positive altitude at construction, using the compact constructor. Which body is the honest one?',
        options: [
          'Trail(String name, int altitude, int fee) { if (altitude <= 0) throw new IllegalArgumentException("altitude must be positive"); }',
          'Trail { if (altitude <= 0) throw new IllegalArgumentException("altitude must be positive"); }',
          'Trail { this.altitude = altitude; if (altitude <= 0) throw new IllegalArgumentException("altitude must be positive"); }',
          'Trail { if (altitude <= 0) altitude = Math.abs(altitude); }',
          'Trail(String altitude) { if (altitude <= 0) throw new IllegalArgumentException("altitude must be positive"); }',
        ],
        answer: 1,
        explain: 'Option 1 is the compact form. No parameter list. The check is written over the parameter variables. After the body, the compiler itself writes the field assignments — the gate before the fields. Option 0 is legal Java, but it is not the compact form. It repeats the header as a full canonical constructor. The compact form exists to avoid exactly that. Option 2 fails on the prelude law. The compact body may never assign this.altitude, because the fields do not exist yet. The assignments are the compiler’s to write, after the gate. Option 3 fails on honesty. It silently rewrites a bad value instead of refusing it. So a nonsense altitude never announces itself. Option 4 invents a parameter list the compact form forbids — and with the wrong shape besides.',
      },
      {
        q: 'A roster file carries import java.util.*; for the HashSet and import java.sql.*; for an export tool, and then declares Date d;. What is the verdict?',
        options: [
          'A compile-time error — both packages supply a Date, the compiler cannot choose between two on-demand candidates, and the bare name is refused until a single-type import or the fully qualified name names the class.',
          'The file compiles, and java.util.Date wins because its import came first.',
          'The file compiles, and java.sql.Date wins because the later import shadows the earlier one.',
          'The file compiles, and whichever Date the class loader happens to find first is the one that runs.',
          'The file compiles and runs; the ambiguity surfaces only at run time, when the wrong Date is constructed.',
        ],
        answer: 0,
        explain: 'Option 0 is the ambiguity trap in full. java.util and java.sql both carry a Date. Two on-demand imports reach for both. The compiler refuses the bare name rather than guess. The fix is a single-type import (import java.util.Date;) or the fully qualified name at every use. Option 1 and Option 2 both fail on the same law. Fully qualified names must be unique. So the order of imports can never be the tiebreaker. Option 3 fails on timing. Names are resolved by the compiler at compile time, not by the loader at run time. Option 4 fails for the same reason. This is a compile-time error — the kindest kind, caught before any run exists.',
      },
      {
        q: 'Inside package stc.roster, a helper field is declared with no access modifier at all: int season = 2026;. Who may read it?',
        options: [
          'Only the class that declares it — no modifier means private.',
          'The declaring class and all its subclasses, wherever those subclasses live.',
          'Every class inside package stc.roster, and nothing outside it — the package-private default, the package boundary as a wall.',
          'Every class everywhere — no modifier means public by omission.',
          'Only classes in the unnamed package, because stc.roster is a user-defined package.',
        ],
        answer: 2,
        explain: 'Option 2 is the second door of the access census. No modifier means package-private. Every class in the same package may see the name. No class outside it can — not even a subclass living elsewhere. Option 0 fails because private is a keyword you must type. Omission is a level of its own. Option 1 describes protected — the third door, which adds subclasses everywhere to the package. Option 3 fails because public is also a keyword. No door opens to the world by accident. Option 4 inverts the census. The unnamed package is where files without a package statement land. It holds no privilege over anyone’s estate.',
      },
      {
        q: 'The club ships the estate with jar cvf roster.jar stc/roster/*.class and then runs java -cp roster.jar stc.roster.RosterMain. What is -cp roster.jar doing?',
        options: [
          'Extracting the archive into the current directory, so the class files reappear as ordinary files before the run.',
          'Telling the JVM to ignore packages for this run and load RosterMain as an unpackaged class.',
          'Compiling RosterMain.java inside the archive one last time, in case the sources are newer.',
          'Setting the CLASSPATH environment variable permanently, so every future run also searches roster.jar.',
          'Naming roster.jar as the class path — the list of places the loader searches — where the loader looks for stc/roster/RosterMain.class inside the archive, the directory inside the JAR matching the package name.',
        ],
        answer: 4,
        explain: 'Option 4 is the classpath walk. -cp names the class path. The loader opens roster.jar. Inside it, the loader seeks stc/roster/RosterMain.class — the package name mirrored by the directory path. The class files are never extracted. Option 0 fails because a JAR is read in place. The loader consumes the ZIP format directly. No extraction ever happens. Option 1 fails because the package is part of the class’s name. The fully qualified stc.roster.RosterMain is exactly what is loaded. Option 2 fails because the launcher runs bytecode and never compiles anything. Compiling is javac’s half of the tool law. Option 3 fails because -cp is per-invocation. The environment variable is the separate, discouraged mechanism. A class path that persists after the shell forgets it is the classic source of programs that compile but will not run.',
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
            q: 'Write the one-line record for the club’s trail data, then answer three census questions. (a) Name the six artifacts the compiler generates from the line. (b) Write the exact toString of the Kalsubai record. (c) Why are the accessors not called getName(), getAltitude() and getFee()?',
            solution: [
              'Take the club’s three trail facts. Name, altitude in metres, fee in rupees. Let the header name every one of them: record Trail(String name, int altitude, int fee) { }.',
              'So, list the six artifacts in census order. The canonical constructor Trail(String name, int altitude, int fee). The component accessors name(), altitude() and fee(). equals, comparing every component. hashCode, hashing exactly the same components. toString, printing the honest bracketed form. And the deconstruction — the header as a recipe pattern matching consumes.',
              'Now, print the Kalsubai record — new Trail("Kalsubai", 1646, 500). It answers Trail[name=Kalsubai, altitude=1646, fee=500]. First the record’s name. Then every component by name, in declaration order.',
              'Check the naming law. The accessors are component-style, matching the header word for word. Why no get prefix? That prefix belongs to the mutable bean world of getters paired with setters. And a record has no setters to pair with.',
              'Hence one line buys the whole ceremony. Constructor, accessors, equals, hashCode, toString, deconstruction. And the club wrote none of it by hand.',
            ],
            answer: 'record Trail(String name, int altitude, int fee) { }; the six artifacts: canonical constructor, accessors name() · altitude() · fee(), equals, hashCode, toString, deconstruction; toString prints Trail[name=Kalsubai, altitude=1646, fee=500]; component-style accessors because there are no setters to pair with.',
          },
          {
            q: 'Name the four access levels, who may see each, and place the club’s four items: (a) the record Trail, (b) Member’s fee field, (c) a season helper with no modifier at all, (d) a hook field marked protected in a class built for extension.',
            solution: [
              'Take the census in order of trust. private: the declaring class only. package-private, written with no modifier: every class in the same package, and nothing else. protected: the package plus subclasses anywhere. public: every class in every package.',
              'So, (a) the record Trail is public. The season book imports it from another file. A public class is the only kind an import can reach across a package boundary.',
              'Now, (b) Member’s fee field is private. 3.1’s encapsulation census priced it that way. Private fields. Public accessors. One boundary.',
              'Check (c): the season helper with no modifier is package-private. It is visible to every class inside stc.roster. It is invisible outside it. The package boundary is the wall.',
              'Hence (d): the protected hook is for ch. 4’s subclasses. The room, plus every subclass, wherever it lives. That is precisely the level a class built for extension marks on the members its heirs must reach.',
            ],
            answer: 'private — the declaring class (Member’s fee); package-private, no modifier — the package only (the season helper); protected — the package plus subclasses anywhere (the extension hook); public — everyone (the record Trail).',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The 3.2 proof, cashed on the record. (a) What do k1 = new Trail("Kalsubai", 1646, 500) and k2 = new Trail("Kalsubai", 1646, 500) answer for equals, and what do their hashCodes do? (b) How many entries does a HashSet hold after adding both? (c) Contrast the hand-written class whose equals was overridden but whose hashCode was not — and say why the record makes that bug impossible.',
            solution: [
              'Take the two records as 3.2 took the two objects. Same components, distinct constructions. k1 and k2 name two separate records on the heap.',
              'So, ask the generated equals. It compares every component. Name: Kalsubai against Kalsubai. Altitude: 1646 against 1646. Fee: 500 against 500. All three agree. So k1.equals(k2) is true.',
              'Now, the hashCodes. Both records feed the same three components to the same generated hash. So k1.hashCode() == k2.hashCode(). Equal records, equal hash codes. The contract is held by construction.',
              'Check the HashSet. The hash lands both in one bucket. equals confirms. The set holds exactly 1 entry. The hand-written class without hashCode held 2. Why? The identity hash separated the "equal" objects into different buckets.',
              'Hence the bug is impossible on a record. equals and hashCode are generated from the same header. Neither can be written without the other. The whole bug class 3.2 proved inseparable is dead by declaration.',
            ],
            answer: 'equals is true; the hashCodes match; the HashSet holds 1 entry (the hand-written class without hashCode held 2). The record cannot have equals without hashCode — both are generated together from the header.',
            figures: [
              {
                caption: 'The honesty plate. Left: the class written by hand. Fields, constructor, the get-prefixed trio, equals, hashCode, toString — every line forgettable. Right: the record’s one line, from which the compiler writes all six artifacts. equals-true with matching hashCodes, and the set holds 1.',
                svg: jav33HonestySvg(),
              },
            ],
          },
          {
            q: 'The gate, walked. (a) Write the Trail record with a compact constructor that refuses a non-positive altitude with IllegalArgumentException("altitude must be positive"). (b) Which of the club’s three trails pass the gate — Kalsubai 1,646, Harishchandragad 1,422, Rajgad 1,318? (c) What happens to new Trail("Kalsubai", −1646, 500), a sign error? (d) Why may the compact body not write this.altitude?',
            solution: [
              'Take the compact form. The header stays single. The body follows with no parameter list: Trail { if (altitude <= 0) throw new IllegalArgumentException("altitude must be positive"); }.',
              'So, the three real trails walk the gate. 1646, 1422 and 1318 are all positive. All three pass. Three records are born: Trail[name=Kalsubai, altitude=1646, fee=500], Trail[name=Harishchandragad, altitude=1422, fee=450], Trail[name=Rajgad, altitude=1318, fee=400].',
              'Now, the sign error. −1646 fails the check. The exception card is thrown before the fields set. No Trail object exists. The caller learns its mistake at the door, not in the ledger.',
              'Check the prelude law. The compact body runs before the fields exist. It works over the parameter variables. It may read them. It may even fix them. But this.altitude is out of bounds. Why? There is no altitude field yet.',
              'Hence the assignments belong to the compiler. When the body ends, it writes this.name = name, this.altitude = altitude, this.fee = fee. The gate checks. The compiler sets. An invalid Trail can never exist.',
            ],
            answer: 'The compact form: Trail { if (altitude <= 0) throw new IllegalArgumentException("altitude must be positive"); }. All three real trails pass (1,646, 1,422, 1,318); the sign error −1,646 is refused at construction — no object. The compact body may not touch this.altitude because the fields do not exist until the compiler assigns them after the prelude.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Walk the packaging and the classpath, end to end. (a) The club compiles from the base directory and the class files land in stc/roster/. Write the jar command that packs them into roster.jar. (b) Write the command that runs the main class from the archive. (c) Name the file inside the JAR that describes the archive, and its minimum legal content. (d) Why must the directory inside the JAR read stc/roster, not just roster? (e) Why does javac take slashes while java takes dots?',
            solution: [
              'Take the estate as compiled. Trail.class, Member.class and RosterMain.class, all inside stc/roster/. The directory matches the package stc.roster.',
              'So, box them: jar cvf roster.jar stc/roster/*.class. c creates. v narrates. f names the file. The archive carries the three class files under their package path.',
              'Now, the run: java -cp roster.jar stc.roster.RosterMain. The -cp names roster.jar as the class path — the single place the loader searches.',
              'Check the inside of the archive. The manifest, META-INF/MANIFEST.MF, rides along. Its minimum legal content is the single line Manifest-Version: 1.0. The loader then seeks stc/roster/RosterMain.class. The package name is mirrored by the directory path. That is why the path must be stc/roster, not bare roster.',
              'Hence the tool law. javac operates on files, named with slashes down the directory tree. The launcher loads classes, named with dots through the package. Same estate, two addressing systems. The JAR honours both at once.',
            ],
            answer: 'jar cvf roster.jar stc/roster/*.class; java -cp roster.jar stc.roster.RosterMain; the manifest META-INF/MANIFEST.MF with Manifest-Version: 1.0; the directory stc/roster mirrors the package stc.roster so the loader can find stc/roster/RosterMain.class inside the archive; files take slashes, classes take dots.',
            figures: [
              {
                caption: 'The JAR walk. The three class files in stc/roster are boxed by jar cvf into roster.jar — META-INF/MANIFEST.MF along for the ride. Then the classpath run: the loader looks inside the archive for stc/roster/RosterMain.class.',
                svg: jav33JarSvg(),
              },
            ],
          },
          {
            q: 'The chapter’s closing census. (a) Count the club’s objects: how many Member objects and how many Trail records walk the chapter, and what is the total? (b) Recite what each Trail record carries. (c) Sum the three trail fees. (d) Which of the objects are class instances and which are record instances — and what did the record instances get for free that the class instances had to write by hand?',
            solution: [
              'Take the roster first. Asha, Bala, Chetan, Divya and Esha. That is 5 Member objects. Each was constructed through 3.1’s census of three chained constructors.',
              'So, the trails. 3 record instances: Kalsubai, Harishchandragad and Rajgad. Each was born from a single line of record.',
              'Now, the total. 5 + 3 = 8 club objects walking the chapter. And the three records carry Kalsubai at 1,646 metres with fee 500. Harishchandragad at 1,422 with 450. Rajgad at 1,318 with 400.',
              'Check the fee column. 500 + 450 + 400 = 1,350 rupees. The trail fees of the season, summed in one step from the pinned three.',
              'Hence the kinds. 5 class instances: private fields, hand-written accessors, the static counter at 5. And 3 record instances, which received the six artifacts free. Constructor, accessors, equals, hashCode, toString, deconstruction. All generated correct. None remembered by hand.',
            ],
            answer: '5 Member objects + 3 Trail records = 8 club objects. The trails: Kalsubai 1,646 m fee 500 · Harishchandragad 1,422 m fee 450 · Rajgad 1,318 m fee 400; fees sum 1,350 rupees. Five class instances and three record instances — the records’ six artifacts were generated, not written.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 3R part part-jav3R-a.ts
// ---------------------------------------------------------------------------

function jav3RMapSvg(): string {
  const stations = [
    {
      chip: '3.1', title: 'Constructors',
      law1: 'three doors, one init path', law2: 'this(...) chains to the 6-arg',
      w1: '6 fields · 3 constructors', w2: 'counter 5 · fees 10,400'
    },
    {
      chip: '3.2', title: 'Equality',
      law1: '== is identity, equals content', law2: 'the hash picks the bucket',
      w1: '5 equals laws + the hash law', w2: 'the proof: 1 with · 2 without'
    },
    {
      chip: '3.3', title: 'Records · packages',
      law1: 'one line, six artifacts', law2: 'the package draws the line',
      w1: 'compact gate · final fields', w2: '4 access levels · 8 objects'
    }
  ]
  const xs = [36, 368, 700]
  let s = '<svg viewBox="0 0 1092 310" role="img" aria-label="Unit 3 concept map: three stations on one trail. Station 3.1 Constructors: three doors one init path, 6 fields, 3 constructors, the counter 5, the fee census 10,400. Station 3.2 Equality: identity versus content, the hash picks the bucket, 5 equals laws plus the hash law, the proof 1 entry with hashCode and 2 without. Station 3.3 Records and packages: one line six artifacts, the compact gate, final fields, 4 access levels, 8 objects. The 3.2 bug panel inset: equals without hashCode leaves the set holding both, 2 entries. The trail continues to chapter 4.">'
  s += '<defs><marker id="j3rMapArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="44" font-size="12" fill="#64748b">the unit spine — the roster becomes objects</text>'
  s += '<text x="986" y="118" font-size="12" fill="#64748b">to ch.4</text>'
  s += '<line x1="16" y1="130" x2="30" y2="130" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<circle cx="24" cy="130" r="3" fill="#94a3b8"/>'
  s += '<line x1="968" y1="130" x2="1040" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j3rMapArr)"/>'
  for (let i = 0; i < 2; i++) {
    const x1 = xs[i] + 264 + 4
    const x2 = xs[i + 1] - 4
    s += `<line x1="${x1}" y1="130" x2="${x2}" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j3rMapArr)"/>`
  }
  xs.forEach((x, i) => {
    const st = stations[i]
    s += `<rect x="${x}" y="64" width="264" height="118" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="72" width="44" height="18" rx="5" fill="#2563eb"/>`
    s += `<text x="${x + 32}" y="85" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${st.chip}</text>`
    s += `<text x="${x + 62}" y="86" font-size="13" fill="#1e293b" font-weight="700">${st.title}</text>`
    s += `<text x="${x + 10}" y="112" font-size="12" fill="#334155">${st.law1}</text>`
    s += `<text x="${x + 10}" y="129" font-size="12" fill="#334155">${st.law2}</text>`
    s += `<line x1="${x + 10}" y1="140" x2="${x + 254}" y2="140" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="${x + 10}" y="158" font-size="12" fill="#2563eb">${st.w1}</text>`
    s += `<text x="${x + 10}" y="173" font-size="12" fill="#059669">${st.w2}</text>`
  })
  s += '<line x1="500" y1="184" x2="500" y2="206" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>'
  s += '<rect x="368" y="210" width="264" height="84" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 3"/>'
  s += '<text x="380" y="230" font-size="13" fill="#dc2626" font-weight="700">the 3.2 bug panel</text>'
  s += '<text x="380" y="250" font-size="12" fill="#334155">equals WITHOUT hashCode</text>'
  s += '<text x="380" y="268" font-size="12" fill="#dc2626">the set holds BOTH — 2 entries</text>'
  s += '<text x="380" y="286" font-size="12" fill="#334155">contains() asks the hash first</text>'
  s += '</g></svg>'
  return s
}

export const blocks3Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The Unit Census — Four Lessons, One Arc'
  },
  {
    kind: 'para',
    text: 'Unit 3 is done. Count it with me. Three content lessons, plus this review, make four. Together they walk one arc — the roster became objects. Picture the club’s home in Pune. The club was founded in 2016, and the club year is 2026. It has run 12 trips across its three trails — the honest even mean is 4 per trail. And the members? Asha, Bala, Chetan, Divya and Esha used to be lines in a ledger. Now each one lives inside the program as an object. Lesson 3.1 gave the club’s members a TYPE: the class Member with its 6 fields. Its births came through a **census** — a counted list of what exists — of 3 constructors. Each birth walked one ladder. And a **static counter** — a count that lives on the class, shared by every object — followed the births, all the way to 5. Lesson 3.2 gave those objects a CONTRACT: what “the same trail” means. The 5 equals laws arrived. The hashCode law arrived with them. And a HashSet proof showed the two are inseparable. Lesson 3.3 gave the data carrier its honest FORM: the **record** — a one-line data carrier — generating its six artifacts from one line, and the package census drawing the boundary around everything the club ships. This review recites that census. It walks the concept map edge by edge. It drills the exam craft. And it ends at the **doorstep** of chapter 4 — the threshold where the next chapter begins.'
  },
  {
    kind: 'para',
    text: 'The review runs in four moves, and the order itself is the teaching. First the census. Every lesson is recited with its pinned witnesses — the exact numbers the unit verified. Anything unfamiliar is flagged for a re-read. Second the **concept map** — the unit drawn as stations on one trail. We walk it edge by edge, because the connections are the curriculum. The class feeds the constructor. The constructor feeds the object. The object raises the equality question. Equality demands the hash. The hash is generated by the record. And the package draws the boundary around all of it. Say that chain out loud, once. Third the exam craft: the three question shapes this unit is tested by, each drilled with a worked chain. Fourth the plan and the doorstep: a five-day schedule for making the unit permanent, and the census of chapter 4 waiting on the other side. Read with a pencil — every number below is one you have already met.'
  },
  {
    kind: 'para',
    text: 'Lesson 3.1 taught the roster’s becoming-objects. The class Member names a type with 6 fields. Say them with me: name, age, city, tier, fee and km. The 5 roster members became 5 objects of that one blueprint. Each is a **heap object** — a thing built in the program’s big storage room — and its variable holds a **reference**: the object’s address, never the object itself. Chapter 2’s two worlds rang again — did you hear them? The **constructor census** — the counted list of birth doors — found THREE doors. Door one: the full 6-arg constructor new Member("Asha", 34, "Pune", ’G’, 2400, 412). Door two: the 3-arg convenience new Member("Farid", 26, "Pune"), landing fee at 0 and km at 0 as honest defaults. Door three: the no-arg door of all defaults. The convenience door duplicates nothing. It CALLS the full door through this(...), so one initialization path serves every birth. And every birth walks the ladder. Static field initializers and static blocks run ONCE per class. Then instance field initializers run on every object. Then the constructor body runs. The static counter is the witness: a class-level field, shared and not per-object, it reads 5 after the five roster births.'
  },
  {
    kind: 'para',
    text: 'The lesson’s first honest trap closes that census. The compiler’s free no-arg constructor exists ONLY while you declare no constructor of your own. Declare one — any one — and the gift is withdrawn. A program that once wrote new Member() no longer compiles. Fair? Yes. Honest, too. Beyond the doors, the **static factory** — a named method that builds objects for you — was priced (Effective Java item 1). Trail.of("Kalsubai", 1646) names what it builds, and of, from and valueOf are the conventional names. Encapsulation drew the access boundary — private fields, public accessors, constructors. Think of a gate keeper at the club store room: a corrupted fee is refused at the gate, not discovered later in a ledger. The null reference was priced honestly too. A Member variable not yet constructed holds null. Call a method on it, and the program throws NullPointerException. The toString discipline replaced the identity hash of Member@1b6d3586 with the honest "Asha (G, Pune, 412 km)". And the chapter 2 fee census rode through the object world unchanged: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400. The pin held.'
  },
  {
    kind: 'para',
    text: 'Lesson 3.2 gave equality its contract, and it began with a disappointment. Build new Trail("Kalsubai", 1646, 500) — twice. The two objects carry identical content. They are still TWO objects. So t1 == t2 is false. Why? == compares references — it asks “same address?”, never “same trail?”. And Object’s default equals is no better, because it IS identity. The **equals contract** — the rules every equals must keep — counts 5 laws: reflexive, symmetric, transitive, consistent, and x.equals(null) is false. The **hashCode law** binds the pair into one promise: EQUAL objects MUST have EQUAL hash codes. The proof is the unit’s sharpest number. It ran both ways on a HashSet of two “Kalsubai 1,646” Trails. WITH hashCode overridden, the set holds exactly 1 entry. WITHOUT it, the two “equal” Trails land in different buckets, and the set holds BOTH — 2 entries. The bucket walk explains the split. A bucket is one box on the set’s shelf. The set consults hashCode to pick the bucket, then asks equals to confirm inside it. Two questions, and both must agree.'
  },
  {
    kind: 'para',
    text: 'The craft closed that lesson in four moves. Move one: hash the SAME fields equals uses. A Trail’s equality lives on name and altitude, so the hash is Objects.hash(name, altitude). Move two: price the instanceof-versus-getClass debate, Effective Java item 10. instanceof keeps the subclass inside the family, but risks the contract under inheritance. getClass holds the line, but locks subclasses out of equality. A real fork — respect both sides. Move three: respect the mutable-key hazard. Here is the trap. Insert a Trail into a set. Now mutate the trail. Its bucket no longer matches. It sits in the set, present and unreachable — like a jersey filed under a name the member no longer carries. Move four: take item 11’s verdict as the unit’s loudest sentence. Say it out loud. ALWAYS override hashCode when you override equals.'
  },
  {
    kind: 'para',
    text: 'Lesson 3.3 gave the data carrier its honest form. Look at the club’s classes. Most are pure data — fields, equality, a print, and nothing else. The record writes the whole carrier in one line: record Trail(String name, int altitude, int fee) {}. From that one line the compiler generates SIX artifacts. Count them with me. The constructor. The accessors name(), altitude() and fee() — component-style, not getName() getters. Equals. HashCode. ToString — with the record’s deconstruction pattern waiting behind them as the sixth citizen. The generated toString prints the honest "Trail[name=Kalsubai, altitude=1646, fee=500]". And the 3.2 verdict cashed at once. Build two Trail("Kalsubai", 1646, 500) records: they are equals-true, with matching hashCodes. Generated correct — the whole bug class is dead. The **compact constructor** — a checking block with no parameter list — adds the gate. If the altitude is not positive, throw. It runs before the fields set. And the components are implicitly final, which makes the carrier immutable and the mutable-key hazard structurally impossible. Nobody can strand a key that cannot change.'
  },
  {
    kind: 'para',
    text: 'The **package** census then drew the boundary around the carrier. Think of the club’s filing shelves: every folder has one home, and the home has a name. The declaration package stc.roster; claims the namespace, and the directory stc/roster must match it — the package IS the path. The import census priced the two forms. The single-type import names one class. The on-demand import uses a wildcard, and that wildcard can trap you when two packages carry the same name. The access census counted the 4 levels: private for the class, package-private for the package, protected for the package plus subclasses, public for everyone. The toolchain rides chapter 1’s platform census. jar cvf roster.jar stc/roster/*.class boxes the class files into one archive. java -cp roster.jar stc.roster.RosterMain runs the club from that archive. javadoc generates the documentation from source. And the chapter closed on its own census: 8 club objects — 5 Member objects plus 3 Trail records, the trails Kalsubai at 1,646 m, Harishchandragad at 1,422 m and Rajgad at 1,318 m — walking every lesson of the unit.'
  },
  {
    kind: 'para',
    text: 'A unit this dense needs its borders named. Otherwise it will seem to own things it merely borrows. The ideas — what a class IS, what an object IS, encapsulation as an idea — belong to the Object-Oriented Programming shelf’s own lessons. This chapter owns the JAVA of them, and it said so at every door. The DBMS book’s key-and-identity craft parallels this unit’s equals and hashCode exactly. A key must mean one thing wherever it is compared. So must an equals. Chapter 2’s two worlds echo at every reference field: a Member variable holds an address, never a member. And chapter 1’s platform census — the compiler, the virtual machine, the classpath — was cashed a second time in the JAR and javadoc walks. The exam registers ride the same rails. The OCA and OCP predict-the-output and contract questions. The AP CS A Class-and-Object units. All of them examine exactly this census.'
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'The roster paid four prices to become software. Can you name all four? A birth — the constructor census. An identity — the equals and hashCode contract. A carrier — the record’s generated honesty. A boundary — the package. Ask what a class promises before you ask what it contains. The promise is the curriculum. And chapter 4 is about who inherits it.'
  },
  {
    kind: 'table',
    caption: 'The unit census at a glance — four lessons, one arc, every witness pinned.',
    head: ['Seat', 'The vocabulary it owns', 'The pinned witnesses'],
    rows: [
      ['3.1 The constructor census', 'the class and its 6 fields, 3 constructor doors, this(...) chaining, the ladder, the static counter, static factories, encapsulation, null, toString', '6 fields · 3 constructors · Farid fee 0 km 0 · the ladder static → fields → body · count 5 · Trail.of("Kalsubai", 1646) · "Asha (G, Pune, 412 km)" · fees 10,400'],
      ['3.2 equals and hashCode', 'the 5 equals laws, the hashCode law, the bucket walk, the same-fields craft, instanceof versus getClass, the mutable-key hazard', '== false on identical Trails · 5 laws · the proof: 1 entry with hashCode, 2 without · Objects.hash(name, altitude)'],
      ['3.3 Records and packages', 'the one-line record, the 6 generated artifacts, the compact constructor, final components, the package, the two imports, the 4 access levels, JAR and javadoc', '6 artifacts · "Trail[name=Kalsubai, altitude=1646, fee=500]" · 4 access levels · stc/roster · 8 objects (5 Member + 3 Trail)'],
      ['3.R This review', 'the census recited, the map redrawn, the exam craft, the week plan, the doorstep', '3 + 1 lessons · the arc constructors → equality → records and packages · the ch.4 census of 4']
    ]
  },
  {
    kind: 'algorithm',
    title: 'The unit in one program — three seats, one walk',
    lines: [
      { code: 'record Trail(String name, int altitude, int fee) {}', note: 'The 3.3 carrier. One line — and the compiler writes the constructor, the accessors, equals, hashCode and toString. Six artifacts.' },
      { code: 'Member asha = new Member("Asha", 34, "Pune", \'G\', 2400, 412);', note: 'The full 6-arg door of 3.1. Every field named at birth. The ladder walked. The counter bumped.' },
      { code: 'Member farid = new Member("Farid", 26, "Pune");', note: 'The convenience door. this(...) hands Farid to the 6-arg door with fee 0 and km 0. One path, no duplication.' },
      { code: 'System.out.println(asha);', note: 'The honest toString of 3.1. Not Member@1b6d3586.' },
      { code: 'Set<Trail> walks = new HashSet<>();', note: 'A hash-based set of Trail, reached through the single-type import. This is the 3.3 import census.' },
      { code: 'walks.add(new Trail("Kalsubai", 1646, 500));', note: 'The first trail is hashed into its bucket, then added.' },
      { code: 'walks.add(new Trail("Kalsubai", 1646, 500));', note: 'The second trail: identical content. The record’s generated hashCode lands it in the same bucket, and there generated equals confirms the match.' },
      { code: 'System.out.println(walks.size());', note: 'The proof, printed: 1. The two “equal” trails collapsed. A hand-built class overriding equals alone would print 2 here.' },
      { code: 'System.out.println(new Trail("Kalsubai", 1646, 500));', note: 'The generated toString, printed honestly.' }
    ],
    note: 'Three printed lines carry all three seats. First Asha (G, Pune, 412 km). Then 1. Then Trail[name=Kalsubai, altitude=1646, fee=500]. The doors and the honest print come from 3.1. The record’s generated equality comes from 3.3 — doing the work that 3.2 proved necessary. On this two-birth walk Member.count reads 2. The full roster pins it at 5.'
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The review’s three temptations',
    text: 'Reciting a census is not knowing it. Careful — three temptations wait here. Temptation one: nodding at “always override hashCode” without seeing the buckets. The set consults the hash FIRST, so the equal-but-differently-hashed pair never even meets the equals test. Temptation two: calling the record “just a short class”. It is not. Its components are implicitly final, and its equality is generated — which kills a whole bug class rather than abbreviating it. Temptation three: treating the default constructor as a right. It is a gift, and the compiler withdraws it the moment you declare any constructor of your own. Every one of these collapses an active law into a slogan. And the exam tests the law, not the slogan.'
  },
  {
    kind: 'terms',
    items: [
      { term: 'unit census', def: 'The recital of a unit’s lessons as one counted list — a roll call of what was learned. Here: 3 content seats plus this review, on the arc constructors → equality → records and packages.' },
      { term: 'constructor census', def: 'The counted list of birth doors into one type: the full 6-arg constructor, the 3-arg convenience door defaulting fee and km to 0, and the no-arg door.' },
      { term: 'initialization ladder', def: 'The fixed order every birth walks, like the club checklist before a trek: static field initializers and static blocks once per class, instance field initializers on every object, then the constructor body.' },
      { term: 'the equals contract', def: 'The five laws every equals override must keep: reflexive, symmetric, transitive, consistent, and false for null. Break one, and every collection that trusts equals starts to lie.' },
      { term: 'the hashCode law', def: 'Equal objects must have equal hash codes — the one-way law that unlocks HashSet and HashMap.' },
      { term: 'record', def: 'The one-line data carrier whose constructor, accessors, equals, hashCode and toString the compiler generates — an immutable carrier whose components are implicitly final, so its cargo never changes under you.' }
    ]
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the roster’s becoming-objects journey, station by station',
    steps: [
      'Take the journey as a trek with three stations and one trail — the club’s own way of walking. Now retell it without looking back at the lessons. Ready?',
      'So, station one is the birth (3.1). The roster became 5 objects of the class Member with its 6 fields. They were born through 3 constructor doors, chained by this(...) into one path. Each birth walked the ladder static → instance fields → body. The static counter reached 5. And the fee census 10,400 held through the object world.',
      'Now, station two is the identity (3.2). Two “Kalsubai 1,646” Trails with identical content are still two objects. == is false. And the 5 equals laws plus the hashCode law were proved inseparable on the HashSet: 1 entry with hashCode overridden, 2 without.',
      'Now, station three is the carrier and the boundary (3.3). The record Trail wrote the whole carrier in one line. It generated 6 artifacts, with equality correct for free. And the package census — stc.roster, the two import forms, the 4 access levels, the JAR and the javadoc — drew the boundary around the 8 club objects: 5 Member plus 3 Trail records.',
      'Hence the retell. The roster earned a type. The type earned a contract. The contract got generated for free. And the boundary shipped the whole club as one archive. One arc, three stations — and the trail continues into chapter 4.'
    ],
    answer: 'One arc: birth → identity → the honest carrier and its boundary — 6 fields, 3 doors, 5 laws, 1 hash law, 6 artifacts, 4 access levels, 8 objects.'
  },
  {
    kind: 'figure',
    caption: 'The Unit 3 concept map: the three content seats drawn as stations on one trail — constructors, equality, records and packages — each station with its one-line law and its pinned witnesses. Look under the equality station: the 3.2 bug panel inset — equals without hashCode leaves the set holding both, 2 entries. And the trail continues on to chapter 4.',
    svg: jav3RMapSvg()
  }
]

// ---------------------------------------------------------------------------
// seat 3R part part-jav3R-b.ts
// ---------------------------------------------------------------------------

function jav3RWeekSvg(): string {
  const days = [
    { chip: 'Day 1', color: '#2563eb', title: '3.1 Constructors', d1: 'three doors · this(...)', d2: 'ladder · the counter 5' },
    { chip: 'Day 2', color: '#2563eb', title: '3.2 Equality', d1: '5 laws + the hash law', d2: 'proof: 1 with · 2 without' },
    { chip: 'Day 3', color: '#2563eb', title: '3.3 Records', d1: '6 artifacts · the gate', d2: 'stc.roster · 4 levels' },
    { chip: 'Day 4', color: '#7c3aed', title: 'Redraw the map', d1: 'three stations', d2: 'witnesses, from memory' },
    { chip: 'Day 5', color: '#7c3aed', title: 'The doorstep', d1: 'ch.4 census of four', d2: 'super · erasure' }
  ]
  const xs = [36, 240, 444, 648, 852]
  let s = '<svg viewBox="0 0 1092 272" role="img" aria-label="The week plan board: Day 1 the constructor census — three doors, this chaining, the ladder, the counter 5. Day 2 equality — 5 laws plus the hash law, the proof 1 with hashCode and 2 without. Day 3 records — 6 artifacts, the compact gate, stc.roster, 4 access levels. Day 4 redraw the map — three stations from memory. Day 5 the doorstep — the chapter 4 census of four. The doorstep banner: chapter 4 Inheritance, Interfaces, Generics — super chains, abstract classes versus interfaces, default methods, type erasure.">'
  s += '<defs><marker id="j3rWeekArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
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
    s += `<line x1="${x1}" y1="112" x2="${x2}" y2="112" stroke="#64748b" stroke-width="1.5" marker-end="url(#j3rWeekArr)"/>`
  }
  s += '<line x1="946" y1="172" x2="946" y2="200" stroke="#64748b" stroke-width="1.5" marker-end="url(#j3rWeekArr)"/>'
  s += '<rect x="36" y="204" width="1004" height="52" rx="8" fill="#059669"/>'
  s += '<text x="56" y="226" font-size="13" fill="#ffffff" font-weight="700">the doorstep — ch.4 “Inheritance, Interfaces, Generics”</text>'
  s += '<text x="56" y="246" font-size="12" fill="#ffffff">super chains · abstract classes vs interfaces · default methods · type erasure</text>'
  s += '</g></svg>'
  return s
}

export const blocks3Rb: Block[] = [
  {
    kind: 'heading',
    text: 'The Concept Map, Edge by Edge'
  },
  {
    kind: 'para',
    text: 'The map’s first edge runs class → constructor → object. Start with a blueprint. A **class** — a named plan for one kind of thing — is the type Member with its 6 fields. Until a constructor runs, the blueprint is only a description. No member exists yet. The **constructor** — the specially-named block that initialises one object — is the door. The census of 3 doors means the club can birth a member fully, through the 6-arg door. Or conveniently, through the 3-arg door that defaults fee and km to 0. Every door chains into one path through this(...), so no door duplicates the work. Then the new operator builds the object on the heap and hands back its address. The two-worlds echo again: the variable on the left holds a reference, never the object itself. And every birth walks the ladder — static rung once per class, instance field initializers, then the body. That is why the static counter, living on the class rather than in any object, counts every birth. After the roster’s five, it reads 5.'
  },
  {
    kind: 'para',
    text: 'The second edge, object → equality, is where identity and content part ways. Try it yourself. Two Trail objects with identical content are still two objects. So == — the reference comparison — is false between them. The club needed “the same trail” to mean equal content. Object’s default equals could not say it, because the default IS identity. Overriding equals is therefore a contract, not a decoration. The override must keep the 5 laws — reflexive, symmetric, transitive, consistent, and false for null — or every collection that trusts equals starts to lie. The symmetry law is the one careless code breaks. Someone writes a >= where a == belongs. Now the verdict depends on which side asks. The DBMS shelf’s key-and-identity craft runs the same discipline in another costume. A key must mean one thing wherever it is compared. So must an equals.'
  },
  {
    kind: 'para',
    text: 'The third edge, equality → hashCode, is the unit’s proof edge. Here is the walk again. A HashSet does not ask equals first. It consults hashCode to pick the bucket. Then it asks equals to confirm. Two questions — and both must agree. Overriding equals therefore drags hashCode with it, because equal objects MUST have equal hash codes. Break that, and the equal pair lands in different buckets. The set holds both. The membership test lies. The proof is pinned both ways: 1 entry with hashCode overridden, 2 without. And the bug is silent — until a contains() probe asks the wrong bucket. The craft is one sentence: hash the SAME fields equals uses — Objects.hash(name, altitude) for a Trail. And the hazard is one law: never mutate a key after inserting it. Mutate it, and the bucket it sits in no longer matches the hash it now computes.'
  },
  {
    kind: 'para',
    text: 'The fourth and fifth edges close the map: hashCode → record, and record → package. The record is what the whole equality chapter was walking toward. Write record Trail(String name, int altitude, int fee) {} — and the compiler generates the constructor, the accessors, equals, hashCode and toString. Six artifacts, correct by construction. So the 3.2 bug class cannot happen on a record at all. The implicitly final components make the carrier immutable. That kills the mutable-key hazard at its root: nothing can strand a key that cannot change. Then the package draws the boundary. package stc.roster; declares the namespace. The directory stc/roster matches it. The two import forms reach into it. And the 4 access levels decide who sees what — private inside the class, package-private inside the package, protected for subclasses too, public for everyone. The JAR ships the directory as one archive. The javadoc documents it. And the boundary is drawn.'
  },
  {
    kind: 'table',
    caption: 'The concept map redrawn as a table — the law each seat taught, with its pinned witness.',
    head: ['Seat', 'The law it taught', 'The pinned witness'],
    rows: [
      ['3.1', 'A class births its objects through constructors — one chained path, one ladder, one class-level counter', '6 fields · 3 doors · this(...) · ladder static → fields → body · count 5 · fees 10,400'],
      ['3.2', 'Equality is a contract — 5 equals laws, and the hash must agree with the equals', '== false on identical Trails · the proof: 1 entry with hashCode, 2 without · Objects.hash(name, altitude)'],
      ['3.3', 'The record generates the carrier — and the package draws the boundary of access', '6 artifacts · "Trail[name=Kalsubai, altitude=1646, fee=500]" · 4 access levels · 8 objects'],
      ['3.R', 'The spine holds, and the trail continues into inheritance', 'the census recited · the map redrawn · the doorstep named']
    ]
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The spine, as one law',
    text: 'Every lesson of unit 3 reduces to one promise and its price: a class promises what its objects are. Say it slowly. The constructor writes the promise. equals and hashCode let collections trust it. The record generates all of it honestly. And the package boundary decides who may even ask. Prove it on any witness. The counter 5 is the promise counted. The 1-entry set is the promise trusted. The record is the promise generated. The JAR is the promise shipped. And when an exam question looks unfamiliar, ask what the class is promising before answering. In five-year-old words: a class makes a promise about its objects. The constructor writes the promise down. equals and hashCode let others trust it. The record writes it all honestly. And the package decides who may even knock on the door.'
  },
  {
    kind: 'heading',
    text: 'The Exam Craft — Three Question Shapes'
  },
  {
    kind: 'para',
    text: 'This unit’s exams ask in three shapes. Learn the shapes, and the questions stop surprising you. Shape one: the **predict-the-output** question. It prints a program and demands its exact output. The standing traps are the initialization ladder with a static counter, and the set cardinality with and without hashCode. Shape two: the **find-the-bug** question. It plants one broken law — equals without hashCode, the mutable set key, the broken symmetry — and asks you to name it and repair it. Shape three: the **contract trivia** question. It hands you an equals override and asks which of the 5 laws it breaks. The OCA and OCP registers ask exactly these shapes: the constructor-order and set-cardinality predictions, the equals and hashCode contract questions, the record trivia. And the AP CS A curriculum rides its Class-and-Object units through the same doors. Three worked examples follow — one per shape, each cold. Take them without peeking.'
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — the ladder with a static counter',
    lines: [
      { code: 'class Member {', note: 'The roster’s own type — the 6 fields and the 3 doors live here (3.1).' },
      { code: '  static int count = 0;', note: 'Rung 1, first half: a static field initializer. It runs once, at class load.' },
      { code: '  static { System.out.println("boot"); }', note: 'Rung 1, second half: a static block. Also once per class, never per object.' },
      { code: '  // ... the 6 private fields, the 3 doors, this(...) chaining ...', note: 'The census elided — the convenience doors chain into the one below.' },
      { code: '  Member(String name, int age, String city, char tier, int fee, int km) {', note: 'The full 6-arg door. Every other door chains into this one.' },
      { code: '    // ... the fields are set here ...', note: 'Rung 2 has already run by now. Instance field initializers precede the body.' },
      { code: '    count++;', note: 'The body bumps the class-level counter. Shared, not per-object.' },
      { code: '    System.out.println(name + " " + fee);', note: 'One line printed per birth.' },
      { code: '  }', note: 'The door closes. The object is born.' },
      { code: '}', note: 'The class closes.' },
      { code: 'Member a = new Member("Asha", 34, "Pune", \'G\', 2400, 412);', note: 'Birth one. And rung 1 has already run: boot printed once, at class load.' },
      { code: 'Member b = new Member("Bala", 28, "Nashik", \'T\', 1800, 265);', note: 'Birth two. No second boot — the static rung is once per class.' },
      { code: 'System.out.println(Member.count);', note: 'The class-level counter after two births.' }
    ],
    note: 'The printed lines, in order: boot, then Asha 2400, then Bala 1800, then 2. The static rung ran once. Each birth printed its line. And one shared counter counted them all. Run the full five-member roster and the last line becomes 5 — the pinned census.'
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — the set cardinality, both ways',
    lines: [
      { code: 'Set<Trail> walks = new HashSet<>();', note: 'An empty hash-based set. The bucket walk applies from the very first add.' },
      { code: 'walks.add(new Trail("Kalsubai", 1646, 500));', note: 'The first trail is hashed into its bucket and added. The set holds 1.' },
      { code: 'walks.add(new Trail("Kalsubai", 1646, 500));', note: 'The second trail: identical content, a different object. The verdict rides entirely on hashCode.' },
      { code: 'System.out.println(walks.size());', note: 'WITH equals and hashCode both overridden: 1 — the pinned proof. WITH equals alone: 2 — the pinned bug.' },
      { code: 'System.out.println(walks.contains(new Trail("Kalsubai", 1646, 500)));', note: 'The membership test asks the hash FIRST. True when both are overridden. False under the bug — the contains() lie.' }
    ],
    note: 'As written, with the record Trail, the snippet prints 1 and true — the record’s equals and hashCode are generated. Now swap in a hand-built class overriding equals ALONE. It prints 2 and false. The identity hashes separate the pair. The set never consults equals. And the probe lands in an empty bucket.'
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk a set-cardinality predict-the-output cold',
    steps: [
      'Take the question cold, the way an exam room demands. The snippet above, with Trail as a hand-built class. It overrides equals on name and altitude but NOT hashCode. Predict the two printed lines before reading on. No peeking.',
      'So, the first add hashes the first trail into its bucket and adds it. The set holds 1 entry. Nothing about equals has mattered yet.',
      'Now, the second add consults hashCode FIRST. The second object’s identity hash differs from the first’s. So the set looks in a DIFFERENT bucket, finds nothing there, and adds. The set now holds BOTH “equal” trails. The first printed line is 2.',
      'Now, the contains probe hashes the third identical object with its own identity hash. It lands in yet another bucket, and finds it empty. The second printed line is false — even though an “equal” trail is visibly present. That is the contains() lie, the bug made audible.',
      'Check the with-hashCode road before you answer. Override hashCode on the same fields — Objects.hash(name, altitude). Now both adds land in ONE bucket. Equals confirms the match. And the two printed lines flip to 1 and true.',
      'Hence the cold walk. Without hashCode, the snippet prints 2 then false. With it, 1 then true. The inseparability verdict, in four printed characters.'
    ],
    answer: 'Without hashCode: 2 and false — the set holds both and contains() lies. With hashCode: 1 and true — the proof pinned both ways.'
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why exams love the hash-first membership test',
    text: 'The sharpest set question in the OCA register is the contains() lie. A set’s element class overrides equals but not hashCode. You ask contains() for an element that is visibly present. It answers false. The reason is order: the hash picks the bucket BEFORE equals is consulted. So the fix is never in the contains() call. The fix is in the element class — override hashCode with the same fields equals uses. If a question ever shows a “missing” element, hunt the hashCode before the equals.'
  },
  {
    kind: 'list',
    items: [
      'The default-constructor trap: the compiler writes the free no-arg constructor ONLY while you declare none. Declare one constructor, and the gift is withdrawn.',
      'The ladder order: static rung once per class, then instance field initializers, then the constructor body. An exam may print from any rung, just to test the order.',
      'The hash-first test: the set consults hashCode to pick the bucket before equals confirms. Unequal hashes make equal objects invisible to each other.',
      'The record’s accessors: name(), altitude() and fee() — component-style, not getName() getters. That is the record trivia question, in one line.',
      'The mutable key: mutate a set element after insertion, and it is stranded in the wrong bucket — present in the set, unreachable by contains().'
    ]
  },
  {
    kind: 'para',
    text: 'The find-the-bug shape is won by naming laws, not by staring at characters. This unit planted three bugs worth knowing cold. All three appeared in the seat lessons. Bug one: the class that overrides equals but leaves hashCode at identity. It stays silent — until a set holds both “equal” objects, or contains() lies. Bug two: the trail MUTATED after its insertion into a set. Its bucket no longer matches the hash it now computes. Stranded: present and unreachable. Bug three: the equals override built on a >= comparison. It makes the verdict depend on which side asks — the broken symmetry. Each is a broken law with a one-line repair. And the exam asks for both: the name of the law, and the fix. Illustration 3 audits all three in one chain.'
  },
  {
    kind: 'example',
    title: 'Illustration 3. Find the bug — three one-line audits',
    steps: [
      'Take the three standing bugs one at a time. First: the override of equals without hashCode. Second: the trail mutated after its insertion into a set. Third: the equals built on a >= comparison instead of a == comparison.',
      'So, the first audit names the law: equal objects must have equal hash codes. With only equals overridden, two “Kalsubai 1,646” Trails hash by identity into different buckets. The set holds BOTH — 2 entries. And the repair is Objects.hash(name, altitude), on the same fields equals uses.',
      'Now, the second audit names the stranding. The set filed the trail by the hash it HAD. Mutate the trail, and the hash it now computes points at a different bucket. So contains() returns false while the element sits in the set. The repair is an immutable key — which is exactly what a record is.',
      'Now, the third audit names the symmetry. With >= in the comparison, the object with the larger km answers true when asked about the smaller. And the smaller answers false when asked about the larger. The repair is == — comparing the same field on both sides in the same way.',
      'Check the pattern across all three. Each bug is a broken LAW — the hash law, the key-stability law, the symmetry law. Find-the-bug questions are won by naming which law each line relies on, then checking it.',
      'Hence the repairs. Hash the same fields equals uses. Carry the key immutably, as a record does. Compare fields with ==, never >=. Three laws, three one-line repairs.'
    ],
    answer: 'Override hashCode on the same fields · keep set keys immutable · compare fields with == — the three repairs, one per law.'
  },
  {
    kind: 'para',
    text: 'The contract-trivia shape is the fastest points in the unit — if the five laws are yours. Without them, it is the slowest. The question hands you an override, four or five lines, and asks which law it breaks. The honest method: recite the 5 laws against the code, one at a time, the way an auditor walks a checklist. Here are the laws again. Reflexive: x.equals(x) must be true. Symmetric: the verdict must not depend on which side asks. Transitive: equals across a chain must hold. Consistent: equal stays equal across calls. And the null law: x.equals(null) is false. Illustration 4 runs one such audit at exam speed, on the roster’s own numbers. Watch closely.'
  },
  {
    kind: 'example',
    title: 'Illustration 4. Contract trivia — which law breaks',
    steps: [
      'Take the planted override. A trainee writes equals on Member as other != null && other.km <= this.km — “membership by submission”, the trainee calls it. The question asks: which of the five laws does the override break?',
      'So, walk the reflexive law first. asha.equals(asha) asks whether 412 <= 412. True. The reflexive law survives.',
      'Now, the symmetric law. asha.equals(bala) asks whether Bala’s 265 <= Asha’s 412 — true. But bala.equals(asha) asks whether 412 <= 265 — false. The verdict depends on which side asks. So SYMMETRY breaks.',
      'Check the rest of the checklist. Transitivity survives: if 265 is at most 412, and 154 is at most 265, then 154 is at most 412 — the <= chain composes. The verdict is consistent between calls. And the null guard returns false, exactly as the fifth law demands.',
      'Hence the answer: exactly one law breaks — symmetry. The proof is the pinned pair, 412 against 265. And the repair is ==, comparing the same field on both sides.'
    ],
    answer: 'Symmetry breaks — asha.equals(bala) is true while bala.equals(asha) is false; the reflexive, transitive, consistent and null laws survive.'
  },
  {
    kind: 'heading',
    text: 'Your Week Plan and the Doorstep'
  },
  {
    kind: 'para',
    text: 'The unit closes better than it opens — if the closing is scheduled. The week plan gives each content seat one day, then gives the review two. Day 1 recites the constructor census: the 6 fields, the 3 doors, this(...) chaining, the ladder walked on one construction, the static counter reaching 5, and the fee census 10,400 held. Day 2 drills the contract: the 5 equals laws, the hashCode law, the bucket walk, and the proof both ways — 1 entry with hashCode overridden, 2 without. Day 3 walks the carrier and the boundary: the record’s 6 artifacts, the compact constructor refusing a bad altitude, the 4 access levels, and the JAR and javadoc walks. Day 4 is the honest test. Redraw the concept map from memory — three stations, with their witnesses. Then check it against the figure. The witness that will not come back is the lesson to reopen. Day 5 stands on the doorstep and reads chapter 4’s census before crossing.'
  },
  {
    kind: 'figure',
    caption: 'The week plan board: one content seat per day for three days — the constructor census, the equality contract, records and packages. Then day 4 redraws the concept map from memory. Day 5 stands on the doorstep. The banner marks chapter 4 “Inheritance, Interfaces, Generics”, with its census of four.',
    svg: jav3RWeekSvg()
  },
  {
    kind: 'para',
    text: 'The redraw is not decoration. It is the review’s one real examination. Here is the difference. A census recited from the page feels like knowledge — and tests like a slogan. A map redrawn from memory shows exactly which station is weak. **Retrieval practice** — pulling knowledge out rather than pushing it in again — is what turns a unit from visited to owned. The redraw is its cheapest honest form. So take a blank page. Draw the three stations. Put every witness in place. Draw the bug panel under the equality station. When the map comes back whole, the unit is done — and the trail keeps going. The doorstep is chapter 4, and its census is four items deep.'
  }
]

// ---------------------------------------------------------------------------
// seat 3R part part-jav3R-c.ts
// ---------------------------------------------------------------------------

function jav3RCraftSvg(): string {
  const panels = [
    {
      title: 'Predict the output',
      s1: 'walk the ladder rung by',
      s2: 'rung — never guess a line',
      t1: 'the counter reaching 5',
      t2: 'set size: 1 with · 2 without'
    },
    {
      title: 'Find the bug',
      s1: 'name the law each line',
      s2: 'relies on — then check it',
      t1: 'equals without hashCode',
      t2: 'the mutated key · symmetry'
    },
    {
      title: 'Contract trivia',
      s1: 'recite the five laws,',
      s2: 'then match the broken one',
      t1: 'which equals law fails',
      t2: 'the null law · consistency'
    }
  ]
  const xs = [36, 372, 708]
  let s = '<svg viewBox="0 0 1012 200" role="img" aria-label="The exam-craft plate: three question shapes. Predict the output — walk the ladder rung by rung; the standing traps are the static counter reaching 5 and the set cardinality 1 with hashCode, 2 without. Find the bug — name the law each line relies on; the standing traps are equals without hashCode, the mutated set key, and the broken symmetry. Contract trivia — recite the five equals laws and match the broken one; the standing traps are which law fails, the null law, and consistency.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  xs.forEach((x, i) => {
    const p = panels[i]
    s += `<rect x="${x}" y="44" width="296" height="140" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x}" y="44" width="296" height="26" rx="8" fill="#2563eb"/>`
    s += `<rect x="${x}" y="58" width="296" height="12" fill="#2563eb"/>`
    s += `<text x="${x + 148}" y="62" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">${p.title}</text>`
    s += `<text x="${x + 16}" y="92" font-size="12" fill="#334155">${p.s1}</text>`
    s += `<text x="${x + 16}" y="110" font-size="12" fill="#334155">${p.s2}</text>`
    s += `<text x="${x + 16}" y="134" font-size="12" fill="#d97706" font-weight="700">the standing traps:</text>`
    s += `<text x="${x + 16}" y="152" font-size="12" fill="#d97706">${p.t1}</text>`
    s += `<text x="${x + 16}" y="170" font-size="12" fill="#d97706">${p.t2}</text>`
  })
  s += '</g></svg>'
  return s
}

function jav3RDoorSvg(): string {
  let s = '<svg viewBox="0 0 1012 246" role="img" aria-label="The doorstep drawn: left, the 3.1 ladder of one class — rung 1 static once per class, rung 2 instance field initializers, rung 3 the constructor body. Right, the chapter 4 preview, where a child class extends the parent: the ladder gains parent rungs — parent static once per class, parent instance fields, the parent constructor body reached through super, then the child instance fields and the child constructor body.">'
  s += '<defs><marker id="j3rDoorArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#7c3aed"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="44" font-size="13" fill="#1e293b" font-weight="700">the 3.1 ladder — one class</text>'
  s += '<text x="560" y="44" font-size="13" fill="#1e293b" font-weight="700">the ch.4 preview — parent rungs arrive</text>'
  s += '<line x1="488" y1="52" x2="488" y2="238" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>'
  const left = [
    { y: 60, t: 'rung 1 — static, once per class' },
    { y: 96, t: 'rung 2 — instance field initializers' },
    { y: 132, t: 'rung 3 — the constructor body' }
  ]
  left.forEach(r => {
    s += `<rect x="36" y="${r.y}" width="380" height="30" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`
    s += `<text x="48" y="${r.y + 20}" font-size="12" fill="#1e293b">${r.t}</text>`
  })
  s += '<text x="36" y="186" font-size="12" fill="#64748b">every birth walks all three rungs</text>'
  const right = [
    { y: 60, t: 'rung 1 — parent static, once per class', c: '#7c3aed' },
    { y: 96, t: 'rung 2 — parent instance fields', c: '#7c3aed' },
    { y: 132, t: 'rung 3 — parent body — via super(...)', c: '#7c3aed' },
    { y: 168, t: 'rung 4 — child instance fields', c: '#2563eb' },
    { y: 204, t: 'rung 5 — child constructor body', c: '#2563eb' }
  ]
  right.forEach(r => {
    s += `<rect x="560" y="${r.y}" width="416" height="30" rx="6" fill="#e2e8f0" stroke="${r.c}" stroke-width="1.5"/>`
    s += `<text x="572" y="${r.y + 20}" font-size="12" fill="#1e293b">${r.t}</text>`
  })
  s += '<line x1="424" y1="104" x2="552" y2="84" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 3" marker-end="url(#j3rDoorArr)"/>'
  s += '<text x="447" y="76" font-size="12" fill="#7c3aed">super(...)</text>'
  s += '</g></svg>'
  return s
}

export const blocks3Rc: Block[] = [
  {
    kind: 'para',
    text: 'The doorstep deserves its census recited once, the way the unit recited its own. Chapter 4 is “Inheritance, Interfaces, Generics”. Item one is the constructor chain traced through super. Picture a young trekker following a senior guide: the child class does not escape the ladder — it EXTENDS it. The child’s constructor must first hand its arguments up through super(...). So the parent’s rungs run before the child’s own. And the 3-rung ladder of this unit becomes a 5-rung walk on the first inheritance. Item two is abstract classes versus interfaces. When several types share one promise, Java offers two doors. The abstract class — a partial blueprint that cannot be born directly. The interface — a pure contract of methods a class promises to keep, with default methods carrying a body so the contract can evolve without breaking its keepers. Both grow straight out of this unit’s access census. protected exists precisely for the inheritance ahead. And the package boundary of 3.3 is about to be crossed by type rather than by import.'
  },
  {
    kind: 'para',
    text: 'The third item is inheritance craft on the methods this unit hand-wrote. equals and toString under a subclass are where the symmetry law of 3.2 meets the instanceof-versus-getClass debate. That is the exact seam where a careless child class breaks its parent’s contract. And the record’s final components — a limit in this unit — become a feature in that one: a carrier that cannot be subclassed into inconsistency. The fourth item is generics with its type-erasure honesty. The List of Trail arrives as a typed collection. Its type is checked at compile time and erased at run time. The compiler verifies, then the runtime forgets. Four items, then — the super chain, abstract classes versus interfaces, default methods, type erasure. That is the doorstep census. And every one of them grows from a root this unit planted. You planted it.'
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The object world is closed',
    text: 'Unit 3 closed the loop the book opened in chapter 2’s two worlds. Every non-primitive value the club owns is now an object, with a type, a contract and a home. Chapter 4 does not add a new world. It asks how types relate. A child extends a parent. A class keeps an interface’s promises. A generic type says once and for all what a collection carries. And the primitives never moved: the 8 citizens of the value world are exactly where chapter 2 left them. All eight. Promise kept.'
  },
  {
    kind: 'algorithm',
    title: 'The doorstep, in six lines — a taste of chapter 4',
    lines: [
      { code: 'class TrailGuide extends Member {', note: 'extends opens inheritance. A TrailGuide IS-A Member — and everything that follows grows from that one clause.' },
      { code: '  TrailGuide(String name, int age, String city) {', note: 'The child’s constructor door — the same census as 3.1, with one new duty.' },
      { code: "    super(name, age, city, 'G', 2400, 0);", note: 'super(...) hands the arguments up the parent’s 6-arg door. The parent rungs run first.' },
      { code: '  }', note: 'The child body may then add its own fields — but only after the parent’s are set.' },
      { code: '}', note: 'The class closes. Constructing a TrailGuide walks the parent’s ladder before the child’s own rung.' },
      { code: '// ch.4 traces this chain rung by rung', note: 'The other doorstep items — abstract classes versus interfaces, default methods, type erasure — wait just behind it.' }
    ],
    note: 'Chapter 4 traces exactly this chain. The static rung runs once for Member. The parent’s instance fields initialise. The parent’s body runs through super(...). Only then does the child’s own rung begin. It is the ladder of 3.1 gaining its parent rungs — drawn below, in the exercises.'
  },
  {
    kind: 'terms',
    items: [
      { term: 'concept map', def: 'The unit drawn as stations and edges — three stations on one trail, each with its law and its witnesses. You redraw it from memory on day 4.' },
      { term: 'predict-the-output', def: 'The exam shape that prints a program and demands its exact output. This unit’s signatures: the ladder with a static counter, and the set cardinality.' },
      { term: 'find-the-bug', def: 'The exam shape that plants one broken law — equals without hashCode, the mutated set key, or the broken symmetry — and asks for the name and the repair.' },
      { term: 'contract trivia', def: 'The exam shape that hands you an equals override and asks which of the five laws it breaks.' },
      { term: 'doorstep', def: 'The first threshold of the next chapter — like the trailhead where the next trek begins. Chapter 4’s census of four: the super chain, abstract classes versus interfaces, default methods, and type erasure.' }
    ]
  },
  {
    kind: 'para',
    text: 'The unit is now one census, one map, one craft and one plan. Take a breath — that is a lot of country covered. The quiz below checks the spine. The exercises walk every seat one more time. And the doorstep stands open. Take the quiz cold. Grade yourself honestly. Then let the misses tell you which station of the map to revisit, before the trail continues.'
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club constructs its five roster members — Asha, Bala, Chetan, Divya and Esha — through the full 6-arg constructor of the Member class. That body increments a static counter. What is the honest report of the ladder and the counter?',
        options: [
          'The static counter is copied into each object at birth, so each of the five Member objects carries its own count reading 1.',
          'The ladder runs instance field initializers, then the static rung, then the constructor body — and after five births the counter reads 5.',
          'The static rung runs once per class; each object then walks instance field initializers and the constructor body; after the five births Member.count reads 5.',
          'The static rung runs once per object, so the static initializers execute five times — and the counter still reads 5.',
          'The constructor body runs before the instance field initializers, and after five births the counter reads 0.'
        ],
        answer: 2,
        explain: 'Here is the pinned walk. Static field initializers and static blocks run ONCE per class. Every object then walks instance field initializers and the constructor body. Constructing the 5 roster members leaves Member.count == 5 — a class-level field, shared, not per-object. So option 2 is the honest report. Option 0 invents per-object copies. But a static field has exactly one home, on the class itself — that is the whole point of the counter census. Option 1 scrambles the ladder’s order. The static rung is first, and it runs once, before any object exists. Option 3 repeats the same error louder: the static rung runs once per CLASS, not once per birth. Option 4 inverts the ladder — instance field initializers run before the constructor body — and lands the counter on 0, even though five births have each incremented it.'
      },
      {
        q: 'A HashSet receives two Trail objects. Each was built as new Trail("Kalsubai", 1646, 500) — identical content, two separate objects. The Trail class overrides equals and hashCode, both on name and altitude. What does the set hold, and why?',
        options: [
          'Exactly 1 entry — both objects hash into the same bucket, and equals confirms the match.',
          'Exactly 2 entries — two new expressions always mean two objects, so a set must keep both.',
          'Exactly 0 entries — a set refuses elements that compare equal, discarding both duplicates.',
          'Exactly 2 entries — because equals is overridden, the set distrusts it and keeps both to stay honest.',
          'Exactly 1 entry — but only because the two objects happen to share one address on the heap.'
        ],
        answer: 0,
        explain: 'This is the pinned proof WITH hashCode overridden. The hash lands both trails in the same bucket. Equals confirms them equal. And the set holds exactly 1 entry — option 0. Option 1 describes the WITHOUT-hashCode bug. There, identity hashes separate the pair into different buckets, and the set holds both. That is the trap, not the honest outcome. Option 2 invents a refusal that never happens: a set refuses the SECOND of two equal elements and keeps the first. Option 3 reverses the trust — overriding equals is precisely what lets the set recognise the duplicate and refuse it. Option 4 claims a shared address. But two new expressions always build two distinct objects. The collapse comes from the hash and the equals AGREEING — never from shared identity.'
      },
      {
        q: 'The club writes record Trail(String name, int altitude, int fee) {} — one line, that is all. What does the compiler generate from that single line?',
        options: [
          'Only the constructor — the accessors, equals, hashCode and toString must still be hand-written.',
          'Six artifacts — the constructor, the accessors name(), altitude() and fee(), equals, hashCode and toString, with the deconstruction pattern waiting behind them as the sixth citizen.',
          'The accessors as getName(), getAltitude() and getFee() getters, plus equals — hashCode stays hand-written.',
          'Six artifacts, but toString is excluded: a record prints its reference identity like any class.',
          'The compact constructor and the accessors only — equals and hashCode arrive only with the package declaration.'
        ],
        answer: 1,
        explain: 'The record census pins it. One line generates the constructor; the accessors name(), altitude() and fee() — component-style, NOT getters; equals; hashCode; toString. Six artifacts in all, with the record’s deconstruction pattern waiting behind them as the sixth citizen. That is option 1. Option 0 describes the hand-built class’s burden — the very boilerplate the record exists to delete. Option 2 fails twice. The accessors are component-style, not getX() getters. And hashCode IS generated, correct on the same fields equals uses. Option 3 contradicts the pinned toString, which prints "Trail[name=Kalsubai, altitude=1646, fee=500]" honestly. Option 4 invents a dependency on the package and forgets the generated equality. The compact constructor is written BY you, for validation — never generated FOR you.'
      },
      {
        q: 'The club’s classes live in package stc.roster. A field is declared with NO modifier at all. Which readers can see it? Think of the rooms in the club house before you answer.',
        options: [
          'Only the class that declares it — the strictest level, as if it were private.',
          'The declaring class, every subclass anywhere, and the whole package.',
          'Every class everywhere — no modifier means no boundary.',
          'Only subclasses, wherever they live — inheritance replaces the package boundary.',
          'Every class inside stc.roster, and nobody outside it — the package boundary.'
        ],
        answer: 4,
        explain: 'No modifier means package-private — the second of the 4 access levels. The field is visible to every class in the same package, here stc.roster, and to nobody outside. That is option 4: the boundary drawn by omission. Option 0 describes private, a level that must be spelled out with its keyword. Option 1 describes protected, which adds the subclasses AND keeps the package — a real level, but again a keyword, never a default. Option 2 describes public, the everyone level — also a keyword, never an absence. Option 3 invents a level that does not exist. Inheritance never replaces the package boundary, and protected is the only level that names subclasses while keeping the package too.'
      },
      {
        q: 'This review hands the trail over at a doorstep. Which census names chapter 4’s four items — the things the ladder of 3.1 is about to gain?',
        options: [
          'The 6 record artifacts, the compact constructor, the 4 access levels and the JAR walk.',
          'The constructor chain traced through super, abstract classes versus interfaces, default methods, and generics with type erasure.',
          'The 5 equals laws, the hashCode law, the bucket walk and the mutable-key hazard.',
          'The static factory, the builder, the singleton and the lazy holder idiom.',
          'The 8 primitive types, the wrap, the casts and the two worlds.'
        ],
        answer: 1,
        explain: 'The doorstep census is four items, pinned at the unit’s close. The constructor chain traced through super — the ladder of 3.1 gaining its parent rungs. Abstract classes versus interfaces. Default methods. And generics with type erasure. That is option 1. Option 0 recites the 3.3 census, records and packages — that stays behind as this unit’s own property. Option 2 recites the 3.2 census, the equality contract — already closed by the record’s generated equality. Option 3 reaches into the creation idioms. The builder is deferred to a later chapter, and the rest is not on this doorstep. Option 4 recites chapter 2’s two-worlds census, which the object world absorbed without moving: the 8 primitives are exactly where chapter 2 left them.'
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
            q: 'The club enrols Farid through the convenience door: new Member("Farid", 26, "Pune"). Three questions. Which door did he walk through? What pinned defaults do his fee and km fields carry? And which constructor actually performs his initialization?',
            solution: [
              'Take the call as the census reads it. Three arguments — name, age and city. So this is the 3-arg convenience constructor, the second of the 3 doors.',
              'So, the convenience door duplicates nothing. It CALLS the full 6-arg constructor through this(...). It hands along the three arguments plus the defaults — one initialization path, never two.',
              'Now, the defaults are pinned. Fee lands at 0. Km lands at 0. Honest zeros — chosen defaults, not accidents.',
              'Check the object. Farid’s Member is one object of the 6-field class: name Farid, age 26, city Pune — and the two pinned defaults, fee 0 and km 0.',
              'Hence the 6-arg constructor is the one that actually initialises Farid. The 3-arg door merely routes him into it, through this(...).'
            ],
            answer: 'The 3-arg convenience door → this(...) → the 6-arg constructor, with fee 0 and km 0.'
          },
          {
            q: 'The club prints a member with System.out.println(asha). Three questions again. What honest line does the toString override print for Asha? What would Object’s default toString print instead? And what does that default form actually name?',
            solution: [
              'Take the discipline first. println calls toString on the object it prints. So the printed line is whichever toString answers the call.',
              'So, the honest override answers "Asha (G, Pune, 412 km)". The member is named in her own terms: tier, city and km.',
              'Now, without the override, Object’s default toString prints Member@1b6d3586. Read it as three parts: the class name, an @, and the identity hash in hexadecimal.',
              'Check what that default names. Not the member — an address-flavoured fingerprint of the OBJECT. Honest about identity. Useless for reading the roster.',
              'Hence the discipline: override toString whenever a human will read the print. The roster earned its honest form. Member@1b6d3586 was never it.'
            ],
            answer: '"Asha (G, Pune, 412 km)" — against the default Member@1b6d3586, the class name plus the identity hash in hex.'
          },
          {
            q: 'The club builds t1 = new Trail("Kalsubai", 1646, 500) and t2 = new Trail("Kalsubai", 1646, 500) — this time as the record record Trail(String name, int altitude, int fee). Four answers wanted. State t1 == t2. State t1.equals(t2). State the hashCodes’ relationship. And state the line println(t1) prints.',
            solution: [
              'Take the reference question first. t1 == t2 asks whether two variables hold one address. Two new expressions built two objects. So == is false.',
              'So, the content question. The record GENERATED equals on the components, so t1.equals(t2) is true. Same name Kalsubai, same altitude 1646, same fee 500.',
              'Now, the hash. The record generated hashCode on the same components, so the two records’ hashCodes MATCH. The law that equal objects carry equal hash codes — kept for free.',
              'Check the print. The generated toString answers "Trail[name=Kalsubai, altitude=1646, fee=500]" — the honest form.',
              'Hence the census: == false, equals true, matching hashCodes, the honest toString. The 3.2 bug class cannot happen here — because nobody hand-wrote the equality.'
            ],
            answer: '== false · equals true · matching hashCodes · prints "Trail[name=Kalsubai, altitude=1646, fee=500]".'
          },
          {
            q: 'Name the 4 access levels of the package census. Name the keyword — or the absence of one — that declares each. And say exactly who can see a member at each level. Use the club’s package stc.roster for the boundary.',
            solution: [
              'Take the census as a ladder of widening rooms: private, package-private, protected, public. Four levels in all.',
              'So, private — the keyword private — admits only the declaring class itself. The fee field’s corruption is refused at this gate.',
              'Now, package-private — NO modifier at all — admits every class in stc.roster and nobody outside. The boundary drawn by omission.',
              'Now, protected — the keyword protected — admits the package AND subclasses, wherever those subclasses live. It exists for the inheritance chapter ahead.',
              'Check public — the keyword public — which admits everyone, everywhere. The level of the accessors, and of the main door.',
              'Hence the census. private: to the class. No modifier: to the package stc.roster. protected: to the package plus subclasses. public: to everyone. Four levels, one boundary law.'
            ],
            answer: 'private: the class · package-private (no modifier): stc.roster · protected: the package plus subclasses · public: everyone.'
          }
        ]
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the ladder for one roster birth, then for all five. A Member class declares a static counter at 0 on the static rung, instance field initializers for its fields, and a constructor body that increments the counter. What runs once? What runs per object? And what does Member.count read after the five roster members are constructed?',
            solution: [
              'Take the ladder as pinned. Static field initializers and static blocks: ONCE per class. Instance field initializers: on EVERY object. Then the constructor body.',
              'So, the once-run piece. The static counter is created and set to 0 when the class loads — before any member exists. And it never runs again, however many births follow.',
              'Now, the per-object rungs. Each of the 5 births — Asha, Bala, Chetan, Divya, Esha — walks the instance field initializers, then the body. And the body increments the shared counter once per birth.',
              'Check the sharing. The counter lives on the class, not in any object. So all five increments land on ONE field. That is why it ends at 5, rather than as five copies of 1.',
              'Hence, after the five roster births, Member.count == 5. The static rung ran once. The instance rungs ran five times. One class-level counter holds the census.'
            ],
            answer: 'Static rung once (the counter born at 0); instance rungs on each of the 5 births; Member.count == 5.'
          },
          {
            q: 'A HashSet receives t1 and t2, both new Trail("Kalsubai", 1646, 500), where Trail is a hand-built class overriding equals on name and altitude. Predict the set’s size and the verdict of contains(new Trail("Kalsubai", 1646, 500)). Do it twice: first WITH hashCode overridden on the same fields, then WITHOUT hashCode overridden at all. Explain both roads through the bucket walk.',
            solution: [
              'Take the bucket walk as the set’s only algorithm. hashCode picks the bucket. Then equals confirms. Two questions — and both must agree.',
              'So, the WITH road. All three trails hash on name and altitude to the same code, so they land in ONE bucket. The second add’s equals confirms the match, and is refused. The probe’s equals confirms too.',
              'Now, the WITHOUT road. The identity hashCode separates all three into different buckets. The set never even consults equals. It files the second trail beside the first, and holds BOTH.',
              'Check the contains lie on that road. The probe hashes to its own bucket, finds it empty, and answers false. Yet an “equal” trail sits in the set — present, but unreachable.',
              'Hence WITH hashCode: size 1, contains true. WITHOUT: size 2, contains false. The inseparability proof, printed four ways.'
            ],
            answer: 'WITH hashCode: size 1, contains true · WITHOUT: size 2, contains false — the hash is consulted first, always.'
          },
          {
            q: 'A trainee overrides equals on Member as: return other != null && other.km <= this.km. Audit it against the 5 equals laws. Use Asha (km 412) and Bala (km 265). Then name every law that breaks, and every law that survives.',
            solution: [
              'Take the checklist the way the auditor walks it: reflexive, symmetric, transitive, consistent, and the null law. One law at a time.',
              'So, reflexive. asha.equals(asha) asks whether 412 <= 412. True. The reflexive law survives.',
              'Now, symmetric. asha.equals(bala) asks whether Bala’s 265 <= Asha’s 412 — true. But bala.equals(asha) asks whether 412 <= 265 — false. The verdict flips with the asking side. So SYMMETRY breaks.',
              'Check the rest. Transitivity survives: if 265 is at most 412, and Divya’s 154 is at most 265, then 154 is at most 412 — the <= chain composes. The verdict is consistent between calls. And the null guard returns false, exactly as the fifth law demands.',
              'Hence exactly one law breaks — symmetry. The proof is the pinned pair, 412 against 265. And the repair is ==, comparing the same field on both sides. Never <=. Never >=.'
            ],
            answer: 'Symmetry breaks — asha.equals(bala) true while bala.equals(asha) false; the reflexive, transitive, consistent and null laws survive.'
          },
          {
            q: 'Walk the packaging census. The club declares package stc.roster in its sources. Say what the directory must look like. Give the jar command that packages the class files. Give the command that runs RosterMain from the archive. And name the tool that generates the documentation from source.',
            solution: [
              'Take the namespace law first. package stc.roster; declares the namespace. The directory stc/roster must match it. The package IS the path.',
              'So, the packaging walk. jar cvf roster.jar stc/roster/*.class boxes the compiled class files into the archive roster.jar.',
              'Now, the run walk. java -cp roster.jar stc.roster.RosterMain names the archive on the classpath and the fully-qualified main class. The package’s dots become the path again.',
              'Check the documentation walk. javadoc reads the doc comments written in the source — the /** ... */ form — and generates the documentation from them.',
              'Hence the census in one breath. The directory matches the package. The JAR ships it. The classpath runs it. The javadoc documents it. Chapter 1’s platform census, cashed a second time.'
            ],
            answer: 'Directory stc/roster · jar cvf roster.jar stc/roster/*.class · java -cp roster.jar stc.roster.RosterMain · javadoc from the doc comments.'
          }
        ]
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Predict-the-output, the full walk. A Member class declares a static block that prints boot, a static int counter at 0, and a 6-arg constructor that prints the member’s name and fee and increments the counter. The main method constructs the five roster members in roster order — Asha, Bala, Chetan, Divya, Esha — then prints Member.count. Write every printed line, in order.',
            solution: [
              'Take the static rung first. The class loads before any birth, so the static block prints boot. Once — and never again.',
              'So, the five births walk their instance rungs and bodies in roster order. Each body prints its line: Asha 2400, Bala 1800, Chetan 2000, Divya 1800, Esha 2400.',
              'Now, check the fee census riding through. The five printed fees sum 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400. The chapter 2 pin held, straight through the object world.',
              'Check the final line. The counter is class-level and shared, so five increments land on one field. Member.count prints 5.',
              'Hence seven lines, in order: boot, then the five birth lines, then 5. The ladder and the counter, audited in one program.'
            ],
            answer: 'boot · Asha 2400 · Bala 1800 · Chetan 2000 · Divya 1800 · Esha 2400 · 5 — seven lines, every number pinned.'
          },
          {
            q: 'The find-the-bug double audit. A club set holds “Kalsubai 1,646” Trail records correctly. But a programmer swaps the record for a hand-built class overriding equals alone — and later mutates a trail after inserting it. Name both bugs. Name the symptom each produces. And name the repair each demands.',
            solution: [
              'Take the swap first. The hand-built class overrides equals but NOT hashCode. So the hashCode law is broken — equal objects no longer promise equal hash codes.',
              'So, the symptom is the pinned proof, inverted. Two “Kalsubai 1,646” Trails hash by identity into different buckets. The set that held 1 entry as records now holds BOTH — 2 entries. And contains() lies into the bargain.',
              'Now, the mutation bug is the stranding hazard. The set filed the trail by the hash it HAD. After the mutation, the hash it now computes points at a different bucket. So the trail sits in the set — yet no probe can reach it.',
              'Check the repairs. The first is Objects.hash(name, altitude) — hashCode on the same fields equals uses, Effective Java item 11’s standing order. The second is an immutable key, which is precisely what the record’s final components provide.',
              'Hence the double audit. Hash the same fields equals uses. Never mutate a key inside a set. Those are the two laws that keep a hash-based collection honest.'
            ],
            answer: 'Bug 1: equals without hashCode — 2 entries and the contains() lie; repair: Objects.hash(name, altitude). Bug 2: the mutated key — stranded, unreachable; repair: the immutable record carrier.'
          },
          {
            q: 'Audit the unit’s three exam shapes. Name each shape. Name the standing trap it plants from THIS unit. Name the strategy that wins it. Then run one line of each strategy on the roster’s own numbers.',
            solution: [
              'Take the shapes as the unit taught them: predict-the-output, find-the-bug, and contract trivia. The plate below carries all three.',
              'So, predict-the-output is won by walking every line, never guessing from the last one. The standing traps: the ladder with a static counter — boot once, a line per birth, the counter 5 — and the set cardinality — 1 with hashCode, 2 without.',
              'Now, find-the-bug is won by naming the law each line relies on, then checking it. This unit’s plants: equals without hashCode (2 entries, the contains() lie), the mutable set key (stranded in the wrong bucket), and the broken symmetry (a >= inside equals).',
              'Check contract trivia, won by reciting the 5 equals laws against the override, one at a time. On the trainee’s km-submission equals: four laws survive, and symmetry dies on the pinned pair 412 against 265.',
              'Hence the audit: three shapes, three strategies. Walk every line. Name the law. Recite the checklist. Every trap in the unit is pinned to a number you already own.'
            ],
            answer: 'Predict: walk every line · find-the-bug: name the law · trivia: recite the five laws — witnessed by the counter 5, the cardinality 1-or-2, and the 412-against-265 symmetry break.',
            figures: [
              {
                caption: 'The exam-craft plate: the three question shapes — predict the output (walk the ladder rung by rung), find the bug (name the law each line relies on), and contract trivia (recite the five equals laws, then match the broken one) — each with this unit’s standing traps.',
                svg: jav3RCraftSvg()
              }
            ]
          },
          {
            q: 'Stand on the doorstep and audit the handover. Name chapter 4’s census of four. Match each item to the unit-3 root it grows from. And trace what happens to the 3.1 ladder the moment a child class extends Member.',
            solution: [
              'Take the census as pinned: the constructor chain traced through super, abstract classes versus interfaces, default methods, and generics with type erasure. Four items.',
              'So, the super chain grows from the ladder. A child constructor’s first move is super(...). So the parent’s rungs run before the child’s own — and the 3-rung ladder becomes a 5-rung walk, drawn below.',
              'Now, abstract classes versus interfaces grow from the access census. When several types share one promise, protected and the interface’s contract both cross the boundary that 3.3 drew around the package.',
              'Check the remaining matches. Default methods grow from the record’s honest carrier — a contract that can evolve without breaking its keepers. And generics’ type erasure grows from the typed collections the List of Trail arrives in: checked at compile time, erased at run time.',
              'Hence the handover: birth (3.1) → identity (3.2) → carrier and boundary (3.3) → relation (chapter 4). The trail continues — with the ladder’s parent rungs leading the way.'
            ],
            answer: 'Super chain, abstract versus interfaces, default methods, type erasure — grown from the ladder, the access census, the record’s carrier and the typed collection, in that order.',
            figures: [
              {
                caption: 'The doorstep drawn: the 3.1 ladder of three rungs — static once, instance fields, body — beside the chapter 4 preview. There, a child extending Member gains parent rungs: parent static once, parent instance fields, the parent body reached through super(...), then the child’s own fields and body.',
                svg: jav3RDoorSvg()
              }
            ]
          }
        ]
      }
    ]
  }
]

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
    'declare the Member class and build the roster through all three doors, predicting every field before the program runs',
    'trace the initialization ladder on one construction, saying what runs once and what runs every time',
    'price the static factory against the constructor for Trail.of, win by win',
    'explain why the fee field must be private, and what the accessor door lets through and refuses',
    'predict, line by line, the output of a construction that includes static and instance initializers',
  ],
  prerequisites: [],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks31a, ...blocks31b, ...blocks31c],
}

// ---------------------------------------------------------------------------
// Lesson 3.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson32: Lesson = {
  id: 'jav-equals-hashcode-inseparable',
  number: '3.2',
  title: 'equals and hashCode, Proved Inseparable',
  concepts: [
    'the meeting: t1 = new Trail("Kalsubai", 1646, 500) and t2 = new Trail("Kalsubai", 1646, 500) — identical content, two objects; t1 == t2 is false (references compared); Object’s default equals IS identity',
    'the equals contract: 5 laws — reflexive, symmetric, transitive, consistent, x.equals(null) false — each priced on a Trail walk (the symmetry break shown honestly)',
    'the hashCode contract: equal objects MUST have equal hash codes — the law that unlocks HashSet and HashMap; hash picks the bucket, equals confirms: two questions, both must agree',
    'THE PROOF: the HashSet census both ways — WITH hashCode overridden, two "Kalsubai 1,646" Trails collapse to 1 entry; WITHOUT it the identity hash separates them into different buckets → 2 entries, the silent bug until contains() lies (EJ item 11)',
    'the craft: the good hashCode uses the SAME fields equals uses (Objects.hash(name, altitude)); the cheap constant hashCode priced at O(n); the instanceof vs getClass debate (EJ item 10); the mutable-key stranding hazard',
    'the record verdict: records get equals/hashCode generated free and correct — the whole bug class cannot happen on a record',
  ],
  objectives: [
    'predict == versus equals on two Trails that carry identical content',
    'recite the 5 equals laws and the hashCode law, and say which collections they unlock',
    'walk the HashSet census both ways and count the entries',
    'break each equals law on a Trail and name what breaks downstream',
    'say why a mutable key strands in a set, and what the record fixes',
  ],
  prerequisites: [
    'jav-constructor-census',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks32a, ...blocks32b, ...blocks32c],
}

// ---------------------------------------------------------------------------
// Lesson 3.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson33: Lesson = {
  id: 'jav-records-package-census',
  number: '3.3',
  title: 'Records and the Package Census',
  concepts: [
    'the honest data carrier: record Trail(String name, int altitude, int fee) {} — one line writes fields, accessors, equals, hashCode, toString, deconstruction',
    'the record census: SIX generated artifacts — the constructor, the component-style accessors (name(), altitude(), fee() — NOT getters), equals, hashCode, toString "Trail[name=Kalsubai, altitude=1646, fee=500]"; the 3.2 verdict cashed: the bug class is dead on a record',
    'the compact constructor: validation without a parameter list — if (altitude <= 0) throw new IllegalArgumentException; the implicitly final components (records are immutable data carriers)',
    'the package census: package stc.roster with the matching directory; the import census (single-type and on-demand, the ambiguity trap); the FOUR access levels (private, package-private, protected, public)',
    'the JAR census: jar cvf roster.jar stc/roster/*.class, the manifest, the classpath walk java -cp roster.jar stc.roster.RosterMain; javadoc from the /** ... */ doc comments',
    'the 8-object closing census: 5 Member objects + 3 Trail records walking the chapter',
  ],
  objectives: [
    'expand the record one-liner into its six artifacts and name each one',
    'write a compact constructor gate that refuses a negative altitude',
    'read the import census and predict the ambiguity error',
    'walk the JAR packaging and the classpath launch of the roster estate',
    'choose between a class and a record for a given data carrier, and say why',
  ],
  prerequisites: [
    'jav-constructor-census',
    'jav-equals-hashcode-inseparable',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks33a, ...blocks33b, ...blocks33c],
}

// ---------------------------------------------------------------------------
// Lesson 3.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson3R: Lesson = {
  id: 'jav-unit-3-completion-review',
  number: '3.R',
  title: 'Unit 3 Completion Review',
  concepts: [
    'the unit census: constructors (the 3-door census, the ladder, the counter 5, static factories), equality (the 5 laws + the hashCode law, the HashSet proof 1-with/2-without), records and packages (6 artifacts, the compact constructor, the 4 access levels, the JAR/javadoc walks, the 8-object census)',
    'every number recited from the pins: 6 fields; 3 constructors; the counter 5; the fee census 10,400; the proof (1 entry with, 2 without); the 6 record artifacts; the 4 access levels; the 8 objects',
    'the concept map walked edge by edge: class → constructor → object (references) → equality (== vs equals) → hashCode (the collections’ key) → the record (equality generated) → the package (the access boundary)',
    'the exam craft: the predict-the-output (the ladder with a static counter; the set cardinality with/without hashCode), the find-the-bug (equals without hashCode; the mutable key; the broken symmetry), the contract trivia — the OCA/OCP registers named',
    'the week plan: one seat per day (3 days), the map redrawn, the doorstep on day 5',
    'the doorstep: chapter 4 Inheritance, Interfaces, Generics — the constructor chain through super, abstract classes vs interfaces, default methods, and generics’ type-erasure honesty',
  ],
  objectives: [
    'you can recite the unit census seat by seat, with every pinned number in place',
    'you can walk the concept map and name the law on each edge',
    'you can solve the three exam question shapes cold (predict, find-the-bug, contract trivia)',
    'you can state the inseparability verdict and its HashSet proof',
    'you can say what chapter 4 adds to the ladder and the roster',
  ],
  prerequisites: [
    'jav-constructor-census',
    'jav-equals-hashcode-inseparable',
    'jav-records-package-census',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks3Ra, ...blocks3Rb, ...blocks3Rc],
}

// ---------------------------------------------------------------------------
// Chapter 3 export
// ---------------------------------------------------------------------------

export const chapter3: Chapter = {
  number: 3,
  slug: 'objects-and-classes',
  title: 'Objects and Classes',
  summary: 'The objects chapter turns the club roster into classes. You meet the constructor census: three constructors, this(...) chaining, the initialization ladder, the static counter, the static factories named from Effective Java, encapsulation, and the null reference. Then equals and hashCode prove inseparable on the HashSet census: the five equals laws, the hashCode law, the one-entry/two-entry proof, and the contains() lie. Records close it as the honest data carrier, with the package census: the six generated artifacts, the compact constructor, the four access levels, and the JAR and javadoc walks.',
  status: 'complete',
  lessons: [
  lesson31,
  lesson32,
  lesson33,
  lesson3R
  ],
  plannedLessons: [],
}
