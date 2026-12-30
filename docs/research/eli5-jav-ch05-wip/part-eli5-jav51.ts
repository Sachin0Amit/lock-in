import type { Block, Lesson } from '../../src/data/library/types'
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

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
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

