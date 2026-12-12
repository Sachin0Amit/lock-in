import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE UNIT CONCEPT MAP: the three seats as stations   */
/* on one trail (the chain → the contracts → the type parameters),     */
/* with the dispatch arrow and the erasure plate drawn as the unit’s   */
/* two emblems.                                                        */
/* ------------------------------------------------------------------ */

function jav4RMapSvg(): string {
  const stations = [
    {
      chip: '4.1', title: 'The Chain',
      law1: 'super first — the parent rungs run', law2: 'the Guide discount: 20 percent',
      w1: '2 of 5 guides · 1,920 each · sum 3,840', w2: 'Trip census 6,000 + 7,000 = 13,000'
    },
    {
      chip: '4.2', title: 'The Contracts',
      law1: 'one bloodline, many contracts', law2: 'the diamond must be overridden',
      w1: '2 interfaces · refund 100 / 50', w2: 'MAX_SEATS 24 · permits Guide, Trekker'
    },
    {
      chip: '4.3', title: 'The Type Parameters',
      law1: 'the compiler checks, the JVM forgets', law2: 'PECS — extends reads, super writes',
      w1: '3 trails · 5 members · both ArrayList', w2: 'the raw warning · the generic method'
    }
  ]
  const xs = [36, 368, 700]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 1092 336" role="img" aria-label="Unit 4 concept map: three stations on one trail. Station 4.1 The Chain: super first, the parent rungs run; the Guide discount 20 percent; witnesses 2 of 5 guides, 1,920 each, discount sum 3,840; the trip census 6,000 plus 7,000 equals 13,000. Station 4.2 The Contracts: one bloodline, many contracts; the diamond must be overridden; witnesses 2 interfaces, refund 100 or 50; MAX_SEATS 24, permits Guide and Trekker. Station 4.3 The Type Parameters: the compiler checks, the JVM forgets; PECS, extends reads, super writes; witnesses 3 trails, 5 members, both ArrayList; the raw warning and the generic method. Below the trail, the unit's two emblems: the dispatch arrow — the variable says Member, the object is a Guide, annualFee answers 1,920, not the parent 2,400; and the erasure plate — compile time, two types checked, Trail versus Member; runtime, one erased class java.util.ArrayList; the compiler inserts the casts while the JVM forgets.">`)
  parts.push(`<defs><marker id="jav4RMapArr" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<g font-family="ui-sans-serif, system-ui, sans-serif">`)
  parts.push(`<text x="36" y="44" font-size="12" fill="#64748b">the unit spine — the roster grows its type machinery</text>`)
  parts.push(`<text x="986" y="118" font-size="12" fill="#64748b">to ch.5</text>`)
  parts.push(`<line x1="16" y1="130" x2="30" y2="130" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<circle cx="24" cy="130" r="3" fill="#94a3b8"/>`)
  parts.push(`<line x1="968" y1="130" x2="1040" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav4RMapArr)"/>`)
  for (let i = 0; i < 2; i++) {
    const x1 = xs[i] + 264 + 4
    const x2 = xs[i + 1] - 4
    parts.push(`<line x1="${x1}" y1="130" x2="${x2}" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav4RMapArr)"/>`)
  }
  xs.forEach((x, i) => {
    const st = stations[i]
    parts.push(`<rect x="${x}" y="64" width="264" height="118" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
    parts.push(`<rect x="${x + 10}" y="72" width="44" height="18" rx="5" fill="#2563eb"/>`)
    parts.push(`<text x="${x + 32}" y="85" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${st.chip}</text>`)
    parts.push(`<text x="${x + 62}" y="86" font-size="13" fill="#1e293b" font-weight="700">${st.title}</text>`)
    parts.push(`<text x="${x + 10}" y="112" font-size="12" fill="#334155">${st.law1}</text>`)
    parts.push(`<text x="${x + 10}" y="129" font-size="12" fill="#334155">${st.law2}</text>`)
    parts.push(`<line x1="${x + 10}" y1="140" x2="${x + 254}" y2="140" stroke="#94a3b8" stroke-width="1"/>`)
    parts.push(`<text x="${x + 10}" y="158" font-size="12" fill="#2563eb">${st.w1}</text>`)
    parts.push(`<text x="${x + 10}" y="173" font-size="12" fill="#059669">${st.w2}</text>`)
  })
  // dashed connectors: station 1 down to the dispatch emblem, station 3 down to the erasure emblem
  parts.push(`<line x1="168" y1="182" x2="292" y2="216" stroke="#94a3b8" stroke-width="1.0" stroke-dasharray="4 3"/>`)
  parts.push(`<line x1="832" y1="182" x2="814" y2="216" stroke="#94a3b8" stroke-width="1.0" stroke-dasharray="4 3"/>`)
  // emblem 1 — the dispatch arrow
  parts.push(`<rect x="36" y="216" width="512" height="112" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="56" y="240" font-size="13" fill="#2563eb" font-weight="700">emblem 1 — the dispatch arrow</text>`)
  parts.push(`<rect x="56" y="254" width="156" height="26" rx="5" fill="#ffffff" stroke="#64748b" stroke-width="1.0"/>`)
  parts.push(`<text x="134" y="271" font-size="12" fill="#1e293b" text-anchor="middle">the variable: Member m</text>`)
  parts.push(`<line x1="216" y1="267" x2="252" y2="267" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav4RMapArr)"/>`)
  parts.push(`<rect x="260" y="254" width="172" height="26" rx="5" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="346" y="271" font-size="12" fill="#1e293b" text-anchor="middle">the object: a Guide</text>`)
  parts.push(`<text x="56" y="300" font-size="12" fill="#334155">annualFee() answers 1,920 — the Guide override</text>`)
  parts.push(`<text x="56" y="318" font-size="12" fill="#334155">not the parent 2,400 — the actual object decides</text>`)
  // emblem 2 — the erasure plate
  parts.push(`<rect x="572" y="216" width="484" height="112" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="592" y="240" font-size="13" fill="#7c3aed" font-weight="700">emblem 2 — the erasure plate</text>`)
  parts.push(`<text x="592" y="264" font-size="12" fill="#334155">compile time — two types checked: Trail vs Member</text>`)
  parts.push(`<text x="592" y="284" font-size="12" fill="#dc2626">runtime — one erased class: java.util.ArrayList</text>`)
  parts.push(`<text x="592" y="304" font-size="12" fill="#334155">the compiler inserts the casts · the JVM forgets</text>`)
  parts.push(`</g></svg>`)
  return parts.join('')
}

export const blocks4Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The Unit Census — Four Lessons, One Arc',
  },
  {
    kind: 'para',
    text: 'Unit 4 is complete: three content lessons plus this review make four, and together they walk one arc — the roster grew its type machinery. Lesson 4.1 traced the CHAIN: the class Guide extends Member, the child constructor hands its arguments up through super(...) FIRST, and the re-priced override answers on dispatch. Lesson 4.2 wrote the CONTRACTS: two interfaces — the club’s own Permitted and Refundable — with defaults, a diamond that must be resolved, a functional census and a sealed gate. Lesson 4.3 opened the TYPE PARAMETERS: the compiler checks, the JVM forgets — the type-erasure honesty that closes the unit. This review recites that census, walks the concept map edge by edge, drills the exam craft, and ends at the doorstep of chapter 5.',
  },
  {
    kind: 'para',
    text: 'The review runs in four moves, and the order is the pedagogy. First the census: every lesson recited with its pinned witnesses — the specific numbers the unit verified — so that anything unfamiliar is flagged for a re-read. Second the concept map: the lessons drawn as stations on one trail and then walked edge by edge, because the connections are the curriculum. Third the exam craft: the three question shapes this unit is tested by — predict-the-output, find-the-bug and recognition trivia — each drilled with a worked chain. Fourth the plan and the doorstep: a five-day schedule for making the unit permanent, and the census of chapter 5 waiting on the other side. Read with a pencil — every number below is one the unit already printed.',
  },
  {
    kind: 'para',
    text: 'Lesson 4.1 taught the chain. The roster grew its first subtype — class Guide extends Member — and the 2 of 5 tier-G members, Asha and Esha, became Guide objects, one bloodline carrying the whole census. The constructor chain is pinned rung by rung: the Guide door takes five facts — name Asha, age 34, city Pune, fee 2,400 and km 412 — and its first move hands them up, with the tier letter G inserted by the door itself, so the parent’s six fields are set before the child body runs; only then does the Guide body add leadCount 3. The override re-prices the parent contract: annualFee at 20 percent off, $2,400 × 0.8 = 1,920$, Asha and Esha both. And the dispatch verdict is the unit’s first emblem: a Member variable holding a Guide answers the annualFee call with 1,920 — dynamic dispatch on the actual object, never the parent’s 2,400.',
  },
  {
    kind: 'para',
    text: 'The same lesson closed the shape and the guards. The abstract walk: abstract class Trip declares an abstract cost — a shape without a body — and refuses to be born; DayTrip fills the shape with fee × seats, the Kalsubai day trip at 500 × 12 = 6,000, while Expedition adds the 2,500 base, the Harishchandragad run at 450 × 10 + 2,500 = 7,000. Overriding met overloading and the census drew the line: the SAME signature re-prices the parent contract, a DIFFERENT signature adds a new door. The @Override annotation turns a typo into a compile error instead of a silent new method; instanceof asks before the checked downcast, refusing the ClassCastException at the gate; the equals craft calls super.equals FIRST and then adds the Guide fields; and the protected level — visible to the subclass and the package — finally had its reason.',
  },
  {
    kind: 'para',
    text: 'Lesson 4.2 wrote the contracts. The club’s interface census is TWO: Permitted, carrying the single promise canLead(), and Refundable, carrying the refund policy. The implements walk cashed the chapter 1 bet in code: class Guide extends Member implements Permitted — one bloodline, many contracts — and on the roster the Guide keeps 2 contracts while the ordinary Trekker keeps Refundable only. Interface methods are implicitly public abstract, and interface fields are implicitly public static final — the club’s MAX_SEATS = 24, declared in the contract, is a constant whether or not the words are written. The default method solved the Java 8 evolution problem — a published interface could finally gain a method without breaking every implementor — and the club’s witness is pinned: refundPercent returns 100 when the cancellation comes more than seven days out and 50 otherwise, so eight days refunds in full and three days refunds half.',
  },
  {
    kind: 'para',
    text: 'The diamond and the gates closed that lesson. Two interfaces both defaulting refundPercent form a diamond, and the compiler refuses the ambiguity outright: the implementing class MUST override — either picking its own body or delegating through the interface’s own name, Refundable.super.refundPercent. The functional census counts exactly one abstract method — Runnable, Comparator and the club’s own Permitted are the standing examples — verifiable with @FunctionalInterface. And the sealed gate is Java 17’s census of subtypes: sealed interface Permitted permits Guide, Trekker — the subtypes enumerated at the declaration, so the surprise subclass is refused at compile time. The abstract-class-versus-interface census closed the lesson: state and one bloodline on one side; no state, many contracts and defaults on the other.',
  },
  {
    kind: 'para',
    text: 'Lesson 4.3 opened the type parameters with the club’s two shelves: an ArrayList of Trail holding 3 trails — Kalsubai, Harishchandragad and Rajgad — and an ArrayList of Member holding all 5. The compiler knows the difference: adding a Member to the trail shelf never compiles, and the error names the type at the line. Then the unit’s second emblem, the erasure verdict: asked at runtime for their classes, both shelves print java.util.ArrayList — the type argument is erased, and the JVM never sees the Trail-ness or the Member-ness. The two-sided honesty carries the whole lesson: the COMPILER adds the checks and inserts the cast at each read boundary; the JVM forgets the parameter and carries Object.',
  },
  {
    kind: 'para',
    text: 'The honesty close walked the borders. The raw type — the pre-generics 2004 form — compiles with a WARNING: every add accepted, every read a hand-written cast, the door unguarded. The wildcards’ PECS census draws the direction: Producer Extends, Consumer Super — an extends wildcard reads, so one method accepts a List of DayTrip and a List of Expedition alike; a super wildcard writes. The generic method declares its own type parameter before the return type — called with the List of Trail it returns a Trail with no cast. The heap pollution names the lying cast: a cast to a List of Trail on a raw list deceives the compiler, and the pollution surfaces later at an unrelated read. And the erasure census keeps the honesty technical: erasure keeps the first bound, and the bridge method keeps the overriding honest. Chapter 6’s collections receive this ground.',
  },
  {
    kind: 'para',
    text: 'A unit this dense needs its borders named, or it will seem to own things it merely borrows. The Object-Oriented Programming volume on this shelf owns the IDEAS — inheritance, polymorphism, interfaces as concepts — cross-referenced at every door; this chapter owns the JAVA of them, and it said so at every turn. Chapter 1’s bet — single inheritance carrying the heavy structure, interfaces carrying the multiple roles — was cashed here in code, exactly as promised. Chapter 3’s constructor census and equals craft rode every walk: the ladder gained its parent rungs, and super.equals kept the contract down the hierarchy. Chapter 6’s collections will receive the generics ground. The exam registers ride the same rails: the OCA and OCP constructor-order and dispatch predictions, the default-method diamond questions, the erasure trivia — and the AP CS A inheritance units examine exactly this census.',
  },
  {
    kind: 'para',
    text: 'The unit’s arithmetic never left the standing world, and the census deserves one recital together. The five fees the ch.2 roster pinned still stand — 2,400, 1,800, 2,000, 1,800 and 2,400 — and the type machinery re-priced only the two tier-G members: 2,400 × 0.8 = 1,920 each, for the discount sum 3,840. The trails kept their facts — Kalsubai at 1,646 metres and a 500 fee, Harishchandragad at 1,422 and 450, Rajgad at 1,318 and 400 — and the abstract Trip census priced two of them: the day trip at 500 × 12 = 6,000, the expedition at 450 × 10 + 2,500 = 7,000, the census 13,000. The refund windows added their own pair, 100 and 50; the sealed gate added its own list, permits Guide and Trekker; and the shelves added their sizes, 3 trails and 5 members. Every number this review recites is one of those — none of them is new, and that is exactly the point of a review.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'A type says what its objects promise, and Java enforces the promise at the moment it can: the chain enforces it at birth, dispatch at the call, the interface at the contract, generics at the compile — and the runtime forgets only what the compiler already verified. Ask of any line in the unit: who enforces this promise, and when? The answer places the line on the map, and the map is next.',
  },
  {
    kind: 'table',
    caption: 'The unit census at a glance — four lessons, one arc, every witness pinned.',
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
    note: 'The abstract Trip census: the day trip is fee × seats — Kalsubai at 500 × 12 = 6,000 — and the expedition adds the 2,500 base — Harishchandragad at 450 × 10 + 2,500 = 7,000 — totalling 13,000 for the unit’s two priced trips.',
  },
  {
    kind: 'derivation',
    title: 'The guide discount, derived',
    statement: 'Both guides renew through the tier’s 20 percent discount — the unit’s arithmetic, run once, honestly.',
    steps: [
      { label: 'the parent fee', formula: '2400', explanation: 'The tier-G roster price — the fee field both Asha and Esha carry, set by the parent’s constructor before the child body runs.' },
      { label: 'the discount', formula: '2400 × 0.8', explanation: 'A 20 percent discount is a multiplier of 0.8 — the override re-prices the parent’s contract on the annual fee.' },
      { label: 'one guide', formula: '1920', explanation: 'The pinned verdict: 2,400 × 0.8 = 1,920 — Asha’s call and Esha’s call both answer the same.' },
      { label: 'both guides', formula: '1920 + 1920 = 3840', explanation: 'The discount census the review pins: the two discounted fees together sum to 3,840.' },
    ],
    result: 'Each guide pays 1,920 — 2,400 × 0.8 — and the discount sum for the club’s two guides is 3,840.',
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
      { term: 'unit census', def: 'The recital of a unit’s lessons as one counted list — here 3 content seats plus this review, on the arc the chain → the contracts → the type parameters.' },
      { term: 'constructor chain', def: 'The rule that a child constructor’s first move hands its arguments up through super(...), so the parent’s fields are set before the child’s body runs.' },
      { term: 'dynamic dispatch', def: 'The rule that a method call through a variable consults the ACTUAL object on the heap, not the variable’s declared type — the Guide override answers through a Member variable.' },
      { term: 'diamond of defaults', def: 'The shape formed when two interfaces both offer a default method with one signature — the implementing class must override, or the compiler refuses the ambiguity.' },
      { term: 'functional interface', def: 'An interface with exactly one abstract method — Runnable, Comparator, the club’s own Permitted — verifiable with the @FunctionalInterface annotation.' },
      { term: 'sealed interface', def: 'An interface whose permitted subtypes are enumerated at the declaration — permits Guide, Trekker — so an unlisted implementor is refused at compile time (Java 17).' },
      { term: 'type erasure', def: 'The honesty that the compiler checks the type argument and the runtime drops it: both parameterized lists are java.util.ArrayList at runtime, carrying Object.' },
      { term: 'PECS', def: 'Producer Extends, Consumer Super — the wildcard mnemonic: an extends wildcard reads from a structure, a super wildcard writes into it.' },
      { term: 'heap pollution', def: 'The state where a variable’s declared type does not match the object it names — born of a lying cast to a parameterized type on a raw list, surfacing as a ClassCastException far from the crime.' },
      { term: 'abstract class', def: 'A class that declares at least one method without a body — a shape its children must fill; it cannot be born directly, so Trip exists only as DayTrip and Expedition.' },
      { term: 'the raw type', def: 'The pre-generics 2004 form — a shelf with no type argument: it compiles with a warning, accepts every add, and needs a hand-written cast on every read.' },
      { term: 'bridge method', def: 'The synthetic method the compiler generates so a generic override still dispatches correctly after erasure — keeping the overriding honest under the forgetting.' },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the type-machinery journey, station by station',
    steps: [
      'Take the census as a trail walk: the unit opened with the chain — class Guide extends Member — and its first law, super(...) FIRST: the parent’s fields are set before the child body runs, the ch.3 ladder gaining its parent rungs.',
      'So, station one’s witnesses: 2 of 5 members are Guides; the door hands five facts up and inserts the tier letter G; the Guide body then adds leadCount 3; and the re-priced annualFee answers 1,920 on both guides — the discount sum 3,840 — while the abstract Trip census fills its two children, DayTrip at 6,000 and Expedition at 7,000, totalling 13,000.',
      'Now, station two — the contracts: two interfaces, Permitted with canLead() and Refundable with the default refundPercent; the implements walk gives the Guide 2 contracts and the ordinary Trekker 1; the refund verdicts pin at 100 for eight days and 50 for three; the diamond of defaults must be overridden; the functional census counts one abstract method; and the sealed gate permits Guide and Trekker, refusing the surprise subclass at compile time.',
      'Check station three — the type parameters: the compiler knows a shelf of 3 Trail objects from a shelf of 5 Member objects and refuses the wrong add at the line; then the JVM forgets the parameter — both shelves print java.util.ArrayList at runtime; the raw form warns, PECS directs the wildcards, the generic method declares its own type parameter, and the heap pollution names the lying cast.',
      'Hence the journey in one breath: one bloodline carrying many contracts, checked at compile time and honest about the erasure — the type-machinery census this review keeps returning to.',
    ],
    answer: 'The arc recited: the chain (super first, 1,920 both, the discount sum 3,840, the trip census 13,000) → the contracts (2 interfaces, refund 100 and 50, the diamond overridden, permits Guide and Trekker) → the type parameters (the compiler checks, the JVM forgets, both java.util.ArrayList).',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The review’s three temptations',
    text: 'Reciting a census is not knowing it. The three temptations are: nodding at “the compiler checks, the JVM forgets” without seeing the two shelves print the same class — the erasure verdict is a printed line, not a slogan; calling the default method “a concrete method on an interface” and missing both the Java 8 evolution problem it solved and the diamond it created; and treating generics as a collections feature — it is a COMPILER feature, and the collections merely consume it, which is why the wrong add is refused at the line and the raw form only warns. Every one of these collapses an active law into a phrase, and the exam tests the law, not the phrase.',
  },
]
