import type { Block } from '../../../src/data/library/types'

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
    text: 'The doorstep deserves its census recited once, the way the unit recited its own. Chapter 4 is “Inheritance, Interfaces, Generics”, and its first item is the constructor chain traced through super: a child class does not escape the ladder, it EXTENDS it — the child’s constructor must first hand its arguments up through super(...), so the parent’s rungs run before the child’s own, and the 3-rung ladder of this unit becomes a 5-rung walk on the first inheritance. The second item is abstract classes versus interfaces: when several types share one promise, Java offers the abstract class — a partial blueprint that cannot be born directly — and the interface — a pure contract of methods a class promises to keep, with default methods carrying a body so the contract can evolve without breaking its keepers. Both grow straight out of this unit’s access census: protected exists precisely for the inheritance ahead, and the package boundary of 3.3 is about to be crossed by type rather than by import.'
  },
  {
    kind: 'para',
    text: 'The third item is inheritance craft on the methods this unit hand-wrote. equals and toString under a subclass are where the symmetry law of 3.2 meets the instanceof-versus-getClass debate — the exact seam where a careless child class breaks its parent’s contract — and the record’s final components, a limit in this unit, become a feature in that one: a carrier that cannot be subclassed into inconsistency. The fourth item is generics with its type-erasure honesty: the List of Trail arriving as a typed collection whose type is checked at compile time and erased at run time — the compiler verifies, then the runtime forgets. Four items — the super chain, abstract classes versus interfaces, default methods, type erasure — the doorstep census, and every one of them grows from a root this unit planted.'
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The object world is closed',
    text: 'Unit 3 closed the loop the book opened in chapter 2’s two worlds: every non-primitive value the club owns is now an object with a type, a contract and a home. Chapter 4 does not add a new world — it asks how types relate: a child extends a parent, a class keeps an interface’s promises, and a generic type says once and for all what a collection carries. The primitives never moved: the 8 citizens of the value world are exactly where chapter 2 left them.'
  },
  {
    kind: 'algorithm',
    title: 'The doorstep, in six lines — a taste of chapter 4',
    lines: [
      { code: 'class TrailGuide extends Member {', note: 'extends opens inheritance: a TrailGuide IS-A Member, and everything that follows grows from that clause.' },
      { code: '  TrailGuide(String name, int age, String city) {', note: 'The child’s constructor door — the same census as 3.1, with one new duty.' },
      { code: "    super(name, age, city, 'G', 2400, 0);", note: 'super(...) hands the arguments up the parent’s 6-arg door — the parent rungs run first.' },
      { code: '  }', note: 'The child body may then add its own fields — but only after the parent’s are set.' },
      { code: '}', note: 'The class closes; constructing a TrailGuide walks the parent’s ladder before the child’s own rung.' },
      { code: '// ch.4 traces this chain rung by rung', note: 'The other doorstep items — abstract classes versus interfaces, default methods, type erasure — wait behind it.' }
    ],
    note: 'Chapter 4 traces exactly this chain: the static rung runs once for Member, the parent’s instance fields initialise, the parent’s body runs through super(...), and only then does the child’s own rung begin — the ladder of 3.1 gaining its parent rungs, drawn below in the exercises.'
  },
  {
    kind: 'terms',
    items: [
      { term: 'concept map', def: 'The unit drawn as stations and edges — three stations on one trail with their laws and witnesses, redrawn from memory on day 4.' },
      { term: 'predict-the-output', def: 'The exam shape that prints a program and demands its exact output — this unit’s signatures are the ladder with a static counter and the set cardinality.' },
      { term: 'find-the-bug', def: 'The exam shape that plants one broken law — equals without hashCode, the mutated set key, the broken symmetry — and asks for the name and the repair.' },
      { term: 'contract trivia', def: 'The exam shape that hands you an equals override and asks which of the five laws it breaks.' },
      { term: 'doorstep', def: 'The first threshold of the next chapter — chapter 4’s census of four: the super chain, abstract classes versus interfaces, default methods, and type erasure.' }
    ]
  },
  {
    kind: 'para',
    text: 'The unit is now one census, one map, one craft and one plan. The quiz below checks the spine; the exercises walk every seat one more time; and the doorstep stands open. Take the quiz cold, grade yourself honestly, and let the misses tell you which station of the map to revisit before the trail continues.'
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club constructs its five roster members — Asha, Bala, Chetan, Divya and Esha — through the full 6-arg constructor of the Member class, whose body increments a static counter. What is the honest report of the ladder and the counter?',
        options: [
          'The static counter is copied into each object at birth, so each of the five Member objects carries its own count reading 1.',
          'The ladder runs instance field initializers, then the static rung, then the constructor body — and after five births the counter reads 5.',
          'The static rung runs once per class; each object then walks instance field initializers and the constructor body; after the five births Member.count reads 5.',
          'The static rung runs once per object, so the static initializers execute five times — and the counter still reads 5.',
          'The constructor body runs before the instance field initializers, and after five births the counter reads 0.'
        ],
        answer: 2,
        explain: 'The pinned walk: static field initializers and static blocks run ONCE per class, every object then walks instance field initializers and the constructor body, and constructing the 5 roster members leaves Member.count == 5 — a class-level field, shared, not per-object — so option 2 is the honest report. Option 0 invents per-object copies: a static field has exactly one home, on the class itself, which is the whole point of the counter census. Option 1 scrambles the ladder’s order — the static rung is first and runs once, before any object exists. Option 3 repeats the same error louder: the static rung runs once per CLASS, not once per birth. Option 4 inverts the ladder — instance field initializers run before the constructor body — and lands the counter on 0 even though five births have each incremented it.'
      },
      {
        q: 'A HashSet receives two Trail objects, each built as new Trail("Kalsubai", 1646, 500) — identical content, two separate objects. The Trail class overrides equals and hashCode, both on name and altitude. What does the set hold, and why?',
        options: [
          'Exactly 1 entry — both objects hash into the same bucket, and equals confirms the match.',
          'Exactly 2 entries — two new expressions always mean two objects, so a set must keep both.',
          'Exactly 0 entries — a set refuses elements that compare equal, discarding both duplicates.',
          'Exactly 2 entries — because equals is overridden, the set distrusts it and keeps both to stay honest.',
          'Exactly 1 entry — but only because the two objects happen to share one address on the heap.'
        ],
        answer: 0,
        explain: 'This is the pinned proof WITH hashCode overridden: the hash lands both trails in the same bucket, equals confirms them equal, and the set holds exactly 1 entry — option 0. Option 1 describes the WITHOUT-hashCode bug, where identity hashes separate the pair into different buckets and the set holds both; that is the trap, not the honest outcome. Option 2 invents a refusal that never happens: a set refuses the SECOND of two equal elements and keeps the first. Option 3 reverses the trust — overriding equals is precisely what lets the set recognise the duplicate and refuse it. Option 4 claims a shared address, but two new expressions always build two distinct objects; the collapse comes from the hash and the equals AGREEING, never from shared identity.'
      },
      {
        q: 'The club writes record Trail(String name, int altitude, int fee) {} — one line. What does the compiler generate from that single line?',
        options: [
          'Only the constructor — the accessors, equals, hashCode and toString must still be hand-written.',
          'Six artifacts — the constructor, the accessors name(), altitude() and fee(), equals, hashCode and toString, with the deconstruction pattern waiting behind them as the sixth citizen.',
          'The accessors as getName(), getAltitude() and getFee() getters, plus equals — hashCode stays hand-written.',
          'Six artifacts, but toString is excluded: a record prints its reference identity like any class.',
          'The compact constructor and the accessors only — equals and hashCode arrive only with the package declaration.'
        ],
        answer: 1,
        explain: 'The record census pins it: one line generates the constructor, the accessors name(), altitude() and fee() — component-style, NOT getters — equals, hashCode and toString, six artifacts in all, with the record’s deconstruction pattern waiting behind them as the sixth citizen — option 1. Option 0 describes the hand-built class’s burden, the very boilerplate the record exists to delete. Option 2 fails twice: the accessors are component-style rather than getX() getters, and hashCode IS generated, correct on the same fields equals uses. Option 3 contradicts the pinned toString, which prints "Trail[name=Kalsubai, altitude=1646, fee=500]" honestly. Option 4 invents a dependency on the package and forgets the generated equality — the compact constructor is written BY you for validation, never generated FOR you.'
      },
      {
        q: 'The club’s classes live in package stc.roster. A field is declared with NO modifier at all. Which readers can see it?',
        options: [
          'Only the class that declares it — the strictest level, as if it were private.',
          'The declaring class, every subclass anywhere, and the whole package.',
          'Every class everywhere — no modifier means no boundary.',
          'Only subclasses, wherever they live — inheritance replaces the package boundary.',
          'Every class inside stc.roster, and nobody outside it — the package boundary.'
        ],
        answer: 4,
        explain: 'No modifier means package-private, the second of the 4 access levels: the field is visible to every class in the same package — here stc.roster — and to nobody outside, which is option 4, the boundary drawn by omission. Option 0 describes private, a level that must be spelled out with its keyword. Option 1 describes protected, which adds the subclasses AND keeps the package — a real level, but again a keyword, never a default. Option 2 describes public, the everyone level — also a keyword, never an absence. Option 3 invents a level that does not exist: inheritance never replaces the package boundary, and protected is the only level that names subclasses while keeping the package too.'
      },
      {
        q: 'This review hands the trail over at a doorstep. Which census names chapter 4’s four items — what the ladder of 3.1 is about to gain?',
        options: [
          'The 6 record artifacts, the compact constructor, the 4 access levels and the JAR walk.',
          'The constructor chain traced through super, abstract classes versus interfaces, default methods, and generics with type erasure.',
          'The 5 equals laws, the hashCode law, the bucket walk and the mutable-key hazard.',
          'The static factory, the builder, the singleton and the lazy holder idiom.',
          'The 8 primitive types, the wrap, the casts and the two worlds.'
        ],
        answer: 1,
        explain: 'The doorstep census is four items, pinned at the unit’s close: the constructor chain traced through super — the ladder of 3.1 gaining its parent rungs — abstract classes versus interfaces, default methods, and generics with type erasure; that is option 1. Option 0 recites the 3.3 census, records and packages, which stays behind as this unit’s own property. Option 2 recites the 3.2 census, the equality contract, already closed by the record’s generated equality. Option 3 reaches into the creation idioms — the builder is deferred to a later chapter and the rest is not on this doorstep. Option 4 recites chapter 2’s two-worlds census, which the object world absorbed without moving: the 8 primitives are exactly where chapter 2 left them.'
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
            q: 'The club enrols Farid through the convenience door: new Member("Farid", 26, "Pune"). Name the door he walked through, state the pinned defaults his fee and km fields carry, and tell which constructor actually performs his initialization.',
            solution: [
              'Take the call as the census reads it: three arguments — name, age and city — so this is the 3-arg convenience constructor, the second of the 3 doors.',
              'So, the convenience door duplicates nothing: it CALLS the full 6-arg constructor through this(...), handing along the three arguments plus the defaults — one initialization path, never two.',
              'Now, the defaults are pinned: fee lands at 0 and km lands at 0 — the honest zeros, chosen defaults rather than accidents.',
              'Check the object: Farid’s Member is one object of the 6-field class, with name Farid, age 26, city Pune — and the two pinned defaults, fee 0 and km 0.',
              'Hence the 6-arg constructor is the one that actually initialises Farid; the 3-arg door merely routes him into it through this(...).'
            ],
            answer: 'The 3-arg convenience door → this(...) → the 6-arg constructor, with fee 0 and km 0.'
          },
          {
            q: 'The club prints a member with System.out.println(asha). State the honest line the toString override prints for Asha, name what Object’s default toString would print instead, and what that default form actually names.',
            solution: [
              'Take the discipline first: println calls toString on the object it prints, so the printed line is whichever toString answers the call.',
              'So, the honest override answers "Asha (G, Pune, 412 km)" — the member named in her own terms: tier, city and km.',
              'Now, without the override, Object’s default toString prints Member@1b6d3586 — the class name, an @, and the identity hash in hexadecimal.',
              'Check what that default names: not the member — an address-flavoured fingerprint of the OBJECT, honest about identity and useless for reading the roster.',
              'Hence the discipline: override toString whenever a human will read the print — the roster earned its honest form, and Member@1b6d3586 was never it.'
            ],
            answer: '"Asha (G, Pune, 412 km)" — against the default Member@1b6d3586, the class name plus the identity hash in hex.'
          },
          {
            q: 'The club builds t1 = new Trail("Kalsubai", 1646, 500) and t2 = new Trail("Kalsubai", 1646, 500) — this time as the record record Trail(String name, int altitude, int fee). State t1 == t2, t1.equals(t2), the hashCodes’ relationship, and the line println(t1) prints.',
            solution: [
              'Take the reference question first: t1 == t2 asks whether two variables hold one address — and two new expressions built two objects, so == is false.',
              'So, the content question: the record GENERATED equals on the components, so t1.equals(t2) is true — same name Kalsubai, same altitude 1646, same fee 500.',
              'Now, the hash: the record generated hashCode on the same components, so the two records’ hashCodes MATCH — the law that equal objects carry equal hash codes, kept for free.',
              'Check the print: the generated toString answers "Trail[name=Kalsubai, altitude=1646, fee=500]" — the honest form.',
              'Hence the census: == false, equals true, matching hashCodes, the honest toString — the 3.2 bug class cannot happen here, because nobody hand-wrote the equality.'
            ],
            answer: '== false · equals true · matching hashCodes · prints "Trail[name=Kalsubai, altitude=1646, fee=500]".'
          },
          {
            q: 'Name the 4 access levels of the package census, the keyword — or the absence of one — that declares each, and exactly who can see a member at each level, using the club’s package stc.roster for the boundary.',
            solution: [
              'Take the census as a ladder of widening rooms: private, package-private, protected, public — 4 levels in all.',
              'So, private — the keyword private — admits only the declaring class itself: the fee field’s corruption is refused at this gate.',
              'Now, package-private — NO modifier at all — admits every class in stc.roster and nobody outside: the boundary drawn by omission.',
              'Now, protected — the keyword protected — admits the package AND subclasses, wherever those subclasses live; it exists for the inheritance chapter ahead.',
              'Check public — the keyword public — which admits everyone, everywhere: the level of the accessors and the main door.',
              'Hence the census: private to the class; no modifier to the package stc.roster; protected to the package plus subclasses; public to everyone — four levels, one boundary law.'
            ],
            answer: 'private: the class · package-private (no modifier): stc.roster · protected: the package plus subclasses · public: everyone.'
          }
        ]
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the ladder for one roster birth, then for all five. A Member class declares a static counter at 0 on the static rung, instance field initializers for its fields, and a constructor body that increments the counter. What runs once, what runs per object, and what does Member.count read after the five roster members are constructed?',
            solution: [
              'Take the ladder as pinned: static field initializers and static blocks ONCE per class, instance field initializers on EVERY object, then the constructor body.',
              'So, the once-run piece: the static counter is created and set to 0 when the class loads — before any member exists — and it never runs again, however many births follow.',
              'Now, the per-object rungs: each of the 5 births — Asha, Bala, Chetan, Divya, Esha — walks the instance field initializers, then the body, and the body increments the shared counter once per birth.',
              'Check the sharing: the counter lives on the class, not in any object, so all five increments land on ONE field — which is why it ends at 5 rather than as five copies of 1.',
              'Hence after the five roster births Member.count == 5 — the static rung once, the instance rungs five times, one class-level counter holding the census.'
            ],
            answer: 'Static rung once (the counter born at 0); instance rungs on each of the 5 births; Member.count == 5.'
          },
          {
            q: 'A HashSet receives t1 and t2, both new Trail("Kalsubai", 1646, 500), where Trail is a hand-built class overriding equals on name and altitude. Predict the set’s size and the verdict of contains(new Trail("Kalsubai", 1646, 500)) — first WITH hashCode overridden on the same fields, then WITHOUT hashCode overridden at all. Explain both roads through the bucket walk.',
            solution: [
              'Take the bucket walk as the set’s only algorithm: hashCode picks the bucket, then equals confirms — two questions, and both must agree.',
              'So, the WITH road: all three trails hash on name and altitude to the same code, so they land in ONE bucket; the second add’s equals confirms the match and is refused, and the probe’s equals confirms too.',
              'Now, the WITHOUT road: the identity hashCode separates all three into different buckets — the set never even consults equals, files the second trail beside the first, and holds BOTH.',
              'Check the contains lie on that road: the probe hashes to its own bucket, finds it empty, and answers false — though an “equal” trail sits in the set, present but unreachable.',
              'Hence WITH hashCode: size 1 and contains true; WITHOUT: size 2 and contains false — the inseparability proof printed four ways.'
            ],
            answer: 'WITH hashCode: size 1, contains true · WITHOUT: size 2, contains false — the hash is consulted first, always.'
          },
          {
            q: 'A trainee overrides equals on Member as: return other != null && other.km <= this.km. Audit it against the 5 equals laws using Asha (km 412) and Bala (km 265), and name every law that breaks and every law that survives.',
            solution: [
              'Take the checklist the way the auditor walks it: reflexive, symmetric, transitive, consistent, and the null law.',
              'So, reflexive: asha.equals(asha) asks whether 412 <= 412 — true, so the reflexive law survives.',
              'Now, symmetric: asha.equals(bala) asks whether Bala’s 265 <= Asha’s 412 — true; but bala.equals(asha) asks whether 412 <= 265 — false. The verdict flips with the asking side, so SYMMETRY breaks.',
              'Check the rest: transitivity survives (if 265 is at most 412 and Divya’s 154 is at most 265, then 154 is at most 412 — the <= chain composes), the verdict is consistent between calls, and the null guard returns false exactly as the fifth law demands.',
              'Hence exactly one law breaks — symmetry — proven by the pinned pair 412 against 265; the repair is ==, comparing the same field on both sides, never <= or >=.'
            ],
            answer: 'Symmetry breaks — asha.equals(bala) true while bala.equals(asha) false; the reflexive, transitive, consistent and null laws survive.'
          },
          {
            q: 'Walk the packaging census. The club declares package stc.roster in its sources: state what the directory must look like, give the jar command that packages the class files, the command that runs RosterMain from the archive, and the tool that generates the documentation from source.',
            solution: [
              'Take the namespace law first: package stc.roster; declares the namespace, and the directory stc/roster must match it — the package IS the path.',
              'So, the packaging walk: jar cvf roster.jar stc/roster/*.class boxes the compiled class files into the archive roster.jar.',
              'Now, the run walk: java -cp roster.jar stc.roster.RosterMain names the archive on the classpath and the fully-qualified main class — the package’s dots become the path again.',
              'Check the documentation walk: javadoc reads the doc comments written in the source and generates the documentation from them — the /** ... */ form.',
              'Hence the census in one breath: the directory matches the package, the JAR ships it, the classpath runs it, the javadoc documents it — chapter 1’s platform census cashed a second time.'
            ],
            answer: 'Directory stc/roster · jar cvf roster.jar stc/roster/*.class · java -cp roster.jar stc.roster.RosterMain · javadoc from the doc comments.'
          }
        ]
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Predict-the-output, the full walk: a Member class declares a static block that prints boot, a static int counter at 0, and a 6-arg constructor that prints the member’s name and fee and increments the counter; the main method constructs the five roster members in roster order — Asha, Bala, Chetan, Divya, Esha — and then prints Member.count. Write every printed line in order.',
            solution: [
              'Take the static rung first: the class loads before any birth, so the static block prints boot — once, and never again.',
              'So, the five births walk their instance rungs and bodies in roster order, each body printing its line: Asha 2400, Bala 1800, Chetan 2000, Divya 1800, Esha 2400.',
              'Now, check the fee census riding through: the five printed fees sum 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 — the chapter 2 pin held through the object world.',
              'Check the final line: the counter is class-level and shared, so five increments land on one field — Member.count prints 5.',
              'Hence seven lines in order: boot, then the five birth lines, then 5 — the ladder and the counter audited in one program.'
            ],
            answer: 'boot · Asha 2400 · Bala 1800 · Chetan 2000 · Divya 1800 · Esha 2400 · 5 — seven lines, every number pinned.'
          },
          {
            q: 'The find-the-bug double audit: a club set holds “Kalsubai 1,646” Trail records correctly, but a programmer swaps the record for a hand-built class overriding equals alone — and later mutates a trail after inserting it. Name both bugs, the symptom each produces, and the repair each demands.',
            solution: [
              'Take the swap first: the hand-built class overrides equals but NOT hashCode, so the hashCode law is broken — equal objects no longer promise equal hash codes.',
              'So, the symptom is the pinned proof inverted: two “Kalsubai 1,646” Trails hash by identity into different buckets, and the set that held 1 entry as records now holds BOTH — 2 entries — with contains() lying into the bargain.',
              'Now, the mutation bug is the stranding hazard: the set filed the trail by the hash it HAD; after the mutation, the hash it now computes points at a different bucket, so the trail sits in the set yet no probe can reach it.',
              'Check the repairs: the first is Objects.hash(name, altitude) — hashCode on the same fields equals uses, Effective Java item 11’s standing order; the second is an immutable key, which is precisely what the record’s final components provide.',
              'Hence the double audit: hash the same fields equals uses, and never mutate a key inside a set — the two laws that keep a hash-based collection honest.'
            ],
            answer: 'Bug 1: equals without hashCode — 2 entries and the contains() lie; repair: Objects.hash(name, altitude). Bug 2: the mutated key — stranded, unreachable; repair: the immutable record carrier.'
          },
          {
            q: 'Audit the unit’s three exam shapes. Name each shape, the standing trap it plants from THIS unit, and the strategy that wins it — then run one line of each strategy on the roster’s own numbers.',
            solution: [
              'Take the shapes as the unit taught them: predict-the-output, find-the-bug, and contract trivia — the plate below carries all three.',
              'So, predict-the-output is won by walking every line, never guessing from the last one: the standing traps are the ladder with a static counter — boot once, a line per birth, the counter 5 — and the set cardinality — 1 with hashCode, 2 without.',
              'Now, find-the-bug is won by naming the law each line relies on and then checking it: this unit’s plants are equals without hashCode (2 entries, the contains() lie), the mutable set key (stranded in the wrong bucket), and the broken symmetry (a >= inside equals).',
              'Check contract trivia, won by reciting the 5 equals laws against the override one at a time: on the trainee’s km-submission equals, four laws survive and symmetry dies on the pinned pair 412 against 265.',
              'Hence the audit: three shapes, three strategies — walk every line; name the law; recite the checklist — every trap in the unit pinned to a number you already own.'
            ],
            answer: 'Predict: walk every line · find-the-bug: name the law · trivia: recite the five laws — witnessed by the counter 5, the cardinality 1-or-2, and the 412-against-265 symmetry break.',
            figures: [
              {
                caption: 'The exam-craft plate: the three question shapes — predict the output (walk the ladder rung by rung), find the bug (name the law each line relies on), and contract trivia (recite the five equals laws and match the broken one) — each with this unit’s standing traps.',
                svg: jav3RCraftSvg()
              }
            ]
          },
          {
            q: 'Stand on the doorstep and audit the handover. Name chapter 4’s census of four, match each item to the unit-3 root it grows from, and trace what happens to the 3.1 ladder the moment a child class extends Member.',
            solution: [
              'Take the census as pinned: the constructor chain traced through super, abstract classes versus interfaces, default methods, and generics with type erasure — four items.',
              'So, the super chain grows from the ladder: a child constructor’s first move is super(...), so the parent’s rungs run before the child’s own — the 3-rung ladder becomes a 5-rung walk, drawn below.',
              'Now, abstract classes versus interfaces grow from the access census: when several types share one promise, protected and the interface’s contract both cross the boundary that 3.3 drew around the package.',
              'Check the remaining matches: default methods grow from the record’s honest carrier — a contract that can evolve without breaking its keepers — and generics’ type erasure grows from the typed collections the List of Trail arrives in: checked at compile time, erased at run time.',
              'Hence the handover: birth (3.1) → identity (3.2) → carrier and boundary (3.3) → relation (chapter 4) — the trail continues with the ladder’s parent rungs leading the way.'
            ],
            answer: 'Super chain, abstract versus interfaces, default methods, type erasure — grown from the ladder, the access census, the record’s carrier and the typed collection, in that order.',
            figures: [
              {
                caption: 'The doorstep drawn: the 3.1 ladder of three rungs — static once, instance fields, body — beside the chapter 4 preview, where a child extending Member gains parent rungs: parent static once, parent instance fields, the parent body reached through super(...), then the child’s own fields and body.',
                svg: jav3RDoorSvg()
              }
            ]
          }
        ]
      }
    ]
  }
]
