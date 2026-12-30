import type { Block, Lesson } from '../../src/data/library/types'
export const blocks4Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The Unit Census — Four Lessons, One Trail',
  },
  {
    kind: 'para',
    text: 'The Sahyadri Trek Club in Pune has climbed a long trail this month. Unit 4 had three teaching lessons. This review is the fourth. Together they tell one story: the club roster grew its type machinery. A type is the label that says what a thing is. The compiler is the helper that checks those labels before the program runs. The JVM is the machine that runs it after. Lesson 4.1 traced the CHAIN. The class Guide extends Member — one family line. The child constructor — the birth door of a class — hands its arguments up through super(...) FIRST. Then the re-priced override answers on dispatch. Lesson 4.2 wrote the CONTRACTS. Two interfaces — the club’s own Permitted and Refundable. They arrived with defaults, a diamond that must be resolved, a functional census and a sealed gate. Lesson 4.3 opened the TYPE PARAMETERS. The compiler checks. The JVM forgets. That honest forgetting is called **type erasure**, and it closes the unit. This review recites the census. It walks the concept map edge by edge. It drills the exam craft. Then it stops at the doorstep of chapter 5.',
  },
  {
    kind: 'para',
    text: 'The review runs in four moves, and the order is the pedagogy. First comes the census. Every lesson recites with its pinned witnesses — the specific numbers the unit verified. Anything unfamiliar gets flagged for a re-read. Second comes the concept map. The lessons are drawn as stations on one trail, then walked edge by edge. Why? Because the connections are the curriculum. Third comes the exam craft. This unit is tested by three question shapes — predict-the-output, find-the-bug and recognition trivia. Each gets its own worked chain. Fourth come the plan and the doorstep. A five-day schedule makes the unit permanent. And the census of chapter 5 waits on the other side. Read with a pencil. Every number below is one the unit already printed. So read slowly. Say each number out loud. If one feels new, the unit has a lesson for it.',
  },
  {
    kind: 'para',
    text: 'Lesson 4.1 taught the chain. The roster grew its first subtype — class Guide extends Member. The 2 of 5 tier-G members, Asha and Esha, became Guide objects. One bloodline carries the whole census. The constructor chain is pinned rung by rung. The Guide door takes five facts — name Asha, age 34, city Pune, fee 2,400 and km 412. Its first move hands them up. The tier letter G is inserted by the door itself. So the parent’s six fields are set before the child body runs. Only then does the Guide body add leadCount 3. The override — the child’s own re-priced answer to a parent method — re-prices the parent contract. annualFee now answers at 20 percent off: $2,400 × 0.8 = 1,920$, for Asha and Esha both. And the dispatch verdict is the unit’s first emblem. A Member variable holding a Guide answers the annualFee call with 1,920. The actual object decides — dynamic dispatch. Never the parent’s 2,400.',
  },
  {
    kind: 'para',
    text: 'The same lesson closed the shape and the guards. First the abstract walk. abstract class Trip declares an abstract cost — a shape without a body. A shape without a body cannot be born. So Trip refuses instantiation. DayTrip fills the shape with fee × seats. The Kalsubai day trip computes 500 × 12 = 6,000. Expedition adds the 2,500 base. The Harishchandragad run computes 450 × 10 + 2,500 = 7,000. Then overriding met overloading, and the census drew the line. The SAME signature re-prices the parent contract. A DIFFERENT signature adds a new door — an overload. The @Override annotation turns a typo into a compile error, not a silent new method. instanceof asks before the checked downcast, refusing the ClassCastException at the gate. The equals craft calls super.equals FIRST, then adds the Guide fields. And the protected level — visible to the subclass and the package — finally had its reason.',
  },
  {
    kind: 'para',
    text: 'Lesson 4.2 wrote the contracts. The club’s interface census is TWO. Permitted carries the single promise canLead(). Refundable carries the refund policy. The implements walk cashed the chapter 1 bet in code: class Guide extends Member implements Permitted. One bloodline, many contracts. On the roster the Guide keeps 2 contracts. The ordinary Trekker keeps Refundable only. Interface methods are implicitly public abstract. Interface fields are implicitly public static final. The club’s MAX_SEATS = 24 is declared in the contract. It is a constant whether or not the words are written. The default method solved the Java 8 evolution problem. A default method is a body the interface itself lends to every implementor. So a published interface could finally gain a method without breaking every implementor. The club’s witness is pinned. refundPercent returns 100 when the cancellation comes more than seven days out. It returns 50 otherwise. So eight days refunds in full, and three days refunds half.',
  },
  {
    kind: 'para',
    text: 'The diamond and the gates closed that lesson. Two interfaces both defaulting refundPercent form a diamond. The compiler refuses the ambiguity outright. The implementing class MUST override — either picking its own body or delegating through the interface’s own name, Refundable.super.refundPercent. The functional census counts exactly one abstract method. Runnable, Comparator and the club’s own Permitted are the standing examples. @FunctionalInterface lets the compiler verify it. And the sealed gate is Java 17’s census of subtypes: sealed interface Permitted permits Guide, Trekker. The subtypes are enumerated at the declaration. So a surprise subclass is refused at compile time. Last came the abstract-class-versus-interface census. State and one bloodline on one side. No state, many contracts and defaults on the other.',
  },
  {
    kind: 'para',
    text: 'Lesson 4.3 opened the type parameters with the club’s two shelves. A type parameter is the tag on the shelf that names what it carries. One shelf is an ArrayList of Trail. It holds 3 trails — Kalsubai, Harishchandragad and Rajgad. The other is an ArrayList of Member. It holds all 5. The compiler knows the difference. Adding a Member to the trail shelf never compiles. The error names the type at the line. Then came the unit’s second emblem, the erasure verdict. Ask both shelves for their class at runtime. They both print java.util.ArrayList. The type argument is erased. The JVM never sees the Trail-ness or the Member-ness. The two-sided honesty carries the whole lesson. The COMPILER adds the checks and inserts the cast at each read boundary. The JVM forgets the parameter and carries Object.',
  },
  {
    kind: 'para',
    text: 'The honesty close walked the borders. The raw type is the pre-generics 2004 form. It compiles with a WARNING. Every add is accepted. Every read needs a hand-written cast. The door is unguarded. The wildcards’ PECS census draws the direction: Producer Extends, Consumer Super. A wildcard is a question-mark tag that opens one method to many shelf types. An extends wildcard reads. So one method accepts a List of DayTrip and a List of Expedition alike. A super wildcard writes. The generic method declares its own type parameter before the return type. Called with the List of Trail, it returns a Trail with no cast. The heap pollution names the lying cast. A cast to a List of Trail on a raw list deceives the compiler. The pollution surfaces later, at an unrelated read. And the erasure census keeps the honesty technical. Erasure keeps the first bound. The bridge method keeps the overriding honest. Chapter 6’s collections receive this ground.',
  },
  {
    kind: 'para',
    text: 'A unit this dense needs its borders named. Otherwise it seems to own things it merely borrows. The Object-Oriented Programming volume on this shelf owns the IDEAS — inheritance, polymorphism, interfaces as concepts. It is cross-referenced at every door. This chapter owns the JAVA of them, and it said so at every turn. Chapter 1’s bet was cashed here in code, exactly as promised. Single inheritance carries the heavy structure. Interfaces carry the multiple roles. Chapter 3’s constructor census and equals craft rode every walk. The ladder gained its parent rungs, and super.equals kept the contract down the hierarchy. Chapter 6’s collections will receive the generics ground. The exam registers ride the same rails. The OCA and OCP ask the constructor-order and dispatch predictions, the default-method diamond questions and the erasure trivia. The AP CS A inheritance units examine exactly this census.',
  },
  {
    kind: 'para',
    text: 'The unit’s arithmetic never left the standing world. The census deserves one recital together. The five fees the ch.2 roster pinned still stand: 2,400, 1,800, 2,000, 1,800 and 2,400. The type machinery re-priced only the two tier-G members. 2,400 × 0.8 = 1,920 each. The discount sum is 3,840. The trails kept their facts. Kalsubai stands 1,646 metres with a 500 fee. Harishchandragad stands 1,422 with a 450 fee. Rajgad stands 1,318 with a 400 fee. The abstract Trip census priced two of them. The day trip computes 500 × 12 = 6,000. The expedition computes 450 × 10 + 2,500 = 7,000. The census totals 13,000. The refund windows added their own pair: 100 and 50. The sealed gate added its own list: permits Guide and Trekker. The shelves added their sizes: 3 trails and 5 members. Every number this review recites is one of those. None of them is new. That is exactly the point of a review. Can you say each number before you read it? Try it. The misses are the map of what to re-read.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The whole unit in one sentence',
    text: 'Formal words first: a type says what its objects promise, and Java enforces the promise at the moment it can. The chain enforces it at birth. Dispatch enforces it at the call. The interface enforces it at the contract. Generics enforce it at the compile — and the runtime forgets only what the compiler already verified. Ask of any line in the unit: who enforces this promise, and when? The answer places the line on the map, and the map is next. In five-year-old words: every Java fact wears a promise bracelet. Someone always checks the bracelet. The birth door checks it. The method call checks it. The contract checks it. The compiler checks it — and then forgets, because its job is done.',
  },
  {
    kind: 'table',
    caption: 'The unit census at a glance — four lessons, one trail, every witness pinned.',
    head: ['Seat', 'The vocabulary it owns', 'The pinned witnesses'],
    rows: [
      ['4.1 The constructor chain traced', 'extends, the super(...) handoff, the parent rungs, overriding vs overloading, @Override, dynamic dispatch, the abstract shape, instanceof and the checked cast, super.equals, protected', '2 of 5 guides · super first · leadCount 3 · 2,400 × 0.8 = 1,920 both · the discount sum 3,840 · dispatch 1,920 not 2,400 · DayTrip 6,000 / Expedition 7,000 · the trip census 13,000'],
      ['4.2 Interfaces and default methods', 'implements, the implicit modifiers, default methods, the diamond of defaults, delegation through the interface’s own name, the functional census, @FunctionalInterface, sealed permits', '2 interfaces · refundPercent(8) = 100 / (3) = 50 · the diamond must be overridden · one abstract method · sealed permits Guide, Trekker · MAX_SEATS = 24 · Guide 2 contracts, Trekker 1'],
      ['4.3 Generics: the type-erasure honesty', 'the parameterized shelf, the compile-time refusal, the erasure verdict, the raw type and its warning, the cast at the boundary, PECS, the generic method, heap pollution, the first bound, the bridge method', '3 trails · 5 members · both java.util.ArrayList at runtime · the compiler checks, the JVM forgets · the raw form’s 2004 warning · Producer Extends, Consumer Super'],
      ['4.R This review', 'the census recited, the map redrawn, the exam craft, the week plan, the doorstep', '3 + 1 lessons · the arc the chain → the contracts → the type parameters · the ch.5 census of three'],
    ],
  },
  {
    kind: 'equation',
    latex: '500 × 12 = 6000 ; 450 × 10 + 2500 = 7000',
    note: 'The abstract Trip census: the day trip is fee × seats — Kalsubai at 500 × 12 = 6,000. The expedition adds the 2,500 base — Harishchandragad at 450 × 10 + 2,500 = 7,000. The two priced trips total 13,000 for the unit.',
  },
  {
    kind: 'derivation',
    title: 'The guide discount, worked out',
    statement: 'Both guides renew through the tier’s 20 percent discount. This is the unit’s arithmetic, run once, honestly.',
    steps: [
      { label: 'the parent fee', formula: '2400', explanation: 'The tier-G roster price — the fee field both Asha and Esha carry. The parent’s constructor sets it before the child body runs.' },
      { label: 'the discount', formula: '2400 × 0.8', explanation: 'A 20 percent discount is a multiplier of 0.8. The override re-prices the parent’s contract on the annual fee.' },
      { label: 'one guide', formula: '1920', explanation: 'The pinned verdict: 2,400 × 0.8 = 1,920. Asha’s call and Esha’s call answer the same.' },
      { label: 'both guides', formula: '1920 + 1920 = 3840', explanation: 'The discount census the review pins. The two discounted fees together sum to 3,840.' },
    ],
    result: 'Each guide pays 1,920 — that is 2,400 × 0.8 — and the discount sum for the club’s two guides is 3,840.',
  },
  {
    kind: 'algorithm',
    title: 'The unit in one program — three seats, one walk',
    lines: [
      { code: 'class Guide extends Member implements Permitted, Refundable {', note: 'One bloodline (extends Member) and two contracts (implements) — the 4.1 walk and the 4.2 census in one header.' },
      { code: '  private int leadCount;', note: 'The child’s own field — the one fact the Guide census adds to the parent’s six.' },
      { code: '  Guide(String name, int age, String city, int fee, int km) {', note: 'The pinned door: five facts in.' },
      { code: "    super(name, age, city, 'G', fee, km);", note: 'The FIRST move: the parent’s six facts, the tier letter G inserted by the door — the parent fields are set before the child body runs.' },
      { code: '    this.leadCount = 3;', note: 'The child body adds leadCount 3 — only after super has returned.' },
      { code: '  }', note: 'The door closes; the Guide is born complete.' },
      { code: '  @Override', note: 'The annotation asks the compiler to verify — a typo becomes a compile error, not a silent new method.' },
      { code: '  int annualFee() { return fee * 80 / 100; }', note: 'The discount: the parent’s protected fee, re-priced at 20 percent — 2,400 × 80 ÷ 100 = 1,920.' },
      { code: '}', note: 'The class closes — one extends, two implements, and the discount in one line.' },
      { code: 'Guide asha = new Guide("Asha", 34, "Pune", 2400, 412);', note: 'The pinned chain walk: five facts in, super first, leadCount 3 last.' },
      { code: 'Member m = asha;', note: 'The dispatch setup: a parent variable naming a child object.' },
      { code: 'System.out.println(m.annualFee());', note: 'The verdict: 1,920 — the Guide override answers, not the parent’s 2,400.' },
      { code: 'System.out.println(asha.canLead());', note: 'The Permitted contract: true — a Guide may lead.' },
      { code: 'System.out.println(asha.refundPercent(8));', note: 'The Refundable default: 100 — eight days out clears the seven-day window.' },
      { code: 'System.out.println(asha.refundPercent(3));', note: 'The same default: 50 — three days out does not clear it.' },
      { code: 'List<Trail> shelf = new ArrayList<>();', note: 'The parameterized shelf — the compiler now knows it carries Trail.' },
      { code: 'shelf.add(new Trail("Kalsubai", 1646, 500));', note: 'The first of the 3-trail census.' },
      { code: 'shelf.add(new Trail("Harishchandragad", 1422, 450));', note: 'The second trail — a wrong add, a Member say, would be refused at this door.' },
      { code: 'shelf.add(new Trail("Rajgad", 1318, 400));', note: 'The third trail — the shelf now holds 3.' },
      { code: 'System.out.println(shelf.size());', note: '3 — the pinned trail census.' },
      { code: 'System.out.println(shelf.getClass().getName());', note: 'The erasure verdict: java.util.ArrayList — the JVM never sees the Trail-ness.' },
    ],
    note: 'Six printed lines carry all three seats: 1,920 (the dispatch verdict through a parent variable), true (the Permitted contract), 100 and 50 (the Refundable default’s two windows), 3 (the trail shelf) — and java.util.ArrayList, the erasure verdict, the JVM forgetting the Trail-ness the compiler remembered. The Guide header carries the rest: one extends, two implements, super first, and the 20 percent discount in one line.',
  },
  {
    kind: 'figure',
    caption: 'The unit concept map. Three stations on one trail — the chain (super first, the Guide discount 1,920 each for the sum 3,840, the trip census 6,000 + 7,000 = 13,000), the contracts (two interfaces, the refund verdicts 100 and 50, the sealed permits list with MAX_SEATS 24) and the type parameters (the compiler’s checks, the JVM’s forgetting, PECS). Below the trail stand the unit’s two emblems: the dispatch arrow — the actual object decides, 1,920 not 2,400 — and the erasure plate — both lists java.util.ArrayList at runtime.',
    svg: jav4RMapSvg(),
  },
  {
    kind: 'terms',
    items: [
      { term: 'unit census', def: 'The recital of a unit’s lessons as one counted list. Here it is 3 content seats plus this review, on the arc the chain → the contracts → the type parameters.' },
      { term: 'constructor chain', def: 'The rule that a child constructor’s first move hands its arguments up through super(...). The parent’s fields are set before the child’s body runs.' },
      { term: 'dynamic dispatch', def: 'The rule that a method call through a variable consults the ACTUAL object on the heap, not the variable’s declared type. The Guide override answers through a Member variable.' },
      { term: 'diamond of defaults', def: 'The shape formed when two interfaces both offer a default method with one signature. The implementing class must override, or the compiler refuses the ambiguity.' },
      { term: 'functional interface', def: 'An interface with exactly one abstract method — Runnable, Comparator, the club’s own Permitted. The @FunctionalInterface annotation lets the compiler verify it.' },
      { term: 'sealed interface', def: 'An interface whose permitted subtypes are enumerated at the declaration — permits Guide, Trekker. An unlisted implementor is refused at compile time (Java 17).' },
      { term: 'type erasure', def: 'The honesty that the compiler checks the type argument and the runtime drops it. Both parameterized lists are java.util.ArrayList at runtime, carrying Object.' },
      { term: 'PECS', def: 'Producer Extends, Consumer Super — the wildcard mnemonic. An extends wildcard reads from a structure. A super wildcard writes into it.' },
      { term: 'heap pollution', def: 'The state where a variable’s declared type does not match the object it names. Born of a lying cast to a parameterized type on a raw list, it surfaces as a ClassCastException far from the crime.' },
      { term: 'abstract class', def: 'A class that declares at least one method without a body — a shape its children must fill. It cannot be born directly, so Trip exists only as DayTrip and Expedition.' },
      { term: 'the raw type', def: 'The pre-generics 2004 form — a shelf with no type argument. It compiles with a warning, accepts every add, and needs a hand-written cast on every read.' },
      { term: 'bridge method', def: 'The synthetic method the compiler generates so a generic override still dispatches correctly after erasure. It keeps the overriding honest under the forgetting.' },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the type journey, station by station',
    steps: [
      'Take the census as a trail walk. The unit opened with the chain — class Guide extends Member — and its first law, super(...) FIRST. The parent’s fields are set before the child body runs. The ch.3 ladder gained its parent rungs.',
      'So, station one’s witnesses. 2 of 5 members are Guides. The door hands five facts up and inserts the tier letter G. The Guide body then adds leadCount 3. The re-priced annualFee answers 1,920 on both guides — the discount sum 3,840. The abstract Trip census fills its two children: DayTrip at 6,000 and Expedition at 7,000, totalling 13,000.',
      'Now, station two — the contracts. Two interfaces: Permitted with canLead() and Refundable with the default refundPercent. The implements walk gives the Guide 2 contracts and the ordinary Trekker 1. The refund verdicts pin at 100 for eight days and 50 for three. The diamond of defaults must be overridden. The functional census counts one abstract method. And the sealed gate permits Guide and Trekker, refusing the surprise subclass at compile time.',
      'Check station three — the type parameters. The compiler knows a shelf of 3 Trail objects from a shelf of 5 Member objects, and it refuses the wrong add at the line. Then the JVM forgets the parameter — both shelves print java.util.ArrayList at runtime. The raw form warns. PECS directs the wildcards. The generic method declares its own type parameter. And the heap pollution names the lying cast.',
      'Hence the journey in one breath. One bloodline carries many contracts, checked at compile time and honest about the erasure. That is the type-machinery census this review keeps returning to.',
    ],
    answer: 'The arc recited. The chain: super first, 1,920 both, the discount sum 3,840, the trip census 13,000. The contracts: 2 interfaces, refund 100 and 50, the diamond overridden, permits Guide and Trekker. The type parameters: the compiler checks, the JVM forgets, both java.util.ArrayList.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The review’s three temptations',
    text: 'Reciting a census is not knowing it. Watch for the three temptations. One: nodding at “the compiler checks, the JVM forgets” without seeing the two shelves print the same class. The erasure verdict is a printed line, not a slogan. Two: calling the default method “a concrete method on an interface”. That misses both the Java 8 evolution problem it solved and the diamond it created. Three: treating generics as a collections feature. It is a COMPILER feature. The collections merely consume it. That is why the wrong add is refused at the line, and the raw form only warns. Every one of these collapses an active law into a phrase. The exam tests the law, not the phrase. In five-year-old words: do not just say the magic words. Point at the place where the words come true. The exam will ask you to point.',
  },
]

