import type { Block } from '../../../src/data/library/types'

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
    text: 'The map’s first edge runs class → constructor → object. A class is a blueprint — the named type Member with its 6 fields — and until a constructor runs, the blueprint is only a description: no member exists. The constructor is the specially-named block that initialises one object, and the census of 3 doors means the club can birth a member fully, through the 6-arg door, or conveniently, through the 3-arg door that defaults fee and km to 0. Every door chains into one path through this(...), so no door duplicates the work. The new operator then builds the object on the heap and hands back its address — the two-worlds echo again, because the variable on the left holds a reference, never the object itself. And every birth walks the ladder — static rung once per class, instance field initializers, then the body — which is why the static counter, living on the class rather than in any object, counts every birth and reads 5 after the roster’s five.'
  },
  {
    kind: 'para',
    text: 'The second edge, object → equality, is where identity and content part ways. Two Trail objects with identical content are still two objects, so == — the reference comparison — is false between them; the club needed “the same trail” to mean equal content, and Object’s default equals could not say it, because the default IS identity. Overriding equals is therefore a contract, not a decoration: the override must keep the 5 laws — reflexive, symmetric, transitive, consistent, and false for null — or every collection that trusts equals starts to lie. The symmetry law is the one careless code breaks, a >= where a == belongs, making the verdict depend on which side asks. The DBMS shelf’s key-and-identity craft runs the same discipline in another costume: a key must mean one thing wherever it is compared, and so must an equals.'
  },
  {
    kind: 'para',
    text: 'The third edge, equality → hashCode, is the unit’s proof edge. A HashSet does not ask equals first — it consults hashCode to pick the bucket, and only then asks equals to confirm: two questions, both must agree. Overriding equals therefore drags hashCode with it, because equal objects MUST have equal hash codes; break that and the equal pair lands in different buckets, the set holds both, and the membership test lies. The proof is pinned both ways: 1 entry with hashCode overridden, 2 without — and the bug is silent until a contains() probe asks the wrong bucket. The craft is one sentence — hash the SAME fields equals uses, Objects.hash(name, altitude) for a Trail — and the hazard is one law — never mutate a key after inserting it, or the bucket it sits in no longer matches the hash it now computes.'
  },
  {
    kind: 'para',
    text: 'The fourth and fifth edges close the map: hashCode → record, and record → package. The record is what the whole equality chapter was walking toward — record Trail(String name, int altitude, int fee) {} makes the compiler generate the constructor, the accessors, equals, hashCode and toString, six artifacts correct by construction, so the 3.2 bug class cannot happen on a record at all. The implicitly final components make the carrier immutable, which also kills the mutable-key hazard at its root: nothing can strand a key that cannot change. Then the package draws the boundary: package stc.roster; declares the namespace, the directory stc/roster matches it, the two import forms reach into it, and the 4 access levels decide who sees what — private inside the class, package-private inside the package, protected for subclasses too, public for everyone. The JAR ships the directory as one archive, the javadoc documents it, and the boundary is drawn.'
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
    text: 'Every lesson of unit 3 reduces to one promise and its price: a class promises what its objects are. The constructor writes the promise, equals and hashCode let collections trust it, the record generates all of it honestly, and the package boundary decides who may even ask. Prove it on any witness — the counter 5 is the promise counted, the 1-entry set is the promise trusted, the record is the promise generated, the JAR is the promise shipped. When an exam question looks unfamiliar, ask what the class is promising before answering.'
  },
  {
    kind: 'heading',
    text: 'The Exam Craft — the Unit’s Question Shapes'
  },
  {
    kind: 'para',
    text: 'This unit’s exams ask in three shapes. The **predict-the-output** question prints a program and demands its exact output; the standing traps are the initialization ladder with a static counter and the set cardinality with and without hashCode. The **find-the-bug** question plants one broken law — equals without hashCode, the mutable set key, the broken symmetry — and asks you to name it and repair it. The **contract trivia** question hands you an equals override and asks which of the 5 laws it breaks. The OCA and OCP registers ask exactly these shapes — the constructor-order and set-cardinality predictions, the equals and hashCode contract questions, the record trivia — and the AP CS A curriculum rides its Class-and-Object units through the same doors. Three worked examples follow, one per shape, each cold.'
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — the ladder with a static counter',
    lines: [
      { code: 'class Member {', note: 'The roster’s own type — the 6 fields and the 3 doors live here (3.1).' },
      { code: '  static int count = 0;', note: 'Rung 1, first half: a static field initializer — runs once, at class load.' },
      { code: '  static { System.out.println("boot"); }', note: 'Rung 1, second half: a static block — also once per class, never per object.' },
      { code: '  // ... the 6 private fields, the 3 doors, this(...) chaining ...', note: 'The census elided — the convenience doors chain into the one below.' },
      { code: '  Member(String name, int age, String city, char tier, int fee, int km) {', note: 'The full 6-arg door — the door every other door chains into.' },
      { code: '    // ... the fields are set here ...', note: 'Rung 2 has already run by now — instance field initializers precede the body.' },
      { code: '    count++;', note: 'The body bumps the class-level counter — shared, not per-object.' },
      { code: '    System.out.println(name + " " + fee);', note: 'One line printed per birth.' },
      { code: '  }', note: 'The door closes; the object is born.' },
      { code: '}', note: 'The class closes.' },
      { code: 'Member a = new Member("Asha", 34, "Pune", \'G\', 2400, 412);', note: 'Birth one — and rung 1 has already run: boot printed once, at class load.' },
      { code: 'Member b = new Member("Bala", 28, "Nashik", \'T\', 1800, 265);', note: 'Birth two — no second boot, because the static rung is once per class.' },
      { code: 'System.out.println(Member.count);', note: 'The class-level counter after two births.' }
    ],
    note: 'The printed lines: boot, then Asha 2400, then Bala 1800, then 2 — the static rung once, a line per birth, and one counter shared by all of them. Run the full five-member roster and the last line becomes 5, the pinned census.'
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — the set cardinality, both ways',
    lines: [
      { code: 'Set<Trail> walks = new HashSet<>();', note: 'An empty hash-based set — the bucket walk applies from the first add.' },
      { code: 'walks.add(new Trail("Kalsubai", 1646, 500));', note: 'The first trail is hashed into its bucket and added — the set holds 1.' },
      { code: 'walks.add(new Trail("Kalsubai", 1646, 500));', note: 'The second trail: identical content, a different object — the verdict rides entirely on hashCode.' },
      { code: 'System.out.println(walks.size());', note: 'WITH equals and hashCode both overridden: 1 — the pinned proof. WITH equals alone: 2 — the pinned bug.' },
      { code: 'System.out.println(walks.contains(new Trail("Kalsubai", 1646, 500)));', note: 'The membership test asks the hash FIRST: true when both are overridden, false under the bug — the contains() lie.' }
    ],
    note: 'As written with the record Trail — whose equals and hashCode are generated — the snippet prints 1 and true. Swap in a hand-built class overriding equals ALONE and it prints 2 and false: the identity hashes separate the pair, the set never consults equals, and the probe lands in an empty bucket.'
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk a set-cardinality predict-the-output cold',
    steps: [
      'Take the question cold, the way an exam room demands: the snippet above, with Trail as a hand-built class overriding equals on name and altitude but NOT hashCode — predict the two printed lines before reading on.',
      'So, the first add hashes the first trail into its bucket and adds it — the set holds 1 entry, and nothing about equals has mattered yet.',
      'Now, the second add consults hashCode FIRST: the second object’s identity hash differs from the first’s, so the set looks in a DIFFERENT bucket, finds nothing there, and adds — the set now holds BOTH “equal” trails, and the first printed line is 2.',
      'Now, the contains probe hashes the third identical object with its own identity hash, lands in yet another bucket, and finds it empty — the second printed line is false, even though an “equal” trail is visibly present: the contains() lie, the bug made audible.',
      'Check the with-hashCode road before answering: override hashCode on the same fields — Objects.hash(name, altitude) — and both adds land in ONE bucket, equals confirms the match, and the two printed lines flip to 1 and true.',
      'Hence the cold walk: without hashCode the snippet prints 2 then false; with it, 1 then true — the inseparability verdict in four printed characters.'
    ],
    answer: 'Without hashCode: 2 and false — the set holds both and contains() lies. With hashCode: 1 and true — the proof pinned both ways.'
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why exams love the hash-first membership test',
    text: 'The sharpest set question in the OCA register is the contains() lie: a membership test on a set whose element class overrides equals but not hashCode returns false for an element that is visibly present. The reason is order — the hash picks the bucket BEFORE equals is consulted — so the fix is never in the contains() call but in the element class: override hashCode with the same fields equals uses. If a question ever shows a “missing” element, hunt the hashCode before the equals.'
  },
  {
    kind: 'list',
    items: [
      'The default-constructor trap: the compiler writes the free no-arg constructor ONLY while you declare none — one declared constructor and the gift is withdrawn.',
      'The ladder order: static rung once per class, then instance field initializers, then the constructor body — an exam may print from any rung to test the order.',
      'The hash-first test: the set consults hashCode to pick the bucket before equals confirms — so unequal hashes make equal objects invisible to each other.',
      'The record’s accessors: name(), altitude() and fee() — component-style, not getName() getters — the record trivia question in one line.',
      'The mutable key: mutating a set element after insertion strands it in the wrong bucket — present in the set, unreachable by contains().'
    ]
  },
  {
    kind: 'para',
    text: 'The find-the-bug shape is won by naming laws, not by staring at characters. This unit planted three bugs worth knowing cold, and all three appeared in the seat lessons: the class that overrides equals but leaves hashCode at identity — silent until a set holds both “equal” objects, or contains() lies; the trail MUTATED after its insertion into a set, so its bucket no longer matches the hash it now computes — stranded, present and unreachable; and the equals override built on a >= comparison, which makes the verdict depend on which side asks — the broken symmetry. Each is a broken law with a one-line repair, and the exam asks for both: the name of the law and the fix. Illustration 3 audits all three in one chain.'
  },
  {
    kind: 'example',
    title: 'Illustration 3. Find the bug — three one-line audits',
    steps: [
      'Take the three standing bugs one at a time: the override of equals without hashCode, the trail mutated after its insertion into a set, and the equals built on a >= comparison instead of a == comparison.',
      'So, the first audit names the law: equal objects must have equal hash codes — with only equals overridden, two “Kalsubai 1,646” Trails hash by identity into different buckets, the set holds BOTH (2 entries), and the repair is Objects.hash(name, altitude) on the same fields equals uses.',
      'Now, the second audit names the stranding: the set filed the trail by the hash it HAD — mutate the trail and the hash it now computes points at a different bucket, so contains() returns false while the element sits in the set — and the repair is an immutable key, which is exactly what a record is.',
      'Now, the third audit names the symmetry: with >= in the comparison, the object with the larger km answers true when asked about the smaller, and the smaller answers false when asked about the larger — and the repair is ==, comparing the same field on both sides in the same way.',
      'Check the pattern across all three: each bug is a broken LAW — the hash law, the key-stability law, the symmetry law — and find-the-bug questions are won by naming which law each line relies on, then checking it.',
      'Hence the repairs: hash the same fields equals uses; carry the key immutably, as a record does; compare fields with ==, never >= — three laws, three one-line repairs.'
    ],
    answer: 'Override hashCode on the same fields · keep set keys immutable · compare fields with == — the three repairs, one per law.'
  },
  {
    kind: 'para',
    text: 'The contract-trivia shape is the fastest points in the unit if the five laws are yours, and the slowest if they are not. The question hands you an override — four or five lines — and asks which law it breaks; the honest method is to recite the 5 laws against the code one at a time, the way an auditor walks a checklist. The laws again: reflexive (x.equals(x) must be true), symmetric (the verdict must not depend on which side asks), transitive (equals across a chain must hold), consistent (equal stays equal across calls), and the null law (x.equals(null) is false). Illustration 4 runs one such audit at exam speed, on the roster’s own numbers.'
  },
  {
    kind: 'example',
    title: 'Illustration 4. Contract trivia — which law breaks',
    steps: [
      'Take the planted override: a trainee writes equals on Member as other != null && other.km <= this.km — membership by submission, the trainee calls it — and the question asks which of the five laws the override breaks.',
      'So, walk the reflexive law first: asha.equals(asha) asks whether 412 <= 412 — true, so the reflexive law survives.',
      'Now, the symmetric law: asha.equals(bala) asks whether Bala’s 265 <= Asha’s 412 — true; but bala.equals(asha) asks whether 412 <= 265 — false. The verdict depends on which side asks, so SYMMETRY breaks.',
      'Check the rest of the checklist: transitivity survives (if 265 is at most 412 and 154 is at most 265, then 154 is at most 412 — the <= chain composes), the verdict is consistent between calls, and the null guard returns false exactly as the fifth law demands.',
      'Hence the answer: exactly one law breaks — symmetry — proven by the pinned pair 412 against 265; the repair is ==, comparing the same field on both sides.'
    ],
    answer: 'Symmetry breaks — asha.equals(bala) is true while bala.equals(asha) is false; the reflexive, transitive, consistent and null laws survive.'
  },
  {
    kind: 'heading',
    text: 'The Week Plan and the Doorstep'
  },
  {
    kind: 'para',
    text: 'The unit closes better than it opens if the closing is scheduled. The week plan gives each content seat one day, then gives the review two. Day 1 recites the constructor census — the 6 fields, the 3 doors, this(...) chaining, the ladder walked on one construction, the static counter reaching 5, and the fee census 10,400 held. Day 2 drills the contract — the 5 equals laws, the hashCode law, the bucket walk, and the proof both ways: 1 entry with hashCode overridden, 2 without. Day 3 walks the carrier and the boundary — the record’s 6 artifacts, the compact constructor refusing a bad altitude, the 4 access levels, and the JAR and javadoc walks. Day 4 is the honest test: redraw the concept map from memory, three stations with their witnesses, and check it against the figure — the witness that will not come back is the lesson to reopen. Day 5 stands on the doorstep and reads chapter 4’s census before crossing.'
  },
  {
    kind: 'figure',
    caption: 'The week plan: one content seat per day for three days — the constructor census, the equality contract, records and packages — then day 4 redraws the concept map from memory and day 5 stands on the doorstep; the banner marks chapter 4 “Inheritance, Interfaces, Generics” with its census of four.',
    svg: jav3RWeekSvg()
  },
  {
    kind: 'para',
    text: 'The redraw is not decoration; it is the review’s one real examination. A census recited from the page feels like knowledge and tests like a slogan; a map redrawn from memory shows exactly which station is weak. Retrieval practice — pulling knowledge out rather than pushing it in again — is what turns a unit from visited to owned, and the redraw is its cheapest honest form. When the map comes back whole — three stations, every witness in place, the bug panel drawn under the equality station — the unit is done, and the trail keeps going: the doorstep is chapter 4, and its census is four items deep.'
  }
]
