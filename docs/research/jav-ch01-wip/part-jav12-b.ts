import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE DIAMOND PRICED: C++ multiple inheritance       */
/* (two parents, one field, ambiguous) vs Java's one superclass +     */
/* many stateless interfaces. Two panels.                             */
/* ------------------------------------------------------------------ */

function jav12DiamondSvg(): string {
  const parts: string[] = []
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 470" role="img" aria-label="The diamond priced: on the left, C++ multiple inheritance with two parents each carrying a headcount field, so the child state is ambiguous; on the right, Java with one superclass carrying the state and many interfaces carrying contracts and no fields">`
  )
  parts.push(`<defs>` +
    `<marker id="jd12-slate" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#64748b"/></marker>` +
    `<marker id="jd12-ink" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#1e293b"/></marker>` +
    `<marker id="jd12-blue" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>` +
    `</defs>`)
  // panel frames
  parts.push(`<rect x="12" y="14" width="420" height="440" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<rect x="448" y="14" width="420" height="440" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)

  // ---- left panel: the C++ diamond of state ----
  parts.push(
    `<text x="222" y="40" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">C++ — multiple inheritance</text>`
  )
  parts.push(
    `<text x="222" y="58" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">two parents, one field, two states</text>`
  )
  parts.push(`<rect x="152" y="72" width="140" height="30" rx="6" fill="#334155"/>`)
  parts.push(
    `<text x="222" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">Base</text>`
  )
  parts.push(`<rect x="48" y="150" width="160" height="54" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(
    `<text x="123" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1e293b">Parent A</text>`
  )
  parts.push(`<rect x="79" y="178" width="88" height="18" rx="9" fill="#d97706"/>`)
  parts.push(
    `<text x="123" y="191" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">headcount</text>`
  )
  parts.push(`<rect x="246" y="150" width="160" height="54" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(
    `<text x="326" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1e293b">Parent B</text>`
  )
  parts.push(`<rect x="282" y="178" width="88" height="18" rx="9" fill="#d97706"/>`)
  parts.push(
    `<text x="326" y="191" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">headcount</text>`
  )
  parts.push(`<circle cx="222" cy="187" r="12" fill="#dc2626"/>`)
  parts.push(
    `<text x="222" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">?</text>`
  )
  parts.push(`<rect x="142" y="278" width="160" height="40" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(
    `<text x="222" y="302" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1e293b">Child</text>`
  )
  parts.push(`<line x1="222" y1="102" x2="123" y2="150" stroke="#64748b" stroke-width="1.5" marker-end="url(#jd12-slate)"/>`)
  parts.push(`<line x1="222" y1="102" x2="326" y2="150" stroke="#64748b" stroke-width="1.5" marker-end="url(#jd12-slate)"/>`)
  parts.push(`<line x1="123" y1="204" x2="200" y2="278" stroke="#64748b" stroke-width="1.5" marker-end="url(#jd12-slate)"/>`)
  parts.push(`<line x1="326" y1="204" x2="244" y2="278" stroke="#64748b" stroke-width="1.5" marker-end="url(#jd12-slate)"/>`)
  parts.push(
    `<text x="222" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#dc2626">child reads headcount — which copy?</text>`
  )
  parts.push(
    `<text x="222" y="362" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">the diamond of state: state arrives twice</text>`
  )
  parts.push(
    `<text x="222" y="400" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-style="italic" fill="#64748b">the C++ repair — virtual inheritance — is priced:</text>`
  )
  parts.push(
    `<text x="222" y="418" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-style="italic" fill="#64748b">one more mechanism to learn, with subtle rules</text>`
  )

  // ---- right panel: Java's answer ----
  parts.push(
    `<text x="658" y="40" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">Java — one superclass, many interfaces</text>`
  )
  parts.push(
    `<text x="658" y="58" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">state on one path · contracts on many</text>`
  )
  parts.push(`<rect x="573" y="72" width="170" height="54" rx="6" fill="#334155"/>`)
  parts.push(
    `<text x="658" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">TrailEvent</text>`
  )
  parts.push(`<rect x="614" y="102" width="88" height="18" rx="9" fill="#d97706"/>`)
  parts.push(
    `<text x="658" y="115" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">headcount</text>`
  )
  parts.push(`<rect x="466" y="170" width="150" height="48" rx="6" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 3"/>`)
  parts.push(
    `<text x="541" y="190" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb">«interface»</text>`
  )
  parts.push(
    `<text x="541" y="208" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1e293b">GuidedWalk</text>`
  )
  parts.push(`<rect x="700" y="170" width="150" height="48" rx="6" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 3"/>`)
  parts.push(
    `<text x="775" y="190" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb">«interface»</text>`
  )
  parts.push(
    `<text x="775" y="208" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1e293b">FundRaiser</text>`
  )
  parts.push(`<rect x="573" y="288" width="170" height="40" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(
    `<text x="658" y="312" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1e293b">ClubEvent</text>`
  )
  parts.push(`<line x1="658" y1="126" x2="658" y2="288" stroke="#1e293b" stroke-width="1.5" marker-end="url(#jd12-ink)"/>`)
  parts.push(
    `<text x="668" y="158" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">extends — at most one</text>`
  )
  parts.push(`<line x1="541" y1="218" x2="610" y2="288" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 3" marker-end="url(#jd12-blue)"/>`)
  parts.push(`<line x1="775" y1="218" x2="706" y2="288" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 3" marker-end="url(#jd12-blue)"/>`)
  parts.push(
    `<text x="540" y="260" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb">implements</text>`
  )
  parts.push(
    `<text x="776" y="260" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb">implements</text>`
  )
  parts.push(
    `<text x="658" y="352" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">interfaces carry no fields — no diamond of state</text>`
  )
  parts.push(
    `<text x="658" y="370" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">contracts multiply; state arrives on one path</text>`
  )
  parts.push(
    `<text x="658" y="404" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-style="italic" fill="#64748b">the price: indirection — a promised call is</text>`
  )
  parts.push(
    `<text x="658" y="418" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-style="italic" fill="#64748b">honored by way of the contract</text>`
  )
  parts.push('</svg>')
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Lesson 1.2 — The Design Bets Priced — middle third                  */
/* ------------------------------------------------------------------ */

