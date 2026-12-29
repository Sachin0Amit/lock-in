import type { Block, Lesson } from '../../src/data/library/types'
export const blocks12a: Block[] = [
  {
    kind: 'heading',
    text: 'Every language makes bets — and every bet has a price',
  },
  {
    kind: 'para',
    text: 'Watch Asha work. She is the treasurer of the Sahyadri Trek Club, and she prices the club’s 2026 season on a ledger — a big book of choices, written line by line. Every line on her ledger gets two columns. One column names the problem the choice solves. The other names the price it charges. And a line with an empty price column? That is a line Asha refuses to trust. Every programming language is a ledger of bets too. Its designers held beliefs about how programs actually break — which mistakes programmers make in a hurry, which machine limits bite hardest, who ends up paying for the repair — and they wrote those beliefs directly into the language. This lesson reads Java the way Asha reads a season. A language advertised only through its benefit column is a brochure. A language read honestly is a ledger.',
  },
  {
    kind: 'para',
    text: 'Java’s bets were written down in 1995. They were priced against one specific opponent: **C++**, the dominant systems language of that world. The designers at Sun believed that large programs break most often through memory misuse. Pointers walked off the ends of arrays. Memory freed while references to it still exist. Leaks that grow quietly until the machine kneels. And they believed the people who pay are the maintainers — the programmers who arrive after the original author has moved on. Nearly every design decision priced in this lesson follows from that one belief. Lesson 1.1 covered the platform side of the story: the promises the compiler and the JVM each make about class files and bytecode. This lesson prices the language side. What did the 1995 designers delete? What did they add in its place? And what did each move cost?',
  },
  {
    kind: 'para',
    text: 'Who pays decides how a bet is priced. If you pay for your own messes, you can write quickly. If strangers pay for your messes, you must write carefully. A language that believes programmers pay will price for convenience. A language that believes maintainers pay will price for legibility and safety — even when the original author must write a little more. Java priced almost everything for the maintainer. The recovery list a caller must write. The exception that cannot be quietly ignored. The array access that cannot be skipped. These are all bills sent to the author, to spare the reader. Keep that asymmetry in mind through the whole ledger. It is the clearest signature of the 1995 design. It explains why Java programs read so uniformly. And it explains why Java code is so often accused of **ceremony** — extra written steps, kept for safety, not for fun.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Oak, 1991 — the four-year road to Java',
    text: 'The language that became Java was born at Sun Microsystems in 1991. A group led by James Gosling set out to build a language for consumer electronics — set-top boxes and remote controls. Those machines had little memory. And worse, for a language writer, nobody could agree which processor would sit inside them. Small code and no architecture allegiance pushed the team toward one clever trick. The language would compile to intermediate code — a half-way code, between source and machine — for a virtual machine, a pretend computer done in software. Gosling called the language Oak. It was renamed Java. And the renamed language was shown to the world at the SunWorld gathering in 1995 — four years from first sketch to launch, with a good part of the middle spent failing to sell the original consumer-electronics idea. The name changed. The architecture-neutral bet underneath it never did.',
  },
  {
    kind: 'para',
    text: 'The first business plan died, and this book will not pretend otherwise. Java’s 1995 launcher was the **applet** — a small program shipped inside a web page and run by the browser itself. A visitor needed no installation. Only a Java-enabled browser. Had our club existed then, a live trail-map applet on the club page would have been the obvious use. The applet bet died with the browser plug-ins. Browser vendors, burned by a long run of security incidents, removed the machinery that ran downloaded code. Delivering Java programs through a browser is now a distant memory. What survived is the interesting part. The platform bets — bytecode, garbage collection, memory safety — never depended on the browser. They are the reason the language is still with us as the club year 2026 runs.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'design bet',
        def: 'a decision written into a language that trades a real problem for a real price; every bet in this lesson carries both columns, and a claim with no price column is just marketing.',
      },
      {
        term: 'problem solved',
        def: 'the first ledger column — the way the program fails, which the bet deletes or prevents; for the removals, the C++ failure mode the deleted feature made possible.',
      },
      {
        term: 'price charged',
        def: 'the second ledger column — what the bet costs: speed, control, ceremony (extra written steps), or the power to say things compactly, all surrendered to buy the first column.',
      },
      {
        term: 'buzzword census',
        def: 'the eleven-word list from the 1995 Sun white-paper overview, kept in the Horstmann order as this course’s count of the design goals.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'In the year of the launch, Sun also published a white paper stating the design goals of the new language. Its short overview was organized around eleven buzzwords. The order used here is the canonical one from Horstmann’s overview: Simple, Object-Oriented, Distributed, Robust, Secure, Architecture-Neutral, Portable, Interpreted, High-Performance, Multithreaded, Dynamic. Read as marketing, several of the words sound embarrassing. Interpreted and High-Performance even sit next to each other, promising opposite things. Read as bets, each word names a problem the designers believed was worth paying to solve. And each hides a price that this lesson or a later chapter will print. That is exactly how we will read them: as a census of design bets, not as a slogan.',
  },
  {
    kind: 'table',
    caption: 'The white-paper census — eleven buzzwords in the Horstmann order, each with the seat that prices its bet',
    head: ['position', 'buzzword', 'where its bet is priced'],
    rows: [
      ['1', 'Simple', 'this lesson — the removal ledger'],
      ['2', 'Object-Oriented', 'the OOP book owns the concepts; ch.3 implements them in Java'],
      ['3', 'Distributed', 'the networking library — a later chapter of this book'],
      ['4', 'Robust', 'this lesson — the pointer removal, the GC bet, checked exceptions'],
      ['5', 'Secure', 'the applet’s death (this lesson) and the verifier (lesson 1.1)'],
      ['6', 'Architecture-Neutral', 'lesson 1.1 — bytecode and the class file'],
      ['7', 'Portable', 'ch.2 — the fixed-size primitive types'],
      ['8', 'Interpreted', 'lesson 1.1 — the interpreter and the REPL'],
      ['9', 'High-Performance', 'lesson 1.1 — the three JIT tiers'],
      ['10', 'Multithreaded', 'this lesson — the threads bet; the race walks in ch.7'],
      ['11', 'Dynamic', 'ch.5 — runtime type information'],
    ],
  },
  {
    kind: 'para',
    text: 'Two reading notes before the census becomes a ledger. First, the table is a map of promises, not a ranking. Every word is a design goal the 1995 paper claimed. The honest work — which claims aged well, which did not — is exactly the pricing exercise this lesson performs on Simple, Robust and Multithreaded. Second, the forward references are real. When a buzzword is forwarded to chapter 5 or to the Object-Oriented Programming book, that is not a shrug. It is a receipt, saying the bet is priced elsewhere in the curriculum. Interpreted is the cautionary example. The 1995 claim promised rapid, exploratory development. The honest repair only arrived with the jshell read-eval-print loop in Java 9 (2017) — a window where you type Java and it answers at once. A census that admits which claims needed years of repair is worth more than one that admits nothing.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The AP and OCA registers',
    text: 'Buzzword identification and the removal census are standing trivia ground on the OCA and OCP certification registers. Expect an item that names a buzzword and asks which design decision served it. On the AP CS A side, nothing quizzes the history directly. What AP questions do reward is fluency in the consequences, because predict-the-output items from ch.2 onward quietly assume the removals — no pointer arithmetic, no unsigned tricks, no goto. The priced bets then become the find-the-bug spine of ch.3 and beyond. When an exam fragment misbehaves, ask which bet’s price column you have just met.',
  },
  {
    kind: 'heading',
    text: 'The removal ledger — how the Simple bet was priced',
  },
  {
    kind: 'para',
    text: 'The first buzzword, Simple, was priced almost entirely as deletion — things thrown away. The designers counted the rarely used, poorly understood, confusing corners of C++, and removed them wholesale. Six removals in the census. Each of the six names a C++ feature, the failure mode it enabled, and what Java charges in exchange. And the removals are not six independent opinions. They are one argument: the failure modes were expensive enough that whole mechanisms, not just warnings, had to go.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'No pointer arithmetic — a reference cannot be walked off an array.',
      'No operator overloading — with a single sanctioned exception, the + that joins String values.',
      'No unsigned types — one honest signed world; unsigned arithmetic served by library methods.',
      'No goto — the word stays reserved in the grammar, but no statement uses it.',
      'No header files — the class is the unit; the package is the boundary.',
      'No manual memory management — malloc and free are banished; the collector owns the heap.',
    ],
  },
  {
    kind: 'para',
    text: 'One fairness note before the walk. C++ did not include these features to cause harm. Each was an engineering answer to a real problem. And C++ programmers of 1995 will defend several of them to this day. Our own Divya is one of them — she wrote C++ for years before joining the club. The Java claim was never that the features were worthless. The claim was this: in the programs Java wanted — large, long-lived, maintained by people who did not write them — the failure modes cost more than the features earned. That is a bet about programs and their readers. It is not an insult to a neighboring language. And it is exactly the kind of claim a two-column ledger can price honestly.',
  },
  {
    kind: 'para',
    text: 'The first removal is the deepest. In C and C++, a **pointer** is a raw address — a house number for a byte. And the language lets you do arithmetic on it. Add one, and you step past the end of an array. Now you are reading whatever bytes live there. The neighboring variable, perhaps. Or a region no object owns. Java replaces the pointer with a **reference** — a handle that points at an object without telling you the object’s address. References cannot be added to. They cannot be subtracted from. They cannot be pushed past an array’s end. Every array access is checked against the array’s length, so a reference cannot be walked off an array. The problem column is enormous: whole families of memory-corruption bugs become unwriteable. The price column is real too. The bounds check costs a little at every access. And the address-level tricks that systems programmers legitimately need are simply gone. Java is not the language for writing a device driver.',
  },
  {
    kind: 'para',
    text: 'The second removal: C++ lets a class redefine what +, −, == and friends mean for its own types. That reads beautifully in the class’s home file. It reads opaquely everywhere else. **Operator overloading** — letting each class pick its own meanings for the operator signs — was removed from Java entirely. Every operator means exactly one thing. Well, almost. One sanctioned exception survives: + concatenates String values, meaning it glues text pieces together. The club meets the exception every week. The banner line for a trail report is stitched together from a name and a suffix. Why is this exception safe? Because its meaning is fixed by the language rather than chosen by each class. Nobody gets to make + mean subtraction on their own type.',
  },
  {
    kind: 'algorithm',
    title: 'The one sanctioned overloading — + on String',
    lines: [
      {
        code: 'String trail = "Kalsubai" + " trail";',
        note: 'the single overloaded operator: + joins String values',
      },
      {
        code: 'System.out.println(trail);',
        note: 'prints Kalsubai trail — one line of output',
      },
      {
        code: 'String peak = trail + " — " + "1,646 m";',
        note: 'concatenation chains left to right, and the chain always ends in a String',
      },
    ],
    note: 'No class may redefine any operator. The + on String is the language’s own exception, not a license.',
  },
  {
    kind: 'para',
    text: 'The third removal is quieter. C and C++ offer unsigned integer flavors — flavors where the top bit means size, not sign. A single operand of the wrong flavor silently changes what comparison and division mean. Java’s answer is the honest int: every integer type is signed — it can go below zero — the signed world is the only world, and the meaning of arithmetic does not change between flavors. When a protocol or a hash computation genuinely needs unsigned arithmetic, the standard library serves it. Methods such as Integer.compareUnsigned and Integer.toUnsignedString do the work in plain method calls. The price is a little verbosity where C was terse. The dividend lands under the Portable buzzword. Because the language specification fixes the size and behavior of every primitive type — rather than letting compiler vendors choose — the same program computes the same answers everywhere. Chapter 2 prices the types in full, and the DLD book’s two-worlds honesty echoes there: a number is a pattern of bits until a type says what the pattern means.',
  },
  {
    kind: 'para',
    text: 'The fourth removal looks like a joke until you price it. The word goto is a reserved word in Java. The grammar sets the token aside. No program may use it as a name. And yet no goto statement exists in the language. Removing unrestricted jumps preserves **structured control flow** — every loop and every branch in chapter 2 has one way in and one way out. That is what makes programs teachable and testable at all. The rare disciplined jump that a big loop genuinely wants is written as a labeled break: a jump with a named destination, and no way to land in the middle of an unrelated block. The price column is nearly empty. That is the point. This is the one removal the C++ heritage could not defend.',
  },
  {
    kind: 'para',
    text: 'The fifth removal reorganizes the file cabinet. In C and C++, a type is described twice. Once in a **header file** — a card that tells other files what the type looks like. Once in the implementation file that owns the code. And the two copies drift apart. That is the classic double-maintenance bug. The header says one thing. The code does another. And the linker believes the header. Java has no header files: the class is the unit. One declaration carries both shape and code, and the compiler reads exactly what it needs from compiled class files. The **package** — a named group of classes, the boundary that decides what is visible outside — takes over the header’s job of saying what the world may see. The price was felt on 1995-era machines. To see a class’s shape, the compiler must read a whole compiled unit rather than a one-line declaration. On this side of history, that price rounds to zero.',
  },
  {
    kind: 'para',
    text: 'The sixth removal is the one the platform actually cashes. C’s malloc asks the system for a block of memory. C’s free hands the block back. And correct C code must return every block exactly once — no more, no less, no early. Java banishes both calls. Objects are created on the **heap**, the pool of memory the runtime owns. And nothing in the language hands that memory back. What reclaims it is the **garbage collector** — the cleaner that finds forgotten objects and sweeps their memory away. The collector is the first of the three additions priced in the sections ahead. The removal and the addition are two ends of one bet.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Deletion is only half the simple bet',
    text: 'The six removals are not a claim that the C++ features were useless. They are a claim that in the programs Java was designed for, the failure modes outweighed the features. Notice the pattern in the ledger so far. Every removal is paired with something the platform does on your behalf. Bounds checks for pointer arithmetic. One fixed meaning for operators. Library methods for unsigned arithmetic. Structured statements for goto. The class file for headers. The collector for free. A bet takes the scissors out of your hand. Then it assigns a machine to do the cutting. The next sections price the machines.',
  },
  {
    kind: 'figure',
    caption:
      'The design ledger, club style: the six removals (blue) and the three additions (emerald), each priced in two columns — problem solved against price charged — and no row leaves the price column empty.',
    svg: jav12LedgerSvg(),
  },
  {
    kind: 'para',
    text: 'The ledger plate above is the whole lesson in one picture. The sections that follow walk its rows in full. We start with the addition that stands behind the sixth removal. Why that one? Because it is the one the 1995 audience argued about most: the garbage collector, priced on the club’s own season ledger.',
  },
]

