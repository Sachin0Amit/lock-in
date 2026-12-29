import type { Block, Lesson } from '../../src/data/library/types'
export const blocks5Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The Unit Census — Four Lessons, One Arc',
  },
  {
    kind: 'para',
    text: 'Unit 5 is complete: three content lessons plus this review make four, and together they answer the one question the first four chapters kept postponing — what happens when the trip goes wrong. The Sahyadri Trek Club of Pune, founded 2016 and deep in its 2026 club year, has walked its roster of five members — Asha, Bala, Chetan, Divya and Esha, annual fees from 1,800 to 2,400 rupees — up three trails priced 500, 450 and 400, and every chapter until now assumed the paperwork went through. Chapter 5 stopped assuming. Lesson 5.1 opened the failure doors, lesson 5.2 opened the resource discipline, lesson 5.3 opened the wiring layer — and this review ties the three into one arc, recites the census, drills the exam craft, and ends at the doorstep of chapter 6.',
  },
  {
    kind: 'para',
    text: 'The review runs in four moves, and the order is the pedagogy. First the census: every lesson recited with its pinned witnesses — the specific numbers the unit verified — so that anything unfamiliar is flagged for a re-read before the trail continues. Second the concept map: the three seats drawn as stations on one trail, then walked edge by edge, because the connections are the curriculum — the throw feeds the hierarchy, the hierarchy decides the verdict, the verdict meets the resource, the resource meets the metadata. Third the exam craft: the three question shapes this unit is tested by — predict-the-compile, find-the-bug and recognition trivia — each drilled with a worked chain. Fourth the plan and the doorstep: a five-day schedule for making the unit permanent, and the census of chapter 6 waiting on the other side. Read with a pencil; every number below is one you have already met.',
  },
  {
    kind: 'para',
    text: 'Lesson 5.1 owned the failure doors, and it began where every honest failure lesson begins: with the hierarchy. Throwable sits at the root of one tree, and four names matter in it — Throwable splits into Error and Exception, and Exception splits again into RuntimeException and the checked rest. The verdict follows the branch: Error and RuntimeException are unchecked, so the compiler never demands a handler, while every other Exception is checked, so catch or declare is the law. The club priced both branches with classes of its own: class RefundDeniedException extends Exception is the checked door, a recoverable condition — the member can rebook — while class RatingBugException extends RuntimeException is the unchecked door, a programming error whose fix is code, not a handler. That pair is the unit’s first emblem, and the concept map at this section’s end draws it whole.',
  },
  {
    kind: 'para',
    text: 'The refund walk put rupees on the verdict. The header public int refund(int daysBefore) throws RefundDeniedException advertises the failure door beside the return type — chapter 4’s Refundable default refundPercent cashed into the walk — and the walk on a Kalsubai seat priced 500 runs three windows: 8 days before departure returns 100 percent, 500 back; 3 days returns 50 percent, 250 back; and the day of departure, 0 days, is REFUSED — RefundDeniedException thrown, the van leaves, the seat released, no rupees back. Across the two paying windows the walk refunds $500 + 250 = 750$, and the refusal window refunds nothing at all. The unchecked branch earned its own witness in the ratings census: five guide ratings {4, 5, 4, 5, 3} summing to 21 with the honest mean $21 / 5 = 4.2$, and the walk that asks for index 5 in a length-5 array — the compiler waves it through, and the run time answers ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5. Your fault, the lesson said: the test was yours to write.',
  },
  {
    kind: 'para',
    text: 'The craft close priced the handling itself. The multi-catch — catch (RefundDeniedException | RatingBugException e) — is one handler for two unrelated types, and the pipe is never a hierarchy: the two arms are peers, not parent and child. The chaining witness — new RefundDeniedException("seat 500 lost: the van is full", cause) — wraps the layered story so getCause() can tell it back, message and cause travelling together. And the Effective Java verdicts gave the seat its law table, five items deep, recited in the table below. Item 77 deserves its own sentence even before the table: never ignore — the empty catch block is the loudest silent failure in the language, and the exam craft below plants it as a find-the-bug on purpose.',
  },
  {
    kind: 'table',
    caption: 'The EJ verdicts of seat 5.1 — items 69, 70, 72, 75 and 77 — each with the club’s own witness pinned to it.',
    head: ['EJ item', 'The verdict', 'The club’s witness'],
    rows: [
      ['69', 'Exceptions only for exceptional conditions', 'the day-of-departure refusal — never the routine renewal'],
      ['70', 'Checked for recoverable, unchecked for programming errors', 'RefundDeniedException checked · RatingBugException unchecked'],
      ['72', 'Favor the standard exceptions before inventing', 'the five doors: IllegalArgumentException, IllegalStateException, NullPointerException, IndexOutOfBoundsException, UnsupportedOperationException'],
      ['75', 'Capture the failure’s information in the message', '"seat 500 lost: the van is full"'],
      ['77', 'Never ignore an exception', 'the empty catch block — caught, swallowed, forgotten'],
    ],
  },
  {
    kind: 'para',
    text: 'Lesson 5.2 owned the resource discipline, and it began with the roster graduating to a file. roster.txt carries 5 lines, one per member — Asha 34 Pune G 2400, Bala 28 Nashik T 1800, Chetan 41 Pune M 2000, Divya 25 Delhi T 1800, Esha 31 Delhi G 2400 — and the read-back census holds: the five fees sum to 10,400 and the honest mean is 2,080, the chapter 3 pin riding the file unchanged. The IO door census counted the ways in: the byte doors, InputStream and OutputStream, carrying raw 8-bit streams for the binary world; and the character doors, Reader and Writer, carrying text with the charset applied — two families, each with an input root and an output root, 2 × 2 = 4 abstract roots in all. Above the doors sits the verdict that disciplines every one of them: IOException is checked, so every file door declares it, and FileNotFoundException is its subclass — a missing roster.txt caught by its own arm first.',
  },
  {
    kind: 'equation',
    latex: '(2400 + 1800 + 2000 + 1800 + 2400) / 5 = 2080',
    note: 'The fee census rides the file: the five lines of roster.txt carry the five fees chapter 3 totalled, the sum is the same 10,400, and the honest mean is 2,080 — a file changes where the facts live, not what they add up to.',
  },
  {
    kind: 'para',
    text: 'The old way was priced honestly before the new way was trusted. The try { open } finally { close } form fails three ways: the close can be forgotten — the leak; the close itself throws, masking the original failure; and two resources demand two nested try blocks, one finally per door. The try-with-resources form answers all three at once: try (var in = new Scanner(Path.of("roster.txt"))) declares the resource in the header, and the close is called automatically — even on exception — in the reverse of creation, so resources opened A, B, C close C, B, A. The suppressed exception is the form’s quiet masterpiece: when the body throws the primary and a close throws too, the close’s exception rides alongside as suppressed — carried by ex.getSuppressed()[0], not lost, not the primary. And the modern short doors kept the whole discipline in one line each: Files.readString reads the whole file as one String, Files.writeString writes it back, and Files.lines streams it lazily — the chapter 6 doorstep, already streaming.',
  },
  {
    kind: 'para',
    text: 'Lesson 5.3 owned the wiring layer, and it began with a lie. The old roster answered "who may lead a trip?" with a naming convention — any method spelled lead-something means lead-capable — and the convention lied: the roster carried 3 methods spelled lead-something, leadKalsubai, leadRajgad and leadCleanup, but only 2 meant it, because leadCleanup is housekeeping, not leading. A convention cannot check itself; a typo simply falls outside the pattern and fails silently. The standing census showed what real checking looks like: @Override, the typo-catcher cashed from chapter 4; @FunctionalInterface, the one-abstract-method verifier from 4.2; @SuppressWarnings, the raw-type silencer from 4.3; and @Deprecated, the sunset marker that warns at every use — four standing annotations, each doing work a naming pattern cannot.',
  },
  {
    kind: 'para',
    text: 'The club then declared its own. @interface LedCapable { int maxSeats() default 24; } is an annotation type declared like an interface with an @, its elements looking like methods with defaults — and the use @LedCapable(maxSeats = 24) lands on class Guide, the subtype that Asha and Esha carry. The wiring is reflection: Guide.class.isAnnotationPresent(LedCapable.class) answers true, the ordinary Trekker answers false, and LedCapable led = Guide.class.getAnnotation(LedCapable.class); led.maxSeats() == 24 — the wiring layer in one line. The retention census decides whether the wiring can even see the metadata — SOURCE, discarded after the compile; CLASS, in the .class file but invisible to reflection, the rare default; RUNTIME, readable by the tools — three levels, with @Override on the first shelf and @LedCapable on the third. The targets census decides where an annotation may land — @Target({ElementType.METHOD, ElementType.TYPE}) — and a misplaced use is a compile error, not a warning. The seat closed on the Effective Java verdicts: item 39, prefer annotations to naming patterns; item 40, consistently use @Override; item 41, marker interfaces and annotations both keep their jobs — Serializable defines a type the compiler checks, while an annotation carries metadata the tools read. The ecosystem doorsteps were named, not taught: JUnit’s @Test, the persistence world’s @Entity and @Table, Spring’s @Component family.',
  },
  {
    kind: 'table',
    caption: 'The unit census at a glance — four lessons, one arc, every witness pinned.',
    head: ['Seat', 'The vocabulary it owns', 'The pinned witnesses'],
    rows: [
      ['5.1 The failure doors', 'the hierarchy, checked versus unchecked, the throws header, the multi-catch, chaining with getCause, the five standard doors', '500 · 250 · refused · the paying sum 750 · ratings 21 / mean 4.2 · Index 5 of 5 · EJ 69/70/72/75/77'],
      ['5.2 The resource discipline', 'the byte and character doors, IOException, the old try/finally, try-with-resources, AutoCloseable, the close order, the suppressed rider, Path and Files', '5 lines · fees 10,400 · mean 2,080 · 4 abstract roots · opened A, B, C — closed C, B, A · getSuppressed()[0] · readString / writeString / lines'],
      ['5.3 The wiring layer', 'the four standing annotations, the @interface declaration, elements with defaults, retention and targets, the reflection read, the naming-pattern lie', '4 standing · maxSeats 24 · Guide true / Trekker false · SOURCE / CLASS / RUNTIME · 3 spelled, 2 meant · EJ 39/40/41'],
      ['5.R This review', 'the census recited, the map redrawn, the exam craft, the week plan, the doorstep', '3 + 1 lessons · the arc failure doors → resource discipline → wiring layer · the ch.6 census of three'],
    ],
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'unit census',
        def: 'The recital of a unit’s lessons as one counted list — here 3 content seats plus this review, on the arc failure doors → resource discipline → wiring layer.',
      },
      {
        term: 'catch-or-declare',
        def: 'The compiler’s rule for checked exceptions: an unhandled checked type is a compile error, so the calling method must either catch it in a handler or declare it in its own throws clause.',
      },
      {
        term: 'try-with-resources',
        def: 'The form that declares the resource in the try header — try (var in = new Scanner(Path.of("roster.txt"))) — so the close is called automatically, even on exception, in the reverse of creation.',
      },
      {
        term: 'suppressed exception',
        def: 'The exception a close throws while a primary exception is already in flight — carried alongside the primary and read back through getSuppressed()[0]: not lost, not the primary.',
      },
      {
        term: 'retention',
        def: 'How long an annotation survives: SOURCE is discarded after the compile, CLASS rides in the .class file invisible to reflection, RUNTIME stays readable by the tools.',
      },
      {
        term: 'naming-pattern lie',
        def: 'A convention that says one thing and means another — the old roster’s 3 lead-spelled methods, of which only 2 marked true intent; leadCleanup is housekeeping, not leading.',
      },
      {
        term: 'reflection read',
        def: 'The wiring layer’s act: isAnnotationPresent asks whether a class carries a RUNTIME-retained annotation, and getAnnotation fetches it so its elements can be read.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'A trip goes wrong through named doors: the throw names the failure, the resource header names the door that must close, and the annotation names the intent a tool can read — with the compiler policing the first, the header policing the second, and retention policing the third. Ask of every failure in your program which door it left by, and the right handling follows. Chapter 6 then asks what the survivors are carried in.',
  },
  {
    kind: 'algorithm',
    title: 'The unit in one program — three seats, one walk',
    lines: [
      { code: 'public static void main(String[] args) throws IOException {', note: 'Seat 5.1’s gate law, cashed at the door: declaring the checked IOException on main is one honest way past the gate.' },
      { code: '  try (var in = new Scanner(Path.of("roster.txt"))) {', note: 'Seat 5.2’s try-with-resources: the resource declared in the header — the close promised before a line is read.' },
      { code: '    while (in.hasNextLine()) {', note: 'Chapter 2’s Scanner census cashed: hasNextLine walks the file line by line.' },
      { code: '      System.out.println(in.nextLine());', note: 'One member per line — the 5-line roster walks out whole, Asha 34 Pune G 2400 first and Esha 31 Delhi G 2400 last.' },
      { code: '    }', note: 'The loop ends when hasNextLine answers false.' },
      { code: '  }', note: 'The resource closes here, automatically — had two been open, the second opened would close first.' },
      { code: '  System.out.printf("the fee census %,d%n", 10400);', note: 'Chapter 2’s printf cashed: the format specifier inside the code line, the pinned sum printed.' },
      { code: '  if (Guide.class.isAnnotationPresent(LedCapable.class)) {', note: 'Seat 5.3’s wiring: reflection asks the metadata question.' },
      { code: '    LedCapable led = Guide.class.getAnnotation(LedCapable.class);', note: 'The fetch: getAnnotation brings back the plate the retention census kept readable.' },
      { code: '    System.out.println(led.maxSeats());', note: 'Prints 24 — the wiring layer in one line, the unit’s last pinned witness.' },
      { code: '  }', note: 'The ordinary Trekker fails the isAnnotationPresent test — false — and never reaches the fetch.' },
      { code: '}', note: 'One program, three seats: the door declared on the way in, the resource closed by the header that opened it, the metadata read by reflection.' },
    ],
    note: 'The printed lines, in order: the five roster lines — Asha 34 Pune G 2400 through Esha 31 Delhi G 2400 — then the fee census 10,400, then 24. Three seats in one walk, and every printed number pinned: the read rides the 5.2 discipline, the sum rides the 5.2 census, and the last line rides the 5.3 wiring.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The review’s three temptations',
    text: 'Reciting a census is not knowing it. The three temptations are: nodding at catch-or-declare without seeing the gate — the compiler judges the thrown TYPE, so the dangerous-looking index walk compiles while the innocent-looking read call refuses; calling try-with-resources syntax sugar — the automatic close and the suppressed rider are new semantics, and the close order reverses with the open order; and treating annotations as comments — a RUNTIME-retained annotation is read by reflection at run time, while the misspelled convention it replaced failed silently. Every one of these collapses an active law into a slogan, and the exam tests the law, not the slogan.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the robustness journey, station by station',
    steps: [
      'Take the journey as a trek with three stations and one trail — the club’s own way of walking — and retell it without looking back at the lessons: what did the unit promise, and what did each station pin?',
      'So, station one is the failure doors (5.1): the trip goes wrong, and the wrong is named — Throwable → Error + Exception, with Exception splitting into RuntimeException and the checked rest. RefundDeniedException rode the checked branch, so catch or declare, and refused the day-of-departure refund on a Kalsubai seat priced 500 — the walk paying 500 at 8 days, 250 at 3 days, nothing at 0. RatingBugException rode the unchecked branch, where the ratings census {4, 5, 4, 5, 3} summed to 21 with mean 4.2 and the index-5 walk died at run time with Index 5 out of bounds for length 5.',
      'Now, station two is the resource discipline (5.2): the roster graduated to roster.txt — 5 lines, one per member — and read back to the fee census 10,400 and the honest mean 2,080. The doors were counted — two families, four abstract roots — the old way’s three failures were priced, and try-with-resources answered them: the close automatic even on exception, in the reverse of creation, with the close’s exception riding as suppressed in getSuppressed()[0].',
      'Now, station three is the wiring layer (5.3): the naming pattern lied — 3 methods spelled lead-something, only 2 meaning it — and the annotation answered: four standing annotations cashed, @interface LedCapable declared with maxSeats default 24, the reflection read returning true for Guide and false for the ordinary Trekker, and the retention census deciding what the tools can see.',
      'Check the arc as one sentence: the unit asked what happens when the trip goes wrong, and answered with three disciplines — name the failure, release the resource, carry the intent.',
      'Hence the retell: the failure doors → the resource discipline → the wiring layer, 3 seats plus this review, every witness pinned — and the trail continues into collections and streams.',
    ],
    answer: 'One arc: the failure doors → the resource discipline → the wiring layer — 4 lessons, the witnesses 500 / 250 / refused · 21 / 4.2 · 10,400 / 2,080 · 24 · 3 spelled, 2 meant.',
  },
  {
    kind: 'heading',
    text: 'The Concept Map, Edge by Edge',
  },
  {
    kind: 'para',
    text: 'The map’s first edge runs from the trip going wrong to the throw. A member cancels the day of departure, and the old world answered with a return code — a -1, a null, an ambiguity the caller had to know to fear. Java’s answer is the alternative exit path: the method throws, and control leaves the failing method at the throw’s speed, skipping every statement below it, looking for a handler — the transfer of control that lesson 5.1 named as its mission. The throw carries an object, not a number: an instance of some Throwable subclass, built at the failure, holding a message and — if the failure was layered — a cause wrapped inside. Before that object can be handled, the run time must know what it is; deciding that is the next edge’s whole job, and the figure below draws the trail the edges run along.',
  },
  {
    kind: 'figure',
    caption: 'The Unit 5 concept map: the three content seats as stations on one trail — the failure doors, the resource discipline, the wiring layer — each with its one-line law and its pinned witnesses. Beneath the stations, the unit’s two emblems: the exception tree (Throwable → Error + Exception; Exception → RuntimeException + the checked rest, with the club’s checked and unchecked classes on their branches) and the wiring read (the reflection verdicts on Guide and the ordinary Trekker, with maxSeats reading 24). The trail continues to chapter 6.',
    svg: jav5RMapSvg(),
  },
]

