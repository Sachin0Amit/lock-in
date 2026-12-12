import type { Block } from '../../../src/data/library/types'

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