// ---------------------------------------------------------------------------
// seat 12 part part-jav12-b.ts
// ---------------------------------------------------------------------------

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
    text: 'The GC bet — pricing the club’s leak ledger',
  },
  {
    kind: 'para',
    text: 'The sixth removal left a hole with an obvious question in it. If no free call exists, who returns memory to the machine? The answer is the garbage collector — the runtime component that discovers which objects are unreachable, meaning no chain of references from anywhere the program can still act reaches them, and reclaims their memory automatically. Lesson 1.1 counted the collector among the JVM’s five runtime services, alongside class loading and verification, JIT compilation, thread scheduling, and security. This section prices it. As with every bet in this lesson, the price is only readable against the world the bet replaced. So we start with a walk of C’s manual ledger.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The garbage collector, defined',
    text: 'A garbage collector is the JVM component that reclaims the memory of unreachable objects — objects no live reference chain reaches — on its own schedule, without any statement in the program. In five-year-old words: the collector is the tidy-up machine. It finds objects nobody can reach anymore, and it takes their memory back — by itself, on its own clock. It rests on two assumptions: allocation is frequent and cheap, and reachability, not intent, is the signal for liveness — whether the program can still touch an object is what decides whether the object stays. Everything the collector does follows from the second assumption — including both its benefits and its prices.',
  },
  {
    kind: 'para',
    text: 'Price the C side first. In C, every dynamic record is a malloc. Every malloc must be matched by a free. And the discipline has exactly three ways to fail. The **leak**: the last reference to a block is lost before the block is returned. The memory is simply gone for the life of the process — pages pile up like a ledger nobody reconciles. The **dangling pointer**: the block is returned while a reference to it still exists, and the reference now points into memory the allocator has already handed to someone else. The **double free**: the same block is returned twice, and the allocator’s bookkeeping corrupts. Each failure mode is silent. The program keeps running, wrongly, until it does not. C++ inherited the same trio. Java priced the whole family out of the language.',
  },
  {
    kind: 'para',
    text: 'Now price the same season on the club. Divya keeps the 2026 ledger in working memory while she reconciles it: twelve trip records, the club’s twelve trips over its three trails. At the end of the season, three of the twelve records are abandoned. They are superseded drafts whose references were dropped during cleanup — reachable by nobody. In C, those three abandoned records are the trap. A disciplined C programmer must free a record before dropping the last reference to it. That is the discipline the whole culture of manual memory management exists to enforce. And the honest bad case on a tired Friday is nine frees, three leaks. In Java the ledger needs no such discipline, because the language has no free to forget to call. The shape of the walk, in code, is almost anticlimactic.',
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
      'Take the season census: 12 trip records in memory — the club’s 12 trips over its 3 trails — and 3 of the records abandoned: superseded drafts no reference reaches.',
      'So the live ledger holds 9 records; the abandoned 3 are unreachable by definition.',
      'Now price the C walk: 12 malloc calls owed, 12 free calls demanded, and the abandoned 3 cannot be freed after the fact — the honest tired-Friday exit is 9 frees and 3 leaks.',
      'Price the Java walk: 12 objects on the heap and 0 free calls, because the language offers none; the collector’s reachability walk finds the 3 abandoned records unreachable and reclaims them.',
      'Check the columns: solved — leaks, dangling pointers, and double frees become unwriteable, because the call that triggers each failure does not exist.',
      'Hence the charge: the collector’s own overhead, its pauses, and the control given up — the ledger no longer decides when memory returns.',
    ],
    answer: '0 free calls needed; 3 abandoned records reclaimed by the collector; 9 live records kept.',
  },
  {
    kind: 'para',
    text: 'The price column deserves its own reading, because the 1995 brochure did not print it. The collector charges three things. First, pauses. To walk the heap coherently, the collector must at times stop program threads. That is the stop-the-world pause — every program line freezes while the collector looks around. Early JVMs made it notorious; modern collectors have spent careers shrinking it. Second, overhead. The collector’s bookkeeping eats memory and processor cycles the program never asked to spend. Reachability is not free to compute. Third, the unreachable-but-not-useless trap. The collector’s only liveness signal is reachability, not intent. So an object the program still wants — but has quietly stopped referencing — is reclaimed as eagerly as any garbage. A cache whose last handle was dropped. A listener nobody unregistered. Gone. The bet says these prices are worth paying for the average program, and the server world has spent decades voting yes. But the betting stays honest only if the price column is printed anyway.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Where the books split the ground',
    text: 'The GC bet is where three books meet, and the borders are deliberate. Operating Systems owns the theory of memory management — what a heap is for, how allocation strategies differ, what an allocator must guarantee. This book never re-derives that theory. It exercises it through the JVM’s collector. The DLD book’s two-worlds honesty returns in ch.2, when a reference turns out to be a pattern of bits whose meaning the type system supplies. And the Object-Oriented Programming book owns the design consequence. Once the collector owns object lifetimes, object design stops being about lifetimes and starts being about responsibilities.',
  },
  {
    kind: 'para',
    text: 'Notice what the collector bet shares with the removals. It moves a failure mode out of the program and into the machine. The next bet makes the same move in the world of types. And its price — indirection — is the one Java programmers feel every working day.',
  },
  {
    kind: 'heading',
    text: 'One superclass, many interfaces — the diamond, priced',
  },
  {
    kind: 'para',
    text: 'The second buzzword, Object-Oriented, hides the hardest problem in the ledger. C++ allows **multiple inheritance**: one class may inherit state and behavior from two parents at once. The power is real. A club event genuinely is both a guided walk and a fund-raiser. And so is the trap. Suppose both parent classes carry a field named headcount. Each holds its own copy of the count. The child class now holds two headcounts. And the phrase “the event’s headcount” has two candidate answers. Try this: draw the family tree. One shared ancestor above. Two parents in the middle. One child below. The shape you drew is a diamond. Because the ambiguity is about state, the literature calls it the **diamond of state** — the same field arriving twice. C++ priced its own repair. It is called virtual inheritance, and it promises the child a single shared copy of the ancestor. But the repair is itself priced: one more mechanism to learn, with rules subtle enough that whole style guides forbid the combination.',
  },
  {
    kind: 'figure',
    caption:
      'The diamond priced, two panels. Left — C++ multiple inheritance: two parents each carrying their own headcount field, so the child’s state is ambiguous. Right — Java’s answer: one superclass carries the state once; many interfaces carry contracts and no fields — so the diamond of state cannot form, but the contracts multiply.',
    svg: jav12DiamondSvg(),
  },
  {
    kind: 'para',
    text: 'Java’s answer is structural rather than mechanical. A class in Java has exactly one **superclass** — the single class it extends, the one parent it inherits state and behavior from. And it may have as many **interfaces** as its designer finds useful. An interface is a named contract: a list of method promises, carrying no object state and no instance fields. Later chapters add nuances. An interface may hold constants. Recent Java lets a contract grow default behavior. But the state law does not change: no interface ever carries an object’s fields. Because state arrives on exactly one path, the two-parent headcount situation is unwriteable. Because contracts carry no state, they may multiply without collision. The columns follow directly. Solved: the diamond of state cannot form. Charged: **indirection** — every promise made through an interface is honored by way of the contract rather than through the concrete class, and the reader must open more than one file to see the whole shape of a design.',
  },
  {
    kind: 'para',
    text: 'On the club’s terms: a ClubEvent extends TrailEvent — the one superclass, which owns headcount and every other piece of shared state exactly once — and implements GuidedWalk and FundRaiser, two contracts that promise behavior without carrying fields. Ask for the event’s headcount. There is exactly one answer. Ask whether the event can lead a walk or collect donations. Two separate promises answer. The rule of thumb that the Object-Oriented Programming book will defend at length: inherit state once, promise behavior many times. And when you are tempted to inherit twice, compose instead — put a second object inside, and delegate to it. Chapter 3 implements the rule in Java syntax. The doctrine belongs to the OOP book. This book owns only the language.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the diamond both ways',
    steps: [
      'Take the club’s event: one ClubEvent that must be both a guided walk and a fund-raiser, and both roles plausibly need a headcount.',
      'Walk it the C++ way: ClubEvent inherits GuidedWalk and FundRaiser. Each parent carries its own headcount field. The event now holds two headcounts — the diamond of state.',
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
    text: 'Two more bets: checked exceptions and threads',
  },
  {
    kind: 'para',
    text: 'The Robust buzzword hides the most argued bet in the language. In C, error signalling is convention. Return a sentinel value — a special number that means “it failed”. Set a flag. Hope the caller checks. Nothing in the language enforces the hope. The 1995 designers bet that programmers forget, especially in a hurry. So the compiler demands a recovery list. A Java method that can fail in a named, foreseeable way must say so in its signature with a **throws clause** — a posted note on the method, saying how it can fail. And every caller must either handle that named failure or redeclare it for its own callers. These are **checked exceptions**: failures the compiler refuses to let you ignore. The columns price cleanly. Solved: forgotten recovery is no longer a runtime surprise but a compile-time error. The failure path is visible — in the signature, in the documentation, in the review. Charged: ceremony. Every caller in the chain writes the recovery list, even when the sensible recovery is to pass the failure upward unchanged. And some failures turn out not to be worth naming.',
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
    text: 'The bet comes with an explicit escape hatch, priced both ways. **RuntimeException** and **Error** are the **unchecked exceptions**. The compiler demands no recovery list for them. Why not? Because they name failures no reasonable caller can be expected to repair on the spot. A null where an object was required. The runtime out of memory. The hatch is genuinely double-edged. Read generously, it keeps the ceremony for failures a caller can plan for. And it spares the program boilerplate for the ones it cannot. Read cynically, it is a loophole. A tired designer reclassifies every foreseeable failure as a runtime surprise — and quietly deletes the bet’s whole benefit. The argument is old, honest, and deliberately unfinished in this course. Chapter 5 implements exceptions properly and delivers the verdict we will keep. What chapter 1 can already price is the shape: a language containing one promise the compiler enforces, and one escape the compiler ignores. Every Java programmer since 1995 has had to decide which side of that line each failure belongs on.',
  },
  {
    kind: 'para',
    text: 'The tenth buzzword, Multithreaded, prices a bet the census keeps separate from the three additions: concurrency is built into the language and the library, not bolted on afterward. A **thread** is an independent stream of execution through the same program — one more walker on a trail that many walkers share. The 1995 motivation was responsiveness. A program that waits on the network or the user need not freeze everything else while it waits. The named preview belongs to the club. The booking counter. Bala and Chetan both tap to claim the last seat on the Kalsubai trip at the same moment. Two threads both read one seat remaining. Both decide. The club overbooks. That is the **race condition** — two streams racing for one answer — and it is the ch.7 preview. The language supplies the tools: synchronized blocks, locks, atomic classes. But the correctness remains the programmer’s. The price column is subtle and worth stating precisely. A language that makes concurrency look easy invites programs that assume it is. The Operating Systems book owns the scheduling theory — what a thread is to an operating system, how a scheduler interleaves them. This book exercises that theory through the JVM’s thread scheduler, one of the five runtime services counted in lesson 1.1.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The additions ledger, recited',
    text: 'The removals deleted six failure modes. The additions priced three machines to stand behind them, with the threads bet priced beside them. Garbage collection: solves leaks, dangling pointers and double frees; charges pauses, overhead, and a reachability-only notion of usefulness. Interfaces: solve the diamond of state; charge indirection on every promised call. Checked exceptions: solve forgotten recovery; charge ceremony on every caller — with RuntimeException and Error priced as the unchecked escape. Threads: solve frozen waiting; charge a standing invitation to the race condition. Read the two lists together and the 1995 design comes into focus. The program is smaller. The machine around it is larger.',
  },
]