// ---------------------------------------------------------------------------
// seat 5R part part-jav5R-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE WEEK PLAN: the five-day board — one content     */
/* seat per day for three days, the map redrawn on day 4, the ch.6     */
/* doorstep on day 5, with the doorstep banner marked.                 */
/* ------------------------------------------------------------------ */

function jav5RWeekSvg(): string {
  const days = [
    { chip: 'Day 1', color: '#2563eb', title: '5.1 Failure doors', d1: 'the tree · catch or declare', d2: '500 · 250 · refused' },
    { chip: 'Day 2', color: '#2563eb', title: '5.2 Resources', d1: 'try-with-resources', d2: 'closed C, B, A · 10,400' },
    { chip: 'Day 3', color: '#2563eb', title: '5.3 Annotations', d1: '@interface · retention', d2: 'maxSeats 24 · the 3-2 lie' },
    { chip: 'Day 4', color: '#7c3aed', title: 'Redraw the map', d1: 'three stations', d2: 'witnesses, from memory' },
    { chip: 'Day 5', color: '#7c3aed', title: 'The doorstep', d1: 'the ch.6 census', d2: 'List/Set/Map · streams' }
  ]
  const xs = [36, 240, 444, 648, 852]
  let s = '<svg viewBox="0 0 1092 272" role="img" aria-label="The week plan board: Day 1 the failure doors — the tree, catch or declare, the refund walk 500, 250, refused. Day 2 resources — try-with-resources, closed C, B, A, the fee census 10,400. Day 3 annotations — the interface annotation, retention, maxSeats 24, the naming lie 3 spelled 2 meant. Day 4 redraw the map — three stations, witnesses from memory. Day 5 the doorstep — the chapter 6 census, List, Set, Map and streams. The doorstep banner: chapter 6 The Collections and Streams — the List, Set, Map census with cost tables, iterators and fail-fast, streams with Optional honest.">'
  s += '<defs><marker id="j5rWeekArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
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
    s += `<line x1="${x1}" y1="112" x2="${x2}" y2="112" stroke="#64748b" stroke-width="1.5" marker-end="url(#j5rWeekArr)"/>`
  }
  s += '<line x1="946" y1="172" x2="946" y2="200" stroke="#64748b" stroke-width="1.5" marker-end="url(#j5rWeekArr)"/>'
  s += '<rect x="36" y="204" width="1004" height="52" rx="8" fill="#059669"/>'
  s += '<text x="56" y="226" font-size="13" fill="#ffffff" font-weight="700">the doorstep — ch.6 “The Collections and Streams”</text>'
  s += '<text x="56" y="246" font-size="12" fill="#ffffff">List/Set/Map with cost tables · iterators and fail-fast · streams, Optional honest</text>'
  s += '</g></svg>'
  return s
}

