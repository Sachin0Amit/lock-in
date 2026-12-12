import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE UNIT CONCEPT MAP: the three content seats as    */
/* stations on one trail (the failure doors → the resource discipline  */
/* → the wiring layer), with the unit’s two emblems beneath — the      */
/* exception tree and the wiring read — and the trail continuing to    */
/* chapter 6.                                                          */
/* ------------------------------------------------------------------ */

function jav5RMapSvg(): string {
  const stations = [
    {
      chip: '5.1', title: 'Failure doors',
      law1: 'Throwable → Error + Exception', law2: 'checked: catch or declare',
      w1: 'refund 500 · 250 · refused', w2: 'ratings 21 · mean 4.2'
    },
    {
      chip: '5.2', title: 'Resource discipline',
      law1: 'the close called automatically', law2: 'opened A, B, C — closed C, B, A',
      w1: '5 lines · fees 10,400 · mean 2,080', w2: 'the rider: getSuppressed()[0]'
    },
    {
      chip: '5.3', title: 'Wiring layer',
      law1: '@interface + RUNTIME retention', law2: 'reflection reads the metadata',
      w1: '4 standing · maxSeats 24', w2: 'the lie: 3 spelled, 2 meant'
    }
  ]
  const xs = [36, 368, 700]
  let s = '<svg viewBox="0 0 1092 330" role="img" aria-label="Unit 5 concept map: three stations on one trail. Station 5.1 Failure doors: Throwable to Error plus Exception, checked means catch or declare; witnesses refund 500, 250, refused; ratings 21, mean 4.2. Station 5.2 Resource discipline: the close called automatically, opened A, B, C closed C, B, A; witnesses 5 lines, fees 10,400, mean 2,080; the rider getSuppressed index 0. Station 5.3 Wiring layer: the interface annotation plus RUNTIME retention, reflection reads the metadata; witnesses 4 standing annotations, maxSeats 24; the lie, 3 spelled, 2 meant. Two emblem panels below: emblem 1 the exception tree — Throwable to Error plus Exception, Exception to RuntimeException plus the checked rest, RefundDeniedException checked, RatingBugException unchecked. Emblem 2 the wiring read — Guide isAnnotationPresent LedCapable true, getAnnotation reading maxSeats 24, the ordinary Trekker false. The trail continues to chapter 6.">'
  s += '<defs><marker id="j5rMapArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="44" font-size="12" fill="#64748b">the unit spine — what happens when the trip goes wrong</text>'
  s += '<text x="972" y="118" font-size="12" fill="#64748b">to ch.6</text>'
  s += '<line x1="16" y1="130" x2="30" y2="130" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<circle cx="24" cy="130" r="3" fill="#94a3b8"/>'
  s += '<line x1="968" y1="130" x2="1040" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j5rMapArr)"/>'
  for (let i = 0; i < 2; i++) {
    const x1 = xs[i] + 264 + 4
    const x2 = xs[i + 1] - 4
    s += `<line x1="${x1}" y1="130" x2="${x2}" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j5rMapArr)"/>`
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
  s += '<line x1="168" y1="182" x2="168" y2="218" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>'
  s += '<line x1="832" y1="182" x2="832" y2="218" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>'
  s += '<rect x="36" y="218" width="500" height="84" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>'
  s += '<text x="48" y="238" font-size="13" fill="#dc2626" font-weight="700">emblem 1 — the exception tree</text>'
  s += '<text x="48" y="258" font-size="12" fill="#334155">Throwable → Error + Exception</text>'
  s += '<text x="48" y="276" font-size="12" fill="#334155">Exception → RuntimeException + the checked rest</text>'
  s += '<text x="48" y="294" font-size="12" fill="#334155">RefundDeniedException — checked · RatingBugException — unchecked</text>'
  s += '<rect x="576" y="218" width="500" height="84" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>'
  s += '<text x="588" y="238" font-size="13" fill="#7c3aed" font-weight="700">emblem 2 — the wiring read</text>'
  s += '<text x="588" y="258" font-size="12" fill="#334155">Guide.class.isAnnotationPresent(LedCapable.class) — true</text>'
  s += '<text x="588" y="276" font-size="12" fill="#334155">LedCapable led = Guide.class.getAnnotation(LedCapable.class);</text>'
  s += '<text x="588" y="294" font-size="12" fill="#334155">led.maxSeats() == 24 · the ordinary Trekker — false</text>'
  s += '</g></svg>'
  return s
}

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
