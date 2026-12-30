import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Java Programming - chapter 5 "Exceptions, IO and Annotations" (
 * whole-chapter 4-of-4: CS RUN 50, 2026-12-11). The pins engine ALL GREEN
 * 53/53 before any prose: the robustness machinery on the trek-club world.
 * The exception hierarchy (Throwable -> Error + Exception ->
 * RuntimeException; the checked RefundDeniedException and the unchecked
 * RatingBugException; the catch-or-declare rule; the refund walk on a
 * 500-rupee Kalsubai seat - 8 days 100 percent 500, 3 days 50 percent
 * 250, day of departure REFUSED; the ratings census 4-5-4-5-3 sum 21 mean
 * 4.2 with the index-5 refusal; the multi-catch and the chaining; the EJ
 * verdicts 69/70/72/75/77 with the five standard doors). The resource
 * discipline (the roster file roster.txt - 5 lines, the fee sum 10,400,
 * the mean 2,080; the byte/character IO door census; IOException checked
 * with FileNotFoundException its subclass; the old try/finally three
 * failures; try-with-resources with AutoCloseable, the reverse close
 * order, the suppressed exception; the Files/Path modern short doors).
 * The wiring layer (the four standing annotations cashed; @interface
 * LedCapable with maxSeats 24; the reflection read Guide true / Trekker
 * false; the SOURCE/CLASS/RUNTIME retention census; the naming-pattern
 * lie - 3 spelled, 2 meant; EJ items 39/40/41). The palette is the DLD
 * slate scheme - the library-wide standard since 2284c81f.)
 *
 * PROVENANCE: ground = cs-jav-cj12e (Horstmann, Core Java 12e vol 1
 * ch.7 'Exceptions, Assertions, and Logging' - the jav-src extract) +
 * cs-jav-ej3e (Bloch, Effective Java 3e ch.10 items 69-77 + ch.6 items
 * 34-41). STUDY-NEVER-REPRODUCE absolute: every class, roster, program,
 * output, figure, quiz item and exercise below is OUR OWN, engine-pinned
 * in scripts/pins_jav5.py and closed per-lesson by the Z census
 * (verify-cs-jav-ch05.ts).
 */
// ---------------------------------------------------------------------------
// seat 51 part part-jav51-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE EXCEPTION TREE: Throwable at the root, Error     */
/* and Exception splitting below it, Exception splitting again into     */
/* RuntimeException and the checked rest, and the club’s two classes    */
/* hung on their branches — RefundDeniedException on the checked side,  */
/* RatingBugException on the unchecked side.                           */
/* ------------------------------------------------------------------ */