// ---------------------------------------------------------------------------
// seat 12 part part-jav12-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE RELEASE TIMELINE: Oak 1991, Java 1995,        */
/* Java 9 (2017) the module break, the six-month cadence since 2018,  */
/* the LTS line 8 / 11 / 17 / 21 / 25 (25 current, Sept 2025).       */
/* ------------------------------------------------------------------ */

function jav12TimelineSvg(): string {
  const parts: string[] = []
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 398" role="img" aria-label="The release timeline: Oak 1991, the Java launch 1995, Java 9 in 2017 as the module-system break, the six-month cadence since 2018, and the LTS line 8, 11, 17, 21, 25 with Java 25 the current LTS in the club year 2026">`
  )
  parts.push(
    `<text x="440" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">The release ledger — Oak to the club year</text>`
  )
  parts.push(
    `<text x="868" y="26" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94a3b8">spacing not to scale</text>`
  )
  parts.push(`<line x1="70" y1="190" x2="842" y2="190" stroke="#334155" stroke-width="2"/>`)
  parts.push(`<polygon points="842,184 856,190 842,196" fill="#334155"/>`)

  const ticks = [100, 240, 380, 520, 660, 790]
  ticks.forEach((x) => {
    parts.push(`<line x1="${x}" y1="176" x2="${x}" y2="204" stroke="#64748b" stroke-width="2"/>`)
  })

  // 1991 — below the axis
  parts.push(
    `<text x="100" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">1991</text>`
  )
  parts.push(
    `<text x="100" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">Oak — Gosling, Sun</text>`
  )
  parts.push(
    `<text x="100" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the consumer-devices seed</text>`
  )

  // 1995 — above the axis
  parts.push(
    `<text x="240" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">renamed Java —</text>`
  )
  parts.push(
    `<text x="240" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the SunWorld launch</text>`
  )
  parts.push(
    `<text x="240" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">1995</text>`
  )

  // 2017 — below the axis
  parts.push(
    `<text x="380" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">2017</text>`
  )
  parts.push(
    `<text x="380" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">Java 9 —</text>`
  )
  parts.push(
    `<text x="380" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the module-system break</text>`
  )

  // 2018 — above the axis
  parts.push(
    `<text x="520" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the cadence begins —</text>`
  )
  parts.push(
    `<text x="520" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a release every six months</text>`
  )
  parts.push(
    `<text x="520" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">2018</text>`
  )

  // 2025 — below the axis
  parts.push(
    `<text x="660" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">2025</text>`
  )
  parts.push(
    `<text x="660" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">Java 25 — September,</text>`
  )
  parts.push(
    `<text x="660" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the new LTS</text>`
  )

  // 2026 — above the axis
  parts.push(
    `<text x="790" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the club year runs</text>`
  )
  parts.push(
    `<text x="790" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">on Java 25 — current LTS</text>`
  )
  parts.push(
    `<text x="790" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">2026</text>`
  )

  // the 4-year bracket between 1991 and 1995
  parts.push(`<line x1="108" y1="282" x2="232" y2="282" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<line x1="108" y1="277" x2="108" y2="287" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<line x1="232" y1="277" x2="232" y2="287" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(
    `<text x="170" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">4 years — Oak to Java</text>`
  )

  // the LTS strip
  parts.push(
    `<text x="12" y="322" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#334155">the LTS line — every third release</text>`
  )
  parts.push(`<line x1="240" y1="348" x2="795" y2="348" stroke="#94a3b8" stroke-width="1.5"/>`)
  const lts: { x: number; label: string; current: boolean }[] = [
    { x: 260, label: '8', current: false },
    { x: 400, label: '11', current: false },
    { x: 540, label: '17', current: false },
    { x: 680, label: '21', current: false },
    { x: 810, label: '25', current: true },
  ]
  lts.forEach((n) => {
    const fill = n.current ? '#059669' : '#334155'
    parts.push(`<circle cx="${n.x}" cy="348" r="15" fill="${fill}"/>`)
    parts.push(
      `<text x="${n.x}" y="353" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">${n.label}</text>`
    )
  })
  parts.push(
    `<text x="810" y="380" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#059669">current LTS</text>`
  )
  parts.push(
    `<text x="440" y="392" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">Java 25 (September 2025) is the current LTS as the club year 2026 runs</text>`
  )
  parts.push('</svg>')
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure 1 — THE GC LEAK LEDGER: the same 12-record season  */
/* priced under C (12 malloc, 9 free, 3 leaked) and under Java        */
/* (12 objects, 0 free calls, 3 reclaimed by the collector).          */
/* ------------------------------------------------------------------ */