export const blocks12b: Block[] = [
  {
    kind: 'heading',
    text: 'The GC bet — the leak ledger priced',
  },
  {
    kind: 'para',
    text: 'The sixth removal left a hole with an obvious question in it: if no free call exists, who returns memory to the machine? The answer is the garbage collector — the runtime component that discovers which objects are unreachable, meaning no chain of references from anywhere the program can still act reaches them, and reclaims their memory automatically. Lesson 1.1 counted the collector among the JVM’s five runtime services, alongside class loading and verification, JIT compilation, thread scheduling, and security; this section prices it. As with every bet in this lesson, the price is only legible against the world the bet replaced, so we start with a walk of C’s manual ledger.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The garbage collector, defined',
    text: 'A garbage collector is the JVM component that reclaims the memory of unreachable objects — objects no live reference chain reaches — on its own schedule, without any statement in the program. It rests on two assumptions: allocation is frequent and cheap, and reachability, not intent, is the signal for liveness. Everything the collector does follows from the second assumption — including both its benefits and its prices.',
  },
  {
    kind: 'para',
    text: 'Price the C side first. In C, every dynamic record is a malloc, and every malloc must be matched by a free, and the discipline has exactly three ways to fail. The leak: the last reference to a block is lost before the block is returned, and the memory is simply gone for the life of the process — pages pile up like a ledger nobody reconciles. The dangling pointer: the block is returned while a reference to it still exists, and the reference now points into memory the allocator has already handed to someone else. The double free: the same block is returned twice, and the allocator’s bookkeeping corrupts. Each failure mode is silent: the program keeps running, wrongly, until it does not. C++ inherited the same trio; Java priced the whole family out of the language.',
  },
  {
    kind: 'para',
    text: 'Now price the same season on the club. Divya keeps the 2026 ledger in working memory while she reconciles it: twelve trip records, the club’s twelve trips over its three trails. At the end of the season, three of the twelve records are abandoned — superseded drafts whose references were dropped during cleanup, reachable by nobody. In C, those three abandoned records are the trap. A disciplined C programmer must free a record before dropping the last reference to it — that is the discipline the whole culture of manual memory management exists to enforce — and the honest bad case on a tired Friday is nine frees, three leaks. In Java the ledger needs no such discipline, because the language has no free to forget to call. The shape of the walk, in code, is almost anticlimactic.',
  },
  {
    kind: 'algorithm',
    title: 'The shape of the ledger walk in Java',
    lines: [
      {
        code: 'TripRecord kalsubai = new TripRecord("Kalsubai", 1646);',
        note: 'an object is born on the heap; the variable holds a reference, not the object',
      },
      {
        code: 'TripRecord rajgad = new TripRecord("Rajgad", 1318);',
        note: 'a second object, a second reference',
      },
      {
        code: 'kalsubai = rajgad;',
        note: 'the Kalsubai record is now abandoned — no reference reaches it, and nothing was freed',
      },
      {
        code: '// there is no free() call in Java',
        note: 'the collector will reclaim the abandoned record on its own schedule',
      },
    ],
    note: 'Three statements of ledger code; reclamation is the runtime’s business, not the ledger’s.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price the GC bet on the club ledger',
    steps: [
      'Take the season census: 12 trip records in memory — the club’s 12 trips over its 3 trails — and 3 of the records abandoned, superseded drafts no reference reaches.',
      'So the live ledger holds 9 records; the abandoned 3 are unreachable by definition.',
      'Now price the C walk: 12 malloc calls owed, 12 free calls demanded, and the abandoned 3 cannot be freed after the fact — the honest tired-Friday exit is 9 frees and 3 leaks.',
      'Price the Java walk: 12 objects on the heap and 0 free calls, because the language offers none; the collector’s reachability walk finds the 3 abandoned records unreachable and reclaims them.',
      'Check the columns: solved — leaks, dangling pointers, and double frees become unwriteable, because the call that triggers each failure does not exist.',
      'Hence the charge: the collector’s own overhead, its pauses, and the control surrendered — the ledger no longer decides when memory returns.',
    ],
    answer: '0 free calls needed; 3 abandoned records reclaimed by the collector; 9 live records kept.',
  },
  {
    kind: 'para',
    text: 'The price column deserves its own reading, because the 1995 brochure did not print it. The collector charges three things. First, pauses: to walk the heap coherently, the collector must at times stop program threads — the stop-the-world pause that early JVMs made notorious and modern collectors have spent careers shrinking. Second, overhead: the collector’s bookkeeping consumes memory and processor cycles the program never asked to spend, because reachability is not free to compute. Third, the unreachable-but-not-useless trap: the collector’s only liveness signal is reachability, not intent, so an object the program still wants but has quietly stopped referencing — a cache whose last handle was dropped, a listener nobody unregistered — is reclaimed as eagerly as any garbage. The bet says these prices are worth paying for the average program, and the server world has spent decades voting yes. The betting stays honest only if the price column is printed anyway.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Where the books split the ground',
    text: 'The GC bet is where three books meet, and the borders are deliberate. Operating Systems owns the theory of memory management — what a heap is for, how allocation strategies differ, what an allocator must guarantee; this book never re-derives that theory, it exercises it through the JVM’s collector. The DLD book’s two-worlds honesty returns in ch.2, when a reference turns out to be a pattern of bits whose meaning the type system supplies. And the Object-Oriented Programming book owns the design consequence: once the collector owns object lifetimes, object design stops being about lifetimes and starts being about responsibilities.',
  },
  {
    kind: 'para',
    text: 'Notice what the collector bet shares with the removals: it moves a failure mode out of the program and into the machine. The next bet makes the same move in the world of types — and its price, indirection, is the one Java programmers feel every working day.',
  },
  {
    kind: 'heading',
    text: 'One superclass, many interfaces — the diamond priced',
  },
  {
    kind: 'para',
    text: 'The second buzzword, Object-Oriented, hides the hardest problem in the ledger. C++ allows multiple inheritance: one class may inherit state and behavior from two parents at once. The power is real — a club event genuinely is both a guided walk and a fund-raiser — and so is the trap. Suppose both parent classes carry a field named headcount, each holding its own copy of the count. The child class now holds two headcounts, and the phrase “the event’s headcount” has two candidate answers. Draw the family tree — one shared ancestor above, two parents in the middle, one child below — and the shape is a diamond; because the ambiguity is about state, the literature calls it the diamond of state. C++ priced its own repair — virtual inheritance, which promises the child a single shared copy of the ancestor — and the repair is itself priced: one more mechanism to learn, with rules subtle enough that whole style guides forbid the combination.',
  },
  {
    kind: 'figure',
    caption:
      'The diamond priced, two panels. Left — C++ multiple inheritance: two parents each carrying their own headcount field, so the child’s state is ambiguous. Right — Java’s answer: one superclass carrying the state once, many interfaces carrying contracts and no fields — the diamond of state cannot form, but the contracts multiply.',
    svg: jav12DiamondSvg(),
  },
  {
    kind: 'para',
    text: 'Java’s answer is structural rather than mechanical. A class in Java has exactly one superclass — the single class it extends, from which it inherits state and behavior — and as many interfaces as its designer finds useful. An interface is a named contract: a list of method promises, carrying no object state and no instance fields. Later chapters add nuances — an interface may hold constants, and recent Java lets a contract grow default behavior — but the state law does not change: no interface ever carries an object’s fields. Because state arrives on exactly one path, the two-parent headcount situation is unwriteable; because contracts carry no state, they may multiply without collision. The columns follow directly. Solved: the diamond of state cannot form. Charged: indirection — every promise made through an interface is honored by way of the contract rather than through the concrete class, and the reader must open more than one file to see the whole shape of a design.',
  },
  {
    kind: 'para',
    text: 'On the club’s terms: a ClubEvent extends TrailEvent — the one superclass, which owns headcount and every other piece of shared state exactly once — and implements GuidedWalk and FundRaiser, two contracts that promise behavior without carrying fields. Ask for the event’s headcount and there is exactly one answer; ask whether the event can lead a walk or collect donations, and two separate promises answer. The rule of thumb that the Object-Oriented Programming book will defend at length: inherit state once, promise behavior many times, and when you are tempted to inherit twice, compose instead — put a second object inside and delegate to it. Chapter 3 implements the rule in Java syntax; the doctrine belongs to the OOP book, and this book owns only the language.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the diamond both ways',
    steps: [
      'Take the club’s event: one ClubEvent that must be both a guided walk and a fund-raiser, and both roles plausibly need a headcount.',
      'Walk it the C++ way: ClubEvent inherits GuidedWalk and FundRaiser, each carrying its own headcount field, and the event now holds two headcounts — the diamond of state.',
      'So the question “which headcount?” is ambiguous, and C++’s own repair, virtual inheritance, is priced as one more mechanism with subtle rules.',
      'Now walk it the Java way: ClubEvent extends TrailEvent, which owns headcount exactly once, and implements GuidedWalk and FundRaiser, two stateless contracts.',
      'Check the paths: state arrives on one path, so the diamond of state cannot form; the two promises arrive on two paths, so the contracts multiply.',
      'Hence the answer and its price: one superclass, many interfaces — no ambiguity, bought with indirection on every promised call.',
    ],
    answer: 'one superclass (TrailEvent, owning headcount once) + many interfaces (GuidedWalk, FundRaiser) — zero ambiguity; the price is indirection.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'superclass',
        def: 'the single class a Java class extends; state and behavior flow down this one path, so a class never inherits a field twice.',
      },
      {
        term: 'interface',
        def: 'a named contract of method promises; it carries no object state, so a class may implement many interfaces without ever duplicating a field.',
      },
      {
        term: 'diamond of state',
        def: 'the multiple-inheritance ambiguity in which a child inherits the same field through two parents, leaving “which copy?” unanswerable; unwriteable in Java by construction.',
      },
      {
        term: 'indirection',
        def: 'the price of contracts: a call made through an interface reaches the object by way of the promise rather than the concrete class.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'Two more bets priced: checked exceptions and threads',
  },
  {
    kind: 'para',
    text: 'The Robust buzzword hides the most argued bet in the language. In C, error signaling is convention: return a sentinel value, set a flag, hope the caller checks — nothing in the language enforces the hope. The 1995 designers bet that programmers forget, especially in a hurry, so the compiler demands a recovery list. A Java method that can fail in a named, foreseeable way must say so in its signature with a throws clause, and every caller must either handle that named failure or redeclare it for its own callers. These are checked exceptions: failures the compiler refuses to let you ignore. The columns price cleanly. Solved: forgotten recovery is no longer a runtime surprise but a compile-time error, and the failure path is visible in the signature, in the documentation, and in the review. Charged: ceremony — every caller in the chain writes the recovery list even when the sensible recovery is to pass the failure upward unchanged, and some failures turn out not to be worth naming.',
  },
  {
    kind: 'algorithm',
    title: 'The recovery list, priced',
    lines: [
      {
        code: 'public void book(String trail) throws TrailClosedException {',
        note: 'the recovery list: the signature admits a named failure',
      },
      {
        code: '    // quota full, trail closed, weather red — the named way this can fail',
        note: 'the body may raise TrailClosedException toward the caller',
      },
      {
        code: '}',
      },
      {
        code: 'stc.book("Kalsubai");',
        note: 'this call does not compile until the caller handles TrailClosedException — or declares it onward',
      },
    ],
    note: 'The caller’s bill is the ceremony: the same decision (pass it upward) that was free in C now costs a line of code and a moment of thought.',
  },
  {
    kind: 'para',
    text: 'The bet comes with an explicit escape hatch, priced both ways. RuntimeException and Error are the unchecked exceptions: the compiler demands no recovery list for them, because they name failures no reasonable caller can be expected to repair on the spot — a null where an object was required, the runtime out of memory. The hatch is genuinely double-edged. Read generously, it keeps the ceremony for failures a caller can plan for and spares the program boilerplate for the ones it cannot. Read cynically, it is a loophole through which a tired designer reclassifies every foreseeable failure as a runtime surprise and quietly deletes the bet’s whole benefit. The argument is old, honest, and deliberately unfinished in this course: chapter 5 implements exceptions properly and delivers the verdict we will keep. What chapter 1 can already price is the shape — a language containing one promise the compiler enforces and one escape the compiler ignores, with every Java programmer since 1995 obliged to decide which side of that line each failure belongs on.',
  },
  {
    kind: 'para',
    text: 'The tenth buzzword, Multithreaded, prices a bet the census keeps separate from the three additions: concurrency is built into the language and the library, not bolted on afterward. A thread is an independent stream of execution through the same program, and the 1995 motivation was responsiveness — a program that waits on the network or the user need not freeze everything else while it waits. The named preview belongs to the club. The booking counter: Bala and Chetan both tap to claim the last seat on the Kalsubai trip at the same moment; two threads both read one seat remaining, both decide, and the club overbooks. That is the race condition, and it is the ch.7 preview — the language supplies the tools (synchronized blocks, locks, atomic classes), but the correctness remains the programmer’s. The price column is subtle and worth stating precisely: a language that makes concurrency look easy invites programs that assume it is. The Operating Systems book owns the scheduling theory — what a thread is to an operating system, how a scheduler interleaves them; this book exercises that theory through the JVM’s thread scheduler, one of the five runtime services counted in lesson 1.1.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The additions ledger, recited',
    text: 'The removals deleted six failure modes; the additions priced three machines to stand behind them, with the threads bet priced beside them. Garbage collection: solves leaks, dangling pointers and double frees; charges pauses, overhead, and a reachability-only notion of usefulness. Interfaces: solve the diamond of state; charge indirection on every promised call. Checked exceptions: solve forgotten recovery; charge ceremony on every caller — with RuntimeException and Error priced as the unchecked escape. Threads: solve frozen waiting; charge a standing invitation to the race condition. Read the two lists together and the 1995 design comes into focus: the program is smaller, and the machine around it is larger.',
  },
]
