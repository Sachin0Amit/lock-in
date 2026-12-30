import type { Block, Lesson } from '../../src/data/library/types'
export const blocks92a: Block[] = [
  {
    kind: 'heading',
    text: 'The craft census: the book priced the way the registers ask it',
  },
  {
    kind: 'para',
    text: 'Close your eyes and picture the club desk. Lesson 9.1 set the whole platform on one page there. Nine chapters were recited. Every pinned witness was carried forward. The story ran from the JVM contract all the way to the craft itself. Now this lesson turns the same book to its second page. This is the page the examinations read. Who are the examiners? They are the **registers** — the official exams that price Java craft. The Java SE Programmer I exam is one of them. Its short name is the OCA. The Java SE Programmer II exam is the OCP. The AP Computer Science A course is the third. Here is the funny part. Not one of them asks for essays. They speak three dialects. Predict what this program prints. Find the bug in this fragment. Recognize which law this line obeys. The craft census is the whole book drilled in those three dialects. And **census** is the right word — a careful count: every row counted, named, and pinned to its home unit. Take a breath. You already know every fact on this page.',
  },
  {
    kind: 'para',
    text: 'The census has one admission rule. The rule is the lesson’s spine. A row without its **unit** and its pinned **witness** is not admitted. What is a unit? It is the chapter that shipped the row — the lesson of this book where the material was built, walked and priced. And what is a witness? It is the number or verdict the club’s own programs already answered there. Never a new fact. Always a re-billed one. Lesson 9.1 recited the platform the way a teacher tells the story. This lesson re-bills the same material the way a register buys it, question by question. And the arithmetic is fixed at the outset. Eight question shapes from the predict-the-output world. Eight find-the-bug traps. Six recognition families. That is the whole board, and you will walk all of it.',
  },
  {
    kind: 'para',
    text: 'Why price the book this way at all, one lesson from the end? Because the registers mix their material cold. Picture a shuffled deck of cards. A constructor-order question sits beside a streams question. A concurrency fragment sits beside a generics fragment. Nothing on the page announces which chapter a card came from. You supply that context yourself — or you fail for the lack of it. Each of the eight unit reviews of this book ended with an exam-lens callout. That callout named the standing questions of its own chapter. This lesson gathers all eight lenses onto one board. So the context is rehearsed exactly where the marks are won: on a mixed, unlabelled page, under time, from memory. You have done this before. The census only makes it official.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why a census and not another review',
    text: 'Each unit review recited its own chapter. It drilled its own pins. That was revision with the labels still on. The registers ask all of it at once, mixed and unlabelled. And the three of them weight it differently. The Programmer I register — the OCA — bills chs 1-6. The Programmer II — the OCP — bills chs 4-8. The AP units ride chs 1-4. One board, three price lists. The census method is therefore the honest final drill. In five-year-old words: go through all 22 rows of this board cold, with no unit chips in view. Predict the output. Name the trap. Cite the law. If you can do that, you can sit any of the three registers. The week plans of the eight reviews built toward exactly this board. One seat per day. The map redrawn. The doorstep marked on the final day.',
  },
  {
    kind: 'table',
    caption: 'The eight question shapes — the predict-the-output census. Every row carries its unit, and the pinned witness the club’s programs already answered.',
    head: ['The question shape', 'Home unit', 'The pinned witness'],
    rows: [
      ['the constructor order', 'ch.3-4', 'the static counter reaching 5 — the super rungs first'],
      ['the dispatch', 'ch.4', 'a Member variable holding a Guide answers 1,920 through the override'],
      ['the erasure verdict', 'ch.4', 'both lists are java.util.ArrayList at run time'],
      ['the close order + the suppressed rider', 'ch.5', 'two resources closed in reverse; the rider carried at getSuppressed()[0]'],
      ['the pipeline laziness', 'ch.6', 'a filter without a terminal does nothing'],
      ['the lost update', 'ch.7', 'the tiny walk 41 → 42/42 — the honest 43 never arrives'],
      ['the Integer cache', 'ch.8', '−128 to 127: two boxed 100s compare true, two boxed 200s false'],
      ['the boxed comparison', 'ch.8', '== on two boxed values compares references, never the numbers inside'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the witness column again. Notice what it is: every number is a shipped number. Nothing here is new. The 5 is the static counter the roster lifted in ch. 3 — one increment per construction, in the one room every door shares. The 1,920 is the guide discount the ch. 4 dispatch priced — $2,400 \\times 0.8 = 1,920$ — answering through a Member variable. The 41 → 42/42 walk is the lost update ch. 7 timed on its two desks. The cache bounds −128 to 127 came from ch. 8’s creation craft. So the census adds no facts to the book. It prices the facts the book already owns, in the shape the registers buy them.',
  },
  {
    kind: 'figure',
    caption: 'The census board — the lesson’s 22 rows in three bands. Band one is blue: the eight question shapes, units ch.3-4 through ch.8. Band two is amber: the eight find-the-bug traps, from the empty catch of ch.5 to the exposure bug of ch.8. Band three is violet: the six recognition families. Every row carries its unit chip. And the bottom strip states the census law — 8 + 8 + 6 = 22 rows, every row carrying its unit and its pinned witness.',
    svg: jav92CensusSvg(),
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Question shape',
        def: 'A predict-the-output pattern that keeps coming back, drawn from one unit — the constructor order, the dispatch, the erasure verdict and the rest. The shape names the pattern. The walk supplies the verdict.',
      },
      {
        term: 'Pinned witness',
        def: 'The number or verdict a club program already answered in the unit that shipped the row — 5 for the static counter, 1,920 for the dispatch, 22 for the census itself. The census re-bills the witness. It never invents a new one.',
      },
      {
        term: 'The census table',
        def: 'The 22-row board this lesson assembles: 8 question shapes + 8 find-the-bug traps + 6 recognition families. Every row carries its unit and its pinned witness.',
      },
      {
        term: 'Predict-the-output battery',
        def: 'The first bench of the census. Short programs, no prose. The answer is a number, an order or a verdict. You read the card cold and walk it on paper before anything is run.',
      },
      {
        term: 'Find-the-bug battery',
        def: 'The second bench. Fragments that compile but fail — eight traps, from the empty catch to the this-escape. Each card is answered by naming the trap and writing the one-line fix.',
      },
      {
        term: 'Recognition battery',
        def: 'The third bench. Six families of law questions — override versus overload, checked versus unchecked, the O-table, PECS, the five happens-before rules, and the three concurrent collections.',
      },
      {
        term: 'The registers (OCA / OCP)',
        def: 'The Java SE Programmer I exam (the OCA), which bills chs 1-6 of this book, and the Java SE Programmer II exam (the OCP), which bills chs 4-8. These are the professional registers the census serves.',
      },
      {
        term: 'AP CS A',
        def: 'The Advanced Placement Computer Science A course. Its units ride chs 1-4 of this book. It is the classroom register the same census also serves.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The predict-the-output battery: reading the rungs cold',
  },
  {
    kind: 'para',
    text: 'The first bench holds the eight question shapes. The battery drills the four classic cards. They are the constructor order, the dispatch, the erasure verdict, and the close order with its suppressed rider. A predict-the-output card is a short program with no explanation and one question — what does this print? The discipline is an old friend by now. Never run first. Read the rungs on paper. Decide the order. Write the verdict. Only then — if at all — run the program to confirm. The answer itself is always short: a number, an order, a single word. The marks live in the walk. And the walk is where the battery trains. You will get very good at it.',
  },
  {
    kind: 'para',
    text: 'The constructor-order card is the oldest shape in the book. It is also the one shape shipped from two chapters at once. That is why its census chip reads ch.3-4. Chapter 3 built the constructor census. It gave us the static rung that runs once at class load. It gave us the instance rungs that run for every construction. And it gave us the one room where every field is assigned. Chapter 4 added the inheritance ladder. The **super rung** — the climb into the parent’s body — goes up before the child body runs. And when you write no super call at all? The compiler inserts the free super() anyway. The parent is still climbed first. Put the two chapters together and the card writes itself: a shared static counter, a parent body that increments it, a child body that prints a second line.',
  },
  {
    kind: 'algorithm',
    title: 'The constructor-order card — two classes, one shared counter, five constructions',
    lines: [
      { code: 'public class Member {', note: 'the parent class — Member.java, the ch.3 blueprint' },
      { code: '  static int count = 0;', note: 'ONE class-level copy — the static rung sets it at class load' },
      { code: '  Member(String name, int fee) {', note: 'the card’s reduced door — name and fee only' },
      { code: '    count++;', note: 'the one room: every construction pays exactly one increment' },
      { code: '    System.out.println("member " + name + " born");', note: 'the parent line' },
      { code: '  }', note: '' },
      { code: '}', note: '' },
      { code: '', note: '' },
      { code: 'public class Guide extends Member {', note: 'the child class — Guide.java, the ch.4 ladder' },
      { code: '  Guide(String name, int fee) {', note: 'the child door' },
      { code: '    super(name, fee);', note: 'the super rung FIRST — the parent body runs before this body' },
      { code: '    System.out.println("guide " + name + " certified");', note: 'the child line — prints after the parent line' },
      { code: '  }', note: '' },
      { code: '}', note: '' },
    ],
    note: 'The desk then constructs the roster in roster order — Asha and Esha through the Guide door, Bala, Chetan and Divya through the Member door — and prints the counter last. Why the tiny doors? The card reduces each member to name and fee, so the rungs, not the paperwork, stay in view. The full six-fact doors walk exactly the same ladder.',
  },
  {
    kind: 'algorithm',
    title: 'The desk — five constructions in roster order, the counter printed last',
    lines: [
      { code: 'public class Desk {', note: 'the driver — Desk.java, the card’s question lives here' },
      { code: '  public static void main(String[] args) {', note: 'the register’s fragment: five constructions' },
      { code: '    new Guide("Asha", 2400);', note: 'the super rung first — member line, then guide line' },
      { code: '    new Member("Bala", 1800);', note: 'the plain door — one member line' },
      { code: '    new Member("Chetan", 2000);', note: 'the maintenance lead — one member line' },
      { code: '    new Member("Divya", 1800);', note: 'the plain door again' },
      { code: '    new Guide("Esha", 2400);', note: 'the last construction — the counter reaches 5 here' },
      { code: '    System.out.println("count " + Member.count);', note: 'the card’s question: the console order and the counter' },
      { code: '  }', note: '' },
      { code: '}', note: '' },
    ],
    note: 'Predict before running. The two Guide constructions print two lines each — parent first, child second. The three plain constructions print one line each. And the shared counter takes one increment per construction. Eight console lines in all: seven births and certifications, plus the counter line.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the constructor-order card cold',
    steps: [
      'Take the card exactly as the register hands it over. Two classes. One shared static counter. Five constructions in roster order — Asha and Esha through the Guide door, Bala, Chetan and Divya through the Member door. No prose is offered, so none is needed. The ladder alone decides the answer.',
      'So, walk the first construction. new Guide("Asha", 2400) climbs the ch.4 ladder. The super rung runs the Member body first. It lifts the counter 0 → 1 and prints member Asha born. Only then does the Guide body run, printing guide Asha certified. Two lines, parent before child. Why? Because the free super(name, fee) call stands first — even when you had written none.',
      'Now, the three plain constructions. Bala, Chetan and Divya each walk only the Member door. Each prints a single member line. Each lifts the counter once — 1 → 2, 2 → 3, 3 → 4. No guide line appears. The Guide body is simply not on the Member door’s road.',
      'Check the last construction. new Guide("Esha", 2400) walks the ladder again. The super rung goes first. The counter lifts 4 → 5. Then come member Esha born and guide Esha certified. Count it up: one increment per construction, five constructions, five increments, all in the one room.',
      'Hence the console in order: member Asha born, guide Asha certified, member Bala born, member Chetan born, member Divya born, member Esha born, guide Esha certified. The final line reads count 5 — the pinned witness, answering through the roster’s own names.',
    ],
    answer: 'Seven construction lines. The two Guide constructions print the member line first (the super rung), then the guide line. The three plain constructions print one member line each. The final line prints count 5 — five constructions, one increment each, in the one room.',
  },
  {
    kind: 'table',
    caption: 'The console verdict, line by line — the rung that printed each line. Read it cold, before any run.',
    head: ['The printed line', 'The rung that printed it'],
    rows: [
      ['member Asha born', 'the super rung — the Member body of Asha’s Guide construction'],
      ['guide Asha certified', 'the child rung — the Guide body, after the parent body'],
      ['member Bala born', 'the plain door — Bala’s single Member construction'],
      ['member Chetan born', 'the plain door — Chetan’s construction'],
      ['member Divya born', 'the plain door — Divya’s construction'],
      ['member Esha born', 'the super rung — the Member body of Esha’s Guide construction'],
      ['guide Esha certified', 'the child rung — the Guide body, closing the card'],
      ['count 5', 'the desk’s last line — one increment per construction, five constructions'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The two ways this card is missed',
    text: 'First, the rung reversal. That means writing the child line before the parent line. It cannot happen. The child body cannot run before the parent body it extends. The super rung is inserted first, written or not, and every predict-the-output answer must honor it. Second, the counter arithmetic. Some solvers double-count the Guide constructions. They pay the parent room twice. Others excuse them, letting them dodge the increment. Neither happens. A Guide construction is one construction. Its super call walks into the one room, and the increment is paid exactly once. One more small thing. The static rung is a once-per-class-load event, not a per-construction one. The counter is set to 0 when the class loads. Only the body’s increments move it — 5 for the five-name roster of this card. Read the card twice. Walk it once. The order never lies.',
  },
  {
    kind: 'para',
    text: 'Notice what the battery is training. It is not memory. The card never says the words constructor order. It simply prints. And the candidate who owns the ladder reads the parent line before the child line without being told. That is the census method in miniature. The shape is recognized from the fragment alone. The unit chip is supplied from memory. The witness is computed from the rungs. The battery’s other three cards — the dispatch, the erasure verdict, the close order — train the same recognition on the ch.4 and ch.5 material. They wait on the next bench. Ready? Let us climb.',
  },
]

// ---------------------------------------------------------------------------
// seat 92 part part-jav92-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE BATTERY BENCH: the census as three benches —   */
/* bench 1 the four predict-the-output walks, bench 2 the eight       */
/* find-the-bug traps, bench 3 the six recognition families — every   */
/* card naming its unit and its pinned witness.                       */
/* ------------------------------------------------------------------ */

function jav92BatterySvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 556" role="img" aria-label="The battery bench: three benches of question cards. Bench one, predict the output, four cards: the constructor order, static counter 5; the dispatch, 1,920 through the override; the erasure verdict, java.util.ArrayList for both lists; the close order, reverse close plus the suppressed rider. Bench two, find the bug, eight cards in two rows of four: the empty catch, ch.5, EJ 77; the forgotten close, ch.5; the for-each remove, ch.6; the mutable key, ch.6; the this-escape, ch.7; the blind Optional get, ch.8; the null-returning find, ch.8; the exposure bug, ch.8. Bench three, recognition, six cards in two rows of three: override vs overload, the signature decides; checked vs unchecked, catch or declare; the O-table, get O(1), contains O(1), TreeMap O(log n); PECS, producer extends, consumer super; happens-before, the five rules; concurrent collections, the three families. The footer strip: every card was shipped in a unit — the census only re-bills it.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the three benches — every card drawn from a shipped unit</text>`)

  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'

  // Bench 1 — the predict-the-output bench
  parts.push(`<rect x="20" y="40" width="760" height="118" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="36" y="62" ${F} font-size="13" font-weight="600" fill="#2563eb">BENCH 1 · PREDICT THE OUTPUT — four walks, answered cold</text>`)
  const bench1 = [
    ['the constructor order', 'static counter · 5'],
    ['the dispatch', '1,920 through the override'],
    ['the erasure verdict', 'java.util.ArrayList · both'],
    ['the close order', 'reverse close · suppressed rider'],
  ]
  for (let i = 0; i < bench1.length; i++) {
    const x = 36 + i * 185.33
    parts.push(`<rect x="${x}" y="74" width="172" height="66" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.0"/>`)
    parts.push(`<text x="${x + 86}" y="99" text-anchor="middle" ${F} font-size="12" font-weight="600" fill="#1e293b">${bench1[i][0]}</text>`)
    parts.push(`<text x="${x + 86}" y="121" text-anchor="middle" ${F} font-size="12" fill="#64748b">${bench1[i][1]}</text>`)
  }

  // Bench 2 — the find-the-bug bench
  parts.push(`<rect x="20" y="172" width="760" height="144" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="36" y="194" ${F} font-size="13" font-weight="600" fill="#d97706">BENCH 2 · FIND THE BUG — eight traps, eight one-line fixes</text>`)
  const bench2 = [
    ['the empty catch', 'ch.5 · EJ 77'],
    ['the forgotten close', 'ch.5'],
    ['the for-each remove', 'ch.6'],
    ['the mutable key', 'ch.6'],
    ['the this-escape', 'ch.7'],
    ['the blind Optional get', 'ch.8'],
    ['the null-returning find', 'ch.8'],
    ['the exposure bug', 'ch.8'],
  ]
  for (let i = 0; i < bench2.length; i++) {
    const col = i % 4
    const row = Math.floor(i / 4)
    const x = 36 + col * 185.33
    const yy = 206 + row * 54
    parts.push(`<rect x="${x}" y="${yy}" width="172" height="46" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.0"/>`)
    parts.push(`<text x="${x + 86}" y="${yy + 20}" text-anchor="middle" ${F} font-size="12" font-weight="600" fill="#1e293b">${bench2[i][0]}</text>`)
    parts.push(`<text x="${x + 86}" y="${yy + 38}" text-anchor="middle" ${F} font-size="12" fill="#64748b">${bench2[i][1]}</text>`)
  }

  // Bench 3 — the recognition bench
  parts.push(`<rect x="20" y="330" width="760" height="144" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="36" y="352" ${F} font-size="13" font-weight="600" fill="#7c3aed">BENCH 3 · RECOGNIZE — six families of law questions</text>`)
  const bench3 = [
    ['override vs overload', 'the signature decides'],
    ['checked vs unchecked', 'catch or declare'],
    ['the O-table', 'O(1) · O(1) · O(log n)'],
    ['PECS', 'producer extends · consumer super'],
    ['happens-before', 'the five rules'],
    ['concurrent collections', 'the three families'],
  ]
  for (let i = 0; i < bench3.length; i++) {
    const col = i % 3
    const row = Math.floor(i / 3)
    const x = 36 + col * 247.33
    const yy = 364 + row * 54
    parts.push(`<rect x="${x}" y="${yy}" width="234" height="46" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.0"/>`)
    parts.push(`<text x="${x + 117}" y="${yy + 20}" text-anchor="middle" ${F} font-size="12" font-weight="600" fill="#1e293b">${bench3[i][0]}</text>`)
    parts.push(`<text x="${x + 117}" y="${yy + 38}" text-anchor="middle" ${F} font-size="12" fill="#64748b">${bench3[i][1]}</text>`)
  }

  // the law strip
  parts.push(`<rect x="20" y="490" width="760" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="510" text-anchor="middle" ${F} font-size="13" fill="#ffffff">every card was shipped in a unit — the census only re-bills it</text>`)
  parts.push(`<text x="400" y="530" text-anchor="middle" ${F} font-size="13" fill="#ffffff">predict · find · recognize — the three dialects of the registers</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks92b: Block[] = [
  {
    kind: 'para',
    text: 'The second card on the bench is the dispatch. It is the shortest walk in the battery. Here is the scene. A variable of the parent type holds a child object. An overridden method is called through it. The question is what the console shows. The two-sided law from ch. 4 decides it in one breath. The compiler checks the call against the variable’s declared type — the method must exist on Member. And **dispatch** — the run-time choosing of which version runs — prices the call on the actual object on the heap. The Guide override runs. The card’s fragment and its verdict follow. Short, remember?',
  },
  {
    kind: 'algorithm',
    title: 'The dispatch card — a Member variable, a Guide object, one call',
    lines: [
      { code: 'public class Member {', note: 'the parent — the filed fee lives here' },
      { code: '  private int fee;', note: '2,400 for a guide year — set at construction' },
      { code: '  int annualFee() { return fee; }', note: 'the parent door — answers the filed fee' },
      { code: '}', note: '' },
      { code: '', note: '' },
      { code: 'public class Guide extends Member {', note: 'the child — one bloodline up' },
      { code: '  Guide(String name, int age, String city, int fee, int km) {', note: 'the five-fact door' },
      { code: '    super(name, age, city, \'G\', fee, km);', note: 'the Guide class confers the G tier itself' },
      { code: '  }', note: '' },
      { code: '  @Override int annualFee() { return super.annualFee() * 4 / 5; }', note: 'the guide discount — 80 percent, exact in integers' },
      { code: '}', note: '' },
      { code: '', note: '' },
      { code: '// the card’s two lines:', note: '' },
      { code: 'Member m = new Guide("Asha", 34, "Pune", 2400, 412);', note: 'a Member variable holding a Guide' },
      { code: 'System.out.println(m.annualFee());', note: 'the question: which door answers?' },
    ],
    note: 'The override multiplies by four and divides by five. That is exact integer arithmetic, and it lands the pinned witness: $2,400 \\times 0.8 = 1,920$. The fee FIELD still holds the filed 2,400. Construction never re-prices a fact. The override is a method, and methods answer per call.',
  },
  {
    kind: 'table',
    caption: 'The dispatch verdict — one call, two types, one console line. The compiler’s side and the JVM’s side agree to differ.',
    head: ['The line', 'The compiler checks', 'The object answers', 'The console'],
    rows: [
      [
        'Member m = new Guide("Asha", 34, "Pune", 2400, 412); then m.annualFee()',
        'that Member has an annualFee() method — the call must compile against the declared type',
        'the Guide override runs — dispatch follows the heap object, not the variable',
        '1920',
      ],
    ],
  },
  {
    kind: 'para',
    text: 'The verdict generalizes across the whole roster. Try it. Run the same call on both guides, and the override answers twice: Asha 1,920 and Esha 1,920. That is a combined 3,840, against the 4,800 the two would pay at full price. Now run it on the three plain members. The parent door answers the filed fees: 1,800, 2,000, 1,800. The census row carries the short form — 1,920 through the override. Why so short? Because that is the number the register prints, and the number the candidate must produce cold. The full renewal ledger the dispatch produces — 9,440 across five members — was ch. 4’s own worked census. The register only ever asks for one line of it.',
  },
  {
    kind: 'para',
    text: 'The third card is the erasure verdict. It is the one card whose answer surprises everyone the first time. Really, everyone. Two lists of two different element types are asked their class at run time. The question is what prints. Ch. 4’s two-sided honesty decides it. The compiler knows the difference between a shelf of Trail and a shelf of Member. It checks every add at the boundary and refuses the wrong cargo. But the type argument is a compile-time label, not a runtime fact. **Erasure** — the compiler wiping the type label off before the program runs — strikes it through before the program ever runs.',
  },
  {
    kind: 'algorithm',
    title: 'The erasure card — two shelves, one runtime question',
    lines: [
      { code: 'ArrayList<Trail> trails = new ArrayList<>();', note: 'the 3-trail shelf' },
      { code: 'trails.add(kalsubai);   trails.add(harishchandragad);   trails.add(rajgad);', note: 'three trails aboard — Trail cargo, checked at the boundary' },
      { code: 'ArrayList<Member> members = new ArrayList<>();', note: 'the 5-member shelf of the same census' },
      { code: 'members.add(asha);   // then Bala, Chetan, Divya, Esha — five aboard', note: 'Member cargo, checked the same way' },
      { code: 'System.out.println(trails.getClass());', note: 'ask the trail shelf its class at run time' },
      { code: 'System.out.println(members.getClass());', note: 'ask the member shelf the same question' },
    ],
    note: 'The question is put to the objects themselves, after erasure has done its work. So both answers come from the one class the two shelves share. Predict before running. The element types are gone. Only the raw container class remains to answer.',
  },
  {
    kind: 'table',
    caption: 'The erasure verdict — both console lines, read cold. The compiler knew the difference; the JVM cannot.',
    head: ['The question put', 'The console line'],
    rows: [
      ['trails.getClass()', 'class java.util.ArrayList'],
      ['members.getClass()', 'class java.util.ArrayList'],
    ],
  },
  {
    kind: 'para',
    text: 'Both lines print the same class. Why? Because at run time both shelves ARE the same class — java.util.ArrayList. The elements inside are plain Object references. That is the erasure verdict. And the register prices it in exactly this shape: two lists, one runtime identity. Now the second half of the card, the honest follow-up. The checks were real. They simply happened earlier. The compiler refuses trails.add(asha) at the boundary, before any code runs. The runtime then carries no memory of the refusal’s reason. The candidate who can hold both halves at once — compile-time checking, runtime forgetting — owns the card.',
  },
  {
    kind: 'para',
    text: 'The fourth card is the close-order walk. It is ch. 5’s discipline shipped as one fragment. The scene: two resources in one try-with-resources header. A body that throws. And a close that throws too. The header’s law is short. Resources are closed in the REVERSE of their creation order. And the rider law completes it. When the body throws the primary and a close throws as well, the close’s exception is not lost and not primary. It rides alongside as a **suppressed exception** — a rider carried next to the main one — and you carry it out with getSuppressed()[0].',
  },
  {
    kind: 'algorithm',
    title: 'The close-order card — two resources, two throws, one caller',
    lines: [
      { code: 'try (var rosterIn = new Scanner(Path.of("roster.txt"));', note: 'resource A — opened FIRST, closed LAST' },
      { code: '     var auditOut = new AuditWriter(Path.of("audit.txt"))) {', note: 'resource B — opened SECOND, closed FIRST' },
      { code: '  while (rosterIn.hasNextLine()) {', note: 'the copy loop — roster lines into the audit log' },
      { code: '    auditOut.writeLine(rosterIn.nextLine());', note: '' },
      { code: '  }', note: '' },
      { code: '  throw new IOException("ledger torn");', note: 'the body throws the PRIMARY' },
      { code: '} catch (IOException ex) {', note: 'the caller’s arm — which story arrives here?' },
      { code: '  System.out.println(ex.getMessage());', note: 'ledger torn — the primary propagates' },
      { code: '  System.out.println(ex.getSuppressed()[0].getMessage());', note: 'log jam — the close’s rider, carried alongside' },
      { code: '}', note: '' },
    ],
    note: 'AuditWriter is the club’s own AutoCloseable from ch. 5. Its close throws IOException("log jam") on this card. On the way out of the body, B is closed first — its exception is suppressed — then A, which is clean. The caller catches one primary and finds one rider. Both stories reach the log.',
  },
  {
    kind: 'table',
    caption: 'The close-order timeline — opened A then B, closed B then A, the rider carried alongside the primary at every step.',
    head: ['Step', 'What happens', 'The exception story'],
    rows: [
      ['1', 'roster.txt opened (A)', 'no story yet'],
      ['2', 'audit.txt opened (B)', 'no story yet'],
      ['3', 'the body throws IOException("ledger torn")', 'the PRIMARY is on its way out'],
      ['4', 'B is closed FIRST — its close throws IOException("log jam")', 'the rider: suppressed, riding alongside'],
      ['5', 'A is closed SECOND — its close is clean', 'nothing added'],
      ['6', 'the caller’s arm runs', 'ledger torn printed; getSuppressed()[0] carries log jam'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The four verdicts are short — the walk is the answer',
    text: 'Look at what the battery’s four cards actually print. One: 1920. Two: class java.util.ArrayList, twice. Three: ledger torn, with log jam riding alongside. Four: the constructor card’s seven lines ending count 5. The verdicts are one line each. The marks are not in them. The marks live in the walk that produces them. The super rung before the child rung. The heap object over the declared type. The erased runtime over the checked boundary. The reverse close over the creation order. Practise the walk until the verdict falls out of it. A memorized verdict fails the first time a register re-dresses the card. An owned walk never does.',
  },
  {
    kind: 'heading',
    text: 'The find-the-bug battery: eight traps, eight one-line fixes',
  },
  {
    kind: 'para',
    text: 'The second bench changes the dialect. A find-the-bug card hands you a fragment that compiles. Yes — every trap on this bench is legal Java. It also hands you a symptom. An exception at run time. A wrong number. A silent failure. The answer has exactly two parts. NAME the trap. WRITE the fix. And the fix is one line on every card on this bench. There is no partial credit for recognizing the smell without the cure. The registers and the craft agree on this one. A bug you can name but not fix is a bug you still have. Two little jobs. You can do both.',
  },
  {
    kind: 'figure',
    caption: 'The battery bench — the census drawn as three benches of question cards. Bench 1 is blue: the four predict-the-output walks with their witnesses. Bench 2 is amber: the eight find-the-bug traps, each card carrying its unit. Bench 3 is violet: the six recognition families with their one-line laws. The footer strip states the bench law: every card was shipped in a unit — the census only re-bills it.',
    svg: jav92BatterySvg(),
  },
  {
    kind: 'para',
    text: 'The traps are spread across the book the way the registers spread them. No unit owns the bench. Chapter 5 shipped the exception-discipline pair. That is the empty catch — which the craft counsel priced at its own item 77 — and the forgotten close, the leak the old way could not prevent. Chapter 6 shipped the container-discipline pair: the for-each remove and the mutable key. Chapter 7 shipped the publication trap: the this-escape. Chapter 8 shipped the absence pair and the exposure bug — the blind Optional get, the null-returning find, and the mutable list that walked out through a getter. Walk them pair by pair, trap and fix together.',
  },
  {
    kind: 'algorithm',
    title: 'The robustness pair — the empty catch and the forgotten close (unit ch.5)',
    lines: [
      { code: '// TRAP 1 — the empty catch', note: 'the symptom: the roster read fails and nothing is said' },
      { code: 'try { readRoster(); } catch (IOException e) { }', note: 'compiles, runs, fails in silence — the story dies in the braces' },
      { code: '// FIX 1 — log it and rethrow it: never ignore an exception', note: 'the craft counsel’s item 77, priced as one honest line' },
      { code: 'try { readRoster(); }', note: '' },
      { code: 'catch (IOException e) { log.log(Level.SEVERE, "roster read failed", e); throw e; }', note: 'the failure reaches the log AND the caller' },
      { code: '', note: '' },
      { code: '// TRAP 2 — the forgotten close', note: 'the symptom: the file door never shuts — the leak' },
      { code: 'var in = new Scanner(Path.of("roster.txt"));', note: 'opened by hand…' },
      { code: 'readAll(in);   // and the method simply ends', note: 'no close anywhere — the old way’s first honest failure' },
      { code: '// FIX 2 — let the header own the close', note: 'try-with-resources: guaranteed on every exit path' },
      { code: 'try (var in2 = new Scanner(Path.of("roster.txt"))) { readAll(in2); }', note: 'closed even on the exception path — one line' },
    ],
  },
  {
    kind: 'para',
    text: 'The first pair fails on opposite sides of the same discipline. The empty catch catches too much. The exception is seized — and then ignored. So the program continues in a state it no longer understands. The counsel’s own verdict: this is tantamount to omitting the check, with one line of code as the whole difference. The forgotten close fails the other way. It never seizes anything. It simply leaves the door open behind it. The two fixes share a shape. Move the responsibility somewhere it cannot be forgotten — into an honest rethrow, or into the header that owns the close. Two small doors, two honest fixes.',
  },
  {
    kind: 'algorithm',
    title: 'The container pair — the for-each remove and the mutable key (unit ch.6)',
    lines: [
      { code: '// TRAP 3 — the for-each remove', note: 'the symptom: ConcurrentModificationException, mid-loop' },
      { code: 'for (Member m : roster) {', note: 'the enhanced for hands out an iterator under the hood' },
      { code: '  if (m.getTier() == \'M\') roster.remove(m);', note: 'the list changed under the iterator’s feet' },
      { code: '}', note: 'the very next iterator ask detects the change — and throws' },
      { code: '// FIX 3 — the library’s own door, one line', note: '' },
      { code: 'roster.removeIf(m -> m.getTier() == \'M\');', note: 'Chetan removed — no exception, no iterator quarrel' },
      { code: '', note: '' },
      { code: '// TRAP 4 — the mutable key', note: 'the symptom: the entry is lost — the map denies it exists' },
      { code: 'Map<Trail, Integer> permitFees = new HashMap<>();', note: 'the trail itself is the key — placed by its hash code' },
      { code: 'permitFees.put(kalsubai, 500);', note: 'hashed into a bucket chosen by its fields' },
      { code: '// later: a draft-era setter changes kalsubai’s fee', note: 'the hash code changes with the field' },
      { code: 'System.out.println(permitFees.containsKey(kalsubai));', note: 'false — the entry sits in its OLD bucket, unreachable' },
      { code: '// FIX 4 — immutable keys', note: 'an object that cannot change cannot fall out of its bucket' },
    ],
  },
  {
    kind: 'para',
    text: 'The second pair is the container chapter’s twin warning. The structures are honest. But they trust you to keep your promises. The for-each remove breaks a promise the enhanced for made on your behalf. The hidden iterator expects the list it is walking. A structural change mid-loop voids the contract at the very next question it asks. The mutable key breaks a promise the hash table depends on. The bucket was chosen by a hash code. The mutation silently changed that code. So the entry is not deleted — it is stranded. It is present in the map and unreachable by every lookup. The fixes are one line and one law. removeIf for the loop. Immutability for the key.',
  },
  {
    kind: 'algorithm',
    title: 'The publication pair — the this-escape and the exposure bug (units ch.7 and ch.8)',
    lines: [
      { code: '// TRAP 5 — the this-escape', note: 'the symptom: another thread reads a half-built object' },
      { code: 'public LedgerDesk(Registry r) {', note: 'the constructor begins' },
      { code: '  r.register(this);', note: 'this published BEFORE the body finishes — the registry may call at once' },
      { code: '  this.rows = new ArrayList<>();', note: 'the field is set AFTER publication — a reader can see null' },
      { code: '}', note: '' },
      { code: '// FIX 5 — publish after construction', note: 'a static factory builds first, registers last' },
      { code: 'public static LedgerDesk open(Registry r) {', note: '' },
      { code: '  var desk = new LedgerDesk();  r.register(desk);  return desk;', note: 'a fully built object walks out — never a half-built this' },
      { code: '', note: '' },
      { code: '// TRAP 6 — the exposure bug', note: 'the symptom: the caller’s 4th trail corrupts the census' },
      { code: 'private final List<Trail> trails = new ArrayList<>(List.of(kalsubai, harishchandragad, rajgad));', note: 'the club’s 3-trail census, private and final' },
      { code: 'public List<Trail> trails() { return trails; }', note: 'the LIVE list walks out — the caller holds the club’s own state' },
      { code: '// a caller:  catalog.trails().add(aFourthTrail);', note: '3 + 1 = 4 — the census quietly reads four' },
      { code: '// FIX 6 — the defensive copy', note: 'copy in, copy out' },
      { code: 'public List<Trail> trails() { return List.copyOf(trails); }', note: 'one line — the caller holds a copy, the census stays three' },
    ],
  },
  {
    kind: 'para',
    text: 'The third pair leaks in two directions. The this-escape leaks an unfinished object outward. The constructor hands this to a registry before the body has finished. Any reader — another thread, another desk, a callback fired at once — can observe the half-built state. The exposure bug leaks the club’s own state outward in a quieter way. The getter returns the live list. Yes, the field is private and final. Still, every caller’s add lands directly in the club’s census. The final keyword never promised immutability. It promised one assignment. And a mutable list assigned once is still mutable. The fixes mirror the leaks. Publish only after construction. Hand out copies, never the live state. Two leaks, two fixes. Both are one line each.',
  },
  {
    kind: 'algorithm',
    title: 'The absence pair — the blind Optional get and the null-returning find (unit ch.8)',
    lines: [
      { code: '// TRAP 7 — the blind Optional get', note: 'the symptom: NoSuchElementException, cold' },
      { code: 'Optional<Member> farid = findByName("Farid");', note: 'Farid is ch.3’s newcomer — NOT on the 5-member roster' },
      { code: 'Member m = farid.get();', note: 'BLIND: get() assumes presence — the empty Optional throws here' },
      { code: '// FIX 7 — take the honest door', note: 'or orElse(default) / ifPresent(…) — absence handled, never assumed' },
      { code: 'Member m = farid.orElseThrow(() -> new NoSuchElementException("no such member"));', note: 'one line, and the absence is now a story' },
      { code: '', note: '' },
      { code: '// TRAP 8 — the null-returning find', note: 'the symptom: NullPointerException at the caller’s desk' },
      { code: 'Member findByName(String name) {', note: '' },
      { code: '  for (Member m : roster) { if (m.getName().equals(name)) return m; }', note: 'the honest finds return here' },
      { code: '  return null;', note: 'the absence is INVISIBLE in the type — every caller must remember' },
      { code: '}', note: '' },
      { code: '// FIX 8 — return the Optional door: empty, never null', note: '' },
      { code: 'Optional<Member> findByName(String name) {', note: '' },
      { code: '  return roster.stream().filter(m -> m.getName().equals(name)).findFirst();', note: 'absence visible in the signature — the caller cannot forget' },
      { code: '}', note: '' },
    ],
  },
  {
    kind: 'para',
    text: 'The absence pair is one lesson wearing two coats. A method that returns null pushes the absence onto every caller, invisibly. The type says Member. The value says nothing. The first caller who forgets to check pays with a NullPointerException at their own desk — far from the method that caused it. The blind get inverts the failure. The Optional door makes the absence visible. Then the caller kicks it shut with get(). The two fixes are the same fix. Treat absence as a value the type can carry. Handle it at the point of call. Empty, never null. Asked, never assumed. Two coats, one warm lesson.',
  },
  {
    kind: 'table',
    caption: 'The find-the-bug census — eight traps, eight symptoms, eight one-line fixes, every row carrying its unit.',
    head: ['The trap', 'Unit', 'The symptom', 'The one-line fix'],
    rows: [
      ['the empty catch', 'ch.5', 'the failure vanishes — silence where a story belongs', 'log it and rethrow it (the counsel’s item 77)'],
      ['the forgotten close', 'ch.5', 'the file door never shuts — the leak', 'move the resource into the try-with-resources header'],
      ['the for-each remove', 'ch.6', 'ConcurrentModificationException, mid-loop', 'roster.removeIf(…) — the library’s own door'],
      ['the mutable key', 'ch.6', 'the entry is stranded in its old bucket — lookups miss', 'immutable keys, or remove-mutate-reinsert'],
      ['the this-escape', 'ch.7', 'a reader sees the half-built object mid-construction', 'a static factory: build first, register last'],
      ['the blind Optional get', 'ch.8', 'NoSuchElementException on the empty', 'orElseThrow / orElse / ifPresent — never bare get()'],
      ['the null-returning find', 'ch.8', 'NullPointerException at the caller’s desk', 'return the Optional door — empty, never null'],
      ['the exposure bug', 'ch.8', 'the caller’s 4th trail corrupts the census: 3 + 1 = 4', 'the defensive copy — copy in, copy out'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Solve one card from each battery, cold',
    steps: [
      'Take the drill as the register sets it. Three cards. Three benches. No unit chips in view. Card one comes from the predict bench: Integer a = 100, Integer b = 100, Integer c = 200, Integer d = 200, then print a == b and c == d. Card two comes from the find-the-bug bench — a TrailCatalog whose trails() getter returns the live list, and a caller who adds a fourth trail. Card three comes from the recognition bench: which structure answers contains in O(1)?',
      'So, card one. The two boxed 100s are served from the Integer cache — the shared object handed back for every value from −128 to 127. So a == b compares one object with itself, and prints true. The two boxed 200s stand outside the cache. Each boxing stamps a fresh object. And c == d compares two references that merely hold equal numbers: false.',
      'Now, card two. Name the trap first: the exposure bug. The getter hands out the live list. The caller’s add lands in the club’s own census. The next count reads 3 + 1 = 4 trails, where the club shipped three. The one-line fix is the defensive copy — return List.copyOf(trails). Now the caller’s add corrupts only the copy.',
      'Check card three. A recognition question is answered by the O-table, not by walking any code. ArrayList answers indexed get in O(1). TreeMap answers contains and put in O(log n), on the sorted keys. HashSet answers contains in O(1) — the hash lands the question directly in one bucket. So the answer is HashSet, cited by table, in one line.',
      'Hence the drill’s shape. The predict card was computed from the rungs. The bug card was named and fixed in one line. The recognition card was answered from the table, without a single run. Three dialects, one census. And every number used is a number the book already shipped.',
    ],
    answer: 'Card one prints true then false — the Integer cache serves −128 to 127. Card two is the exposure bug, fixed with the defensive copy: List.copyOf. Card three is HashSet — contains in O(1), straight from the O-table.',
  },
]

// ---------------------------------------------------------------------------
// seat 92 part part-jav92-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE REGISTER MAP: the book’s nine chapters priced   */
/* by three exams — the OCA lane over chs 1-6, the OCP lane over       */
/* chs 4-8, the AP CS A lane over chs 1-4, the double-billed span      */
/* chs 4-6 bracketed, and ch.9 standing outside all three registers.   */
/* ------------------------------------------------------------------ */

function jav92RegisterSvg(): string {
  const parts: string[] = []
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  parts.push(`<svg viewBox="0 0 800 384" role="img" aria-label="The register map: the book’s nine chapters priced by three exams. The Java SE Programmer I lane, the OCA, spans chs 1-6. The Programmer II lane, the OCP, spans chs 4-8. The AP CS A lane spans chs 1-4. The chapter ruler below lists ch.1 platform, ch.2 structures, ch.3 objects, ch.4 types, ch.5 robustness, ch.6 library, ch.7 concurrency, ch.8 craft, ch.9 synthesis. The span chs 4-6 is bracketed as billed on two registers. The footer states: the Java SE Programmer I, the OCA, covers chs 1-6; the Programmer II, the OCP, covers chs 4-8; the AP CS A units ride chs 1-4; ch.9, the synthesis, is the book’s own unit — no register bills it, all three are served by it.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" ${F} font-size="13" fill="#64748b">the register map — the book’s chapters priced by three exams</text>`)

  // dashed chapter guides (drawn first, the lanes cover the crossings)
  for (let k = 0; k <= 9; k++) {
    const x = 60 + k * 76
    parts.push(`<line x1="${x}" y1="44" x2="${x}" y2="200" stroke="#94a3b8" stroke-width="1.0" stroke-dasharray="3 3"/>`)
  }

  // the three register lanes
  parts.push(`<rect x="60" y="48" width="456" height="36" rx="8" fill="#2563eb"/>`)
  parts.push(`<text x="288" y="71" text-anchor="middle" ${F} font-size="13" font-weight="600" fill="#ffffff">Java SE Programmer I — the OCA · chs 1-6</text>`)
  parts.push(`<rect x="288" y="96" width="380" height="36" rx="8" fill="#059669"/>`)
  parts.push(`<text x="478" y="119" text-anchor="middle" ${F} font-size="13" font-weight="600" fill="#ffffff">Programmer II — the OCP · chs 4-8</text>`)
  parts.push(`<rect x="60" y="144" width="304" height="36" rx="8" fill="#7c3aed"/>`)
  parts.push(`<text x="212" y="167" text-anchor="middle" ${F} font-size="13" font-weight="600" fill="#ffffff">AP CS A units · chs 1-4</text>`)

  // the chapter ruler
  parts.push(`<line x1="60" y1="200" x2="744" y2="200" stroke="#334155" stroke-width="1.5"/>`)
  const names = ['platform', 'structures', 'objects', 'types', 'robustness', 'library', 'concurrency', 'craft', 'synthesis']
  for (let k = 0; k < 9; k++) {
    const cx = 60 + (k + 0.5) * 76
    parts.push(`<text x="${cx}" y="222" text-anchor="middle" ${F} font-size="12" fill="#1e293b">ch.${k + 1}</text>`)
    parts.push(`<text x="${cx}" y="240" text-anchor="middle" ${F} font-size="12" fill="#64748b">${names[k]}</text>`)
  }

  // the double-billed bracket
  parts.push(`<rect x="288" y="258" width="228" height="30" rx="6" fill="none" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="402" y="278" text-anchor="middle" ${F} font-size="12" fill="#d97706">chs 4-6 — billed on two registers</text>`)

  // the law strip
  parts.push(`<rect x="20" y="308" width="760" height="64" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="332" text-anchor="middle" ${F} font-size="13" fill="#ffffff">the Java SE Programmer I — the OCA — covers chs 1-6 · the Programmer II — the OCP — covers chs 4-8</text>`)
  parts.push(`<text x="400" y="354" text-anchor="middle" ${F} font-size="13" fill="#ffffff">the AP CS A units ride chs 1-4 · ch.9 — the synthesis — no register bills it; all three are served by it</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE CONSTRUCTOR-ORDER TRACE: the ladder for one   */
/* Guide construction (the static rung once, the super rung first,     */
/* the child rung last) beside the shared counter’s walk 0 → 5.        */
/* ------------------------------------------------------------------ */

function jav92TraceSvg(): string {
  const parts: string[] = []
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  parts.push(`<svg viewBox="0 0 800 344" role="img" aria-label="The constructor-order trace. Left panel, the ladder for one Guide construction, new Guide with Asha, 34, Pune, 2,400, 412: rung one, static, once at class load, the shared count starts 0; rung two, super, the Member body runs first, count incremented, printing member Asha born; rung three, child, the Guide body runs last, leadCount 3, printing guide Asha certified. Right panel, the shared counter — one class-level copy, five constructions: Asha through the Guide door lifts 0 to 1; Bala through the Member door 1 to 2; Chetan 2 to 3; Divya 3 to 4; Esha through the Guide door 4 to 5. The verdict chip reads count 5. The law strip: the super rung prints first — the parent body before the child body; five constructions, five increments — the one room lifts the count to 5.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" ${F} font-size="13" fill="#64748b">the constructor-order trace — the super rung first, the shared counter to 5</text>`)

  // left panel — the ladder
  parts.push(`<rect x="24" y="40" width="380" height="214" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="214" y="62" text-anchor="middle" ${F} font-size="12" font-weight="600" fill="#2563eb">the ladder — new Guide("Asha", 34, "Pune", 2400, 412)</text>`)
  const rungs = [
    { chip: 'STATIC · once', color: '#2563eb', l1: 'class load — the shared count starts 0', l2: 'one copy at class level, not in any object' },
    { chip: 'SUPER', color: '#059669', l1: 'Member body runs FIRST — count++', l2: 'prints member Asha born' },
    { chip: 'CHILD', color: '#7c3aed', l1: 'Guide body runs LAST — leadCount 3', l2: 'prints guide Asha certified' },
  ]
  for (let i = 0; i < rungs.length; i++) {
    const y = 78 + i * 58
    parts.push(`<rect x="36" y="${y}" width="96" height="20" rx="4" fill="${rungs[i].color}"/>`)
    parts.push(`<text x="84" y="${y + 14}" text-anchor="middle" ${F} font-size="12" fill="#ffffff">${rungs[i].chip}</text>`)
    parts.push(`<text x="142" y="${y + 8}" ${F} font-size="12" fill="#1e293b">${rungs[i].l1}</text>`)
    parts.push(`<text x="142" y="${y + 26}" ${F} font-size="12" fill="#334155">${rungs[i].l2}</text>`)
  }

  // right panel — the counter walk
  parts.push(`<rect x="428" y="40" width="348" height="214" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="602" y="62" text-anchor="middle" ${F} font-size="12" font-weight="600" fill="#059669">the shared counter — five constructions</text>`)
  const walk = [
    'Asha — Guide door · 0 → 1',
    'Bala — Member door · 1 → 2',
    'Chetan — Member door · 2 → 3',
    'Divya — Member door · 3 → 4',
    'Esha — Guide door · 4 → 5',
  ]
  for (let i = 0; i < walk.length; i++) {
    parts.push(`<text x="446" y="${88 + i * 24}" ${F} font-size="12" fill="#1e293b">${walk[i]}</text>`)
  }
  parts.push(`<rect x="444" y="208" width="316" height="34" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="602" y="230" text-anchor="middle" ${F} font-size="13" font-weight="600" fill="#ffffff">count reads 5</text>`)

  // the law strip
  parts.push(`<rect x="24" y="270" width="752" height="54" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="292" text-anchor="middle" ${F} font-size="13" fill="#ffffff">the super rung prints FIRST — the parent body before the child body</text>`)
  parts.push(`<text x="400" y="312" text-anchor="middle" ${F} font-size="13" fill="#ffffff">five constructions, five increments — the one room lifts the count to 5</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE LOST-UPDATE TRACE: the tiny walk — the        */
/* counter at 41, both desks reading 41, both writing 42, one sign-up   */
/* lost, the honest 43 struck through and never arriving.              */
/* ------------------------------------------------------------------ */

function jav92LostSvg(): string {
  const parts: string[] = []
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  parts.push(`<svg viewBox="0 0 800 312" role="img" aria-label="The lost-update trace. Top centre, the shared counter reads 41. Desk A, Pune, in three chips: read 41, add 1, write 42. Desk B, Nashik, in three chips: read the same stale 41, add 1, write 42 — desk B read the 41 before desk A’s write landed. Bottom left, the law strip: read, modify, write — three steps, not one; at scale, each desk 1,000, the honest 2,000. Bottom right, the honest 43 struck through — never arrives. The verdict: two sign-ups happened, the counter holds 42, one increment is lost.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" ${F} font-size="13" fill="#64748b">the lost update — the tiny walk 41 → 42 / 42</text>`)

  // the shared counter
  parts.push(`<rect x="310" y="38" width="180" height="38" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="62" text-anchor="middle" ${F} font-size="13" font-weight="600" fill="#dc2626">the shared counter · 41</text>`)

  // desk lanes
  const lanes = [
    { label: 'desk A — Pune', y: 94, color: '#2563eb' },
    { label: 'desk B — Nashik', y: 162, color: '#7c3aed' },
  ]
  const chips = ['read · 41', 'add 1', 'write · 42']
  for (const lane of lanes) {
    parts.push(`<text x="36" y="${lane.y + 23}" ${F} font-size="12" font-weight="600" fill="#1e293b">${lane.label}</text>`)
    for (let i = 0; i < chips.length; i++) {
      const x = 150 + i * 190
      parts.push(`<rect x="${x}" y="${lane.y}" width="140" height="36" rx="8" fill="none" stroke="${lane.color}" stroke-width="1.5"/>`)
      parts.push(`<text x="${x + 70}" y="${lane.y + 23}" text-anchor="middle" ${F} font-size="12" fill="#334155">${chips[i]}</text>`)
    }
  }
  parts.push(`<text x="400" y="216" text-anchor="middle" ${F} font-size="12" fill="#64748b">desk B read the SAME 41 — before desk A’s write landed</text>`)

  // the three-step census strip
  parts.push(`<rect x="24" y="232" width="460" height="64" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="254" y="256" text-anchor="middle" ${F} font-size="13" fill="#ffffff">read → modify → write — three steps, not one</text>`)
  parts.push(`<text x="254" y="276" text-anchor="middle" ${F} font-size="13" fill="#ffffff">at scale: each desk 1,000 — the honest 2,000</text>`)

  // the honest 43, struck
  parts.push(`<rect x="504" y="232" width="272" height="64" rx="8" fill="none" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="640" y="258" text-anchor="middle" ${F} font-size="13" font-weight="600" fill="#dc2626">the honest 43</text>`)
  parts.push(`<line x1="592" y1="254" x2="688" y2="254" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="640" y="282" text-anchor="middle" ${F} font-size="12" fill="#dc2626">never arrives</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks92c: Block[] = [
  {
    kind: 'heading',
    text: 'The recognition battery and the census table',
  },
  {
    kind: 'para',
    text: 'The third bench changes the dialect again, more quietly than the second. A recognition card neither runs a program nor fixes a fragment. It hands you a line, a signature or a name. Then it asks which law governs it. There is nothing to compute. There is nothing to repair. The answer is a **citation** — naming the law that rules — delivered in one line, from memory. The registers love these cards. They are cheap to ask and expensive to fake. Either the law is on your bench, or it is not. Six families cover the census. Every one of them was shipped in a unit of this book. Can you name the six yet? Be patient. They arrive now, one by one.',
  },
  {
    kind: 'para',
    text: 'The first two families are the oldest recognition questions in the language. They sit together, because both are decided by one inspection. Override versus overload is decided by the **signature** — the method name plus the parameter types, in order. An identical signature in a subclass is an **override**: the child version replaces the parent plate in the dispatch table. The @Override annotation verifies it at compile time. Anything different in the parameter list is an **overload** — a new door beside the old one, never a replacement. Checked versus unchecked is decided by the family tree. A checked exception extends Exception outside RuntimeException. IOException is the book’s standing example. The compiler enforces catch or declare on every call. An unchecked exception extends RuntimeException, and the compiler stays silent. NullPointerException, IllegalStateException and ConcurrentModificationException all live there.',
  },
  {
    kind: 'list',
    items: [
      'override — same name, same parameter types, in order, in a subclass: the parent plate is replaced; @Override asks the compiler to verify',
      'overload — same name, a different parameter list: a new door beside the old; the return type alone never decides it',
      'checked — extends Exception but not RuntimeException: the compiler enforces catch or declare on every path (IOException)',
      'unchecked — extends RuntimeException: no compiler enforcement; the program fails at run time if the case ever arises (NullPointerException, ConcurrentModificationException)',
    ],
  },
  {
    kind: 'para',
    text: 'The third family is the O-table — the cost census of the structures chapter, and the most-quoted recognition table on any register. The book’s roster lived in an ArrayList, because indexed get answers in O(1). The guides were counted through a HashSet, because contains answers in O(1) — the hash lands the question directly in one bucket. The sorted trail walk rode a TreeMap, because contains, get and put all answer in O(log n) on the sorted keys. The contrast row is the list that the array beat. A LinkedList answers indexed get in O(n), walking node by node from the head. Recognition here is pure recall. The structure is named. The operation is named. The cell of the table is the answer. Keep the table close. It answers fast.',
  },
  {
    kind: 'table',
    caption: 'The O-table — the cost census of the structures, exactly as the recognition battery asks it: the structure, the question, the answer.',
    head: ['The structure', 'The question', 'The answer'],
    rows: [
      ['ArrayList', 'indexed get', 'O(1)'],
      ['ArrayList', 'middle insert', 'O(n)'],
      ['HashSet', 'contains', 'O(1)'],
      ['TreeMap', 'contains · get · put', 'O(log n)'],
      ['LinkedList', 'indexed get', 'O(n)'],
    ],
  },
  {
    kind: 'para',
    text: 'The fourth family is PECS — the generics mnemonic of the type-machinery chapter: producer extends, consumer super. The question a parameter asks is direction. Does it feed you values? Or receive them from you? A parameter that produces T for your code is declared with extends. The whole DayTrip-plus-Expedition family of lists is accepted through it. A parameter that consumes the values you write is declared with super. The mnemonic prices both directions in four letters. And the register asks it as a fill-the-boundary card: given a copy helper, which wildcard belongs on which parameter? The fifth family is the five happens-before rules of the concurrency chapter — the memory discipline that restores order between threads. Program order within a thread. An unlock before every subsequent lock of the same monitor. A volatile write before every subsequent read of that field. Thread.start before every action in the started thread. And all actions in a thread before the join that returns. The rules chain transitively — a before-edge that piggy-backs through a common action still orders the ends. Five rules, one promise: order returns.',
  },
  {
    kind: 'list',
    items: [
      'program order — every action in a thread happens-before every later action in that same thread',
      'monitor order — an unlock happens-before every subsequent lock of the same monitor',
      'volatile order — a volatile write happens-before every subsequent read of that field',
      'start order — Thread.start happens-before every action in the started thread',
      'join order — all actions in a thread happen-before the join that returns from it',
    ],
  },
  {
    kind: 'para',
    text: 'The sixth family is the three concurrent collections — the library’s answer to the traps the plain collections set. ConcurrentHashMap is the lock-striped map. No full-table lock. get is lock-free. putIfAbsent is atomic. Iteration is weakly consistent — it does not throw ConcurrentModificationException. CopyOnWriteArrayList answers the fail-fast trap directly. Every iteration walks a snapshot. So removal during iteration is safe. BlockingQueue is the producer-consumer handoff. put blocks when the queue is full. take blocks when it is empty. And the two desks of the club’s ledger never race the counter again. Name the three. Cite the one-line law of each. The sixth family is owned. Three doors, and the traps close behind you.',
  },
  {
    kind: 'list',
    items: [
      'ConcurrentHashMap — the lock-striped map: no full-table lock, atomic putIfAbsent, weakly consistent iteration',
      'CopyOnWriteArrayList — the snapshot iterate: every reader walks an immutable copy; remove-during-iteration is safe',
      'BlockingQueue — the handoff: put blocks when full, take blocks when empty — the producer-consumer queue',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Recognition is the fastest point on the register — and the cheapest to keep',
    text: 'The six families answer in one line each. The signature decides. Catch or declare. The O-table cell. Producer extends, consumer super. The five happens-before rules. The three collections. That is roughly thirty seconds of recall for six marks. And the same recall reappears inside the other two batteries. The for-each remove trap is answered by the fail-fast law. The lost update by the happens-before rules. The erasure verdict by the generics discipline. Drill the census table until the one-line answers come without the walk. The walk is for the cards that compute. In five-year-old words: the verdict is the prize ribbon; the walk is how you win it.',
  },
  {
    kind: 'para',
    text: 'Now assemble the board. The census table is the whole lesson on one page. Eight question shapes. Eight find-the-bug traps. Six recognition families. Twenty-two rows, every row carrying its unit and its pinned witness. The table is the register’s-eye view of the book. Each row is a question a register has asked or will ask. Each unit chip is the chapter that shipped the answer. Each witness is the number or verdict the club’s own programs already produced there. Nothing in the table is new. That is the point of a census. Twenty-two rows. That is all.',
  },
  {
    kind: 'equation',
    latex: '8 + 8 + 6 = 22',
    note: 'The census arithmetic. Eight question shapes, eight find-the-bug traps, six recognition families: twenty-two rows on the board, every one carrying its unit and its pinned witness.',
  },
  {
    kind: 'table',
    caption: 'THE CENSUS TABLE — the 22 rows of the craft census, every row carrying its unit and its pinned witness.',
    head: ['#', 'The census row', 'Unit', 'The pinned witness'],
    rows: [
      ['1', 'the constructor order', 'ch.3-4', 'the static counter to 5 — the super rungs first'],
      ['2', 'the dispatch', 'ch.4', 'a Member variable holding a Guide answers 1,920'],
      ['3', 'the erasure verdict', 'ch.4', 'both lists are java.util.ArrayList at run time'],
      ['4', 'the close order + suppressed', 'ch.5', 'opened A, B — closed B, A; the rider at getSuppressed()[0]'],
      ['5', 'the pipeline laziness', 'ch.6', 'a filter without a terminal does nothing'],
      ['6', 'the lost update', 'ch.7', 'the tiny walk 41 → 42/42 — the honest 43 never arrives'],
      ['7', 'the Integer cache', 'ch.8', '−128 to 127: 100 true, 200 false'],
      ['8', 'the boxed comparison', 'ch.8', '== on boxed values compares references, not numbers'],
      ['9', 'the empty catch', 'ch.5', 'the counsel’s item 77 — never ignore an exception'],
      ['10', 'the forgotten close', 'ch.5', 'the leak — the header owns the close'],
      ['11', 'the for-each remove', 'ch.6', 'ConcurrentModificationException — removeIf is the fix'],
      ['12', 'the mutable key', 'ch.6', 'the mutated key is stranded in its old bucket'],
      ['13', 'the this-escape', 'ch.7', 'this published mid-construction — the half-built read'],
      ['14', 'the blind Optional get', 'ch.8', 'NoSuchElementException on the empty'],
      ['15', 'the null-returning find', 'ch.8', 'the caller’s NullPointerException — empty, never null'],
      ['16', 'the exposure bug', 'ch.8', 'the caller’s 4th trail corrupts the census: 3 + 1 = 4'],
      ['17', 'override vs overload', 'ch.4', 'the signature decides — identical replaces, different adds a door'],
      ['18', 'checked vs unchecked', 'ch.5', 'IOException checked — catch or declare'],
      ['19', 'the O-table', 'ch.6', 'ArrayList get O(1) · HashSet contains O(1) · TreeMap O(log n)'],
      ['20', 'PECS', 'ch.4', 'producer extends, consumer super'],
      ['21', 'the five happens-before rules', 'ch.7', 'program order · monitor · volatile · start · join'],
      ['22', 'the three concurrent collections', 'ch.7', 'ConcurrentHashMap · CopyOnWriteArrayList · BlockingQueue'],
    ],
  },
  {
    kind: 'para',
    text: 'The census closes with its own arithmetic — the two pipelines that carried the book’s numbers through the library spine. The ratings pipeline is the shorter one. It holds the five post-trek ratings, one per member, recited from the robustness chapter and streamed through the library chapter’s terminals. The whole-roster pipeline is the fee census the book has totalled since its second chapter. Count, sum, mean — answered by three terminals on one source. Both pipelines are pinned. Both are asked cold. Try both on paper first. The numbers are old friends.',
  },
  {
    kind: 'derivation',
    title: 'The ratings average, cold',
    statement: 'The five ratings {4, 5, 4, 5, 3} ride the pipeline mapToInt, sum and average — derive the honest mean one terminal at a time.',
    steps: [
      {
        label: 'The source',
        formula: '4 + 5 + 4 + 5 + 3',
        explanation: 'Five ratings, one per member — the post-trek scores the club filed in the robustness chapter, carried unchanged into the census.',
      },
      {
        label: 'The map',
        explanation: 'mapToInt converts each rating to an int. It hands the pipeline an IntStream. The intermediate is a recipe — built lazily, run only when a terminal pulls.',
      },
      {
        label: 'The sum',
        formula: '4 + 5 + 4 + 5 + 3 = 21',
        explanation: 'The sum terminal pulls the pipeline once. The five ratings total 21 — the pinned witness of the ratings census.',
      },
      {
        label: 'The average',
        formula: '21 / 5 = 4.2',
        explanation: 'The count of ratings is 5, and 21 over 5 lands at 4.2 — the honest mean, carried in one line.',
      },
    ],
    result: 'The ratings pipeline answers 4.2 — mapToInt on the five ratings, sum 21, average 4.2 — the whole derivation one pull of a terminal.',
  },
  {
    kind: 'table',
    caption: 'The census arithmetic — the two pipelines recited, with their sources, their terminals and their verdicts. Every number is pinned.',
    head: ['The pipeline', 'The source', 'The terminals', 'The verdict'],
    rows: [
      ['the ratings pipeline', 'the five ratings {4, 5, 4, 5, 3}', 'mapToInt · sum · average', 'sum 21 — average 4.2'],
      ['the whole-roster terminals', 'the five filed fees', 'count · sum · average', 'count 5 · sum 10,400 · mean 2,080'],
    ],
  },
  {
    kind: 'formula',
    name: 'The whole-roster mean',
    latex: '10400 / 5 = 2080',
    note: 'The fee census the book has totalled since ch. 2 — five members, 10,400 rupees filed, the honest mean 2,080 — answered by three terminals on one roster stream.',
  },
  {
    kind: 'heading',
    text: 'The registers and the doorstep to the review',
  },
  {
    kind: 'para',
    text: 'Name the registers. The census serves three of them, and it weights none of them. The Java SE Programmer I exam — the OCA — covers chs 1-6 of this book. That is the platform through the library spine. The Java SE Programmer II exam — the OCP — covers chs 4-8. That is the type machinery through the effective craft. The AP Computer Science A course rides chs 1-4. That is the platform through the type machinery. One book. Three bills of lading. One census that serves all three. The rows are simply weighted differently by each register. The AP course never asks the lost update. The OCP leans on the recognition families and the traps. The OCA asks the constructor order, the close order and the laziness verdicts.',
  },
  {
    kind: 'para',
    text: 'Read the map and notice the double billing. Chs 4-6 sit on two registers at once. The type machinery, the robustness machinery and the library spine are the ground both professional exams price. Chapter 9 stands outside all three. The synthesis is the book’s own unit — billed by no register, serving every one of them. That asymmetry is the honest last word on the book’s shape. The registers price the material. The synthesis prices the understanding. And the reader who owns both can sit any exam the platform’s ecosystem sets. These are the same doorsteps lesson 9.1 named. Backend Engineering’s Spring ecosystem beyond. The JVM’s language family beside. And the shelf’s next book waiting. One map. Learn its lanes.',
  },
  {
    kind: 'figure',
    caption: 'The register map — the book’s nine chapters priced by three exams. The OCA lane spans chs 1-6, the OCP lane spans chs 4-8, the AP CS A lane spans chs 1-4; the bracket marks chs 4-6 as billed on two registers, and ch.9 — the synthesis — stands outside all three, serving each of them.',
    svg: jav92RegisterSvg(),
  },
  {
    kind: 'para',
    text: 'The study method is the one the eight reviews shipped, and this census completes it. One unit per week. One seat per day. The map redrawn on the middle day. The doorstep marked on the last. Walk a chapter’s lessons. Re-run its worked programs on paper. Drill its pinned numbers cold. Rest before the next week begins. The final week is this board. Cover the unit chips. Read each row’s name. Recite its witness from memory. Then uncover the chip and confirm the unit. Twenty-two rows at thirty seconds a row is eleven minutes a day for a week. And at the end of it, the census is not revision any more. It is reflex. You already own the rows. Now own the calendar.',
  },
  {
    kind: 'para',
    text: 'One doorstep remains inside the book. The next lesson is 9.R — the whole-book review, the last lesson of the last chapter. The platform is recited one final time, every witness on one page. The four poles’ provenance is cashed. And the reader is handed to the doors. One door is the server ecosystem of Backend Engineering. There the dependency injection of ch. 8 and the annotations of ch. 5 become a living framework. Another door is the JVM’s modern language family. The third is the shelf’s resumption — the DBMS book, standing at 2 of 10. This census is the review’s drill book. 9.R will ask the rows one last time. And the reader who owns this lesson answers from reflex, not from recall.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census stands',
    text: 'The book taught nine chapters in thirty-eight lessons. The registers will price that material in three dialects — predict, find, recognize — forever. The census is the standing answer: 8 shapes + 8 traps + 6 families, 22 rows, every row carrying its unit and its pinned witness. Learn the rows, and you do not need the book to pass the registers. Own the walks, and you do not need the rows. Do both, and the platform is yours for a career. That was the point of the whole book. You have carried it well.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The card hands over the two classes. Member holds a static counter, incremented in its constructor. Guide extends Member and prints a second line after its super call. Then come five constructions in roster order: Asha and Esha through the Guide door, Bala, Chetan and Divya through the Member door. What does the console show for the two Guide constructions? And what does count read at the end?',
        options: [
          'guide Asha certified, then member Asha born — the child body prints first — and count ends at 5.',
          'member Asha born only — the Guide body never runs — and count ends at 3.',
          'member Asha born, then guide Asha certified — but count ends at 3, because the Guide constructions dodge the increment.',
          'member Asha born, then guide Asha certified — the super rung first — and count ends at 5: five constructions, one increment each, in the one room.',
          'member Asha born, then guide Asha certified — but each Guide construction pays the increment twice, so count ends at 7.',
        ],
        answer: 3,
        explain: 'Option 3 is the honest walk. The super rung runs the Member body before the Guide body. The compiler inserts the free super(name, fee) call even when none is written. So member Asha born comes before guide Asha certified. And five constructions pay five increments in the one room, landing count at 5. Option 0 reverses the ladder. The child body cannot run before the parent body it extends. Option 1 invents a silent child body — the Guide body runs after the super rung — and drops the two Guide increments. Two errors in one option. Option 2 gets the printing right but invents a dodged increment. The Guide door’s super call walks straight into the one room where the increment lives. Option 4 invents a double increment. A Guide construction is one construction. The super rung is where the increment lives, not an extra fee on top of it.',
      },
      {
        q: 'A Member variable holds a Guide — Member m = new Guide("Asha", 34, "Pune", 2400, 412). The Guide overrides annualFee() to return the 80 percent guide discount. Member’s version returns the filed fee. What does System.out.println(m.annualFee()) print?',
        options: [
          '1,920 — the compiler checks the call against Member, but dispatch prices it on the Guide object on the heap: the override answers.',
          '2,400 — the variable’s declared type is Member, so the parent method answers.',
          '1,920 only after an explicit cast to Guide; through a Member variable the parent method answers.',
          'The program does not compile — a Member variable cannot name a Guide object.',
          '4,800 — the call runs both bodies, parent then child, and the answers add.',
        ],
        answer: 0,
        explain: 'Option 0 states the two-sided law. The declared type decides what COMPILES — annualFee() must exist on Member. The heap object decides what RUNS. So the Guide override answers 1,920, the pinned discount $2,400 \\times 0.8 = 1,920$. Option 1 prices the call by the variable. That is the classic error this card exists to catch. The override replaced the parent plate in the dispatch table the moment it compiled. Option 2 invents a cast requirement. Through a parent variable an override answers directly. A cast is needed only for child-only methods, which annualFee() is not. Option 3 invents a compile failure. A Guide IS-A Member, so the assignment is legal by the substitution the whole inheritance ladder built. Option 4 invents double dispatch. Java runs exactly one version, chosen by the dynamic type. The parent body is replaced, not stacked.',
      },
      {
        q: 'The card declares an ArrayList of Trail and an ArrayList of Member, then prints trails.getClass() == members.getClass(). What does the console show?',
        options: [
          'true — at run time both objects are java.util.ArrayList; the type argument is erased.',
          'false — each list carries its element type into run time.',
          'The program does not compile — == cannot compare two unrelated List references.',
          'true only while both lists are empty; add elements and it prints false.',
          'false — one side is ArrayList and the other is a compiler-generated List-of-Trail class.',
        ],
        answer: 0,
        explain: 'Option 0 is the erasure verdict. Both getClass() calls answer the one raw class java.util.ArrayList. So the Class objects are identical, and == prints true. The element types were compile-time labels, struck through before run time. Option 1 describes reification — the design Java does not use. The runtime carries no memory of the type argument. Option 2 invents a compile error. The comparison is between two Class objects, which is perfectly legal. Option 3 invents state-dependent types. Emptiness changes nothing. The class of a list is settled at construction, not by its contents. Option 4 invents a compiler-generated class per type argument. That is exactly what erasure prevents. There is one ArrayList class, not a family of them.',
      },
      {
        q: 'The tiny walk. The shared counter holds 41. Desk A reads 41, adds one, and writes 42. Desk B — holding the same stale 41 it read before A’s write landed — adds one and writes 42 too. What does the counter hold? And what never arrives?',
        options: [
          '43 — the second write builds on the first, so both increments land.',
          '42 — both desks wrote 42 from the same stale 41: one sign-up is lost, and the honest 43 never arrives.',
          '44 — each desk adds one to the counter it last saw, and the increments double.',
          'The program throws IllegalStateException — the language detects the collision at the second write.',
          'Either 42 or 43 — the outcome is random, so no honest prediction exists.',
        ],
        answer: 1,
        explain: 'Option 1 is the pinned tiny walk. The read-modify-write is three steps, not one. Desk B read the 41 that desk A was about to replace. So B’s write lands 42 over A’s 42. Two sign-ups, one lost, the honest 43 never arrives. Option 0 assumes the writes compose. They do not. The second write clobbers the first; it does not build on it. Option 2 double-counts. Only one increment per desk ever happens, and both desks wrote 42. Option 3 invents language-level collision detection. The race is silent by design — that is precisely the trap. Option 4 is half honest and wholly wrong for this card. Other interleavings can indeed reach 43, which is why the race is dangerous. But the walk as printed — both desks holding 41, both writing 42 — deterministically holds 42. And that is the verdict the register asks for.',
      },
      {
        q: 'The card boxes four ints — Integer a = 100, Integer b = 100, Integer c = 200, Integer d = 200 — then prints a == b and c == d. What do the two lines show?',
        options: [
          'true and true — == on two boxed values always compares the numbers inside.',
          'false and false — == on two references never compares numbers.',
          'true and false — the cache serves −128 to 127, so the two boxed 100s are one shared object, while the two boxed 200s are two distinct objects.',
          'false and true — the cache compiles fresh objects for the small values and shares the large ones.',
          'The program does not compile — == cannot be applied to Integer references.',
        ],
        answer: 2,
        explain: 'Option 2 is the pinned cache verdict. The Integer cache hands back one shared object for every value from −128 to 127. So the two boxed 100s are the same object, and == prints true. 200 stands outside the cache. So the two boxing conversions stamp two distinct objects, and == prints false. Option 0 describes unboxing semantics. If one side of the comparison were the primitive int, the boxed side would unbox and the numbers would compare. Between two Integer references, == is identity, not arithmetic. Option 1 overstates. Within the cache the two references genuinely are one object. So true is not merely possible there — it is guaranteed. Option 3 inverts the cache bounds. The small values are shared; the large values fresh. Option 4 invents a compile error. == is legal on references. It compares identities — which is exactly why the register sets the card on it.',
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
            q: 'The close-order card, cold. A try-with-resources header opens roster.txt (A), then audit.txt (B). The body throws IOException("ledger torn"). On the way out, B’s close throws IOException("log jam"), and A’s close is clean. (a) In which order do the closes run? (b) Which exception does the caller catch, and which role does the other play? (c) How is the second one carried out?',
            solution: [
              'Take the header as the law. Resources are closed in the REVERSE of their creation order. So A then B at creation means B then A at the close. audit.txt’s writer closes first. The roster reader closes second.',
              'So, the body’s throw is the primary. ledger torn is the exception that propagates to the caller’s arm. The body’s story is always the leading one.',
              'Now, B’s close throws on the way out. Because a primary is already in flight, log jam is not lost and not primary. It is attached as a suppressed exception, riding alongside.',
              'Check the close that follows. A’s close runs second and is clean. So no third story is added — one primary, one rider, both preserved.',
              'Hence the caller catches ledger torn, and log jam is carried out by ex.getSuppressed()[0] — the reverse close order and the suppressed rider, both on one card.',
            ],
            answer: 'Closed B then A — the reverse of creation; the caller catches the primary ledger torn; log jam rides alongside as suppressed, carried out by getSuppressed()[0].',
          },
          {
            q: 'The laziness card, cold. The desk writes roster.stream().filter(m -> m.getTier() == \'G\') and stops. No terminal anywhere. (a) What runs when that statement executes? (b) How many passes over the roster happen? (c) What changes when .count() is appended? (d) What does the count answer, and what would the two survivors’ fees total?',
            solution: [
              'Take the fragment exactly as written. A source. One intermediate operation. And no terminal. The pipeline is a recipe — assembled, never cooked.',
              'So, nothing runs: intermediates are lazy, and a filter without a terminal does nothing — the pinned laziness verdict.',
              'Now, append .count(). The terminal is the tap. It pulls the source once, and only then does the filter’s test run — member by member, in one pass.',
              'Check the roster the filter walks: five members, two of tier G — Asha and Esha — so count answers 2.',
              'Hence the verdicts: 0 passes with no terminal, one pass with it. The count is 2. And the two guides’ filed fees total 2,400 + 2,400 = 4,800 — the guides filter of the census.',
            ],
            answer: 'Nothing runs and zero passes happen with no terminal; with .count() appended, one pass runs, count answers 2 (Asha and Esha), and the two guides’ fees total 4,800.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The find-the-bug card. The desk wants Chetan — the one maintenance-tier member — off the roster copy. It writes for (Member m : roster) { if (m.getTier() == \'M\') roster.remove(m); }. (a) Name the trap. (b) Why does the very next iteration throw ConcurrentModificationException? (c) Write the one-line fix. (d) How many members remain, and why does the fixed line not throw?',
            solution: [
              'Take the fragment as the register hands it over: an enhanced for over roster, with a structural remove from the same roster inside the loop body.',
              'So, name the trap: the for-each remove — a standing row of the census’s trap bench, unit ch.6.',
              'Now, why it throws. The enhanced for walks a hidden iterator. That iterator expects the list it was handed. The structural change invalidates it. And the very next hasNext or next ask detects the change and throws ConcurrentModificationException.',
              'Check the fix, one line: roster.removeIf(m -> m.getTier() == \'M\'); — the library’s own door. It removes every match in a single managed pass.',
              'Hence the outcome: Chetan removed, 4 of the 5 members remain, and no exception. removeIf makes its structural changes on its own terms, never under an iterator’s feet.',
            ],
            answer: 'The trap is the for-each remove; the hidden iterator detects the mid-loop structural change and throws on the next ask; the fix is roster.removeIf(m -> m.getTier() == \'M\'); and 4 of 5 members remain.',
          },
          {
            q: 'The constructor-order card, restored to the full doors. Member declares private static int count = 0. Its 6-arg room increments it, and its six fields are assigned there. Guide extends Member. It confers the G tier itself through a 5-fact door, and its body adds leadCount 3. The desk constructs the roster in roster order — Asha and Esha through the Guide door, Bala, Chetan and Divya through the Member door. Each construction prints its rung lines as in Illustration 1. (a) Trace new Guide("Asha", 34, "Pune", 2400, 412) rung by rung, and predict all seven fields of the newborn. (b) Give the console order. (c) What does count read at the end?',
            solution: [
              'Take the ladder in order. The static rung ran once at class load — count set to 0. Asha’s construction then climbs rung by rung, the super rung first.',
              'So, the super call is super("Asha", 34, "Pune", \'G\', 2400, 412). The Guide class confers the guide tier itself. The Member room assigns all six parent fields — name Asha, age 34, city Pune, tier G, fee 2,400, km 412. Then it increments count 0 → 1 and prints member Asha born.',
              'Now, the child rung runs last. The Guide body adds leadCount 3 and prints guide Asha certified. Seven fields on the newborn. The parent half was complete before the child half began.',
              'Check the remaining constructions. Bala, Chetan and Divya walk the plain 6-arg door — count 2, 3, 4. Esha’s Guide door lifts the counter to 5, printing her member line, then her guide line.',
              'Hence the console in order: member Asha born, guide Asha certified, member Bala born, member Chetan born, member Divya born, member Esha born, guide Esha certified. And count reads 5 — one increment per construction, in the one room.',
            ],
            answer: 'Asha’s newborn carries name Asha, age 34, city Pune, tier G, fee 2,400, km 412, leadCount 3 — the six parent fields assigned in the Member room before the Guide body ran. The console prints the two Guide constructions parent-line-first; count ends at 5.',
            figures: [
              {
                caption: 'The constructor-order trace. The ladder for one Guide construction: the static rung once at class load; the super rung (the Member body) first, with the increment; the child rung (the Guide body) last. Beside it, the shared counter’s walk 0 → 5 across the five roster constructions.',
                svg: jav92TraceSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The lost-update card, cold. The shared registration counter holds 41. Desk A in Pune reads 41. Desk B in Nashik reads 41 before A’s write lands. A adds one and writes 42. B adds one and writes 42. (a) Name the three-step census that failed. (b) What does the counter hold, and what happened to the honest 43? (c) Name the two doors that restore honesty, and state the broken counter at scale — the two-desk 1,000-each walk and its honest total.',
            solution: [
              'Take the walk as printed. Read — modify — write: three separate steps. The language never promised that the three-step sequence was atomic. And the two desks interleaved inside it.',
              'So, both desks held the same stale 41. A’s write of 42 landed first. Then B’s write of 42 landed on top of it. The second write clobbers; it does not compose.',
              'Now, the verdict: the counter holds 42; two sign-ups happened; one is lost; the honest 43 never arrives — the pinned tiny walk of the census.',
              'Check the two doors that restore honesty. The lock door: synchronized makes the read-modify-write one indivisible step per desk. So each desk’s 1,000 lands whole, and the total is the honest 2,000. The CAS door: the compare-and-swap write retries when the expected value has moved underneath it. So desk B cannot write 42 over 42 unnoticed.',
              'Hence the card’s lesson. The race is silent — no exception, no log, just a wrong number. That is exactly why the concurrency census bills it as the standing trap. And it is why the two doors are drilled until they are reflex.',
            ],
            answer: 'The failed sequence is the non-atomic read-modify-write; the counter holds 42 with the honest 43 never arriving; the lock door and the CAS door both restore honesty, and at scale the two desks’ 1,000-each totals land as the honest 2,000.',
            figures: [
              {
                caption: 'The lost-update trace. The shared counter sits at 41. Both desks read the same 41, and both write 42. The left strip carries the three-step read → modify → write census. On the right, the honest 43 is struck through — never arriving.',
                svg: jav92LostSvg(),
              },
            ],
          },
          {
            q: 'The census arithmetic, cold. (a) State the census table’s row count and its three bands. (b) The ratings pipeline: give the source, the sum and the average. (c) The whole-roster terminals: give the count, the sum and the mean. (d) Name the register that bills chs 4-8, and the span that is billed on two registers at once.',
            solution: [
              'Take the board band by band: 8 question shapes + 8 find-the-bug traps + 6 recognition families. The census table carries 22 rows, every row with its unit and its pinned witness.',
              'So, the ratings pipeline: the five ratings {4, 5, 4, 5, 3} ride mapToInt, the sum terminal answers 21, and the average is $21 / 5 = 4.2$.',
              'Now, the whole-roster terminals on the five filed fees: count answers 5, sum answers 10,400, and the mean is $10,400 / 5 = 2,080$.',
              'Check the registers. The Java SE Programmer II — the OCP — bills chs 4-8. The OCA bills chs 1-6, and the AP CS A units ride chs 1-4. So the span billed on two registers at once is chs 4-6.',
              'Hence the arithmetic and the map in one recitation. 8 + 8 + 6 = 22 rows; 21 and 4.2 on the ratings pipeline; 5, 10,400 and 2,080 on the whole roster; the OCP over chs 4-8; chs 4-6 double-billed.',
            ],
            answer: '8 + 8 + 6 = 22 rows. The ratings: {4, 5, 4, 5, 3}, sum 21, average 4.2. The whole roster: count 5, sum 10,400, mean 2,080. The OCP bills chs 4-8; the OCA chs 1-6; the AP units chs 1-4 — so chs 4-6 are billed on two registers at once.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 9R part part-jav9R-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE BOOK MAP: the nine chapters as one closing      */
/* map — each bar’s length carries its lesson census (4 / 6 / 4 / 4 /  */
/* 4 / 4 / 5 / 4 / 3 = 38), each bar naming its standing witness;    */
/* the four poles stand beneath as the cornerstones, and the closing  */
/* strip prices the whole census.                                      */
/* ------------------------------------------------------------------ */

function jav9RBookSvg(): string {
  const chapters = [
    { chip: 'ch.1', lessons: 4, title: 'the platform chapter — 4 lessons', w: 'the JVM contract · the file census' },
    { chip: 'ch.2', lessons: 6, title: 'the vocabulary chapter — 6 lessons', w: 'fees 10,400 · the mean 2,080' },
    { chip: 'ch.3', lessons: 4, title: 'the objects chapter — 4 lessons', w: 'the constructor census · five objects' },
    { chip: 'ch.4', lessons: 4, title: 'the type machinery — 4 lessons', w: 'the dispatch 1,920 · trips 6,000 / 7,000' },
    { chip: 'ch.5', lessons: 4, title: 'the robustness machinery — 4 lessons', w: 'refunds 500 / 250 · ratings 21' },
    { chip: 'ch.6', lessons: 4, title: 'the library spine — 4 lessons', w: 'the sorted walk · the guides 4,800' },
    { chip: 'ch.7', lessons: 5, title: 'the concurrency craft — 5 lessons', w: 'the honest 2,000 · the honest 43' },
    { chip: 'ch.8', lessons: 4, title: 'the effective craft — 4 lessons', w: 'itinerary 8,400 / 9,400 · the cache' },
    { chip: 'ch.9', lessons: 3, title: 'the synthesis — 3 lessons', w: 'the strip 52,400' },
  ]
  const poles = [
    { x: 36, name: 'Core Java 12e', role: 'the reference arc' },
    { x: 293, name: 'Thinking in Java 4e', role: 'the WHY pole' },
    { x: 550, name: 'Effective Java 3e', role: 'the idioms' },
    { x: 807, name: 'Java Concurrency in Practice', role: 'the craft' },
  ]
  let s = '<svg viewBox="0 0 1092 508" role="img" aria-label="The book map. Nine chapter bars whose lengths carry the lesson census: chapter 1 the platform chapter, 4 lessons, the JVM contract and the file census; chapter 2 the vocabulary chapter, 6 lessons, the fees 10,400 and the mean 2,080; chapter 3 the objects chapter, 4 lessons, the constructor census and five objects; chapter 4 the type machinery, 4 lessons, the dispatch 1,920 and the trips 6,000 and 7,000; chapter 5 the robustness machinery, 4 lessons, the refunds 500 and 250 and the ratings 21; chapter 6 the library spine, 4 lessons, the sorted walk and the guides 4,800; chapter 7 the concurrency craft, 5 lessons, the honest 2,000 and the honest 43; chapter 8 the effective craft, 4 lessons, the itinerary 8,400 and 9,400 and the cache; chapter 9 the synthesis, 3 lessons, the strip 52,400. Beneath, the four cornerstones: Core Java 12e the reference arc, Thinking in Java 4e the WHY pole, Effective Java 3e the idioms, Java Concurrency in Practice the craft. The closing strip: the book closes at 9 of 9 with 38 lessons, the census 4 plus 6 plus 4 plus 4 plus 4 plus 4 plus 5 plus 4 plus 3, the four-pole home complete.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="546" y="26" font-size="13" fill="#64748b" text-anchor="middle">the book map — nine chapters, one closing census, the four poles as cornerstones</text>'
  chapters.forEach((c, i) => {
    const y = 48 + i * 36
    const barW = c.lessons * 95
    s += `<rect x="36" y="${y + 3}" width="46" height="22" rx="5" fill="${i === 8 ? '#059669' : '#2563eb'}"/>`
    s += `<text x="59" y="${y + 18}" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${c.chip}</text>`
    s += `<rect x="90" y="${y}" width="${barW}" height="28" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`
    s += `<text x="100" y="${y + 18}" font-size="12" fill="#1e293b">${c.title}</text>`
    s += `<text x="${90 + barW + 12}" y="${y + 18}" font-size="12" fill="#64748b">${c.w}</text>`
  })
  s += '<text x="546" y="384" font-size="12" fill="#64748b" text-anchor="middle">the cornerstones — the book’s provenance, the four poles cashed</text>'
  poles.forEach(p => {
    s += `<rect x="${p.x}" y="392" width="249" height="62" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`
    s += `<text x="${p.x + 124}" y="418" font-size="13" fill="#1e293b" text-anchor="middle" font-weight="700">${p.name}</text>`
    s += `<text x="${p.x + 124}" y="440" font-size="12" fill="#7c3aed" text-anchor="middle">${p.role}</text>`
  })
  s += '<rect x="36" y="466" width="1020" height="28" rx="6" fill="#1e293b"/>'
  s += '<text x="546" y="485" font-size="13" fill="#ffffff" text-anchor="middle">the book closes at 9 of 9 — 38 lessons · 4 + 6 + 4 + 4 + 4 + 4 + 5 + 4 + 3 · the four-pole home complete</text>'
  s += '</g></svg>'
  return s
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 9.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson92: Lesson = {
  id: 'jav-craft-census',
  number: '9.2',
  title: 'The Craft Census',
  concepts: [
    'the exam census: everything the book taught, priced the way the registers ask it; THE EIGHT QUESTION SHAPES: the constructor order (chs 3-4), the dispatch (ch.4), the erasure verdict (ch.4), the close order + suppressed (ch.5), the pipeline laziness (ch.6), the lost update (ch.7), the Integer cache (ch.8), the boxed comparison (ch.8)',
    'THE PREDICT-THE-OUTPUT BATTERY: the constructor-order walk (the static counter to 5, the super rungs first); the dispatch verdict (a Member variable holding a Guide answering 1,920 through the override); the erasure verdict (both lists java.util.ArrayList at runtime); the close-order walk (two resources closed reverse, the suppressed rider)',
    'THE FIND-THE-BUG BATTERY: the empty catch (EJ 77); the forgotten close; the for-each remove (the ConcurrentModificationException); the blind Optional get; the null-returning find; the mutable key; the exposure bug; the this-escape — eight traps with their one-line fixes',
    'THE RECOGNITION BATTERY: override vs overload; checked vs unchecked; the O-table (ArrayList get O(1), HashSet contains O(1), TreeMap O(log n)); PECS; the five happens-before rules; the three concurrent collections; THE CENSUS TABLE: 8 shapes + 8 traps + 6 families = 22 rows, every row carrying its unit and its pinned witness',
    'the close: the OCA/OCP registers named for the whole book (the Java SE Programmer I covers chs 1-6; the Programmer II covers chs 4-8; the AP CS A units ride chs 1-4); the study method recited (the week plans of the eight reviews); the doorstep to the final review',
  ],
  objectives: [
    'recite the eight question shapes and their chapters',
    'walk a constructor-order predict-the-output cold',
    'solve one trap from each battery and name its one-line fix',
    'recite the census table’s 22 rows with their witnesses',
    'map the book’s chapters onto the OCA/OCP/AP registers',
  ],
  prerequisites: [
    'jav-platform-one-page',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
    'cs-jav-jcip',
    'cs-jav-tij4e',
  ],
  blocks: [...blocks92a, ...blocks92b, ...blocks92c],
}