function jav51TreeSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 470" role="img" aria-label="The exception hierarchy tree. Throwable is the one root; every exception object descends from it. Throwable splits into Error and Exception. Error covers the runtime’s internal failures and resource exhaustion — unchecked, not yours to throw. Exception splits into RuntimeException and the checked rest. RuntimeException is your fault — a bad cast, an out-of-bounds access, a null dereference — unchecked. The checked rest means a bad thing happened to an otherwise good program — catch or declare. The club’s RefundDeniedException extends Exception, checked, recoverable; the club’s RatingBugException extends RuntimeException, unchecked, a programming error.">`)
  parts.push(`<defs><marker id="jav51aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the exception hierarchy — four names, one tree</text>`)
  // the root plate
  parts.push(`<rect x="280" y="42" width="240" height="44" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="62" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">Throwable — the one root</text>`)
  parts.push(`<text x="400" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">every exception descends from it</text>`)
  // the first split: Throwable -> Error and Exception
  parts.push(`<line x1="400" y1="86" x2="400" y2="98" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<line x1="180" y1="98" x2="600" y2="98" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<line x1="180" y1="98" x2="180" y2="112" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51aArrow)"/>`)
  parts.push(`<line x1="600" y1="98" x2="600" y2="112" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51aArrow)"/>`)
  // the Error plate
  parts.push(`<rect x="70" y="116" width="220" height="78" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="180" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">Error</text>`)
  parts.push(`<text x="180" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the runtime’s internal failures</text>`)
  parts.push(`<text x="180" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">resource exhaustion · rare</text>`)
  parts.push(`<text x="180" y="188" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">UNCHECKED — not yours to throw</text>`)
  // the Exception plate
  parts.push(`<rect x="470" y="116" width="260" height="78" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="600" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">Exception</text>`)
  parts.push(`<text x="600" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the branch your code lives in</text>`)
  parts.push(`<text x="600" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">its split is the chapter’s whole story</text>`)
  // the second split: Exception -> the checked rest and RuntimeException
  parts.push(`<line x1="600" y1="194" x2="600" y2="202" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<line x1="477" y1="202" x2="688" y2="202" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<line x1="477" y1="202" x2="477" y2="208" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51aArrow)"/>`)
  parts.push(`<line x1="688" y1="202" x2="688" y2="208" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51aArrow)"/>`)
  // the checked rest plate
  parts.push(`<rect x="375" y="212" width="205" height="78" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="477" y="232" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">the checked rest</text>`)
  parts.push(`<text x="477" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">a bad thing happened to</text>`)
  parts.push(`<text x="477" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">an otherwise good program</text>`)
  parts.push(`<text x="477" y="286" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">CHECKED — catch or declare</text>`)
  // the RuntimeException plate
  parts.push(`<rect x="590" y="212" width="195" height="78" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="688" y="232" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#d97706">RuntimeException</text>`)
  parts.push(`<text x="688" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">your fault — a bug in the code</text>`)
  parts.push(`<text x="688" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">bad cast · out-of-bounds · null</text>`)
  parts.push(`<text x="688" y="286" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">UNCHECKED — trusted to run</text>`)
  // the leaves
  parts.push(`<line x1="477" y1="290" x2="477" y2="302" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51aArrow)"/>`)
  parts.push(`<rect x="370" y="306" width="215" height="64" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="477" y="328" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">RefundDeniedException</text>`)
  parts.push(`<text x="477" y="346" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the club’s own · extends Exception</text>`)
  parts.push(`<text x="477" y="362" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">recoverable — rebook the next van</text>`)
  parts.push(`<line x1="688" y1="290" x2="688" y2="302" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51aArrow)"/>`)
  parts.push(`<rect x="590" y="306" width="195" height="78" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="688" y="328" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">RatingBugException</text>`)
  parts.push(`<text x="688" y="346" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">extends RuntimeException</text>`)
  parts.push(`<text x="688" y="362" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a programming error:</text>`)
  parts.push(`<text x="688" y="378" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the fix is code, not a handler</text>`)
  parts.push(`<line x1="180" y1="194" x2="180" y2="302" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51aArrow)"/>`)
  parts.push(`<rect x="70" y="306" width="220" height="64" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="180" y="328" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the runtime’s own collapse</text>`)
  parts.push(`<text x="180" y="346" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">not a door your code opens</text>`)
  parts.push(`<text x="180" y="362" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">you never throw these</text>`)
  // the law strip
  parts.push(`<rect x="24" y="402" width="752" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="424" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">Error + RuntimeException are UNCHECKED — the compiler never demands a handler</text>`)
  parts.push(`<text x="400" y="444" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the checked rest is CHECKED — catch or declare, or the compile fails</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks51a: Block[] = [
  {
    kind: 'heading',
    text: 'Dawn, and a cancellation the return code cannot carry',
  },
  {
    kind: 'para',
    text: 'Here is the club’s morning. The Kalsubai van leaves the Pune stand at dawn. On the morning of the departure the phone rings. It is Divya — 25, Delhi, tier T, the trekker who booked the 500-rupee seat. She cannot come. Can you feel the desk go quiet? The 2026 season of the Sahyadri Trek Club has run clean so far. Ch. 1 filed the roster. Ch. 2 typed every column and taught the mean craft. Ch. 3 built the Member objects through the constructor census. Ch. 4 signed the contracts and cashed the Refundable default. But every one of those chapters had one quiet assumption baked into it. When a method is asked a question, it answers with a value. Now the club meets the case that breaks the assumption. The honest answer to Divya’s call is not a number at all. It is a refusal. And this chapter, the robustness chapter, is about what a Java program does when the trip goes wrong.',
  },
  {
    kind: 'para',
    text: 'What did the old desk do with a refusal? It tried to sneak it out through the return type. The first draft of the refund method returned an int. So the natural move was to keep one special number aside: return -1 to mean "refused". Price that trick honestly. A method’s return type is a promise about every value it can produce. And -1 is not a rupee amount any ledger will accept. Yet nothing in the int type says so. The deal lives entirely in the programmers’ heads. Every caller must remember to test for the magic number. The compiler cannot check a memory. And the one caller who forgets lets the -1 flow straight into the season’s arithmetic. A fee census that should read 10,400 quietly becomes 10,399. Then nobody can say where the season lost a rupee.',
  },
  {
    kind: 'para',
    text: 'The trap gets deeper. A reserved number only works while it stays impossible as a real answer. Say a method returns -1 to mean failure. That is honest only while -1 can never be a legal result. The moment a ledger adds adjustment entries, the magic number collides with the domain. Or say a distance method uses negative values for direction. Collision again. The second old instinct, returning null, prices no better. It pushes the same check onto every caller. And a forgotten null check does not fail at the line that returned the null. It fails three methods later, as a **NullPointerException** — the failure that jumps out when code leans on a reference pointing at nothing. That is one of the five standard doors this lesson will name in the craft close. The **stack trace** — the printed diary of the failure’s journey — then points at the innocent line that tripped over the reference. Not at the guilty line that made the null. Both instincts share one flaw. The failure travels through the same door as the answer, wearing the same clothes.',
  },
  {
    kind: 'algorithm',
    title: 'The return-code attempt — the old desk, priced',
    lines: [
      { code: 'public int refund(int daysBefore) {', note: 'the old draft — failure smuggled through the return type' },
      { code: '  if (daysBefore <= 0) {', note: 'the day of departure, or later' },
      { code: '    return -1;', note: 'the magic number — a convention the type cannot see' },
      { code: '  }', note: '' },
      { code: '  if (daysBefore > 7) {', note: 'the full window — ch. 4’s Refundable ladder' },
      { code: '    return 500;', note: '100 percent of the Kalsubai seat' },
      { code: '  }', note: '' },
      { code: '  return 250;', note: 'the half window — 50 percent of the seat' },
      { code: '}', note: 'compiles cleanly — and hides a refusal inside an int' },
    ],
    note: 'The caller side carries the real cost: every call site must remember the test if (amount == -1), and no compiler on earth will flag the one that forgets. The numbers 500 and 250 are the pinned refund walk — the fault is not the arithmetic, it is the channel.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The exception, defined',
    text: 'An exception is an object that carries failure information out of a method through an exit path separate from the return. In five-year-old words: an exception is a parcel the method throws instead of answering. It leaves by its own door, not the return door. And inside the parcel rides the story of what went wrong. When a method throws, it does not return a value at all. It exits immediately. Execution does not resume at the caller’s next statement. Instead, the runtime begins a search for an **exception handler** — code that can deal with this particular failure. The mission of the whole mechanism is exactly this transfer of control: from where the error occurred, to a handler that can cope with it. And because an exception is a full-fledged object, it can carry more than a name. It can carry fields, accessors, and a detailed message. The failure story, in writing.',
  },
  {
    kind: 'para',
    text: 'Java’s answer, then, is a second exit path. Think of a fire exit beside the front door. A method that cannot complete its task does not fabricate a number. It **throws** an object — the word means: hand the failure to the runtime, and leave at once. The throw happens in one breath. Construct the exception object. Hand it to the throw keyword. From that moment the method’s own remaining statements are skipped. Its return value is never produced. Control belongs to the exception-handling mechanism. The runtime walks down the call stack, looking for a handler that matches the thrown object’s type. If it finds one, the handler runs. If it finds none, the thread halts, and the console receives the failure story: the exception’s class name, its message, and the stack trace of every method that was on the way. Ch. 2 taught that a program’s control flow was decisions and loops. This is the third kind. The one that travels.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Exception',
        def: 'An object thrown out of a method when the method cannot complete its task — the other exit path, beside the return. Every exception object descends from the class Throwable, the single root of the whole family.',
      },
      {
        term: 'Throw',
        def: 'The act of handing an exception object to the runtime with the throw keyword: throw new RefundDeniedException("the van leaves"). The method exits at once and returns no value.',
      },
      {
        term: 'Exception handler',
        def: 'A catch clause ready to receive a thrown exception of a matching type and deal with it — the code the search is looking for. Catching an exception hands control to the handler instead of letting the thread halt.',
      },
      {
        term: 'Uncaught exception',
        def: 'A thrown exception with no handler anywhere down the call stack. The thread of execution stops, and the console prints the exception’s type, message and stack trace.',
      },
      {
        term: 'Stack trace',
        def: 'The printed record of every method on the stack at the moment of the throw — the failure’s travel diary. The top line names the exception class and its detailed message; the frames below name the path the failure travelled.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Before the hierarchy arrives, count the doors. An exception can leave a method in four ways — the ground book’s four situations, in the club’s own words. Door one: the method calls another method that declares a checked exception, and does not handle it. The failure passes straight through. Door two: the method meets a condition it refuses to paper over, and throws a checked exception itself. Door three: the method commits a programming error — a bad cast, an out-of-bounds index, a null dereference — and the runtime throws on its behalf. Door four: the runtime itself fails internally. Nobody’s code. Nobody’s door to fix. The first two doors belong to the checked half of the tree, and the compiler watches them. The third is the unchecked half — your responsibility, in code. The fourth is the Error branch. The next section prices all three honestly.',
  },
  {
    kind: 'list',
    items: [
      'It calls a method that declares a checked exception, and lets the failure pass through unhandled.',
      'It detects a condition it cannot honor — the day of departure — and throws a checked exception of its own.',
      'It commits a programming error — a bad cast, an out-of-bounds index, a null dereference — and the runtime throws for it.',
      'The runtime itself fails — an internal failure or resource exhaustion — which is the Error branch, never your door to open.',
    ],
  },
  {
    kind: 'heading',
    text: 'The hierarchy: four names, one tree',
  },
  {
    kind: 'para',
    text: 'Every exception object in Java, thrown by anyone anywhere, is an instance of a class descended from **Throwable** — the one root of the whole family. Picture the tree on the club noticeboard. One grandparent at the top. Two children below. The grandchildren under them. The name is honest: if it can be thrown, it is a Throwable. Below the root, the tree splits exactly once, into two branches: **Error** and **Exception**. That split is not decoration. It is the whole classification. Error describes the internal failures and resource-exhaustion troubles of the Java runtime system itself — the virtual machine’s own collapse. The ground book’s verdict is blunt: you should not throw an object of this type. When one occurs, there is little you can do beyond notifying the user and trying to terminate gracefully. And such situations are rare. When doing ordinary Java programming, the branch that matters is Exception. And Exception immediately splits again.',
  },
  {
    kind: 'para',
    text: 'The second split is the one this lesson prices. **Exception** divides into the exceptions that derive from **RuntimeException** and those that do not. The general rule of the ground book is the sharpest sentence in the chapter. A RuntimeException happens because you made a programming error. Any other exception occurs because a bad thing, such as an I/O error, happened to your otherwise good program. Under RuntimeException live the failures that are your fault. A bad cast. An out-of-bounds array access. A null dereference. Each one avoidable by a test the code could have run. Under the checked rest live the failures of the environment. Trying to open a file that does not exist. Trying to read past the end of a file. A network that went down between one sentence and the next. The distinction is honest even at the edges. You can check whether a file exists before opening it. But the file can be deleted in the instant after your check. Existence depends on the environment, not just on your code.',
  },
  {
    kind: 'figure',
    caption: 'The exception tree — the family tree of failures. Throwable is the single root. It splits into Error and Exception, and Exception splits again into RuntimeException and the checked rest. The club’s two classes hang where the design put them. RefundDeniedException sits on the checked side — a refusal you can recover from. RatingBugException sits on the RuntimeException side — a programming error. The law strip carries the census: Error and RuntimeException are unchecked, the checked rest is checked.',
    svg: jav51TreeSvg(),
  },
  {
    kind: 'table',
    caption: 'The hierarchy census, one row per name — four official names, one verdict each, and the club’s own classes placed on their branches. Read it row by row: every row is a promise about who fixes what.',
    head: ['Name', 'Parent', 'The verdict', 'What it means for the club'],
    rows: [
      ['Throwable', 'the root', 'everything thrown descends from it', 'the one root of every failure object the club will ever throw'],
      ['Error', 'Throwable', 'unchecked — not yours to throw', 'the runtime’s internal failures · resource exhaustion · rare'],
      ['RuntimeException', 'Exception', 'unchecked — your fault', 'bad cast · out-of-bounds access · null dereference — fix the code'],
      ['the checked rest', 'Exception', 'checked — catch or declare', 'a bad thing happened to an otherwise good program — the environment failed'],
      ['RefundDeniedException', 'Exception', 'checked — the club’s own', 'a recoverable refusal — the member can rebook the next van'],
      ['RatingBugException', 'RuntimeException', 'unchecked — the club’s own', 'a programming error — the fix is code, not a handler'],
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The name that lies: RuntimeException is a fossil',
    text: 'The name RuntimeException confuses everyone who first meets it. Of course all exceptions happen at run time! So the name cannot possibly mean "exceptions that occur at run time". The fossil record explains it. The name survives from the prehistory of Oak, the language that became Java. In Oak, the run-time component itself generated the out-of-bounds and null failures, while the I/O failures came from some other component. The name records who threw first. Not when things happen. Names often outlive their reasons. The modern reading is the verdict that matters: RuntimeException means "your fault — a programming error". And its precise legal meaning is simply unchecked. Every exam register cashes this: RuntimeException, unchecked, programming error — three facts, one name.',
  },
  {
    kind: 'para',
    text: 'Now for the law itself, in the grown-up book’s own words. The Java Language Specification turns the shape of the tree into the two-word vocabulary the rest of this book uses. Any exception that derives from the class Error or the class RuntimeException is an **unchecked exception**. Every other exception — everything under Exception that is not under RuntimeException — is a **checked exception**. The names are literal. Checked exceptions are checked, by the compiler. It verifies that you provide handlers for all of them. Unchecked exceptions are exempt from that check. They are either beyond your control, or conditions you should never have allowed in the first place. That single idea is the pinned compiler census of this lesson. An unhandled checked exception is a compile error. An unhandled unchecked exception compiles happily and dies at run time — if and when it is ever thrown.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Checked exception',
        def: 'An exception under Exception but not under RuntimeException — RefundDeniedException, the whole I/O family. The compiler checks that every method that might throw one either catches it or declares it: catch or declare. Think of it as a parcel the post office will not move without a signature: the compiler wants your catch or your throws, in writing, before the parcel goes anywhere.',
      },
      {
        term: 'Unchecked exception',
        def: 'An exception deriving from Error or from RuntimeException — the club’s RatingBugException among them. The compiler never demands a handler; the code compiles and the failure, if it happens, strikes at run time. No signature is demanded at this door — the parcel simply flies, and if it hits something, it hits at run time.',
      },
      {
        term: 'Error',
        def: 'The Throwable branch kept for the runtime’s own internal failures and resource exhaustion. Unchecked by the language, and by strong convention never thrown by application code — not a door your program opens.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Two club classes, two branches — a design decision, not an accident',
    text: 'Where a class sits in the tree is a choice. The club makes it once, and every caller lives with it. RefundDeniedException extends Exception, the checked branch. Why? A refused refund is a recoverable condition: the member can rebook the next departure. The desk wants every caller forced to confront that possibility. The compiler itself will do the forcing. RatingBugException extends RuntimeException, the unchecked branch. Why? A rating bug is a programming error. No handler on earth fixes a wrong index. The fix is in the code. Demanding handlers everywhere would only bury the bug under ceremony. Effective Java’s item 70 says exactly this: use checked exceptions for conditions from which the caller can reasonably be expected to recover, and runtime exceptions for programming errors. The club’s two classes are that verdict, priced.',
  },
  {
    kind: 'para',
    text: 'So the tree is drawn and the vocabulary is fixed. Now the lesson does what every page in this chapter does: it prices the census on the club’s own ledger. First comes the checked half. The refund desk. The throws declaration that advertises the failure door beside the return type. The catch-or-declare rule that makes the compiler itself a party to every cancellation. Then comes the unchecked half. The ratings board. The honest mean of the census. The index-5 walk that dies on a length-5 array. Both halves end at the same place, the craft close. One handler for two unrelated types. A cause chained through getCause. And five standard doors to reach for before inventing a sixth.',
  },
]

// ---------------------------------------------------------------------------
// seat 51 part part-jav51-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE REFUND LADDER: the three windows of the club’s  */
/* 2026 refund rule on one 500-rupee Kalsubai seat — 8 days out pays   */
/* the full window (100 percent, 500 back), 3 days out pays the half    */
/* window (50 percent, 250 back), and the day of departure is the      */
/* refusal floor — the checked RefundDeniedException, no rupees back.  */
/* ------------------------------------------------------------------ */

function jav51RefundSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 420" role="img" aria-label="The refund ladder on one 500-rupee Kalsubai seat. The method refund, declared to throw RefundDeniedException, has three windows. A tall emerald bar of height 100 percent is labelled refund of 8 — 8 days before departure, more than 7, the full window, 500 rupees back. A shorter blue bar of 50 percent is labelled refund of 3 — 3 days before departure, a week or less, the half window, 250 rupees back. The third window, refund of 0 — the day of departure — has no bar: a red refusal plate reads REFUSED, no rupees back, throw new RefundDeniedException — the van leaves, the seat is released.">`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the refund ladder — one Kalsubai seat, 500 rupees</text>`)
  parts.push(`<text x="400" y="44" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">public int refund(int daysBefore) throws RefundDeniedException</text>`)
  // the three calls
  parts.push(`<text x="150" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">refund(8)</text>`)
  parts.push(`<text x="400" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">refund(3)</text>`)
  parts.push(`<text x="650" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">refund(0)</text>`)
  parts.push(`<text x="150" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">8 days before departure</text>`)
  parts.push(`<text x="400" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">3 days before departure</text>`)
  parts.push(`<text x="650" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the day of departure</text>`)
  // the full window bar — 100 percent of 160 px
  parts.push(`<rect x="105" y="160" width="90" height="160" rx="4" fill="#059669"/>`)
  parts.push(`<text x="150" y="238" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">100</text>`)
  parts.push(`<text x="150" y="258" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">percent</text>`)
  parts.push(`<text x="150" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">500 back</text>`)
  // the half window bar — 50 percent of 160 px
  parts.push(`<rect x="355" y="240" width="90" height="80" rx="4" fill="#2563eb"/>`)
  parts.push(`<text x="400" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">50</text>`)
  parts.push(`<text x="400" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">percent</text>`)
  parts.push(`<text x="400" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">250 back</text>`)
  // the refusal column — no bar, the refusal plate
  parts.push(`<text x="650" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">throw new</text>`)
  parts.push(`<text x="650" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">RefundDeniedException</text>`)
  parts.push(`<rect x="570" y="258" width="160" height="62" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="650" y="282" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">REFUSED</text>`)
  parts.push(`<text x="650" y="302" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">no rupees back</text>`)
  // the baseline
  parts.push(`<line x1="80" y1="320" x2="720" y2="320" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<text x="150" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">8 days out — more than 7</text>`)
  parts.push(`<text x="150" y="364" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the full window</text>`)
  parts.push(`<text x="400" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">3 days out — a week or less</text>`)
  parts.push(`<text x="400" y="364" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the half window</text>`)
  parts.push(`<text x="650" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the van leaves · the seat released</text>`)
  parts.push(`<text x="650" y="364" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no rupees back — rebook instead</text>`)
  // the law strip
  parts.push(`<rect x="24" y="372" width="752" height="38" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="396" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">two windows from ch. 4’s Refundable default — plus the refusal floor at zero days</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks51b: Block[] = [
  {
    kind: 'heading',
    text: 'Checked, priced: the refund desk and catch-or-declare',
  },
  {
    kind: 'para',
    text: 'The committee meets the morning after Divya’s call. It writes the club’s first exception class. The declaration is one line of inheritance — and a whole design decision: class RefundDeniedException extends Exception. One short line of code, and a promise about every caller who will ever live. Choosing Exception, not RuntimeException, not Error, is choosing the checked branch. And the choice is a claim about the caller: a refused refund is a recoverable condition, because the member can rebook the next departure. The desk does not want callers forgetting that the possibility exists. It wants the compiler itself standing at every call site, refusing to look away. That is the entire trade of the checked half of the tree. The class author pays a small declaration tax. Every caller is forced to confront the failure in writing, at compile time, before a single rupee moves.',
  },
  {
    kind: 'algorithm',
    title: 'The club’s own checked class — the two-constructor craft',
    lines: [
      { code: 'public class RefundDeniedException extends Exception {', note: 'the branch choice IS the design decision' },
      { code: '  public RefundDeniedException() {', note: 'the default constructor — the bare refusal' },
      { code: '  }', note: '' },
      { code: '  public RefundDeniedException(String message) {', note: 'the detailed message — the failure story' },
      { code: '    super(message);', note: 'handed up to Throwable, which stores it' },
      { code: '  }', note: '' },
      { code: '}', note: 'two doors in, one checked class out' },
    ],
    note: 'The craft is the standing convention for exception classes: a default constructor and a constructor that carries a detailed message, handed to super. The message is not decoration — Effective Java’s item 75 prices it below: the detail message should capture the failure for later analysis, which means the values that caused it, not prose for the member to read.',
  },
  {
    kind: 'para',
    text: 'Now the desk rewrites the refund method, and the header itself changes shape. The declaration reads: public int refund(int daysBefore) throws RefundDeniedException. The **throws clause** — the failure list after the word throws in a method header — sits beside the return type. It is just as much a part of the method’s contract. The return type says what comes back when all goes well. The throws clause says what can fly out when it does not. Read this header as a caller. Before writing a single line of the call, you know the day of departure is a named possibility. The failure door is advertised in the method’s own signature. This is the honest repair of the return-code instinct from the opening section. Instead of smuggling the refusal through the return type, the method declares a second, unmistakable exit.',
  },
  {
    kind: 'algorithm',
    title: 'The refund walk — the ch. 4 default cashed, plus the refusal floor',
    lines: [
      { code: 'public int refund(int daysBefore) throws RefundDeniedException {', note: 'the header advertises the failure door' },
      { code: '  if (daysBefore <= 0) {', note: 'the day of departure, or later still' },
      { code: '    throw new RefundDeniedException(', note: 'the refusal is a throw, never a number' },
      { code: '        "Kalsubai seat 500 rupees, day of departure: the van leaves");', note: 'the detail message carries the values — EJ item 75' },
      { code: '  }', note: '' },
      { code: '  int percent = refundPercent(daysBefore);', note: 'ch. 4’s Refundable default: days greater than 7 gives 100, else 50' },
      { code: '  return 500 * percent / 100;', note: '500 × 100/100 = 500 · 500 × 50/100 = 250' },
      { code: '}', note: 'two windows return — one floor throws' },
    ],
    note: 'The ladder is exactly the ch. 4 contract cashed forward: the Refundable default already answered 100 for eight days out and 50 for three, and the 2026 rule adds only the refusal floor at zero. The multiplication is the honest arithmetic of the 500-rupee seat — no magic numbers, no conventions, a declared door.',
  },
  {
    kind: 'para',
    text: 'The moment the throws clause is written, the compiler gets a rule to enforce. This lesson pins it as **catch-or-declare**. Any method that calls refund, anywhere in the club’s code, must do one of exactly two things about the advertised RefundDeniedException. Catch it: wrap the call in a try block with a matching catch clause. Or declare it: add throws RefundDeniedException to your own header, and let the failure travel further up. And a caller that does neither? A caller that calls refund bare — no try, no throws? It simply does not compile. The unhandled checked exception is a compile error, reported at the call site, in writing, before the program ever runs. The rule has no exceptions of its own. The compiler checks every checked exception, everywhere, every time.',
  },
  {
    kind: 'figure',
    caption: 'The refund ladder, drawn on one 500-rupee Kalsubai seat. Eight days before departure lands on the full window — 100 percent, 500 rupees back, a plain return. Three days out lands on the half window — 50 percent, 250 rupees back, a plain return again. And the day of departure lands on the refusal floor. No bar at all there: a thrown RefundDeniedException, the van leaving, the seat released, no rupees back.',
    svg: jav51RefundSvg(),
  },
  {
    kind: 'equation',
    latex: '500 \\times 50/100 = 250',
    note: 'The half window, priced: the 500-rupee Kalsubai seat times the Refundable default’s 50 percent. The full window is the same arithmetic at 100 percent — $500 \\times 100/100 = 500$ — and the refusal floor is not arithmetic at all. It is a throw.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the refund ladder on all three windows and say which throws',
    steps: [
      'Take the ladder as the desk now prices it: two windows inherited from ch. 4’s Refundable default — more than 7 days out pays 100 percent, a week or less pays 50 — plus one refusal floor, added by the 2026 rule, at zero days.',
      'So, the first call, refund(8). Is 8 greater than 7? Yes. The percent is 100, and the rupees back are $500 \\times 100/100 = 500$ — the full window, an ordinary return value, and no exception anywhere in sight.',
      'Now, the second call, refund(3). Is 3 greater than 7? No. The percent is 50, and the rupees back are $500 \\times 50/100 = 250$ — the half window, a plain return again, and nothing thrown again.',
      'Check the third call, refund(0): the day of departure — the refusal floor. The method does not return at all. It constructs a RefundDeniedException carrying the detailed message, hands it to throw, and exits. The van leaves. The seat is released. And no rupees come back.',
      'Hence the census of the three windows: 500 back at eight days, 250 back at three days, refused at zero days. Only the refusal is an exception. That is exactly why every caller of refund meets the catch-or-declare rule.',
    ],
    answer: 'refund(8) returns 500 — the full window; refund(3) returns 250 — the half window; refund(0) throws the checked RefundDeniedException — the van leaves, the seat is released, no rupees back.',
  },
  {
    kind: 'table',
    caption: 'The refund walk on the 500-rupee Kalsubai seat — two windows that return, one floor that throws. This table is the ladder told in words.',
    head: ['The window', 'The percent', 'The rupees back', 'What the method does'],
    rows: [
      ['8 days before departure', '100', '500 back', 'a plain return — the full window from the Refundable default'],
      ['3 days before departure', '50', '250 back', 'a plain return — the half window from the Refundable default'],
      ['0 days — the day of departure', 'no percent at all', 'no rupees back', 'throws RefundDeniedException — the van leaves, the seat is released'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The predict-the-compile trap: the compiler reads the clause, not the argument',
    text: 'The OCA register loves this one. A method calls refund(8) bare — no try, no throws. The candidate reasons: eight days clears the window, nothing will be thrown, so it should compile. It does not. The compiler reads the throws clause as a statement of possibility. Refund declares that it can throw RefundDeniedException. So every call is treated as a possible throw, whatever the argument happens to be. Bare refund(8) fails the compile exactly as bare refund(0) does. The rule is about the door, not the weather through it. And the standing exam question is phrased precisely to tempt you into confusing the two.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Throws clause',
        def: 'The part of a method header that declares the checked exceptions the method can send out — public int refund(int daysBefore) throws RefundDeniedException. The failure door, advertised beside the return type. A sign on the door, saying what can fly out.',
      },
      {
        term: 'Catch-or-declare rule',
        def: 'The compiler’s law for checked exceptions: any method that might receive one must either catch it in a try block with a matching catch clause, or declare it in its own throws clause. An unhandled checked exception is a compile error. The compiler stands at every door and asks one question: where is your handler, or your declaration?',
      },
      {
        term: 'Recoverable condition',
        def: 'A failure the caller can reasonably be expected to ride out — the member can rebook the next departure. Effective Java’s item 70 verdict: signal these with checked exceptions, so the caller is forced to confront the recovery path. One test decides it: can the caller do something sensible when it happens? If yes, the condition is recoverable.',
      },
      {
        term: 'Detail message',
        def: 'The string an exception object carries for later analysis — the values that caused the failure, not prose for the end user. Read back through the exception’s getMessage accessor when the stack trace is printed. Numbers first, story second — the message is written for the detective, not for the reader.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'One honest caveat before the lesson turns to the other half of the tree. Checked exceptions are a burden. And the burden is the point. Every throws clause ripples upward. A caller that declares becomes a callee whose callers now face the same rule. The ground book itself notes the standing controversy: programmers are divided over whether the safety is worth the ceremony. This lesson’s verdict — and Effective Java’s — is that the burden is worth carrying exactly when recovery is genuinely possible. The refund desk wants the rebooking question asked at every call site, in compiler-enforced writing. When recovery is not possible — when the failure is a bug in the code itself — the ceremony buys nothing. The club’s second class prices that case on the RuntimeException branch.',
  },
  {
    kind: 'heading',
    text: 'Unchecked, priced: RatingBugException and the index-5 walk',
  },
  {
    kind: 'para',
    text: 'The second census lives on the ratings board. After every trek, the club asks each walker to score the guide. The 2026 board carries five guide ratings — the entries 4, 5, 4, 5 and 3 — held in a length-5 array, the way ch. 2 taught arrays to hold a column whole. The honest mean of that board is the ch. 2 mean craft riding again. Sum the entries. Divide by the count. Report the result without rounding to flatter anyone. The sum is $4 + 5 + 4 + 5 + 3 = 21$. The count is 5. The honest mean is 4.2. Nothing about that arithmetic is exceptional. It is the same census the club has run since ch. 2. But the code that computes it is about to meet the exception that names this half of the tree.',
  },
  {
    kind: 'derivation',
    title: 'The honest mean of the guide ratings',
    statement: 'The 2026 ratings board holds five guide ratings in a length-5 array: 4, 5, 4, 5, 3. The honest mean is the sum divided by the count — no rounding, no flattering.',
    steps: [
      {
        label: 'the census',
        formula: '4 + 5 + 4 + 5 + 3 = 21',
        explanation: 'Five entries on the board, summed in order — the same column arithmetic ch. 2 priced on every roster column.',
      },
      {
        label: 'the count',
        formula: '5',
        explanation: 'The board holds exactly five ratings, and the array that carries them has length 5 — a number this lesson is about to walk off the edge of.',
      },
      {
        label: 'the division',
        formula: '\\frac{21}{5} = 4.2',
        explanation: 'The honest mean: 21 divided by 5 is 4.2 exactly, one decimal, no rounding needed and none taken.',
      },
    ],
    result: 'The honest mean of the guide ratings is 4.2 — the ch. 2 mean craft, riding the length-5 board.',
  },
  {
    kind: 'para',
    text: 'The club’s second exception class prices the failure mode of that board. Again, the declaration is the design decision: class RatingBugException extends RuntimeException. Why is the unchecked branch the right home? Because a rating bug is a programming error, not a piece of bad luck. The fix is in the code, not in a handler. Picture it. The loop that walks the board asks for index 5 of a length-5 array. No handler can repair the asking. The honest response is to fail loudly, at the scene, with the failure story printed. Effective Java’s item 70 says it in one line: use runtime exceptions to indicate programming errors. And the compiler’s silence about RatingBugException is not neglect. It is the language trusting the author to fix the bug rather than ceremonially catch it.',
  },
  {
    kind: 'algorithm',
    title: 'The club’s own unchecked class — the same two-constructor craft',
    lines: [
      { code: 'public class RatingBugException extends RuntimeException {', note: 'the RuntimeException branch — unchecked' },
      { code: '  public RatingBugException() {', note: 'the bare bug' },
      { code: '  }', note: '' },
      { code: '  public RatingBugException(String message) {', note: 'the detailed message — the values that betrayed the bug' },
      { code: '    super(message);', note: 'handed up the same way — the craft does not change' },
      { code: '  }', note: '' },
      { code: '}', note: 'same shape as the checked class — only the branch differs' },
    ],
    note: 'The two classes are deliberately identical in craft and opposite in meaning: both carry a detailed message, both hand it to super, and the one word that differs — Exception versus RuntimeException — flips the compiler’s verdict from catch-or-declare to trusted-to-run. The branch, not the body, is the design.',
  },
  {
    kind: 'table',
    caption: 'The ratings census — five guide ratings on a length-5 board, summed and averaged honestly. Count the rows yourself: four, five, four, five, three.',
    head: ['Board entry', 'The rating'],
    rows: [
      ['entry 1', '4'],
      ['entry 2', '5'],
      ['entry 3', '4'],
      ['entry 4', '5'],
      ['entry 5', '3'],
      ['the census', 'sum 21 · count 5 · the honest mean 4.2'],
    ],
  },
  {
    kind: 'para',
    text: 'So the board is an honest length-5 array holding {4, 5, 4, 5, 3}, and its mean is an honest 4.2. But the loop that computes the mean is one character away from the lesson’s other pinned walk. Java checks every array access against the bounds. Ch. 2 said so, and the runtime meant it. The walk that asks one step too far is about to meet that check in its most famous costume. What exactly happens at index 5? What does the console print? And why did the compiler never say a word about it? That is the unchecked half of the census. It opens the final third of this lesson.',
  },
]

// ---------------------------------------------------------------------------
// seat 51 part part-jav51-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE CATCH-OR-DECLARE GATE: the compiler at the door.  */
/* The checked path must pass through one of two doors — catch or       */
/* declare — and the bare third option is a compile error; the          */
/* unchecked path passes the gate free, compiles, and dies at run time  */
/* when thrown.                                                         */
/* ------------------------------------------------------------------ */

function jav51GateSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 510" role="img" aria-label="The catch-or-declare gate. A method calls refund of 0 on the checked path: the compiler offers door 1, catch — wrap the call in try and catch RefundDeniedException, and it compiles with the handler ready; door 2, declare — add throws RefundDeniedException to your own header, and it compiles with the exception travelling upward; door 3, do nothing — call it bare, and the compile fails: unhandled checked exception. On the unchecked path, a loop asks for index 5 of the length-5 ratings board: no door is demanded, the compiler waves the call through, it compiles — and at run time, if thrown, the thread halts and the console prints ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5.">`)
  parts.push(`<defs><marker id="jav51cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the catch-or-declare gate — one compiler, two very different paths</text>`)
  // lane 1 — the checked path
  parts.push(`<text x="400" y="48" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">THE CHECKED PATH — RefundDeniedException, extends Exception</text>`)
  parts.push(`<rect x="24" y="62" width="160" height="64" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="104" y="86" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">a method calls</text>`)
  parts.push(`<text x="104" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">refund(0) — the day</text>`)
  parts.push(`<text x="104" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">of departure, bare</text>`)
  parts.push(`<line x1="184" y1="94" x2="236" y2="94" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  // the gate — the compiler
  parts.push(`<rect x="240" y="56" width="72" height="384" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2.0"/>`)
  parts.push(`<text x="276" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">the</text>`)
  parts.push(`<text x="276" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">compiler</text>`)
  // door 1 — catch
  parts.push(`<line x1="312" y1="92" x2="346" y2="92" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<rect x="350" y="62" width="230" height="60" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="465" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">door 1 — CATCH</text>`)
  parts.push(`<text x="465" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">try { desk.refund(0); }</text>`)
  parts.push(`<text x="465" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">catch (RefundDeniedException e)</text>`)
  parts.push(`<line x1="580" y1="92" x2="616" y2="92" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<rect x="620" y="62" width="156" height="60" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="698" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">COMPILES</text>`)
  parts.push(`<text x="698" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the handler runs</text>`)
  parts.push(`<text x="698" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">when the refusal flies</text>`)
  // door 2 — declare
  parts.push(`<line x1="312" y1="162" x2="346" y2="162" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<rect x="350" y="132" width="230" height="60" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="465" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">door 2 — DECLARE</text>`)
  parts.push(`<text x="465" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">add throws RefundDeniedException</text>`)
  parts.push(`<text x="465" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">to your own header</text>`)
  parts.push(`<line x1="580" y1="162" x2="616" y2="162" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<rect x="620" y="132" width="156" height="60" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="698" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">COMPILES</text>`)
  parts.push(`<text x="698" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the exception travels</text>`)
  parts.push(`<text x="698" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">upward to a caller</text>`)
  // door 3 — do nothing
  parts.push(`<line x1="312" y1="226" x2="346" y2="226" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<rect x="350" y="196" width="230" height="60" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="465" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">door 3 — DO NOTHING</text>`)
  parts.push(`<text x="465" y="234" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">call it bare — no try, no throws</text>`)
  parts.push(`<text x="465" y="250" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">hope the caller handles it</text>`)
  parts.push(`<line x1="580" y1="226" x2="616" y2="226" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<rect x="620" y="196" width="156" height="60" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="698" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">COMPILE ERROR</text>`)
  parts.push(`<text x="698" y="234" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the unhandled</text>`)
  parts.push(`<text x="698" y="250" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">checked exception</text>`)
  // lane 2 — the unchecked path
  parts.push(`<text x="400" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">THE UNCHECKED PATH — RatingBugException · the index-5 walk</text>`)
  parts.push(`<rect x="24" y="288" width="160" height="76" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="104" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">the loop asks for</text>`)
  parts.push(`<text x="104" y="328" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">index 5 of the</text>`)
  parts.push(`<text x="104" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">length-5 ratings</text>`)
  parts.push(`<text x="104" y="360" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">board</text>`)
  parts.push(`<line x1="184" y1="326" x2="236" y2="326" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<line x1="312" y1="326" x2="346" y2="326" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<rect x="350" y="296" width="230" height="60" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="465" y="316" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">no door demanded</text>`)
  parts.push(`<text x="465" y="334" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the compiler waves</text>`)
  parts.push(`<text x="465" y="350" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the call through</text>`)
  parts.push(`<line x1="465" y1="356" x2="465" y2="364" stroke="#dc2626" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<rect x="350" y="368" width="426" height="72" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="563" y="390" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">RUN TIME, if thrown — the thread halts; the console prints:</text>`)
  parts.push(`<text x="563" y="410" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">ArrayIndexOutOfBoundsException:</text>`)
  parts.push(`<text x="563" y="428" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">Index 5 out of bounds for length 5</text>`)
  // the law strip
  parts.push(`<rect x="24" y="452" width="752" height="48" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="472" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">checked: catch or declare — the compiler refuses the third option</text>`)
  parts.push(`<text x="400" y="492" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">unchecked: the compiler trusts you — the run time does not</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure A — THE MULTI-CATCH BENCH: two unrelated types      */
/* joining through the pipe into one handler.                          */
/* ------------------------------------------------------------------ */

function jav51BenchSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 320" role="img" aria-label="The multi-catch bench. Two type plates join through a pipe into one handler. RefundDeniedException extends Exception, checked, recoverable — the member can rebook. RatingBugException extends RuntimeException, unchecked, a programming error. The pipe joins them into one clause: catch (RefundDeniedException | RatingBugException e) — one handler, two types, one body, and the variable e is implicitly final. The pipe joins types that are not subclasses of one another; a parent and its child in one clause is refused as redundant.">`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the multi-catch bench — one handler, two unrelated types</text>`)
  parts.push(`<rect x="40" y="56" width="250" height="84" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="165" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">RefundDeniedException</text>`)
  parts.push(`<text x="165" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">extends Exception — CHECKED</text>`)
  parts.push(`<text x="165" y="120" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">recoverable — the member can rebook</text>`)
  parts.push(`<rect x="40" y="168" width="250" height="84" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="165" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">RatingBugException</text>`)
  parts.push(`<text x="165" y="212" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">extends RuntimeException — UNCHECKED</text>`)
  parts.push(`<text x="165" y="232" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a programming error — fix the code</text>`)
  parts.push(`<line x1="290" y1="98" x2="352" y2="138" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<line x1="290" y1="210" x2="352" y2="162" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<circle cx="370" cy="150" r="15" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="370" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#7c3aed">|</text>`)
  parts.push(`<line x1="385" y1="150" x2="406" y2="150" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jav51cArrow)"/>`)
  parts.push(`<rect x="410" y="108" width="360" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="590" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">catch (RefundDeniedException | RatingBugException e)</text>`)
  parts.push(`<text x="590" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">ONE handler — two types, one body</text>`)
  parts.push(`<text x="590" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the variable e is implicitly final</text>`)
  parts.push(`<rect x="40" y="260" width="720" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="278" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the pipe joins types that are not subclasses of one another — never a hierarchy line</text>`)
  parts.push(`<text x="400" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a parent and its child in one clause is refused — the subclass adds nothing</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure B — THE FIVE STANDARD DOORS: which EJ door for        */
/* which mistake.                                                      */
/* ------------------------------------------------------------------ */

function jav51DoorsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 400" role="img" aria-label="The five standard doors of Effective Java item 72. IllegalArgumentException — a non-null parameter value is inappropriate. IllegalStateException — the object’s state is wrong for this call. NullPointerException — null passed where null is prohibited. IndexOutOfBoundsException — an index parameter is out of range. UnsupportedOperationException — the object does not support the operation. All five hang on the RuntimeException branch, unchecked every one; reach for these before inventing your own, when the documented meaning fits.">`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the five standard doors — reach for these before inventing your own</text>`)
  const doors = [
    ['IllegalArgumentException', 'a non-null parameter value is inappropriate'],
    ['IllegalStateException', 'the object’s state is wrong for this call'],
    ['NullPointerException', 'null passed where null is prohibited'],
    ['IndexOutOfBoundsException', 'an index parameter is out of range'],
    ['UnsupportedOperationException', 'the object does not support the operation'],
  ]
  for (let i = 0; i < doors.length; i++) {
    const y = 50 + i * 58
    parts.push(`<rect x="40" y="${y}" width="280" height="50" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
    parts.push(`<text x="180" y="${y + 30}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${doors[i][0]}</text>`)
    parts.push(`<rect x="330" y="${y}" width="430" height="50" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.0"/>`)
    parts.push(`<text x="545" y="${y + 30}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${doors[i][1]}</text>`)
  }
  parts.push(`<rect x="40" y="348" width="720" height="40" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="364" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">all five hang on the RuntimeException branch — unchecked, every one</text>`)
  parts.push(`<text x="400" y="382" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">EJ item 72: favor the standard exceptions — when the documented meaning fits</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks51c: Block[] = [
  {
    kind: 'para',
    text: 'The index-5 walk is the shortest famous program in this book. The board holds five ratings in an array of length 5. Five boxes, so five legal places to stand: indexes 0, 1, 2, 3 and 4. The honest mean wants every entry visited. But the loop is drafted with the classic fencepost slip: it asks for one index too many. The moment the loop counter reaches 5, the runtime performs the bounds check ch. 2 promised on every array access. It finds that 5 is not a legal index into a length-5 array. And it throws **ArrayIndexOutOfBoundsException** — the runtime’s own refusal when an index steps outside the array — with the pinned message: Index 5 out of bounds for length 5. This is your fault, in the precise sense the tree assigns. A test could have prevented it. The test was yours to write. And no handler anywhere repairs a wrong question.',
  },
  {
    kind: 'algorithm',
    title: 'The index-5 walk — the bug, and the one-word fix',
    lines: [
      { code: 'int[] board = { 4, 5, 4, 5, 3 };', note: 'the ratings census — a length-5 array' },
      { code: 'int sum = 0;', note: 'the honest mean wants every entry' },
      { code: 'for (int i = 0; i <= 5; i++) {', note: 'the fencepost slip — one index too many' },
      { code: '  sum += board[i];', note: 'at i = 5 the bounds check refuses' },
      { code: '}', note: 'the loop never finishes; the mean never comes' },
      { code: 'for (int i = 0; i < 5; i++) {', note: 'the fix — one character: the test was yours to write' },
      { code: '  sum += board[i];', note: 'indexes 0 through 4 — the honest walk, sum 21' },
      { code: '}', note: 'now the mean exists: 21 divided by 5 is 4.2' },
    ],
    note: 'The pinned refusal at run time reads: ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5. Notice what the message carries — the failing index and the actual bound, exactly the failure-capture information Effective Java’s item 75 asks standard exceptions to include.',
  },
  {
    kind: 'para',
    text: 'Now the half of the rule that startles every newcomer: the compiler says nothing about any of this. ArrayIndexOutOfBoundsException descends from RuntimeException. So it is unchecked. The catch-or-declare rule does not apply, and the loop above compiles without a murmur. Is the compiler being careless? No. It is being consistent. Checked exceptions are the ones the language promises to police, because the caller might recover. Unchecked exceptions are the ones it deliberately leaves alone, because the failure is a bug in the code. The honest fix is a better test, not a handler. The pinned verdict says it flat: an unhandled unchecked exception compiles and dies at run time. The compiler trusts you. The run time does not.',
  },
  {
    kind: 'para',
    text: 'Now suppose the unchecked exception is thrown, and no handler waits anywhere down the stack. The thread halts. The console receives the stack trace. Learning to read that trace is a survival skill, not a formality. The top line names the exception class and its message. Here: ArrayIndexOutOfBoundsException, followed by Index 5 out of bounds for length 5. That line alone tells you the failing index and the true length. Below the top line, the frames name each method that was on the stack, innermost first, with file and line numbers — the failure’s travel diary, from the throw to the deepest caller. The trace is a friend wearing a frightening costume. It is not the program dying at random. It is the machine telling you exactly which question was wrong.',
  },
  {
    kind: 'table',
    caption: 'The index-5 refusal, read line by line — what the console actually prints when the walk goes one step too far. Three lines, and the reading starts at the top.',
    head: ['The line of the trace', 'What it says here', 'Why it matters'],
    rows: [
      ['the type line', 'ArrayIndexOutOfBoundsException', 'the runtime’s own class for the bounds refusal — under RuntimeException, unchecked'],
      ['the message', 'Index 5 out of bounds for length 5', 'the failing index and the real bound — failure capture, the item 75 standard'],
      ['the frames below', 'the method names and line numbers, innermost first', 'the path the failure travelled — start reading at the top frame'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The catch-or-declare gate: one compiler, two very different paths. On the checked path, a method calling refund(0) faces the compiler with exactly two legal doors. Catch the advertised RefundDeniedException in a try block. Or declare it on the caller’s own header. The bare third option is a compile error. On the unchecked path, the index-5 walk passes the same gate free, compiles, and dies at run time when thrown, printing the pinned refusal.',
    svg: jav51GateSvg(),
  },
  {
    kind: 'table',
    caption: 'The compile-verdict census — what happens to each unhandled situation when the compiler reads the file. Every row is a bet the compiler has already priced.',
    head: ['The situation', 'The kind', 'Left unhandled, the verdict'],
    rows: [
      ['a bare call to refund(0) — or refund(8)', 'checked — RefundDeniedException', 'compile error, at the call site, in writing'],
      ['the bare call wrapped in a catch of the right type', 'checked, handled', 'compiles — the handler runs if the refusal flies'],
      ['the caller adds throws RefundDeniedException instead', 'checked, declared', 'compiles — the failure travels upward to a higher caller'],
      ['the index-5 loop on the length-5 board', 'unchecked — ArrayIndexOutOfBoundsException', 'compiles — dies at run time if the walk reaches index 5'],
      ['the ratings helper that throws RatingBugException', 'unchecked — the club’s own class', 'compiles — a programming error; the fix is code, not a handler'],
    ],
  },
  {
    kind: 'para',
    text: 'Both halves of the census are now priced on the club’s ledger. The pattern worth carrying forward is the asymmetry itself. The checked half buys safety with ceremony. Every throws clause ripples upward. Every caller writes either a handler or a declaration. The compiler audits it all, forever after. The unchecked half buys brevity with trust. Nothing ripples. Nothing is audited. And the payment arrives at run time, in full, with a stack trace attached. Neither half is a mistake. They are two different bets about who will fix what. The club has now made both bets on purpose: the refund desk bets the caller can rebook; the ratings board bets the programmer can write the honest test.',
  },
  {
    kind: 'heading',
    text: 'The craft close: one handler, a chained cause, five standard doors',
  },
  {
    kind: 'para',
    text: 'The season report wants to print one honest sentence — whether the refund desk refused a seat or the ratings board betrayed a bug. One response, two unrelated failure types. Java 7’s **multi-catch** is drafted for exactly this: a single catch clause naming both types, joined by a pipe — catch (RefundDeniedException | RatingBugException e). The clause is one handler, not two. One body, one response, run when either type flies. The pipe has a law of its own. It joins types that are not subclasses of one another. A parent and its child in one clause would be redundant: the parent alone already matches both. And the multi-catch variable is implicitly final. e is handed to the body for reading, not for reassignment. The compiler enforces that too. Why? Because letting you swap the exception mid-handler would let you lie about what was caught.',
  },
  {
    kind: 'algorithm',
    title: 'The multi-catch at the season desk — one response, either door',
    lines: [
      { code: 'try {', note: 'two unrelated failures live in this one block' },
      { code: '  int back = desk.refund(0);', note: 'the refusal door — checked, declared on refund' },
      { code: '  Ratings.check(board);', note: 'the bug door — throws RatingBugException on a corrupt board' },
      { code: '  System.out.println(back);', note: 'reached only when neither door opens' },
      { code: '} catch (RefundDeniedException | RatingBugException e) {', note: 'ONE handler — two unrelated types, joined by the pipe' },
      { code: '  System.out.println("the season report: " + e.getMessage());', note: 'the one response, either way' },
      { code: '}', note: 'e is implicitly final — read it, do not reassign it' },
    ],
    note: 'The two named types are not in any subclass line with each other — RefundDeniedException hangs under Exception, RatingBugException under RuntimeException — which is precisely what the pipe demands. One clause, one body, one message printed for either failure: the desk’s single honest sentence.',
  },
  {
    kind: 'para',
    text: 'The second piece of craft answers a quieter question. What happens when a low-level failure must cross into a high-level class? The seat-release subsystem fails with its own exception — the van manifest says the van is full, a state failure. But the caller up at the booking desk should not have to know the manifest’s vocabulary. The caller speaks RefundDeniedException. **Exception chaining** — tucking one failure inside another as you rethrow — lets the desk catch the low-level failure, wrap it in its own high-level type, and rethrow: new RefundDeniedException("seat 500 lost: the van is full", cause), with the original exception attached as the **cause** — the inner, earlier failure that the outer one carries along. The high-level type is what the caller catches. The layered story stays one call away, through getCause(). Nothing is lost in the translation. Nothing low-level leaks into the caller’s vocabulary. The wrap is the honest translation, and the cause is the receipt.',
  },
  {
    kind: 'algorithm',
    title: 'The chained cause — wrap at the boundary, read through getCause',
    lines: [
      { code: 'try {', note: 'the subsystem boundary — the van manifest lives below' },
      { code: '  van.release(seat);', note: 'throws IllegalStateException: the van is full' },
      { code: '} catch (IllegalStateException cause) {', note: 'catch the low-level failure — and name it cause' },
      { code: '  throw new RefundDeniedException(', note: 'rethrow in the desk’s own vocabulary' },
      { code: '      "seat 500 lost: the van is full", cause);', note: 'the chained wrap — message plus cause' },
      { code: '}', note: 'the caller catches the high level; the cause rides along' },
      { code: '', note: '' },
      { code: '// up at the caller, the layered story:', note: 'the receipt, read on demand' },
      { code: '//   e.getMessage()      — seat 500 lost: the van is full', note: 'the high-level story' },
      { code: '//   e.getCause().getMessage() — the manifest’s own words', note: 'the low-level cause, one call away' },
    ],
    note: 'Chaining is the craft the ground book recommends over copying message text into a new exception: wrap the cause, and let getCause carry the layered story. The printed stack trace of a chained exception even names the cause in its own frame — the diagnosis keeps every layer.',
  },
  {
    kind: 'table',
    caption: 'The five Effective Java verdicts this lesson cashes — the craft close, in one census. Five rules, five club witnesses, one ledger.',
    head: ['The item', 'The verdict', 'The club’s witness'],
    rows: [
      ['item 69', 'exceptions only for exceptional conditions — never ordinary control flow', 'the refund at three days is an ordinary return; only the day of departure is exceptional'],
      ['item 70', 'checked exceptions for recoverable conditions, runtime exceptions for programming errors', 'RefundDeniedException — rebook; RatingBugException — fix the code'],
      ['item 72', 'favor the standard exceptions before inventing your own', 'the van-full state failure is an IllegalStateException, not a new class'],
      ['item 75', 'include failure-capture information in the detail message', 'Index 5 out of bounds for length 5 — the index and the bound, in the message'],
      ['item 77', 'never ignore exceptions — the empty catch block is priced', 'the silenced refusal below lets the member think the refund is coming'],
    ],
  },
  {
    kind: 'para',
    text: 'The five **standard exceptions** — the ready-made doors every Java programmer knows — deserve their own walk, because item 72’s census is a standing exam question wearing five familiar names. **IllegalArgumentException**, for a non-null parameter value that is inappropriate: the caller who passes a negative seat count into the DayTrip cost arithmetic the ch. 4 book priced. **IllegalStateException** is next: the receiving object’s state is wrong for the call — the ledger consulted before its season was opened. **NullPointerException**: null passed in a parameter where null is prohibited — the forgotten member reference. **IndexOutOfBoundsException**: an index parameter out of range — the index-5 walk’s standard face, which is why the runtime’s own message reads the way it does. **UnsupportedOperationException**: the object does not support the attempted operation — the append-only trip log asked to delete an entry. All five descend from RuntimeException. Unchecked, every one. And the verdict is to reach for them before inventing a sixth class, because familiar exceptions make APIs easier to learn and programs easier to read.',
  },
  {
    kind: 'para',
    text: 'One more verdict closes the census. It is the one the season actually paid for. A caller on deadline meets the compiler’s demand for a handler. He sighs, and writes the shortest legal catch clause in the language — an empty one. The compile passes. The exception is caught. Nothing happens. Effective Java’s item 77 prices this honestly: an empty catch block defeats the purpose of exceptions, which is to force you to handle exceptional conditions. Ignoring one is like ignoring a fire alarm — and switching it off, so no one else hears it either. The member is told nothing. The rebooking never happens. The program continues silently in the face of error, and fails later, at a point bearing no visible relation to the cause. If ignoring truly is correct — and it almost never is — the craft demands a comment saying why, and a variable named ignored to confess it in writing.',
  },
  {
    kind: 'algorithm',
    title: 'The empty catch, priced — and the honest repair',
    lines: [
      { code: 'try {', note: 'the deadline version — it compiles, and that is all it does' },
      { code: '  int back = desk.refund(0);', note: 'the day of departure — the refusal is coming' },
      { code: '  System.out.println(back);', note: 'never reached, but the compiler is satisfied elsewhere' },
      { code: '} catch (RefundDeniedException e) {', note: 'the door is taken — technically' },
      { code: '}', note: 'the empty catch — the fire alarm, silenced' },
      { code: '', note: '' },
      { code: '// the honest repair:', note: 'the recovery the checked door forced you to think about' },
      { code: '} catch (RefundDeniedException e) {', note: 'the same clause, doing its job' },
      { code: '  System.out.println("refund refused: " + e.getMessage());', note: 'say it — the member deserves the news' },
      { code: '  // offer the rebooking: the next departure has seats', note: 'and a comment is not optional if you truly must stay silent' },
      { code: '}', note: 'caught, answered, priced' },
    ],
    note: 'The empty catch is the one failure mode the checked system itself cannot prevent — the compiler can force the door open, but it cannot force anyone to walk through it. That is why item 77 exists, and why the review questions below keep asking what the handler should do, not merely whether one compiles.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Multi-catch clause',
        def: 'A single catch clause naming two or more unrelated exception types, joined by pipes: catch (RefundDeniedException | RatingBugException e). One handler, one body — and the variable is implicitly final. One net, two kinds of fish — but never a parent type together with its own child.',
      },
      {
        term: 'Exception chaining',
        def: 'Wrapping a low-level exception as the cause of a high-level one — new RefundDeniedException("seat 500 lost: the van is full", cause) — so the caller catches the vocabulary it knows and reads the layered story through getCause(). The receipt rides inside the envelope.',
      },
      {
        term: 'Cause',
        def: 'The original, lower-level exception carried inside the exception rethrown at a subsystem boundary. It rides along, appears in the stack trace, and answers to getCause() — never lost, never the primary. The story inside the story.',
      },
      {
        term: 'Standard exceptions',
        def: 'The five doors of Effective Java’s item 72 — IllegalArgumentException, IllegalStateException, NullPointerException, IndexOutOfBoundsException, UnsupportedOperationException — all unchecked, all to be favored before inventing a new class. Doors every Java house already has — use them before building a new one.',
      },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Predict the compile verdict on five unhandled calls',
    steps: [
      'Take the caller as drafted: one method, no try block anywhere inside it, no throws clause on its header. The compiler reads the file with one question for every checked door — where is your handler or your declaration? — and with no question at all for the unchecked ones.',
      'So, the first draft: desk.refund(8); written bare. The throws clause on refund advertises RefundDeniedException. The compiler treats every call as a possible throw, whatever the argument says — the clause is the contract, not the calendar. The verdict is a compile error, even though eight days would never actually refuse.',
      'Now, the second and third drafts. desk.refund(0); inside a try whose catch names RefundDeniedException compiles — the catch door — and at run time the refusal flies and the handler runs. The same call in a method that declares throws RefundDeniedException on its own header also compiles — the declare door — and the failure travels upward to that method’s callers instead.',
      'Check the fourth draft, the ratings loop for (int i = 0; i <= 5; i++) sum += board[i];. The walk can throw only ArrayIndexOutOfBoundsException, a RuntimeException — unchecked. So the compiler waves it through, and the verdict is: compiles. At run time the thread halts at i = 5, with the pinned refusal on the console.',
      'Hence the fifth draft is the trap that grades the whole lesson: desk.refund(0); wrapped in a try whose catch names only RatingBugException. The clause is legal. The try is legal. But the checked RefundDeniedException is still unhandled, so the verdict is a compile error. The catch door was open — but it was open to the wrong house.',
    ],
    answer: 'Draft 1: compile error — the clause, not the argument. Draft 2: compiles, handler runs. Draft 3: compiles, the failure travels upward. Draft 4: compiles — dies at run time at index 5. Draft 5: compile error — the catch names the wrong type.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA lens — three standing question shapes',
    text: 'Three standing question shapes. First, tree trivia: which class extends which? Error and Exception sit under Throwable; RuntimeException sits under Exception; everything else is checked. Second, the predict-the-compile: a bare call to a checked-throwing method fails the compile, whatever the argument says; an unchecked-throwing loop compiles, and dies at run time. Third, standard-exception recognition: given a mistake — a null parameter, an out-of-range index, a wrong-state call, an unsupported operation — name the door from the item 72 census. All three shapes are drilled in the quiz and exercises below. Why? Because all three are what the registers actually ask.',
  },
  {
    kind: 'para',
    text: 'One cross-reference before the quiz. The Operating Systems volume on this shelf owns the THEORY of abrupt control transfer — signals, interrupts, the hardware origins of the idea that a running computation can be diverted to a handler and told why. This chapter owns the Java of it: the throw, the catch, the gate the compiler keeps. And the next lesson owns the biggest checked family of all: the roster file. Lesson 5.2 reads roster.txt — the five member lines whose fees sum to 10,400, honest mean 2,080 — through the I/O doors. Every one of those doors declares the checked IOException. There, the old try/finally way, the try-with-resources way, the reverse close order and the suppressed exception are priced on the same ledger this lesson built. The ch. 2 Scanner and printf census rides forward into it. And the refund desk’s rule rides along: catch or declare, in writing, at compile time.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What the two club classes teach together',
    text: 'RefundDeniedException and RatingBugException are twins in craft and opposites in meaning. Both carry a detailed message. Both hand it to super. And the single word that differs — Exception versus RuntimeException — flips the compiler’s entire verdict. That is the lesson’s one-sentence summary: the branch you choose is the bet you make. Choose the checked branch when the caller can recover, and the compiler becomes your enforcer. Choose the unchecked branch when the failure is a bug, and the run time becomes your examiner. Everything else — the multi-catch, the chained cause, the five standard doors — is craft riding on that one decision.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The exception hierarchy census — can you pick the one true statement about the tree?',
        options: [
          'Throwable splits directly into Error and RuntimeException, and Exception hangs below RuntimeException',
          'Exception splits into Error and RuntimeException, so every Error is also an Exception',
          'Every class below Exception is checked — RuntimeException included — and the compiler demands a handler for all of them',
          'Throwable splits into Error and Exception; Exception splits into RuntimeException and the checked rest; Error and RuntimeException are the unchecked half',
          'Error descends from RuntimeException, which is why internal failures count as programming errors',
        ],
        answer: 3,
        explain: 'Right: the tree has Throwable at the root, Error and Exception directly below it, and Exception splitting again into RuntimeException and the checked rest. The JLS calls Error and RuntimeException unchecked, and everything else checked. The first option inverts the first split: Exception, not RuntimeException, is Throwable’s direct child. The second option makes Error a child of Exception — but Error and Exception are siblings. The third option misses the whole point of the RuntimeException branch. It is precisely the unchecked Exception, the one the compiler never polices. The fifth option invents a parent link that does not exist: Error hangs directly under Throwable, and its failures are the runtime’s own, not yours.',
      },
      {
        q: 'The club’s refund desk: public int refund(int daysBefore) throws RefundDeniedException, on a Kalsubai seat priced at 500 rupees. A member cancels 3 days before departure. What happens?',
        options: [
          'The method returns 500 — three days out still clears the full window',
          'The method throws RatingBugException — a programming error on the desk’s side',
          'The method returns 250 — the half window, 50 percent of the 500-rupee seat',
          'The method returns 0 quietly — no rupees back, and the caller is none the wiser',
          'The method does not compile — a throws clause may only name unchecked classes',
        ],
        answer: 2,
        explain: 'Right: the pinned refund walk prices three days out in the half window — 50 percent of 500 is 250 rupees back, a plain return with no exception anywhere. The full window needs more than 7 days, so the first option fails. The second option names the wrong class entirely. RatingBugException is the club’s unchecked programming-error class, and nothing about a three-day cancellation is a bug. The fourth option prices the wrong channel: a quiet zero is exactly the return-code ambiguity this chapter retired. And in any case, three days pays 250, not nothing. The fifth option inverts the rule — the throws clause exists precisely to name checked classes like RefundDeniedException, which extends Exception.',
      },
      {
        q: 'A method body calls refund(0) — whose header declares throws RefundDeniedException — with no try block around the call and no throws clause on the caller’s own header. The verdict?',
        options: [
          'A compile error — the unhandled checked exception fails the compile: catch it or declare it',
          'It compiles, and dies at run time when the refusal is thrown',
          'It compiles, and the call quietly returns -1 when the refusal happens',
          'It compiles, and the JVM converts the refusal into an Error at the boundary',
          'It compiles with a warning, exactly the way a raw type warned in ch. 4',
        ],
        answer: 0,
        explain: 'Right: the pinned compiler census is unambiguous. An unhandled checked exception is a compile error, reported at the call site, and the caller must take one of the two doors: catch or declare. The second option describes the unchecked fate — it does not apply to a class extending Exception. The third option is the return-code world the chapter priced and retired at dawn. The fourth option invents a conversion that does not exist: Error is the runtime’s own branch, never a destination for your exceptions. The fifth option confuses two different compiler behaviors. Ch. 4’s raw type drew a warning, but an unhandled checked exception is a hard error, not advice.',
      },
      {
        q: 'The multi-catch clause catch (RefundDeniedException | RatingBugException e) — which statement is true?',
        options: [
          'It declares two handlers, one per type, that merely share a spelling',
          'The pipe requires the two types to sit in one subclass line — a parent and its child',
          'The variable e may be freely reassigned inside the handler body',
          'It compiles only because RefundDeniedException is the superclass of RatingBugException',
          'It is ONE handler for TWO unrelated types — and each named type must not be a subclass of the other',
        ],
        answer: 4,
        explain: 'Right: the pinned verdict — one handler, two unrelated types, the pipe never a hierarchy. One clause, one body, one response when either type flies. The first option miscounts: it is a single catch clause with a single body, not two handlers. The second option inverts the pipe’s law. The feature exists precisely for types that are not subclasses of one another; a parent with its child in one clause is refused as redundant. The third option misses the implicit final: e is read-only in a multi-catch, precisely so the handler cannot lie about what it caught. The fourth option invents a hierarchy link. RefundDeniedException extends Exception, RatingBugException extends RuntimeException, and neither is the other’s ancestor.',
      },
      {
        q: 'Effective Java’s item 70 verdict on choosing the kind of throwable: a condition the caller can reasonably be expected to recover from — the member can rebook the next departure — should be signalled by —',
        options: [
          'an Error subclass — recovery is exactly what the Error branch is for',
          'a checked exception — it forces the caller to confront the recovery path: catch or declare',
          'a runtime exception — programming errors are the recoverable ones',
          'no throwable at all — a distinguished return value such as -1',
          'a runtime exception, because checked exceptions are never worth their burden',
        ],
        answer: 1,
        explain: 'Right: item 70’s cardinal rule — checked exceptions for conditions from which the caller can recover, runtime exceptions for programming errors. And a forced confrontation is the point: the throws clause makes the rebooking question un-skippable. The Error branch is the runtime’s own collapse, never a recovery door, so the first option fails. The third option swaps the two halves of the verdict: runtime exceptions signal bugs, and the fix for bugs is code. The fourth option re-opens the return-code world priced at dawn — the magic number is ambiguous and the check is forgettable. The fifth option states a real controversy, but not the verdict: the burden of a checked exception is the price of forced recovery, and item 70 keeps it exactly when recovery is real.',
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
            q: 'Walk the club’s 2026 refund rule on the 500-rupee Kalsubai seat, window by window. The desk’s method is declared public int refund(int daysBefore) throws RefundDeniedException. Its two percent windows come from ch. 4’s Refundable default — more than 7 days out pays 100 percent, a week or less pays 50 — and the 2026 rule adds a refusal floor: the day of departure itself. (a) What does refund(8) return? (b) What does refund(3) return? (c) What does refund(0) do, and what exactly does the caller face because of it?',
            solution: [
              'Take the ladder as the desk prices it: two percent windows inherited from the Refundable default, and one refusal floor the 2026 rule added at zero days — the day the van leaves.',
              'So, refund(8): the test is 8 greater than 7. The percent is 100, and the rupees back are $500 \\times 100/100 = 500$ — an ordinary return, nothing thrown.',
              'Now, refund(3): the test is 3 greater than 7 — false. The percent is 50, and the rupees back are $500 \\times 50/100 = 250$ — an ordinary return again, no exception in sight.',
              'Check, refund(0): the day of departure — the refusal floor. The method does not return. It throws the checked RefundDeniedException, the van leaves, the seat is released, and no rupees come back.',
              'Hence the caller faces the catch-or-declare rule on every call. The failure door is advertised in the header, so every caller must either catch the refusal or declare it upward — at compile time, in writing.',
            ],
            answer: 'refund(8) returns 500; refund(3) returns 250; refund(0) throws the checked RefundDeniedException — the van leaves, the seat released, no rupees back — and every caller must catch or declare it.',
          },
          {
            q: 'Classify the six names of the hierarchy census: Throwable, Error, Exception, RuntimeException, RefundDeniedException, RatingBugException. For each one, give its parent and the verdict — checked or unchecked — and one sentence on whose failure it represents.',
            solution: [
              'Take the tree from the root down. Throwable is the root itself, the ancestor of everything thrown — neither checked nor unchecked, but the whole family.',
              'So, Error and Exception are Throwable’s two direct children. Error is unchecked — the runtime’s internal failures and resource exhaustion, never a door your code opens. Exception is the branch your code lives in.',
              'Now, under Exception come the two halves. RuntimeException is unchecked — your fault, a programming error like a bad cast, an out-of-bounds index or a null dereference. The checked rest: a bad thing happened to an otherwise good program — the environment failed.',
              'Check the club’s classes against the branches. RefundDeniedException extends Exception, so it is checked — a recoverable refusal; the member can rebook. RatingBugException extends RuntimeException, so it is unchecked — a programming error whose fix is code, not a handler.',
              'Hence the one-line census: Throwable the root · Error unchecked, not yours · Exception the split · RuntimeException unchecked, yours · RefundDeniedException checked and recoverable · RatingBugException unchecked and a bug.',
            ],
            answer: 'Throwable — the root; Error — child of Throwable, unchecked, the runtime’s own; Exception — child of Throwable, the code’s branch; RuntimeException — child of Exception, unchecked, your fault; RefundDeniedException — checked, recoverable; RatingBugException — unchecked, a programming error.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Predict the compile verdict on four drafts of a caller, given refund’s header throws RefundDeniedException. (a) A method that calls desk.refund(3); bare — no try, no throws. (b) The same call wrapped in a try whose catch names RefundDeniedException. (c) A method whose own header declares throws RefundDeniedException, and which calls desk.refund(0); bare. (d) The draft from (b) with the catch clause left empty. For each: does it compile, and what happens?',
            solution: [
              'Take the gate as the rule: the compiler asks one question of every call to a checked-throwing method — where is your handler or your declaration? — and reads the clause, never the argument.',
              'So, draft (a) fails the compile. The bare call leaves the advertised RefundDeniedException unhandled, and the three-day argument changes nothing — the compiler enforces possibility, not prediction.',
              'Now, draft (b) compiles — the catch door is taken. At run time the three-day call simply returns 250, so the handler stands ready and never runs.',
              'Check draft (c): it compiles too — the declare door. The failure, if the day-of-departure call flies, travels upward out of this method to whatever called it, which must then face the same rule.',
              'Hence draft (d) also compiles — the door is technically taken. But Effective Java’s item 77 prices the empty body: the refusal is silenced, the member is told nothing, and the failure resurfaces later where nobody can trace it.',
            ],
            answer: '(a) Compile error — unhandled checked exception. (b) Compiles; the handler waits but refund(3) returns 250 without incident. (c) Compiles; any refusal travels upward to the caller. (d) Compiles — but the empty catch is the item 77 failure: caught, silenced, never answered.',
          },
          {
            q: 'The ratings census, and the walk off its edge. The 2026 board holds the five guide ratings {4, 5, 4, 5, 3} in a length-5 array. (a) Compute the sum and the honest mean. (b) A loop is drafted with the condition i <= 5 to total the board — what exactly happens when it runs? (c) Which kind of exception is this, what did the compiler say about it beforehand, and what is the one-character fix?',
            solution: [
              'Take the census first, the ch. 2 mean craft riding: the entries are 4, 5, 4, 5 and 3, and the sum is $4 + 5 + 4 + 5 + 3 = 21$.',
              'So, the honest mean is $\\frac{21}{5} = 4.2$ — five entries, no rounding, one decimal, the same arithmetic the club has trusted since ch. 2.',
              'Now, the walk. The condition i <= 5 asks the loop to visit indexes 0 through 5, but a length-5 array’s legal indexes stop at 4. The fifth visit asks for index 5, and the runtime’s bounds check refuses: ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5.',
              'Check the classification. ArrayIndexOutOfBoundsException descends from RuntimeException — unchecked — so the compiler said nothing beforehand. The loop compiled cleanly and died at run time the moment i reached 5, the thread halting with the stack trace printed.',
              'Hence the fix is one character, because the failure was yours to prevent. Change the condition to i < 5. The honest walk visits indexes 0 through 4, and the sum 21 and the mean 4.2 come out exactly as the census promised.',
            ],
            answer: 'Sum 21, honest mean 4.2; the index-5 walk throws ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5 — unchecked, so it compiled and died at run time; the fix is the condition i < 5.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The season desk wants one honest response whether the refund is refused or the ratings board is corrupt. It also wants the refusal wrapped with its cause preserved. (a) Write the catch clause that handles both RefundDeniedException and RatingBugException in one handler. (b) Explain the pipe’s law — what two kinds of type pair does it refuse, and why? (c) The van-release subsystem fails with IllegalStateException. Wrap it in the desk’s vocabulary as a chained RefundDeniedException carrying the message "seat 500 lost: the van is full", and show how the caller reads both layers.',
            solution: [
              'Take the requirement literally: one response for two unrelated failures — a single catch clause naming both types, joined by the pipe: catch (RefundDeniedException | RatingBugException e), with the one response printed inside.',
              'So, the pipe’s law: it joins types that are not subclasses of one another. RefundDeniedException hangs under Exception, RatingBugException under RuntimeException — no shared line below Throwable except the root itself. And it refuses a parent with its child in one clause, because the parent alone already matches both and the union is redundant.',
              'Now, the chaining. At the subsystem boundary, catch the low-level failure and rethrow it wrapped: catch (IllegalStateException cause) { throw new RefundDeniedException("seat 500 lost: the van is full", cause); } — the high-level type for the caller, the original as the attached cause.',
              'Check the caller’s read. e.getMessage() returns the high-level story — seat 500 lost: the van is full. e.getCause().getMessage() returns the manifest’s own words, the layered story one call away. The stack trace even prints the cause in its own frame, so no layer of the diagnosis is lost.',
              'Hence the bench is honest on both counts: one handler for the two front doors, and one wrapped cause for the depth of the failure. The desk speaks its own vocabulary and keeps the receipt.',
            ],
            answer: 'catch (RefundDeniedException | RatingBugException e) — one handler, the pipe joining types that are not subclasses of one another; the wrap is new RefundDeniedException("seat 500 lost: the van is full", cause), read up top through e.getMessage() and e.getCause().getMessage().',
            figures: [
              {
                caption: 'The multi-catch bench: RefundDeniedException and RatingBugException — unrelated by design — join through the pipe into one handler with one body, the variable e implicitly final. A parent and its child in one clause is refused as redundant.',
                svg: jav51BenchSvg(),
              },
            ],
          },
          {
            q: 'Effective Java’s item 72 census — match each club mistake to its standard door, and say why the standard door beats inventing a new class. (a) A caller passes a negative seat count into the DayTrip cost arithmetic. (b) The ledger is consulted before its season is opened. (c) null is passed where a Member is required. (d) The walk asks for index 5 of the length-5 ratings board. (e) The append-only trip log is asked to delete an entry. Then state which of the five doors are checked, if any.',
            solution: [
              'Take the census one door at a time. (a) A negative seat count is a non-null parameter value that is inappropriate — IllegalArgumentException, the most-reused door of the five.',
              'So, (b) the unopened season is not a bad argument — no argument would have worked while the state is wrong. It is IllegalStateException, the receiving object’s state failing the call.',
              'Now, (c) null where null is prohibited is its own door by convention — NullPointerException. And (d) the index-5 walk is IndexOutOfBoundsException, the standard face the runtime itself wears when the bounds check refuses.',
              'Check, (e) the append-only log asked to delete is UnsupportedOperationException — the object simply does not support the operation, the rarest door of the five.',
              'Hence the why and the census. The standard doors are familiar — programs reading them need no new vocabulary, and the API is easier to learn. And none of the five is checked: all hang on the RuntimeException branch, every one, so the compiler demands no handler for any of them.',
            ],
            answer: 'IllegalArgumentException for the negative seats; IllegalStateException for the unopened ledger; NullPointerException for the prohibited null; IndexOutOfBoundsException for index 5 on length 5; UnsupportedOperationException for the append-only delete; all five are unchecked — RuntimeException branch.',
            figures: [
              {
                caption: 'The five standard doors: each door with its occasion for use — a non-null parameter inappropriate, a state wrong for the call, a prohibited null, an index out of range, an unsupported operation — all five unchecked on the RuntimeException branch.',
                svg: jav51DoorsSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 52 part part-jav52-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE ROSTER FILE PLATE: roster.txt as it lies on the  */
/* disk, five lines and one member per line; the read walk opening the  */
/* character door beneath it; and the census strip landing on the      */
/* pinned pair — the fee sum 10,400 and the honest mean 2,080.          */
/* ------------------------------------------------------------------ */

function jav52FileSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 500" role="img" aria-label="The roster file plate. The file roster.txt carries five lines, one per member, five fields per line — name, age, home city, tier letter, annual fee. Line 1: Asha 34 Pune G 2400. Line 2: Bala 28 Nashik T 1800. Line 3: Chetan 41 Pune M 2000. Line 4: Divya 25 Delhi T 1800. Line 5: Esha 31 Delhi G 2400. The read walk opens the door with a Scanner over Path.of('roster.txt'), walking hasNext and nextInt, and the door stays open until someone closes it. The census strip totals the fees — 2,400 plus 1,800 plus 2,000 plus 1,800 plus 2,400 equals 10,400 — and the honest mean is 10,400 divided by 5, which is 2,080.">`)
  parts.push(`<defs><marker id="jav52aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the roster graduates to a file — roster.txt on the club’s disk</text>`)
  // the file plate
  parts.push(`<rect x="60" y="44" width="680" height="224" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">roster.txt — five lines, one per member</text>`)
  parts.push(`<text x="84" y="96" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">line</text>`)
  parts.push(`<text x="122" y="96" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">name · age · home city · tier · annual fee</text>`)
  const rows = [
    { n: '1', row: 'Asha · 34 · Pune · G · 2400' },
    { n: '2', row: 'Bala · 28 · Nashik · T · 1800' },
    { n: '3', row: 'Chetan · 41 · Pune · M · 2000' },
    { n: '4', row: 'Divya · 25 · Delhi · T · 1800' },
    { n: '5', row: 'Esha · 31 · Delhi · G · 2400' },
  ]
  for (let i = 0; i < rows.length; i++) {
    const y = 122 + i * 26
    parts.push(`<text x="84" y="${y}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">${rows[i].n}</text>`)
    parts.push(`<text x="122" y="${y}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${rows[i].row}</text>`)
  }
  // the read walk strip
  parts.push(`<line x1="400" y1="272" x2="400" y2="290" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav52aArrow)"/>`)
  parts.push(`<rect x="60" y="296" width="680" height="96" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the read walk — the door opens</text>`)
  parts.push(`<text x="400" y="342" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">var in = new Scanner(Path.of("roster.txt"));    while (in.hasNext()) { … in.nextInt(); }</text>`)
  parts.push(`<text x="400" y="366" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">the door is open — and it stays open until someone closes it</text>`)
  // the census strip
  parts.push(`<rect x="60" y="408" width="680" height="72" rx="10" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="436" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the read-back census — 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400</text>`)
  parts.push(`<text x="400" y="460" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the honest mean — 10,400 ÷ 5 = 2,080</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks52a: Block[] = [
  {
    kind: 'heading',
    text: 'The roster moves into a file',
  },
  {
    kind: 'para',
    text: 'For ten lessons the Sahyadri Trek Club kept its roster alive only inside a running program. Chapter 2 priced the roster’s columns with primitives. Chapter 3 bundled each row into a Member object. Lesson 5.1 walked the exception doors that swing open when a trip goes wrong. But a program’s memory is a campsite. The moment the program ends, the whole camp is struck and gone. So the 2026 committee did what real clubs do. It wrote the roster down into a **file** — a named box of bytes that stays on the disk after the program ends. A file named roster.txt now lies on the club’s disk. Every tool that needs the members reads them back from that one file — the fee collector, the trail assigner, the refund walker of lesson 5.1. This lesson owns the whole discipline of that read. How does Java open a file door? How does the compiler price the door’s failures? And — the heart of it — how does the door get closed no matter what goes wrong on the way out? Those are our three questions.',
  },
  {
    kind: 'para',
    text: 'Here is the grown-up definition, taken slowly. A file is a named sequence of bytes on a storage device that outlives the program that wrote it. In five-year-old words: a file is a lunchbox. You pack it, you close it, and tomorrow the food is still there. The club’s file is deliberately boring, and boring is good. roster.txt carries exactly five lines, one per member. Each line carries exactly five fields separated by single spaces — the name, the age, the home city, the tier letter, and the annual fee in rupees. There is no header row. No footer. No decoration of any kind. The first line is Asha 34 Pune G 2400. The fifth line is Esha 31 Delhi G 2400. Nothing in between is a surprise. The five members are the same five the whole book has walked — Asha, Bala, Chetan, Divya and Esha. So every number this lesson prints is a number the club already knows.',
  },
  {
    kind: 'table',
    caption: 'roster.txt as it lies on the club’s disk — five lines, one per member, five space-separated fields per line. Look closely: the file spells its fees plain (2400). Our prose adds the house comma (2,400) when it talks about them.',
    head: ['Line', 'name', 'age', 'home city', 'tier', 'annual fee'],
    rows: [
      ['1', 'Asha', '34', 'Pune', 'G', '2400'],
      ['2', 'Bala', '28', 'Nashik', 'T', '1800'],
      ['3', 'Chetan', '41', 'Pune', 'M', '2000'],
      ['4', 'Divya', '25', 'Delhi', 'T', '1800'],
      ['5', 'Esha', '31', 'Delhi', 'G', '2400'],
    ],
  },
  {
    kind: 'para',
    text: 'Reading a file back gives the club one honest test, and the lesson returns to it after every mechanism. Chapter 3 pinned the fee sum at 10,400 rupees — 2,400 for Asha, 1,800 for Bala, 2,000 for Chetan, 1,800 for Divya and 2,400 for Esha — and the honest mean at 2,080. A read that lands anywhere else is not a different opinion. It is a bug — a skipped line, a mis-parsed field, a door closed too early. So the read-back census is this lesson’s touchstone. The old try/finally walk must land on it. The try-with-resources walk must land on it. The modern Files short doors must land on it. Three very different programs, one pinned pair of numbers.',
  },
  {
    kind: 'derivation',
    title: 'The read-back census — the honest mean of the five fees',
    statement: 'Every mechanism in this lesson must land on the same two numbers when it reads the pinned file back: the fee sum and the honest mean.',
    steps: [
      {
        label: 'Sum the five fees',
        formula: '2400 + 1800 + 2000 + 1800 + 2400 = 10400',
        explanation: 'The fees as they lie in the file, one per line: Asha’s 2,400, Bala’s 1,800, Chetan’s 2,000, Divya’s 1,800 and Esha’s 2,400. Whatever walk is doing the reading, the five fees must land on this one total.',
      },
      {
        label: 'Count the lines',
        formula: '5',
        explanation: 'One member per line, and five members — Asha, Bala, Chetan, Divya and Esha. So the line count the walk lands on must be exactly five.',
      },
      {
        label: 'Divide for the mean',
        formula: '\\frac{10400}{5} = 2080',
        explanation: 'The honest mean — the fee sum spread evenly over the five members. It is the same 2,080 chapter 3 computed when the roster lived in an array of objects.',
      },
    ],
    result: 'The read-back census lands on the fee sum $10{,}400$ and the honest mean $2{,}080$ — the pair chapter 3 pinned, now riding a file.',
  },
  {
    kind: 'equation',
    latex: '2400 + 1800 + 2000 + 1800 + 2400 = 10400 = 5 \\times 2080',
    note: 'The census in one line: the five fees total 10,400. And that total is exactly five honest means — each member’s fee measured against the same 2,080 yardstick.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'File',
        def: 'A named sequence of bytes on a storage device that outlives the program that wrote it. In five-year-old words: the club’s lunchbox on the disk — packed one day, still good the next. roster.txt is the club’s file: five lines, one per member, lying on the disk between program runs.',
      },
      {
        term: 'Line',
        def: 'One row of a text file, ending at a line separator. roster.txt carries five lines — Asha 34 Pune G 2400 through Esha 31 Delhi G 2400 — one member per line.',
      },
      {
        term: 'Field',
        def: 'One value inside a line, separated from its neighbours by a **delimiter** — the little mark that says where one value ends and the next begins. In roster.txt the delimiter is a single space. Each line carries five fields: name, age, home city, tier letter and annual fee.',
      },
      {
        term: 'Resource',
        def: 'An object the program holds that the garbage collector cannot be trusted to tidy up promptly on its own — an open file door in this lesson. Releasing a resource means calling its close method, and the discipline of guaranteeing that call is the lesson’s center. In five-year-old words: a borrowed torch. The club expects it back, every single time.',
      },
      {
        term: 'Read-back census',
        def: 'The check that a file read lands on the numbers the club already knows: five lines, the fee sum 10,400, the honest mean 2,080. A walk that misses the census is a bug, not an interpretation.',
      },
    ],
  },
  {
    kind: 'figure',
    caption: 'The roster file plate. The file roster.txt lies on the club’s disk as five lines — one per member — each carrying the five fields name, age, home city, tier letter and annual fee. The read walk below opens the character door with a Scanner over Path.of("roster.txt") and walks it with hasNext and nextInt. The census strip lands on the pinned pair — the five fees total 10,400 and the honest mean is 2,080.',
    svg: jav52FileSvg(),
  },
  {
    kind: 'heading',
    text: 'The IO door census — two families, four roots',
  },
  {
    kind: 'para',
    text: 'Java never lets a program reach past itself and touch a disk directly. Every byte that moves, moves through a door. The census of those doors is small enough to memorise, and the whole book’s file work walks it. There are two families. The BYTE doors — **InputStream** for reading and **OutputStream** for writing — carry raw 8-bit chunks, the binary world. They are the right doors for photos, sounds and zip archives. The CHARACTER doors — **Reader** for reading and **Writer** for writing — carry characters, the text world. They are the doors for rosters, letters and logs. Two families, four abstract roots: every concrete file door in the JDK descends from one of the four. Name the root, and you know what the door carries.',
  },
  {
    kind: 'para',
    text: 'Why two families at all? Because a disk only holds numbers. Each **byte** is a value from 0 to 255. Text is an interpretation laid on top of those numbers. A **charset** is the agreed mapping that turns bytes into characters and back again — the club’s code book for turning numbers into letters. The character doors apply it on every pass. A club photo from the Kalsubai climb is not text under any charset. It is pixels, and it walks the byte doors unchanged. The five lines of roster.txt are text — the committee typed them as letters and digits. So they walk the character doors, where the charset is applied on the way in and the way out. Choosing the family is choosing the cargo: characters for text, bytes for everything else.',
  },
  {
    kind: 'table',
    caption: 'The IO door census — two families, four abstract roots. Name the root a door descends from, and you know what flows through it.',
    head: ['Family', 'Abstract roots', 'What flows through', 'Made for'],
    rows: [
      ['the BYTE doors', 'InputStream · OutputStream', 'raw 8-bit chunks — binary, no charset', 'photos, sounds, zip archives'],
      ['the CHARACTER doors', 'Reader · Writer', 'characters — the charset applied', 'rosters, letters, logs'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census law — name the root, know the cargo',
    text: 'Two families, four abstract roots: InputStream and OutputStream on the byte side, Reader and Writer on the character side. Every concrete file door in the JDK — the Scanner’s channel, BufferedReader, the Files short doors this lesson closes with — descends from one of the four. So the census never grows. The working rule is to choose by cargo: text is characters, and everything that is not text is bytes. When in doubt, ask what one read hands you. A byte is a number from 0 to 255. A character is a letter, a digit or a mark. The recognition question ("which family does this door walk?") is standing exam material, and it is really the cargo question in disguise. In five-year-old words: the club cupboard has two kinds of lunchboxes. The byte boxes carry marbles. The character boxes carry letters. Peek inside one box, and you know its family.',
  },
  {
    kind: 'para',
    text: 'Which family does the club’s roster read walk? The character family, without exception. The file is text. So the door is a Reader-side door with the charset applied, and the tool that carves it into fields is the **Scanner** — the reading tool chapter 2 cashed. That Scanner returns in the next section with its full ch. 2 equipment — hasNextLine, nextLine and nextInt — because the compiler has a verdict to deliver about every file door first. Why the detour? Because a file can fail before the first character is read. And the census pays forward: chapter 6’s collections will receive the roster through Files.lines, a character-side door that streams the file lazily — the doorstep this lesson’s last section opens.',
  },
  {
    kind: 'heading',
    text: 'The checked verdict — every file door declares IOException',
  },
  {
    kind: 'para',
    text: 'Lesson 5.1 established the verdict this lesson stands on: the compiler sorts every exception type into the checked and the unchecked. It demands catch-or-declare for the checked. It demands nothing for the unchecked. The club priced the divide on its own doors — RefundDeniedException checked, because the member can rebook; RatingBugException unchecked, because the fix is in the code. So where does a file failure sit? Squarely on the checked side. **IOException** — the file family’s failure name — is CHECKED, and every file door in the census declares it. The reasoning is the same as the refund’s. A missing file, a locked file, a full disk are conditions a program can sensibly plan around. So the compiler forces the planning. A method that opens a door either catches the failure or advertises it with a throws clause. There is no third option.',
  },
  {
    kind: 'para',
    text: 'The family has a face every trekker meets: **FileNotFoundException** — the failure for a file that is not on the disk — a subclass of IOException, thrown the day the club points a read at a file that is not there. Because it is a subclass, the arm order lesson 5.1 priced on the hierarchy applies exactly. Catch the FileNotFoundException arm first and the IOException arm after it. Reverse them, and the parent arm swallows every case — the subclass arm becomes unreachable, a compile error, not a warning. A missing roster.txt is caught by its own arm first. Every other file failure — the locked file, the cut stream, the unwritable disk — walks the parent arm. One family, one verdict, two honest arms.',
  },
  {
    kind: 'algorithm',
    title: 'The missing-file arms — the subclass caught first',
    lines: [
      { code: 'try (var in = new Scanner(Path.of("roster.txt"))) {', note: 'the open — a missing file fails HERE, in the header' },
      { code: '  while (in.hasNext()) {', note: 'the walk never starts if the open failed' },
      { code: '    // … the census walk, twenty-five tokens in five groups …', note: 'name, age, city, tier, fee — five tokens per member' },
      { code: '  }', note: 'the gate closes' },
      { code: '} catch (FileNotFoundException ex) {', note: 'the SUBCLASS arm — declared first, or it is unreachable' },
      { code: '  System.out.println("the roster file is missing: " + ex.getMessage());', note: 'the club’s honest message for the missing file' },
      { code: '} catch (IOException ex) {', note: 'the parent arm — every other failure in the family' },
      { code: '  System.out.println("the door failed: " + ex.getMessage());', note: 'locked, cut, full — the rest of the checked family' },
      { code: '}', note: 'the arm order is 5.1’s hierarchy law, cashed on the file doors' },
    ],
    note: 'The subclass arm must come first: reverse the two arms and the IOException arm catches everything, the FileNotFoundException arm catches nothing, and the compiler refuses the unreachable code. This snippet already shows the modern try-with-resources header — the form the middle of this lesson prices in full — carrying its own catch arms. What matters here is the verdict: the open declares a checked exception, and the program faces it or does not compile.',
  },
  {
    kind: 'para',
    text: 'Now the walk itself, with the chapter 2 equipment cashed and deepened. A Scanner over a **Path** — a disk location’s modern name — reads text. The constructor new Scanner(Path.of("roster.txt")) opens the character door, and it declares the checked IOException family we just priced. Two gates walk the file. The line gate — hasNextLine with nextLine — hands over whole members, one String per line, exactly as the plate shows them. The token gate — hasNext with next and nextInt — carves the file into fields. Why does the carving work? The Scanner’s default delimiter is whitespace, and the file’s single spaces already are whitespace: twenty-five tokens in five groups, the fee always the fifth token of its group. Chapter 2 used both gates on typed input. The only change on a file is where the characters come from.',
  },
  {
    kind: 'algorithm',
    title: 'The Scanner walk — the ch. 2 door, opened on a file',
    lines: [
      { code: 'var in = new Scanner(Path.of("roster.txt"));', note: 'the ch. 2 door, cashed — the open declares a checked exception' },
      { code: 'while (in.hasNextLine()) {', note: 'the line gate — five lines, one per member' },
      { code: '  var line = in.nextLine();', note: 'Asha 34 Pune G 2400 — a whole member in one String' },
      { code: '  System.out.println(line);', note: 'the plate prints, member by member' },
      { code: '}', note: 'the walk ends — but the tokens wait for the census' },
      { code: 'in.close();', note: 'the door closed — by hand, on nothing but discipline' },
    ],
    note: 'Two gates, two walks: the line gate hands over whole members, the token gate (hasNext with next and nextInt) carves each line into fields, and the default delimiter — whitespace — is exactly what the file’s single spaces already are. Either way, notice the last line: the close is written by hand, and it runs only because a disciplined programmer typed it. That fragility is the subject of the rest of the lesson.',
  },
  {
    kind: 'para',
    text: 'The walk works, and the census will land — but notice what the program never does: guarantee the close. The last line is in.close(), written by hand. In this straight-line shape it runs only if every line before it ran. If the read throws on the third line, the close is never reached at all. The door stays open while the exception flies past it. The garbage collector will eventually notice the abandoned object. But eventually is not a discipline; it is a hope. Java has given two real answers to exactly this problem. The old try/finally answer, with its three honest failures. And the modern **try-with-resources** answer — the form where the header itself writes the close. The next section prices them both, honestly, on this same roster read.',
  },
]

// ---------------------------------------------------------------------------
// seat 52 part part-jav52-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE CLOSE-ORDER STACK: one try-with-resources       */
/* header declaring three doors A, B, C — opened left to right in the  */
/* left panel, closed in the exact reverse C, B, A in the right panel  */
/* — with the law strip carrying the pinned close-order law.          */
/* ------------------------------------------------------------------ */

function jav52CloseSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 460" role="img" aria-label="The close-order stack. A try-with-resources header declares three resources. The open walk, left panel: A opened first, then B, then C — C is the innermost. The close walk, right panel, is automatic and runs in the exact reverse: C closed first, then B, then A last. The law strip: opened A then B then C, closed C then B then A — the reverse of creation, the innermost resource released first.">`)
  parts.push(`<defs><marker id="jav52bOpen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<defs><marker id="jav52bClose" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the close-order law — three resources, one header, two walks</text>`)
  // left panel — the open walk
  parts.push(`<rect x="40" y="56" width="340" height="310" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="210" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">the open walk — the try header</text>`)
  const openBoxes = [
    { y: 96, label: 'A — opened first' },
    { y: 180, label: 'B — opened second' },
    { y: 264, label: 'C — opened third · innermost' },
  ]
  for (let i = 0; i < openBoxes.length; i++) {
    parts.push(`<rect x="90" y="${openBoxes[i].y}" width="240" height="48" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
    parts.push(`<text x="210" y="${openBoxes[i].y + 29}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${openBoxes[i].label}</text>`)
  }
  parts.push(`<line x1="210" y1="146" x2="210" y2="176" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav52bOpen)"/>`)
  parts.push(`<line x1="210" y1="230" x2="210" y2="260" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav52bOpen)"/>`)
  parts.push(`<text x="210" y="348" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">winding — one door at a time, left to right</text>`)
  // right panel — the close walk
  parts.push(`<rect x="420" y="56" width="340" height="310" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="590" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">the close walk — automatic</text>`)
  const closeBoxes = [
    { y: 96, label: 'A — closed last' },
    { y: 180, label: 'B — closed second' },
    { y: 264, label: 'C — closed FIRST · innermost first' },
  ]
  for (let i = 0; i < closeBoxes.length; i++) {
    parts.push(`<rect x="470" y="${closeBoxes[i].y}" width="240" height="48" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
    parts.push(`<text x="590" y="${closeBoxes[i].y + 29}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">${closeBoxes[i].label}</text>`)
  }
  parts.push(`<line x1="590" y1="262" x2="590" y2="232" stroke="#059669" stroke-width="1.5" marker-end="url(#jav52bClose)"/>`)
  parts.push(`<line x1="590" y1="178" x2="590" y2="148" stroke="#059669" stroke-width="1.5" marker-end="url(#jav52bClose)"/>`)
  parts.push(`<text x="590" y="348" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">unwinding — the reverse, on every exit path</text>`)
  // the law strip
  parts.push(`<rect x="40" y="386" width="720" height="54" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="410" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">THE CLOSE-ORDER LAW — opened A → B → C · closed C → B → A</text>`)
  parts.push(`<text x="400" y="430" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the reverse of creation — the innermost resource is released first</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks52b: Block[] = [
  {
    kind: 'example',
    title: 'Illustration 1. Read the roster file back and check the fee census',
    steps: [
      'Take the pinned file as the ground truth: five lines, one per member — Asha 34 Pune G 2400, Bala 28 Nashik T 1800, Chetan 41 Pune M 2000, Divya 25 Delhi T 1800 and Esha 31 Delhi G 2400. Open the character door with the Scanner chapter 2 cashed: the constructor over Path.of("roster.txt"). One rule for the walk: the door stays open until a hand-written close shuts it at the end.',
      'So, predict the token walk before running anything. The default delimiter is whitespace, so the file reads as twenty-five tokens in five groups — name, age, city, tier, fee. Each group walks next, nextInt, next, next and then nextInt again for the fee, the fifth token of every group.',
      'Now, accumulate the fees as the groups pass. 2,400 for Asha alone. 2,400 + 1,800 = 4,200 once Bala’s group lands. 4,200 + 2,000 = 6,200 with Chetan’s. 6,200 + 1,800 = 8,000 with Divya’s. And 8,000 + 2,400 = 10,400 with Esha’s — five members counted.',
      'Check the census against the pin: the fee sum is 10,400 rupees — the chapter 3 number riding the file unchanged — and the honest mean is $10{,}400 \\div 5 = 2{,}080$, exactly the pair the derivation priced.',
      'Hence the printed census lands in two lines — the fee census 10,400 and the honest mean 2,080. The comma-grouping and platform-separator specifiers do their chapter 2 work inside the code lines. Any other output means the walk skipped a line or mis-parsed a field.',
    ],
    answer:
      'The read-back census lands on the pinned pair: five lines read as twenty-five tokens in five groups, the fees totalling 10,400 rupees and the honest mean 2,080 — and the door was closed by hand, on nothing but discipline.',
  },
  {
    kind: 'para',
    text: 'The illustration’s walk worked because nothing threw. Its last line, the hand-written close, worked because somebody typed it. Both of those are hopes, not guarantees — and files do not run on hopes. An open file door is a real **resource** — a thing the program borrows and must give back. The operating system counts handles. A database connection holds a slot. A socket holds a port. The program that forgets to release them leaks. The garbage collector will eventually reclaim the abandoned objects. But eventually is a schedule, not a discipline, and a busy tool cannot wait for it. The rest of this lesson is about turning the close from a hope into a guarantee. First we price the honest old answer. Then we walk the modern one that the exams assume.',
  },
  {
    kind: 'heading',
    text: 'The old way priced — try, finally, and three honest failures',
  },
  {
    kind: 'para',
    text: 'Before the modern header existed, Java’s discipline was the **finally** clause — the little cleanup block that runs no matter how the try ends. Open the door. Do the work inside a try. Close the door in a finally that runs on every exit path. The shape is honest — the finally really does run on normal completion, on a thrown exception, even on an early return. For a generation it was the only discipline there was, so the club’s older tools are full of it. It is worth walking once on the roster read, because the modern form is easiest to price against it. Here is the old shape, doing the census honestly.',
  },
  {
    kind: 'algorithm',
    title: 'The old way — the close written by hand in a finally',
    lines: [
      { code: 'var in = new Scanner(Path.of("roster.txt"));', note: 'the door opens BEFORE the try — if the open throws, nothing is protected yet' },
      { code: 'int total = 0;', note: 'the fee accumulator, starting at zero' },
      { code: 'try {', note: 'the body — the read walk' },
      { code: '  while (in.hasNext()) {', note: 'the honest gate — twenty-five tokens, five groups' },
      { code: '    in.next(); in.nextInt(); in.next(); in.next();', note: 'name, age, city, tier — walked past on purpose' },
      { code: '    total += in.nextInt();', note: 'the fee — the fifth token of every group' },
      { code: '  }', note: 'five groups: 2400 + 1800 + 2000 + 1800 + 2400' },
      { code: '} finally {', note: 'runs on EVERY exit path — normal, thrown, returned' },
      { code: '  in.close();', note: 'the close — written by hand, and only if someone remembered' },
      { code: '}', note: 'the old shape — honest, and priced below' },
    ],
    note: 'The open happens before the try because the resource must exist before any body can run; the finally carries the close so that a throw mid-walk still passes through it. This is the exact pattern the try-with-resources statement was built to replace — the compiler generates the same guarantee and adds one the hand-written shape cannot match.',
  },
  {
    kind: 'para',
    text: 'Failure one: the close forgotten. Nothing in the language forces a finally to exist. The compiler is entirely happy with an open, a read and a return — and the door simply stays open. An open door holds an operating-system handle, and handles are counted. A tool that leaks a door per report will eventually be refused new ones. And the refusal arrives far from the code that caused it. The leak never announces itself in a message. It just quietly spends the program’s allowance. This is the **leak** — the club’s borrowed torch, never given back. Every programmer who has written this shape has forgotten a finally at least once. That is precisely why the language grew a form where forgetting is impossible.',
  },
  {
    kind: 'para',
    text: 'Failure two: the close itself throws. Suppose the read fails mid-walk — the body throws an IOException on the third group. Then the finally runs in.close(), and the close throws its own exception too. Java must hand the caller one exception. In the hand-written shape it hands over the second. The close’s throw replaces the body’s, and the real failure — the read — vanishes from the story entirely. This is the **masked exception** — the second story covering the first. And it is not a rare corner. The Effective Java verdict on the whole pattern is blunt, priced on the confession that even the standard libraries got the manual close wrong most of the time before the modern form existed. When both throws happen, you want to see the first one — the one that started the trouble. The old shape destroys exactly that one.',
  },
  {
    kind: 'para',
    text: 'Failure three: the pyramid. The moment a task needs two doors — read one file, write another — the old shape needs two nested try blocks. The outer resource opens first. The inner try opens the second. Each resource gets its own finally. And the closes only come out in the right order if the nesting is right. Every additional resource adds another layer of braces. Each layer is another place to forget a close or to mask a throw. The discipline was learnable — generations learned it. But it was discipline the compiler could not check, and code the compiler cannot check is code that will eventually be written wrong. The census of the three failures is worth a ledger.',
  },
  {
    kind: 'table',
    caption: 'The old way’s three honest failures — each one a way the hand-written close goes wrong, each verified on the roster read.',
    head: ['The failure', 'What happens', 'The price'],
    rows: [
      ['the close forgotten', 'no finally is written; the door stays open', 'the LEAK — an operating-system handle spent and never returned'],
      ['the close itself throws', 'the body throws, then the close throws too', 'the MASKED exception — the close’s story replaces the read’s'],
      ['two resources needed', 'try nested inside try, two finally blocks', 'the PYRAMID — one more layer per resource, nothing checked'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The ledger — never hand-write the close',
    text: 'The three failures priced. A forgotten close is the **leak** — a handle per abandoned door. A throwing close is the **masked exception** — the second story replaces the first, and the first was the diagnosis. A second resource is the pyramid — a nested try per door, closing correctly only if the nesting is right. The modern header answers all three at once: the close is generated rather than typed, guaranteed on every exit path, and suppression-safe when both throws fire. The standing rule follows: if a class owns a resource that must be released, give the class **AutoCloseable** — the one-promise interface that lets the header own its close — and let the header do the closing. Hand-write a finally only for cleanup that is not a resource close. In five-year-old words: do not ask the tired hiker to remember the torch. Tape the torch to the tent door, so leaving the tent always returns it.',
  },
  {
    kind: 'heading',
    text: 'try-with-resources — the close moves into the header',
  },
  {
    kind: 'para',
    text: 'The modern answer moves the close into the statement itself. A try-with-resources statement declares the resource in the try’s own parentheses — try (var in = new Scanner(Path.of("roster.txt"))) — and the block that follows is just the body. When the block exits, however it exits, the close is called automatically: on normal completion, on a thrown exception, on an early return. The resource’s class must implement AutoCloseable — the one-method interface whose single close() the header now owns. Scanner implements it. So does every serious door in the JDK. Nobody in your club writes the close. The compiler writes it once, correctly, on every exit path. Forgetting it becomes impossible, because there is nothing to forget. In five-year-old words: you still pack the lunchbox. But the lunchbox now closes itself — every time, all by itself.',
  },
  {
    kind: 'algorithm',
    title: 'The modern way — the same census walk, the close generated',
    lines: [
      { code: 'int total = 0;', note: 'the accumulator, as before' },
      { code: 'try (var in = new Scanner(Path.of("roster.txt"))) {', note: 'the resource declared IN the header — the whole move' },
      { code: '  while (in.hasNext()) {', note: 'the same honest gate' },
      { code: '    in.next(); in.nextInt(); in.next(); in.next();', note: 'name, age, city, tier — the same walk' },
      { code: '    total += in.nextInt();', note: 'the fee — the census accumulates to 10,400' },
      { code: '  }', note: 'five groups — five members' },
      { code: '}', note: 'the close is called HERE — automatically, on every exit path' },
    ],
    note: 'No close() appears anywhere in the source — that absence is the entire point. The header’s resource must belong to a class implementing AutoCloseable, and the compiler writes the close walk for you: generated, guaranteed, and — as the next paragraphs price — correct even when both the body and the close throw. The census lands on the same 10,400 and 2,080 as the old way’s walk; only the discipline changed.',
  },
  {
    kind: 'list',
    items: [
      'Normal completion — the body runs to its last line: the close runs.',
      'A throw — the body throws mid-walk: the close runs, then the exception continues on its way out.',
      'An early return — the body leaves ahead of schedule: the close runs before the method actually leaves.',
      'A throw AND a throwing close — the body’s exception is the primary, the close’s rides alongside as suppressed; nothing masks anything.',
    ],
  },
  {
    kind: 'para',
    text: 'One header can declare more than one door, and that is where the law everyone quotes lives. The census tool wants a reader and a writer, so the header lists both — the read door first, the write door second, separated by a semicolon. The doors open left to right, in the order written: A, then B, then C if there is a third. On exit the closes run in the exact reverse order — C, then B, then A. And the reversal is not a quirk. It is an unwinding. C was opened last, knowing A and B were already open, so C is released first. A was opened first and is the foundation, so A is released last. The header winds the stack. The exit unwinds it, innermost first.',
  },
  {
    kind: 'figure',
    caption: 'The close-order stack. One try-with-resources header declares three doors A, B and C, opened left to right — A first, B second, C third and innermost. On exit the automatic close walk runs in the exact reverse: C first, B second, A last. That is the reverse of creation — the innermost resource released first.',
    svg: jav52CloseSvg(),
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE CLOSE-ORDER LAW',
    text: 'Resources opened A then B then C are closed C then B then A. The closes run in the exact reverse of the header’s left-to-right order: the last door opened is the first door closed, and the first door opened is the last door closed — the innermost resource is released first, the outermost last. Read the header left to right for the open order and right to left for the close order. And remember that the letters are positions, not names — a header declaring in, out and log closes log, then out, then in, whatever the doors are called. In five-year-old words: stack three plates — A at the bottom, C on top. Washing up always starts from the top. The last plate on is the first plate off.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'try-with-resources statement',
        def: 'A try that declares one or more resources in its header parentheses — try (var in = new Scanner(Path.of("roster.txt"))) — and calls close automatically on every exit path: normal completion, a throw, an early return.',
      },
      {
        term: 'AutoCloseable',
        def: 'The one-method interface a resource class must implement for the header to own its close. The close is declared to throw Exception; the JDK’s file doors narrow that to IOException, which is why every file door declares it.',
      },
      {
        term: 'Close-order law',
        def: 'Resources opened A then B then C are closed C then B then A — the reverse of creation. The innermost resource, opened last, is released first; the outermost, opened first, is released last.',
      },
      {
        term: 'Leak',
        def: 'A resource left open because the close was never called — the old way’s first failure. An open file holds an operating-system handle, and a program that leaks handles is eventually refused new ones.',
      },
      {
        term: 'Masked exception',
        def: 'The old way’s second failure: the body throws, then the hand-written close in the finally throws too, and the second exception replaces the first — the real diagnosis vanishes from the story.',
      },
      {
        term: 'Suppressed exception',
        def: 'The header’s answer to the same situation: the body’s throw is the primary and propagates, while the close’s throw is caught by the exit machinery and attached alongside — not lost, not the primary — carried by getSuppressed()[0].',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Now the failure the old way could not survive: the body throws, and the close throws too. The header’s rule is already fixed — the body’s exception happened first, so it is the primary, and it is the one that propagates to the caller. The close still runs, because the guarantee does not pause for exceptions. And when the close throws, its exception is caught by the exit machinery and attached to the primary as a **suppressed exception** — a rider that travels beside the main story: not lost, not the primary, riding alongside. The caller catches one exception and can ask it for its riders with getSuppressed() — an array, with the first rider at index 0. Compare the two exits honestly. The old way’s masked exception had the second throw replace the first. The header’s suppressed rider has the first throw carry the second. That difference is the entire reason the form exists. In five-year-old words: the main story rides the bus. The close’s story rides in the seat behind it, on the same bus. getSuppressed()[0] is the ticket that finds it.',
  },
  {
    kind: 'algorithm',
    title: 'The suppressed walk — both throws survive the exit',
    lines: [
      { code: 'class RosterDoor implements AutoCloseable {', note: 'OUR prop door — built to price the double throw honestly' },
      { code: '  RosterDoor(String file) throws IOException {', note: 'the open — succeeds here' },
      { code: '  }', note: 'a real door would hold a handle from the open' },
      { code: '  public void close() throws IOException {', note: 'the one method of AutoCloseable' },
      { code: '    throw new IOException("close failed");', note: 'the close priced to fail — on purpose' },
      { code: '  }', note: 'this door closes badly, by construction' },
      { code: '}', note: 'the prop built' },
      { code: 'try (var door = new RosterDoor("roster.txt")) {', note: 'the header — the close now guaranteed' },
      { code: '  throw new IOException("read failed");', note: 'the body throws FIRST — this is the primary' },
      { code: '} catch (IOException ex) {', note: 'one arm, one primary — and the closes ran before it' },
      { code: '  System.out.println(ex.getMessage());', note: 'read failed — the primary, the diagnosis' },
      { code: '  System.out.println(ex.getSuppressed()[0].getMessage());', note: 'close failed — the rider at index 0' },
      { code: '}', note: 'both stories survive the exit' },
    ],
    note: 'The catch arm runs after the closes, not before — the header finishes the exit walk first, so by the time the arm sees the exception, the suppressed rider is already attached. The primary is read failed and the rider is close failed; the caller prints both and loses neither. An exception with no riders gives back an empty array, so asking is always safe.',
  },
  {
    kind: 'para',
    text: 'A try-with-resources statement may still carry its own catch arms — the missing-file walk earlier in this lesson already showed a header with two — and even a finally clause. All of them run after the closes, never before. That ordering is the last piece of the machinery: the exit walk owns the block’s border. The arms come after the border is crossed. The resources are never open while an arm is running. With the whole mechanism now on the table — the generated close, the reverse order, the suppressed rider — the second illustration walks a two-door census tool end to end.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk a two-resource close order and name the suppressed exception',
    steps: [
      'Take the census tool’s shape: one header, two doors. The read door in — a Scanner over Path.of("roster.txt") — opens first. Then the write door out — a FileWriter for the report — opens second. So in is the A of the law, and out is the B, opened left to right as written.',
      'So, predict the close order by the law alone: opened A then B, closed B then A. The FileWriter releases first. The Scanner releases last. The innermost is released first and the outermost last — the exact reverse of the header’s order.',
      'Now, make the exit honest: the body throws an IOException on the read — say the third group fails. So the primary exception is the body’s. And the close of B, the FileWriter, throws its own IOException on the way out.',
      'Check what survives the exit: the primary propagates to the caller. The FileWriter’s close does not mask it — its exception rides alongside as suppressed, sitting at getSuppressed()[0]. And the read door A still closes afterwards, in its guaranteed last position.',
      'Hence the caller’s log carries both stories — read failed as the primary, close failed as the suppressed rider at index 0. And the close order was B then A all along, unchanged by the exception: the law holds on every exit path.',
    ],
    answer:
      'Closed B (the writer) then A (the reader) — the reverse of the header order; the body’s IOException is the primary and the writer’s close exception rides alongside as suppressed, carried by getSuppressed()[0] — nothing masked, nothing lost.',
  },
  {
    kind: 'para',
    text: 'The discipline is now complete on the mechanism side. The resource is declared in the header. The close is generated and guaranteed. The order is the reverse of creation. The double throw loses nothing. Priced against the ledger, all three old failures are answered — nothing to forget, nothing to mask, no pyramid to nest. What remains is ceremony, and Java has been quietly removing the ceremony too. The last section prices the modern short doors, where even the walk shrinks to a line and the roster file hands chapter 6 its doorstep.',
  },
]

// ---------------------------------------------------------------------------
// seat 52 part part-jav52-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE DOOR CENSUS: the two IO door families as four   */
/* door-shaped roots — the byte doors InputStream and OutputStream on   */
/* the left, the character doors Reader and Writer on the right — with  */
/* the text-vs-binary choice strip beneath.                            */
/* ------------------------------------------------------------------ */

function jav52DoorsSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 440" role="img" aria-label="The IO door census. Two families, four abstract roots. Left panel, the byte doors: InputStream, in, read raw 8-bit chunks; OutputStream, out, write raw 8-bit chunks — made for photos, sounds, zip archives; no charset, the bytes are just bytes. Right panel, the character doors: Reader, in, read characters; Writer, out, write characters — made for rosters, letters, logs; roster.txt reads walk this family. The law strip: two families, four abstract roots — choose by cargo, bytes for binary, characters for text.">`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the IO door census — two families, four abstract roots</text>`)
  // left panel — the byte doors
  parts.push(`<rect x="40" y="52" width="350" height="290" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="215" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">THE BYTE DOORS</text>`)
  parts.push(`<text x="215" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">raw 8-bit chunks — binary cargo</text>`)
  parts.push(`<rect x="100" y="118" width="230" height="56" rx="6" fill="#2563eb" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="215" y="142" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">InputStream</text>`)
  parts.push(`<text x="215" y="162" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">in · read raw 8-bit chunks</text>`)
  parts.push(`<circle cx="318" cy="146" r="3.5" fill="#d97706"/>`)
  parts.push(`<rect x="100" y="200" width="230" height="56" rx="6" fill="#2563eb" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="215" y="224" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">OutputStream</text>`)
  parts.push(`<text x="215" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">out · write raw 8-bit chunks</text>`)
  parts.push(`<circle cx="318" cy="228" r="3.5" fill="#d97706"/>`)
  parts.push(`<text x="215" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">made for — photos, sounds, zip archives</text>`)
  parts.push(`<text x="215" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no charset — the bytes are just bytes</text>`)
  // the divider
  parts.push(`<text x="400" y="204" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">vs</text>`)
  // right panel — the character doors
  parts.push(`<rect x="410" y="52" width="350" height="290" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="585" y="78" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">THE CHARACTER DOORS</text>`)
  parts.push(`<text x="585" y="98" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">text — the charset applied</text>`)
  parts.push(`<rect x="470" y="118" width="230" height="56" rx="6" fill="#059669" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="585" y="142" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">Reader</text>`)
  parts.push(`<text x="585" y="162" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">in · read characters</text>`)
  parts.push(`<circle cx="688" cy="146" r="3.5" fill="#d97706"/>`)
  parts.push(`<rect x="470" y="200" width="230" height="56" rx="6" fill="#059669" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="585" y="224" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">Writer</text>`)
  parts.push(`<text x="585" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">out · write characters</text>`)
  parts.push(`<circle cx="688" cy="228" r="3.5" fill="#d97706"/>`)
  parts.push(`<text x="585" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">made for — rosters, letters, logs</text>`)
  parts.push(`<text x="585" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">roster.txt reads walk this family</text>`)
  // the census strip
  parts.push(`<rect x="40" y="366" width="720" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="390" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">two families · four abstract roots — every file door descends from one of the four</text>`)
  parts.push(`<text x="400" y="410" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">choose by cargo — bytes for binary, characters for text</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE SUPPRESSED-EXCEPTION TIMELINE: the body throws */
/* the primary, the automatic close runs anyway and throws too, and the */
/* close’s exception rides alongside as suppressed, carried out by     */
/* getSuppressed()[0]. Used inside an exercise solution.                */
/* ------------------------------------------------------------------ */

function jav52SuppressedSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 312" role="img" aria-label="The suppressed-exception timeline. Station 1: the body throws — IOException, read failed — the primary. Station 2: the automatic close runs anyway — guaranteed even on the exception path. Station 3: the close throws too — its exception rides alongside as suppressed. Station 4: getSuppressed()[0] carries it — not lost, not the primary. The strip: the primary is the body’s, the suppressed is the close’s — both stories reach the log.">`)
  parts.push(`<defs><marker id="jav52sArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="380" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the suppressed exception — one body, two throws, both survive</text>`)
  parts.push(`<line x1="50" y1="170" x2="706" y2="170" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav52sArrow)"/>`)
  const stations = [
    { x: 110, above: true, title: '1 · the body throws', detail: 'IOException — read failed', color: '#dc2626' },
    { x: 280, above: false, title: '2 · the close runs anyway', detail: 'automatic — even on exception', color: '#059669' },
    { x: 450, above: true, title: '3 · the close throws too', detail: 'rides ALONGSIDE — suppressed', color: '#d97706' },
    { x: 620, above: false, title: '4 · getSuppressed()[0]', detail: 'carries it — not the primary', color: '#7c3aed' },
  ]
  for (let i = 0; i < stations.length; i++) {
    const s = stations[i]
    const boxY = s.above ? 96 : 196
    parts.push(`<rect x="${s.x - 75}" y="${boxY}" width="150" height="56" rx="8" fill="#e2e8f0" stroke="${s.color}" stroke-width="1.5"/>`)
    parts.push(`<text x="${s.x}" y="${boxY + 23}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="${s.color}">${s.title}</text>`)
    parts.push(`<text x="${s.x}" y="${boxY + 43}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${s.detail}</text>`)
    if (s.above) {
      parts.push(`<line x1="${s.x}" y1="152" x2="${s.x}" y2="163" stroke="${s.color}" stroke-width="1.5"/>`)
    } else {
      parts.push(`<line x1="${s.x}" y1="177" x2="${s.x}" y2="196" stroke="${s.color}" stroke-width="1.5"/>`)
    }
    parts.push(`<circle cx="${s.x}" cy="170" r="6" fill="${s.color}"/>`)
  }
  parts.push(`<rect x="40" y="268" width="680" height="32" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="380" y="289" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the PRIMARY is the body’s · the SUPPRESSED is the close’s — both stories reach the log</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE OLD-WAY LEAK LEDGER: the three honest         */
/* failures of the hand-written close, as a three-row ledger. Used      */
/* inside an exercise solution.                                        */
/* ------------------------------------------------------------------ */

function jav52LeakSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 336" role="img" aria-label="The old way’s leak ledger — three honest failures. Failure 1, the close forgotten: the door stays open and every open door holds an operating-system handle — the leak. Failure 2, the close itself throws: the finally’s throw replaces the body’s and the first story is lost — the masked exception. Failure 3, two resources: two nested try blocks — the try inside try finally pyramid. The strip: the modern header removes all three.">`)
  parts.push(`<text x="380" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the old way — three honest failures, priced</text>`)
  const failures = [
    {
      y: 48, color: '#dc2626', title: 'failure 1 — the close forgotten · THE LEAK',
      detail: 'the door stays open; every open door holds an operating-system handle',
    },
    {
      y: 136, color: '#d97706', title: 'failure 2 — the close itself throws · THE MASKED EXCEPTION',
      detail: 'the finally’s throw replaces the body’s — the first story is lost',
    },
    {
      y: 224, color: '#7c3aed', title: 'failure 3 — two resources · TWO NESTED TRY BLOCKS',
      detail: 'the copy shape needs try inside try — the finally pyramid',
    },
  ]
  for (let i = 0; i < failures.length; i++) {
    const f = failures[i]
    parts.push(`<rect x="40" y="${f.y}" width="8" height="76" rx="2" fill="${f.color}"/>`)
    parts.push(`<rect x="48" y="${f.y}" width="672" height="76" rx="8" fill="#e2e8f0" stroke="${f.color}" stroke-width="1.5"/>`)
    parts.push(`<text x="72" y="${f.y + 32}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${f.color}">${f.title}</text>`)
    parts.push(`<text x="72" y="${f.y + 58}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${f.detail}</text>`)
  }
  parts.push(`<text x="380" y="324" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the modern header — the close generated, guaranteed, suppression-safe — removes all three</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks52c: Block[] = [
  {
    kind: 'heading',
    text: 'The modern short doors — Path and Files',
  },
  {
    kind: 'para',
    text: 'With the discipline guaranteed, the remaining cost of a file read is ceremony — and the modern API removes most of it. The modern name for a location is a **Path**: Path.of("data/roster.txt") names the roster inside the club’s data folder. The operations on that name live in the **Files** class. Together the two carry the NIO package that this whole generation of file code walks. The **File** class is the legacy door, the 1996 generation, and old club tools still hold it — nothing stops it opening. But new code names its files with Path and lets Files do the walking. The pair also splits the labor honestly. A Path is only a name, a handle on a location. Files is where the reading, the writing, the checking and the streaming live. In five-year-old words: Path is the label on the drawer. Files is the hand that opens it.',
  },
  {
    kind: 'para',
    text: 'The short doors are four, and each answers one standing question. Files.exists(path) answers "is the roster there?" without throwing at all — a question, priced as a question. Files.readString(path) returns the WHOLE file as one String — all five roster lines together, from Asha’s 34 to Esha’s 2400. That is the right door when the file is small and you want all of it. Files.writeString(path, text) writes a whole String back in one call — the backup door. Files.lines(path) streams the file lazily, handing over one line at a time and never holding the whole file in memory. That is the doorstep chapter 6 receives, and the right door when the file is large or the walk is one pass. The choice is honest housekeeping: read it whole when it is small, stream it when it is not.',
  },
  {
    kind: 'algorithm',
    title: 'The short doors — the roster census in the modern walk',
    lines: [
      { code: 'var rosterPath = Path.of("data/roster.txt");', note: 'the modern NAME — a Path, not the legacy 1996 File door' },
      { code: 'if (Files.exists(rosterPath)) {', note: 'the honest check — asking costs nothing and throws nothing' },
      { code: '  var roster = Files.readString(rosterPath);', note: 'the WHOLE file as ONE String — the five lines together' },
      { code: '  try (var lines = Files.lines(rosterPath)) {', note: 'the LAZY door — the ch. 6 doorstep, closed by the header' },
      { code: '    System.out.println("lines: " + lines.count());', note: 'prints lines: 5 — one line per member' },
      { code: '  }', note: 'the stream closed — the same discipline, a new door' },
      { code: '  Files.writeString(Path.of("backup.txt"), roster);', note: 'writes it back — the whole String in one call' },
      { code: '}', note: 'the short-door census: exists · readString · lines · writeString' },
    ],
    note: 'The lazy stream is itself AutoCloseable, so the header discipline rides along on the newest door too — Files.lines should sit in try-with-resources, exactly like the Scanner did. Notice also what the walk no longer contains: no Scanner, no loop, no token carving. When the census needs the fields rather than the lines, the token walk of this lesson’s first section still applies — but for whole-file reads and line counts, the short doors carry the whole load.',
  },
  {
    kind: 'para',
    text: 'The printf census chapter 2 cashed rides the IO close unchanged, because a read that lands on numbers still has to report them. The comma-grouping specifier turns 10400 into 10,400 for the reader. The platform-separator specifier ends the line the way the host system expects. Both live inside code lines only, exactly as chapter 2 wrote them. The census tool therefore closes with the two pinned prints, one for the sum and one for the mean.',
  },
  {
    kind: 'algorithm',
    title: 'The printed census — the ch. 2 specifiers on the pinned pair',
    lines: [
      { code: 'System.out.printf("the fee census %,d%n", 10400);', note: 'the fee census 10,400 — the grouping specifier at work' },
      { code: 'System.out.printf("the honest mean %,d%n", 2080);', note: 'the honest mean 2,080 — the same grouping ride' },
    ],
    note: 'Two lines, two pinned numbers, and both format specifiers staying inside the code lines where the Java-source law keeps them. The grouping separator is the locale’s own — the club’s rupee reports read 10,400 — and the line separator is the platform’s own, not a hard-coded one.',
  },
  {
    kind: 'table',
    caption: 'The printed census of the run — the grouping specifier and the platform separator at work on the two pinned numbers, plus the lazy door’s count.',
    head: ['The walk', 'The printed line'],
    rows: [
      ['the fee print — the thousands grouped', 'the fee census 10,400'],
      ['the mean print — the same grouping ride', 'the honest mean 2,080'],
      ['the count print — the lazy door walked', 'lines: 5'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The IO door census. Two families, four abstract roots. The byte doors InputStream and OutputStream carry raw 8-bit chunks — binary cargo, no charset. The character doors Reader and Writer carry characters with the charset applied — text cargo. roster.txt reads walk the character family; a club photo walks the byte family.',
    svg: jav52DoorsSvg(),
  },
  {
    kind: 'para',
    text: 'Where do the short doors sit in the census? On the character side, every one of them. readString, writeString and lines are text doors — the charset applied, the Reader and Writer families underneath — because their whole job is reading the club’s text. The byte doors are not retired. They are simply waiting for the cargo they were built for. When the club archives its Kalsubai photographs, no readString will do. That walk belongs to the InputStream family — raw 8-bit chunks, charset unapplied. So the census closes the way it opened: two families, four roots, and the choice is the cargo. A lesson that opened with a file of five lines ends with the whole map of Java’s doors in one figure.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The 1996 door and the modern name',
    text: 'The File class arrived with Java’s first generation in 1996 — a file was a path-shaped object, and the IO walks lived in java.io. The modern generation names a location with a Path, built by Path.of, and moved the operations to the Files class — the NIO package that carries this lesson’s short doors. The legacy door still opens everywhere — the club’s oldest tools hold it. But new code names its files with Path and lets Files do the walking. Two generations, one lesson: the discipline changed hands from the programmer to the compiler, and the ceremony from the loop to the one-line call. In five-year-old words: Grandpa’s filing cabinet still works. But the new cabinet finds the folder for you, in one move.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The standing exams — close order, the suppressed rider, door recognition',
    text: 'The OCA/OCP registers return to this lesson’s material in three standing shapes. The close-order question hands you a header with two or three resources and asks for the closing order — read the header right to left. The suppressed-exception trivia asks which exception propagates when the body and the close both throw — the body’s, always, with the close’s riding alongside at getSuppressed()[0]. The door-recognition item names a class and asks byte or character, read or write — two families, four roots; name the root and the cargo follows. And predict-the-compile rides the whole chapter: an unhandled IOException is a compile error — catch or declare — while the arm order must run subclass first.',
  },
  {
    kind: 'para',
    text: 'The chapter’s arc runs from failure doors to resource discipline to wiring, and this lesson was the discipline leg. The roster moved from memory to file. The file walked through its doors. The close became a guarantee. The next lesson prices the wiring layer — the annotations that mark classes for tools to read. And chapter 6 receives what this lesson opened: Files.lines hands the collections chapter a lazily streamed roster, and the pipelines begin. Everything the club now owns is pinned and honest: five lines on disk, a fee sum of 10,400, an honest mean of 2,080, and a door that closes itself on every exit path there is.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'One try-with-resources header declares three doors in left-to-right order — A, then B, then C. The block exits normally. In which order does Java close the three doors?',
        options: [
          'A, then B, then C — the same order in which they were created',
          'A, then C, then B — the outermost first, the newest last',
          'B, then A, then C — the middle door released first',
          'The order is undefined — the JVM chooses at run time',
          'C, then B, then A — the reverse of creation, the innermost released first',
        ],
        answer: 4,
        explain:
          'The close-order law is pinned: doors opened A then B then C are closed C then B then A. The closes run in the exact reverse of the header’s left-to-right order — so the last-opened door, the innermost C, is released first, and the first-opened A last. Option 0 reverses the law; same-order closing is precisely what Java does not do. Option 1 prices an outermost-first schedule — the exact opposite of the real one. Option 2 invents a middle-first rule that exists nowhere in the language. Option 4 is the law itself, stated in the two forms the exam uses. Option 3 is the standing trap: the order is not left to the JVM — the language fixes it, which is exactly why the question can be asked at all.',
      },
      {
        q: 'In a try-with-resources read of roster.txt, the body throws an IOException on the read, and the automatic close then throws an IOException of its own. What reaches the caller, and where is the other exception?',
        options: [
          'The close’s exception propagates and the body’s is discarded',
          'Neither propagates — the header swallows both on the way out',
          'Both propagate at once — the catch arm receives two exception objects in one go',
          'The body’s IOException propagates as the primary; the close’s rides alongside as suppressed, carried by getSuppressed()[0]',
          'The program halts at the first throw — the close never runs after a body throw',
        ],
        answer: 3,
        explain:
          'The body’s throw happened first, so it is the primary — the exception that propagates to the caller. The header still runs the close; that is its whole guarantee. And when the close throws too, the exit machinery catches that second exception and attaches it to the primary as a SUPPRESSED exception — not lost, not the primary — reachable through ex.getSuppressed()[0]. Option 0 describes the old way’s masking, the exact failure the header form was built to remove. Option 1 is wrong twice over — nothing is swallowed, and a swallowed exception would be a bug rather than a feature. Option 2 invents a two-exception catch that the language does not have: one arm receives one primary. Option 4 contradicts the guarantee — the close runs on every exit path, the exception path included.',
      },
      {
        q: 'The club reads roster.txt with new Scanner(Path.of("roster.txt")). Which family — and which root — does the text read walk?',
        options: [
          'The character family — the Reader side, the charset applied',
          'The byte family — the InputStream side, raw 8-bit chunks',
          'The byte family — the OutputStream side',
          'The character family — the Writer side',
          'Neither family — the Scanner is a fifth root of its own',
        ],
        answer: 0,
        explain:
          'The roster is text, and the text census walks the character family — the Reader side, where the charset is applied to turn raw bytes into characters. The Scanner is a client of that family: it reads characters and carves them into tokens with its whitespace delimiter, exactly as the ch. 2 census cashed. Option 1 prices the walk as binary — InputStream is the byte family’s read root, right for a photo from the Kalsubai climb, wrong for a roster. Option 2 is doubly wrong — OutputStream is the byte family’s WRITE root, and no read walks it. Option 3 picks the right family but the wrong root — Writer writes text, and nothing about reading roster.txt touches it. Option 4 breaks the census law — two families, four abstract roots; the Scanner descends from the character side rather than forming a fifth root.',
      },
      {
        q: 'The old way: the door is opened before the try, the read walk sits in the try, and in.close() sits in the finally. The read throws an IOException; the close in the finally then throws its own. What does the caller see?',
        options: [
          'The read’s IOException — the finally’s throw is queued behind it',
          'The close’s exception — the finally’s throw replaces the body’s, and the read’s story is lost',
          'Both — the read’s exception wrapped around the close’s, retrievable with getSuppressed()',
          'Neither — the finally swallows both throws',
          'A compile error — two throws from one try statement are illegal',
        ],
        answer: 1,
        explain:
          'In the hand-written finally, the second throw wins. The close’s exception replaces the body’s on the way out, the read’s story is masked away, and the caller diagnoses the close when the real failure was the read. This is the masked exception, the second of the old way’s three honest failures, and the reason the header form exists. Option 0 prices a queuing that does not exist — the old shape never lines exceptions up. Option 2 describes the try-with-resources machinery, the suppressed rider, that the hand-written finally precisely lacks. Option 3 — a finally swallows nothing unless it catches, and here it only throws. Option 4 is a compile-time fantasy — the shape compiles; it is the run time that loses the story.',
      },
      {
        q: 'What does Files.readString(Path.of("roster.txt")) return?',
        options: [
          'A lazily streamed sequence of the file’s lines, produced one at a time',
          'An array of bytes, one entry per character',
          'The whole file as one String — all five lines together',
          'A Scanner positioned at the file’s first line',
          'A List of String with one entry per line',
        ],
        answer: 2,
        explain:
          'The short door reads the whole file into a single String in one call — all five roster lines, from Asha’s to Esha’s, in one object. That is the pinned behavior of Files.readString, and it is the right door when the file is small and the program wants all of it. Option 0 is the LAZY door — Files.lines, the ch. 6 doorstep, which streams one line at a time and never holds the whole file. Option 1 is the byte family’s cargo — an array of raw 8-bit chunks with no charset applied, right for a photo, wrong for text. Option 3 is the ch. 2 walk — the Scanner is the token-carving reader, and readString does not position anything. Option 4 invents a List — readString returns one String, not a collection; a line-per-entry walk is what Files.lines is for.',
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
            q: 'Read roster.txt back and verify the fee census: write the walk with a try-with-resources header, then predict the printed lines before running anything.',
            solution: [
              'Take the pinned file as the ground: five lines, one per member — Asha 34 Pune G 2400, Bala 28 Nashik T 1800, Chetan 41 Pune M 2000, Divya 25 Delhi T 1800 and Esha 31 Delhi G 2400 — with the door declared in the header over Path.of("roster.txt").',
              'So, the default whitespace delimiter turns the file into twenty-five tokens in five groups; each group walks the name, the age, the city and the tier, and then the fee — the fifth token of every group — lands in the accumulator.',
              'Now, watch the sum build: 2,400 after Asha, 4,200 after Bala, 6,200 after Chetan, 8,000 after Divya and 10,400 after Esha, with the member count landing on five.',
              'Check the printed census against the pins: the fee line prints the fee census 10,400 — the comma-grouping specifier doing the thousands — and the mean line prints the honest mean 2,080, which is 10,400 over the five members.',
              'Hence any correct read lands on the same pair — fee sum 10,400, honest mean 2,080 — and a program printing anything else has skipped a line or mis-parsed a field, so the bug hunt starts at the walk.',
            ],
            answer:
              'The read-back census prints the fee census 10,400 and the honest mean 2,080 — five members, five fees, and the door closed by the header without a single hand-written close.',
          },
          {
            q: 'The door census: name the two families and the four abstract roots, then classify each cargo — roster.txt, a club photo from the Kalsubai climb, the club’s letterhead, and a zip of the trail maps.',
            solution: [
              'Take the census as the ground: two families, four abstract roots — the BYTE doors, InputStream and OutputStream, carrying raw 8-bit chunks with no charset; and the CHARACTER doors, Reader and Writer, carrying characters with the charset applied.',
              'So, classify by cargo rather than by name: text is characters, and everything that is not text is bytes.',
              'Now, walk the four cargos. roster.txt is text — the character family, the Reader side for the read. The Kalsubai photo is pixels — binary, the byte family, the InputStream side to read it and the OutputStream side to write it.',
              'Check the other two. The club’s letterhead is text again — Reader and Writer. The zip of trail maps is compressed binary — the byte family on whichever side it flows.',
              'Hence the census closes on its law: two families, four roots, choose by cargo — the roster’s five lines are characters, and nothing in the club’s data is binary except the photo and the zip.',
            ],
            answer:
              'Byte family — InputStream and OutputStream, raw 8-bit: the photo and the zip. Character family — Reader and Writer, the charset applied: roster.txt and the letterhead.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A census tool’s header declares two doors in order — the read door in, a Scanner over roster.txt, opened first; then the write door out, a FileWriter for the report. The body finishes normally. Name the close order, then predict what changes if the header is rewritten to list out before in.',
            solution: [
              'Take the pinned law as the ground: resources opened A then B then C are closed C then B then A — the reverse of creation, the innermost resource released first.',
              'So, with in opened first and out opened second, the close walk is out first and then in — the FileWriter releases before the Scanner, the reverse of the header’s order.',
              'Now, rewrite the header with out before in: the open order becomes out then in, and the close order reverses with it — in closes first and out last.',
              'Check the mechanism behind both answers: the closes are generated in the exact reverse of the header’s left-to-right order, whatever the doors are named — the A, B, C of the law are positions, not identifiers.',
              'Hence the exam rule: read the header left to right for the open order and right to left for the close order, and the letters never lie.',
            ],
            answer:
              'out closes first, then in; after the swap, in closes first, then out — the close order is always the exact reverse of the header order.',
          },
          {
            q: 'Price the old way on its three failures: the club’s legacy tool opened roster.txt with a Scanner before a try, read the walk inside the try, and closed the door in a finally. Name the three honest failures of that shape, and for each say what the try-with-resources header does instead.',
            solution: [
              'Take the old shape as it stood: the door opened before the try, the read walk inside, and the close written by hand in a finally that runs on every exit path — the discipline of a whole generation.',
              'So, failure one — the close forgotten: nothing in the language forces the finally to exist. A hasty edit removes it, and the door stays open with an operating-system handle spent on it — the leak.',
              'Now, failure two — the close itself throws: the body throws an IOException on the read, the finally runs, the close throws its own. The second exception replaces the first — the masked exception, the read’s diagnosis lost.',
              'Check failure three — the pyramid: a second resource means a second, nested try block, and every further door adds another layer of braces the compiler cannot check.',
              'Hence the header’s answer to all three: the close is generated instead of typed, guaranteed on every exit path. And the close’s throw rides alongside as suppressed rather than masking the body’s. One header holds any number of doors without a single extra nesting.',
            ],
            answer:
              'The leak (the forgotten close), the masked exception (the close’s throw replaces the body’s) and the nested-try pyramid (one more block per resource) — all three removed by declaring the resource in the try-with-resources header.',
            figures: [
              {
                caption:
                  'The old way’s leak ledger — the three honest failures of the hand-written close: the forgotten close leaks the door and its handle; the throwing close masks the body’s exception; every extra resource demands another nested try block. The modern header removes all three at once.',
                svg: jav52LeakSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'A custom door RosterDoor implements AutoCloseable, and its close is priced to throw an IOException of its own. The body reads three lines fine and then throws an IOException on the read. Walk the exit: which exception is the primary, where does the other live, and what do the two printed lines of the catch arm say?',
            solution: [
              'Take the walk in order: the door opens in the header, the body reads three lines and then throws. Because the body’s throw happened first, it is the PRIMARY — the one that will propagate.',
              'So, the exit machinery runs anyway: the block is leaving with an exception in hand, and the header still closes the door — the close is guaranteed even on the exception path.',
              'Now, the close throws its own exception. The old way would let it mask the primary, but the header catches it and attaches it alongside — SUPPRESSED, not discarded and not primary.',
              'Check the catch arm’s two prints: the primary’s message prints first — read failed, the diagnosis — and the rider at getSuppressed()[0] prints second — close failed, the story that would have been lost.',
              'Hence both throws survive one exit: the primary diagnoses the read, the suppressed carries the close, and the caller loses neither — the exact opposite of the masked old way.',
            ],
            answer:
              'The body’s exception is the primary and propagates; the close’s rides alongside as suppressed — the arm prints read failed, then close failed via getSuppressed()[0].',
            figures: [
              {
                caption:
                  'The suppressed-exception timeline — the body throws the primary, the automatic close runs anyway and throws too, and the close’s exception rides alongside as suppressed, carried out to the caller by getSuppressed()[0]: not lost, not the primary.',
                svg: jav52SuppressedSvg(),
              },
            ],
          },
          {
            q: 'The short doors on the roster: a program checks Files.exists on Path.of("data/roster.txt"), reads the file with Files.readString, counts with Files.lines inside a try-with-resources header, and writes a backup with Files.writeString. Predict every printed line of the run.',
            solution: [
              'Take the file as pinned: data/roster.txt — the modern Path name, the legacy File class left behind in 1996 — carries the five lines, so Files.exists answers true and the check passes without a single exception.',
              'So, Files.readString returns the whole file as one String — all five lines together, from Asha’s 34 to Esha’s 2400 — not a stream, not a list, not an array of bytes.',
              'Now, the count walk: Files.lines opens the lazy stream — the ch. 6 doorstep — inside the header, and the count lands on 5, one line per member.',
              'Check the census prints against the pins: the fee line prints the fee census 10,400 — the grouping specifier at work — and the mean line prints the honest mean 2,080, which is 10,400 spread over the five members.',
              'Hence the run prints its lines — exists: true, then lines: 5, then the fee census 10,400, then the honest mean 2,080 — and backup.txt leaves the write door holding the same five lines the read door found.',
            ],
            answer:
              'exists: true · lines: 5 · the fee census 10,400 · the honest mean 2,080 — and backup.txt written back with the same five lines.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 53 part part-jav53-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE NAMING-PATTERN LIE: the old DutyBoard's three   */
/* lead-spelled methods (two true intents, one housekeeping liar),     */
/* the old tool's startsWith scan that counted three, and the          */
/* re-spelled line that failed in silence.                             */
/* ------------------------------------------------------------------ */

function jav53LieSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 560" role="img" aria-label="The naming-pattern lie. The old DutyBoard class carries three methods spelled lead-something: leadKalsubai, which leads the Kalsubai day trek, a true lead duty; leadRajgad, which leads the Rajgad fort trek, a true lead duty; and leadCleanup, the litter patrol, housekeeping, not leading. The old roster tool scans getDeclaredMethods and keeps names starting with lead: its verdict is 3 lead duties, while the honest census is 2 — the cleanup line is the lie, and nobody is told. Below, the silent failure of a later season’s re-spelling: leadKalsubai, one s short, matches nothing — no error, no warning, and the Kalsubai leader line vanishes from the board. The law strip: the convention lies, 3 spelled against 2 meant, and the typo fails in silence.">`)
  parts.push(`<defs><marker id="jav53aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the old roster’s naming-pattern scan — 3 spelled, 2 meant</text>`)
  // the DutyBoard plate
  parts.push(`<rect x="40" y="48" width="420" height="300" rx="10" fill="none" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="250" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">class DutyBoard — the 2016 board</text>`)
  const rows = [
    { y: 92, name: 'leadKalsubai()', verdict: 'leads the Kalsubai day trek — a true lead duty', color: '#059669' },
    { y: 164, name: 'leadRajgad()', verdict: 'leads the Rajgad fort trek — a true lead duty', color: '#059669' },
    { y: 236, name: 'leadCleanup()', verdict: 'the litter patrol — housekeeping, NOT leading', color: '#d97706' },
  ]
  for (const r of rows) {
    parts.push(`<rect x="60" y="${r.y}" width="380" height="64" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
    parts.push(`<text x="250" y="${r.y + 22}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${r.name}</text>`)
    parts.push(`<text x="250" y="${r.y + 46}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="${r.color}">${r.verdict}</text>`)
  }
  parts.push(`<text x="250" y="326" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">three spellings — the scan counts names, not meanings</text>`)
  // the tool plate
  parts.push(`<rect x="520" y="48" width="260" height="300" rx="10" fill="none" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="650" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">the old roster tool</text>`)
  parts.push(`<text x="650" y="100" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">scans DutyBoard.class</text>`)
  parts.push(`<text x="650" y="122" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">getDeclaredMethods()</text>`)
  parts.push(`<text x="650" y="144" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">keep startsWith("lead")</text>`)
  parts.push(`<rect x="540" y="164" width="220" height="76" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.0"/>`)
  parts.push(`<text x="650" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">scan verdict: 3 lead duties</text>`)
  parts.push(`<text x="650" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">the honest census: 2</text>`)
  parts.push(`<text x="650" y="266" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the count over-reports by one —</text>`)
  parts.push(`<text x="650" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the cleanup line is the lie</text>`)
  parts.push(`<text x="650" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">and nobody is told</text>`)
  // the scan arrows
  parts.push(`<line x1="464" y1="124" x2="516" y2="124" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav53aArrow)"/>`)
  parts.push(`<line x1="464" y1="268" x2="516" y2="268" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav53aArrow)"/>`)
  // the silent-failure lane
  parts.push(`<rect x="40" y="372" width="740" height="88" rx="10" fill="none" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="410" y="396" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">the silent failure — a later season’s re-spelling</text>`)
  parts.push(`<text x="410" y="420" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">leadKalsubai — one s short — the scan finds nothing, and no tool complains</text>`)
  parts.push(`<text x="410" y="444" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no error · no warning · the Kalsubai leader line simply vanishes from the board</text>`)
  // the law strip
  parts.push(`<rect x="24" y="484" width="772" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="506" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the convention LIES — 3 spelled · 2 meant · the scan prints three</text>`)
  parts.push(`<text x="410" y="526" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">and the typo fails in silence — a misspelled name just is not the pattern</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks53a: Block[] = [
  {
    kind: 'heading',
    text: 'The old answer: a naming pattern that lies',
  },
  {
    kind: 'para',
    text: 'Come back to the Sahyadri Trek Club of Pune. It was founded in 2016. It is ten seasons deep in club year 2026. Its software grew up right beside it. Lesson 5.1 priced the failure doors. You met the exception family, from Throwable down. You met the checked RefundDeniedException, which says no to a refund on departure day. And you met the ratings census, with its honest mean 4.2. Lesson 5.2 taught the resource discipline. The roster file roster.txt has five lines. Five fees sum to 10,400 rupees. You read the file the try-with-resources way, and it closes in the reverse order of opening. Now this lesson owns the chapter’s third and last question. It is the question the committee asks before any of that machinery runs. Which members may lead a trip? And here is the hard part. The answer must reach a running program. No human gets to sit and read every class aloud. The layer that carries such answers has a name worth learning cold. It is the wiring.',
  },
  {
    kind: 'para',
    text: 'The club’s first answer was drafted in the founding season. And be fair to it: it is the answer most organisations reach for first. It is a **naming pattern** — a rule that asks the spelling of a name to carry the meaning of a fact. In five-year-old words: if the name starts with lead, the member can lead. Just the name. Nothing more. The old duty board was one catch-all class named DutyBoard. It recorded the season’s work as methods. The convention ruled like this: any method spelled lead-something records a lead duty. A lead duty is work that only a lead-capable member may take. Can you smell the danger already? The board carried three such spellings: leadKalsubai, leadRajgad and leadCleanup. The old roster tool scanned the names. It matched the convention. It printed its verdict: three lead duties on the season. The committee read the board. The committee believed it. Should they have?',
  },
  {
    kind: 'para',
    text: 'That belief was misplaced. The census says exactly how. Only two of the three spellings meant it. The method leadKalsubai truly leads the Kalsubai day trek. That is the trek whose 500-rupee seat walked the refund ladder of 5.1. The method leadRajgad truly leads the Rajgad fort trek. But the third one, leadCleanup, is the litter patrol. Honest work. Necessary work. Housekeeping — and nothing whatsoever to do with leading a trip. And here is the strange part. The old tool was not even naive. It used **reflection** — the facility by which a running program inspects its own loaded classes — to walk DutyBoard’s declared methods. It kept every name starting with lead. Three names in, three names out. The scan was perfectly faithful to its rule. The rule was perfectly blind to the truth. A spelling cannot carry meaning. It can only carry itself. So the convention had no way to know that one of its three hits was a lie.',
  },
  {
    kind: 'algorithm',
    title: 'The 2016 answer — the DutyBoard and the scan that trusted it',
    lines: [
      { code: 'public class DutyBoard {', note: 'the founding season’s catch-all — duties recorded as methods' },
      { code: '  public void leadKalsubai() { /* the Kalsubai day trek */ }', note: 'a true lead duty — spelled lead-something, and it means it' },
      { code: '  public void leadRajgad()   { /* the Rajgad fort trek */ }', note: 'a true lead duty — spelled lead-something, and it means it' },
      { code: '  public void leadCleanup() { /* the litter patrol */ }', note: 'the lie — housekeeping, spelled exactly like a lead duty' },
      { code: '}', note: 'three spellings — the census counts them all alike' },
      { code: '// the old tool — the scan that trusted the spelling', note: 'reflection, even then — the eye without a plate to read' },
      { code: 'for (Method m : DutyBoard.class.getDeclaredMethods())', note: 'every declared method, by reflection' },
      { code: '  if (m.getName().startsWith("lead"))', note: 'the naming pattern, in code' },
      { code: '    board.add(m.getName());', note: '3 hits — one of them a lie' },
    ],
    note: 'The scan is honest machinery pointed at a dishonest rule: reflection reports the names faithfully, and the names report nothing but themselves. The board prints three lead duties; the truth is two, and no tool could ever have found the difference.',
  },
  {
    kind: 'figure',
    caption: 'The naming-pattern lie. The old DutyBoard carries three methods spelled lead-something — two true lead duties, leadKalsubai and leadRajgad, and one housekeeping liar, leadCleanup, the litter patrol. The old tool keeps every name starting with lead and reports 3 lead duties where the honest census is 2; below, the re-spelled leadKalsubai, one s short, matches nothing at all, and the Kalsubai leader line vanishes from the board without a word.',
    svg: jav53LieSvg(),
  },
  {
    kind: 'para',
    text: 'The second defect is quieter than the first. The club paid for it one later season. A refactor re-spelled the Kalsubai line. It became leadKalsubai — one s short. And the board never showed that line again. Why did nobody catch it? The scan found nothing. The name simply was not the pattern. No error came. No warning came. No hint of any kind was produced anywhere. The Kalsubai leader line was missing from the board for a whole season. Then a trekker finally noticed the gap. This is the deepest danger of a naming pattern: it fails in silence — a **silent failure**, a failure that produces no error and no warning at all. A misspelled convention name does not break the program. It just quietly is not the convention. And the lie compounds. The board that over-counted the cleanup crew now under-counts the Kalsubai lead. Both mistakes stay invisible. Both stay uncounted, by anything. Nobody says a word — not even the computer.',
  },
  {
    kind: 'list',
    items: [
      'Typos fail silently — a misspelled name matches nothing. No error, no warning and no tool ever says a word.',
      'Nothing confines the pattern to the right places — paste the spelling onto a class name, a field, a parameter, anywhere. The convention cannot refuse any of them.',
      'The pattern carries no values — a spelling can mark that something is a lead duty. But it can never say that this leader’s ceiling is 24 seats. A convention marks; it never measures.',
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The naming pattern’s three ways to fail',
    text: 'Here are the three lies, side by side. The census lie: three methods matched the convention, but only two meant it — leadCleanup is housekeeping. So every board over-reported by exactly one. The typo lie: the re-spelled leadKalsubai matched nothing, and the board silently under-reported. The confinement lie: nothing stops the convention’s spelling from being pasted where it means nothing. A class named LeadCoordinator hopes its way into the scan. No tool refuses it. Under all three runs one law. It is this section’s verdict, and it is worth saying aloud: a promise enforced only by spelling is enforced by nobody.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Naming pattern',
        def: 'A rule that asks the spelling of a name to carry a fact about the program — any method spelled lead-something is a lead duty. It has no compiler behind it. So it can be misspelled silently, pasted anywhere — and it carries no values at all.',
      },
      {
        term: 'Silent failure',
        def: 'A failure that produces no error and no warning. The re-spelled leadKalsubai simply is not the pattern, so the scan quietly omits it. The most dangerous failures in software are the silent ones — and naming patterns invite them by design.',
      },
      {
        term: 'Lead duty',
        def: 'Work that only a lead-capable member may take — leading a trek. The old board recorded lead duties by spelling. The modern roster records lead capability as a plate on the Guide type itself.',
      },
      {
        term: 'Annotation',
        def: 'A metadata mark attached to a declaration — a class, a method, a field — written in the source and readable by tools. It changes no semantics — the marked code behaves exactly the same. It changes what the tools can know.',
      },
      {
        term: 'Metadata',
        def: 'Data about the code, not behaviour of the code — what a declaration is for, who may use it, what ceiling it carries. Annotations are metadata made machine-readable.',
      },
      {
        term: 'Wiring layer',
        def: 'The practice of attaching facts to declarations as annotations, and having tools read those facts — the compiler at compile time, reflection-driven tools at run time. This lesson’s title, and its subject.',
      },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price the naming pattern against the annotation on the roster',
    steps: [
      'Take the old census exactly as the pins hold it. Three methods are spelled lead-something: leadKalsubai, leadRajgad, leadCleanup. Only two are true lead duties, because leadCleanup is the litter patrol. Now price the convention first. What does the old tool print?',
      'So, the convention’s answer is three. The scan counts spellings. And leadCleanup is spelled exactly like a lead duty while meaning housekeeping. So the board over-reports by $3 - 2 = 1$ lie. No tool can find it — because the lie lives in a meaning the spelling never carried.',
      'Now price the annotation. The plate @LedCapable(maxSeats = 24) is placed on class Guide, and on nothing else. Try a misspelled use — @LedCapalbe, say. It names no declared annotation type, so the class does not compile at all. The typo either compiles on the right class, or does not compile. There is no third outcome.',
      'Check the members walk. The modern tool asks each of the five roster members’ classes. Exactly the two tier-G members — Asha and Esha, the guides — answer true. That is the 2-of-5 census ch. 4 pinned, riding the wiring unchanged. The board carries two names. Both are true.',
      'Hence the pricing. The convention answers three duties, one of them a lie, and never notices its own typo. The annotation answers two members, both true, and refuses to compile on any typo. The honest wiring costs the same one line of use — and lies about nothing.',
    ],
    answer: 'The convention reports 3 lead duties with only 2 true intents and fails silently on its typo; the annotation marks class Guide alone, the board lists the 2 guides Asha and Esha of the 5-member roster, and a misspelled use does not compile at all.',
  },
  {
    kind: 'equation',
    latex: '3 - 2 = 1',
    note: 'The naming-pattern census, priced. Three spellings. Two true intents. Every board the old tool printed carried exactly one lie. No scan could ever have found it, because the lie lived in a meaning the spelling never carried.',
  },
  {
    kind: 'table',
    caption: 'The old roster’s naming-pattern census — three spellings, two true intents, one silent failure.',
    head: ['Method on the old DutyBoard', 'The scan (name starts with lead)', 'The honest verdict'],
    rows: [
      ['leadKalsubai', 'a hit — counted as a lead duty', 'true intent — leads the Kalsubai day trek, the 500-rupee seat of 5.1’s refund walk'],
      ['leadRajgad', 'a hit — counted as a lead duty', 'true intent — leads the Rajgad fort trek'],
      ['leadCleanup', 'a hit — counted as a lead duty', 'the lie — the litter patrol, housekeeping, not leading'],
      ['leadKalsubai — a later re-spelling, one s short', 'not a hit — the name simply is not the pattern', 'the silent failure — no error, no warning, the Kalsubai line vanishes from the board'],
    ],
  },
  {
    kind: 'heading',
    text: 'The standing census, cashed',
  },
  {
    kind: 'para',
    text: 'The club never needed this lesson to meet **annotations**. It has been using four of them since chapter 4. Now the standing census can be cashed in one place. First, @Override — met in ch. 4 as the typo-catcher. It sits on the Guide re-pricing of annualFee. That is where the guide discount was pinned. The annotation asks the compiler to verify that the signature genuinely overrides a supertype method. Picture the danger without it. A one-letter slip in the method name would quietly declare a brand-new, unrelated method. Nobody would know. With the annotation, the same slip is a compile error at the scene. The compiler — not a convention — keeps the promise.',
  },
  {
    kind: 'para',
    text: 'Second, @FunctionalInterface — met in 4.2 as the one-abstract-method verifier. It sits on the club’s Permitted contract. That contract’s single abstract promise is canLead(). Now try an edit that adds a second abstract method. The annotation turns that edit into a compile error the moment it is typed. Third, @SuppressWarnings — met in 4.3 as the raw-type silencer. The raw form of a shelf is the pre-generics spelling that compiles with an unchecked warning. That warning can be silenced in exactly one honest place: annotate the method that must keep the legacy door. And notice — the warning is not deleted. It is answered, in writing, by the programmer who accepted the risk.',
  },
  {
    kind: 'para',
    text: 'Fourth, @Deprecated — new to this lesson: the sunset marker. A member marked @Deprecated still compiles. It still runs. But the compiler warns at every use, everywhere, until the last caller is retired. The club could have used it to bury the naming convention itself. Mark the old convention-following method with @Deprecated, and every future caller is told, at every call, that the door is closing. Now notice what all four annotations have in common. It is the entire answer to the naming pattern. Each is a promise the compiler checks. No spelling discipline. No human vigilance. A machine-enforced fact about the code, checked at the very moment the code is written.',
  },
  {
    kind: 'algorithm',
    title: 'The standing census — four annotations already at work',
    lines: [
      { code: '@Override', note: 'the typo-catcher — a misspelled override is a compile error' },
      { code: 'public int annualFee() { /* the Guide re-pricing of ch. 4 */ }', note: 'a wrong signature is refused, not silently added' },
      { code: '@FunctionalInterface', note: 'the one-abstract-method verifier — 4.2' },
      { code: 'public interface Permitted { boolean canLead(); }', note: 'a second abstract promise fails the compile' },
      { code: '@SuppressWarnings("unchecked")', note: 'the raw-type silencer — 4.3' },
      { code: 'public void legacyWalk() { List raw = new ArrayList(); }', note: 'the known warning answered in one place' },
      { code: '@Deprecated', note: 'the sunset marker — the compiler warns at every use' },
      { code: 'public void leadByNamingConvention() { }', note: 'the 2016 answer, marked for retirement' },
    ],
    note: 'Four annotations, four different jobs — but one shared shape: each is checked. The override is verified, the functional census is verified, the warning is answered in writing, and the sunset is announced at every use. The naming pattern could deliver none of the four, and that gap is the lesson’s opening ledger.',
  },
  {
    kind: 'table',
    caption: 'The standing census cashed — four annotations the club has used since ch. 4, each doing work a naming pattern cannot.',
    head: ['Annotation', 'Met in', 'The work it does', 'The failure it prevents'],
    rows: [
      ['@Override', 'ch. 4', 'the typo-catcher — verifies the signature genuinely overrides a supertype method', 'a misspelled override becoming a silent new method'],
      ['@FunctionalInterface', '4.2', 'the one-abstract-method verifier — a second abstract promise fails the compile', 'a contract silently drifting out of lambda shape'],
      ['@SuppressWarnings', '4.3', 'the raw-type silencer — the known warning answered in one place', 'a warning nagging forever, or ignored forever'],
      ['@Deprecated', 'this lesson', 'the sunset marker — the compiler warns at every use of the marked member', 'callers of a retiring door never learning it is closing'],
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'What an annotation is',
    text: 'An annotation is metadata: data about the code, attached to a declaration, written in the code itself. In five-year-old words: an annotation is a sticky note stuck on a box. The note does not change what is inside the box. It tells you something about the box. An annotation changes no semantics — the marked member compiles and runs exactly as it would unmarked, a fact this lesson will keep pricing. What it changes is what tools can know. The compiler is merely the first and most familiar tool. The probes of the coming sections extend the same idea to tools that run after the compile. A naming pattern, by contrast, is metadata only in the eye of a reader who happens to know the convention. Which is to say: in nobody’s eye, reliably.',
  },
  {
    kind: 'para',
    text: 'The standing four are gifts of the standard library. They are read-only. Their meanings are fixed by the language itself. But the club’s own fact is not one the library could ever anticipate. Which members may lead? And with what seat ceiling? The 2016 answer to that question was a spelling. The club needs a plate of its own. The plate must be a type-level mark that carries a value. It must land where it is told to land. And the roster tool must be able to read it at run time. Declaring that plate is the next section’s single move. It takes one line more than the convention ever did — the @ before the interface.',
  },
]

// ---------------------------------------------------------------------------
// seat 53 part part-jav53-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE WIRING READ: the roster tool's two probes on    */
/* the Class objects — Guide's plate answering true and reading 24,   */
/* the ordinary Trekker's bare type answering false.                    */
/* ------------------------------------------------------------------ */

function jav53WiringSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 840 484" role="img" aria-label="The wiring read. The roster tool, the reflection eye, runs two probes on Class objects. Probe one, is the plate present: Guide.class.isAnnotationPresent of LedCapable.class answers true, because the Guide type carries the plate @LedCapable(maxSeats = 24); the ordinary Trekker type carries no plate and answers false. Probe two, read the plate: LedCapable led equals Guide.class.getAnnotation of LedCapable.class, and led.maxSeats() answers 24 — the wiring layer in one line. On Trekker the read would hand back null — a reference to nothing, never an exception. The law strip: the plate rides on the type — Guide answers true, the ordinary Trekker false, and the value reads in one line.">`)
  parts.push(`<defs><marker id="jav53bArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="420" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the wiring read — the tool asks the class, and the plate answers</text>`)
  // the tool plate
  parts.push(`<rect x="24" y="48" width="330" height="330" rx="10" fill="none" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="189" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">the roster tool — the reflection eye</text>`)
  parts.push(`<text x="40" y="102" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">two probes, on the Class object:</text>`)
  parts.push(`<text x="40" y="126" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">probe 1 — present?</text>`)
  parts.push(`<text x="40" y="148" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Guide.class.isAnnotationPresent(</text>`)
  parts.push(`<text x="52" y="166" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">LedCapable.class)</text>`)
  parts.push(`<text x="40" y="190" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">Guide → true · Trekker → false</text>`)
  parts.push(`<text x="40" y="214" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">probe 2 — read:</text>`)
  parts.push(`<text x="40" y="236" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">LedCapable led =</text>`)
  parts.push(`<text x="40" y="254" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">Guide.class.getAnnotation(</text>`)
  parts.push(`<text x="52" y="272" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">LedCapable.class);</text>`)
  parts.push(`<text x="40" y="296" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">led.maxSeats() → 24</text>`)
  parts.push(`<text x="40" y="322" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">on Trekker the read hands back null —</text>`)
  parts.push(`<text x="40" y="340" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a reference to nothing, never an exception</text>`)
  parts.push(`<text x="40" y="364" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">ask first, read second</text>`)
  // the Guide plate
  parts.push(`<rect x="420" y="48" width="396" height="150" rx="10" fill="none" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="618" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">class Guide</text>`)
  parts.push(`<rect x="448" y="88" width="250" height="58" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="573" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">@LedCapable(maxSeats = 24)</text>`)
  parts.push(`<text x="573" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the plate the class carries</text>`)
  parts.push(`<text x="618" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">extends Member · the tier-G members: Asha, Esha</text>`)
  // the Trekker plate
  parts.push(`<rect x="420" y="222" width="396" height="118" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="618" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#64748b">class Trekker — the ordinary trekker</text>`)
  parts.push(`<text x="618" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">no plate — nothing for the eye to read</text>`)
  parts.push(`<text x="618" y="296" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">implements Refundable only — the 4.2 census</text>`)
  parts.push(`<text x="618" y="318" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">isAnnotationPresent → false</text>`)
  // the probe arrows and verdicts
  parts.push(`<line x1="358" y1="117" x2="444" y2="117" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav53bArrow)"/>`)
  parts.push(`<text x="401" y="104" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">true</text>`)
  parts.push(`<line x1="358" y1="280" x2="416" y2="280" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#jav53bArrow)"/>`)
  parts.push(`<text x="387" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#dc2626">false</text>`)
  // the law strip
  parts.push(`<rect x="24" y="404" width="792" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="420" y="426" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the plate rides on the type — Guide answers true, the ordinary Trekker false</text>`)
  parts.push(`<text x="420" y="446" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">and the value reads in one line — led.maxSeats() is 24</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks53b: Block[] = [
  {
    kind: 'heading',
    text: 'The declaration: an interface with an @',
  },
  {
    kind: 'para',
    text: 'The club’s own plate is declared in one short file. Every token of the declaration is load-bearing. The form is @interface — the familiar interface keyword with an @ in front. It declares an **annotation type** — a new kind of type. Its business is to be applied to other declarations, never implemented by classes. Here is the whole of it, the pinned form: @interface LedCapable { int maxSeats() default 24; }. That is the annotation type LedCapable, carrying one element. No body. No constructors. No state. A shape for a fact, waiting to be read.',
  },
  {
    kind: 'algorithm',
    title: 'The declaration — the bare pinned form',
    lines: [
      { code: 'public @interface LedCapable {', note: 'the @ on interface — an annotation type, not a contract' },
      { code: '  int maxSeats() default 24;', note: 'the element — method-like; the default is the standing seat ceiling' },
      { code: '}', note: 'declared once, in LedCapable.java — used many times' },
    ],
    note: 'The ch. 1 file census rides the new declaration kind unchanged: the public type lives in LedCapable.java and compiles to LedCapable.class, one type per file, exactly as Member did in ch. 3. The @ does not change the filing; it changes the business — this type will be applied to Guide, never implemented by it.',
  },
  {
    kind: 'para',
    text: 'Read the body the way the compiler reads it. int maxSeats() is an **element** — a declaration that looks exactly like a method with no parameters and no body. It names a value slot that a use may fill. default 24 is the element’s **default value** — the value that answers when a use omits it. And the club’s 24 is no accident. It is the standing seat ceiling MAX_SEATS 24, pinned by the 4.2 contract census, riding again as the plate’s fallback. In five-year-old words: maxSeats() is a little question the plate can always be asked. If nobody writes an answer on the plate, the plate still knows what to say. It says 24. An annotation type with no elements at all is a **marker annotation** — a pure mark, like @Override. LedCapable is a valued one. Its value is the ceiling.',
  },
  {
    kind: 'para',
    text: 'The use is a different register from the declaration. Keeping the two apart is half the craft. A declaration is written once. A use is written wherever a declaration is to be marked. It looks like this: @LedCapable(maxSeats = 24) on class Guide. The type name comes with its @. The element is filled as a name = value pair. The whole plate sits just above the declaration it marks. Now try leaving the value out. When every element has a default, the use may go bare — @LedCapable alone on a class. And maxSeats() still answers 24. The default fills the omission. One element name is special. An element named value may be written without its name at the use. That is why single-valued annotations read so clean in the wider world.',
  },
  {
    kind: 'algorithm',
    title: 'The use — the plate on the Guide type',
    lines: [
      { code: '// the full use — the element spelled out', note: '' },
      { code: '@LedCapable(maxSeats = 24)', note: 'the plate on the Guide type, the lead-capable subtype of ch. 4' },
      { code: 'public class Guide extends Member implements Permitted { /* body */ }', note: 'one bloodline, the lead permit — the ch. 4 census, unchanged' },
      { code: '// the bare use — the default fills the omission', note: '' },
      { code: '@LedCapable', note: 'legal: maxSeats() still answers 24 — the standing seat ceiling' },
    ],
    note: 'The plate changes none of the Guide body — no semantics move, nothing re-prices, canLead answers as it answered in ch. 4. What changes is what tools can know about the type; the roster tool of the next section is the plate’s first customer.',
  },
  {
    kind: 'para',
    text: 'The element itself has a census. It is short. An element may be a primitive, a String, a Class, an enum type, an annotation, or an array of any of those. Nothing else. No Member. No Trail. No live roster object. The values must be spelled in the source, at the use, readable without running a single constructor. That is why an element can carry a seat ceiling or a Class literal — but never a constructed object. Is the constraint pedantry? No. A plate is read by tools that never run the club’s code. So every value on it must survive being read cold.',
  },
  {
    kind: 'list',
    items: [
      'A primitive — int maxSeats(), the club’s seat ceiling.',
      'A String — a name, a code, a label.',
      'A Class literal — a type named, never constructed.',
      'An enum constant — one of a closed census.',
      'An annotation — a plate riding a plate.',
      'An array of any of these — several values, one element.',
    ],
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Annotation type',
        def: 'The declaration @interface LedCapable { … } — a type declared like an interface with an @ in front. Its business is to be applied to other declarations, never implemented by classes. It lives in its own file and compiles to its own class file, like every type.',
      },
      {
        term: 'Element',
        def: 'A value slot declared inside an annotation type, shaped exactly like a method with no parameters and no body — int maxSeats(). A use fills it as a name = value pair. Nothing else on the plate carries data.',
      },
      {
        term: 'Default value',
        def: 'The value an element answers when the use omits it — default 24 for maxSeats. A plate whose every element has a default may be used bare, @LedCapable alone.',
      },
      {
        term: 'Marker annotation',
        def: 'An annotation type with no elements at all — a pure mark, like @Override. The wiring works the same; there is simply nothing to read but presence.',
      },
      {
        term: 'Reflection',
        def: 'The facility by which a running program inspects its own loaded classes — the eye this lesson wires. The annotation probes isAnnotationPresent and getAnnotation are reflection calls on the Class object.',
      },
      {
        term: 'Class object and class literal',
        def: 'Every loaded type has one Class object — the type’s mirror in the running program. The class literal Guide.class names that mirror in code; the probes live on it.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Declaration once, use everywhere',
    text: 'The declaration @interface LedCapable { int maxSeats() default 24; } is written once and lives in its own file; the uses @LedCapable(maxSeats = 24) are written at every declaration the fact belongs to. In five-year-old words: the declaration is the cookie cutter. You make it once. The uses are the cookies. You stamp one out at every declaration the fact belongs to. Confusing the two registers is the beginner’s standing slip. Filling the element inside the declaration, as if the declaration were a use. Or annotating a use, as if it declared the type. The declaration owns the shape — which elements exist, and what each defaults to. The use owns the values — what this particular marked declaration says.',
  },
  {
    kind: 'para',
    text: 'Before the wiring, one honest paragraph about what the plate does. Ready? Nothing. An annotation changes no semantics. The marked class compiles and runs exactly as it would unmarked. It dispatches the same. It prices the same. It refunds the same. This is not a weakness. It is the design. The plate is a fact held still, for tools to read. The compiler is one such tool. The roster tool is another. Neither needs the fact to change behaviour to make it valuable. Imagine metadata that changed behaviour on the sly. That would be a hidden method call. The plate is not that. The plate is a label — and labels are read, never executed.',
  },
  {
    kind: 'heading',
    text: 'The wiring: reflection reads the plates',
  },
  {
    kind: 'para',
    text: 'Who reads the plate? **Reflection** — the same facility the old tool used for its name scan. But now it is pointed at plates, not spellings. Every loaded type has one **Class object**. Think of it as the type’s mirror in the running program. The **class literal** — Guide.class, Trekker.class, LedCapable.class — names that mirror in code. On that mirror live the two probes this section needs. The first is isAnnotationPresent. It asks: is a plate of a given annotation type present? The second is getAnnotation. It reads the plate itself. In five-year-old words: every class carries a mirror. You can ask the mirror a yes-or-no question — is this note on you? And you can ask it to hand you the note. Reflection is the eye. The plates are what it sees. And unlike the old scan, the eye is reading facts the compiler has already checked.',
  },
  {
    kind: 'para',
    text: 'Walk the wiring on the two classes the census cares about. The Guide type carries the plate. So the presence read on the Guide type — the isAnnotationPresent probe, with the LedCapable plate as its argument — answers true. The ordinary Trekker type carries no plate. Its contracts, by the 4.2 census, are Refundable only. So the same probe answers false on the Trekker type. And the reading probe behaves differently on each. On Guide it returns the plate instance. On Trekker it returns null — a reference to nothing, not an exception. Careful now. The footgun is standard issue. Dereference before checking presence, and the tool crashes on the Trekker line. Ask first, read second — and the walk never stumbles.',
  },
  {
    kind: 'figure',
    caption: 'The wiring read. The roster tool — the reflection eye — runs its two probes on the Class objects: the presence probe answers true on Guide, whose type carries the plate @LedCapable(maxSeats = 24), and false on the ordinary Trekker, whose type carries no plate; the reading probe returns the plate instance on Guide and would return null on Trekker. The value reads in one line — led.maxSeats() is 24.',
    svg: jav53WiringSvg(),
  },
  {
    kind: 'algorithm',
    title: 'The roster tool — the wiring, end to end',
    lines: [
      { code: 'if (Guide.class.isAnnotationPresent(LedCapable.class)) {', note: 'the probe — true on the Guide type' },
      { code: '  LedCapable led = Guide.class.getAnnotation(LedCapable.class);', note: 'the read — the plate instance' },
      { code: '  System.out.println("Guide — lead-capable, max seats " + led.maxSeats());', note: 'the value — 24, the standing ceiling' },
      { code: '}', note: 'the presence asked first, the value read second' },
      { code: '// on the ordinary Trekker: the probe answers false,', note: 'the plate rides the type, and the Trekker type has none' },
      { code: '// and getAnnotation would hand back null — never an exception', note: 'ask first, read second — the walk never stumbles' },
    ],
    note: 'Two probes, one guard, one read: the whole tool. The output line prints Guide — lead-capable, max seats 24, and the Trekker line prints nothing at all, because the tool never reads what the presence probe has refused.',
  },
  {
    kind: 'table',
    caption: 'The wiring walk’s verdicts, probe by probe — the Guide type carries the plate; the ordinary Trekker does not.',
    head: ['The probe, on the Class object', 'Guide', 'The ordinary Trekker'],
    rows: [
      ['isAnnotationPresent(LedCapable.class)', 'true — the plate is present on the type', 'false — no plate to find'],
      ['getAnnotation(LedCapable.class)', 'the LedCapable plate instance', 'null — a reference to nothing, not an exception'],
      ['the read, led.maxSeats()', '24 — the value the use spelled', 'no read — the probe answered false first'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the one line that matters. The pins call it the wiring layer in one line. The getAnnotation read on the Guide type hands back the plate. Ask it maxSeats(). It answers 24. That is the whole wiring. Now look at who wrote what. The declaring programmer wrote the plate onto the type. The tool-writing programmer wrote the probe against it. The two never met. The annotation is the hand-off. Reflection is the courier. The board then walks the roster exactly as the club’s loops always have. For each of the five members, ask the object’s class. Print the members whose class answers true. Two names survive — Asha and Esha, the tier-G guides. The leader board is wired, not hand-listed.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Wire the leader board by reflection on both classes',
    steps: [
      'Take the two classes exactly as marked. Guide carries @LedCapable(maxSeats = 24) on its type declaration. The ordinary Trekker carries no plate — its contracts, by the 4.2 census, are Refundable only. And note what the tool asks. It asks each Class object. It never asks each object’s fields.',
      'So, probe Guide. The isAnnotationPresent read answers true — the plate is present on the type. And every Guide object, Asha’s and Esha’s among them, answers for it through the shared mirror.',
      'Now, probe Trekker. The same question answers false. The reading probe getAnnotation would hand back null on this class — a reference to nothing, never an exception. So the tool asks first and reads second. The Trekker line never crashes the board.',
      'Check the read on Guide. The getAnnotation probe hands back the plate. Ask it maxSeats(). It answers 24 — the value the use spelled. And it is the same 24 that would answer had the use gone bare, the default filling the omission. The wiring layer in one line.',
      'Hence the printed board. Five members walked. Two names survive: Asha — lead-capable, max seats 24; Esha — lead-capable, max seats 24. The footer carries the 5.1 ratings census unchanged — five guide ratings {4, 5, 4, 5, 3}, sum 21, honest mean 4.2. Why unchanged? Because the wiring carries facts about types, and the arithmetic of the facts stays exactly where ch. 2 and 5.1 left it.',
    ],
    answer: 'Guide answers true and reads 24; the ordinary Trekker answers false and would read null; the board prints the two guides Asha and Esha, both at max seats 24, with the ratings census mean 4.2 riding along unchanged.',
  },
  {
    kind: 'equation',
    latex: '(4 + 5 + 4 + 5 + 3) \\div 5 = 4.2',
    note: 'The board’s footer rides the 5.1 ratings census through the wiring unchanged. Five guide ratings. Sum 21. Honest mean 4.2. Annotations carry facts about declarations. The arithmetic of the facts is not theirs to touch.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The wiring layer in one line',
    text: 'A naming pattern asked every future reader to know a convention. A plate asks only the tool. Feel the difference. The declaration once. The use at every marked declaration. The probe at run time. Three moves — possibly three different programmers — and one fact carried without a meeting. That is the wiring layer. The annotation is the contract between the declarer and the tool. Reflection is the courier who never reads what he carries.',
  },
  {
    kind: 'para',
    text: 'The walk, though, quietly depended on a question neither section asked. Where does the plate live? If the compiler discards it after checking, the eye at run time sees nothing. If it rides into the class file but reflection cannot find it, the eye sees nothing all the same. Both failures are silent — in exactly the 2016 way. The answer is a census of three levels, called **retention** — where the plate lives, and for how long. And a census of landing places, called **targets** — where the plate may sit. Together they close the wiring layer’s last door.',
  },
]

// ---------------------------------------------------------------------------
// seat 53 part part-jav53-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE RETENTION LADDER: three shelves — SOURCE        */
/* (discarded after the compile, @Override), CLASS (in the class file  */
/* but invisible to reflection, the rare default) and RUNTIME         */
/* (@LedCapable, readable by the tools) — with the reflection eye     */
/* reading only the RUNTIME shelf.                                     */
/* ------------------------------------------------------------------ */

function jav53RetentionSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 544" role="img" aria-label="The retention ladder. Three shelves. Shelf SOURCE — discarded after the compile: @Override sits here; the compiler checks the override, then throws the plate away — nothing of it rides into the class file; nothing left for any eye to read. Shelf CLASS — the rare default: the plate is in the class file but invisible to reflection; a declaration with no @Retention lands here by default; the eye can look, and still see nothing. Shelf RUNTIME — readable by the tools: @LedCapable(maxSeats = 24) sits here; the plate stays live in the running program; the reflection eye reads this shelf only. The eye — the roster tool, reflection — sees the RUNTIME shelf, is blocked from the CLASS shelf, and finds nothing on the SOURCE shelf. The law strip: three levels — SOURCE discarded after the compile, CLASS the unseen default, RUNTIME tool-readable.">`)
  parts.push(`<defs><marker id="jav53cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="410" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the retention ladder — three shelves, one eye</text>`)
  // shelf SOURCE
  parts.push(`<rect x="40" y="56" width="500" height="118" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="70" y="82" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#334155">SOURCE — discarded after the compile</text>`)
  parts.push(`<text x="70" y="106" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">@Override sits here — the compiler checks the override,</text>`)
  parts.push(`<text x="70" y="126" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">then throws the plate away: nothing rides into the .class file</text>`)
  parts.push(`<text x="70" y="150" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">nothing left for any eye to read</text>`)
  // shelf CLASS
  parts.push(`<rect x="40" y="194" width="500" height="118" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="70" y="220" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#334155">CLASS — the rare default</text>`)
  parts.push(`<text x="70" y="244" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">in the .class file, but invisible to reflection —</text>`)
  parts.push(`<text x="70" y="264" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a declaration with no @Retention lands here by default</text>`)
  parts.push(`<text x="70" y="288" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">the eye can look, and still see nothing</text>`)
  // shelf RUNTIME
  parts.push(`<rect x="40" y="332" width="500" height="118" rx="10" fill="none" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="70" y="358" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">RUNTIME — readable by the tools</text>`)
  parts.push(`<text x="70" y="382" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">@LedCapable(maxSeats = 24) sits here —</text>`)
  parts.push(`<text x="70" y="402" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the plate stays live in the running program</text>`)
  parts.push(`<text x="70" y="426" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the reflection eye reads this shelf only</text>`)
  // the eye
  parts.push(`<circle cx="680" cy="230" r="46" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<circle cx="680" cy="230" r="16" fill="#2563eb"/>`)
  parts.push(`<text x="680" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">the roster tool</text>`)
  parts.push(`<text x="680" y="320" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">reflection — the eye</text>`)
  parts.push(`<text x="680" y="340" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">reads RUNTIME only</text>`)
  // sight lines
  parts.push(`<line x1="634" y1="258" x2="546" y2="390" stroke="#059669" stroke-width="1.5" marker-end="url(#jav53cArrow)"/>`)
  parts.push(`<line x1="634" y1="246" x2="546" y2="253" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<line x1="584" y1="244" x2="596" y2="256" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<line x1="584" y1="256" x2="596" y2="244" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="590" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">unseen</text>`)
  parts.push(`<text x="560" y="118" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">discarded — nothing to read</text>`)
  // the law strip
  parts.push(`<rect x="24" y="470" width="772" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="410" y="492" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">three levels — SOURCE discarded after the compile · CLASS the unseen default · RUNTIME tool-readable</text>`)
  parts.push(`<text x="410" y="512" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">@Override on the first · @LedCapable on the third — and the eye reads only the third</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE DECLARATION PLATE: the @interface form with    */
/* its method-like element, the default 24, and the two use registers. */
/* ------------------------------------------------------------------ */

function jav53DeclSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 330" role="img" aria-label="The declaration plate. Left, the meta-annotated declaration: @Retention(RetentionPolicy.RUNTIME) — the plate stays readable at run time; @Target(ElementType.TYPE) — it may land on types only; public @interface LedCapable — the @ on interface declares an annotation type; int maxSeats() default 24 — the element, method-like with no body, and the default 24 that answers when a use omits it. Below, the two use registers: the full use @LedCapable(maxSeats = 24) on class Guide, and the bare use @LedCapable, where maxSeats still answers 24 — the default fills every omission. The law strip: an interface with an @, elements like methods, defaults fill the omissions.">`)
  parts.push(`<text x="380" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the declaration plate — an interface with an @, an element with a default</text>`)
  parts.push(`<text x="40" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">@Retention(RetentionPolicy.RUNTIME)</text>`)
  parts.push(`<text x="40" y="80" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">@Target(ElementType.TYPE)</text>`)
  parts.push(`<text x="40" y="100" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">public @interface LedCapable {</text>`)
  parts.push(`<text x="40" y="120" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">  int maxSeats() default 24;</text>`)
  parts.push(`<text x="40" y="140" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">}</text>`)
  parts.push(`<line x1="290" y1="56" x2="382" y2="56" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="390" y="60" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the plate stays readable at run time</text>`)
  parts.push(`<line x1="300" y1="96" x2="382" y2="96" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="390" y="100" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the @ on interface — an annotation TYPE</text>`)
  parts.push(`<line x1="300" y1="116" x2="382" y2="116" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="390" y="120" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the element — method-like, no body; default 24</text>`)
  parts.push(`<rect x="40" y="160" width="680" height="90" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="60" y="186" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">the use on Guide:  @LedCapable(maxSeats = 24)</text>`)
  parts.push(`<text x="60" y="212" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the bare use:      @LedCapable — maxSeats() still answers 24</text>`)
  parts.push(`<text x="60" y="236" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the default fills every omission — 24, the standing seat ceiling</text>`)
  parts.push(`<rect x="24" y="270" width="712" height="44" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="380" y="298" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">an interface with an @ · elements like methods · defaults fill the omissions</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE MARKER COMPARISON: Serializable's compile-    */
/* time type check beside the plate's run-time metadata read.          */
/* ------------------------------------------------------------------ */

function jav53MarkerSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 780 344" role="img" aria-label="The marker interface versus the marker annotation. Left, the marker interface: interface Serializable — a method that demands the type, void archive of a Serializable sheet; an unmarked argument such as archive of a new TrailMap is refused at compile time; the compiler checks the type — no tool needed. Right, the marker annotation: @interface LedCapable — a tool that reads the plate, Guide.class.isAnnotationPresent of LedCapable.class, answered at run time — true on Guide; the tool reads the metadata — no type involved. The law strip: the interface defines a type the compiler checks, the annotation marks metadata the tools read — both keep their jobs.">`)
  parts.push(`<text x="390" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the marker interface vs the marker annotation — a type vs metadata</text>`)
  parts.push(`<rect x="30" y="48" width="350" height="210" rx="10" fill="none" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="205" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">marker interface — Serializable</text>`)
  parts.push(`<text x="50" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">interface Serializable { }</text>`)
  parts.push(`<text x="50" y="128" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a method that demands the type:</text>`)
  parts.push(`<text x="50" y="152" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">void archive(Serializable sheet)</text>`)
  parts.push(`<text x="50" y="176" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">archive(new TrailMap()) — an unmarked argument</text>`)
  parts.push(`<text x="50" y="196" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">is refused AT COMPILE TIME</text>`)
  parts.push(`<text x="50" y="222" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the compiler checks the type — no tool needed</text>`)
  parts.push(`<rect x="400" y="48" width="350" height="210" rx="10" fill="none" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="575" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">marker annotation — @LedCapable</text>`)
  parts.push(`<text x="420" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">@interface LedCapable { }</text>`)
  parts.push(`<text x="420" y="128" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a tool that reads the plate:</text>`)
  parts.push(`<text x="420" y="152" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">Guide.class.isAnnotationPresent(</text>`)
  parts.push(`<text x="440" y="172" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">LedCapable.class)</text>`)
  parts.push(`<text x="420" y="196" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">is answered AT RUN TIME — true on Guide</text>`)
  parts.push(`<text x="420" y="222" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the tool reads the metadata — no type involved</text>`)
  parts.push(`<rect x="24" y="270" width="732" height="52" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="390" y="292" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the interface defines a TYPE the compiler checks · the annotation marks METADATA the tools read</text>`)
  parts.push(`<text x="390" y="312" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">both keep their jobs — each where its check happens</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks53c: Block[] = [
  {
    kind: 'heading',
    text: 'Retention, targets and the craft close',
  },
  {
    kind: 'para',
    text: 'The first closing question is survival. Where does the plate live, and for how long? The compiler is the plate’s first reader. But it need not be the last. And the language lets the declaration choose. There are exactly three levels — the retention census. **SOURCE**: the plate is discarded after the compile. The compiler checks it, then throws it away. Nothing of it rides into the class file. **CLASS**: the plate is written into the class file but is invisible to reflection. And this — surprisingly — is the default that applies when the declaration says nothing. **RUNTIME**: the plate stays readable in the running program. That is the only shelf the reflection eye can read. In five-year-old words: three shelves. A note thrown away after checking (SOURCE). A note locked in a box the eye cannot open (CLASS). A note left out on the table (RUNTIME). Three shelves. One eye. And the eye reads the third shelf only.',
  },
  {
    kind: 'figure',
    caption: 'The retention ladder. Three shelves — SOURCE, where @Override lives, discarded once the compiler has checked it; CLASS, the rare default, in the class file but invisible to reflection; and RUNTIME, where @LedCapable(maxSeats = 24) lives, readable by the tools. The reflection eye reads only the RUNTIME shelf: the CLASS shelf is blocked to it, and the SOURCE shelf is empty by the time any tool runs.',
    svg: jav53RetentionSvg(),
  },
  {
    kind: 'para',
    text: 'Place the witnesses. @Override is SOURCE retention. Exactly right — because only the compiler ever needs it. The check happens. The plate is discarded. The class file carries no trace of it. The club’s LedCapable must be RUNTIME retention. The roster tool reads it at run time, by reflection, while the board is being built. Now the CLASS shelf — the default — is the trap. It sounds like it ought to work. The plate is in the class file, after all. And still the eye reads nothing from it. A plate nobody can read is a spell with the meaning left out. That is why the meta-annotation is not optional decoration for any tool-read annotation.',
  },
  {
    kind: 'algorithm',
    title: 'The declaration, meta-annotated — the tool-readable form',
    lines: [
      { code: '@Retention(RetentionPolicy.RUNTIME)', note: 'the plate survives into the running program — the eye can read it' },
      { code: '@Target(ElementType.TYPE)', note: 'the plate may land on type declarations only' },
      { code: 'public @interface LedCapable {', note: 'the same pinned declaration' },
      { code: '  int maxSeats() default 24;', note: 'the element — default 24, the standing seat ceiling' },
      { code: '}', note: 'the full form a tool-readable plate needs' },
    ],
    note: 'The two annotations on the annotation are meta-annotations — annotations on an annotation type declaration, read by the compiler itself as it checks the declaration and every future use. They are the declaration’s own wiring: retention says where the plate lives, target says where it may land.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Meta-annotation',
        def: 'An annotation on an annotation type declaration — @Retention and @Target are the two this lesson uses. Read by the compiler as it checks the declaration and every future use of the plate.',
      },
      {
        term: 'Retention policy',
        def: 'The survival level of a plate: SOURCE (discarded after the compile — @Override), CLASS (in the class file, invisible to reflection — the rare default) or RUNTIME (readable by the tools — @LedCapable). Chosen with the @Retention meta-annotation.',
      },
      {
        term: 'ElementType',
        def: 'The enumeration of landing places an annotation may mark — METHOD, TYPE, FIELD and PARAMETER among them. Named in the @Target meta-annotation; a use outside the named places is a compile error.',
      },
      {
        term: 'Marker interface',
        def: 'An interface with no methods that marks implementors as having a property — Serializable is the standing example. It defines a type, so the compiler checks it; a marker annotation defines metadata, so the tools read it.',
      },
      {
        term: 'Serializable',
        def: 'The standard library’s standing marker interface: no methods, a pure mark, declaring that instances may be written to an object stream. Because it is a type, the compiler can check it wherever a parameter demands it.',
      },
    ],
  },
  {
    kind: 'table',
    caption: 'The retention census — three levels, one eye: reflection reads RUNTIME plates only.',
    head: ['Level', 'Where the plate lives', 'Who can read it', 'The pinned witness'],
    rows: [
      ['SOURCE', 'nowhere, after the compile — discarded once checked', 'the compiler, and nobody after it', '@Override — nothing of it rides into the class file'],
      ['CLASS', 'inside the class file', 'nobody by reflection — invisible to the eye', 'the rare default, when the declaration says nothing'],
      ['RUNTIME', 'the class file, live in the running program', 'the tools, by reflection', '@LedCapable — the roster tool’s shelf'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The forgotten @Retention — the annotation era’s own silent failure',
    text: 'Declare LedCapable without @Retention(RetentionPolicy.RUNTIME), and it lands on the CLASS shelf — the default. Watch the sad little story unfold. The source plainly carries the plate. The class file quietly contains it. And the roster tool’s isAnnotationPresent answers false anyway — because the eye reads only RUNTIME plates. The board prints nothing. No error is raised. The season’s leader list is silently empty. It is the re-spelled leadKalsubai, reborn in the annotation era, with the same silence and the same missing line. So here is the standing rule: every tool-read plate carries @Retention(RetentionPolicy.RUNTIME). Make it a reflex. Write it before the element is.',
  },
  {
    kind: 'para',
    text: 'The second census is about landing places. @Target({ElementType.METHOD, ElementType.TYPE}) — braces and all, a set of values from the ElementType enumeration — names the declarations a given annotation may mark. In this form: methods and types. Fields and parameters are among the other values. Now the important part. The misplaced use is a compile error, not a warning. An annotation whose target says types, used on a field, does not compile at all. And @Override, whose target is methods alone, does not compile on a class. This is the guard the naming convention never had. The old lead- spelling could be pasted onto any name anywhere — a class, a field, a parameter. The convention could refuse none of it. The plate is confined to its named places. And the compiler polices the border.',
  },
  {
    kind: 'list',
    items: [
      'ElementType.METHOD — the annotation may mark method declarations.',
      'ElementType.TYPE — classes and interfaces.',
      'ElementType.FIELD — the fields.',
      'ElementType.PARAMETER — the method parameters.',
      'The misplaced use is a compile error — @Override on a class does not compile.',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA/OCP lens on the wiring layer',
    text: 'Three registers drill this lesson. The retention census: which level is the default (CLASS)? Which do the reflection tools read (RUNTIME)? Where does @Override sit (SOURCE — discarded after the compile)? The @Override recognition: which annotations are standard, what each verifies, and the equals-typo trap item 40 prices. The targets trivia: the ElementType values, the braces form @Target({ElementType.METHOD, ElementType.TYPE}), and the misplaced use as a compile error rather than a warning. The exam phrasings rotate every season. Those verdicts do not.',
  },
  {
    kind: 'para',
    text: 'The craft closes with three verdicts. All three come from Effective Java’s chapter on enums and annotations. Item 39: prefer annotations to naming patterns. That is the verdict this whole lesson priced. Recall the convention’s three failures: the silent typo, the unconfined placement, the valueless mark. Each one is answered by the plate. A misspelled use does not compile. A misplaced use does not compile. And the element carries the value the spelling never could. The typo either compiles on the right class, or does not. There is no third outcome. And that absence of a third outcome is the entire item.',
  },
  {
    kind: 'para',
    text: 'Item 40: consistently use @Override. The ch. 4 lesson cashed this into law. Price it at the check-in desk. Divya is wiring the roster’s equality. She writes public boolean equals(Member other), and believes she has overridden equals. Can you spot the slip? She has overloaded it — the parameter type differs. So the inherited equals, which compares references, is what the set actually calls. Now drop the five roster objects plus one duplicate Divya record into a set of Member. It counts 6, not 5. Write @Override above her signature, and the compiler refuses it on the spot: the method does not override or implement a supertype method. The annotation costs one line. It catches the bug at the desk, before the season. That is the ch. 4 law, now with its verdict number on it.',
  },
  {
    kind: 'para',
    text: 'Item 41: use marker interfaces to define types. This is the verdict that keeps two tools in their jobs. A **marker interface** is an interface with no methods. It marks a class as having a property. The standard library’s Serializable is the standing example. Because it is a type, the compiler can check it. A method whose parameter is Serializable refuses an unmarked argument at compile time. In five-year-old words: a marker interface is a badge the teacher can check at the door. A marker annotation is a note inside your bag that only a special reader can find. A marker annotation is metadata, not a type. No compile-time check. But it is readable at run time by the tools. And it can land on methods, fields and parameters — places where no interface could ever go. The rule of thumb is one question. Will you write methods that accept only the marked objects? Then choose the marker interface — the type is the check. Must the mark land where no interface can, or ride an annotation-driven framework? Then choose the annotation. Both keep their jobs. Neither retired the other. And the verdict exists precisely to refuse the claim that one did.',
  },
  {
    kind: 'algorithm',
    title: 'The item 40 law at the check-in desk — the slip refused',
    lines: [
      { code: '// the slip: an overload, not an override — and @Override refuses it', note: 'item 40, priced at the desk' },
      { code: '@Override public boolean equals(Member other) { /* … */ }', note: 'compile error — does not override or implement a supertype method' },
      { code: '// the craft: the true override', note: '' },
      { code: '@Override public boolean equals(Object o) { /* super.equals first, then the fields */ }', note: 'compiles — the set then counts 5, refusing the duplicate' },
    ],
    note: 'The desk’s arithmetic prices the slip: with the overload, the set calls the inherited reference-equality and counts 6 — the five members plus the duplicate record; with the true override, the duplicate is recognised and refused, and the count is 5. One annotation line stands between the two counts.',
  },
  {
    kind: 'table',
    caption: 'The craft close — Effective Java’s three verdicts on the wiring layer, priced on the club’s own witnesses.',
    head: ['Verdict', 'The rule', 'The club’s witness'],
    rows: [
      ['Item 39 — prefer annotations to naming patterns', 'the typo either compiles on the right class or does not; the mark is confined and carries values', 'the re-spelled line failed silently; a misspelled @LedCapalbe does not compile at all'],
      ['Item 40 — consistently use @Override', 'every override carries the annotation; the typo becomes a compile error', 'the equals(Member) overload refused at the desk — the set counts 5, not 6'],
      ['Item 41 — marker interfaces define types', 'the interface is a compiler-checked type; the annotation is tool-read metadata', 'Serializable refuses the unmarked argument at compile time; the plate is read at run time'],
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Before the plates',
    text: 'The naming pattern is not a straw man. It was the industry’s working default for years. The early JUnit asked its users to spell test methods test-something. And a typo there meant a test that silently never ran — with a false sense of security to follow. Then annotations arrived. The testing world adopted them, and the test mark became a plate that a runner reads. That is the exact shape of this lesson’s leader-board tool, at industrial width. The wider world paid the same tuition the club paid on its own board. The plates are the refund.',
  },
  {
    kind: 'para',
    text: 'Where does this layer go next? We name them as doorsteps only — the wiring this lesson teaches, at industrial width. The test framework JUnit marks test methods with @Test. Its runner reads the plates and invokes the marked methods. That is the leader-board tool’s exact shape. The persistence world marks classes @Entity and @Table. Its tools map the marked classes onto database tables by their plates. Spring marks its building blocks with the @Component family. The container discovers the marked classes and wires them together. That is annotation-driven wiring as the whole architecture of a program. None of these is taught here. Each is a doorstep. And every one of them is a plate, a target census and a RUNTIME read — exactly as this lesson built them.',
  },
  {
    kind: 'list',
    items: [
      'JUnit’s @Test — the runner invokes the marked methods: the leader-board tool’s exact shape.',
      'The persistence world’s @Entity and @Table — the tools map marked classes onto tables.',
      'Spring’s @Component family — the container discovers the marked classes and wires them together.',
    ],
  },
  {
    kind: 'para',
    text: 'The unit closes as it opened — on the club’s season. Lesson 5.1 priced the failure doors: the hierarchy, the checked refusal, the honest mean of the ratings census. Lesson 5.2 priced the resource discipline: the roster file, the streams, the reverse close order. And this lesson priced the wiring: the plates, the eye, the census of survival and landing places. The next stop is the unit’s review, where the three lessons are recited together. Beyond it waits chapter 6 — the collections and streams, where the annotated, wired club meets the shelves that will hold it. The naming convention of the founding season is retired, marked @Deprecated in spirit. The plate of 2026 is wired. And the roster now answers its own questions — in one line, to any tool that asks. You built that. Really.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The old roster carried three methods spelled lead-something: leadKalsubai, leadRajgad and leadCleanup. What is the honest census? And what does the old scan report?',
        options: [
          'Three lead duties — the spelling is the meaning, so all three count and the scan reports three honestly.',
          'One lead duty — only the Kalsubai line is true leading; the other two are support work.',
          'None — a naming convention marks nothing, so no method counts and the scan reports zero.',
          'Two lead duties — leadKalsubai and leadRajgad — and the scan, reading meanings rather than names, also reports two.',
          'Two lead duties — leadKalsubai and leadRajgad lead treks, leadCleanup is housekeeping. Yet the scan reports three, because it counts spellings, not meanings.',
        ],
        answer: 4,
        explain: 'Option 4 is the pinned census: two true intents, one housekeeping liar, and a scan that over-reports at three — because it kept every name starting with lead. Option 0 is the convention’s own lie. Spelling is not meaning. That is the whole defect. Option 1 wrongly demotes leadRajgad, a true lead of the Rajgad fort trek. Option 2 over-corrects — a convention does mark; it just marks unreliably. The scan reported three, not zero. Option 3 invents a scan that reads meanings. The old tool read names only — and that is precisely why it lied.',
      },
      {
        q: 'The roster tool must read @LedCapable plates at run time, by reflection. Which retention must the declaration carry? And what happens if the meta-annotation is left off entirely?',
        options: [
          'SOURCE — the compiler keeps the plate alive and hands it to the tool for later reading.',
          'CLASS — the default, and the reflection eye reads CLASS plates without trouble.',
          'RUNTIME — the correct choice, and the default too, so leaving the meta-annotation off changes nothing.',
          'RUNTIME — the plate stays readable in the running program; left off, the rare CLASS default applies and reflection sees nothing.',
          'Any of the three — isAnnotationPresent reads SOURCE, CLASS and RUNTIME plates alike.',
        ],
        answer: 3,
        explain: 'Option 3 is the law. RUNTIME is the only shelf the reflection eye reads. And the silent default is CLASS — present in the class file, invisible to reflection, so the tool answers false. Option 0 confuses checking with survival. SOURCE plates are discarded after the compile, exactly as @Override’s are. Option 1 is the trap itself. CLASS is indeed the default — but the eye cannot read it. Option 2 is half right and fatally wrong: RUNTIME is correct, the default is not. Option 4 invents an eye it does not have. isAnnotationPresent answers false for everything below RUNTIME.',
      },
      {
        q: '@LedCapable(maxSeats = 24) sits on class Guide. The ordinary Trekker carries no plate. Predict the three verdicts of the wiring walk.',
        options: [
          'Guide answers true; Trekker answers true as well, since both are roster members; the read answers 24.',
          'Guide answers true; Trekker answers false; and getAnnotation on Trekker throws an exception for the missing plate.',
          'Guide answers true; Trekker answers false; and the full read on the Guide type — the plate, then its maxSeats element — answers 24.',
          'Guide answers false, because the plate belongs on a method; Trekker answers false; and the read answers 24 only by the default.',
          'Guide answers true; Trekker answers false; and led.maxSeats() answers 0, because maxSeats is a field the tool reads, not an element.',
        ],
        answer: 2,
        explain: 'Option 2 is the pinned walk: presence true on Guide, false on Trekker, and the value 24 read off the plate instance in one line. Option 0 invents membership-based wiring. The probe asks the Class object — and the Trekker type carries no plate. Option 1 mistakes the null return. getAnnotation hands back a reference to nothing, never an exception. The craft is ask first, read second. Option 3 misplaces the plate. It rides the type declaration — exactly what @Target(ElementType.TYPE) confines. Option 4 misreads the element. maxSeats() is a method-like element with default 24, not a field — and no path answers 0.',
      },
      {
        q: 'Which declaration creates the club’s annotation type, so that maxSeats carries the standing default 24?',
        options: [
          '@interface LedCapable { int maxSeats() default 24; }',
          'interface LedCapable { int maxSeats() default 24; }',
          '@class LedCapable { int maxSeats() = 24; }',
          '@interface LedCapable { int maxSeats = 24; }',
          'annotation LedCapable { int maxSeats() default 24; }',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned form. The @ on interface declares an annotation type. The element is method-like — int maxSeats() — with a default clause supplying 24 whenever a use omits it. Option 1 drops the @. It then declares an ordinary interface, where the line is not even legal — there, default marks default methods, not element fallbacks. Option 2 invents an @class keyword that does not exist. Option 3 writes a field-shaped constant. Annotation types declare elements, not fields — and it is the element maxSeats() that a use fills. Option 4 invents an annotation keyword. The language has none. The @interface pair is the whole trick.',
      },
      {
        q: 'Following the Effective Java verdict on markers: when is a marker INTERFACE the right choice over a marker annotation?',
        options: [
          'When the mark must also land on methods and fields — interfaces travel to every landing place.',
          'When you will write methods that accept only the marked objects — the marker becomes a parameter type the compiler checks, as Serializable does.',
          'When the mark must carry values, such as a seat ceiling of 24.',
          'When the tools must read the mark at run time by reflection.',
          'Never — marker annotations replaced marker interfaces when annotations arrived.',
        ],
        answer: 1,
        explain: 'Option 1 is the item 41 rule. A marker interface defines a type. So a parameter of that type refuses unmarked arguments at compile time — Serializable’s own trick. Option 0 reverses the strengths. Only classes and interfaces can implement an interface — so marks that must land on methods or fields force an annotation. Option 2 reverses the mechanism. Values live in annotation elements, and interfaces carry none. Option 3 names the annotation’s own strength. The RUNTIME read is exactly what an interface cannot give a tool. Option 4 is the claim the verdict exists to refuse. Both keep their jobs — each where its check happens: the compiler’s desk for the type, the tool’s eye for the metadata.',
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
            q: 'The naming-pattern census, recited. The old DutyBoard carried three methods spelled lead-something: leadKalsubai, leadRajgad, leadCleanup. State the honest census. Name the liar. And explain why the re-spelled leadKalsubai — one s short — failed without a single complaint.',
            solution: [
              'Take the three spellings as the pins hold them: leadKalsubai, leadRajgad and leadCleanup. Every one of them is a hit for the old scan, which kept names starting with lead.',
              'So, the honest census is two. leadKalsubai leads the Kalsubai day trek — the 500-rupee seat of 5.1’s refund walk. leadRajgad leads the Rajgad fort trek. Both are true intents.',
              'Now, name the liar. leadCleanup is the litter patrol — housekeeping, honest work, and no kind of leading. The scan counts it all the same. So the board over-reports by exactly one lie, $3 - 2 = 1$.',
              'Check the typo lane. The re-spelled leadKalsubai matches nothing, because a misspelled name simply is not the pattern. No error. No warning. And the Kalsubai leader line vanishes from the board.',
              'Hence the two failures every naming pattern carries. It over-counts meanings it cannot read. And it fails silently on the spellings it cannot match. Neither failure says a word.',
            ],
            answer: '3 spelled, 2 meant — leadCleanup is the liar; the re-spelled line failed silently because a misspelled name just is not the pattern, and no tool ever complains.',
          },
          {
            q: 'The declaration, token by token. Write the club’s annotation type in the bare pinned form. Then write the meta-annotated form a tool-readable plate needs. Say what the @ does, what shape an element has, and what the default 24 means for a bare use.',
            solution: [
              'Take the bare form: @interface LedCapable { int maxSeats() default 24; } — one annotation type, one element, one default.',
              'So, the @ before interface declares an annotation type — a mark to be applied to declarations, never implemented as a contract. It files as LedCapable.java and compiles to LedCapable.class — the ch. 1 census riding unchanged.',
              'Now, the element. int maxSeats() looks exactly like a method with no parameters and no body — a value slot the use may fill. default 24 is what answers when the use does not fill it: the standing seat ceiling the 4.2 contract census pinned.',
              'Check the bare use. @LedCapable alone on a class is legal. The reader still calls led.maxSeats() and hears 24 — the default fills every omission.',
              'Hence the tool-readable form. Add @Retention(RetentionPolicy.RUNTIME), so the plate survives into the running program. And add @Target(ElementType.TYPE), so it may land on types only.',
            ],
            answer: '@interface LedCapable { int maxSeats() default 24; } — the @ declares the annotation type, the element is method-like, and the default 24 answers every bare use; RUNTIME retention and a TYPE target make the plate tool-readable.',
            figures: [
              {
                caption: 'The declaration plate — the @interface form, the method-like element with its default 24, and the two use registers beside it.',
                svg: jav53DeclSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The wiring walk. The plate @LedCapable(maxSeats = 24) sits on class Guide; the ordinary Trekker carries no plate. Predict isAnnotationPresent on both classes. Say what getAnnotation returns on each, and the value led.maxSeats() answers. And say what changes if the use had been the bare @LedCapable.',
            solution: [
              'Take the two types as marked. Guide carries the plate on its type declaration. The Trekker type carries none — its contracts, by the 4.2 census, are Refundable only.',
              'So, probe both types. The isAnnotationPresent read answers true on Guide — the plate is there. It answers false on Trekker, which never carried one.',
              'Now, read both. getAnnotation returns the LedCapable plate instance on Guide. It returns null on Trekker — a reference to nothing, never an exception. So the tool asks first and reads second.',
              'Check the value. The getAnnotation read on Guide hands back the plate. Asking it maxSeats() answers 24 — the wiring layer in one line, the value the use spelled.',
              'Hence the bare use changes nothing the tool can see. @LedCapable alone still reads 24, because the default fills the omission. Spelling the element out was documentation, not difference.',
            ],
            answer: 'Guide true, Trekker false; the plate instance versus null; led.maxSeats() answers 24 — and the bare use answers the same 24 by its default.',
          },
          {
            q: 'The retention census. Name the three levels. Place @Override and the club’s LedCapable on their shelves. And say exactly what the roster tool reads if the LedCapable declaration forgets @Retention(RetentionPolicy.RUNTIME) altogether.',
            solution: [
              'Take the census: three levels — SOURCE, CLASS and RUNTIME — and one eye, reflection, which reads RUNTIME plates only.',
              'So, place the first witness. @Override is SOURCE. The compiler checks the override and throws the plate away. Nothing of it rides into the class file.',
              'Now, place the second. LedCapable must be RUNTIME. The roster tool reads it at run time, while building the board. So its declaration carries @Retention(RetentionPolicy.RUNTIME).',
              'Check the forgotten meta-annotation. The silent default is CLASS. The plate is written into the class file yet stays invisible to reflection. So isAnnotationPresent answers false — even though the source plainly carries the plate.',
              'Hence the standing law for every tool-read plate: @Retention(RetentionPolicy.RUNTIME), written as a reflex. The annotation era’s own silent failure is the default shelf.',
            ],
            answer: 'SOURCE — @Override, discarded after the compile; CLASS — the unseen default; RUNTIME — LedCapable, the tool’s shelf; forgotten, the declaration lands on CLASS and the tool reads nothing.',
          },
          {
            q: 'The targets census. A new club annotation is declared @Target({ElementType.METHOD, ElementType.TYPE}). List the places it may and may not land. Predict the compiler’s verdict on a misplaced field use. And say what the old naming convention could ever have refused.',
            solution: [
              'Take the census from the braces. The annotation may mark method declarations and type declarations — the two ElementTypes named in the set.',
              'So, it may not land on fields or parameters. Those landing places have values of their own — ElementType.FIELD, ElementType.PARAMETER — and neither is in this set.',
              'Now, the misplaced use. The annotation on a field declaration is a compile error, refused on the spot. The guard is the compiler’s. And it is an error, not a warning.',
              'Check the convention’s verdict. The old naming pattern could refuse nothing. The lead- spelling could be pasted onto any name anywhere. And no tool ever said no.',
              'Hence the trade the plate makes good: confinement. The same mechanism that refuses the typo refuses the misplacement. Both refusals happen at compile time.',
            ],
            answer: 'Methods and types — yes; fields and parameters — no, a compile error; and the convention, having no compiler behind it, could never refuse anything.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The item 40 law, priced at the check-in desk. Divya writes public boolean equals(Member other) for the roster, and believes she has overridden equals. The desk drops the five roster objects plus one duplicate Divya record into a set of Member. Predict the set’s size with her slip, and with a true override. And say exactly how @Override catches the slip.',
            solution: [
              'Take the two signatures. equals(Member other) is a new signature — an overload. The inherited equals takes an Object. The slip never touches the inherited method.',
              'So, with the slip the set calls the inherited equals, which compares references. The duplicate Divya record is a distinct object. Nothing is refused. The set counts 6 — five members plus one duplicate.',
              'Now, with a true override — equals(Object o), calling super.equals first and then the fields, the ch. 4 craft — the duplicate is recognised as equal and refused. The set counts 5, the roster census.',
              'Check the annotation. Write @Override above her slipped signature, and the compiler refuses it: the method does not override or implement a supertype method. A compile error at the desk — not a wrong count in the season.',
              'Hence the item 40 law: every override carries @Override. The annotation is one line. And it is the only line standing between 5 and 6.',
            ],
            answer: '6 with the slip — the inherited reference-equality refuses nothing; 5 with the true override; and @Override turns the slip into a compile error on the spot.',
          },
          {
            q: 'The item 41 verdict, priced at the archive desk. The club wants one door that accepts only member sheets marked storable, and one tool that discovers lead-capable classes at run time. Choose marker interface or marker annotation for each. Justify with where each check happens. And name the standard library’s standing marker-interface witness.',
            solution: [
              'Take the archive door. It is a method that accepts only marked objects. The mark belongs on the type — because the check belongs to the compiler.',
              'So, choose the marker interface for the door. A parameter of the marker type refuses every unmarked sheet at compile time. Serializable is the standard library’s standing witness of exactly this trick.',
              'Now, take the wiring tool. It must discover classes at run time, by reflection. The check belongs to the eye — so the mark must be readable where the eye reads.',
              'So, choose the annotation with RUNTIME retention for the tool. It is a plate on the type, read by isAnnotationPresent and getAnnotation — metadata the tool reads, never a type the compiler checks.',
              'Check the division of labour. The interface defines a type the compiler checks. The annotation marks metadata the tools read. That is item 41’s both-keep-their-jobs verdict, priced on the club’s two desks.',
              'Hence the rule of thumb the verdict leaves behind. Will you write methods that accept only the marked objects? Reach for the interface. Must the mark reach where no interface can? Reach for the plate.',
            ],
            answer: 'The archive door takes a marker interface — a compiler-checked type, as Serializable witnesses; the discovery tool takes a RUNTIME annotation — tool-read metadata; both keep their jobs.',
            figures: [
              {
                caption: 'The marker interface versus the marker annotation — Serializable’s compile-time type check beside the plate’s run-time read.',
                svg: jav53MarkerSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 5R part part-jav5R-a.ts
// ---------------------------------------------------------------------------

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
    text: 'The Unit Census — Four Lessons, One Trail',
  },
  {
    kind: 'para',
    text: 'Unit 5 is complete. Three content lessons plus this review make four. Together they answer the one question the first four chapters kept postponing. What is that question? What happens when the trip goes wrong. Meet the club once more. The Sahyadri Trek Club of Pune was founded in 2016, and it is deep in its 2026 club year. Its roster has five members — Asha, Bala, Chetan, Divya and Esha — with annual fees from 1,800 to 2,400 rupees. They have walked three trails, priced 500, 450 and 400. And every chapter until now assumed the paperwork went through. Chapter 5 stopped assuming. Lesson 5.1 opened the failure doors. Lesson 5.2 opened the resource discipline. Lesson 5.3 opened the wiring layer. This review ties the three into one arc. It recites the census, it drills the exam craft, and it ends at the doorstep of chapter 6.',
  },
  {
    kind: 'para',
    text: 'The review runs in four moves, and the order is the pedagogy. First, the census. Every lesson is recited with its pinned witnesses — the specific numbers the unit verified. Anything unfamiliar is flagged for a re-read before the trail continues. Second, the concept map. The three seats are drawn as stations on one trail, then walked edge by edge. Why edge by edge? Because the connections are the curriculum. The throw feeds the hierarchy. The hierarchy decides the verdict. The verdict meets the resource. The resource meets the metadata. Third, the exam craft. The three question shapes this unit is tested by — predict-the-compile, find-the-bug and recognition trivia — each drilled with a worked chain. Fourth, the plan and the doorstep. A five-day schedule makes the unit permanent. And the census of chapter 6 waits on the other side. Read with a pencil. Every number below is one you have already met.',
  },
  {
    kind: 'para',
    text: 'Lesson 5.1 owned the failure doors. It began where every honest failure lesson begins: at the family tree of failures. Java keeps one tree for everything that can go wrong. **Throwable** — the tree’s root, the ancestor of every failure — sits at the top. Four names matter in it. Throwable splits into Error and Exception. Exception splits again into RuntimeException and the checked rest. The verdict follows the branch. Error and RuntimeException are **unchecked** — trusted: the compiler never demands a handler. Every other Exception is **checked** — policed: catch or declare is the law. The club priced both branches with classes of its own. class RefundDeniedException extends Exception is the checked door. It marks a recoverable condition — the member can rebook. class RatingBugException extends RuntimeException is the unchecked door. It marks a programming error whose fix is code, not a handler. That pair is the unit’s first emblem. The concept map at this section’s end draws it whole.',
  },
  {
    kind: 'para',
    text: 'The refund walk put rupees on the verdict. Look at the header: public int refund(int daysBefore) throws RefundDeniedException. It advertises the failure door right beside the return type — chapter 4’s Refundable default refundPercent cashed into the walk. Now watch a Kalsubai seat priced 500. The walk runs three windows. 8 days before departure returns 100 percent — 500 back. 3 days returns 50 percent — 250 back. And the day of departure, 0 days, is REFUSED. RefundDeniedException thrown. The van leaves. The seat is released. No rupees back. Across the two paying windows the walk refunds $500 + 250 = 750$. The refusal window refunds nothing at all. The unchecked branch earned its own witness in the ratings census. Five guide ratings {4, 5, 4, 5, 3} sum to 21, and the honest mean is $21 / 5 = 4.2$. Then comes the walk that asks for index 5 in a length-5 array. The compiler waves it through. The run time answers ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5. Your fault, the lesson said. The test was yours to write.',
  },
  {
    kind: 'para',
    text: 'The craft close priced the handling itself. First, the multi-catch. It looks like this: catch (RefundDeniedException | RatingBugException e). One handler for two unrelated types. And mind the pipe: the pipe is never a hierarchy. The two arms are peers, not parent and child. Then the chaining witness: new RefundDeniedException("seat 500 lost: the van is full", cause). It wraps the layered story, so getCause() can tell it back. Message and cause travel together, like a note pinned to its reason. And the Effective Java verdicts gave the seat its law table — five items deep, recited in the table below. Item 77 deserves its own sentence even before the table. Never ignore. The empty catch block is the loudest silent failure in the language, and the exam craft below plants it as a find-the-bug on purpose.',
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
    text: 'Lesson 5.2 owned the resource discipline. It began with the roster graduating to a file. roster.txt carries 5 lines, one per member. Here they are: Asha 34 Pune G 2400, Bala 28 Nashik T 1800, Chetan 41 Pune M 2000, Divya 25 Delhi T 1800, Esha 31 Delhi G 2400. The read-back census holds. The five fees sum to 10,400, and the honest mean is 2,080 — the chapter 3 pin riding the file unchanged. Nothing was lost in the move. Then the IO door census counted the ways in. The byte doors — InputStream and OutputStream — carry raw 8-bit streams, for the binary world. The character doors — Reader and Writer — carry text, with the charset applied. Two families, each with an input root and an output root: 2 × 2 = 4 abstract roots in all. Above the doors sits the verdict that disciplines every one of them. IOException is checked, so every file door declares it. And FileNotFoundException is its subclass — a missing roster.txt is caught by its own arm first.',
  },
  {
    kind: 'equation',
    latex: '(2400 + 1800 + 2000 + 1800 + 2400) / 5 = 2080',
    note: 'The fee census rides the file: the five lines of roster.txt carry the five fees chapter 3 totalled, the sum is the same 10,400, and the honest mean is 2,080 — a file changes where the facts live, not what they add up to.',
  },
  {
    kind: 'para',
    text: 'The old way was priced honestly before the new way was trusted. The old form is try { open } finally { close }. It fails three ways. The close can be forgotten — that is the leak. The close itself can throw, masking the original failure. And two resources demand two nested try blocks, one finally per door. The try-with-resources form answers all three at once. try (var in = new Scanner(Path.of("roster.txt"))) declares the resource in the header, and the close is called automatically — even on exception — in the reverse of creation. So resources opened A, B, C close C, B, A. The last-opened is released first. The **suppressed exception** — a second failure riding quietly alongside the first — is the form’s quiet masterpiece. Watch the timing. The body throws the primary. A close throws too. Does the close’s exception replace the primary? No. Does it vanish? No. It rides alongside as suppressed — carried by ex.getSuppressed()[0], not lost, not the primary. And the modern short doors kept the whole discipline in one line each. Files.readString reads the whole file as one String. Files.writeString writes it back. Files.lines streams it lazily — the chapter 6 doorstep, already streaming.',
  },
  {
    kind: 'para',
    text: 'Lesson 5.3 owned the wiring layer. And it began with a lie. The old roster answered "who may lead a trip?" with a naming convention. The rule said: any method spelled lead-something means lead-capable. And the convention lied. The roster carried 3 methods spelled lead-something — leadKalsubai, leadRajgad and leadCleanup. But only 2 meant it. Why? Because leadCleanup is housekeeping, not leading. Can a convention check itself? It cannot. A typo simply falls outside the pattern, and the failure is silent. The standing census showed what real checking looks like. @Override — the typo-catcher, cashed from chapter 4. @FunctionalInterface — the one-abstract-method verifier, from 4.2. @SuppressWarnings — the raw-type silencer, from 4.3. @Deprecated — the sunset marker, warning at every use. That makes four standing annotations. Each does work a naming pattern cannot do. Each turns a hope into a check. That is the whole trick of this seat, and it is a good one.',
  },
  {
    kind: 'para',
    text: 'The club then declared its own. @interface LedCapable { int maxSeats() default 24; } is an annotation type. It is declared like an interface, but with an @, and its elements look like methods with defaults. The use @LedCapable(maxSeats = 24) lands on class Guide — the subtype that Asha and Esha carry. The wiring is **reflection** — a program reading its own plates at run time. Watch it work. Guide.class.isAnnotationPresent(LedCapable.class) answers true. The ordinary Trekker answers false. And LedCapable led = Guide.class.getAnnotation(LedCapable.class); led.maxSeats() == 24 — the wiring layer in one line. But can the wiring even see the metadata? The retention census decides. Three levels. SOURCE, discarded after the compile. CLASS, in the .class file but invisible to reflection — the rare default. RUNTIME, readable by the tools. @Override sits on the first shelf; @LedCapable sits on the third. The targets census decides where an annotation may land: @Target({ElementType.METHOD, ElementType.TYPE}). A misplaced use is a compile error, not a warning. The seat closed on the Effective Java verdicts. Item 39: prefer annotations to naming patterns. Item 40: consistently use @Override. Item 41: marker interfaces and annotations both keep their jobs — Serializable defines a type the compiler checks, while an annotation carries metadata the tools read. The ecosystem doorsteps were named, not taught: JUnit’s @Test, the persistence world’s @Entity and @Table, Spring’s @Component family.',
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
        def: 'The counted retelling of a whole unit, lesson by lesson. Here it is 3 content seats plus this review, on the arc failure doors → resource discipline → wiring layer.',
      },
      {
        term: 'catch-or-declare',
        def: 'The compiler’s rule for checked exceptions. An unhandled checked type is a compile error. So the calling method must do one of two things: catch it in a handler, or declare it in its own throws clause. Two ways out. The gate demands one.',
      },
      {
        term: 'try-with-resources',
        def: 'The form that declares the resource right in the try header — try (var in = new Scanner(Path.of("roster.txt"))). The close is then called automatically, even on exception, in the reverse of creation. The header remembers, so you cannot forget.',
      },
      {
        term: 'suppressed exception',
        def: 'The exception a close throws while a primary is already in flight. It rides alongside the primary, read back through getSuppressed()[0] — not lost, not the primary. A quiet passenger, never the driver.',
      },
      {
        term: 'retention',
        def: 'How long an annotation survives. SOURCE is discarded after the compile. CLASS rides in the .class file, invisible to reflection. RUNTIME stays readable by the tools. Three shelves, one question: who can still read it?',
      },
      {
        term: 'naming-pattern lie',
        def: 'A convention that says one thing and means another. The old roster spelled 3 methods lead-something. Only 2 marked true intent. leadCleanup is housekeeping, not leading.',
      },
      {
        term: 'reflection read',
        def: 'The wiring layer’s act. isAnnotationPresent asks whether a class carries a RUNTIME-retained annotation. getAnnotation fetches it, so its elements can be read.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'A trip goes wrong through named doors. The throw names the failure. The resource header names the door that must close. The annotation names the intent a tool can read. And each door has its own police. The compiler polices the first. The header polices the second. Retention polices the third. So ask of every failure in your program: which door did it leave by? Name the door, and the right handling follows. Chapter 6 then asks what the survivors are carried in. Keep this sentence close. It is the whole unit in your pocket.',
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
    text: 'Reciting a census is not knowing it. Beware three temptations. Temptation one: nodding at catch-or-declare without seeing the gate. The compiler judges the thrown TYPE. So the dangerous-looking index walk compiles, while the innocent-looking read call refuses. Temptation two: calling try-with-resources syntax sugar. It is not sugar. The automatic close and the suppressed rider are new semantics, and the close order reverses with the open order. Temptation three: treating annotations as comments. They are not comments. A RUNTIME-retained annotation is read by reflection at run time — while the misspelled convention it replaced failed silently. Every one of these collapses an active law into a slogan. And the exam tests the law, not the slogan.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the journey, station by station',
    steps: [
      'Take the journey as a trek. Three stations, one trail — the club’s own way of walking. Retell it without looking back at the lessons. What did the unit promise? And what did each station pin?',
      'So, station one is the failure doors (5.1). The trip goes wrong, and the wrong gets a name: Throwable → Error + Exception, with Exception splitting into RuntimeException and the checked rest. RefundDeniedException rode the checked branch. So: catch or declare. And it refused the day-of-departure refund on a Kalsubai seat priced 500 — the walk paying 500 at 8 days, 250 at 3 days, nothing at 0. RatingBugException rode the unchecked branch. There the ratings census {4, 5, 4, 5, 3} summed to 21 with mean 4.2. And the index-5 walk died at run time with Index 5 out of bounds for length 5.',
      'Now, station two is the resource discipline (5.2). The roster graduated to roster.txt — 5 lines, one per member — and read back to the fee census 10,400 and the honest mean 2,080. The doors were counted: two families, four abstract roots. The old way’s three failures were priced, and try-with-resources answered them. The close is automatic, even on exception. It runs in the reverse of creation. And the close’s exception rides as suppressed in getSuppressed()[0].',
      'Now, station three is the wiring layer (5.3). The naming pattern lied: 3 methods spelled lead-something, only 2 meaning it. The annotation answered. Four standing annotations were cashed. @interface LedCapable was declared with maxSeats default 24. The reflection read returns true for Guide and false for the ordinary Trekker. And the retention census decides what the tools can see.',
      'Check the arc as one sentence. The unit asked what happens when the trip goes wrong. It answered with three disciplines: name the failure, release the resource, carry the intent.',
      'Hence the retell: the failure doors → the resource discipline → the wiring layer — 3 seats plus this review, every witness pinned. The trail continues into collections and streams.',
    ],
    answer: 'One arc: the failure doors → the resource discipline → the wiring layer — 4 lessons, the witnesses 500 / 250 / refused · 21 / 4.2 · 10,400 / 2,080 · 24 · 3 spelled, 2 meant.',
  },
  {
    kind: 'heading',
    text: 'The Concept Map, Edge by Edge',
  },
  {
    kind: 'para',
    text: 'The map’s first edge runs from the trip going wrong to the throw. Picture the scene. A member cancels the day of departure. The old world answered with a return code — a -1, a null, an ambiguity the caller had to know to fear. Java’s answer is different: the alternative exit path. The method throws, and control leaves the failing method at the throw’s speed. Every statement below is skipped. The run time goes looking for a handler. That transfer of control is what lesson 5.1 named as its mission. And notice what travels: the throw carries an object, not a number. It is an instance of some Throwable subclass, built at the failure. It holds a message. If the failure was layered, it holds a cause wrapped inside too. But before that object can be handled, the run time must know what it is. Deciding that is the next edge’s whole job. The figure below draws the trail the edges run along.',
  },
  {
    kind: 'figure',
    caption: 'The Unit 5 concept map, drawn as one trail. The three content seats stand as stations — the failure doors, the resource discipline, the wiring layer. Each station carries its one-line law and its pinned witnesses. Beneath the stations sit the unit’s two emblems. First, the exception tree: Throwable → Error + Exception; Exception → RuntimeException + the checked rest — with the club’s checked and unchecked classes on their branches. Second, the wiring read: the reflection verdicts on Guide and the ordinary Trekker, with maxSeats reading 24. And the trail continues to chapter 6.',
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
    text: 'The map’s second edge runs from the throw to the hierarchy — because the branch is the verdict. A thrown object is a Throwable, and Throwable splits into Error and Exception. Exception splits again into RuntimeException and the checked rest. And nothing sensible can be said about handling until the branch is known. Error is the runtime’s own internal failure — not yours to throw. RuntimeException is your fault — the bad cast, the out-of-bounds index, the null dereference. The checked rest is a bad thing that happened to an otherwise good program — the file missing, the network down. So RatingBugException rides the RuntimeException branch, and the compiler trusts the caller. RefundDeniedException rides the checked rest, and the compiler does not. The Operating Systems volume on this shelf owns the deeper story — signals and interrupts, the hardware’s own control transfers. This chapter owns the Java of it. The branch decides the verdict, and the verdict decides everything downstream.',
  },
  {
    kind: 'para',
    text: 'The third edge is the checked verdict: catch or declare. An unhandled checked exception is a compile error — not a warning, not a convention. So every caller of refund must do one of two things. Catch RefundDeniedException in a handler. Or advertise it in a throws clause. That is exactly what the unit-in-one-program walk did, declaring IOException on main. The fourth edge is the unchecked verdict. It is the same gate, saying the opposite: the compiler trusts, the run time does not. The index-5 walk compiles untouched, then dies at run time with Index 5 out of bounds for length 5. The repair is the test you write before the access — never a handler wrapped around the accident. Both verdicts are honest. They price different truths. The checked door says: this failure is recoverable, so the caller must plan for it. The unchecked door says: this bug is yours, and the fix is code. Read the two verdicts as one honesty. Each door tells the truth it knows.',
  },
  {
    kind: 'para',
    text: 'The fifth edge runs from the verdict to the handler — the multi-catch bench. Sometimes one recovery plan answers two unrelated failures. Then catch (RefundDeniedException | RatingBugException e) writes it once. One handler, two types. The pipe is never a hierarchy. The chaining witness rides on this edge too. The handler that catches the wrapper can ask getCause() for the layered story the message began. The sixth edge runs from the handler to the resource. Here is a quiet truth: the failure that most damages a file-reading program is not the exception. It is the open door the exception leaves behind. roster.txt must be opened to be read. Every open demands a close. IOException is checked on every file door. FileNotFoundException is its subclass, catching a missing file first. And the door census stands two families and four abstract roots wide. The byte doors are for raw 8-bit binary. The character doors are for text with the charset applied.',
  },
  {
    kind: 'para',
    text: 'The seventh edge is the automatic close. try (var in = ...) puts the resource in the header, and the close runs even on exception — in the reverse of creation. So resources opened A, B, C close C, B, A. The last-opened is released first. The eighth edge is the rider, the form’s quiet masterpiece. Watch the timing. The body has already thrown the primary. Then a close throws too. Does the close’s exception replace the primary? No. Does it vanish? No. It rides alongside as suppressed, and ex.getSuppressed()[0] carries it to whichever handler catches the primary. The old way masked that second story. The header preserves it. Two resources walked honestly — opened A then B, closed B then A, one primary and one rider — are the timeline the exam craft drills below. Try it with three doors, and you will feel the pattern hold.',
  },
  {
    kind: 'para',
    text: 'The ninth and tenth edges cross from failure to intent. The metadata edge comes first. An annotation is a name attached to a declaration — @Override on a method, @LedCapable(maxSeats = 24) on class Guide. The @interface declaration, with its elements looking like methods with defaults, makes that name a type the compiler can check. Then the wiring edge. Reflection reads RUNTIME-retained metadata at run time. isAnnotationPresent asks the yes-or-no question. getAnnotation fetches the plate. led.maxSeats() reads 24. And the retention census decides whether any of that is possible. SOURCE is gone after the compile. CLASS sits in the .class file, invisible to reflection. RUNTIME is the shelf the tools read. The naming-pattern lie is what these last two edges replace. A convention read by eyeball fails silently. An annotation read by reflection either is present or is not. And that is the whole map: ten edges, one spine, every edge pinned to a number. Walk it once more, slowly. Every edge will hold.',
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
    text: 'Every lesson of unit 5 reduces to one promise: the trip is allowed to go wrong, but never silently. In five-year-old words: the trek may go badly — rain, a missed van, a full seat — but somebody must always say so out loud. No failure may tiptoe away unsaid. The throw names the failure. The checked verdict forces a plan. The resource header closes the door. The suppressed rider keeps the second story. The annotation carries intent to the reader that needs it. Prove it on any witness. Watch the refusal that throws rather than returning -1. Watch the close that runs even on exception. Watch the reflection read that answers true. And when an exam question looks unfamiliar, ask: which silence is this code refusing to keep?',
  },
  {
    kind: 'heading',
    text: 'The Exam Craft — Three Question Shapes',
  },
  {
    kind: 'para',
    text: 'This unit’s exams ask in three shapes. The **predict-the-compile** question — will this line pass the compiler’s gate? — hands you calls in a method with no handler and asks which survive the gate. The standing traps: the five unhandled calls, the two-resource close order, and the retention question. The **find-the-bug** question — one broken discipline, planted on purpose — asks you to name it and repair it. The plants: the empty catch block of Effective Java item 77, the forgotten close of the old way, and the misspelled naming pattern that fails silently. The **recognition trivia** question — a name, and what it means — hands you a name and asks what family it belongs to. The five standard doors. SOURCE versus RUNTIME. Byte versus character. The OCA and OCP registers ask exactly these shapes. The catch-or-declare compile predictions, the close-order walks, the suppressed-exception questions and the retention census are standing exams. Three worked examples follow, one per shape, each cold.',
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
      'Take the battery cold, the way an exam room demands. Five calls, each alone in its own method, with no try, no catch and no throws. Predict each verdict before reading on.',
      'So, call 1 — Files.readString(Path.of("roster.txt")) — declares IOException. And IOException is checked: refused at the gate, until the method catches it or declares it.',
      'Now, call 2 — trip.refund(3) — has a header advertising throws RefundDeniedException. Checked, like the branch it rides. Refused for the same reason. And with it call 5 — throw new RefundDeniedException("seat 500 lost: the van is full", cause) — which throws the checked type directly.',
      'Check the other side of the gate. Call 3 — int vote = ratings[5] — belongs to the unchecked family. It compiles. It dies only at run time, with the pinned ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5. Call 4 — throw new RatingBugException("no votes") — extends RuntimeException, unchecked. It compiles, and it throws only if executed.',
      'Hence the count, cold. Two calls compile — the gate trusts them, and the run time stands guard. Three are refused, every refusal for the one reason: a checked type with no handler and no declaration.',
    ],
    answer: 'Calls 3 and 4 compile — unchecked, the index-5 walk and the RatingBugException throw; calls 1, 2 and 5 are refused at the gate — IOException and RefundDeniedException, checked: catch or declare.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The registers, named — where these shapes live',
    text: 'The OCA register drills the catch-or-declare predictions and the door-recognition trivia. The OCP register adds the close-order walks, the suppressed-exception questions and the retention census. In five-year-old words: the OCA book asks the little puzzles, and the OCP book adds the tricky ones. Both love the same twist. The dangerous-looking line compiles — the index-5 access. The innocent-looking line refuses — the plain readString call. Why? Because the gate judges the thrown TYPE, never the odds of failure. So: when a question hands you five calls, ask the gate’s one question five times. When it hands you a name, recite the census before reading the options.',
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
    text: 'The find-the-bug shape is won by naming disciplines, not by staring at characters. This unit planted three bugs worth knowing cold — one per seat. First, the empty catch block. It swallows an IOException and lets the program carry on blind. That is item 77’s verdict. Second, the forgotten close of the old way. The door is opened and never shut, the leak hiding in plain sight. Third, the misspelled naming pattern. One transposed letter silently unmakes a leader, because the convention reads spellings, not intent. Each is a broken discipline with a one-line repair. And the exam asks for both: the name of the discipline, and the fix. Illustration 3 audits all three in one chain. Name the discipline, and the fix walks in behind it.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Find the bug — three one-line audits',
    steps: [
      'Take the three standing plants one at a time. Name the discipline each line breaks. Do that before reading the characters twice.',
      'So, the empty catch — catch (IOException e) { } — breaks item 77’s law: never ignore. The exception is caught and swallowed. The read fails invisibly. The program carries on as if the roster had loaded. The repair is an honest response. Log the failure-capture message — item 75’s discipline — or rethrow. Anything but silence.',
      'Now, the forgotten close — the old way written as a try block that opens the file with no finally at all — leaks the door. The handle outlives the read. Nothing in the code even names the close. The repair is try-with-resources: the header that opens the door is the header that closes it, even on exception.',
      'Check the third plant. The trainee spells the method laedRajgad — one transposition. The convention reads spellings, not intent. So the method is silently not a lead, and the roster tool skips a real leader. The repair is @LedCapable plus the reflection read. The annotation either compiles on the right class or does not, and the silent failure becomes a compile-time event — item 39’s verdict.',
      'Hence the audit pattern. Each bug is a broken discipline — respond, release, declare. Find-the-bug questions are won by naming the discipline first, and checking it second.',
    ],
    answer: 'The empty catch breaks item 77 — log or rethrow, never swallow · the forgotten close leaks the door — let the header close it · the misspelled pattern lies silently — @LedCapable makes the failure a compile-time event.',
  },
  {
    kind: 'para',
    text: 'The recognition trivia shape is the fastest points in the unit — if the census is yours. If it is not, it is the slowest. The question hands you a name — IllegalArgumentException, RUNTIME, Writer — and asks what it means, or which family it belongs to. There is no reasoning to do. There is only a census to have. The method is always the same: recite the census first, then match the name against it. And the censuses this unit tests are exactly three: the five standard doors, the retention levels, and the IO door families. Illustration 4 runs one of each at exam speed. No tricks live here. Only memory, honestly earned.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. Recognition trivia — three censuses at speed',
    steps: [
      'Take the shape cold. Recognition trivia hands you a name and asks what it means. No reasoning to do. Only a census to have.',
      'So, the five standard doors, recited: IllegalArgumentException, IllegalStateException, NullPointerException, IndexOutOfBoundsException and UnsupportedOperationException. That is item 72’s list — the doors to reach for before inventing a class of your own.',
      'Now, SOURCE versus RUNTIME. SOURCE is discarded after the compile — @Override lives there, checked and thrown away. RUNTIME is readable by the tools — @LedCapable lives there, or the reflection read finds nothing. And CLASS, the rare default, rides in the .class file invisible to reflection.',
      'Check byte versus character. InputStream and OutputStream are the byte doors — raw 8-bit, binary. Reader and Writer are the character doors — text with the charset applied. Two families. Four abstract roots. And roster.txt walks the character road.',
      'Hence the strategy: recite the census first, match the name second. A recognition question is a census question wearing a name tag. And this unit pinned every census to a number.',
    ],
    answer: 'Five standard doors · SOURCE discarded after the compile, RUNTIME readable by the tools, CLASS the invisible default · byte doors raw 8-bit, character doors text with the charset applied.',
  },
  {
    kind: 'list',
    items: [
      'The gate’s one question: is the thrown type checked? The index-5 walk compiles. The plain readString call does not. One question, five answers.',
      'The close order is the reverse of creation: opened A, B, C — closed C, B, A. Two resources close B then A.',
      'The suppressed rider is not the primary. The body’s exception leads. The close’s rides alongside, in getSuppressed()[0].',
      'Retention decides readability. SOURCE is gone after the compile. CLASS is invisible to reflection. RUNTIME is the shelf the tools read.',
      'The naming pattern lies: 3 methods spelled lead-something, only 2 meaning it. The annotation either compiles on the right class or does not.',
    ],
  },
  {
    kind: 'heading',
    text: 'The Week Plan and the Doorstep',
  },
  {
    kind: 'para',
    text: 'The unit closes better than it opens — if the closing is scheduled. The week plan gives each content seat one day, then gives the review two. Day 1 recites the failure doors: the hierarchy’s four names, the checked and unchecked verdict on the club’s own pair, the refund walk 500 / 250 / refused, and the ratings census 21 and 4.2. Day 2 walks the resource discipline: the roster file’s 5 lines, the fee census 10,400 and the mean 2,080, the old way’s three failures, the reverse close order, and the suppressed rider. Day 3 wires the layer: the four standing annotations, the @interface declaration with maxSeats default 24, the reflection read, and the retention census. Day 4 is the honest test. Redraw the concept map from memory — three stations with their witnesses — and check it against the figure. The witness that will not come back is the lesson to reopen. Day 5 stands on the doorstep and reads chapter 6’s census before crossing.',
  },
  {
    kind: 'figure',
    caption: 'The week plan, drawn as a board. One content seat per day, for three days — the failure doors, the resource discipline, the wiring layer. Then day 4 redraws the concept map from memory. Day 5 stands on the doorstep. The banner marks chapter 6 “The Collections and Streams” and its census of three: the List/Set/Map census with cost tables, iterators and the fail-fast discipline, and streams with Optional named honestly.',
    svg: jav5RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'The redraw is not decoration. It is the review’s one real examination. Here is why. A census recited from the page feels like knowledge — and tests like a slogan. A map redrawn from memory shows exactly which station is weak. Retrieval practice — pulling knowledge out, rather than pushing it in again — is what turns a unit from visited to owned. The redraw is its cheapest honest form. When the map comes back whole — three stations, the two emblems beneath them, every witness in place — the unit is done. And the trail keeps going. The doorstep is chapter 6, and its census is three items deep. Take the pencil. Day 4 is where the unit becomes yours.',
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
    text: 'Day 5 stands on the doorstep and reads chapter 6’s census before crossing. Chapter 6 is titled "The Collections and Streams". Its census is three items. First, the List/Set/Map census with cost tables — which structure costs what at which operation. The Data Structures volume on this shelf owns the underlying cost theory, cross-referenced rather than retold. Second, iterators and the fail-fast discipline. A collection modified under an active iterator refuses loudly instead of lying silently — the same never-fail-silently law this unit has been teaching all along. Third, streams as **declarative pipelines** — say what you want done, not how to loop it. Files.lines already streaming the roster in 5.2 was the doorstep planted a lesson early. Chapter 6 generalises it, with Optional naming the empty case honestly instead of returning null.',
  },
  {
    kind: 'para',
    text: 'The handover is honest about what chapter 5 already did. Files.readString read the whole roster as one String. Files.lines streams it lazily — one line on demand. And a stream is exactly the declarative pipeline chapter 6 teaches: the 5.2 doorstep pin, cashed on arrival. The typed carriers come along too. The roster is five Member objects with six fields each, and Guide is the subtype Asha and Esha carry. Chapter 6’s List, Set and Map are the shelves such objects live on. The leader-board question of 5.3 becomes a collection walk the moment there is a shelf to walk. And the failure doors stay open underneath all of it. A pipeline still throws. A collection walk still fails fast. The try-with-resources header still closes what the pipeline opened. Chapter 6 is not a new world. It is the world this unit made safe. Safe shelves, honest doors. That is the handover.',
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
    text: 'Unit 5 asked: what happens when the trip goes wrong? It answered with three layers. Name the failure — the exception. Release the resource — the header. Carry the intent — the annotation. Chapter 6 does not open a new world. It asks: what are the survivors carried in? Collections that hold them. Iterators that walk them. Streams that declare what should happen to them. The van leaves either way. The difference is whether your program can say why. In five-year-old words: when a trip goes wrong, the club says so out loud, tidies up the tent, and pins a name card on every leader. Nothing fails in silence. That is the whole unit.',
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
    text: 'The unit is now one census, one map, one craft and one plan. The quiz below checks the spine — one question per seat, plus the doorstep. The exercises walk every seat one more time: the failure doors of 5.1, the resource discipline of 5.2, the wiring layer of 5.3. Take the quiz cold. Grade yourself honestly. And let the misses tell you which station of the map to revisit, before the trail continues into chapter 6.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club’s refund header reads public int refund(int daysBefore) throws RefundDeniedException. And RefundDeniedException extends Exception. A trainee’s main method calls trip.refund(0). No try. No catch. No throws of its own. What is the honest verdict at the compile gate?',
        options: [
          'The call compiles and dies at run time with RefundDeniedException — the run time catches what the compiler missed.',
          'The call compiles, because main may throw undeclared exceptions freely.',
          'The call is refused, and the only legal repair is to redeclare RefundDeniedException as a RuntimeException subclass.',
          'The call is refused at the gate. The exception is checked, so catch or declare is the law: wrap the call in a handler, or advertise the exception on main’s header.',
          'The call is refused, because a method that returns int may never throw a checked exception.',
        ],
        answer: 3,
        explain: 'RefundDeniedException extends Exception without touching RuntimeException, so it is checked. And the pinned rule is catch or declare. An unhandled checked exception is a compile error. The repair: either a try/catch arm, or a throws clause on the calling method. That is option 3. Option 0 describes the unchecked road — the index-5 walk compiles and dies at run time — and this exception does not live on that road. Option 1 invents a privilege main has never had. Main is a method like any other, and the gate judges it identically. Option 2 mistakes a category change for a repair. Moving the class onto RuntimeException’s branch would silence the very warning that protects the caller. The honest repairs keep the category and answer the gate. Option 4 invents a rule about return types that has never existed. The gate judges the thrown type, never the return type. Remember the one question, and the gate holds no surprises.',
      },
      {
        q: 'Walk the refund ladder on a Kalsubai seat priced 500. One member cancels 8 days before departure. Another cancels 3 days out, on a second 500-rupee seat. A third asks on the day of departure itself. What are the three verdicts? And what is the total refunded across the two paying windows?',
        options: [
          '500, 250 and refused — a total of 250, because the refused window cancels the second payment.',
          '500, 250 and 500 — a total of 1,250, the day-of-departure cancellation still paying the full seat.',
          '500, 500 and refused — a total of 1,000, both paying windows refunding in full.',
          '250, 250 and refused — a total of 500, both paying windows refunding half.',
          '500, 250 and refused — a total of 750 across the two paying windows.',
        ],
        answer: 4,
        explain: 'The pinned walk, one window at a time. 8 days before departure returns 100 percent — 500 back. 3 days returns 50 percent — 250 back. 0 days is refused — RefundDeniedException, the van leaves, the seat released, no rupees back. The two paying windows together refund $500 + 250 = 750$, which is option 4. Option 0 states the three verdicts correctly — and then adds them wrong, halving the total. Option 1 pays the day of departure in full. That is the one window the lesson refuses outright. Option 2 promotes the 3-day window to a full refund. The 50-percent window is pinned at 250. Option 3 halves the 8-day window — 100 percent is pinned at 500 — while accidentally keeping the refusal right. Say the windows out loud: 500, 250, refused.',
      },
      {
        q: 'A try-with-resources block opens two resources — A then B. The body throws an IOException on the read. The automatic close on B throws an exception of its own. The close on A is quiet. What surfaces at the handler? And where does the other exception ride?',
        options: [
          'The close’s exception surfaces as the primary, and the body’s IOException is silently lost — exactly the bug try-with-resources was built to kill.',
          'Both exceptions surface together, merged into one combined IOException by the header.',
          'The body’s IOException surfaces as the primary, and the close’s exception rides alongside as suppressed — carried by getSuppressed()[0], not lost, not primary.',
          'Neither surfaces — the header swallows both exceptions so the program can carry on.',
          'The close’s exception surfaces as the primary because closes run after the body, and the body’s exception rides as suppressed.',
        ],
        answer: 2,
        explain: 'The pinned law: the primary is the exception already in flight — the body’s IOException. The close’s later exception rides alongside as suppressed, read back through ex.getSuppressed()[0]. In this walk the rider count is 1. That is option 2. Option 0 describes the old way’s masked exception — the exact failure try-with-resources exists to prevent. Option 1 invents a merge. No combined exception type is created; two distinct exceptions travel, one primary and one rider. Option 3 invents a swallow. The header guarantees the close, never the silence, and both exceptions reach a handler that catches the primary. Option 4 reverses the law. The first exception in flight stays primary. A later close failure attaches as suppressed, even though the close runs after the body. The first failure leads. Every later one rides.',
      },
      {
        q: 'The retention census, cold. Which pairing of annotation and retention level is the honest one?',
        options: [
          '@Override is RUNTIME-retained, which is why reflection tools can read it on any method.',
          '@Override is SOURCE-retained — the compiler checks it and throws it away. Meanwhile @LedCapable must be RUNTIME-retained, or the reflection read finds nothing at all.',
          'The default retention, when none is declared, is RUNTIME — every @interface is readable by reflection unless silenced.',
          'CLASS retention means readable by reflection, because the annotation rides inside the .class file.',
          'Retention only affects documentation generators — no run-time tool ever consults it.',
        ],
        answer: 1,
        explain: 'The census is three shelves. SOURCE, discarded after the compile — @Override lives here, checked by the compiler and gone before the .class file exists. CLASS, in the .class file but invisible to reflection — the rare default. RUNTIME, readable by the tools — where @LedCapable must live for isAnnotationPresent to answer true. That is option 1. Option 0 sends @Override to the wrong shelf. Nothing of it rides into the .class file. Option 2 names the wrong default. The default is CLASS, the rare level — which is exactly why forgetting the RUNTIME retention is the classic wiring bug. Option 3 confuses the two lower shelves. Presence in the .class file is not readability by reflection. Option 4 denies the entire wiring layer the club just built. The reflection read is a run-time tool consulting retention directly. Three shelves, one habit: know where your annotation lives.',
      },
      {
        q: 'This review hands the trail over at a doorstep. Which census names chapter 6’s three items? What does the next lesson set open with?',
        options: [
          'The List/Set/Map census with cost tables, iterators and the fail-fast discipline, and streams as declarative pipelines with Optional named honestly.',
          'The exception hierarchy, the checked and unchecked verdict, and the multi-catch bench.',
          'The byte and character doors, the reverse close order, and the suppressed rider.',
          'The four standing annotations, the @interface declaration, and the reflection read.',
          'The 8 primitive types, the two worlds, and the wrapper census.',
        ],
        answer: 0,
        explain: 'The doorstep census is pinned at three items. The List/Set/Map census with cost tables — the Data Structures volume cross-referenced for the cost theory. Iterators and the fail-fast discipline. And streams as declarative pipelines, with Optional naming the empty case honestly. That is option 0, with Files.lines already streaming from 5.2 as the planted doorstep. Option 1 recites 5.1’s own census, the failure doors, which closes with this unit. Option 2 recites 5.2’s census, the resource discipline — already closed. Option 3 recites 5.3’s census, the wiring layer — likewise closed. Option 4 reaches back to chapter 2’s two-worlds census, which the object world absorbed chapters ago. The primitives have not moved since. Three items, one doorstep — and the trail keeps going.',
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
            q: 'Recite the exception-tree census — four names, one tree. Say where the club’s own RefundDeniedException and RatingBugException hang. And give the checked or unchecked verdict each branch earns.',
            solution: [
              'Take the tree as pinned. Throwable is the root. It splits into Error and Exception. Exception splits again into RuntimeException and the checked rest. Four names, one tree.',
              'So, the verdict follows the branch. Error and RuntimeException are unchecked — the compiler never demands a handler. Every other Exception is checked: catch or declare.',
              'Now, the club’s pair hangs on two different branches. RefundDeniedException extends Exception, outside RuntimeException, so it is checked — a recoverable condition; the member can rebook. RatingBugException extends RuntimeException, so it is unchecked — a programming error. Its fix is code, not a handler.',
              'Check the two emblems against the tree. The refund refusal travels the checked branch, so every caller answers the gate. The ratings bug travels the unchecked branch, where the compiler trusts and the run time does not.',
              'Hence the census: Throwable → Error + Exception; Exception → RuntimeException + the checked rest — RefundDeniedException checked, RatingBugException unchecked.',
            ],
            answer: 'Throwable → Error + Exception; Exception → RuntimeException + the checked rest — RefundDeniedException checked (catch or declare), RatingBugException unchecked (the compiler trusts, the run time does not).',
          },
          {
            q: 'The club prices a Kalsubai seat at 500. State the refund ladder’s three windows — 8 days, 3 days and the day of departure — with the rupees each returns. Name the exception the third window throws, and why it is the checked one. Then give the total refunded across the two paying windows.',
            solution: [
              'Take the ladder window by window, exactly as the walk pinned it on the 500-rupee seat.',
              'So, 8 days before departure returns 100 percent — 500 back; 3 days returns 50 percent — 250 back.',
              'Now, the day of departure is refused: refund(0) throws RefundDeniedException — the van leaves, the seat is released, no rupees back.',
              'Check why the refusal is checked. RefundDeniedException extends Exception — a recoverable condition; the member can rebook. So the compiler forces every caller to catch it or declare it.',
              'Hence the total across the two paying windows: $500 + 250 = 750$. The refusal window contributes nothing at all.',
            ],
            answer: '500 at 8 days · 250 at 3 days · refused at 0 days (RefundDeniedException, checked) · the paying windows total 750.',
          },
          {
            q: 'The roster graduates to a file. State what roster.txt carries. Walk the read-back census — the fee sum and the honest mean. And name the checked exception every file door declares, with its subclass that catches a missing file first.',
            solution: [
              'Take the file as pinned. roster.txt carries 5 lines, one per member: Asha 34 Pune G 2400, Bala 28 Nashik T 1800, Chetan 41 Pune M 2000, Divya 25 Delhi T 1800, Esha 31 Delhi G 2400.',
              'So, the read-back census. The five fees sum to $2{,}400 + 1{,}800 + 2{,}000 + 1{,}800 + 2{,}400 = 10{,}400$ — the chapter 3 pin riding the file unchanged.',
              'Now, the honest mean: $10{,}400 / 5 = 2{,}080$. Five members, one file, the same arithmetic the roster always carried.',
              'Check the doors above the file. IOException is checked, so every file door declares it. And FileNotFoundException is its subclass — which is why a missing roster.txt is caught by its own arm first.',
              'Hence the census: 5 lines, fees 10,400, mean 2,080 — read through doors that all answer to the checked IOException, the missing file first.',
            ],
            answer: '5 lines · fees 10,400 · mean 2,080 · IOException checked on every door, FileNotFoundException its subclass catching the missing file first.',
          },
          {
            q: 'Name the three retention levels. State which level @Override keeps, and which level @LedCapable must keep. Then say what the reflection read would find if the club forgot the retention entirely.',
            solution: [
              'Take the census as pinned: three shelves — SOURCE, CLASS and RUNTIME.',
              'So, SOURCE is discarded after the compile. @Override lives here: the compiler checks it and throws it away. Nothing of it rides into the .class file.',
              'Now, RUNTIME is readable by the tools. @LedCapable must live here. It is the shelf reflection reads, and isAnnotationPresent answers true only from it.',
              'Check the forgotten case. With no retention declared at all, the default is CLASS — in the .class file but invisible to reflection. So Guide.class.isAnnotationPresent(LedCapable.class) would answer false, and the wiring would silently find nothing.',
              'Hence the census: SOURCE for the compiler’s own checks, CLASS the rare invisible default, RUNTIME for the tools. The wiring layer lives or dies by the third shelf.',
            ],
            answer: 'SOURCE — @Override, discarded after the compile · CLASS — the invisible default · RUNTIME — @LedCapable, the shelf reflection reads; forgotten retention defaults to CLASS and the read finds nothing.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Effective Java item 72 says: favor the standard exceptions. Name the five standard doors. Match each to a mistake from the club’s own world — one honest example per door.',
            solution: [
              'Take the census as pinned: IllegalArgumentException, IllegalStateException, NullPointerException, IndexOutOfBoundsException and UnsupportedOperationException — the five doors to reach for before inventing.',
              'So, IllegalArgumentException answers a bad argument. Example: a corrupted fee handed to the enrolment form. The value is wrong before anything ran.',
              'Now, IllegalStateException answers the right call at the wrong time. Example: asking the roster tool for the leader board before the roster has loaded. The state, not the argument, is what is wrong.',
              'Check the other three. NullPointerException answers a method call on a reference that names no object — the unconstructed member of chapter 3. IndexOutOfBoundsException answers an index past the end — the family the index-5 walk belongs to, dying at run time in a length-5 array. UnsupportedOperationException answers a carrier refusing an operation it was never going to support.',
              'Hence the item 72 discipline. Reach for the standard door that already names the failure. Invent a class of your own only when the condition is genuinely yours — as RefundDeniedException is.',
            ],
            answer: 'IllegalArgumentException — the bad argument · IllegalStateException — the wrong state · NullPointerException — the empty reference · IndexOutOfBoundsException — the past-the-end index · UnsupportedOperationException — the refused operation.',
          },
          {
            q: 'The IO door census, cold. Name the two families and the four abstract roots. Say which family roster.txt walks through, and why. Then place IOException and FileNotFoundException in the exception tree’s verdict.',
            solution: [
              'Take the census as pinned: two families — the byte doors and the character doors — and four abstract roots between them.',
              'So, the byte doors are InputStream and OutputStream: raw 8-bit streams, the binary world, no charset in sight.',
              'Now, the character doors are Reader and Writer: text, with the charset applied — the family a roster of names and cities belongs to.',
              'Check the verdict above the doors. IOException is checked — every file door declares it. And FileNotFoundException is its subclass, so a missing roster.txt is caught by its own arm first.',
              'Hence roster.txt walks the character road — new Scanner(Path.of("roster.txt")) reads text, the default delimiter whitespace — through doors that all answer to the checked IOException.',
            ],
            answer: 'Byte doors InputStream / OutputStream (raw 8-bit, binary) · character doors Reader / Writer (text, charset applied) · 2 families, 4 abstract roots · roster.txt reads text — IOException checked above them all, FileNotFoundException the missing-file arm.',
          },
          {
            q: 'A try-with-resources block opens two resources, A then B. The body throws an IOException on the read. The automatic close on B throws an exception of its own. The close on A is quiet. Name the close order, the primary exception, and where the close’s exception rides. Then say what the handler reads.',
            solution: [
              'Take the close-order law first: resources are closed in the reverse of creation — opened A then B, so closed B then A.',
              'So, the timeline: the body throws IOException on the read — the first exception in flight, and therefore the primary.',
              'Now, the header closes B — and B’s close throws too. A later exception, while a primary is already in flight, rides alongside as suppressed: not lost, not the primary.',
              'Check the quiet close. A closes without incident. Had it thrown as well, it would ride as the next suppressed entry in the array.',
              'Hence the handler catches the primary IOException and reads the rider through ex.getSuppressed()[0]. The rider count is 1 in this walk. The timeline is drawn below.',
            ],
            answer: 'Closed B then A (the reverse of creation) · the body’s IOException is the primary · the close’s exception rides suppressed in getSuppressed()[0] · the handler reads one primary and one rider.',
            figures: [
              {
                caption: 'The two-resource timeline, one bead at a time. Open A. Open B. The body throws IOException — that is the primary. Close B throws too — it rides as suppressed, carried by getSuppressed()[0]. Close A is quiet. And the closes run in the reverse of creation, before the handler sees anything.',
                svg: jav5RTimeSvg(),
              },
            ],
          },
          {
            q: 'The wiring walk, both halves. State what the reflection read returns for Guide and for the ordinary Trekker. Say what getAnnotation reads off Guide’s plate. Then price the naming-pattern lie the annotation replaced — the count, the spellings and the truth.',
            solution: [
              'Take the wiring as pinned: @LedCapable(maxSeats = 24) lands on class Guide — the subtype Asha and Esha carry — and nothing lands on the ordinary Trekker.',
              'So, the reflection read: Guide.class.isAnnotationPresent(LedCapable.class) answers true; the ordinary Trekker answers false.',
              'Now, the fetch: LedCapable led = Guide.class.getAnnotation(LedCapable.class); — and led.maxSeats() == 24, the wiring layer in one line.',
              'Check the lie it replaced. The old roster spelled 3 methods lead-something — leadKalsubai, leadRajgad, leadCleanup. But only 2 meant it, because leadCleanup is housekeeping, not leading. The convention reads spellings, not intent.',
              'Hence the price. A misspelled pattern fails silently — no error, no leader. The annotation either compiles on the right class or does not. That is Effective Java item 39’s verdict, the wiring layer cashed.',
            ],
            answer: 'Guide true · Trekker false · maxSeats() reads 24 · the lie: 3 spelled lead-something, only 2 meant it — leadCleanup is housekeeping — and the annotation turns the silent failure into a compile-time event.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Predict-the-compile, the full battery. Five calls, each alone in its own method with no try, no catch and no throws: Files.readString(Path.of("roster.txt")); · trip.refund(3); · int vote = ratings[5]; · throw new RatingBugException("no votes"); · throw new RefundDeniedException("seat 500 lost: the van is full", cause);. Say which compile, which are refused at the gate, and why. Then give the count each way.',
            solution: [
              'Take the gate’s one question, asked five times: is the thrown type checked?',
              'So, call 1 — Files.readString(Path.of("roster.txt")) — declares IOException, checked: refused at the gate, catch or declare.',
              'Now, call 2 — trip.refund(3) — advertises throws RefundDeniedException on its header. Checked: refused again. And call 5 — throw new RefundDeniedException("seat 500 lost: the van is full", cause) — throws the same checked type directly. Refused a third time.',
              'Check the other two. Call 3 — int vote = ratings[5] — throws only at run time: ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5. That family is unchecked. It compiles. Call 4 — throw new RatingBugException("no votes") — extends RuntimeException, unchecked. It compiles, throwing only if executed.',
              'Hence the count. Two calls compile — the gate trusts them, the run time stands guard. Three are refused, all for the one reason: a checked type with no handler and no declaration. The gate walk is drawn below.',
            ],
            answer: 'Calls 3 and 4 compile (unchecked — the index-5 walk and the RatingBugException throw); calls 1, 2 and 5 are refused (IOException and RefundDeniedException, checked — catch or declare).',
            figures: [
              {
                caption: 'The compiler gate walk, call by call. The five unhandled calls carry their verdicts. The readString, refund and throw-checked calls are refused. The index-5 access and the RatingBugException throw pass. And the gate’s one question sits beneath.',
                svg: jav5RGateSvg(),
              },
            ],
          },
          {
            q: 'Find-the-bug, three plants from this unit, one per seat. First, a catch block that is empty — catch (IOException e) { }. Second, an old-way read that opens roster.txt with no finally at all. Third, a trainee’s method laedRajgad that was meant to carry the lead convention. Name each bug, the symptom it produces, and the repair it demands.',
            solution: [
              'Take the plants one at a time, and name the discipline each line breaks before touching the characters twice.',
              'So, the empty catch swallows the failure. The exception is caught and ignored — item 77’s verdict: never ignore. The symptom: the read fails invisibly, while the program carries on as if the roster had loaded. The repair is an honest response: log the failure-capture message (item 75’s discipline) or rethrow.',
              'Now, the forgotten close leaks the door. The old way’s try block opens the file and never shuts it. The symptom: the open door outlives the read, the handle never released. The repair is try-with-resources, whose header calls the close automatically, even on exception.',
              'Check the misspelled pattern. laedRajgad reads as just another method. The convention reads spellings, not intent, so the failure is silent: no error, no warning, no leader. That is exactly the naming-pattern lie, priced at 3 spelled and 2 meant. The repair is @LedCapable plus the reflection read — the annotation either compiles on the right class or does not (item 39).',
              'Hence the three repairs in one breath. Respond to what you catch. Let the header close what you open. And declare intent in metadata the compiler checks — never in a spelling the eye must trust.',
            ],
            answer: 'The empty catch violates item 77 — log or rethrow · the forgotten close leaks the door — try-with-resources closes it automatically · the misspelled pattern lies silently — @LedCapable turns the failure into a compile-time event.',
          },
          {
            q: 'Audit the unit’s three exam shapes. Name each shape, the standing trap it plants from THIS unit, and the strategy that wins it. Then run one line of each strategy on the unit’s own numbers.',
            solution: [
              'Take the shapes as the unit taught them: predict-the-compile, find-the-bug and recognition trivia — the plate below carries all three.',
              'So, predict-the-compile is won by asking the gate’s one question — is the thrown type checked? — on every call. This unit’s traps: the five-call battery (two compile, three refused), the two-resource close order (closed B then A, the rider suppressed), and the retention question (SOURCE discarded, RUNTIME readable).',
              'Now, find-the-bug is won by naming the discipline each line relies on, then checking it. The unit’s plants: the empty catch (item 77), the forgotten close of the old way, and the misspelled naming pattern that fails silently.',
              'Check recognition trivia, won by reciting the census first and matching the name second. The censuses: the five standard doors, the retention levels SOURCE versus RUNTIME, and the byte-versus-character door families — each pinned to numbers.',
              'Hence the audit: three shapes, three strategies. Ask the gate’s question. Name the discipline. Recite the census. Every trap in the unit is pinned to a number you already own — from 500 / 250 / refused to 10,400 / 2,080 to maxSeats 24.',
            ],
            answer: 'Predict-the-compile: ask the gate’s one question, call by call · find-the-bug: name the discipline each line relies on · recognition trivia: recite the census, then match — witnessed by the battery’s two-and-three split, the reverse close order and the 3-spelled-2-meant lie.',
            figures: [
              {
                caption: 'The exam-craft plate: the three question shapes, one panel each. Predict the compile — ask the gate’s one question: is the thrown type checked? Find the bug — name the law each line relies on. Recognition trivia — recite the census, then match the name. Each panel carries this unit’s standing traps.',
                svg: jav5RCraftSvg(),
              },
            ],
          },
          {
            q: 'Stand on the doorstep and audit the handover. Name chapter 6’s census of three. Match each item to the chapter 5 root it grows from. And trace the one file-door call that already planted the doorstep.',
            solution: [
              'Take the census as pinned. Three items: the List/Set/Map census with cost tables, iterators and the fail-fast discipline, and streams as declarative pipelines with Optional named honestly.',
              'So, the collections item grows from the typed carriers. The roster is five Member objects with six fields each, fees summing 10,400. Chapter 6’s List, Set and Map are the shelves such objects live on. The cost tables cross-reference the Data Structures volume for the theory.',
              'Now, the iterators item grows from the loop walks of chapter 2, cashed. The index walk that died at index 5 in a length-5 array was the undisciplined walk. The fail-fast discipline is the collection’s answer: a modified-under-walk refuses loudly instead of lying silently.',
              'Check the streams item — the doorstep planted early. Files.lines(Path.of("roster.txt")) already streams the roster lazily, one line on demand. It is itself a resource, closed by the 5.2 header discipline. Chapter 6 generalises it into the declarative pipeline, with Optional naming the empty case honestly instead of returning null.',
              'Hence the handover: the failure doors → the resource discipline → the wiring layer → the collections and streams. The trail continues. The van still leaves either way. The difference is that your program can say why.',
            ],
            answer: 'List/Set/Map with cost tables (from the typed carriers, Data Structures cross-referenced) · iterators and fail-fast (from the index-5 walk’s discipline) · streams with Optional honest (from Files.lines, the 5.2 doorstep already streaming).',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 5.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson51: Lesson = {
  id: 'jav-checked-unchecked-priced',
  number: '5.1',
  title: 'Checked versus Unchecked, Priced',
  concepts: [
    'the van leaves at dawn: a member cancels the day of departure — the return-code world priced honestly (return -1? a null? the ambiguity when -1 is a legal fee) → Java’s alternative exit path: the method throws; the mission: transfer control from where the error occurred to a handler that can deal with it',
    'THE HIERARCHY: Throwable → Error + Exception; Exception → RuntimeException + the checked rest; Error = the runtime’s internal failures; RuntimeException = YOUR fault (bad cast, out-of-bounds, null dereference); the checked rest = a bad thing happened to an otherwise good program; the JLS verdict: Error + RuntimeException unchecked, everything else checked',
    'CHECKED, PRICED: the club’s own class RefundDeniedException extends Exception; the header advertises it — public int refund(int daysBefore) throws RefundDeniedException; THE COMPILER’S RULE: catch or declare; the refund walk on a Kalsubai seat (500): 8 days → 100 percent → 500 back; 3 days → 50 percent → 250 back; 0 days → REFUSED (the van leaves, the seat released, no rupees back)',
    'UNCHECKED, PRICED: class RatingBugException extends RuntimeException — a programming error, the fix is code not a handler; the ratings census {4, 5, 4, 5, 3} sum 21 mean 4.2; the index-5 walk on a length-5 array refused: ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5',
    'the craft close: the multi-catch (one handler, two unrelated types); the exception chaining with getCause(); the EJ verdicts — item 69 exceptions only for exceptional conditions, item 70 checked for recoverable / runtime for programming errors, item 72 favor the standard exceptions (the five doors), item 75 failure-capture information in the message, item 77 never ignore (the empty catch block priced)',
  ],
  objectives: [
    'price the return-code world against the throw on the dawn cancellation',
    'read the family tree and place any exception on its branch (Error, RuntimeException, checked)',
    'walk the refund ladder on all three windows and say which throws',
    'predict the compile verdict on five unhandled calls (the catch-or-declare gate)',
    'choose the honest door for a given mistake from the five standard exceptions',
  ],
  prerequisites: [],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks51a, ...blocks51b, ...blocks51c],
}

// ---------------------------------------------------------------------------
// Lesson 5.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson52: Lesson = {
  id: 'jav-try-with-resources-io-census',
  number: '5.2',
  title: 'try-with-resources and the IO Census',
  concepts: [
    'the roster graduates to a file: roster.txt carries 5 lines, one per member; the read-back census: the fee sum 10,400, the honest mean 2,080; the IO door census: the BYTE doors (InputStream / OutputStream — raw 8-bit, binary) versus the CHARACTER doors (Reader / Writer — text, the charset applied)',
    'THE CHECKED IO VERDICT: IOException is checked — every file door declares it; FileNotFoundException its subclass (the missing roster.txt caught by its own arm first); the ch.2 Scanner cashed: new Scanner(Path.of("roster.txt")) walking hasNextLine / nextLine / nextInt',
    'THE OLD WAY PRICED: try { open } finally { close } — three honest failures: the close can be forgotten (the leak), the close itself throws (the masked exception), two resources need two nested try blocks; the leak walked on the roster read',
    'TRY-WITH-RESOURCES: the resource declared in the header, AutoCloseable implemented, the close called AUTOMATICALLY even on exception; THE CLOSE-ORDER LAW: opened A then B then C, closed C then B then A (the reverse of creation); THE SUPPRESSED EXCEPTION: the body throws the primary and the close throws too — the close’s exception rides alongside as suppressed; ex.getSuppressed()[0] carries it',
    'THE MODERN SHORT DOORS: Path.of the modern name (the File class the legacy door); Files.readString returns the WHOLE file as one String; Files.writeString writes it back; Files.lines streams it lazily (the ch.6 streams doorstep); Files.exists; the printf census cashed from ch.2',
  ],
  objectives: [
    'read the roster file back and check it against the fee census 10,400 / 2,080',
    'choose the byte or the character door for a given file and justify it',
    'price the old try/finally way’s three failures on the roster read',
    'walk a two-resource close order and name the suppressed exception',
    'route a roster read through the modern Files short doors',
  ],
  prerequisites: [
    'jav-checked-unchecked-priced',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks52a, ...blocks52b, ...blocks52c],
}

// ---------------------------------------------------------------------------
// Lesson 5.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson53: Lesson = {
  id: 'jav-annotations-wiring-layer',
  number: '5.3',
  title: 'Annotations: the Wiring Layer',
  concepts: [
    'the roster tool’s old answer was a naming convention: any method spelled lead-something means lead-capable — THE NAMING-PATTERN LIE: the old roster carried 3 methods spelled lead-something (leadKalsubai, leadRajgad, leadCleanup) but only 2 meant it; a misspelled convention fails SILENTLY',
    'THE STANDING CENSUS CASHED: @Override (the typo-catcher), @FunctionalInterface (the one-abstract-method verifier), @SuppressWarnings (the raw-type silencer), @Deprecated (the sunset marker — the compiler warns at every use) — four standing annotations, each doing work the naming convention cannot',
    'THE DECLARATION: @interface LedCapable { int maxSeats() default 24; } — the annotation TYPE declared like an interface with an @; the elements look like methods with defaults; the use @LedCapable(maxSeats = 24) on class Guide',
    'THE WIRING: reflection reads runtime annotations — Guide.class.isAnnotationPresent(LedCapable.class) true; the ordinary Trekker false; LedCapable led = Guide.class.getAnnotation(LedCapable.class); led.maxSeats() == 24; THE RETENTION CENSUS: SOURCE / CLASS / RUNTIME; THE TARGETS census: @Target({ElementType.METHOD, ElementType.TYPE}) — the misplaced use a compile error',
    'the craft close: the EJ verdicts — item 39 prefer annotations to naming patterns; item 40 consistently use @Override; item 41 marker interfaces (Serializable) versus annotations — both keep their jobs; the ecosystem wiring named as doorsteps only: @Test, @Entity / @Table, @Component',
  ],
  objectives: [
    'price the naming convention against the annotation on the roster (3 spelled, 2 meant)',
    'expand the standing census and say what each annotation checks',
    'declare an annotation type with an element and a default, and use it',
    'wire a tool by reflection: isAnnotationPresent, getAnnotation, the element read',
    'place an annotation on the retention ladder and say who can read it',
  ],
  prerequisites: [
    'jav-checked-unchecked-priced',
    'jav-try-with-resources-io-census',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks53a, ...blocks53b, ...blocks53c],
}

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
    'recite the unit census seat by seat, with every pinned number ready (500 / 250 / refused; 21 / 4.2; 10,400 / 2,080; 24)',
    'walk the concept map and name the law on each edge',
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

// ---------------------------------------------------------------------------
// Chapter 5 export
// ---------------------------------------------------------------------------

export const chapter5: Chapter = {
  number: 5,
  slug: 'exceptions-and-io',
  title: 'Exceptions, IO and Annotations',
  summary: 'What happens when a trip goes wrong? This chapter met the club\'s robustness machinery. First the exception hierarchy — checked versus unchecked — priced on the club\'s own RefundDeniedException and RatingBugException: the catch-or-declare rule, the refund walk 500/250/refused, the multi-catch, the chaining, and the EJ verdicts with their five standard doors. Then try-with-resources cleaned up the IO census — the roster file, the byte and character doors, the old way\'s three failures, the reverse close order, the suppressed exception, and the modern Files/Path short doors. Last came the annotation wiring layer — the standing census cashed, the @interface declaration, the reflection read, the retention ladder, and the naming-pattern lie priced. When a program breaks, these are the tools that keep it honest.',
  status: 'complete',
  lessons: [
  lesson51,
  lesson52,
  lesson53,
  lesson5R
  ],
  plannedLessons: [],
}
