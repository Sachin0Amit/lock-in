import type { Block } from '../../../src/data/library/types'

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
    text: 'The map’s first edge runs class → extends. A class is a blueprint — chapter 3’s census — and extends opens ONE bloodline: the child inherits the parent’s fields and methods, the private fields included but not directly reachable, so the Guide carries the member census without rewriting it. The bloodline’s first law is the parent rungs: the child constructor’s first move is super(...), handing the arguments up, so the parent’s fields are set before the child’s body runs — the ch.3 ladder extended upward. The second edge runs extends → overriding: the parent’s promise may be re-priced, but only under the SAME signature — annualFee with the same empty parameter list — while a different signature re-prices nothing and only adds a new door, an overload. @Override guards the edge: it asks the compiler to verify the signature truly matches, turning a typo into a compile error.',
  },
  {
    kind: 'para',
    text: 'The third edge runs overriding → dispatch, and it is the unit’s first emblem. A parent variable may name a child object — a Member variable holding a Guide — and when the call goes out, the ACTUAL object decides which body answers: the annualFee call returns 1,920, the Guide override, never the parent’s 2,400. This is dynamic dispatch, and it is why the abstract shape works at all: abstract class Trip declares cost without a body, instantiation refused, and each child fills the shape its own way — DayTrip at 500 × 12 = 6,000, Expedition at 450 × 10 + 2,500 = 7,000 — while one variable of type Trip carries either, dispatching every call to the actual trip on the heap. The fourth edge, dispatch → the abstract shape, closes the loop: the promise is declared in the parent, and the body is chosen by the object.',
  },
  {
    kind: 'para',
    text: 'The fifth edge crosses from the bloodline to the contracts: the interfaces. One extends clause is all Java allows, but implements may be plural — class Guide extends Member implements Permitted, Refundable — many contracts on one bloodline, the ch.1 bet cashed in code. The contracts carry no state; their methods are implicitly public abstract, their fields implicitly public static final — MAX_SEATS = 24, a constant whether or not the words are written — and since Java 8 they may carry default bodies, the evolution solution that lets a published interface grow without breaking its implementors. But two interfaces both defaulting one signature form the diamond of defaults, the sixth edge: the class MUST override — picking a body or delegating through the interface’s own name — or the compiler refuses the ambiguity. The seventh edge closes the census of subtypes: the sealed gate — sealed interface Permitted permits Guide, Trekker — the subtypes enumerated at the declaration, the surprise subclass refused at compile time.',
  },
  {
    kind: 'para',
    text: 'The eighth edge crosses from types to type parameters: the shelf that says what it carries. An ArrayList of Trail holds 3 trails — Kalsubai, Harishchandragad, Rajgad; an ArrayList of Member holds all 5; the compiler knows the difference and refuses the wrong add at the line. The ninth edge is the two-sided honesty: the compiler checks, and the JVM forgets. Asked at runtime, both shelves name java.util.ArrayList — the type argument is erased, the erased class carries Object, and the compiler inserts the cast at each read boundary. The raw form keeps the pre-generics 2004 door open, with a warning; PECS directs the wildcards by direction — extends reads, super writes; the generic method declares its own type parameter before the return type; and the heap pollution names the lying cast that stores a ClassCastException for a later, unrelated read. The map ends where the unit ends: at the compiler’s desk, where every check happened, and on the heap, where the object — never the variable — answered every call.',
  },
  {
    kind: 'table',
    caption: 'The concept map redrawn as a table — the law each seat taught, with its pinned witness.',
    head: ['Seat', 'The law it taught', 'The pinned witness'],
    rows: [
      ['4.1', 'A child is born through its parent first — super’s rungs, the override’s signature, and the object’s dispatch; the abstract shape declares, the child fills', 'super first · leadCount 3 · 1,920 both guides · the discount sum 3,840 · dispatch 1,920 not 2,400 · DayTrip 6,000 / Expedition 7,000 · the trip census 13,000'],
      ['4.2', 'One bloodline, many contracts — defaults for evolution, the diamond resolved explicitly, the functional census verified, the subtypes enumerated', '2 interfaces · refundPercent(8) = 100 / (3) = 50 · the diamond must be overridden · one abstract method · sealed permits Guide, Trekker · MAX_SEATS = 24'],
      ['4.3', 'The compiler checks what the shelf carries, and the JVM forgets it — the two-sided honesty, with the wildcards directed and the raw form warned', '3 trails · 5 members · both java.util.ArrayList at runtime · the 2004 raw warning · PECS · the generic method · the heap pollution'],
      ['4.R', 'The spine holds, and the trail continues into failure, files and wiring', 'the census recited · the map redrawn · the craft drilled · the doorstep named'],
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The spine, as one law',
    text: 'Every lesson of unit 4 reduces to one question: WHO enforces the type’s promise, and WHEN? The chain enforces it at birth — super first. Dispatch enforces it at the call — the actual object answers. The interface enforces it at the contract — the class must keep it, and the diamond must be resolved. Generics enforce it at the compile — then honestly forget it at runtime. Prove it on any witness: the 1,920 fee is the promise re-priced, the 100-or-50 refund is the promise carried by default, and the erased class is the promise kept where only the compiler could keep it. When an exam question looks unfamiliar, ask who enforces the promise — the answer places the question on the map.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The contract’s two birthdays',
    text: 'The interface has two birthdays in the Java timeline, and both are pinned. In 2014, Java 8 shipped the default method — the evolution problem solved, a published interface finally allowed to grow without breaking every implementor, at the price of the diamond that must now be resolved. In Java 17, the sealed gate shipped the other direction: not growth but closure — the subtypes enumerated at the declaration, permits Guide and Trekker, the surprise implementor refused before the program ever runs. Between the two birthdays the contract learned to evolve AND to close, and the club’s two contracts carry one each: Refundable the default, Permitted the permits list.',
  },
  {
    kind: 'para',
    text: 'The map is also the exam. A predict-the-output question is the map walked in time — the chain edge printed line by line, the dispatch edge answered at the call, the default edge priced at the boundary. A find-the-bug question is the map with one edge cut — the override edge severed by a typo, the diamond edge left unresolved, the type-parameter edge unguarded by the raw form. And the recognition questions simply ask you to name an edge: override or overload, extends or super. This is why the review walks the map before the craft: the strategies that follow are all one strategy — find the edge, and check its law.',
  },
  {
    kind: 'heading',
    text: 'The Exam Craft — the Unit’s Question Shapes',
  },
  {
    kind: 'para',
    text: 'This unit’s exams ask in three shapes. The **predict-the-output** question prints a program and demands its exact output; this unit’s signatures are the constructor order with super and a static counter, the dispatch through a parent variable, and the default method’s verdict. The **find-the-bug** question plants one broken law — the override typo without @Override, the missing diamond override, the raw type — and asks you to name it and repair it. The **recognition trivia** question hands you a line and asks you to classify it — override versus overload on the signature, extends versus super on the direction. The OCA and OCP registers ask exactly these shapes — the constructor-order predictions, the default-method diamond, the erasure and raw-type trivia — and the AP CS A inheritance units ride the same rails. Three worked chains follow, one per shape, each taken cold.',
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
    title: 'Illustration 2. Walk a dispatch predict-the-output cold',
    steps: [
      'Take the question cold, the way an exam room demands: one line constructs the Guide with Esha’s five facts — name Esha, age 31, city Delhi, fee 2,400, km 301 — and assigns it to a Member variable; a second constructs Bala, an ordinary trekker, with his five facts; two calls then print the annual fee through each variable. Predict both lines before reading on.',
      'So, the first call: the variable’s declared type is Member, but the ACTUAL object on the heap is a Guide — dynamic dispatch consults the object, so the Guide override answers: 2,400 × 0.8 = 1,920.',
      'Now, the second call: Bala’s object is an ordinary Member — no Guide override exists for it — so the parent’s body answers with his own fee: 1,800.',
      'Check the trap the distractors are built from: the declared type never answers anything — only an object can. The parent body is reachable, but only through an object that IS a plain Member, which is exactly what Bala’s is.',
      'Hence the two printed lines: 1,920, then 1,800 — the dispatch verdict and the honest default in one program. It is the object, never the variable, that decides.',
    ],
    answer: '1,920 — the Guide override answering through the Member variable — then 1,800 — Bala’s own fee from the parent body. The actual object decides both calls.',
  },
  {
    kind: 'para',
    text: 'The find-the-bug shape is won by naming laws, not by staring at characters. This unit planted three bugs worth knowing cold, and all three appeared in the seat lessons: the override typo without @Override — a mistyped name that compiles as a silent new method while dispatch quietly answers the parent price; the missing diamond override — two interfaces both defaulting one signature, the class overriding neither, and the compiler refusing the ambiguity outright; and the raw type — the 2004 form that compiles with a warning, accepts every add, and needs a hand-written cast on every read. Each is a broken verification with a one-line repair, and the exam asks for both: the name of the law and the fix. Illustration 3 audits all three in one chain.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Find the bug — three one-line audits',
    steps: [
      'Take the three standing plants one at a time: a Guide override mistyped — annualfee with a lowercase f — and written without @Override; a class implementing two interfaces that BOTH default refundPercent, overriding neither; and a raw shelf of trails, the 2004 form.',
      'So, the first audit names the law: an override must match the parent’s signature exactly — the typo does not, so it is a silent NEW method, and the dispatch verdict breaks: a Member variable’s annualFee now answers the parent’s 2,400, not the Guide’s 1,920. The repair is @Override — the annotation asks the compiler to verify, and the typo becomes a compile error.',
      'Now, the second audit names the diamond: two defaults for one signature and no override — the compiler refuses the ambiguity outright, and the program does not compile. The repair is the override itself — the class picks a body or delegates through the interface’s own name, Refundable.super.refundPercent.',
      'Check the third audit names the raw form: the unparameterized shelf compiles with a WARNING, accepts every add — trail or member alike — and needs a hand-written cast on every read, with the ClassCastException deferred to whichever read meets the wrong element. The repair is the parameterized form, which hands the checks back to the compiler and the casts back to its insertion.',
      'Hence the pattern across all three: each bug is a broken verification — the unverified override, the unresolved diamond, the unguarded shelf — and find-the-bug questions are won by naming which law each line relies on, then checking it.',
    ],
    answer: 'The typo: @Override to verify — otherwise the parent’s 2,400 answers. The diamond: the override or delegation, or nothing compiles. The raw type: the parameterized form — three plants, three repairs.',
  },
  {
    kind: 'para',
    text: 'The recognition trivia shape is the fastest points in the unit if the censuses are yours, and the slowest if they are not. Two classifications dominate. Override versus overload turns on the signature alone — the same name with the same parameter list re-prices the parent’s promise; a different parameter list is a new door, whatever the name. And PECS turns on direction — a producer-side extends wildcard reads, so one method accepts a List of DayTrip and a List of Expedition alike; a consumer-side super wildcard writes. The sealed permits list and the functional census round out the register’s trivia: Java 17’s enumerated subtypes, and the one-abstract-method census with its verifying annotation. Illustration 4 runs the two standing classifications at exam speed.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. Recognition trivia — the two standing censuses',
    steps: [
      'Take the two standing trivia shapes: override versus overload, and PECS.',
      'So, the first census turns on the SIGNATURE: the Guide’s annualFee — the same name and the same empty parameter list as the parent’s — re-prices the contract, an override; a variant taking a boolean early-renewal flag would carry a DIFFERENT signature — a new door in the census, an overload. The exam shows one method and asks which it is: compare the parameter lists, nothing else.',
      'Now, the second census turns on direction: PECS — Producer Extends, Consumer Super. A producer-side wildcard with extends READS: one method may be handed a List of DayTrip and a List of Expedition alike, because both produce Trip objects out. A consumer-side wildcard with super WRITES: the method puts DayTrip objects in.',
      'Check the mnemonic against the club’s own numbers: the shelf of 3 Trail objects is a producer when a method only reads trails out of it, and the ledger that collects DayTrip bookings is a consumer when the method only writes them in — read out, write in, extends and super respectively.',
      'Hence the two censuses: the signature decides override versus overload, and the direction decides extends versus super — both recited, not reasoned out, which is what makes them the fastest points in the register.',
    ],
    answer: 'Same signature — override; different — overload. Extends reads, super writes — Producer Extends, Consumer Super.',
  },
  {
    kind: 'para',
    text: 'The craft closes with a drilling order, because the shapes are not equally perishable. Recite the three shapes and their standing traps first — the counter walk, the parent-variable dispatch, the boundary default; the typo, the diamond, the raw form; the signature census and the direction census. Then run each exam snippet once by hand, on paper, predicting every line before reading the note — the six-line constructor walk and the three-line refund walk both fit on an index card. Then close the book and redraw the map. The shapes will hold for a week; the laws they drill are meant for the career.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why exams love the parent variable',
    text: 'The sharpest dispatch question in the OCA register hands you a parent variable naming a child object and asks which method body runs. The answer is always the ACTUAL object’s — a Member variable holding a Guide answers 1,920 — but the distractors are built from the variable’s declared type, the parent’s body, or an invented compile error. If a question ever shows a parent variable, mark the object on the heap first, then answer. The same discipline wins the erasure questions: mark which side is asking — the compiler or the runtime — and half the options delete themselves.',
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
    text: 'The unit closes better than it opens if the closing is scheduled. The week plan gives each content seat one day, then gives the review two. Day 1 recites the chain — super first, the Guide discount 1,920 on both guides for the sum 3,840, the dispatch verdict, and the abstract Trip census at 6,000 and 7,000, totalling 13,000. Day 2 drills the contracts — the two interfaces, the refund verdicts 100 and 50, the diamond that must be overridden, the functional census, and the sealed permits list. Day 3 walks the type parameters — the erasure verdict with both shelves printing java.util.ArrayList, the raw form’s warning, PECS, and the generic method. Day 4 is the honest test: redraw the concept map from memory — three stations and the two emblems — and check it against the figure; the witness that will not come back is the lesson to reopen. Day 5 stands on the doorstep and reads chapter 5’s census before crossing.',
  },
  {
    kind: 'figure',
    caption: 'The week plan: one content seat per day for three days — the chain, the contracts, the type parameters — then day 4 redraws the concept map from memory (three stations, two emblems) and day 5 stands on the doorstep; the banner marks chapter 5 “Exceptions, IO and Annotations” with its census.',
    svg: jav4RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'The redraw is not decoration; it is the review’s one real examination. A census recited from the page feels like knowledge and tests like a slogan; a map redrawn from memory shows exactly which station is weak. Retrieval practice — pulling knowledge out rather than pushing it in again — is what turns a unit from visited to owned, and the redraw is its cheapest honest form. When the map comes back whole — the chain’s station with the discount sum 3,840, the contracts’ station with MAX_SEATS 24 and the sealed permits list, the type parameters’ station with the erased class — the unit is done, and the trail keeps going: chapter 5 waits on the other side, and its census is priced below.',
  },
]
