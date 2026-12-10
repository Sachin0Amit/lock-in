import type { Block } from '../../../src/data/library/types'

function jav11MachinesSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 880 380" role="img" aria-label="Write once, run anywhere, drawn. One class plate at top: WelcomeStc.class, header CA FE BA BE, bytecode never machine code, compiled once by one javac run on Asha’s laptop and copied, never recompiled. The same bytes feed three machines: Asha’s Linux x64 laptop, Bala’s Windows x64 desktop and Chetan’s Linux ARM handheld; each runs one JVM instance, launched by java WelcomeStc, whose JIT emits that machine’s own code in memory only. Each machine prints the identical 40-character banner Sahyadri Trek Club - 5 members, 3 trails. The census strip counts: 1 compile, 1 class file, 3 machines, 3 runs, 1 identical output — 40 characters every time.">`)
  parts.push(`<defs><marker id="jav11mBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker><marker id="jav11mGrey" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="440" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">one file, three machines, one banner — the write-once-run-anywhere census</text>`)
  parts.push(`<rect x="190" y="40" width="500" height="74" rx="8" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="440" y="62" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">WelcomeStc.class</text>`)
  parts.push(`<text x="440" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">CA FE BA BE — the first 4 bytes · bytecode, never machine code</text>`)
  parts.push(`<text x="440" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">compiled once: 1 javac run on Asha’s laptop · copied, never recompiled</text>`)
  parts.push(`<line x1="290" y1="118" x2="154" y2="144" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav11mBlue)"/>`)
  parts.push(`<line x1="440" y1="118" x2="440" y2="144" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav11mBlue)"/>`)
  parts.push(`<line x1="590" y1="118" x2="726" y2="144" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav11mBlue)"/>`)
  const machines: { cx: number; name: string; jit: string }[] = [
    { cx: 140, name: 'Asha — Linux x64 laptop', jit: 'JIT emits x86-64 code in memory' },
    { cx: 440, name: 'Bala — Windows x64 desktop', jit: 'JIT emits x64 code in memory' },
    { cx: 740, name: 'Chetan — Linux ARM handheld', jit: 'JIT emits ARM code in memory' },
  ]
  machines.forEach((m) => {
    parts.push(`<rect x="${m.cx - 125}" y="150" width="250" height="116" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${m.cx}" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${m.name}</text>`)
    parts.push(`<rect x="${m.cx - 58}" y="182" width="116" height="26" rx="13" fill="#059669" fill-opacity="0.15" stroke="#059669" stroke-width="1.5"/>`)
    parts.push(`<text x="${m.cx}" y="199" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">one JVM instance</text>`)
    parts.push(`<text x="${m.cx}" y="228" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">launched by: java WelcomeStc</text>`)
    parts.push(`<text x="${m.cx}" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${m.jit}</text>`)
    parts.push(`<line x1="${m.cx}" y1="270" x2="${m.cx}" y2="282" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav11mGrey)"/>`)
    parts.push(`<rect x="${m.cx - 125}" y="286" width="250" height="34" rx="6" fill="#1e293b"/>`)
    parts.push(`<text x="${m.cx}" y="308" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff" textLength="226" lengthAdjust="spacingAndGlyphs">Sahyadri Trek Club - 5 members, 3 trails</text>`)
  })
  parts.push(`<rect x="15" y="332" width="850" height="34" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  parts.push(`<text x="440" y="354" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b">the census: 1 compile · 1 class file · 3 machines · 3 runs · 1 identical output — 40 characters every time</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks11b: Block[] = [
  {
    kind: 'heading',
    text: 'The contract itself',
  },
  {
    kind: 'para',
    text: 'A contract has sides, and the JVM’s has exactly two. On one side stands the compiler: javac promises bytecode — only bytecode. It does not promise Windows code, or Linux code, or ARM code; it promises a file that names no operating system and no processor at all. On the other side stands the JVM: it promises to run any valid class file, whatever compiler produced it, whatever machine it lands on. Between the two sits the file itself, carrying bytecode from the one side to the other. The word doing all the heavy lifting is valid — and the JVM does not take that word on faith from anyone.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The JVM’s contract',
    text: 'Two promises, one file. First, the compiler promises to turn conforming source into a valid class file — bytecode and nothing else. Second, every JVM promises to execute any valid class file: same file, same behaviour, on every implementation of the virtual machine. The clause that makes the second promise enforceable rather than hopeful is the verifier, which checks the file before the first instruction executes. A JVM may be slow or fast, interpreted or compiled, but it may not run bytes it has not checked.',
  },
  {
    kind: 'para',
    text: 'The timing clause is the contract’s spine: the verifier checks a class file before the first instruction of any of its methods executes. Not during a warm-up, not after the first crash, not the first time a suspicious branch is taken — before. The JVM reads the whole method’s future before it runs any of its present. The check itself is traditionally described as four passes, and each one can be stated honestly in a single line:',
  },
  {
    kind: 'table',
    caption: 'the verifier’s four passes — one line each',
    head: ['Pass', 'What it checks', 'The one-line honesty'],
    rows: [
      ['Pass 1 — the file’s shape', 'the magic number 0xCAFEBABE, the version, the declared lengths', 'a file that is not a class file never becomes one'],
      ['Pass 2 — the pool and the hierarchy', 'the constant pool and the class relationships', 'no subclassing a final class; every named class must resolve'],
      ['Pass 3 — each method’s bytecode', 'instruction operands and branch targets', 'every branch lands on a real instruction boundary'],
      ['Pass 4 — the dataflow', 'types on the operand stack and in local variables, on every path', 'no path pops an empty stack or confuses a String with a PrintStream'],
    ],
  },
  {
    kind: 'para',
    text: 'Pass 4 deserves one extra sentence, because it is the deepest defence and the least visible. Dataflow analysis walks every path through a method — loops, branches, and the points where paths merge — and proves the operand stack and the local variables hold consistent types wherever control arrives. For the banner walk of Illustration 1, pass 4 is the proof that when invokevirtual pops its two values, a String sits above a PrintStream, exactly the types println expects. That is why the walk is a walk and not a gamble: the verifier certified every pop before the interpreter performed the first push.',
  },
  {
    kind: 'para',
    text: 'Why insist on before? Because an unchecked byte stream is an attack surface. A forged class file could jump into the middle of an instruction, treat a PrintStream as a String, or overflow the operand stack — the classic moves of hostile code, and precisely the moves the four passes close. By the time the interpreter fetches instruction zero — the getstatic of the banner walk — every instruction it will ever fetch has already been certified. The club’s census card is tiny, so the gate seems ceremonial; for a class file downloaded from a stranger, the gate is the whole reason the platform can accept it at all.',
  },
  {
    kind: 'para',
    text: 'Before verification there is arrival, and arrival is the class loader’s business. A loader finds class files, reads them into the JVM, and links them into a running program — and Java’s loaders work by a strict etiquette called delegation: ask your parent first. The application loader, the one that knows the classpath and finds the club’s own classes, receives the request for WelcomeStc and immediately hands it upward: to the platform loader, which hands it to the bootstrap loader deep inside, the loader that owns java.lang itself. A parent answers only if it can find the class; the bootstrap finds System, PrintStream and String, finds no WelcomeStc, and the request falls back down until the application loader reads the club’s file from disk. Parent-first delegation is why no club class can ever quietly shadow the platform’s own classes — the parents get asked first, and the parents own the core names.',
  },
  {
    kind: 'para',
    text: 'Notice what the delegation walk quietly assumes: the promise covers more than the file format. When the banner prints on Chetan’s ARM handheld, the class WelcomeStc is the club’s, but System, PrintStream and String come from the platform installed on that machine — and they must behave there exactly as they behave on Asha’s laptop. The contract therefore has a second, quieter half: the JVM plus its platform libraries are one product, specified together, so that ldc pushes the same 40 characters and println terminates the line on every implementation. This is why a JVM is installed per machine, per architecture — one Linux x64 build, one Windows x64 build, one Linux ARM build — while the class file stays exactly one file.',
  },
  {
    kind: 'figure',
    caption: 'Write-once-run-anywhere, drawn. Top: the single class plate — WelcomeStc.class, header CA FE BA BE, compiled once by one javac run. The same bytes feed three machines: Asha’s Linux x64 laptop, Bala’s Windows x64 desktop and Chetan’s Linux ARM handheld, each running one JVM instance whose JIT emits that machine’s own code in memory only. Each machine prints the identical 40-character banner. The census strip: 1 compile · 1 class file · 3 machines · 3 runs · 1 identical output.',
    svg: jav11MachinesSvg(),
  },
  {
    kind: 'para',
    text: 'Now price the famous phrase. Write once, run anywhere — the 1995 marketing line — is, in this book’s terms, a census: the club compiles once, on Asha’s laptop; the resulting class file is copied — not recompiled, not adapted, byte for byte the same file — onto Bala’s Windows x64 desktop and Chetan’s Linux ARM handheld; and the three machines print three identical 40-character banners. One compile. One file. Three machines. Three runs. One output. No member ever installs a compiler on Bala’s or Chetan’s machines, because there is nothing left to compile.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The three-machine run census',
    steps: [
      'Take the starting census: one source file, WelcomeStc.java, one run of the compiler javac, and one class file, WelcomeStc.class, whose bytes name no processor and no operating system anywhere in them.',
      'So, copy that one file to the other two machines — to Bala’s Windows x64 desktop and Chetan’s Linux ARM handheld. The copy is trivial and total: a copy is a copy, and nothing about the file knows or cares which machine it lands on.',
      'Now, run the same command shape everywhere — java WelcomeStc — and watch each launcher do the same job: spin one JVM instance of its own, verify the same bytes, load the same class, call the same main.',
      'Check the outputs side by side: three terminals, three lines reading Sahyadri Trek Club - 5 members, 3 trails — 40 characters on each, identical character for character, including the hyphen and the comma.',
      'Hence the census the platform pins: 3 runs, 1 identical output. The machine code that actually moved each processor’s pins was never in the file at all — each machine’s JIT wrote its own, in memory, during the run.',
    ],
    answer: 'Compiled once, copied as the same bytes to three architectures — Linux x64, Windows x64, Linux ARM — the one class file prints the same 40-character banner on all three: 3 runs, 1 identical output.',
  },
  {
    kind: 'para',
    text: 'Where the famous phrase earned its skeptics was not the file format but the layers above it. In the platform’s early years, the graphical libraries were the honest weak spot: a window that looked right on one host looked barely acceptable on another, and portability across user interfaces remained a running complaint. The class file itself kept its promise throughout — one file, three architectures, one output — and the census keeps the two claims apart. For the club’s banner, which never opens a window, the skeptic’s complaint never arrives: text on a terminal is the portable case, and the 40 characters print identically every time.',
  },
  {
    kind: 'para',
    text: 'The property that lets one file serve three processors has a name: architecture neutrality. The class file carries no machine code — zero bytes of it — because machine code is exactly the part of a program that cannot travel: x86-64 code is gibberish to an ARM chip, and vice versa. So javac emits instructions for an architecture that is neutral by not existing, and each JVM supplies the missing machine-specific code itself, at load and run time, through its just-in-time compiler — the JIT — which translates hot bytecode into the host processor’s own instructions, in memory, while the program runs. The idea was not new even in the 1990s — Lisp, Smalltalk and Pascal systems had compiled to virtual machines for years — but Java carried it to the mainstream. And the bet is priced both ways, as every bet in this book will be: the file gains the ability to run anywhere, and loses the ability to do anything at all without a JVM to host it.',
  },
  {
    kind: 'para',
    text: 'The contract’s honest edges should be stated now, before the services census oversells them. The JVM promises that a valid class file runs and runs identically; it does not promise that it runs fast, or that memory is reclaimed at any particular moment, or that two threads see events in the order you happened to write them. Performance is a service, not a promise — the JIT ladder of the next section is engineering effort spent making the promise affordable. None of those caveats weaken the contract; they locate it. The guarantees are about meaning and safety, and the machinery that provides them is what the next section counts.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The contract’s division of labour',
    text: 'Three jobs, three parties, no overlaps. The compiler checks the language: is this source legal Java? The verifier checks the bytes: is this file a legal class? The JIT supplies the machine: what code should this processor actually run? When the banner prints on three machines, nobody did all three jobs — javac did the first once, and each JVM does the other two on every run. Exam questions live exactly on these seams: which party catches which error, and when. The compiler catches illegal source at compile time; the JVM catches invalid bytes at load time; the hardware never sees either.',
  },
  {
    kind: 'table',
    caption: 'who checks what, and when',
    head: ['Party', 'Checks', 'When', 'Catches'],
    rows: [
      ['javac — the compiler', 'the language’s rules', 'compile time', 'illegal source: wrong names, missing semicolons'],
      ['the verifier', 'the class file’s bytes', 'load time, before the first instruction', 'corrupt or hostile class files'],
      ['the JIT', 'nothing — it optimises', 'run time, for hot methods', 'slowness, where it can'],
    ],
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Verifier',
        def: 'The JVM’s gatekeeper: four ordered passes — file shape, pool and hierarchy, bytecode structure, dataflow — that check a class file before the first instruction executes. A file that fails any pass never runs.',
      },
      {
        term: 'Class loader',
        def: 'The JVM subsystem that finds, reads and links class files. Under parent delegation, a loader asks its parent first; the application loader, which reads your classpath, is the last to try.',
      },
      {
        term: 'Architecture-neutral',
        def: 'The class file’s property of naming no processor: it contains bytecode only, never machine code, so the same bytes are at home on any architecture — provided a JVM is installed there.',
      },
      {
        term: 'Write-once-run-anywhere',
        def: 'The priced marketing phrase for the contract: compile once to a class file, and every JVM — on any architecture — runs those same bytes with identical output.',
      },
      {
        term: 'Just-in-time (JIT) compiler',
        def: 'The JVM service that translates bytecode into the host machine’s own instructions at load and run time, in memory, favouring hot methods. The class file stays free of machine code precisely because the JIT exists.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'That is the contract read end to end: two promises, four gate passes, one delegation walk, three machines, one banner. What remains of lesson 1.1 is the question a census naturally raises. If the JVM is checking and loading and compiling and scheduling and policing, what exactly is the full list of services it performs while the club’s program runs? That list — the runtime services census — is the next section, and it is five items long.',
  },
]