function jav12GcLeakSvg(): string {
  const abandoned = new Set([3, 7, 11])
  const chipRow = (x0: number, y0: number, danger: string, dangerText: string, safeStroke: string): string[] => {
    const out: string[] = []
    for (let i = 1; i <= 12; i++) {
      const col = (i - 1) % 4
      const row = Math.floor((i - 1) / 4)
      const x = x0 + col * 48
      const y = y0 + row * 34
      if (abandoned.has(i)) {
        out.push(`<rect x="${x}" y="${y}" width="40" height="24" rx="4" fill="${danger}"/>`)
        out.push(
          `<text x="${x + 20}" y="${y + 16}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">T${i}</text>`
        )
      } else {
        out.push(`<rect x="${x}" y="${y}" width="40" height="24" rx="4" fill="#e2e8f0" stroke="${safeStroke}" stroke-width="1"/>`)
        out.push(
          `<text x="${x + 20}" y="${y + 16}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">T${i}</text>`
        )
      }
    }
    void dangerText
    return out
  }

  const parts: string[] = []
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 350" role="img" aria-label="The GC leak ledger: under C, 12 allocations with 9 frees and 3 leaked; under Java, 12 objects with 0 free calls and the 3 abandoned records reclaimed by the collector">`
  )
  parts.push(`<rect x="12" y="14" width="420" height="322" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<rect x="448" y="14" width="420" height="322" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`)

  // left — C, the manual ledger
  parts.push(
    `<text x="222" y="40" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">C — the manual ledger</text>`
  )
  parts.push(
    `<text x="222" y="58" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the 2026 season: 12 trip records</text>`
  )
  parts.push(...chipRow(130, 76, '#dc2626', '', '#94a3b8'))
  parts.push(
    `<text x="130" y="202" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">9 freed — free() called, discipline held</text>`
  )
  parts.push(
    `<text x="130" y="220" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">3 leaked — abandoned, never returned</text>`
  )
  parts.push(`<rect x="42" y="236" width="360" height="26" rx="4" fill="#334155"/>`)
  parts.push(
    `<text x="222" y="253" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">12 malloc · 9 free · 3 leaked</text>`
  )
  parts.push(
    `<text x="222" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">every block must be returned exactly once —</text>`
  )
  parts.push(
    `<text x="222" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one missed free is a leak that outlives the trip</text>`
  )

  // right — Java, the collector's ledger
  parts.push(
    `<text x="658" y="40" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">Java — the collector’s ledger</text>`
  )
  parts.push(
    `<text x="658" y="58" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the same season: 12 trip records</text>`
  )
  parts.push(...chipRow(566, 76, '#059669', '', '#2563eb'))
  parts.push(
    `<text x="566" y="202" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">9 live — a reference still reaches them</text>`
  )
  parts.push(
    `<text x="566" y="220" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">3 abandoned — reclaimed by the collector</text>`
  )
  parts.push(`<rect x="478" y="236" width="360" height="26" rx="4" fill="#059669"/>`)
  parts.push(
    `<text x="658" y="253" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">12 objects · 0 free calls · 3 reclaimed</text>`
  )
  parts.push(
    `<text x="658" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no free call exists — reachability is the only signal,</text>`
  )
  parts.push(
    `<text x="658" y="304" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">and the collector reclaims on its own schedule</text>`
  )
  parts.push('</svg>')
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure 2 — THE BUZZWORD CENSUS PLATE: the 11 words in the */
/* Horstmann order, each with its owner; the three priced here ticked. */
/* ------------------------------------------------------------------ */