// ---------------------------------------------------------------------------
// seat 4R part part-jav4R-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE WEEK PLAN: the five-day board, one content     */
/* seat per day for three days, the map redrawn on day 4, and the      */
/* ch.5 doorstep marked on day 5 by the banner.                        */
/* ------------------------------------------------------------------ */

function jav4RWeekSvg(): string {
  const days = [
    { chip: 'Day 1', color: '#2563eb', title: '4.1 The Chain', d1: 'super first · discount 1,920', d2: 'dispatch · Trip census 13,000' },
    { chip: 'Day 2', color: '#2563eb', title: '4.2 The Contracts', d1: '2 interfaces · refund 100 / 50', d2: 'the diamond · sealed permits' },
    { chip: 'Day 3', color: '#2563eb', title: '4.3 Type Parameters', d1: 'erasure: both ArrayList', d2: 'PECS · the raw warning' },
    { chip: 'Day 4', color: '#7c3aed', title: 'Redraw the map', d1: '3 stations · 2 emblems', d2: 'witnesses, from memory' },
    { chip: 'Day 5', color: '#7c3aed', title: 'The doorstep', d1: 'checked vs unchecked · IO', d2: 'try-with-resources · wiring' }
  ]
  const xs = [36, 240, 444, 648, 852]
  let s = '<svg viewBox="0 0 1092 272" role="img" aria-label="The week plan board: Day 1 the chain — super first, the discount 1,920, dispatch, the trip census 13,000. Day 2 the contracts — 2 interfaces, refund 100 or 50, the diamond, sealed permits. Day 3 type parameters — erasure, both java.util.ArrayList, PECS, the raw warning. Day 4 redraw the map — 3 stations and 2 emblems, witnesses from memory. Day 5 the doorstep — checked versus unchecked, the IO census, try-with-resources, the wiring layer. The doorstep banner: chapter 5 Exceptions, IO and Annotations — the checked and unchecked debate priced both ways, try-with-resources, the modern IO census, the annotation wiring layer.">'
  s += '<defs><marker id="jav4RWeekArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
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
    s += `<line x1="${x1}" y1="112" x2="${x2}" y2="112" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav4RWeekArr)"/>`
  }
  s += '<line x1="946" y1="172" x2="946" y2="200" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav4RWeekArr)"/>'
  s += '<rect x="36" y="204" width="1004" height="52" rx="8" fill="#059669"/>'
  s += '<text x="56" y="226" font-size="13" fill="#ffffff" font-weight="700">the doorstep — ch.5 “Exceptions, IO and Annotations”</text>'
  s += '<text x="56" y="246" font-size="12" fill="#ffffff">the checked/unchecked debate, priced both ways · try-with-resources · the modern IO census · the annotation wiring layer</text>'
  s += '</g></svg>'
  return s
}

