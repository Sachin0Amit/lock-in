import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE BETS LEDGER: six removals + three additions,   */
/* each row priced in two columns (problem solved | price charged).   */
/* ------------------------------------------------------------------ */

function jav12LedgerSvg(): string {
  const rows: { bet: string[]; solved: string[]; price: string[]; tone: string }[] = [
    {
      bet: ['no pointer arithmetic'],
      solved: ['a reference cannot walk off', 'an array — memory stays safe'],
      price: ['no address-level tricks;', 'bounds checks cost a little'],
      tone: '#2563eb',
    },
    {
      bet: ['no operator overloading'],
      solved: ['every operator means', 'exactly one thing'],
      price: ['the + on String is the one', 'sanctioned exception'],
      tone: '#2563eb',
    },
    {
      bet: ['no unsigned types'],
      solved: ['one honest signed int', 'world — fewer surprises'],
      price: ['unsigned arithmetic via', 'library methods'],
      tone: '#2563eb',
    },
    {
      bet: ['no goto'],
      solved: ['structured control flow', 'only — one way in, one out'],
      price: ['reserved in the grammar,', 'never used'],
      tone: '#2563eb',
    },
    {
      bet: ['no header files'],
      solved: ['the class is the unit,', 'the package the boundary'],
      price: ['no declaration copy to', 'keep in step with the code'],
      tone: '#2563eb',
    },
    {
      bet: ['no malloc / free'],
      solved: ['no forgotten returns,', 'no manual bookkeeping'],
      price: ['allocation control', 'surrendered to the runtime'],
      tone: '#2563eb',
    },
    {
      bet: ['+ garbage collector'],
      solved: ['leaks, dangling pointers,', 'double frees — all gone'],
      price: ['pauses and the', 'collector’s own overhead'],
      tone: '#059669',
    },
    {
      bet: ['+ interfaces'],
      solved: ['the diamond of state', 'cannot form'],
      price: ['indirection on every', 'promised call'],
      tone: '#059669',
    },
    {
      bet: ['+ checked exceptions'],
      solved: ['the compiler demands', 'a recovery list'],
      price: ['ceremony on every', 'caller in the chain'],
      tone: '#059669',
    },
  ]

  const rowH = 48
  const y0 = 84
  const H = y0 + rows.length * rowH + 58
  const parts: string[] = []
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 ${H}" role="img" aria-label="The design ledger: nine bets in two columns — the problem each bet solved and the price each bet charged">`
  )
  parts.push(
    `<text x="440" y="28" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">The design ledger — every bet priced in two columns</text>`
  )
  parts.push(
    `<text x="440" y="46" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">six removals (blue) · three additions (emerald) · priced against C++ in 1995</text>`
  )
  parts.push(`<rect x="12" y="58" width="856" height="26" rx="4" fill="#1e293b"/>`)
  parts.push(
    `<text x="22" y="75" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">the bet</text>`
  )
  parts.push(
    `<text x="396" y="75" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">problem solved</text>`
  )
  parts.push(
    `<text x="710" y="75" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">price charged</text>`
  )
  rows.forEach((r, i) => {
    const y = y0 + i * rowH
    if (i % 2 === 0) {
      parts.push(`<rect x="12" y="${y}" width="856" height="${rowH}" fill="#e2e8f0"/>`)
    }
    parts.push(`<rect x="12" y="${y}" width="3" height="${rowH}" fill="${r.tone}"/>`)
    const betYs = r.bet.length === 1 ? [y + 28] : [y + 20, y + 36]
    r.bet.forEach((line, j) => {
      parts.push(
        `<text x="22" y="${betYs[j]}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1e293b">${line}</text>`
      )
    })
    const solYs = r.solved.length === 1 ? [y + 28] : [y + 20, y + 36]
    r.solved.forEach((line, j) => {
      parts.push(
        `<text x="252" y="${solYs[j]}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${line}</text>`
      )
    })
    const prYs = r.price.length === 1 ? [y + 28] : [y + 20, y + 36]
    r.price.forEach((line, j) => {
      parts.push(
        `<text x="564" y="${prYs[j]}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${line}</text>`
      )
    })
    parts.push(
      `<line x1="12" y1="${y + rowH}" x2="868" y2="${y + rowH}" stroke="#94a3b8" stroke-width="1"/>`
    )
    if (i === 5) {
      parts.push(
        `<line x1="12" y1="${y + rowH}" x2="868" y2="${y + rowH}" stroke="#64748b" stroke-width="2"/>`
      )
    }
  })
  const legendY = y0 + rows.length * rowH + 22
  parts.push(`<rect x="250" y="${legendY}" width="12" height="12" fill="#2563eb"/>`)
  parts.push(
    `<text x="268" y="${legendY + 11}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">a removal</text>`
  )
  parts.push(`<rect x="360" y="${legendY}" width="12" height="12" fill="#059669"/>`)
  parts.push(
    `<text x="378" y="${legendY + 11}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">an addition</text>`
  )
  parts.push(
    `<text x="620" y="${legendY + 11}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-style="italic" fill="#64748b">no bet has an empty price column</text>`
  )
  parts.push('</svg>')
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Lesson 1.2 — The Design Bets Priced — first third                  */
/* ------------------------------------------------------------------ */