function jav12BuzzSvg(): string {
  const words: { n: number; word: string; status: string; priced: boolean }[] = [
    { n: 1, word: 'Simple', status: 'priced here — removals', priced: true },
    { n: 2, word: 'Object-Oriented', status: '→ ch.3 + the OOP book', priced: false },
    { n: 3, word: 'Distributed', status: '→ the library chapters', priced: false },
    { n: 4, word: 'Robust', status: 'priced here ✓', priced: true },
    { n: 5, word: 'Secure', status: '→ lesson 1.1 · the verifier', priced: false },
    { n: 6, word: 'Architecture-Neutral', status: '→ lesson 1.1 · bytecode', priced: false },
    { n: 7, word: 'Portable', status: '→ ch.2 · the fixed int', priced: false },
    { n: 8, word: 'Interpreted', status: '→ lesson 1.1 · the interpreter', priced: false },
    { n: 9, word: 'High-Performance', status: '→ lesson 1.1 · the JIT tiers', priced: false },
    { n: 10, word: 'Multithreaded', status: 'priced here ✓ the threads bet', priced: true },
    { n: 11, word: 'Dynamic', status: '→ ch.5 · runtime types', priced: false },
  ]

  const parts: string[] = []
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 436" role="img" aria-label="The buzzword census plate: the eleven white-paper words in the Horstmann order, each with its owning seat — Simple, Robust and Multithreaded priced in this lesson, the other eight forwarded">`
  )
  parts.push(
    `<text x="440" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">The buzzword census — 11 words, the Horstmann order</text>`
  )
  parts.push(
    `<text x="440" y="48" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the 1995 Sun white paper — each word a design bet</text>`
  )
  parts.push(`<line x1="40" y1="62" x2="840" y2="62" stroke="#94a3b8" stroke-width="1"/>`)
  parts.push(`<line x1="440" y1="70" x2="440" y2="366" stroke="#94a3b8" stroke-width="1"/>`)

  words.forEach((w, i) => {
    const left = i < 6
    const yc = left ? 92 + i * 52 : 92 + (i - 6) * 52
    const cx = left ? 60 : 466
    const wx = left ? 82 : 488
    const sx = left ? 248 : 654
    parts.push(`<circle cx="${cx}" cy="${yc}" r="14" fill="#334155"/>`)
    parts.push(
      `<text x="${cx}" y="${yc + 4}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">${w.n}</text>`
    )
    parts.push(
      `<text x="${wx}" y="${yc + 4}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">${w.word}</text>`
    )
    const color = w.priced ? '#059669' : '#2563eb'
    parts.push(
      `<text x="${sx}" y="${yc + 4}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="${color}">${w.status}</text>`
    )
  })

  parts.push(
    `<text x="440" y="400" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">three of the eleven priced in full here — Simple, Robust, Multithreaded</text>`
  )
  parts.push(
    `<text x="440" y="418" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the other eight forwarded to their owning chapters and seats</text>`
  )
  parts.push('</svg>')
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Lesson 1.2 — The Design Bets Priced — last third: the release       */
/* ledger, the close, the quiz and the exercises.                      */
/* ------------------------------------------------------------------ */