export const blocks4Rb: Block[] = [
  {
    kind: 'heading',
    text: 'The Concept Map, Edge by Edge',
  },
  {
    kind: 'para',
    text: 'The map’s first edge runs class → extends. A class is a blueprint — the drawing every object is built from. It is chapter 3’s census. And extends opens ONE bloodline. The child inherits the parent’s fields and methods. The private fields come along too, but they are not directly reachable. So the Guide carries the member census without rewriting it. The bloodline’s first law is the parent rungs. The child constructor’s first move is super(...). It hands the arguments up, so the parent’s fields are set before the child’s body runs. The ch.3 ladder extended upward. The second edge runs extends → overriding. The parent’s promise may be re-priced, but only under the SAME signature. annualFee must keep the same empty parameter list. A different signature re-prices nothing. It only adds a new door — an overload. @Override guards the edge. It asks the compiler to verify the signature truly matches, turning a typo into a compile error.',
  },
  {
    kind: 'para',
    text: 'The third edge runs overriding → dispatch, and it is the unit’s first emblem. A parent variable may name a child object. A Member variable can hold a Guide. When the call goes out, the ACTUAL object decides which body answers. The annualFee call returns 1,920 — the Guide override. Never the parent’s 2,400. This is dynamic dispatch, and it is why the abstract shape works at all. abstract class Trip declares cost without a body; instantiation is refused. Each child fills the shape its own way. DayTrip computes 500 × 12 = 6,000. Expedition computes 450 × 10 + 2,500 = 7,000. And one variable of type Trip carries either. It dispatches every call to the actual trip on the heap. One variable, many possible bodies — that is the whole trick. The fourth edge, dispatch → the abstract shape, closes the loop. The promise is declared in the parent. The body is chosen by the object.',
  },
  {
    kind: 'para',
    text: 'The fifth edge crosses from the bloodline to the contracts: the interfaces. Java allows only ONE extends clause. But implements may be plural — class Guide extends Member implements Permitted, Refundable. Many contracts on one bloodline: the ch.1 bet cashed in code. The contracts carry no state. State is the fields an object carries — and a contract carries none. Their methods are implicitly public abstract. Their fields are implicitly public static final — MAX_SEATS = 24, a constant whether or not the words are written. And since Java 8 they may carry default bodies. That is the evolution solution: a published interface can grow without breaking its implementors. But two interfaces both defaulting one signature form the diamond of defaults — the sixth edge. The class MUST override, picking a body or delegating through the interface’s own name. Otherwise the compiler refuses the ambiguity. The seventh edge closes the census of subtypes: the sealed gate. sealed interface Permitted permits Guide, Trekker. The subtypes are enumerated at the declaration, and the surprise subclass is refused at compile time.',
  },
  {
    kind: 'para',
    text: 'The eighth edge crosses from types to type parameters: the shelf that says what it carries. An ArrayList of Trail holds 3 trails — Kalsubai, Harishchandragad, Rajgad. An ArrayList of Member holds all 5. The compiler knows the difference and refuses the wrong add at the line. The ninth edge is the two-sided honesty: the compiler checks, and the JVM forgets. Ask both shelves at runtime. They name java.util.ArrayList. The type argument is erased, and the erased class carries Object. The compiler inserts the cast at each read boundary. The raw form keeps the pre-generics 2004 door open, with a warning. PECS directs the wildcards by direction: extends reads, super writes. The generic method declares its own type parameter before the return type. And the heap pollution names the lying cast that stores a ClassCastException for a later, unrelated read. The map ends where the unit ends. At the compiler’s desk, where every check happened. And on the heap, where the object — never the variable — answered every call.',
  },
  {
    kind: 'table',
    caption: 'The concept map redrawn as a table — the law each seat taught, with its pinned witness.',
    head: ['Seat', 'The law it taught', 'The pinned witness'],
    rows: [
      ['4.1', 'A child is born through its parent first — super’s rungs, the override’s signature, the object’s dispatch. The abstract shape declares; the child fills.', 'super first · leadCount 3 · 1,920 both guides · the discount sum 3,840 · dispatch 1,920 not 2,400 · DayTrip 6,000 / Expedition 7,000 · the trip census 13,000'],
      ['4.2', 'One bloodline, many contracts — defaults for evolution, the diamond resolved explicitly, the functional census verified, the subtypes enumerated', '2 interfaces · refundPercent(8) = 100 / (3) = 50 · the diamond must be overridden · one abstract method · sealed permits Guide, Trekker · MAX_SEATS = 24'],
      ['4.3', 'The compiler checks what the shelf carries, and the JVM forgets it — the two-sided honesty, with the wildcards directed and the raw form warned', '3 trails · 5 members · both java.util.ArrayList at runtime · the 2004 raw warning · PECS · the generic method · the heap pollution'],
      ['4.R', 'The spine holds, and the trail continues into failure, files and wiring', 'the census recited · the map redrawn · the craft drilled · the doorstep named'],
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The spine, as one law',
    text: 'Every lesson of unit 4 reduces to one question: WHO enforces the type’s promise, and WHEN? The chain enforces it at birth — super first. Dispatch enforces it at the call — the actual object answers. The interface enforces it at the contract — the class must keep it, and the diamond must be resolved. Generics enforce it at the compile — then honestly forget it at runtime. Prove it on any witness. The 1,920 fee is the promise re-priced. The 100-or-50 refund is the promise carried by default. The erased class is the promise kept where only the compiler could keep it. When an exam question looks unfamiliar, ask who enforces the promise. The answer places the question on the map. In five-year-old words: every promise in this unit has a grown-up who checks it. Find the grown-up. Find the moment of the check. Then the question is easy.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The contract’s two birthdays',
    text: 'The interface has two birthdays in the Java timeline, and both are pinned. The first birthday: 2014. Java 8 shipped the default method. The evolution problem was solved — a published interface finally allowed to grow without breaking every implementor. The price was the diamond that must now be resolved. The second birthday: Java 17. The sealed gate shipped the other direction. Not growth but closure — the subtypes enumerated at the declaration, permits Guide and Trekker. The surprise implementor is refused before the program ever runs. Between the two birthdays the contract learned to evolve AND to close. The club’s two contracts carry one each: Refundable the default, Permitted the permits list. In five-year-old words: one birthday said the contract may grow up. The other said the contract may also lock its gate. Both birthdays live in Java today.',
  },
  {
    kind: 'para',
    text: 'The map is also the exam. A predict-the-output question is the map walked in time. The chain edge is printed line by line. The dispatch edge is answered at the call. The default edge is priced at the boundary. A find-the-bug question is the map with one edge cut. The override edge severed by a typo. The diamond edge left unresolved. The type-parameter edge unguarded by the raw form. And the recognition questions simply ask you to name an edge: override or overload, extends or super. The exam gives you the program. You supply the map. This is why the review walks the map before the craft. The strategies that follow are all one strategy — find the edge, and check its law.',
  },
  {
    kind: 'heading',
    text: 'The Exam Craft — the Three Question Shapes',
  },
  {
    kind: 'para',
    text: 'This unit’s exams ask in three shapes. The **predict-the-output** question prints a program and demands its exact output. This unit’s signatures are the constructor order with super and a static counter, the dispatch through a parent variable, and the default method’s verdict. The **find-the-bug** question plants one broken law and asks you to name it and repair it. This unit’s plants are the override typo without @Override, the missing diamond override, and the raw type. The **recognition trivia** question hands you a line and asks you to classify it. Override versus overload turns on the signature. Extends versus super turns on the direction. The OCA and OCP registers ask exactly these shapes — the constructor-order predictions, the default-method diamond, the erasure and raw-type trivia. The AP CS A inheritance units ride the same rails. Three worked chains follow, one per shape, each taken cold. Cold means no notes and no peeking — just you and the code.',
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — the constructor order with super and a static counter',
    lines: [
      { code: 'class Member {', note: 'The parent — the roster type, elided to the census an exam needs.' },
      { code: '  static int count = 0;', note: 'The static rung: born once at class load, shared by every object.' },
      { code: '  static { System.out.println("roster boot"); }', note: 'The static block — also once per class; it runs before any birth.' },
      { code: '  Member(String name, int age, String city, char tier, int fee, int km) {', note: 'The parent door — the pinned six-parameter form.' },
      { code: '    count++;', note: 'The parent body bumps the shared counter — count 0 → 1 on the first birth.' },
      { code: '    System.out.println(name + " " + tier);', note: 'The parent’s line — printed BEFORE the child body adds anything.' },
      { code: '  }', note: 'The parent body finishes; the child’s body has not run yet.' },
      { code: '}', note: 'The parent class closes.' },
      { code: 'class Guide extends Member {', note: 'The child — one bloodline.' },
      { code: '  Guide(String name, int age, String city, int fee, int km) {', note: 'The child door — five facts in.' },
      { code: "    super(name, age, city, 'G', fee, km);", note: 'The FIRST move: the handoff up — the parent door runs to completion before the child body starts.' },
      { code: '    System.out.println("guide " + count);', note: 'The child’s line — super has already returned, so count already includes this birth.' },
      { code: '  }', note: 'The child door closes.' },
      { code: '}', note: 'The child class closes.' },
      { code: 'new Guide("Asha", 34, "Pune", 2400, 412);', note: 'Birth one: the class load prints roster boot; the parent prints Asha G; the child prints guide 1.' },
      { code: 'new Guide("Esha", 31, "Delhi", 2400, 301);', note: 'Birth two: no second boot — the static rung is once per class; then Esha G, then guide 2.' },
      { code: 'System.out.println(Member.count);', note: 'The final line: the shared, class-level counter.' },
    ],
    note: 'Six printed lines, in order: roster boot, Asha G, guide 1, Esha G, guide 2, 2 — the static rung once, super’s body to completion before the child’s, and one counter shared by both births. The trace figure in the exercises walks this program to its verdict.',
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — the default method’s verdict',
    lines: [
      { code: 'interface Refundable {', note: 'The club’s refund contract.' },
      { code: '  default int refundPercent(int days) {', note: 'The default keyword — a body on the interface, carried by every implementor that does not override.' },
      { code: '    return days > 7 ? 100 : 50;', note: 'The policy: more than seven days out is a full refund; otherwise half.' },
      { code: '  }', note: 'The default body closes.' },
      { code: '}', note: 'The interface closes.' },
      { code: 'class Trekker extends Member implements Refundable {', note: 'The ordinary trekker — one contract, no Refundable override.' },
      { code: '  // no override — the default carries the policy', note: 'The evolution win: Trekker compiles against a policy it never mentions.' },
      { code: '}', note: 'The class closes; the door still inserts the trekker tier.' },
      { code: 'Trekker divya = new Trekker("Divya", 25, "Delhi", 1800, 154);', note: 'Divya, the pinned roster facts.' },
      { code: 'System.out.println(divya.refundPercent(8));', note: 'Eight days out: 8 > 7 — true — prints 100.' },
      { code: 'System.out.println(divya.refundPercent(7));', note: 'Exactly seven days: 7 > 7 is FALSE — the boundary is strict — prints 50.' },
      { code: 'System.out.println(divya.refundPercent(3));', note: 'Three days out: prints 50.' },
    ],
    note: 'Three lines: 100, 50, 50 — the boundary day is the trap. The window is MORE than seven days, so day eight clears it and day seven does not; and the default body runs for every implementor that does not override it, which is exactly what the Java 8 evolution problem asked it to do.',
  },
  {
    kind: 'table',
    caption: 'The refund policy’s verdicts — the default method’s three windows.',
    head: ['Cancellation', 'The test: days > 7', 'refundPercent'],
    rows: [
      ['8 days before the trek', '8 > 7 — true', '100 — the full refund'],
      ['exactly 7 days before', '7 > 7 — false (the boundary is strict)', '50 — the half refund'],
      ['3 days before the trek', '3 > 7 — false', '50 — the half refund'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Predict a dispatch output, cold',
    steps: [
      'Take the question cold, the way an exam room demands. One line constructs the Guide with Esha’s five facts — name Esha, age 31, city Delhi, fee 2,400, km 301 — and assigns it to a Member variable. A second constructs Bala, an ordinary trekker, with his five facts. Two calls then print the annual fee through each variable. Predict both lines before reading on.',
      'So, the first call. The variable’s declared type is Member. But the ACTUAL object on the heap is a Guide. Dynamic dispatch consults the object. So the Guide override answers: 2,400 × 0.8 = 1,920.',
      'Now, the second call. Bala’s object is an ordinary Member. No Guide override exists for it. So the parent’s body answers with his own fee: 1,800.',
      'Check the trap the distractors are built from. The declared type never answers anything — only an object can. The parent body is reachable, but only through an object that IS a plain Member. That is exactly what Bala’s is.',
      'Hence the two printed lines: 1,920, then 1,800. The dispatch verdict and the honest default in one program. It is the object, never the variable, that decides.',
    ],
    answer: '1,920 — the Guide override answering through the Member variable — then 1,800 — Bala’s own fee from the parent body. The actual object decides both calls.',
  },
  {
    kind: 'para',
    text: 'The find-the-bug shape is won by naming laws, not by staring at characters. This unit planted three bugs worth knowing cold, and all three appeared in the seat lessons. Bug one: the override typo without @Override. A mistyped name compiles as a silent new method, while dispatch quietly answers the parent price. Bug two: the missing diamond override. Two interfaces both defaulting one signature, the class overriding neither — the compiler refuses the ambiguity outright. Bug three: the raw type. The 2004 form compiles with a warning, accepts every add, and needs a hand-written cast on every read. Each is a broken verification with a one-line repair. The exam asks for both: the name of the law and the fix. Stare less, name more — that is the whole craft. Illustration 3 audits all three in one chain.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Find the bug — three quick audits',
    steps: [
      'Take the three standing plants one at a time. Plant one: a Guide override mistyped — annualfee with a lowercase f — and written without @Override. Plant two: a class implementing two interfaces that BOTH default refundPercent, overriding neither. Plant three: a raw shelf of trails, the 2004 form.',
      'So, the first audit names the law. An override must match the parent’s signature exactly. The typo does not, so it is a silent NEW method. The dispatch verdict breaks: a Member variable’s annualFee now answers the parent’s 2,400, not the Guide’s 1,920. The repair is @Override. The annotation asks the compiler to verify, and the typo becomes a compile error.',
      'Now, the second audit names the diamond. Two defaults for one signature and no override — the compiler refuses the ambiguity outright, and the program does not compile. The repair is the override itself. The class picks a body or delegates through the interface’s own name, Refundable.super.refundPercent.',
      'Check the third audit names the raw form. The unparameterized shelf compiles with a WARNING. It accepts every add — trail or member alike. Every read needs a hand-written cast, and the ClassCastException waits for whichever read meets the wrong element. The repair is the parameterized form. It hands the checks back to the compiler and the casts back to its insertion.',
      'Hence the pattern across all three. Each bug is a broken verification — the unverified override, the unresolved diamond, the unguarded shelf. Find-the-bug questions are won by naming which law each line relies on, then checking it.',
    ],
    answer: 'The typo: @Override to verify — otherwise the parent’s 2,400 answers. The diamond: the override or delegation, or nothing compiles. The raw type: the parameterized form — three plants, three repairs.',
  },
  {
    kind: 'para',
    text: 'The recognition trivia shape is the fastest points in the unit if the censuses are yours. It is the slowest if they are not. Two classifications dominate. Override versus overload turns on the signature alone. The same name with the same parameter list re-prices the parent’s promise. A different parameter list is a new door, whatever the name. And PECS turns on direction. A producer-side extends wildcard reads — so one method accepts a List of DayTrip and a List of Expedition alike. A consumer-side super wildcard writes. The sealed permits list and the functional census round out the register’s trivia: Java 17’s enumerated subtypes, and the one-abstract-method census with its verifying annotation. Two questions, two answers — recite them until they are reflexes. Illustration 4 runs the two standing classifications at exam speed.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. Recognition trivia — the two standing censuses',
    steps: [
      'Take the two standing trivia shapes: override versus overload, and PECS.',
      'So, the first census turns on the SIGNATURE. The Guide’s annualFee has the same name and the same empty parameter list as the parent’s. That re-prices the contract — an override. A variant taking a boolean early-renewal flag would carry a DIFFERENT signature. That is a new door in the census — an overload. The exam shows one method and asks which it is. Compare the parameter lists, nothing else.',
      'Now, the second census turns on direction: PECS — Producer Extends, Consumer Super. A producer-side wildcard with extends READS. One method may be handed a List of DayTrip and a List of Expedition alike, because both produce Trip objects out. A consumer-side wildcard with super WRITES. The method puts DayTrip objects in.',
      'Check the mnemonic against the club’s own numbers. The shelf of 3 Trail objects is a producer when a method only reads trails out of it. The ledger that collects DayTrip bookings is a consumer when the method only writes them in. Read out, write in — extends and super respectively.',
      'Hence the two censuses. The signature decides override versus overload. The direction decides extends versus super. Both are recited, not reasoned out — which is what makes them the fastest points in the register.',
    ],
    answer: 'Same signature — override; different — overload. Extends reads, super writes — Producer Extends, Consumer Super.',
  },
  {
    kind: 'para',
    text: 'The craft closes with a drilling order, because the shapes are not equally perishable. Recite the three shapes and their standing traps first. The counter walk. The parent-variable dispatch. The boundary default. The typo. The diamond. The raw form. The signature census. The direction census. Then run each exam snippet once by hand, on paper, predicting every line before reading the note. The six-line constructor walk and the three-line refund walk both fit on an index card. Keep the card in a pocket. Read it once a day. Then close the book and redraw the map. The shapes will hold for a week. The laws they drill are meant for the career.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why exams love the parent variable',
    text: 'The sharpest dispatch question in the OCA register hands you a parent variable naming a child object and asks which method body runs. The answer is always the ACTUAL object’s. A Member variable holding a Guide answers 1,920. But the distractors are built from the variable’s declared type, the parent’s body, or an invented compile error. So mark the object on the heap first, then answer. The same discipline wins the erasure questions. Mark which side is asking — the compiler or the runtime. Half the options delete themselves. In five-year-old words: the tag on the box can lie. The toy inside cannot. Always look inside the box first.',
  },
  {
    kind: 'list',
    items: [
      'The constructor order: the static rung once per class, then super’s body to completion, then the child’s body — an exam prints from any rung to test the order.',
      'The boundary default: refundPercent answers 100 only MORE than seven days out — day seven is 50, and the strict inequality is the trap.',
      'The typo without @Override: it compiles as a silent new method, and dispatch quietly answers the parent price — 2,400, not 1,920.',
      'The unresolved diamond: two defaults, one signature — the compiler refuses, and nothing runs until the class overrides.',
      'The raw form: a warning, not an error — every add accepted, every read a cast, and the ClassCastException deferred to the read.',
      'The sealed gate: an implementor outside the permits list is refused at COMPILE time — before the program can run at all.',
    ],
  },
  {
    kind: 'heading',
    text: 'The Week Plan',
  },
  {
    kind: 'para',
    text: 'The unit closes better than it opens if the closing is scheduled. The week plan gives each content seat one day, then gives the review two. Day 1 recites the chain. Super first. The Guide discount 1,920 on both guides, for the sum 3,840. The dispatch verdict. And the abstract Trip census at 6,000 and 7,000, totalling 13,000. Day 2 drills the contracts. The two interfaces. The refund verdicts 100 and 50. The diamond that must be overridden. The functional census. And the sealed permits list. Day 3 walks the type parameters. The erasure verdict with both shelves printing java.util.ArrayList. The raw form’s warning. PECS. And the generic method. Day 4 is the honest test: redraw the concept map from memory. Three stations and the two emblems. Check it against the figure. The witness that will not come back is the lesson to reopen. Pencil and paper only — the plan is analog on purpose. Day 5 stands on the doorstep and reads chapter 5’s census before crossing.',
  },
  {
    kind: 'figure',
    caption: 'The week plan: one content seat per day for three days — the chain, the contracts, the type parameters — then day 4 redraws the concept map from memory (three stations, two emblems) and day 5 stands on the doorstep; the banner marks chapter 5 “Exceptions, IO and Annotations” with its census.',
    svg: jav4RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'The redraw is not decoration. It is the review’s one real examination. A census recited from the page feels like knowledge and tests like a slogan. A map redrawn from memory shows exactly which station is weak. This is retrieval practice — pulling knowledge out rather than pushing it in again. It is what turns a unit from visited to owned, and the redraw is its cheapest honest form. That is why the plan gives day 4 the pencil. When the map comes back whole, the unit is done. The chain’s station carries the discount sum 3,840. The contracts’ station carries MAX_SEATS 24 and the sealed permits list. The type parameters’ station carries the erased class. And the trail keeps going. Chapter 5 waits on the other side, and its census is priced below.',
  },
]

// ---------------------------------------------------------------------------
// seat 4R part part-jav4R-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Solution figure 1 — THE EXAM-CRAFT PLATE: the unit’s three          */
/* question shapes with their standing traps and strategies.           */
/* ------------------------------------------------------------------ */

function jav4RCraftSvg(): string {
  const panels = [
    {
      title: 'Predict the output',
      s1: 'walk the chain rung by',
      s2: 'rung — never guess a line',
      t1: 'super order + the static counter',
      t2: 'dispatch via a parent variable',
      t3: 'the default method: 100 / 50'
    },
    {
      title: 'Find the bug',
      s1: 'name the law each line',
      s2: 'relies on — then check it',
      t1: 'the override typo, no @Override',
      t2: 'the missing diamond override',
      t3: 'the raw type and its warning'
    },
    {
      title: 'Recognition trivia',
      s1: 'recite the census, then',
      s2: 'match the shape to its law',
      t1: 'override vs overload — signature',
      t2: 'PECS — extends reads, super writes',
      t3: 'sealed permits Guide, Trekker'
    }
  ]
  const xs = [36, 372, 708]
  let s = '<svg viewBox="0 0 1012 216" role="img" aria-label="The exam-craft plate: three question shapes. Predict the output — walk the chain rung by rung, never guess a line; the standing traps are super order with the static counter, dispatch through a parent variable, and the default method’s 100 or 50. Find the bug — name the law each line relies on, then check it; the standing traps are the override typo without @Override, the missing diamond override, and the raw type with its warning. Recognition trivia — recite the census, then match the shape to its law; the standing traps are override versus overload on the signature, PECS extends reads and super writes, and the sealed permits list.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  xs.forEach((x, i) => {
    const p = panels[i]
    s += `<rect x="${x}" y="44" width="296" height="158" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x}" y="44" width="296" height="26" rx="8" fill="#2563eb"/>`
    s += `<rect x="${x}" y="58" width="296" height="12" fill="#2563eb"/>`
    s += `<text x="${x + 148}" y="62" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">${p.title}</text>`
    s += `<text x="${x + 16}" y="92" font-size="12" fill="#334155">${p.s1}</text>`
    s += `<text x="${x + 16}" y="110" font-size="12" fill="#334155">${p.s2}</text>`
    s += `<text x="${x + 16}" y="134" font-size="12" fill="#d97706" font-weight="700">the standing traps:</text>`
    s += `<text x="${x + 16}" y="152" font-size="12" fill="#d97706">${p.t1}</text>`
    s += `<text x="${x + 16}" y="168" font-size="12" fill="#d97706">${p.t2}</text>`
    s += `<text x="${x + 16}" y="184" font-size="12" fill="#d97706">${p.t3}</text>`
  })
  s += '</g></svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Solution figure 2 — THE PREDICT-THE-OUTPUT TRACE: the                */
/* constructor-order chain with the static counter walked to its        */
/* verdict — six printed lines, in order.                              */
/* ------------------------------------------------------------------ */

function jav4RTraceSvg(): string {
  const rows = [
    { moment: 'class load — the static block', ann: 'once per class', print: 'roster boot' },
    { moment: 'birth one — super(...) runs first', ann: 'count 0 → 1', print: 'Asha G' },
    { moment: 'birth one — the Guide body second', ann: 'after super returns', print: 'guide 1' },
    { moment: 'birth two — super(...) runs first', ann: 'count 1 → 2', print: 'Esha G' },
    { moment: 'birth two — the Guide body second', ann: 'after super returns', print: 'guide 2' },
    { moment: 'the final print — Member.count', ann: 'one shared counter', print: '2' }
  ]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 1012 340" role="img" aria-label="The predict-the-output trace: the constructor-order chain with the static counter walked to its verdict. Class load runs the static block once per class, printing roster boot. Birth one: super(...) runs first, the counter climbs 0 to 1, printing Asha G; then the Guide body runs second, printing guide 1. Birth two: super(...) runs first again, the counter climbs 1 to 2, printing Esha G; the Guide body prints guide 2. The final print reads the one shared counter: 2. The law strip: the static rung runs once per class, super’s body runs to completion before the child’s, and one counter is shared by every object.">`)
  parts.push(`<defs><marker id="jav4RTraceArr" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<g font-family="ui-sans-serif, system-ui, sans-serif">`)
  parts.push(`<text x="36" y="36" font-size="13" fill="#64748b">the constructor-order trace — six printed lines, walked to the verdict</text>`)
  parts.push(`<text x="36" y="58" font-size="12" fill="#94a3b8">the program’s moment</text>`)
  parts.push(`<text x="636" y="58" font-size="12" fill="#94a3b8">the printed line</text>`)
  rows.forEach((r, i) => {
    const y = 66 + i * 36
    parts.push(`<rect x="36" y="${y}" width="320" height="26" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
    parts.push(`<text x="48" y="${y + 18}" font-size="12" fill="#1e293b">${r.moment}</text>`)
    parts.push(`<line x1="364" y1="${y + 13}" x2="500" y2="${y + 13}" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav4RTraceArr)"/>`)
    parts.push(`<text x="572" y="${y + 17}" font-size="12" fill="#64748b" text-anchor="middle">${r.ann}</text>`)
    parts.push(`<rect x="636" y="${y}" width="340" height="26" rx="5" fill="#1e293b" stroke="#1e293b" stroke-width="1.0"/>`)
    parts.push(`<text x="648" y="${y + 18}" font-size="12" fill="#ffffff">${r.print}</text>`)
  })
  parts.push(`<rect x="36" y="288" width="940" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="506" y="306" font-size="12" fill="#ffffff" text-anchor="middle">the static rung runs once per class — and super’s body runs to completion before the child’s</text>`)
  parts.push(`<text x="506" y="324" font-size="12" fill="#ffffff" text-anchor="middle">one counter, shared by every object — after the two guide births it reads 2</text>`)
  parts.push(`</g></svg>`)
  return parts.join('')
}

export const blocks4Rc: Block[] = [
  {
    kind: 'heading',
    text: 'The Doorstep — Chapter 5 on the Other Side',
  },
  {
    kind: 'para',
    text: 'The doorstep deserves its census recited once, the way the unit recited its own. Chapter 5 is “Exceptions, IO and Annotations”. Its first item is the checked/unchecked debate priced both ways — the ch.1 bet’s verdict. Recite the bet. Chapter 1 claimed the compiler could be trusted with a promise, and every program would be checked before it ran. This unit kept cashing that bet. The override typo refused. The diamond refused. The wrong add refused. The surprise subclass refused at the sealed gate. Chapter 5 prices the same question for FAILURE. A checked exception is part of a method’s contract. The compiler forces the choice — catch it or declare it. An unchecked exception is left to the runtime — the programmer’s call. Both prices are paid daily. Picture a club form that refuses to file when a phone number is missing. The compiler is that careful. And the debate is honest precisely because neither side is free. The compiler’s enforcement buys safety at the cost of ceremony. The runtime’s freedom buys brevity at the cost of surprise.',
  },
  {
    kind: 'para',
    text: 'The second item is try-with-resources. It is the constructor chain’s honesty applied to closing. A resource declares itself in the try header. It closes itself however the block exits — the failure path included. So the resource’s close is as guaranteed as the parent’s constructor run. The third item is the modern IO census. It is the stream and path layer that will carry the club’s ledgers. The ledgers are the club’s records you already met — they will learn to live in files. The records and shelves of this chapter gain a persistence layer. And the fourth is the annotation wiring layer. The club has already used @Override to ask the compiler to verify an override. It has used @FunctionalInterface to verify the one-abstract-method census. Chapter 5 opens that whole layer and lets the club write its own wiring. Three items pinned, with the IO census as the chapter’s middle name. And every one of them grows from a root this unit planted.',
  },
  {
    kind: 'para',
    text: 'Crossing the doorstep has an order, and the week plan’s fifth day already sketches it. Read the debate first — the checked/unchecked question priced both ways. It is the chapter’s spine and the ch.1 bet’s verdict, and every later item answers to it. Then read the wiring layer, the annotations. @Override and @FunctionalInterface will be waiting there — old friends promoted from tricks to a system. Then the modern IO census, the streams and paths that carry the ledgers. And read try-with-resources last. It reads best once the chain’s honesty is fresh. A birth, a work block, and a close that always happens. The constructor’s promise, kept against failure too.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The type machinery is closed',
    text: 'Unit 4 answered the question chapter 1 asked: how do types relate? One bloodline — extends, the chain. Many contracts — implements, the interfaces. And compiler-checked type parameters the runtime honestly forgets. Chapter 5 does not add a new relation. It asks what happens when things FAIL. Which failures may the compiler force you to face? And which stay runtime surprises? The primitives never moved. The roster never changed. Only the machinery around them grew. In five-year-old words: the club bought new machines, but every member still has the same two legs. The next chapter teaches the club what to do when a machine breaks.',
  },
  {
    kind: 'algorithm',
    title: 'The doorstep, in eight lines — a taste of chapter 5',
    lines: [
      { code: 'void renew(Member m) throws IOException {', note: 'Door one: DECLARE — the checked failure named in the signature, and the compiler satisfied that a caller will face it.' },
      { code: '  try {', note: 'The guarded block opens.' },
      { code: '    club.save(m);', note: 'The club’s own save — it declares the checked failure, so every caller must choose a door.' },
      { code: '  } catch (IOException e) {', note: 'Door two: CATCH — the failure met at the site instead.' },
      { code: '    System.err.println("renewal failed: " + e.getMessage());', note: 'The honest report — the failure priced, not swallowed.' },
      { code: '  }', note: 'The catch closes; with the failure met, the throws clause could even be dropped — one door is enough.' },
      { code: '}', note: 'The method closes — and chapter 5 adds the third form: try-with-resources, where the resource closes itself.' },
    ],
    note: 'This is the shape of the debate: the checked failure is part of the contract the way MAX_SEATS is part of the contract — declared, and enforced at compile time. Whether that enforcement is a fair price is the debate chapter 5 runs both ways, and the club’s rosters, files and annotations wait behind it.',
  },
  {
    kind: 'table',
    caption: 'The doorstep census — chapter 5’s items, each matched to the unit root it grows from.',
    head: ['The ch.5 item', 'What it asks', 'The unit root it grows from'],
    rows: [
      ['the checked/unchecked debate, priced both ways', 'which failures the compiler may force you to handle — catch it, or declare it', 'the compiler’s refusals this unit kept meeting: the typo, the diamond, the wrong add, the unlisted subclass'],
      ['try-with-resources', 'a resource that closes itself however the block exits', 'the constructor chain’s honesty — birth, work, and a close that always happens'],
      ['the modern IO census', 'the stream and path layer that will carry the club’s ledgers', 'the record carriers and the parameterized shelves that hold them'],
      ['the annotation wiring layer', 'annotations that ask the compiler to verify a claim', '@Override and @FunctionalInterface, already met — the layer formalized'],
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'concept map', def: 'The unit drawn as stations and edges. Three stations on one trail with their laws and witnesses — redrawn from memory on day 4.' },
      { term: 'predict-the-output', def: 'The exam shape that prints a program and demands its exact output. This unit’s signatures are the constructor order with super and a static counter, the dispatch through a parent variable, and the default method’s verdict.' },
      { term: 'find-the-bug', def: 'The exam shape that plants one broken law and asks for the name and the repair. This unit’s plants are the override typo without @Override, the missing diamond override, and the raw type.' },
      { term: 'recognition trivia', def: 'The exam shape that asks you to classify a given line from a recited census. Override versus overload turns on the signature. Extends versus super turns on the direction.' },
      { term: 'doorstep', def: 'The first threshold of the next chapter. Chapter 5’s census: the checked/unchecked debate priced both ways, try-with-resources, the modern IO census, and the annotation wiring layer.' },
    ],
  },
  {
    kind: 'para',
    text: 'The unit is now one census, one map, one craft and one plan. The quiz below checks the spine. The exercises walk every seat one more time — the chain, the contracts, the type parameters. The doorstep stands open. Take the quiz cold. Grade yourself honestly. Let the misses tell you which station of the map to revisit before the trail continues into chapter 5.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club constructs both of its guides — Asha and Esha, the 2 of 5 — through the Guide door. Each Guide overrides annualFee() with the tier’s 20 percent discount. What is the honest report of the two calls and their sum?',
        options: [
          'Each override returns 2,400 × 0.8 = 1,920, and the two discounted fees together sum to 3,840.',
          'Each guide still pays the parent’s 2,400, because super(...) ran first — the sum is 4,800.',
          'The discount applies once, to whichever guide was constructed first, so the sum is 2,400 + 1,920 = 4,320.',
          'Each override returns 1,920, but the sum is 1,920, because both guides share one fee field on the class.',
          'Asha’s override returns 1,920 while Esha’s returns 2,400, because Esha logged fewer kilometres — the sum is 4,320.',
        ],
        answer: 0,
        explain: 'The pinned arithmetic: the override re-prices each guide’s OWN fee. 2,400 × 0.8 = 1,920 for each. The discount sum for the two guides is 1,920 + 1,920 = 3,840. That is option 0. Option 1 confuses construction order with pricing. super(...) first sets the parent fields — but the call runs the Guide override, and the override is the whole point. Option 2 invents a one-time discount. The override is a method. It runs on every guide object, on every call. Option 3 invents a class-level fee. Fees are instance fields, one per object — the ch.3 blueprint law. Option 4 invents a kilometres condition. The discount is the tier’s 20 percent and nothing else; km never enters the override. Remember: the door sets fields. The call runs methods.',
      },
      {
        q: 'The club’s Refundable interface offers the default refundPercent. It returns 100 when the cancellation comes more than seven days before the trek, and 50 otherwise. Three members cancel — one 8 days before, one exactly 7 days before, one 3 days before. What are the three verdicts?',
        options: [
          '100, 100, 50 — the boundary day itself clears the window, so a cancellation seven days out earns the full refund.',
          '50, 50, 100 — the test runs inverted: the later you cancel, the more you are refunded, so three days out earns the full refund.',
          '100, 50, 50 — eight days clears the seven-day window; exactly seven does not, because seven is not more than seven; three does not either.',
          '50, 50, 50 — a default method’s body never runs until a class overrides it, and half is the placeholder verdict until then.',
          '100, 100, 100 — the club’s hierarchy overrides the default to refund in full everywhere, so the window never mattered.',
        ],
        answer: 2,
        explain: 'The pinned verdicts are refundPercent(8) = 100 and refundPercent(3) = 50. The boundary day is one step from the pin. The window is MORE than seven days. So 7 > 7 is false, and day seven answers 50 — option 2 is the honest report. Option 0 treats the boundary as inclusive — the strict inequality’s classic trap. Option 1 inverts the policy’s direction: later cancellations earn less, not more. Option 3 kills the default body, which is exactly backwards. The body runs for every implementor that does not override it — the Java 8 evolution win itself. Option 4 invents an override the question never stated. A default needs no override to run. Say the window in words first: MORE than seven. Then test the days.',
      },
      {
        q: 'The club builds its two shelves — an ArrayList of Trail holding 3 trails and an ArrayList of Member holding 5 members. Each shelf is asked, at runtime, for its class. What is the honest report, and where did each shelf’s type safety live?',
        options: [
          'The two runtime classes differ — the trail shelf remembers Trail and the member shelf remembers Member, because the JVM keeps the type argument as long as the list lives.',
          'Both print java.lang.Object — erasure collapses the class itself down to the bound, and an unbounded shelf erases its whole class to Object.',
          'Both print java.util.ArrayList, and the safety lived in the JVM, which refuses the wrong add at the door with a runtime exception.',
          'Both print java.util.ArrayList of Object — the erased parameter survives inside the class name, printed after it in angle brackets.',
          'Both print java.util.ArrayList — the type argument is erased — and the safety lived entirely in the compiler, which checked every add and inserted the casts; the JVM forgets the parameter and carries Object.',
        ],
        answer: 4,
        explain: 'The erasure verdict is pinned. At runtime both shelves print the same class, java.util.ArrayList. And the two-sided honesty assigns the work. The COMPILER adds the checks and inserts the casts. The JVM forgets the parameter. That is option 4. Option 0 claims the runtime keeps the type argument — the exact opposite of the verdict. Option 1 erases too much. The list’s CLASS survives, and it is the element parameter that drops to Object. Option 2 moves the safety to the JVM. But a wrong add on a parameterized shelf never even compiles, so the runtime never gets the chance to refuse it. Option 3 invents a printed parameter. The runtime class name carries no type argument after it. Compile time is the compiler’s desk. Runtime is the JVM’s floor. This verdict lives on the compiler’s desk.',
      },
      {
        q: 'The club walks its dispatch verdict. A Member variable m holds a newly constructed Guide — the pinned Asha walk. The Guide class overrides annualFee() at the tier’s 20 percent discount. What does the annualFee call through m return, and why?',
        options: [
          '2,400 — the variable’s declared type, Member, decides which method body answers the call.',
          '1,920 — dynamic dispatch consults the actual object on the heap: it is a Guide, so the Guide override answers, whatever the variable’s declared type.',
          '3,840 — one call through one Member variable prices both guides at once, because the override belongs to the class, not to any object.',
          'The call does not compile — a Member variable cannot name a method body that belongs to the Guide subclass.',
          '2,400, with a compiler warning — the parent body runs through the parent variable, and the override is consulted only after an explicit cast to Guide.',
        ],
        answer: 1,
        explain: 'The dispatch verdict is pinned. A Member variable holding a Guide answers the annualFee call with 1,920 — the Guide override. Why? Dynamic dispatch consults the ACTUAL object, never the variable’s declared type. That is option 1. Option 0 hands the decision to the declared type — the trap the verdict exists to refute. Option 2 prices both guides through one call. The override runs on ONE object, and the discount sum 3,840 needs two calls. Option 3 invents a compile error. annualFee is declared in the parent, so the call through a Member variable compiles exactly as written. It would fail only for a Guide-only member, such as a leadCount accessor. Option 4 inverts the override rule. No cast is needed for a parent-declared method, and no such warning exists. Variables have labels. Objects have bodies. Only bodies answer.',
      },
      {
        q: 'This review closes the unit at a doorstep. Which census names chapter 5’s items — what waits on the other side of the trail?',
        options: [
          'Collections in full — the List of Trail handed over to a broader census of maps, sets and the collections framework.',
          'Exceptions, IO and Annotations — but only the checked half: the unchecked debate was settled for good before this book began.',
          'Lambda expressions and inner classes — the functional census extended from one abstract method into behavior carried as data.',
          'Concurrency — the shared static counter made parallel, with threads walking the roster at once.',
          'Exceptions, IO and Annotations — the checked/unchecked debate priced both ways, try-with-resources, the modern IO census, and the annotation wiring layer.',
        ],
        answer: 4,
        explain: 'The doorstep census is pinned. Chapter 5 is “Exceptions, IO and Annotations”. Its items are the checked/unchecked debate priced both ways, try-with-resources, the modern IO census and the annotation wiring layer — option 4. Option 0 names chapter 6’s ground: the collections that receive this unit’s generics. A real door, but the second one down the trail. Option 2 names the functional-census extensions, which this unit’s interfaces opened but which are not this doorstep’s census. Option 3 invents a concurrency chapter the book has not announced. Option 1 keeps the title but erases the debate. Pricing the checked half while deleting the unchecked half is exactly the one-sided reading chapter 5 exists to refuse. A doorstep is for reading the price tag, not for arguing with it.',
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
            q: 'The club constructs its two guides through the Guide door. Recite the pinned chain walk for Asha — the call taking name Asha, age 34, city Pune, fee 2,400 and km 412. Name what super receives, what the Guide body adds, and the order the two bodies run.',
            solution: [
              'Take the door as the census reads it. The Guide constructor takes the five facts — name Asha, age 34, city Pune, fee 2,400, km 412. Its FIRST move is the handoff up the bloodline.',
              'So, super receives all six parent facts, with the tier letter inserted by the door itself: name Asha, age 34, city Pune, tier letter G, fee 2,400 and km 412. The parent fields are set before anything else happens.',
              'Now, the parent body finishes first — the ch.3 ladder walked inside the parent. Only then does the Guide body run, adding its own field: leadCount 3.',
              'Check the order against the law. Super first, child second. The parent’s fields are set before the child body runs — which is exactly why the child body can rely on them.',
              'Hence the chain in one breath. The Guide door hands five facts up. super inserts the letter G and sets the six parent fields. The Guide body then adds leadCount 3 — the pinned walk.',
            ],
            answer: 'super first — the six parent facts, tier G included — then the Guide body adds leadCount 3.',
          },
          {
            q: 'Name the club’s two interfaces and the promise each carries. State the implicit modifiers every interface field carries, and give the club’s own witness constant.',
            solution: [
              'Take the census. The club wrote TWO contracts — Permitted and Refundable.',
              'So, Permitted carries the leadership promise — the single abstract method canLead(), returning a boolean. Refundable carries the refund policy as a default method.',
              'Now, the constant law. Interface fields are implicitly public static final. A contract can describe promises but never carry state, so what looks like a field is a constant.',
              'Check the witness. The club’s MAX_SEATS = 24 is declared in the contract. It is public static final whether or not the words are written.',
              'Hence two interfaces — one abstract promise, one default policy — and every field a constant. MAX_SEATS 24 is the pinned witness.',
            ],
            answer: 'Permitted — canLead(); Refundable — the refund policy with its default; fields implicitly public static final — MAX_SEATS = 24.',
          },
          {
            q: 'The club builds an ArrayList of Trail holding 3 trails and an ArrayList of Member holding 5 members. State what the compiler knows about each. What happens when a Member is added to the trail shelf? And what does each shelf print when asked at runtime for its class?',
            solution: [
              'Take the two shelves as the compiler sees them. One carries Trail objects — 3 of them: Kalsubai, Harishchandragad and Rajgad. The other carries Member objects, all 5 of the roster.',
              'So, the compiler knows the difference, and the wrong add never compiles. Adding a Member to the trail shelf is refused at the line, and the error names the type.',
              'Now, the runtime question. Asked for its class, EACH shelf answers java.util.ArrayList. The type argument is erased. The JVM never sees the Trail-ness or the Member-ness.',
              'Check the two-sided honesty. The COMPILER added the checks and inserts the cast at each read boundary. The JVM forgot the parameter — the erased class carries Object.',
              'Hence the census. Two distinct types at compile time. One erased class at runtime — java.util.ArrayList both. And the safety lived entirely in the compiler.',
            ],
            answer: 'The compiler knows Trail from Member; the wrong add is a compile-time refusal; both shelves print java.util.ArrayList at runtime.',
          },
          {
            q: 'Both guides renew through the overridden annualFee. State the discount, the fee each guide pays, and the discount sum for the two. Then say what the same call returns for Bala, an ordinary trekker, through a Member variable.',
            solution: [
              'Take the override. The Guide re-prices the parent contract at a 20 percent discount — the tier’s privilege.',
              'So, each guide’s parent fee is 2,400 — the tier-G roster price. The discount computes 2,400 × 0.8 = 1,920 for each. Asha and Esha both.',
              'Now, the sum. 1,920 + 1,920 = 3,840 — the pinned discount census for the club’s two guides.',
              'Check Bala. He is an ordinary trekker, and no Guide override applies to his object. So through a Member variable his annualFee answers the parent’s body — his own fee of 1,800.',
              'Hence the dispatch census in one line. Guides at 1,920 each, for the sum 3,840. The trekker at his roster fee — Bala 1,800. The actual object deciding every call.',
            ],
            answer: '20 percent off: 1,920 each, sum 3,840 — while Bala’s call answers 1,800, the trekker fee.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The diamond: a class implements two interfaces that BOTH offer a default refundPercent. State what the compiler refuses, and why. Give the two honest resolutions. Then price the resolved policy at 8 days and at 3 days.',
            solution: [
              'Take the shape. Two interfaces both carry a default refundPercent. The implementing class sits at the bottom vertex of a diamond, inheriting two bodies for one signature.',
              'So, the compiler refuses the ambiguity outright. The class MUST override the method itself, or the program does not compile. A diamond of defaults is never resolved silently.',
              'Now, resolution one. The class writes its own body, picking whichever policy it wants. The class decides.',
              'Check resolution two. The class delegates to one parent explicitly — Refundable.super.refundPercent — naming the interface whose default it wants.',
              'Hence the pricing on the club’s policy, either way. At 8 days the verdict is 100 — the full refund. At 3 days it is 50 — the half. The pinned windows ride through the resolution unchanged.',
            ],
            answer: 'The compiler refuses the ambiguity — the class must override, either picking a body or delegating through the interface’s own name; the policy answers 100 at 8 days, 50 at 3.',
          },
          {
            q: 'A trainee shelves trails the 2004 way — List raw = new ArrayList(); — and adds a trail and, by accident, a member. State what the compiler says, what each add does, and what every read now needs. Then name the repair.',
            solution: [
              'Take the declaration as the compiler sees it. The raw form uses the pre-generics spelling. So the shelf carries Object, and the compiler has lost the Trail story.',
              'So, the compiler speaks a WARNING, not an error. The raw form compiles, flagged. The pre-generics 2004 form is kept alive for the old world’s code.',
              'Now, every add is accepted. The trail goes in, and the accidental member goes in too. The door is unguarded, because there is no type argument to check against.',
              'Check every read. The erased get returns Object, so each read needs a hand-written cast. The member-shaped element surfaces its ClassCastException only when THAT element is read — far from the crime.',
              'Hence the repair. The parameterized form — a List of Trail. It hands the whole burden back to the compiler: the wrong add refused at the line, the reads cast-free.',
            ],
            answer: 'Compiles with a warning; every add accepted; every read needs a cast — repair: the parameterized List of Trail.',
          },
          {
            q: 'The abstract Trip census. State what abstract class Trip declares, what each subclass computes, and the census total. Then say why Trip itself can never be born.',
            solution: [
              'Take the declaration. abstract class Trip declares an abstract cost — a shape without a body — alongside whatever state every trip shares.',
              'So, DayTrip fills the shape with fee × seats. The Kalsubai day trip computes 500 × 12 = 6,000.',
              'Now, Expedition fills it with fee × seats plus the 2,500 base. The Harishchandragad expedition computes 450 × 10 + 2,500 = 7,000.',
              'Check the census. 6,000 + 7,000 = 13,000 — the two trips the unit priced.',
              'Hence why Trip cannot be born. Abstract means shape without body. Instantiation is refused at the door, and only the filled children, DayTrip and Expedition, exist.',
            ],
            answer: 'The abstract cost; DayTrip 500 × 12 = 6,000; Expedition 450 × 10 + 2,500 = 7,000; the census 13,000; Trip itself refuses instantiation.',
          },
          {
            q: 'The functional and sealed censuses together. What makes an interface functional? What does the verifying annotation do, and what are the standing examples? Then what does the sealed gate refuse, and when?',
            solution: [
              'Take the functional census first. An interface is functional when it carries exactly ONE abstract method — one promise, ready to be carried as behavior.',
              'So, the standing examples are Runnable, Comparator and the club’s own Permitted. Each has one abstract method and no more.',
              'Now, the verifying annotation. @FunctionalInterface asks the compiler to check the census. A second abstract method becomes a compile error — caught rather than discovered.',
              'Check the sealed gate. sealed interface Permitted permits Guide, Trekker. The subtypes are enumerated at the declaration — Java 17’s census of subtypes.',
              'Hence what it refuses, and when. Any implementor outside the permits list. The surprise subclass is a COMPILE-time error, never a runtime surprise.',
            ],
            answer: 'Functional: exactly one abstract method — Runnable, Comparator, Permitted — verified by @FunctionalInterface. Sealed: permits Guide, Trekker; the unlisted subclass is a compile-time refusal.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Predict-the-output, the full walk. A Member class declares a static block that prints roster boot. It declares a static counter at 0. Its constructor increments the counter and prints the member’s name and tier. A Guide subclass calls super first and then prints guide followed by the counter. The main method constructs the two guides — Asha and Esha, the pinned facts — and then prints the counter. Write every printed line in order.',
            solution: [
              'Take the static rung first. The class loads before any birth. So the static block prints roster boot — once, and never again.',
              'So, birth one walks the parent’s body first. super(...) runs to completion, the counter climbs 0 → 1, and the parent prints Asha G.',
              'Now, the Guide body runs second — only after super has returned. So the counter already includes this birth, and it prints guide 1.',
              'Check birth two on the same rails. The static block does NOT run again — once per class. The counter climbs 1 → 2, and the lines are Esha G, then guide 2.',
              'Now, the final print. The counter is class-level and shared, so it prints 2.',
              'Hence six lines in order: roster boot, Asha G, guide 1, Esha G, guide 2, 2. The chain order and the shared counter, audited in one program and walked below.',
            ],
            answer: 'roster boot · Asha G · guide 1 · Esha G · guide 2 · 2 — six lines, every number pinned.',
            figures: [
              {
                caption: 'The predict-the-output trace: the constructor-order chain with the static counter walked to its verdict — class load printing roster boot once; each birth running super’s body first (Asha G, Esha G) and the Guide body second (guide 1, guide 2); the final print reading the one shared counter, 2.',
                svg: jav4RTraceSvg(),
              },
            ],
          },
          {
            q: 'The find-the-bug triple audit. A Guide override whose name is mistyped — annualfee with a lowercase f — and written without @Override. A class implementing two interfaces that both default refundPercent, overriding neither. A raw shelf of trails. Name each bug, its symptom, and its repair.',
            solution: [
              'Take the typo first. The mistyped name does not match the parent’s signature. So it is NOT an override — it is a silent new method.',
              'So, the symptom. Without @Override the compiler says nothing, and the dispatch verdict breaks. A Member variable’s annualFee now answers the parent’s 2,400, not the Guide’s 1,920.',
              'Now, the repair. Add @Override, and the typo becomes a compile error. The annotation asks the compiler to verify — and verification is exactly what the typo survived without.',
              'Check the diamond bug. Two defaults for one signature and no override — the compiler refuses the ambiguity outright, so nothing runs. The repair is the class overriding refundPercent: picking a body or delegating through the interface’s own name.',
              'Now, the raw bug. The 2004 form compiles with a warning, accepts every add, and needs a hand-written cast on every read. The ClassCastException waits for the read. The repair is the parameterized List of Trail.',
              'Hence three bugs, three repairs. @Override to verify the override. The override — or the delegation — to resolve the diamond. The type argument to re-arm the compiler.',
            ],
            answer: 'The typo: a silent new method, dispatch answers 2,400 — repair @Override. The diamond: refused at compile — repair the override or the delegation. The raw type: warning, unguarded adds, cast reads — repair the parameterized form.',
          },
          {
            q: 'Audit the unit’s three exam shapes. Name each shape, the standing trap it plants from THIS unit, and the strategy that wins it. Then run one line of each strategy on the unit’s own numbers.',
            solution: [
              'Take the shapes as the unit taught them. Predict-the-output. Find-the-bug. Recognition trivia. The plate below carries all three.',
              'So, predict-the-output is won by walking every line. The standing traps are the constructor order with super and a static counter (roster boot once, then Asha G, guide 1, Esha G, guide 2, then 2), the dispatch through a parent variable (1,920, not 2,400), and the default method’s verdict (100 at eight days, 50 at three).',
              'Now, find-the-bug is won by naming the law each line relies on, then checking it. This unit’s plants are the override typo without @Override, the missing diamond override, and the raw type with its warning.',
              'Check recognition trivia, won by reciting the census and then matching. Override versus overload turns on the signature — the same signature re-prices, a different one adds a door. And PECS turns on direction — extends reads, super writes.',
              'Hence the audit. Three shapes, three strategies. Walk every line. Name the law. Recite then match. Every trap is pinned to a number the unit already printed.',
            ],
            answer: 'Predict: walk every line · find-the-bug: name the law · trivia: recite then match — witnessed by the counter 2, the dispatch 1,920, and the refunds 100 and 50.',
            figures: [
              {
                caption: 'The exam-craft plate: the three question shapes — predict the output (walk the chain rung by rung), find the bug (name the law each line relies on), and recognition trivia (recite the census, then match) — each with this unit’s standing traps.',
                svg: jav4RCraftSvg(),
              },
            ],
          },
          {
            q: 'Stand on the doorstep and audit the handover. Name chapter 5’s census. Match each item to a unit root it grows from. Then trace the shape of the first item on one club example.',
            solution: [
              'Take the census as pinned. Chapter 5 is Exceptions, IO and Annotations. Its items: the checked/unchecked debate priced both ways, try-with-resources, the modern IO census, and the annotation wiring layer.',
              'So, the debate grows from the compiler’s refusals this unit kept meeting. The override typo refused. The diamond refused. The wrong add refused. The unlisted subclass refused at the sealed gate. Chapter 5 prices the SAME question for failure: catch it, or declare it.',
              'Now, try-with-resources grows from the constructor chain’s honesty. Birth, work, and a close that must happen however the block exits. The resource declares itself in the try header and closes itself at the end.',
              'Check the annotation layer. The club already asked the compiler to verify with @Override and @FunctionalInterface. Chapter 5 opens the wiring behind both, letting the club write its own.',
              'Hence the handover. The chain (4.1) → the contracts (4.2) → the type parameters (4.3) → failure, files and wiring (chapter 5). The trail continues, with the ch.1 bet’s verdict waiting at the first door.',
            ],
            answer: 'Exceptions, IO and Annotations — the debate, try-with-resources, the IO census, the annotation layer — grown from the compiler’s refusals, the chain’s honesty, the ledgers’ carriers and the annotations already met.',
          },
        ],
      },
    ],
  },
]

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 4.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson4R: Lesson = {
  id: 'jav-unit-4-completion-review',
  number: '4.R',
  title: 'Unit 4 Completion Review',
  concepts: [
    'the unit census: the chain (super first, the Guide discount 1,920 both — sum 3,840; the dispatch verdict; the abstract Trip census DayTrip 6,000 / Expedition 7,000 — 13,000), the contracts (2 interfaces, refundPercent(8) = 100 and (3) = 50, the diamond of defaults must be overridden, the functional census, sealed permits, MAX_SEATS 24), the type parameters (the compiler checks + the JVM forgets, the raw-type warning, the PECS census, the generic method, the heap pollution)',
    'the concept map walked edge by edge: class → extends (one bloodline, the parent rungs) → overriding (same signature) → dispatch (the actual object decides) → the abstract shape → the interfaces (many contracts, defaults) → the diamond resolved → the sealed gate → the type parameters (the compiler’s checks) → the erasure (the JVM’s forgetting)',
    'the exam craft: the predict-the-output (the constructor order with super and a static counter; the dispatch through a parent variable; the default method’s verdict), the find-the-bug (the override typo without @Override; the missing diamond override; the raw type), the recognition trivia (override vs overload; PECS) — the OCA/OCP registers named',
    'the week plan: one seat per day (3 days), the map redrawn, the doorstep on day 5',
    'the doorstep: ch.5 Exceptions, IO and Annotations — the checked/unchecked debate priced both ways, try-with-resources, the modern IO census, the annotation wiring layer',
  ],
  objectives: [
    'recite the unit census seat by seat, calling every pinned number by name (3,840; 6,000; 7,000; 13,000; 100/50; 24)',
    'walk the concept map and say each edge’s law in your own words',
    'solve the three exam question shapes cold, with no notes (predict, find-the-bug, recognition)',
    'state the erasure verdict in one breath, both sides of its honesty included',
    'say what chapter 5 adds to the platform (the robustness machinery — failure, files and wiring)',
  ],
  prerequisites: [
    'jav-constructor-chain-traced',
    'jav-interfaces-default-methods',
    'jav-generics-type-erasure',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks4Ra, ...blocks4Rb, ...blocks4Rc],
}

