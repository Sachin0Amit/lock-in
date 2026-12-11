import type { Block } from '../../../src/data/library/types'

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
    text: 'The Kalsubai van leaves the Pune stand at dawn, and on the morning of the departure Divya — 25, Delhi, tier T, the trekker who booked the 500-rupee seat — calls the desk to say she cannot come. The 2026 season of the Sahyadri Trek Club has run clean so far: ch. 1 filed the roster, ch. 2 typed every column and taught the mean craft, ch. 3 built the Member objects through the constructor census, and ch. 4 signed the contracts and cashed the Refundable default. Every one of those chapters had one quiet assumption baked into it: when a method is asked a question, it answers with a value. Now the club meets the case that breaks the assumption, because the honest answer to Divya’s call is not a number at all. It is a refusal — and this chapter, the robustness chapter, is about what a Java program does when the trip goes wrong.',
  },
  {
    kind: 'para',
    text: 'The old instinct is to smuggle the refusal through the return type. The desk’s first draft of the refund method returned an int, so the natural move was to reserve a special number: return -1 to mean "refused". Price that instinct honestly. A method’s return type is a promise about every value it can produce, and -1 is not a rupee amount any ledger will accept — yet nothing in the int type says so. The convention lives entirely in the programmers’ heads: every caller must remember to test for the magic number, the compiler cannot check a memory, and the one caller who forgets lets the -1 flow straight into the season’s arithmetic. A fee census that should read 10,400 quietly becomes 10,399, and nobody can say where the season lost a rupee.',
  },
  {
    kind: 'para',
    text: 'The deeper trap is that a reserved number only works while it stays impossible as a real answer. A method that returns -1 to mean failure is honest only while -1 can never be a legal result — and the moment a ledger adds adjustment entries, or a distance method uses negative values for direction, the magic number collides with the domain. The second old instinct, returning null, prices no better: it pushes the same check onto every caller, and a forgotten null check does not fail at the line that returned the null — it fails three methods later as a NullPointerException, one of the five standard doors this lesson will name in the craft close. The stack trace then points at the innocent line that tripped over the reference, not at the guilty line that manufactured it. Both instincts share one flaw: the failure travels through the same door as the answer, wearing the same clothes.',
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
    text: 'An exception is an object that carries failure information out of a method through an exit path separate from the return. When a method throws, it does not return a value at all: it exits immediately, execution does not resume at the caller’s next statement, and the runtime begins a search for an exception handler — code that can deal with this particular failure. The mission of the whole mechanism is exactly this transfer of control, from where the error occurred to a handler that can cope with it. And because an exception is a full-fledged object, it can carry more than a name: fields, accessors, a detailed message — the failure story in writing.',
  },
  {
    kind: 'para',
    text: 'Java’s answer, then, is a second exit path. A method that cannot complete its task does not fabricate a number; it throws an object that encapsulates the error information. The throw happens in one breath — construct the exception object, hand it to the throw keyword — and from that moment the method’s own remaining statements are skipped, its return value is never produced, and control belongs to the exception-handling mechanism. The runtime walks down the call stack looking for a handler that matches the thrown object’s type, and if it finds one, the handler runs; if it finds none, the thread halts and the console receives the failure story — the exception’s class name, its message, and the stack trace of every method that was on the way. Ch. 2 taught that a program’s control flow was decisions and loops; this is the third kind, the one that travels.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Exception',
        def: 'An object thrown out of a method when the method cannot complete its task — the alternative exit path. Every exception object descends from the class Throwable, the single root of the hierarchy.',
      },
      {
        term: 'Throw',
        def: 'The act of handing an exception object to the runtime with the throw keyword: throw new RefundDeniedException("the van leaves"). The method exits immediately and returns no value.',
      },
      {
        term: 'Exception handler',
        def: 'A catch clause prepared to receive a thrown exception of a matching type and deal with it — the code the search is looking for. Catching an exception transfers control to the handler instead of letting the thread halt.',
      },
      {
        term: 'Uncaught exception',
        def: 'A thrown exception for which no handler exists anywhere down the call stack. The thread of execution terminates and the console prints the exception’s type, message and stack trace.',
      },
      {
        term: 'Stack trace',
        def: 'The printed record of every method on the stack at the moment of the throw — the failure’s travel diary. The top line names the exception class and its detailed message; the frames below name the path the failure travelled.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'Before the hierarchy arrives, take the census of the doors through which an exception can leave a method — the ground book’s four situations, in the club’s own words. First, the method calls another method that declares a checked exception, and does not handle it: the failure passes straight through. Second, the method detects a condition it refuses to paper over and throws a checked exception itself, with a throw statement of its own. Third, the method commits a programming error — a bad cast, an out-of-bounds index, a null dereference — and the runtime throws on its behalf. Fourth, the runtime itself fails internally, which is nobody’s code and nobody’s fault to fix. The first two doors belong to the checked half of the tree and the compiler watches them; the third is the unchecked half, your responsibility in code; the fourth is the Error branch, and the next section prices all three honestly.',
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
    text: 'Every exception object in Java, thrown by anyone anywhere, is an instance of a class descended from Throwable — that is the law of the root, and the name is honest: if it can be thrown, it is a Throwable. Below the root the tree splits exactly once into two branches: Error and Exception. The split is not decorative; it is the whole classification. Error describes the internal failures and resource-exhaustion situations of the Java runtime system itself — the virtual machine’s own collapse — and the ground book’s verdict is blunt: you should not throw an object of this type, there is little you can do when one occurs beyond notifying the user and trying to terminate gracefully, and such situations are rare. When doing ordinary Java programming, the branch that matters is Exception — and Exception immediately splits again.',
  },
  {
    kind: 'para',
    text: 'The second split is the one this lesson prices: Exception divides into the exceptions that derive from RuntimeException and those that do not. The general rule of the ground book is the sharpest sentence in the chapter: a RuntimeException happens because you made a programming error; any other exception occurs because a bad thing, such as an I/O error, happened to your otherwise good program. Under RuntimeException live the failures that are your fault — a bad cast, an out-of-bounds array access, a null dereference — each one avoidable by a test the code could have run. Under the checked rest live the failures of the environment: trying to open a file that does not exist, trying to read past the end of a file, a network that went down between one sentence and the next. The distinction is honest even at the edges: you can check whether a file exists before opening it, but the file can be deleted in the instant after your check — existence depends on the environment, not just on your code.',
  },
  {
    kind: 'figure',
    caption: 'The exception tree. Throwable is the single root; it splits into Error and Exception, and Exception splits again into RuntimeException and the checked rest. The club’s two classes hang where the design put them: RefundDeniedException on the checked side — a recoverable refusal — and RatingBugException on the RuntimeException side — a programming error. The law strip carries the census: Error and RuntimeException are unchecked, the checked rest is checked.',
    svg: jav51TreeSvg(),
  },
  {
    kind: 'table',
    caption: 'The hierarchy census — four names, one verdict each, and the club’s own classes placed on their branches.',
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
    text: 'The name RuntimeException confuses everyone who first meets it, because of course all exceptions happen at run time — the name cannot possibly mean "exceptions that occur at run time". The fossil record explains it: the name survives from the prehistory of Oak, the language that became Java, whose run-time component itself generated the out-of-bounds and null failures, while the I/O failures came from some other component. The name records who threw first, not when things happen. The modern reading is the verdict that matters: RuntimeException means "your fault — a programming error", and its precise legal meaning is simply unchecked. Every exam register cashes this: RuntimeException, unchecked, programming error — three facts, one name.',
  },
  {
    kind: 'para',
    text: 'The Java Language Specification turns the shape of the tree into the two-word vocabulary the rest of this book uses. Any exception that derives from the class Error or the class RuntimeException is an unchecked exception; every other exception — everything under Exception that is not under RuntimeException — is a checked exception. The names are literal: checked exceptions are checked, by the compiler, which verifies that you provide handlers for all of them; unchecked exceptions are exempt from that check, because they are either beyond your control or conditions you should never have allowed in the first place. That single sentence is the pinned compiler census of this lesson: an unhandled checked exception is a compile error, and an unhandled unchecked exception compiles happily and dies at run time — if and when it is ever thrown.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Checked exception',
        def: 'An exception under Exception but not under RuntimeException — RefundDeniedException, the whole I/O family. The compiler checks that every method that might throw one either catches it or declares it: catch or declare.',
      },
      {
        term: 'Unchecked exception',
        def: 'An exception deriving from Error or from RuntimeException — the club’s RatingBugException among them. The compiler never demands a handler; the code compiles and the failure, if it happens, strikes at run time.',
      },
      {
        term: 'Error',
        def: 'The Throwable branch reserved for the runtime’s own internal failures and resource exhaustion. Unchecked by the language, and by strong convention never thrown by application code — not a door your program opens.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Two club classes, two branches — a design decision, not an accident',
    text: 'Where a class sits in the tree is a choice the club makes once and every caller lives with. RefundDeniedException extends Exception, the checked branch, because a refused refund is a recoverable condition: the member can rebook the next departure, and the desk wants every caller forced to confront that possibility — the compiler itself will do the forcing. RatingBugException extends RuntimeException, the unchecked branch, because a rating bug is a programming error: no handler on earth fixes a wrong index, the fix is in the code, and demanding handlers everywhere would only bury the bug under ceremony. Effective Java’s item 70 says exactly this: use checked exceptions for conditions from which the caller can reasonably be expected to recover, and runtime exceptions for programming errors. The club’s two classes are that verdict, priced.',
  },
  {
    kind: 'para',
    text: 'So the tree is drawn and the vocabulary is fixed, and the lesson now does what every pin in this chapter does: it prices the census on the club’s own ledger. First comes the checked half — the refund desk, the throws declaration that advertises the failure door beside the return type, and the catch-or-declare rule that makes the compiler itself a party to every cancellation. Then comes the unchecked half — the ratings board, the honest mean of the census, and the index-5 walk that dies on a length-5 array. Both halves end at the same place, the craft close: one handler for two unrelated types, a cause chained through getCause, and five standard doors to reach for before inventing a sixth.',
  },
]