export const blocks12c: Block[] = [
  {
    kind: 'heading',
    text: 'The release ledger — pricing that never stops',
  },
  {
    kind: 'para',
    text: 'A language’s bets are not priced once. Java keeps a release ledger, and two breaks in it matter for reading any version number you will meet. The first is Java 9, in 2017 — the module-system break. The platform had grown into a single monolith: one giant block. It was split into **modules**: self-contained units of code with declared boundaries. That redesign changed how large applications are organized, and how the platform itself is shipped. The second break is the cadence. Since 2018, a release ships every six months, in March and September. The cadence changed what a version number means. No single release is allowed to be an occasion anymore. Features arrive in the release that is ready. And the world stops bracing for them.',
  },
  {
    kind: 'para',
    text: 'Not every release is meant to be lived on. Every third release is designated a **long-term-support** release — the **LTS** line reads 8, 11, 17, 21, 25. The designation is a promise about maintenance, not about features. An LTS release receives fixes for years. The six-month releases between the LTS stops serve as the proving ground, where features mature in public. The arithmetic of the line follows from the cadence. A release every six months, every third one designated: two non-LTS releases stand between consecutive LTS stops. As the club year 2026 runs, the current LTS is Java 25, from September 2025. The club’s own tooling policy — which Esha the archivist enforces every January — is to pin the season’s tools to the current LTS, and let the proving-ground releases prove things on somebody else’s machine. In December 2026, when this chapter was priced, that policy still said 25.',
  },
  {
    kind: 'figure',
    caption:
      'The release ledger, start to now: Oak 1991; the rename and the 1995 SunWorld launch; Java 9 (2017) the module-system break; the six-month cadence since 2018 (March · September); and the LTS line 8 · 11 · 17 · 21 · 25 — every third release — with Java 25, from September 2025, the current LTS as the club year 2026 runs. Spacing not to scale.',
    svg: jav12TimelineSvg(),
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'cadence',
        def: 'the fixed release rhythm: since 2018, a Java release every six months, shipping in March and September.',
      },
      {
        term: 'LTS (long-term support)',
        def: 'the every-third-release designation for versions meant to be built on and maintained for years; the line is 8, 11, 17, 21, 25.',
      },
      {
        term: 'module',
        def: 'a self-contained unit of code with declared boundaries; Java 9, in 2017, reorganized the platform around them.',
      },
    ],
  },
  {
    kind: 'list',
    items: [
      'No pointer arithmetic — solves: memory cannot be walked off an array; charges: address-level tricks are gone.',
      'No operator overloading — solves: every operator means one thing; charges: the String + exception must be remembered.',
      'No unsigned types — solves: one honest signed world; charges: unsigned arithmetic lives in library methods.',
      'No goto — solves: structured control flow only; charges: a reserved word the grammar never uses.',
      'No header files — solves: one declaration, no drifting copy; charges: the compiler reads whole compiled units.',
      'No malloc / free — solves: no forgotten returns; charges: allocation control surrendered.',
      'Garbage collection — solves: leaks, dangling pointers, double frees; charges: pauses, overhead, reachability-only usefulness.',
      'Interfaces — solve: the diamond of state cannot form; charge: indirection on every promised call.',
      'Checked exceptions — solve: the compiler demands a recovery list; charge: ceremony on every caller, with RuntimeException and Error as the priced escape.',
    ],
  },
  {
    kind: 'para',
    text: 'This lesson priced the bets. The next seat cashes them. Lesson 1.3 walks the first program through the real toolchain — javac the compiler, java the launcher, and the banner the club prints — and every promise priced here becomes a command you can run. Beyond the unit, chapter 2 begins the language proper: types, operators, control flow, strings, arrays — the AP CS A ground, and the place where the removals stop being history and start being the shape of every program you write. The reading discipline to carry forward is the ledger itself. When a Java program surprises you, ask which bet’s price column you have just met. The surprise becomes a receipt.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'What the registers want from this lesson',
    text: 'OCA and OCP trivia ground: the eleven buzzwords and their order, the six removals, the one sanctioned overloading, the single-inheritance rule, and the cadence-LTS line — all standing multiple-choice fare. AP CS A does not quiz the history. It silently assumes the consequences. Predict-the-output items from ch.2 onward reward exactly the removals priced here. The find-the-bug spine begins in ch.3. You will be handed fragments whose bug is a bet’s price misread as a defect — a String + that surprised someone, an interface call that cost indirection, a checked exception someone tried to ignore. Price the bug before you fix it.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The 1995 Sun white paper listed Java’s design goals as a census of buzzwords. Which statement is exactly right?',
        options: [
          'The census has nine buzzwords, with Simple first and Dynamic ninth.',
          'The census has ten buzzwords, with Architecture-Neutral sixth and Dynamic tenth.',
          'The census has eleven buzzwords, with Architecture-Neutral first and Simple sixth.',
          'The census has eleven buzzwords, with Simple first, Architecture-Neutral sixth and Dynamic eleventh.',
          'The census has twelve buzzwords, with Portable eleventh and Dynamic twelfth.',
        ],
        answer: 3,
        explain:
          'The white-paper census is eleven words in the Horstmann order, and the anchors are the ones to memorise: Simple first, Architecture-Neutral sixth, Dynamic eleventh. Option 0 undercounts (nine) and misplaces Dynamic. Option 1 undercounts (ten). Option 2 has the count right but swaps the anchors — Architecture-Neutral is sixth, not first, and Simple is first, not sixth. Option 4 overcounts (twelve) and puts Portable where Dynamic belongs.',
      },
      {
        q: 'Which statement prices the one sanctioned overloading exception exactly right?',
        options: [
          'Every operator in Java can be overloaded by a class, so + is nothing special.',
          'No operator can be overloaded — Java even refuses to join String values with +.',
          'Only the comparison operators can be overloaded, to order club records.',
          'The cast operator is the sanctioned exception, because every type change goes through it.',
          'Operator overloading is removed, with one sanctioned exception: + concatenates String values — "Kalsubai" + " trail" gives "Kalsubai trail".',
        ],
        answer: 4,
        explain:
          'The removal is general — no class may redefine any operator — and the single exception belongs to the language, not to any class: + joins String values, so "Kalsubai" + " trail" is "Kalsubai trail". Option 0 invents a license nobody has. Option 1 denies the exception every banner program uses. Option 2 invents a comparison license that does not exist. Option 3 confuses casting (a conversion between types) with overloading (redefining an operator’s meaning).',
      },
      {
        q: 'The club’s season ledger holds 12 trip records in memory, and 3 of them are abandoned — no reference reaches them. Under Java’s GC bet, how many free calls does the ledger need, and what happens to the 3 abandoned records?',
        options: [
          '12 free calls, one per record — the collector only watches.',
          '0 free calls — the language has none; the collector finds the 3 abandoned records unreachable and reclaims them.',
          '3 free calls, one per abandoned record; the 9 live records free themselves.',
          '9 free calls — the collector demands frees for the live records only.',
          '1 free call at season’s end, releasing the whole ledger at once.',
        ],
        answer: 1,
        explain:
          'The bet deletes the call, not the bookkeeping. Java has no free, so the honest count is 0 free calls. The collector’s reachability walk reclaims exactly the 3 abandoned records, while the 9 live ones stay. Option 0 prices the collector as a spectator. Option 2 invents a per-abandonment call and a self-freeing trick. Option 3 restores C’s discipline halfway — and the bet does not work halfway. Option 4 invents a bulk release call that does not exist.',
      },
      {
        q: 'Why can the diamond of state not form in Java?',
        options: [
          'Because a class may have many superclasses but only one interface, so state cannot multiply.',
          'Because Java bans interfaces, forcing every design through a single class.',
          'Because a class has one superclass — state arrives on exactly one path — and interfaces carry no state, so contracts multiply without duplicating fields.',
          'Because goto is reserved, so control flow cannot jump between parents.',
          'Because the garbage collector reclaims the second parent’s fields before the diamond can close.',
        ],
        answer: 2,
        explain:
          'The rule is one superclass, many interfaces. State flows down a single path, and interfaces are contracts with no instance fields. So however many a class implements, no field can arrive twice — and “which headcount?” can never be asked. Option 0 inverts the rule. Option 1 bans the very mechanism that solves the problem. Option 3 drags in a control-flow removal that has nothing to do with inheritance. Option 4 invents a collector duty — the collector reclaims unreachable objects; it does not referee inheritance.',
      },
      {
        q: 'Which line of the release ledger is exactly right?',
        options: [
          'Since 2018 a release ships every six months (March and September); every third release is LTS — the line is 8, 11, 17, 21, 25 — and Java 25, from September 2025, is the current LTS as the club year 2026 runs.',
          'Since 2018 a release ships every three years, so every release is an LTS by default.',
          'Since 2010 a release ships yearly, and only Java 9 (2017) and Java 25 (2025) are LTS.',
          'Java 9 (2017) began the six-month cadence; the LTS line is 9, 11, 13, 17, 19, 21, 23, 25.',
          'The LTS line is 8, 11, 17, 21, 25, and Java 21 is the current LTS in 2026.',
        ],
        answer: 0,
        explain:
          'Three pinned facts compose the correct line. The cadence: since 2018, every six months, March and September. The every-third designation: the LTS line 8, 11, 17, 21, 25. And the current LTS: Java 25, from September 2025, as 2026 runs. Option 1 turns the six months into three years. Option 2 invents a yearly cadence since 2010 and the wrong LTS pair. Option 3 puts the cadence’s start at Java 9 — the module break was 2017, the cadence is since 2018 — and lists odd-numbered stops. Option 4 has the line right but the current LTS wrong — 25, not 21.',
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
            q: 'Recite the white-paper census: list the eleven buzzwords in the Horstmann order, and mark the ones this lesson prices in full.',
            solution: [
              'Take the census as pinned: eleven words, in the Horstmann order, with Simple first, Architecture-Neutral sixth, and Dynamic eleventh.',
              'So, write the line: Simple, Object-Oriented, Distributed, Robust, Secure, Architecture-Neutral, Portable, Interpreted, High-Performance, Multithreaded, Dynamic.',
              'Now, check each word against the pricing map: this lesson priced Simple (the removal ledger), Robust (the pointer removal, the GC bet, checked exceptions) and Multithreaded (the threads bet) in full.',
              'The other eight forward out: Object-Oriented to ch.3 and the OOP book, Distributed to the library chapters, Secure, Architecture-Neutral, Interpreted and High-Performance to lesson 1.1’s platform ground, Portable to ch.2’s fixed-size types, and Dynamic to ch.5’s runtime types.',
              'Hence 3 of the 11 are priced here and 8 are forwarded — and every forward reference is a receipt, not a shrug.',
            ],
            answer: 'priced here: Simple, Robust, Multithreaded — 3 of the 11; the other 8 forwarded to their owning seats.',
            figures: [
              {
                caption:
                  'The buzzword census plate: the eleven white-paper words in the Horstmann order, each with its owning seat — the three priced in this lesson ticked in emerald.',
                svg: jav12BuzzSvg(),
              },
            ],
          },
          {
            q: 'State the removal census — the six deletions priced against C++ — and give each one’s problem column in a phrase.',
            solution: [
              'Take the simple bet as pinned: six removals priced against C++ — pointers, overloading, unsigned, goto, headers, malloc/free.',
              'So, the six: no pointer arithmetic; no operator overloading (one sanctioned exception, + on String); no unsigned types; no goto; no header files; no manual memory management.',
              'Now, phrase the problem column of each: pointers — a reference cannot be walked off an array; overloading — every operator means exactly one thing; unsigned — one honest signed world, no silent flavor switch; goto — structured control flow, one way in and one way out; headers — one declaration, no drifting copy; malloc/free — no forgotten returns, no manual bookkeeping.',
              'Check the count: six removals, matching the pinned census.',
              'Hence the pattern: every removal deletes a failure mode and pairs with something the platform does instead — bounds checks, one fixed meaning, library methods, structured statements, the class file, the collector.',
            ],
            answer:
              'six removals: pointer arithmetic, operator overloading (except + on String), unsigned types, goto, header files, manual memory management.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Price the GC bet on the season ledger: 12 trip records, 3 abandoned. Give the C walk and the Java walk, with every count named.',
            solution: [
              'Take the census: 12 trip records in memory — the club’s 12 trips over its 3 trails — and 3 abandoned, no reference reaching them, so 9 records stay live.',
              'So, the C walk owes 12 malloc calls and demands 12 free calls. The abandoned 3 cannot be freed once their last references are gone. The honest tired-Friday exit is 9 frees and 3 leaks.',
              'Now, the Java walk: 12 objects on the heap and 0 free calls, because the language has no free to forget.',
              'Check the collector’s side: the reachability walk finds the 3 abandoned records unreachable and reclaims them; the 9 live records are still referenced and stay.',
              'Hence the two columns: solved — leaks, dangling pointers and double frees become unwriteable because the failing call does not exist; charged — pauses, the collector’s overhead, and reachability-only usefulness, since the collector cannot read intent.',
            ],
            answer: 'C: 12 malloc, 9 free, 3 leaked. Java: 12 objects, 0 free calls, 3 reclaimed, 9 kept.',
            figures: [
              {
                caption:
                  'The leak ledger priced both ways: C — 12 allocations, 9 frees, 3 leaked; Java — 12 objects, 0 free calls, the 3 abandoned reclaimed by the collector.',
                svg: jav12GcLeakSvg(),
              },
            ],
          },
          {
            q: 'Walk the diamond both ways for a ClubEvent that must be both a guided walk and a fund-raiser. Why can the diamond of state not form in Java, and what does the answer charge?',
            solution: [
              'Take the club’s event: one ClubEvent that must carry a headcount limit and collect donations — both roles plausibly want a headcount.',
              'So, the C++ walk lets ClubEvent inherit GuidedWalk and FundRaiser, each carrying its own headcount field. The event holds two headcounts — the diamond of state. C++’s own repair, virtual inheritance, is priced as extra mechanism with subtle rules.',
              'Now, the Java walk: ClubEvent extends TrailEvent — the one superclass, which owns headcount exactly once — and implements GuidedWalk and FundRaiser, two contracts that carry no state.',
              'Check the paths: state arrives on exactly one path, so no field can arrive twice; the promises arrive on two paths, so the contracts multiply freely.',
              'Hence the rule and its price: one superclass, many interfaces — the diamond of state cannot form, and the charge is indirection, since every promised call is honored by way of the contract.',
            ],
            answer:
              'one superclass (TrailEvent, owning headcount once) + many interfaces (GuidedWalk, FundRaiser) — zero ambiguity; the price is indirection.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The release ledger, reasoned out: given that Java 9 shipped in 2017, the cadence since 2018 is a release every six months in March and September, and every third release is designated LTS — derive the LTS spacing and name the current LTS for the club year 2026.',
            solution: [
              'Take the pinned facts: Java 9 in 2017 was the module-system break; since 2018, a release every six months, March and September; every third release is LTS, and the LTS line is 8, 11, 17, 21, 25.',
              'So, the designation arithmetic: if every third release is LTS, then exactly two non-LTS releases — the proving-ground releases — stand between consecutive LTS stops.',
              'Now, walk the line: after 8 come two intermediate releases, then 11; the pattern repeats to 17, then 21, then 25.',
              'Check the calendar shape: two releases per year, every March and September, with the LTS stop landing every third release — the proving ground never closes.',
              'Hence the current LTS for the club year: Java 25, from September 2025 — the one Esha pins the club tools to, still current as December 2026 closes.',
            ],
            answer:
              'two non-LTS releases between consecutive LTS stops; Java 25 (September 2025) is the current LTS in the club year 2026.',
          },
          {
            q: 'Price the applet bet honestly: what died, what stayed, and why does the census keep them apart?',
            solution: [
              'Take the 1995 launcher: the applet — a program shipped inside a web page and run by the browser’s plug-in machinery, needing no installation on the visitor’s machine.',
              'So, when browser vendors removed the plug-ins after years of security incidents, the delivery channel died with them — the applet bet failed with its launcher.',
              'Now, the platform bets — bytecode, garbage collection, memory safety — never depended on the browser: they live in the JVM, which servers and desktops run regardless of what browsers do.',
              'Check the lesson of the split: the eleven-buzzword census is a list of design goals, not market positions — the goals priced in this lesson survived the launcher’s death.',
              'Hence the honesty rule: keep the dead launcher and the living platform apart — the applet is history, the bets are the language — and confusing the two is the classic exam trap.',
            ],
            answer:
              'the applet died with the browser plug-ins; the platform bets (bytecode, GC, safety) stayed, because they live in the JVM, not the browser.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 13 part part-jav13-a.ts
// ---------------------------------------------------------------------------

export function jav13SignatureSvg(): string {
  const words: { kw: string; lines: string[] }[] = [
    { kw: 'public', lines: ['the JVM calls', 'main from OUTSIDE', 'the class'] },
    { kw: 'static', lines: ['no object first —', 'the class loads,', 'main runs'] },
    { kw: 'void', lines: ['nothing returns', 'to the JVM'] },
    { kw: 'main', lines: ['the agreed name', 'the launcher', 'looks for'] },
    { kw: 'String[] args', lines: ['the command line:', 'args[0], args.length'] },
  ]
  let panels = ''
  let px = 20
  for (const w of words) {
    panels += `<rect x="${px}" y="64" width="164" height="148" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`
    panels += `<rect x="${px + 12}" y="80" width="140" height="30" rx="6" fill="#334155"/>`
    panels += `<text x="${px + 82}" y="100" text-anchor="middle" font-size="14" font-weight="600" fill="#ffffff">${w.kw}</text>`
    let ty = 134
    for (const ln of w.lines) {
      panels += `<text x="${px + 82}" y="${ty}" text-anchor="middle" font-size="12" fill="#1e293b">${ln}</text>`
      ty += 18
    }
    px += 180
  }
  return (
    `<svg viewBox="0 0 920 248" role="img" aria-label="Five panels dissect the main signature: public, static, void, main and the String array of arguments, each with its price label">` +
    `<g font-family="ui-sans-serif, system-ui, sans-serif">` +
    `<text x="460" y="30" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">The main signature — five words, five prices</text>` +
    panels +
    `<text x="460" y="232" text-anchor="middle" font-size="12" fill="#64748b">Together: the door the JVM knocks on — public static void main(String[] args)</text>` +
    `</g></svg>`
  )
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 1.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson12: Lesson = {
  id: 'jav-design-bets-priced',
  number: '1.2',
  title: 'The Design Bets Priced',
  concepts: [
    'every language is a ledger of bets: the 1995 Sun white paper’s 11 buzzwords (Simple, Object-Oriented, Distributed, Robust, Secure, Architecture-Neutral, Portable, Interpreted, High-Performance, Multithreaded, Dynamic) as the design-goal census',
    'the removal ledger — 6 bets against C++: no pointer arithmetic, no operator overloading (the + on String the one sanctioned exception), no unsigned types, no goto, no header files, no manual memory management',
    'the GC bet priced on the club: a 12-record ledger with 3 abandoned needs no free calls — what GC solves (leaks, dangling pointers, double frees) and what it charges (pauses, overhead)',
    'the single-inheritance bet + the interface invention: the diamond of state cannot form when one superclass and many stateless interfaces rule',
    'the checked-exceptions bet priced both ways (the compiler demands a recovery list; RuntimeException and Error the unchecked escape) and the threads bet (the booking-counter race named as the ch.7 preview)',
    'the release ledger: Oak 1991 → Java 1995, the six-month cadence since 2018, the LTS line 8, 11, 17, 21, 25 — every third release, Java 25 (September 2025) the current LTS in the club year 2026',
  ],
  objectives: [
    'recite the 11-buzzword census in the white paper’s order, Simple first to Dynamic last',
    'price each removal on its two-column ledger: the problem solved and the price charged',
    'walk the club’s 12-record GC ledger and say what the collector reclaims and at what cost',
    'draw the diamond of state both ways and say why Java’s one-superclass answer forbids it',
    'read the release timeline: the six-month cadence, the LTS line, the current LTS',
  ],
  prerequisites: [
    'jav-the-jvm-contract',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-tij4e',
  ],
  blocks: [...blocks12a, ...blocks12b, ...blocks12c],
}