export const blocks12a: Block[] = [
  {
    kind: 'heading',
    text: 'Every language is a ledger of bets',
  },
  {
    kind: 'para',
    text: 'Every programming language is a ledger of bets. Its designers held beliefs about how programs actually break — which mistakes programmers make in a hurry, which machine limits bite hardest, who ends up paying for the repair — and they wrote those beliefs directly into the language. Asha, the Sahyadri Trek Club treasurer, prices the club’s 2026 season the same way: every decision on her ledger gets two columns, one for the problem it solves and one for the price it charges, and a line with an empty price column is a line she refuses to trust. This lesson reads Java the way Asha reads a season. A language advertised only through its benefit column is a brochure; a language read honestly is a ledger.',
  },
  {
    kind: 'para',
    text: 'Java’s bets were written in 1995, and they were priced against one specific opponent: C++, the dominant systems language of that world. The designers at Sun believed that large programs break most often through memory misuse — pointers walked off the ends of arrays, memory freed while references to it still exist, leaks that grow quietly until the machine kneels — and that the people who pay are the maintainers, the programmers who arrive after the original author has moved on. Nearly every design decision priced in this lesson follows from that one belief. Lesson 1.1 covered the platform side of the story: the promises the compiler and the JVM each make about class files and bytecode. This lesson prices the language side — what the 1995 designers deleted, what they added in its place, and what each move cost.',
  },
  {
    kind: 'para',
    text: 'Who pays decides how a bet is priced. A language that believes programmers pay prices for convenience; a language that believes maintainers pay prices for legibility and safety, even when the original author must write a little more. Java priced almost everything for the maintainer: the recovery list a caller must write, the exception that cannot be quietly ignored, the array access that cannot be skipped are all bills sent to the author to spare the reader. Keep that asymmetry in mind through the whole ledger. It is the clearest signature of the 1995 design, and it explains both why Java programs read so uniformly and why Java code is so often accused of ceremony.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Oak, 1991 — the four-year road to Java',
    text: 'The language that became Java was born at Sun Microsystems in 1991, where a group led by James Gosling set out to build a language for consumer electronics — set-top boxes and remote controls, machines with little memory and, worse for a language writer, no agreement on which processor would sit inside them. Small code and no architecture allegiance pushed the team toward a language that compiled to intermediate code for a virtual machine. Gosling called the language Oak. It was renamed Java, and the renamed language was shown to the world at the SunWorld gathering in 1995 — four years from first sketch to launch, with a good part of the middle spent failing to sell the original consumer-electronics idea. The name changed; the architecture-neutral bet underneath it never did.',
  },
  {
    kind: 'para',
    text: 'The first business plan died, and this book will not pretend otherwise. Java’s 1995 launcher was the applet — a small program shipped inside a web page and executed by the browser itself, so that a visitor needed no installation, only a Java-enabled browser. Had our club existed then, a live trail-map applet on the club page would have been the obvious use. The applet bet died with the browser plug-ins: browser vendors, burned by a long run of security incidents, removed the machinery that executed downloaded code, and delivering Java programs through a browser is now a distant memory. What survived is the interesting part. The platform bets — bytecode, garbage collection, memory safety — never depended on the browser, and they are the reason the language is still with us as the club year 2026 runs.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'design bet',
        def: 'a decision written into a language that trades a real problem for a real price; every bet in this lesson carries both columns, and a claim with no price column is marketing.',
      },
      {
        term: 'problem solved',
        def: 'the first ledger column — the failure mode the bet deletes or prevents; for the removals, the C++ failure mode the deleted feature made possible.',
      },
      {
        term: 'price charged',
        def: 'the second ledger column — what the bet costs: performance, control, ceremony, or expressiveness surrendered to buy the first column.',
      },
      {
        term: 'buzzword census',
        def: 'the eleven-word list from the 1995 Sun white-paper overview, kept in the Horstmann order as this course’s census of design goals.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'In the year of the launch, Sun also published a white paper stating the design goals of the new language, together with a short overview organized around eleven buzzwords. The order used here is the canonical one from Horstmann’s overview: Simple, Object-Oriented, Distributed, Robust, Secure, Architecture-Neutral, Portable, Interpreted, High-Performance, Multithreaded, Dynamic. Read as marketing, several of the words sound embarrassing — Interpreted and High-Performance even sit next to each other, promising opposite things. Read as bets, each word names a problem the designers believed was worth paying to solve, and each hides a price that this lesson or a later chapter will print. That is exactly how we will read them: as a census of design bets, not as a slogan.',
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
    text: 'Two reading notes before the census becomes a ledger. First, the table is a map of promises, not a ranking: every word is a design goal the 1995 paper claimed, and the honest work — which claims aged well, which did not — is exactly the pricing exercise this lesson performs on Simple, Robust and Multithreaded. Second, the forward references are real: when a buzzword is forwarded to chapter 5 or to the Object-Oriented Programming book, that is not a shrug but a receipt saying the bet is priced elsewhere in the curriculum. Interpreted is the cautionary example — the 1995 claim promised rapid, exploratory development, and the honest repair only arrived with the jshell read-eval-print loop in Java 9 (2017). A census that admits which claims needed years of repair is worth more than one that admits nothing.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The AP and OCA registers',
    text: 'Buzzword identification and the removal census are standing trivia ground on the OCA and OCP certification registers — expect an item that names a buzzword and asks which design decision served it. On the AP CS A side, nothing quizzes the history directly; what AP questions do reward is fluency in the consequences, because predict-the-output items from ch.2 onward quietly assume the removals — no pointer arithmetic, no unsigned tricks, no goto. The priced bets then become the find-the-bug spine of ch.3 and beyond: when an exam fragment misbehaves, ask which bet’s price column you have just met.',
  },
  {
    kind: 'heading',
    text: 'The removal ledger — the simple bet priced',
  },
  {
    kind: 'para',
    text: 'The first buzzword, Simple, was priced almost entirely as deletion. The designers counted the rarely used, poorly understood, confusing corners of C++ and removed them wholesale — six removals in the census. Each of the six names a C++ feature, the failure mode it enabled, and what Java charges in exchange. The removals are not six independent opinions but one argument: the failure modes were expensive enough that whole mechanisms, not just warnings, had to go.',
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
    text: 'One fairness note before the walk. C++ did not include these features to cause harm; each was an engineering answer to a real problem, and C++ programmers of 1995 — our own Divya among them, who wrote C++ for years before joining the club — will defend several to this day. The Java claim was never that the features were worthless. It was that in the programs Java wanted — large, long-lived, maintained by people who did not write them — the failure modes cost more than the features earned. That is a bet about programs and their readers, not an insult to a neighboring language, and it is exactly the kind of claim a two-column ledger can price honestly.',
  },
  {
    kind: 'para',
    text: 'The first removal is the deepest. In C and C++, a pointer is a raw address, and the language lets you do arithmetic on it: add one and step past the end of an array, and you are reading whatever bytes live there — the neighboring variable, or a region no object owns. Java replaces the pointer with a reference: a handle that points at an object without exposing the object’s address. References cannot be added to, subtracted from, or pushed past an array’s end; every array access is checked against the array’s length, so a reference cannot be walked off an array. The problem column is enormous — whole families of memory-corruption bugs become unwriteable. The price column is real too: the bounds check costs a little at every access, and the address-level tricks that systems programmers legitimately need are simply gone. Java is not the language for writing a device driver.',
  },
  {
    kind: 'para',
    text: 'The second removal: C++ lets a class redefine what +, −, == and friends mean for its own types, which reads beautifully in the class’s home file and opaquely everywhere else. Java removed operator overloading entirely — every operator means exactly one thing — with a single sanctioned exception: + concatenates String values. The club meets the exception every week, when the banner line for a trail report is stitched together from a name and a suffix. The exception is sanctioned precisely because its meaning is fixed by the language rather than chosen by each class: nobody gets to make + mean subtraction on their own type.',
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
    text: 'The third removal is quieter: C and C++ offer unsigned integer flavors, in which the top bit means magnitude instead of sign, and a single operand of the wrong flavor silently changes what comparison and division mean. Java’s answer is the honest int: every integer type is signed, the signed world is the only world, and the meaning of arithmetic does not change between flavors. When a protocol or a hash computation genuinely needs unsigned arithmetic, the standard library serves it — methods such as Integer.compareUnsigned and Integer.toUnsignedString do the work in plain method calls. The price is a little verbosity where C was terse. The dividend lands under the Portable buzzword: because the language specification fixes the size and behavior of every primitive type rather than letting compiler vendors choose, the same program computes the same answers everywhere. Chapter 2 prices the types in full, and the DLD book’s two-worlds honesty echoes there — a number is a pattern of bits until a type says what the pattern means.',
  },
  {
    kind: 'para',
    text: 'The fourth removal looks like a joke until you price it. The word goto is a reserved word in Java: the grammar sets the token aside, no program may use it as a name, and yet no goto statement exists in the language. Removing unrestricted jumps preserves structured control flow — every loop and every branch in chapter 2 has one way in and one way out, which is what makes programs teachable and testable at all. The rare disciplined jump that a big loop genuinely wants is written as a labeled break: a jump with a named destination and no way to land in the middle of an unrelated block. The price column is nearly empty, which is the point — this is the one removal the C++ heritage could not defend.',
  },
  {
    kind: 'para',
    text: 'The fifth removal reorganizes the file cabinet. In C and C++ a type is described twice — once in a header file that other files read, once in the implementation file that owns the code — and the two copies drift apart. That is the classic double-maintenance bug: the header says one thing, the code does another, and the linker believes the header. Java has no header files: the class is the unit. One declaration carries both shape and code, and the compiler reads exactly what it needs from compiled class files. The package — a named group of classes, the boundary that decides what is visible outside — takes over the header’s job of saying what the world may see. The price was felt on 1995-era machines: to see a class’s shape, the compiler must read a whole compiled unit rather than a one-line declaration. On this side of history, that price rounds to zero.',
  },
  {
    kind: 'para',
    text: 'The sixth removal is the one the platform actually cashes. C’s malloc asks the system for a block of memory; C’s free hands the block back; and correct C code must return every block exactly once — no more, no less, no early. Java banishes both calls. Objects are created on the heap, the pool of memory the runtime owns, and nothing in the language hands that memory back. What reclaims it is the garbage collector, and the collector is the first of the three additions priced in the sections ahead. The removal and the addition are two ends of one bet.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Deletion is only half the simple bet',
    text: 'The six removals are not a claim that the C++ features were useless; they are a claim that in the programs Java was designed for, the failure modes outweighed the features. Notice the pattern in the ledger so far: every removal is paired with something the platform does on your behalf — bounds checks for pointer arithmetic, one fixed meaning for operators, library methods for unsigned arithmetic, structured statements for goto, the class file for headers, the collector for free. A bet takes the scissors out of your hand and assigns a machine to do the cutting. The next sections price the machines.',
  },
  {
    kind: 'figure',
    caption:
      'The design ledger, club style: the six removals (blue) and the three additions (emerald) priced in two columns — problem solved against price charged, with no row leaving the price column empty.',
    svg: jav12LedgerSvg(),
  },
  {
    kind: 'para',
    text: 'The ledger plate above is the whole lesson in one picture, and the sections that follow walk its rows in full. We start with the addition that stands behind the sixth removal, because it is the one the 1995 audience argued about most: the garbage collector, priced on the club’s own season ledger.',
  },
]