export const blocks5Rb: Block[] = [
  {
    kind: 'para',
    text: 'The map’s second edge runs from the throw to the hierarchy — the branch is the verdict. A thrown object is a Throwable, and Throwable splits into Error and Exception; Exception splits again into RuntimeException and the checked rest, and nothing sensible can be said about handling until the branch is known. Error is the runtime’s own internal failure — not yours to throw; RuntimeException is your fault — the bad cast, the out-of-bounds index, the null dereference; the checked rest is a bad thing that happened to an otherwise good program — the file missing, the network down. So RatingBugException rides the RuntimeException branch and the compiler trusts the caller, while RefundDeniedException rides the checked rest and the compiler does not. The Operating Systems volume on this shelf owns the deeper story — signals and interrupts, the hardware’s own control transfers — while this chapter owns the Java of it: the branch decides the verdict, and the verdict decides everything downstream.',
  },
  {
    kind: 'para',
    text: 'The third edge is the checked verdict: catch or declare. An unhandled checked exception is a compile error — not a warning, not a convention — so every caller of refund must either catch RefundDeniedException in a handler or advertise it in a throws clause, exactly as the unit-in-one-program walk declared IOException on main. The fourth edge is the unchecked verdict, and it is the same gate saying the opposite: the compiler trusts, the run time does not. The index-5 walk compiles untouched and dies at run time with Index 5 out of bounds for length 5; the repair is the test you write before the access, never a handler wrapped around the accident. Both verdicts are honest — they price different truths: the checked door says the failure is recoverable and the caller must plan for it, while the unchecked door says the bug is yours and the fix is code.',
  },
  {
    kind: 'para',
    text: 'The fifth edge runs from the verdict to the handler — the multi-catch bench. When one recovery plan answers two unrelated failures, catch (RefundDeniedException | RatingBugException e) writes it once: one handler, two types, the pipe never a hierarchy. The chaining witness rides on this edge too: the handler that catches the wrapper can ask getCause() for the layered story the message began. The sixth edge runs from the handler to the resource: the failure that most damages a file-reading program is not the exception but the open door it leaves behind. roster.txt must be opened to be read, every open demands a close, IOException is checked on every file door, FileNotFoundException is its subclass catching a missing file first — and the door census stands two families and four abstract roots wide, the byte doors for raw 8-bit binary and the character doors for text with the charset applied.',
  },
  {
    kind: 'para',
    text: 'The seventh edge is the automatic close. try (var in = ...) puts the resource in the header, and the close runs even on exception — in the reverse of creation, so resources opened A, B, C close C, B, A, the last-opened released first. The eighth edge is the rider, the form’s quiet masterpiece: when the body has already thrown the primary and a close throws too, the close’s exception does not replace the primary and does not vanish — it rides alongside as suppressed, and ex.getSuppressed()[0] carries it to whichever handler catches the primary. The old way masked that second story; the header preserves it. Two resources walked honestly — opened A then B, closed B then A, one primary and one rider — are the timeline the exam craft drills below.',
  },
  {
    kind: 'para',
    text: 'The ninth and tenth edges cross from failure to intent. The metadata edge: an annotation is a name attached to a declaration — @Override on a method, @LedCapable(maxSeats = 24) on class Guide — and the @interface declaration, with its elements looking like methods with defaults, makes that name a type the compiler can check. The wiring edge: reflection reads RUNTIME-retained metadata at run time — isAnnotationPresent asks the yes-or-no question, getAnnotation fetches the plate, and led.maxSeats() reads 24 — while the retention census decides whether any of that is possible: SOURCE is gone after the compile, CLASS sits in the .class file invisible to reflection, RUNTIME is the shelf the tools read. The naming-pattern lie is what these last two edges replace — a convention read by eyeball fails silently, while an annotation read by reflection either is present or is not. That is the whole map: ten edges, one spine, every edge pinned to a number.',
  },
  {
    kind: 'table',
    caption: 'The concept map redrawn as a table — the law each seat taught, with its pinned witness.',
    head: ['Seat', 'The law it taught', 'The pinned witness'],
    rows: [
      ['5.1', 'Failure travels a named hierarchy — and the checked branch is policed at the gate', 'Throwable → Error + Exception → RuntimeException · the refund walk 500 / 250 / refused · the ratings 21 / 4.2'],
      ['5.2', 'Every open door demands a close — and the header can be trusted to call it', 'fees 10,400 / mean 2,080 · opened A, B, C — closed C, B, A · the rider in getSuppressed()[0]'],
      ['5.3', 'Intent belongs in metadata the tools read — not in spellings the eye must trust', 'maxSeats 24 · Guide true / Trekker false · the lie: 3 spelled, 2 meant'],
      ['5.R', 'The spine holds, and the trail continues into collections and streams', 'the census recited · the map redrawn · the ch.6 census of three'],
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The spine, as one law',
    text: 'Every lesson of unit 5 reduces to one promise: the trip is allowed to go wrong, but never silently. The throw names the failure, the checked verdict forces a plan, the resource header closes the door, the suppressed rider keeps the second story, and the annotation carries intent to the reader that needs it. Prove it on any witness — the refusal that throws rather than returning -1, the close that runs even on exception, the reflection read that answers true — and when an exam question looks unfamiliar, ask which silence the code is refusing to keep.',
  },
  {
    kind: 'heading',
    text: 'The Exam Craft — the Unit’s Question Shapes',
  },
  {
    kind: 'para',
    text: 'This unit’s exams ask in three shapes. The **predict-the-compile** question hands you calls in a method with no handler and asks which survive the gate — the standing traps are the five unhandled calls, the two-resource close order, and the retention question. The **find-the-bug** question plants one broken discipline and asks you to name and repair it — the empty catch block of Effective Java item 77, the forgotten close of the old way, the misspelled naming pattern that fails silently. The **recognition trivia** question hands you a name and asks what it means — the five standard doors, SOURCE versus RUNTIME, byte versus character. The OCA and OCP registers ask exactly these shapes — the catch-or-declare compile predictions, the close-order walks, the suppressed-exception questions and the retention census are standing exams — and three worked examples follow, one per shape, each cold.',
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — five unhandled calls at the gate',
    lines: [
      { code: 'void one() { Files.readString(Path.of("roster.txt")); }', note: 'Call 1 — IOException is checked: the gate refuses it until the method catches or declares.' },
      { code: 'void two() { trip.refund(3); }', note: 'Call 2 — the header advertises throws RefundDeniedException, checked: refused again.' },
      { code: 'void three() { int vote = ratings[5]; }', note: 'Call 3 — the array family is unchecked: it compiles, and it dies at run time with Index 5 out of bounds for length 5.' },
      { code: 'void four() { throw new RatingBugException("no votes"); }', note: 'Call 4 — RuntimeException is unchecked: it compiles, and it throws only if executed.' },
      { code: 'void five() { throw new RefundDeniedException("seat 500 lost: the van is full", cause); }', note: 'Call 5 — the checked type thrown directly, with the pinned chained message: the gate demands a plan.' },
    ],
    note: 'Five separate methods, each with no try, no catch and no throws of its own — the battery the predict-the-compile shape loves. Two calls compile and three are refused, and the single question behind all five verdicts is the gate’s: is the thrown type checked? Illustration 2 walks this battery cold.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk a predict-the-compile battery cold',
    steps: [
      'Take the battery cold, the way an exam room demands: five calls, each alone in its own method with no try, no catch and no throws — predict each verdict before reading on.',
      'So, call 1 — Files.readString(Path.of("roster.txt")) — declares IOException, and IOException is checked: refused at the gate until the method catches it or declares it.',
      'Now, call 2 — trip.refund(3) — the header advertises throws RefundDeniedException, checked like the branch it rides: refused for the same reason, and with it call 5 — throw new RefundDeniedException("seat 500 lost: the van is full", cause) — which throws the checked type directly.',
      'Check the other side of the gate: call 3 — int vote = ratings[5] — belongs to the unchecked family, so it compiles and dies only at run time, with the pinned ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5; call 4 — throw new RatingBugException("no votes") — extends RuntimeException, unchecked: it compiles, and it throws only if executed.',
      'Hence the count, cold: two calls compile — the gate trusts them, the run time stands guard — and three are refused, every refusal for the one reason: a checked type with no handler and no declaration.',
    ],
    answer: 'Calls 3 and 4 compile — unchecked, the index-5 walk and the RatingBugException throw; calls 1, 2 and 5 are refused at the gate — IOException and RefundDeniedException, checked: catch or declare.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The registers, named — where these shapes live',
    text: 'The OCA register drills the catch-or-declare predictions and the door-recognition trivia; the OCP register adds the close-order walks, the suppressed-exception questions and the retention census. Both registers love the same twist: the dangerous-looking line compiles — the index-5 access — while the innocent-looking line refuses — the plain readString call — because the gate judges the thrown TYPE, never the odds of failure. When a question hands you five calls, ask the gate’s one question five times; when it hands you a name, recite the census before reading the options.',
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — the two-resource close walk',
    lines: [
      { code: 'try (var a = openA(); var b = openB()) {', note: 'Two resources in one header — opened A, then B; the close order is already fixed.' },
      { code: '  walk(a, b);', note: 'The body throws IOException on the read — the first exception in flight, and therefore the primary.' },
      { code: '} catch (IOException ex) {', note: 'The handler catches the primary — but only after both closes have already run.' },
      { code: '  System.out.println(ex.getSuppressed().length);', note: 'The rider count: close B threw too, so this prints 1.' },
      { code: '}', note: 'B closed first, then A — the reverse of creation — and the rider is carried, not lost.' },
    ],
    note: 'The order to recite: the body throws IOException (primary), the header closes B — whose close throws, riding as suppressed — then closes A quietly, and only then does the handler run; getSuppressed()[0] carries the close’s exception and the length is 1. Swap the open order and the close order reverses with it; give A a throwing close as well and the length becomes 2, with the rider for B still first in the array.',
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — the retention question',
    lines: [
      { code: '@interface LedCapable { int maxSeats() default 24; }', note: 'Declared with no retention of its own — so the default applies.' },
      { code: '@LedCapable(maxSeats = 24)', note: 'The use lands on class Guide, exactly as the club wired it.' },
      { code: 'class Guide extends Member { }', note: 'The subtype Asha and Esha carry — the plate is on the class.' },
      { code: 'System.out.println(Guide.class.isAnnotationPresent(LedCapable.class));', note: 'The exam question: true or false?' },
    ],
    note: 'The honest answer is false — not because the wiring is wrong, but because the default retention is CLASS: the annotation rides in the .class file yet is invisible to reflection. The club’s real LedCapable carries @Retention(RetentionPolicy.RUNTIME) for exactly this reason — the shelf the tools read — and with it the same println answers true and led.maxSeats() reads 24. Forgetting the retention line is the classic wiring bug: everything compiles, everything runs, and the reflection read quietly finds nothing.',
  },
  {
    kind: 'para',
    text: 'The find-the-bug shape is won by naming disciplines, not by staring at characters. This unit planted three bugs worth knowing cold, one per seat: the empty catch block that swallows an IOException and lets the program carry on blind — item 77’s verdict; the forgotten close of the old way, where the door is opened and never shut, the leak hiding in plain sight; and the misspelled naming pattern, where one transposed letter silently unmakes a leader because the convention reads spellings, not intent. Each is a broken discipline with a one-line repair, and the exam asks for both: the name of the discipline and the fix. Illustration 3 audits all three in one chain.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Find the bug — three one-line audits',
    steps: [
      'Take the three standing plants one at a time, and name the discipline each line breaks before reading the characters twice.',
      'So, the empty catch — catch (IOException e) { } — breaks item 77’s law, never ignore: the exception is caught and swallowed, the read fails invisibly, and the program carries on as if the roster had loaded. The repair is an honest response: log the failure-capture message — item 75’s discipline — or rethrow; anything but silence.',
      'Now, the forgotten close — the old way written as a try block that opens the file with no finally at all — leaks the door: the handle outlives the read, and nothing in the code even names the close. The repair is try-with-resources: the header that opens the door is the header that closes it, even on exception.',
      'Check the third plant: the trainee spells the method laedRajgad — one transposition — and the convention reads spellings, not intent, so the method is silently not a lead and the roster tool skips a real leader. The repair is @LedCapable plus the reflection read: the annotation either compiles on the right class or does not, and the silent failure becomes a compile-time event — item 39’s verdict.',
      'Hence the audit pattern: each bug is a broken discipline — respond, release, declare — and find-the-bug questions are won by naming the discipline first and checking it second.',
    ],
    answer: 'The empty catch breaks item 77 — log or rethrow, never swallow · the forgotten close leaks the door — let the header close it · the misspelled pattern lies silently — @LedCapable makes the failure a compile-time event.',
  },
  {
    kind: 'para',
    text: 'The recognition trivia shape is the fastest points in the unit if the census is yours, and the slowest if it is not. The question hands you a name — IllegalArgumentException, RUNTIME, Writer — and asks what it means or which family it belongs to. There is no reasoning to do; there is only a census to have. The method is always the same: recite the census first, then match the name against it — and the three censuses this unit tests are exactly three: the five standard doors, the retention levels, and the IO door families. Illustration 4 runs one of each at exam speed.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. Recognition trivia — three censuses at speed',
    steps: [
      'Take the shape cold: recognition trivia hands you a name and asks what it means — no reasoning to do, only a census to have.',
      'So, the five standard doors, recited: IllegalArgumentException, IllegalStateException, NullPointerException, IndexOutOfBoundsException and UnsupportedOperationException — item 72’s list, the doors to reach for before inventing a class of your own.',
      'Now, SOURCE versus RUNTIME: SOURCE is discarded after the compile — @Override lives there, checked and thrown away; RUNTIME is readable by the tools — @LedCapable lives there, or the reflection read finds nothing; and CLASS, the rare default, rides in the .class file invisible to reflection.',
      'Check byte versus character: InputStream and OutputStream are the byte doors — raw 8-bit, binary; Reader and Writer are the character doors — text with the charset applied. Two families, four abstract roots, and roster.txt walks the character road.',
      'Hence the strategy: recite the census first, match the name second — a recognition question is a census question wearing a name tag, and this unit pinned every census to a number.',
    ],
    answer: 'Five standard doors · SOURCE discarded after the compile, RUNTIME readable by the tools, CLASS the invisible default · byte doors raw 8-bit, character doors text with the charset applied.',
  },
  {
    kind: 'list',
    items: [
      'The gate’s one question: is the thrown type checked? — the index-5 walk compiles; the plain readString call does not.',
      'The close order is the reverse of creation: opened A, B, C — closed C, B, A; two resources close B then A.',
      'The suppressed rider is not the primary: the body’s exception leads, the close’s rides alongside in getSuppressed()[0].',
      'Retention decides readability: SOURCE is gone after the compile, CLASS is invisible to reflection, RUNTIME is the shelf the tools read.',
      'The naming pattern lies: 3 methods spelled lead-something, only 2 meaning it — the annotation either compiles on the right class or does not.',
    ],
  },
  {
    kind: 'heading',
    text: 'The Week Plan and the Doorstep',
  },
  {
    kind: 'para',
    text: 'The unit closes better than it opens if the closing is scheduled. The week plan gives each content seat one day, then gives the review two. Day 1 recites the failure doors — the hierarchy’s four names, the checked and unchecked verdict on the club’s own pair, the refund walk 500 / 250 / refused, and the ratings census 21 and 4.2. Day 2 walks the resource discipline — the roster file’s 5 lines, the fee census 10,400 and the mean 2,080, the old way’s three failures, the reverse close order, and the suppressed rider. Day 3 wires the layer — the four standing annotations, the @interface declaration with maxSeats default 24, the reflection read, and the retention census. Day 4 is the honest test: redraw the concept map from memory, three stations with their witnesses, and check it against the figure — the witness that will not come back is the lesson to reopen. Day 5 stands on the doorstep and reads chapter 6’s census before crossing.',
  },
  {
    kind: 'figure',
    caption: 'The week plan: one content seat per day for three days — the failure doors, the resource discipline, the wiring layer — then day 4 redraws the concept map from memory and day 5 stands on the doorstep. The banner marks chapter 6 “The Collections and Streams” and its census of three: the List/Set/Map census with cost tables, iterators and the fail-fast discipline, and streams with Optional named honestly.',
    svg: jav5RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'The redraw is not decoration; it is the review’s one real examination. A census recited from the page feels like knowledge and tests like a slogan; a map redrawn from memory shows exactly which station is weak. Retrieval practice — pulling knowledge out rather than pushing it in again — is what turns a unit from visited to owned, and the redraw is its cheapest honest form. When the map comes back whole — three stations, the two emblems beneath them, every witness in place — the unit is done, and the trail keeps going: the doorstep is chapter 6, and its census is three items deep.',
  },
]

// ---------------------------------------------------------------------------
// seat 5R part part-jav5R-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Solution figure — THE PREDICT-THE-COMPILE GATE WALK: the five      */
/* unhandled calls, each with its verdict — two compile as unchecked,  */
/* three are refused as checked — and the gate’s one question.         */
/* ------------------------------------------------------------------ */

function jav5RGateSvg(): string {
  const rows = [
    {
      call: 'Files.readString(Path.of("roster.txt"));', verdict: 'REFUSED', ok: false,
      why: 'IOException — checked: catch or declare'
    },
    {
      call: 'trip.refund(3);', verdict: 'REFUSED', ok: false,
      why: 'RefundDeniedException — checked, advertised'
    },
    {
      call: 'int vote = ratings[5];', verdict: 'COMPILES', ok: true,
      why: 'unchecked — dies at run time, index 5'
    },
    {
      call: 'throw new RatingBugException("no votes");', verdict: 'COMPILES', ok: true,
      why: 'RuntimeException — unchecked'
    },
    {
      call: 'throw new RefundDeniedException("van full", cause);', verdict: 'REFUSED', ok: false,
      why: 'checked — the gate demands a plan'
    }
  ]
  let s = '<svg viewBox="0 0 1012 322" role="img" aria-label="The compiler gate walk: five unhandled calls, each alone in its own method with no try, no catch and no throws. Files readString of roster dot txt — refused, IOException is checked. trip dot refund of 3 — refused, RefundDeniedException is checked. Ratings index 5 — compiles, ArrayIndexOutOfBoundsException is unchecked and dies at run time. Throw new RatingBugException — compiles, RuntimeException is unchecked. Throw new RefundDeniedException — refused, checked. Two calls pass the gate and three are refused: catch or declare.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="40" font-size="13" fill="#1e293b" font-weight="700">the compiler gate — five unhandled calls, no try, no catch, no throws</text>'
  rows.forEach((r, i) => {
    const y = 64 + i * 40
    s += `<rect x="36" y="${y}" width="520" height="32" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<text x="48" y="${y + 21}" font-size="12" fill="#1e293b">${r.call}</text>`
    s += `<rect x="568" y="${y}" width="140" height="32" rx="6" fill="${r.ok ? '#059669' : '#dc2626'}"/>`
    s += `<text x="638" y="${y + 21}" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${r.verdict}</text>`
    s += `<text x="724" y="${y + 21}" font-size="12" fill="#334155">${r.why}</text>`
  })
  s += '<rect x="36" y="268" width="940" height="40" rx="8" fill="#1e293b"/>'
  s += '<text x="56" y="286" font-size="12" fill="#ffffff">the gate asks one question — is the thrown type checked?</text>'
  s += '<text x="56" y="302" font-size="12" fill="#ffffff">yes → catch or declare · no → the gate lets it pass, and the run time stands guard</text>'
  s += '</g></svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE CLOSE-ORDER AND SUPPRESSED TIMELINE: two      */
/* resources opened A then B, the body throwing the primary, close B   */
/* throwing too (the suppressed rider), close A quiet, closed in       */
/* reverse before the handler sees anything.                          */
/* ------------------------------------------------------------------ */

function jav5RTimeSvg(): string {
  const nodes = [
    { x: 110, fill: '#2563eb', label: 'open A', cap1: 'the first resource', cap2: '', capColor: '#334155' },
    { x: 296, fill: '#2563eb', label: 'open B', cap1: 'the second resource', cap2: '', capColor: '#334155' },
    { x: 482, fill: '#dc2626', label: 'the body throws IOException', cap1: 'the PRIMARY exception', cap2: 'thrown first, stays first', capColor: '#dc2626' },
    { x: 668, fill: '#d97706', label: 'close B throws too', cap1: 'rides as SUPPRESSED', cap2: 'carried by getSuppressed()[0]', capColor: '#d97706' },
    { x: 854, fill: '#64748b', label: 'close A — quiet', cap1: 'no exception here', cap2: '', capColor: '#334155' }
  ]
  let s = '<svg viewBox="0 0 1012 264" role="img" aria-label="The two-resource timeline: open A, open B, the body throwing IOException as the primary exception, close B throwing too and riding as suppressed carried by getSuppressed index 0, and close A quiet. The closes run in the reverse of creation before the handler sees anything. The strip below: opened A then B — closed B then A, the reverse of creation; the handler catches the primary IOException and the rider rides alongside.">'
  s += '<defs><marker id="j5rTimeArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="40" font-size="13" fill="#1e293b" font-weight="700">the two-resource walk — the close order and the suppressed rider</text>'
  s += '<line x1="60" y1="126" x2="952" y2="126" stroke="#64748b" stroke-width="1.5" marker-end="url(#j5rTimeArr)"/>'
  nodes.forEach(n => {
    s += `<circle cx="${n.x}" cy="126" r="13" fill="${n.fill}"/>`
    s += `<text x="${n.x}" y="100" font-size="12" fill="#1e293b" text-anchor="middle">${n.label}</text>`
    s += `<text x="${n.x}" y="154" font-size="12" fill="${n.capColor}" text-anchor="middle">${n.cap1}</text>`
    if (n.cap2) {
      s += `<text x="${n.x}" y="170" font-size="12" fill="#334155" text-anchor="middle">${n.cap2}</text>`
    }
  })
  s += '<rect x="36" y="200" width="940" height="48" rx="8" fill="#1e293b"/>'
  s += '<text x="56" y="220" font-size="12" fill="#ffffff">opened A then B — closed B then A: the reverse of creation, the closes before the handler</text>'
  s += '<text x="56" y="238" font-size="12" fill="#ffffff">the handler catches the primary IOException · ex.getSuppressed()[0] carries the close’s rider</text>'
  s += '</g></svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE EXAM-CRAFT PLATE: the unit’s three question   */
/* shapes — predict the compile, find the bug, recognition trivia —    */
/* each with its standing traps from this unit.                        */
/* ------------------------------------------------------------------ */

function jav5RCraftSvg(): string {
  const panels = [
    {
      title: 'Predict the compile',
      s1: 'ask the gate its one question:', s2: 'is the thrown type checked?',
      t1: 'five calls: 2 by, 3 refused', t2: 'close order · retention'
    },
    {
      title: 'Find the bug',
      s1: 'name the law each line relies', s2: 'on — then check it',
      t1: 'the empty catch — EJ 77', t2: 'the forgotten close · the typo'
    },
    {
      title: 'Recognition trivia',
      s1: 'recite the census, then match', s2: 'the name to its door',
      t1: 'the five standard doors', t2: 'SOURCE vs RUNTIME · byte vs char'
    }
  ]
  const xs = [36, 372, 708]
  let s = '<svg viewBox="0 0 1012 200" role="img" aria-label="The exam-craft plate: three question shapes. Predict the compile — ask the gate its one question, is the thrown type checked; the standing traps are the five calls, 2 passing and 3 refused, the close order and retention. Find the bug — name the law each line relies on; the standing traps are the empty catch, EJ item 77, the forgotten close and the typo. Recognition trivia — recite the census then match the name; the standing traps are the five standard doors, SOURCE versus RUNTIME, and byte versus character.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  xs.forEach((x, i) => {
    const p = panels[i]
    s += `<rect x="${x}" y="44" width="296" height="140" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x}" y="44" width="296" height="26" rx="8" fill="#2563eb"/>`
    s += `<rect x="${x}" y="58" width="296" height="12" fill="#2563eb"/>`
    s += `<text x="${x + 16}" y="62" font-size="13" fill="#ffffff" font-weight="700">${p.title}</text>`
    s += `<text x="${x + 16}" y="90" font-size="12" fill="#334155">${p.s1}</text>`
    s += `<text x="${x + 16}" y="108" font-size="12" fill="#334155">${p.s2}</text>`
    s += `<line x1="${x + 16}" y1="122" x2="${x + 280}" y2="122" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="${x + 16}" y="142" font-size="12" fill="#2563eb">${p.t1}</text>`
    s += `<text x="${x + 16}" y="170" font-size="12" fill="#d97706">${p.t2}</text>`
  })
  s += '</g></svg>'
  return s
}

export const blocks5Rc: Block[] = [
  {
    kind: 'para',
    text: 'Day 5 stands on the doorstep and reads chapter 6’s census before crossing. Chapter 6 is titled "The Collections and Streams", and its census is three items. First, the List/Set/Map census with cost tables — which structure costs what at which operation, with the Data Structures volume on this shelf owning the underlying cost theory, cross-referenced rather than retold. Second, iterators and the fail-fast discipline — a collection modified under an active iterator refuses loudly instead of lying silently, the same never-fail-silently law this unit has been teaching all along. Third, streams as declarative pipelines — Files.lines already streaming the roster in 5.2 was the doorstep planted a lesson early, and chapter 6 generalises it: say what you want done, not how to loop it, with Optional naming the empty case honestly instead of returning null.',
  },
  {
    kind: 'para',
    text: 'The handover is honest about what chapter 5 already did. Files.readString read the whole roster as one String; Files.lines streams it lazily, one line on demand, and a stream is exactly the declarative pipeline chapter 6 teaches — the 5.2 doorstep pin, cashed on arrival. The typed carriers come along too: the roster is five Member objects with six fields each, Guide the subtype Asha and Esha carry, and chapter 6’s List, Set and Map are the shelves such objects live on — the leader-board question of 5.3 becomes a collection walk the moment there is a shelf to walk. And the failure doors stay open underneath all of it: a pipeline still throws, a collection walk still fails fast, and the try-with-resources header still closes what the pipeline opened. Chapter 6 is not a new world; it is the world this unit made safe.',
  },
  {
    kind: 'table',
    caption: 'The doorstep census of three, each item matched to the chapter 5 root it grows from.',
    head: ['The ch.6 doorstep item', 'The ch.5 root it grows from'],
    rows: [
      ['the List/Set/Map census, with cost tables', 'the roster’s typed carriers — five Member objects, fees 10,400 — with the Data Structures volume cross-referenced for the cost theory'],
      ['iterators and the fail-fast discipline', 'the loop walks of chapter 2 — the index walk that died at index 5 — and the unit’s never-fail-silently law'],
      ['streams as declarative pipelines, Optional named honestly', 'Files.lines streaming the roster lazily — the 5.2 doorstep pinned — and the null verdict among the five standard doors, which Optional answers by naming the empty case'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit is closed',
    text: 'Unit 5 asked what happens when the trip goes wrong and answered with three layers: name the failure (the exception), release the resource (the header), carry the intent (the annotation). Chapter 6 does not open a new world — it asks what the survivors are carried in: collections that hold them, iterators that walk them, and streams that declare what should happen to them. The van leaves either way; the difference is whether your program can say why.',
  },
  {
    kind: 'algorithm',
    title: 'The doorstep, in six lines — a taste of chapter 6',
    lines: [
      { code: 'try (var stream = Files.lines(Path.of("roster.txt"))) {', note: 'The 5.2 doorstep cashed: Files.lines streams the roster lazily, one line on demand — and the stream is itself a resource, so the header that opened it closes it.' },
      { code: '  stream.forEach(line -> System.out.println(line));', note: 'The first declarative pipeline: no loop counter, no index to walk past the end of — say what should happen, not how to loop it. The lambda is 4.2’s, cashed.' },
      { code: '}', note: 'The close already ran — even on exception — the unit’s resource discipline holding inside chapter 6’s opening example.' },
      { code: '// ch.6 census, item 1: the List/Set/Map census, with cost tables', note: 'Which structure costs what at which operation — the Data Structures volume owns the theory, cross-referenced.' },
      { code: '// ch.6 census, item 2: iterators and the fail-fast discipline', note: 'A collection modified under an active walk refuses loudly instead of lying silently.' },
      { code: '// ch.6 census, item 3: streams, with Optional named honestly', note: 'The empty case named rather than returned null — the declarative pipeline Files.lines began.' },
    ],
    note: 'Six lines carry the handover: the pipeline already runs on 5.2’s pinned short door, the resource law already guards it, and the three census items wait behind the comment marks. Chapter 6 opens with the shelves the survivors are carried in — and this unit closes with every door named.',
  },
  {
    kind: 'para',
    text: 'The unit is now one census, one map, one craft and one plan. The quiz below checks the spine — one question per seat plus the doorstep — and the exercises walk every seat one more time: the failure doors of 5.1, the resource discipline of 5.2, the wiring layer of 5.3. Take the quiz cold, grade yourself honestly, and let the misses tell you which station of the map to revisit before the trail continues into chapter 6.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club’s refund header reads public int refund(int daysBefore) throws RefundDeniedException, and RefundDeniedException extends Exception. A trainee’s main method calls trip.refund(0) with no try, no catch and no throws of its own. What is the honest verdict at the compile gate?',
        options: [
          'The call compiles and dies at run time with RefundDeniedException — the run time catches what the compiler missed.',
          'The call compiles, because main may throw undeclared exceptions freely.',
          'The call is refused, and the only legal repair is to redeclare RefundDeniedException as a RuntimeException subclass.',
          'The call is refused at the gate — the exception is checked, so catch or declare is the law: wrap the call in a handler or advertise the exception on main’s header.',
          'The call is refused, because a method that returns int may never throw a checked exception.',
        ],
        answer: 3,
        explain: 'RefundDeniedException extends Exception without touching RuntimeException, so it is checked — and the pinned rule is catch or declare: an unhandled checked exception is a compile error, repaired either by a try/catch arm or by a throws clause on the calling method, which is option 3. Option 0 describes the unchecked road — the index-5 walk compiles and dies at run time — and this exception does not live on that road. Option 1 invents a privilege main has never had: main is a method like any other, and the gate judges it identically. Option 2 mistakes a category change for a repair: moving the class onto RuntimeException’s branch would silence the very warning that protects the caller — the honest repairs keep the category and answer the gate. Option 4 invents a rule about return types that has never existed; the gate judges the thrown type, never the return type.',
      },
      {
        q: 'Walk the refund ladder on a Kalsubai seat priced 500: one member cancels 8 days before departure, another cancels 3 days out on a second 500-rupee seat, and a third asks on the day of departure itself. What are the three verdicts, and what is the total refunded across the two paying windows?',
        options: [
          '500, 250 and refused — a total of 250, because the refused window cancels the second payment.',
          '500, 250 and 500 — a total of 1,250, the day-of-departure cancellation still paying the full seat.',
          '500, 500 and refused — a total of 1,000, both paying windows refunding in full.',
          '250, 250 and refused — a total of 500, both paying windows refunding half.',
          '500, 250 and refused — a total of 750 across the two paying windows.',
        ],
        answer: 4,
        explain: 'The pinned walk: 8 days before departure returns 100 percent — 500 back; 3 days returns 50 percent — 250 back; 0 days is refused — RefundDeniedException, the van leaves, the seat released, no rupees back. The two paying windows together refund $500 + 250 = 750$, which is option 4. Option 0 states the three verdicts correctly and then adds them wrong, halving the total. Option 1 pays the day of departure in full — the one window the lesson refuses outright. Option 2 promotes the 3-day window to a full refund; the 50-percent window is pinned at 250. Option 3 halves the 8-day window — 100 percent is pinned at 500 — while accidentally keeping the refusal right.',
      },
      {
        q: 'A try-with-resources block opens two resources — A then B — the body throws an IOException on the read, the automatic close on B throws an exception of its own, and the close on A is quiet. What surfaces at the handler, and where does the other exception ride?',
        options: [
          'The close’s exception surfaces as the primary, and the body’s IOException is silently lost — exactly the bug try-with-resources was built to kill.',
          'Both exceptions surface together, merged into one combined IOException by the header.',
          'The body’s IOException surfaces as the primary, and the close’s exception rides alongside as suppressed — carried by getSuppressed()[0], not lost, not primary.',
          'Neither surfaces — the header swallows both exceptions so the program can carry on.',
          'The close’s exception surfaces as the primary because closes run after the body, and the body’s exception rides as suppressed.',
        ],
        answer: 2,
        explain: 'The pinned law: the primary is the exception already in flight — the body’s IOException — and the close’s later exception rides alongside as suppressed, read back through ex.getSuppressed()[0], with the rider count at 1 in this walk. That is option 2. Option 0 describes the old way’s masked exception, the exact failure try-with-resources exists to prevent. Option 1 invents a merge — no combined exception type is created; two distinct exceptions travel, one primary and one rider. Option 3 invents a swallow — the header guarantees the close, never the silence, and both exceptions reach a handler that catches the primary. Option 4 reverses the law: the first exception in flight stays primary, and a later close failure attaches as suppressed, even though the close runs after the body.',
      },
      {
        q: 'The retention census, cold: which pairing of annotation and retention level is the honest one?',
        options: [
          '@Override is RUNTIME-retained, which is why reflection tools can read it on any method.',
          '@Override is SOURCE-retained — the compiler checks it and throws it away — while @LedCapable must be RUNTIME-retained or the reflection read finds nothing at all.',
          'The default retention, when none is declared, is RUNTIME — every @interface is readable by reflection unless silenced.',
          'CLASS retention means readable by reflection, because the annotation rides inside the .class file.',
          'Retention only affects documentation generators — no run-time tool ever consults it.',
        ],
        answer: 1,
        explain: 'The census is three shelves: SOURCE, discarded after the compile — @Override lives here, checked by the compiler and gone before the .class file exists; CLASS, in the .class file but invisible to reflection — the rare default; RUNTIME, readable by the tools — where @LedCapable must live for isAnnotationPresent to answer true. That is option 1. Option 0 sends @Override to the wrong shelf — nothing of it rides into the .class file. Option 2 names the wrong default — it is CLASS, the rare level, which is exactly why forgetting the RUNTIME retention is the classic wiring bug. Option 3 confuses the two lower shelves: presence in the .class file is not readability by reflection. Option 4 denies the entire wiring layer the club just built — the reflection read is a run-time tool consulting retention directly.',
      },
      {
        q: 'This review hands the trail over at a doorstep. Which census names chapter 6’s three items — what the next lesson set opens with?',
        options: [
          'The List/Set/Map census with cost tables, iterators and the fail-fast discipline, and streams as declarative pipelines with Optional named honestly.',
          'The exception hierarchy, the checked and unchecked verdict, and the multi-catch bench.',
          'The byte and character doors, the reverse close order, and the suppressed rider.',
          'The four standing annotations, the @interface declaration, and the reflection read.',
          'The 8 primitive types, the two worlds, and the wrapper census.',
        ],
        answer: 0,
        explain: 'The doorstep census is pinned at three items: the List/Set/Map census with cost tables — the Data Structures volume cross-referenced for the cost theory; iterators and the fail-fast discipline; and streams as declarative pipelines, with Optional naming the empty case honestly — option 0, with Files.lines already streaming from 5.2 as the planted doorstep. Option 1 recites 5.1’s own census, the failure doors, which closes with this unit. Option 2 recites 5.2’s census, the resource discipline, already closed. Option 3 recites 5.3’s census, the wiring layer, likewise closed. Option 4 reaches back to chapter 2’s two-worlds census, which the object world absorbed chapters ago — the primitives have not moved since.',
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
            q: 'Recite the exception-tree census — the four names, one tree — and say where the club’s own RefundDeniedException and RatingBugException hang, with the checked or unchecked verdict each branch earns.',
            solution: [
              'Take the tree as pinned: Throwable is the root, splitting into Error and Exception; Exception splits again into RuntimeException and the checked rest — four names, one tree.',
              'So, the verdict follows the branch: Error and RuntimeException are unchecked — the compiler never demands a handler — while every other Exception is checked: catch or declare.',
              'Now, the club’s pair hangs on two different branches: RefundDeniedException extends Exception, outside RuntimeException, so it is checked — a recoverable condition, the member can rebook; RatingBugException extends RuntimeException, so it is unchecked — a programming error, and the fix is code, not a handler.',
              'Check the two emblems against the tree: the refund refusal travels the checked branch, so every caller answers the gate; the ratings bug travels the unchecked branch, where the compiler trusts and the run time does not.',
              'Hence the census: Throwable → Error + Exception; Exception → RuntimeException + the checked rest — RefundDeniedException checked, RatingBugException unchecked.',
            ],
            answer: 'Throwable → Error + Exception; Exception → RuntimeException + the checked rest — RefundDeniedException checked (catch or declare), RatingBugException unchecked (the compiler trusts, the run time does not).',
          },
          {
            q: 'The club prices a Kalsubai seat at 500. State the refund ladder’s three windows — 8 days, 3 days and the day of departure — with the rupees each returns, name the exception the third window throws and why it is the checked one, and give the total refunded across the two paying windows.',
            solution: [
              'Take the ladder window by window, exactly as the walk pinned it on the 500-rupee seat.',
              'So, 8 days before departure returns 100 percent — 500 back; 3 days returns 50 percent — 250 back.',
              'Now, the day of departure is refused: refund(0) throws RefundDeniedException — the van leaves, the seat is released, no rupees back.',
              'Check why the refusal is checked: RefundDeniedException extends Exception — a recoverable condition, the member can rebook — so the compiler forces every caller to catch it or declare it.',
              'Hence the total across the two paying windows: $500 + 250 = 750$ — the refusal window contributes nothing at all.',
            ],
            answer: '500 at 8 days · 250 at 3 days · refused at 0 days (RefundDeniedException, checked) · the paying windows total 750.',
          },
          {
            q: 'The roster graduates to a file. State what roster.txt carries, walk the read-back census — the fee sum and the honest mean — and name the checked exception every file door declares, with its subclass that catches a missing file first.',
            solution: [
              'Take the file as pinned: roster.txt carries 5 lines, one per member — Asha 34 Pune G 2400, Bala 28 Nashik T 1800, Chetan 41 Pune M 2000, Divya 25 Delhi T 1800, Esha 31 Delhi G 2400.',
              'So, the read-back census: the five fees sum to $2{,}400 + 1{,}800 + 2{,}000 + 1{,}800 + 2{,}400 = 10{,}400$ — the chapter 3 pin riding the file unchanged.',
              'Now, the honest mean: $10{,}400 / 5 = 2{,}080$ — five members, one file, the same arithmetic the roster always carried.',
              'Check the doors above the file: IOException is checked, so every file door declares it — and FileNotFoundException is its subclass, which is why a missing roster.txt is caught by its own arm first.',
              'Hence the census: 5 lines, fees 10,400, mean 2,080 — read through doors that all answer to the checked IOException, the missing file first.',
            ],
            answer: '5 lines · fees 10,400 · mean 2,080 · IOException checked on every door, FileNotFoundException its subclass catching the missing file first.',
          },
          {
            q: 'Name the three retention levels, state which level @Override keeps and which level @LedCapable must keep, and say what the reflection read would find if the club forgot the retention entirely.',
            solution: [
              'Take the census as pinned: three shelves — SOURCE, CLASS and RUNTIME.',
              'So, SOURCE is discarded after the compile: @Override lives here — the compiler checks it and throws it away, and nothing of it rides into the .class file.',
              'Now, RUNTIME is readable by the tools: @LedCapable must live here — it is the shelf reflection reads, and isAnnotationPresent answers true only from it.',
              'Check the forgotten case: with no retention declared at all, the default is CLASS — in the .class file but invisible to reflection — so Guide.class.isAnnotationPresent(LedCapable.class) would answer false, and the wiring would silently find nothing.',
              'Hence the census: SOURCE for the compiler’s own checks, CLASS the rare invisible default, RUNTIME for the tools — and the wiring layer lives or dies by the third shelf.',
            ],
            answer: 'SOURCE — @Override, discarded after the compile · CLASS — the invisible default · RUNTIME — @LedCapable, the shelf reflection reads; forgotten retention defaults to CLASS and the read finds nothing.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Effective Java item 72 says favor the standard exceptions. Name the five standard doors, and match each to a mistake from the club’s own world — one honest example per door.',
            solution: [
              'Take the census as pinned: IllegalArgumentException, IllegalStateException, NullPointerException, IndexOutOfBoundsException and UnsupportedOperationException — the five doors to reach for before inventing.',
              'So, IllegalArgumentException answers a bad argument: a corrupted fee handed to the enrolment form — the value is wrong before anything ran.',
              'Now, IllegalStateException answers the right call at the wrong time: asking the roster tool for the leader board before the roster has loaded — the state, not the argument, is what is wrong.',
              'Check the other three: NullPointerException answers a method call on a reference that names no object — the unconstructed member of chapter 3; IndexOutOfBoundsException answers an index past the end — the family the index-5 walk belongs to, dying at run time in a length-5 array; UnsupportedOperationException answers a carrier refusing an operation it was never going to support.',
              'Hence the item 72 discipline: reach for the standard door that already names the failure, and invent a class of your own only when the condition is genuinely yours — as RefundDeniedException is.',
            ],
            answer: 'IllegalArgumentException — the bad argument · IllegalStateException — the wrong state · NullPointerException — the empty reference · IndexOutOfBoundsException — the past-the-end index · UnsupportedOperationException — the refused operation.',
          },
          {
            q: 'The IO door census, cold: name the two families and the four abstract roots, say which family roster.txt walks through and why, and place IOException and FileNotFoundException in the exception tree’s verdict.',
            solution: [
              'Take the census as pinned: two families — the byte doors and the character doors — and four abstract roots between them.',
              'So, the byte doors are InputStream and OutputStream: raw 8-bit streams, the binary world, no charset in sight.',
              'Now, the character doors are Reader and Writer: text, with the charset applied — the family a roster of names and cities belongs to.',
              'Check the verdict above the doors: IOException is checked — every file door declares it — and FileNotFoundException is its subclass, so a missing roster.txt is caught by its own arm first.',
              'Hence roster.txt walks the character road — new Scanner(Path.of("roster.txt")) reads text, the default delimiter whitespace — through doors that all answer to the checked IOException.',
            ],
            answer: 'Byte doors InputStream / OutputStream (raw 8-bit, binary) · character doors Reader / Writer (text, charset applied) · 2 families, 4 abstract roots · roster.txt reads text — IOException checked above them all, FileNotFoundException the missing-file arm.',
          },
          {
            q: 'A try-with-resources block opens two resources, A then B; the body throws an IOException on the read, the automatic close on B throws an exception of its own, and the close on A is quiet. Name the close order, the primary exception, and where the close’s exception rides — then say what the handler reads.',
            solution: [
              'Take the close-order law first: resources are closed in the reverse of creation — opened A then B, so closed B then A.',
              'So, the timeline: the body throws IOException on the read — the first exception in flight, and therefore the primary.',
              'Now, the header closes B, and B’s close throws too — a later exception while a primary is already in flight rides alongside, as suppressed: not lost, not the primary.',
              'Check the quiet close: A closes without incident — had it thrown as well, it would ride as the next suppressed entry in the array.',
              'Hence the handler catches the primary IOException and reads the rider through ex.getSuppressed()[0] — with the rider count at 1 in this walk — the timeline drawn below.',
            ],
            answer: 'Closed B then A (the reverse of creation) · the body’s IOException is the primary · the close’s exception rides suppressed in getSuppressed()[0] · the handler reads one primary and one rider.',
            figures: [
              {
                caption: 'The two-resource timeline: open A, open B, the body throwing IOException (the primary), close B throwing too (riding as suppressed, carried by getSuppressed()[0]), and close A quiet — the closes running in the reverse of creation before the handler sees anything.',
                svg: jav5RTimeSvg(),
              },
            ],
          },
          {
            q: 'The wiring walk, both halves. State what the reflection read returns for Guide and for the ordinary Trekker, what getAnnotation reads off Guide’s plate, and then price the naming-pattern lie the annotation replaced — the count, the spellings and the truth.',
            solution: [
              'Take the wiring as pinned: @LedCapable(maxSeats = 24) lands on class Guide — the subtype Asha and Esha carry — and nothing lands on the ordinary Trekker.',
              'So, the reflection read: Guide.class.isAnnotationPresent(LedCapable.class) answers true; the ordinary Trekker answers false.',
              'Now, the fetch: LedCapable led = Guide.class.getAnnotation(LedCapable.class); — and led.maxSeats() == 24, the wiring layer in one line.',
              'Check the lie it replaced: the old roster spelled 3 methods lead-something — leadKalsubai, leadRajgad, leadCleanup — but only 2 meant it, because leadCleanup is housekeeping, not leading; the convention reads spellings, not intent.',
              'Hence the price: a misspelled pattern fails silently — no error, no leader — while the annotation either compiles on the right class or does not: Effective Java item 39’s verdict, the wiring layer cashed.',
            ],
            answer: 'Guide true · Trekker false · maxSeats() reads 24 · the lie: 3 spelled lead-something, only 2 meant it — leadCleanup is housekeeping — and the annotation turns the silent failure into a compile-time event.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Predict-the-compile, the full battery: five calls, each alone in its own method with no try, no catch and no throws — Files.readString(Path.of("roster.txt")); · trip.refund(3); · int vote = ratings[5]; · throw new RatingBugException("no votes"); · throw new RefundDeniedException("seat 500 lost: the van is full", cause);. Say which compile, which are refused at the gate, and why — then give the count each way.',
            solution: [
              'Take the gate’s one question, asked five times: is the thrown type checked?',
              'So, call 1 — Files.readString(Path.of("roster.txt")) — declares IOException, checked: refused at the gate, catch or declare.',
              'Now, call 2 — trip.refund(3) — advertises throws RefundDeniedException on its header, checked: refused again; and call 5 — throw new RefundDeniedException("seat 500 lost: the van is full", cause) — throws the same checked type directly: refused a third time.',
              'Check the other two: call 3 — int vote = ratings[5] — throws only at run time, ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5, and that family is unchecked: it compiles; call 4 — throw new RatingBugException("no votes") — extends RuntimeException, unchecked: it compiles, throwing only if executed.',
              'Hence the count: two calls compile — the gate trusts them, the run time stands guard — and three are refused, all for the one reason: a checked type with no handler and no declaration. The gate walk is drawn below.',
            ],
            answer: 'Calls 3 and 4 compile (unchecked — the index-5 walk and the RatingBugException throw); calls 1, 2 and 5 are refused (IOException and RefundDeniedException, checked — catch or declare).',
            figures: [
              {
                caption: 'The compiler gate walk: the five unhandled calls with their verdicts — the readString, refund and throw-checked calls refused, the index-5 access and the RatingBugException throw passing — and the gate’s one question beneath.',
                svg: jav5RGateSvg(),
              },
            ],
          },
          {
            q: 'Find-the-bug, three plants from this unit, one per seat: a catch block that is empty — catch (IOException e) { } — an old-way read that opens roster.txt with no finally at all, and a trainee’s method laedRajgad that was meant to carry the lead convention. Name each bug, the symptom it produces, and the repair it demands.',
            solution: [
              'Take the plants one at a time, and name the discipline each line breaks before touching the characters twice.',
              'So, the empty catch swallows the failure: the exception is caught and ignored — item 77’s verdict, never ignore — and the symptom is the read failing invisibly while the program carries on as if the roster had loaded; the repair is an honest response: log the failure-capture message (item 75’s discipline) or rethrow.',
              'Now, the forgotten close leaks the door: the old way’s try block opens the file and never shuts it — the symptom is the open door outliving the read, the handle never released; the repair is try-with-resources, whose header calls the close automatically, even on exception.',
              'Check the misspelled pattern: laedRajgad reads as just another method — the convention reads spellings, not intent, so the failure is silent: no error, no warning, no leader — exactly the naming-pattern lie priced at 3 spelled and 2 meant; the repair is @LedCapable plus the reflection read — the annotation either compiles on the right class or does not (item 39).',
              'Hence the three repairs in one breath: respond to what you catch, let the header close what you open, and declare intent in metadata the compiler checks — never in a spelling the eye must trust.',
            ],
            answer: 'The empty catch violates item 77 — log or rethrow · the forgotten close leaks the door — try-with-resources closes it automatically · the misspelled pattern lies silently — @LedCapable turns the failure into a compile-time event.',
          },
          {
            q: 'Audit the unit’s three exam shapes. Name each shape, the standing trap it plants from THIS unit, and the strategy that wins it — then run one line of each strategy on the unit’s own numbers.',
            solution: [
              'Take the shapes as the unit taught them: predict-the-compile, find-the-bug and recognition trivia — the plate below carries all three.',
              'So, predict-the-compile is won by asking the gate’s one question — is the thrown type checked? — on every call: this unit’s traps are the five-call battery (two compile, three refused), the two-resource close order (closed B then A, the rider suppressed) and the retention question (SOURCE discarded, RUNTIME readable).',
              'Now, find-the-bug is won by naming the discipline each line relies on and then checking it: the unit’s plants are the empty catch (item 77), the forgotten close of the old way, and the misspelled naming pattern that fails silently.',
              'Check recognition trivia, won by reciting the census first and matching the name second: the five standard doors, the retention levels SOURCE versus RUNTIME, and the byte-versus-character door families — each a census the unit pinned to numbers.',
              'Hence the audit: three shapes, three strategies — ask the gate’s question; name the discipline; recite the census — every trap in the unit pinned to a number you already own, from 500 / 250 / refused to 10,400 / 2,080 to maxSeats 24.',
            ],
            answer: 'Predict-the-compile: ask the gate’s one question, call by call · find-the-bug: name the discipline each line relies on · recognition trivia: recite the census, then match — witnessed by the battery’s two-and-three split, the reverse close order and the 3-spelled-2-meant lie.',
            figures: [
              {
                caption: 'The exam-craft plate: the three question shapes — predict the compile (the gate’s one question: is the thrown type checked?), find the bug (name the law each line relies on), and recognition trivia (recite the census, then match the name) — each with this unit’s standing traps.',
                svg: jav5RCraftSvg(),
              },
            ],
          },
          {
            q: 'Stand on the doorstep and audit the handover. Name chapter 6’s census of three, match each item to the chapter 5 root it grows from, and trace the one file-door call that already planted the doorstep.',
            solution: [
              'Take the census as pinned: three items — the List/Set/Map census with cost tables, iterators and the fail-fast discipline, and streams as declarative pipelines with Optional named honestly.',
              'So, the collections item grows from the typed carriers: the roster is five Member objects with six fields each and fees summing 10,400 — and chapter 6’s List, Set and Map are the shelves such objects live on, with the cost tables cross-referencing the Data Structures volume for the theory.',
              'Now, the iterators item grows from the loop walks of chapter 2, cashed: the index walk that died at index 5 in a length-5 array was the undisciplined walk, and the fail-fast discipline is the collection’s answer — a modified-under-walk refuses loudly instead of lying silently.',
              'Check the streams item — the doorstep planted early: Files.lines(Path.of("roster.txt")) already streams the roster lazily, one line on demand, and it is itself a resource the 5.2 header discipline closes; chapter 6 generalises it into the declarative pipeline, with Optional naming the empty case honestly instead of returning null.',
              'Hence the handover: the failure doors → the resource discipline → the wiring layer → the collections and streams — the trail continues, and the van still leaves either way; the difference is that your program can say why.',
            ],
            answer: 'List/Set/Map with cost tables (from the typed carriers, Data Structures cross-referenced) · iterators and fail-fast (from the index-5 walk’s discipline) · streams with Optional honest (from Files.lines, the 5.2 doorstep already streaming).',
          },
        ],
      },
    ],
  },
]

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 5.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson5R: Lesson = {
  id: 'jav-unit-5-completion-review',
  number: '5.R',
  title: 'Unit 5 Completion Review',
  concepts: [
    'the unit census: the failure doors (the hierarchy, the checked RefundDeniedException / unchecked RatingBugException, the refund walk 500 / 250 / refused, the multi-catch, the EJ verdicts 69/70/72/75/77), the resource discipline (the roster file 5 lines, the fee sum 10,400 / mean 2,080, the door census, the reverse close order, the suppressed exception, the Files short doors), the wiring layer (the 4 standing annotations, @interface LedCapable maxSeats 24, the reflection read, the retention census, the naming-pattern lie)',
    'the concept map walked edge by edge: the trip goes wrong → the throw → the hierarchy → the checked verdict → the unchecked verdict → the handler → the resource → the automatic close → the suppressed rider → the metadata → the wiring; the map redrawn as a table: seat | the law it taught | the pinned witness',
    'the exam craft: the predict-the-compile (five unhandled calls; the close-order walk; the retention question), the find-the-bug (the empty catch block; the forgotten close; the misspelled naming pattern), the recognition trivia (the five standard doors; SOURCE vs RUNTIME; byte vs character) — the OCA/OCP registers named',
    'the week plan: one seat per day (3 days), the map redrawn, the doorstep on day 5',
    'the doorstep: ch.6 The Collections and Streams — the List/Set/Map census with cost tables (Data Structures cross-referenced), iterators and the fail-fast discipline, streams as declarative pipelines (Files.lines already streaming), Optional named honestly',
  ],
  objectives: [
    'recite the unit census seat by seat with every pinned number (500 / 250 / refused; 21 / 4.2; 10,400 / 2,080; 24)',
    'walk the concept map and name each edge’s law',
    'solve the three exam question shapes cold (predict-the-compile, find-the-bug, recognition)',
    'walk a two-resource close order and name the suppressed rider',
    'say what chapter 6 adds to the platform (the collections spine)',
  ],
  prerequisites: [
    'jav-checked-unchecked-priced',
    'jav-try-with-resources-io-census',
    'jav-annotations-wiring-layer',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks5Ra, ...blocks5Rb, ...blocks5Rc],
}

