import type { Block } from '../../../src/data/library/types'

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
    text: 'Unit 3 is complete: three content lessons plus this review make four, and together they walk one arc — the roster became objects. Lesson 3.1 gave the club’s members a TYPE: the class Member with its 6 fields, born through a census of 3 constructors, initialized along one ladder, and counted by a static counter that reaches 5. Lesson 3.2 gave those objects a CONTRACT: what “the same trail” means — the 5 equals laws, the hashCode law, and the HashSet proof that the two are inseparable. Lesson 3.3 gave the data carrier its honest FORM: the record that generates its six artifacts from one line, and the package census that draws the boundary around everything the club ships. This review recites that census, walks the concept map edge by edge, drills the exam craft, and ends at the doorstep of chapter 4.'
  },
  {
    kind: 'para',
    text: 'The review runs in four moves, and the order is the pedagogy. First the census: every lesson recited with its pinned witnesses — the specific numbers the unit verified — so that anything unfamiliar is flagged for a re-read. Second the concept map: the lessons drawn as stations on one trail and then walked edge by edge, because the connections are the curriculum; the class feeds the constructor, the constructor feeds the object, the object raises the equality question, equality demands the hash, the hash is generated by the record, and the package draws the boundary around all of it. Third the exam craft: the three question shapes this unit is tested by, each drilled with a worked chain. Fourth the plan and the doorstep: a five-day schedule for making the unit permanent, and the census of chapter 4 waiting on the other side. Read with a pencil — every number below is one you have already met.'
  },
  {
    kind: 'para',
    text: 'Lesson 3.1 taught the roster’s becoming-objects. The class Member names a type with 6 fields — name, age, city, tier, fee and km — and the 5 roster members became 5 objects of that one blueprint, each a heap object whose variable holds a reference, the two-worlds echo of chapter 2 ringing again. The constructor census counts THREE doors: the full 6-arg constructor new Member("Asha", 34, "Pune", ’G’, 2400, 412), the 3-arg convenience new Member("Farid", 26, "Pune") that lands fee at 0 and km at 0 as honest defaults, and the no-arg door of all defaults. The convenience door duplicates nothing — it CALLS the full door through this(...), so one initialization path serves every birth. And every birth walks the ladder: static field initializers and static blocks ONCE per class, then instance field initializers on every object, then the constructor body. The static counter is the witness: a class-level field, shared and not per-object, it reads 5 after the five roster births.'
  },
  {
    kind: 'para',
    text: 'The lesson’s first honest trap closes that census: the compiler’s free no-arg constructor exists ONLY while you declare no constructor of your own — declare one, and the gift is withdrawn, so a program that once wrote new Member() no longer compiles. Beyond the doors, the static factory was priced (Effective Java item 1): Trail.of("Kalsubai", 1646) names what it builds, and of, from and valueOf are the conventional names. Encapsulation drew the access boundary — private fields, public accessors, constructors — so a corrupted fee is refused at the gate rather than discovered in a ledger. The null reference was priced honestly: a Member variable not yet constructed holds null, and calling a method on it throws NullPointerException. The toString discipline replaced the identity hash of Member@1b6d3586 with the honest "Asha (G, Pune, 412 km)". And the chapter 2 fee census rode through the object world unchanged: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400.'
  },
  {
    kind: 'para',
    text: 'Lesson 3.2 gave equality its contract, and it began with a disappointment: two Trail objects built as new Trail("Kalsubai", 1646, 500) twice carry identical content and are still TWO objects, so t1 == t2 is false — == compares references, and Object’s default equals is no better, because it IS identity. The equals contract counts 5 laws: reflexive, symmetric, transitive, consistent, and x.equals(null) is false. The hashCode law binds the pair into one promise: EQUAL objects MUST have EQUAL hash codes. The proof is the unit’s sharpest number, run both ways on a HashSet of two “Kalsubai 1,646” Trails — WITH hashCode overridden the set holds exactly 1 entry; WITHOUT it, the two “equal” Trails land in different buckets and the set holds BOTH, 2 entries. The bucket walk explains the split: the set consults hashCode to pick the bucket, then equals to confirm — two questions, and both must agree.'
  },
  {
    kind: 'para',
    text: 'The craft closed that lesson in four moves. Hash the SAME fields equals uses — Objects.hash(name, altitude) for a Trail, whose equality lives on name and altitude. Price the instanceof-versus-getClass debate, Effective Java item 10: instanceof keeps the subclass inside the family but risks the contract under inheritance, while getClass holds the line but locks subclasses out of equality. Respect the mutable-key hazard — mutate a Trail after inserting it into a set and its bucket no longer matches, so it sits in the set, present and unreachable. And take item 11’s verdict as the unit’s loudest sentence: ALWAYS override hashCode when you override equals.'
  },
  {
    kind: 'para',
    text: 'Lesson 3.3 gave the data carrier its honest form. Most of the club’s classes are pure data — fields, equality, a print, and nothing else — and the record writes the whole carrier in one line: record Trail(String name, int altitude, int fee) {}. The compiler generates SIX artifacts from that line: the constructor, the accessors name(), altitude() and fee() — component-style, not getName() getters — equals, hashCode and toString, with the record’s deconstruction pattern waiting behind them as the sixth citizen. The generated toString prints the honest "Trail[name=Kalsubai, altitude=1646, fee=500]". And the 3.2 verdict cashed at once: two Trail("Kalsubai", 1646, 500) records are equals-true with matching hashCodes — generated correct, the whole bug class dead. The compact constructor adds the gate: validation with no parameter list — if the altitude is not positive, throw — runs before the fields set, and the components are implicitly final, which makes the carrier immutable and the mutable-key hazard structurally impossible.'
  },
  {
    kind: 'para',
    text: 'The package census then drew the boundary around the carrier. The declaration package stc.roster; claims the namespace, and the directory stc/roster must match it — the package is the path. The import census priced the two forms: the single-type import that names one class, and the on-demand import whose wildcard can trap you when two packages carry the same name. The access census counted the 4 levels — private for the class, package-private for the package, protected for the package plus subclasses, public for everyone. The toolchain rides chapter 1’s platform census: jar cvf roster.jar stc/roster/*.class boxes the class files into one archive, java -cp roster.jar stc.roster.RosterMain runs the club from that archive, and javadoc generates the documentation from source. The chapter closed on its own census: 8 club objects — 5 Member objects plus 3 Trail records, the trails Kalsubai, Harishchandragad and Rajgad — walking every lesson of the unit.'
  },
  {
    kind: 'para',
    text: 'A unit this dense needs its borders named, or it will seem to own things it merely borrows. The concepts — what a class IS, what an object IS, encapsulation as an idea — belong to the Object-Oriented Programming shelf’s own lessons; this chapter owns the JAVA of them, and it said so at every door. The DBMS book’s key-and-identity craft parallels this unit’s equals and hashCode exactly: a key must mean one thing wherever it is compared, and so must an equals. Chapter 2’s two worlds echo at every reference field — a Member variable holds an address, never a member. And chapter 1’s platform census — the compiler, the virtual machine, the classpath — was cashed a second time in the JAR and javadoc walks. The exam registers ride the same rails: the OCA and OCP predict-the-output and contract questions, and the AP CS A Class-and-Object units, all examine exactly this census.'
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'The roster paid four prices to become software: a birth (the constructor census), an identity (the equals and hashCode contract), a carrier (the record’s generated honesty), and a boundary (the package). Ask what a class promises before you ask what it contains — the promise is the curriculum, and chapter 4 is about who inherits it.'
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
      { code: 'record Trail(String name, int altitude, int fee) {}', note: 'The 3.3 carrier: one line, and the compiler writes the constructor, the accessors, equals, hashCode and toString — six artifacts.' },
      { code: 'Member asha = new Member("Asha", 34, "Pune", \'G\', 2400, 412);', note: 'The full 6-arg door of 3.1 — every field named at birth, the ladder walked, the counter bumped.' },
      { code: 'Member farid = new Member("Farid", 26, "Pune");', note: 'The convenience door: this(...) hands Farid to the 6-arg door with fee 0 and km 0 — one path, no duplication.' },
      { code: 'System.out.println(asha);', note: 'The honest toString of 3.1 — not Member@1b6d3586.' },
      { code: 'Set<Trail> walks = new HashSet<>();', note: 'A hash-based set of Trail, reached through the single-type import — the 3.3 import census.' },
      { code: 'walks.add(new Trail("Kalsubai", 1646, 500));', note: 'The first trail is hashed into its bucket and added.' },
      { code: 'walks.add(new Trail("Kalsubai", 1646, 500));', note: 'The second trail: identical content — and the record’s generated hashCode lands it in the same bucket, where generated equals confirms the match.' },
      { code: 'System.out.println(walks.size());', note: 'The proof, printed: 1 — the two “equal” trails collapsed. A hand-built class overriding equals alone would print 2 here.' },
      { code: 'System.out.println(new Trail("Kalsubai", 1646, 500));', note: 'The generated toString, printed honestly.' }
    ],
    note: 'Three printed lines — Asha (G, Pune, 412 km), then 1, then Trail[name=Kalsubai, altitude=1646, fee=500] — carry all three seats: the doors and the honest print from 3.1, with the record’s generated equality from 3.3 doing the work that 3.2 proved necessary. On this two-birth walk Member.count reads 2; the full roster pins it at 5.'
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The review’s three temptations',
    text: 'Reciting a census is not knowing it. The three temptations are: nodding at “always override hashCode” without seeing the buckets — the set consults the hash FIRST, so the equal-but-differently-hashed pair never even meets the equals test; calling the record “just a short class” — its components are implicitly final and its equality is generated, which kills a whole bug class rather than abbreviating it; and treating the default constructor as a right — it is a gift the compiler withdraws the moment you declare any constructor of your own. Every one of these collapses an active law into a slogan, and the exam tests the law, not the slogan.'
  },
  {
    kind: 'terms',
    items: [
      { term: 'unit census', def: 'The recital of a unit’s lessons as one counted list — here 3 content seats plus this review, on the arc constructors → equality → records and packages.' },
      { term: 'constructor census', def: 'The three doors into one type: the full 6-arg constructor, the 3-arg convenience door defaulting fee and km to 0, and the no-arg door.' },
      { term: 'initialization ladder', def: 'The order every birth walks — static field initializers and static blocks once per class, instance field initializers on every object, then the constructor body.' },
      { term: 'the equals contract', def: 'The five laws every equals override must keep: reflexive, symmetric, transitive, consistent, and false for null.' },
      { term: 'the hashCode law', def: 'Equal objects must have equal hash codes — the one-way law that unlocks HashSet and HashMap.' },
      { term: 'record', def: 'The one-line data carrier whose constructor, accessors, equals, hashCode and toString the compiler generates — an immutable carrier whose components are implicitly final.' }
    ]
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the roster’s becoming-objects journey, station by station',
    steps: [
      'Take the journey as a trek with three stations and one trail — the club’s own way of walking — and retell it without looking back at the lessons.',
      'So, station one is the birth (3.1): the roster became 5 objects of the class Member with its 6 fields, born through 3 constructor doors chained by this(...) into one path, walking the ladder static → instance fields → body, counted by the static counter reaching 5 — and the fee census 10,400 held through the object world.',
      'Now, station two is the identity (3.2): two “Kalsubai 1,646” Trails with identical content are still two objects, == is false, and the 5 equals laws plus the hashCode law were proved inseparable on the HashSet — 1 entry with hashCode overridden, 2 without.',
      'Now, station three is the carrier and the boundary (3.3): the record Trail wrote the whole carrier in one line and generated 6 artifacts with equality correct for free, and the package census — stc.roster, the two import forms, the 4 access levels, the JAR and the javadoc — drew the boundary around the 8 club objects: 5 Member plus 3 Trail records.',
      'Hence the retell: the roster earned a type, the type earned a contract, the contract got generated for free, and the boundary shipped the whole club as one archive — one arc, three stations, the trail continuing into chapter 4.'
    ],
    answer: 'One arc: birth → identity → the honest carrier and its boundary — 6 fields, 3 doors, 5 laws, 1 hash law, 6 artifacts, 4 access levels, 8 objects.'
  },
  {
    kind: 'figure',
    caption: 'The Unit 3 concept map: the three content seats as stations on one trail — constructors, equality, records and packages — each with its one-line law and its pinned witnesses; the 3.2 bug panel inset under the equality station: equals without hashCode leaves the set holding both, 2 entries; the trail continues to chapter 4.',
    svg: jav3RMapSvg()
  }
]
