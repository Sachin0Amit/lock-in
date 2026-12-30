import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Java Programming - chapter 1 "The Java Idea" (the book's OPENING
 * chapter, whole-chapter 4-of-4: CS RUN 46, 2026-12-10). The owner
 * directive paused DBMS (2 of 10 chapters, ch.3 banked) and opened the
 * Java lane: author the book COMPLETE. The pins engine ALL GREEN 54/54
 * before any prose: OUR OWN trek-club world (the Sahyadri Trek Club,
 * Pune, founded 2016, the club year 2026 — members Asha, Bala, Chetan,
 * Divya, Esha; trails Kalsubai 1,646 m, Harishchandragad 1,422 m, Rajgad
 * 1,318 m; 12 trips in the 2026 season, the honest even mean 4 per
 * trail; the 40-char banner 'Sahyadri Trek Club - 5 members, 3
 * trails'). The JVM's contract walked on the club's own first program
 * (the compile-run pipeline, the magic number 0xCAFEBABE over the
 * first 4 bytes, the stack-machine honesty of getstatic / ldc /
 * invokevirtual, the three machines one banner census, the 5
 * runtime-service windows with the 3-tier JIT ladder inside, the
 * verifier's before-first-instruction gate); the design bets priced
 * on a two-column ledger (the 11 white-paper buzzwords, the 6 removals,
 * the 3 additions — GC on the club's 12-record ledger with 3 abandoned,
 * the diamond of state priced against one-superclass-many-interfaces,
 * checked exceptions both ways, the release cadence six months since
 * 2018 with the LTS line 8/11/17/21/25); the first program and the
 * toolchain (the main signature priced keyword by keyword, the
 * file-name law, the 6-tool bench, the single-file launch, jshell,
 * the honest diagnostics — NoClassDefFoundError and the semicolon
 * pointing at the NEXT line); and the unit review (the 8-edge concept
 * map, the exam craft, the week plan, the ch.2 doorstep). The palette
 * is the DLD slate scheme — the library-wide standard since 2284c81f.)
 *
 * PROVENANCE: ground = cs-jav-cj12e (Horstmann, Core Java 12e vol 1,
 * ch.1-2 and ch.3 §3.1-3.2 — the jav-src extracts) + cs-jav-tij4e
 * (Eckel, Thinking in Java 4e ch.1 — the WHY pole) + cs-jav-ap-csa
 * (the AP CS A unit census + the OCA/OCP certification registers).
 * STUDY-NEVER-REPRODUCE absolute: every roster, program, output,
 * figure, quiz item and exercise below is OUR OWN, engine-pinned in
 * scripts/pins_jav1.py and closed per-lesson by the Z census
 * (verify-cs-jav-ch01.ts).
 */
// ---------------------------------------------------------------------------
// seat 11 part part-jav11-a.ts
// ---------------------------------------------------------------------------

function jav11PipeSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 404" role="img" aria-label="The compile-run pipeline as three stations. Station one: the source card WelcomeStc.java, one class, one method, one println statement, written by Asha once. Station two: the compiler javac leading to the class file WelcomeStc.class, whose dark header strip reads CA FE BA BE, the magic number 0xCAFEBABE, and whose content is bytecode, never machine code. Station three: the launcher java spinning one JVM instance that verifies, loads, interprets, JIT-compiles, collects, schedules and polices, printing the 40-character banner Sahyadri Trek Club - 5 members, 3 trails as one output line. Promise tags under the stations: the writer promises honest source once; the compiler promises bytecode only; the JVM promises to run any valid class file. The count: 1 source, 1 class file, 1 output line.">`)
  parts.push(`<defs><marker id="jav11pBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker><marker id="jav11pGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker><marker id="jav11pGrey" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the compile–run pipeline — three stations, three promises, one banner</text>`)
  parts.push(`<rect x="24" y="64" width="170" height="134" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="109" y="86" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the source — 1 file</text>`)
  parts.push(`<text x="109" y="110" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">WelcomeStc.java</text>`)
  parts.push(`<text x="109" y="132" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">one class · one method</text>`)
  parts.push(`<text x="109" y="150" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">one println statement</text>`)
  parts.push(`<text x="109" y="170" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">written by Asha, once</text>`)
  parts.push(`<line x1="196" y1="131" x2="258" y2="131" stroke="#2563eb" stroke-width="2" marker-end="url(#jav11pBlue)"/>`)
  parts.push(`<text x="227" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">javac</text>`)
  parts.push(`<rect x="262" y="64" width="210" height="134" rx="8" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="367" y="86" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb">the class file — 1 file</text>`)
  parts.push(`<text x="367" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">WelcomeStc.class</text>`)
  parts.push(`<rect x="284" y="116" width="166" height="24" rx="4" fill="#1e293b"/>`)
  parts.push(`<text x="367" y="133" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">CA FE BA BE</text>`)
  parts.push(`<text x="367" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">first 4 bytes: 0xCAFEBABE</text>`)
  parts.push(`<text x="367" y="176" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">bytecode — no machine code</text>`)
  parts.push(`<line x1="478" y1="131" x2="540" y2="131" stroke="#059669" stroke-width="2" marker-end="url(#jav11pGreen)"/>`)
  parts.push(`<text x="509" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">java</text>`)
  parts.push(`<rect x="544" y="64" width="232" height="134" rx="8" fill="#059669" fill-opacity="0.10" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="660" y="86" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the JVM — 1 instance</text>`)
  parts.push(`<text x="660" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">a program, not magic</text>`)
  parts.push(`<text x="660" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">verify · load · interpret</text>`)
  parts.push(`<text x="660" y="146" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">JIT-compile · collect</text>`)
  parts.push(`<text x="660" y="164" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">schedule · police</text>`)
  parts.push(`<rect x="24" y="212" width="170" height="46" rx="6" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<text x="109" y="230" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the writer’s promise</text>`)
  parts.push(`<text x="109" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">honest source, once</text>`)
  parts.push(`<rect x="262" y="212" width="210" height="46" rx="6" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<text x="367" y="230" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the compiler’s promise</text>`)
  parts.push(`<text x="367" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">bytecode — only bytecode</text>`)
  parts.push(`<rect x="544" y="212" width="232" height="46" rx="6" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<text x="660" y="230" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the JVM’s promise</text>`)
  parts.push(`<text x="660" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">run any valid class file</text>`)
  parts.push(`<line x1="660" y1="262" x2="660" y2="282" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav11pGrey)"/>`)
  parts.push(`<rect x="24" y="288" width="752" height="42" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="314" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">Sahyadri Trek Club - 5 members, 3 trails</text>`)
  parts.push(`<text x="400" y="352" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the banner — 1 output line · 40 characters · identical on every machine</text>`)
  parts.push(`<text x="400" y="378" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#334155">the count: 1 source → 1 class file → 1 output line</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks11a: Block[] = [
  {
    kind: 'heading',
    text: 'A club, a ledger, and one question',
  },
  {
    kind: 'para',
    text: 'Meet a small walking club in Pune. Its name is the **Sahyadri Trek Club**, and it was born in 2016, so it has been walking for about a decade. It loves the same three trails in the Western Ghats, over and over. Kalsubai is the highest — 1,646 metres up, the highest point the club touches. Harishchandragad comes next at 1,422 metres. Then Rajgad at 1,318 metres. The club keeps a **ledger** — a little book where every count is written down honestly, with no decoration. The club year 2026 closed with five members on the rolls: Asha, Bala, Chetan, Divya and Esha. And the ledger wrote a plain season census: 12 trips, spread over the 3 trails. Now divide honestly: 12 trips shared by 3 trails gives a **mean** of 4 trips per trail — an even share. Does the club believe the world will always be this even? No. It calls that 4 a first pin, not a prophecy, because real rosters are never this even. It is a number to start from, not a promise from the sky. One more number: the 328-metre spread between Kalsubai and Rajgad. That is the same kind of number — measured, written down, and used. That is how this club treats every number, and it is how this book will treat every number too.',
  },
  {
    kind: 'para',
    text: 'Divya keeps the ledger. Esha plans the routes. But the ledger itself wants to be a program. Every trip is a record — who walked, which trail, what the weather did. And the members want one small program that opens each season report by printing a census banner: Sahyadri Trek Club - 5 members, 3 trails. Forty characters, one line, printed at the top of every report the club files. Writing that line is not the trouble. Here is the trouble. The members keep different machines, and the three that matter for this lesson are truly different. Asha drafts the ledger on a Linux laptop with an x64 processor. Bala keeps the accounts on a Windows desktop, also x64. Chetan logs the trails in the field, on a small Linux ARM handheld. One program, three kinds of machine. Can you guess what the club refuses to do? It refuses to keep three versions of anything. No member is willing to maintain three copies of one program. Not one.',
  },
  {
    kind: 'para',
    text: 'So this chapter asks one question, and answers it slowly. What must a machine promise so that one program runs everywhere? Picture it. Asha compiles the ledger opener once, on her laptop. Then the very same file runs on Bala’s Windows box and on Chetan’s ARM handheld — without a single change, not one letter different. Java’s answer — the platform answer this whole book walks — is a three-party **contract**. A contract is a set of promises that every party signs. The three parties are the **compiler**, the **class file**, and the **Java Virtual Machine** — the **JVM** for short. Each party holds exactly one promise, and no party may break it. This lesson, 1.1, reads the contract clause by clause. Lesson 1.2 then prices the design bets that made the contract affordable — every bet costs something, and that lesson counts the cost. Lesson 1.3 walks your first program through the real toolchain, with every file-name law and every diagnostic included.',
  },
  {
    kind: 'list',
    items: [
      'The compiler — the program **javac**. It reads source code, the Java you write, and promises only one thing: **bytecode**, a file of instructions for a machine that does not exist in silicon. An imaginary machine, if you like — the real one comes later.',
      'The class file — WelcomeStc.class. The thing the compiler leaves behind: one file per class, carrying bytecode, its constants, and a famous four-byte signature. It carries nothing that belongs to any one operating system.',
      'The Java Virtual Machine — the JVM. A program, installed on the real machine, that promises to run any valid class file. It checks, loads, interprets, compiles, schedules and polices — six honest verbs, all its own.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A platform, not just a language',
    text: 'Why does a whole lesson go to the machine, and not to the language? Here is the honest answer. Java was never only a language. A language gives you **syntax** — the rules for writing the words down. A **platform** gives you much more: an execution environment, the engineering that turns files into running programs, plus the libraries that make the programs useful. The JVM is the heart of that environment, and it is the reason one file can cross three machines. The language matters, and this book teaches it from chapter 2 onward. But the promise the club needs — run anywhere — is made by the platform. And the platform’s promises are exactly what this lesson reads.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Compiler',
        def: 'The program javac. It reads .java source files, checks them against the language’s rules, and emits bytecode — one .class file for every class. It never runs the program it compiles. It only builds the file.',
      },
      {
        term: 'Class file',
        def: 'The finished unit the JVM consumes. It carries bytecode, a constant pool — the warehouse of names and literals — and a fixed four-byte header beginning 0xCAFEBABE. It carries no machine code. None at all.',
      },
      {
        term: 'Bytecode',
        def: 'The JVM’s instruction set — its list of small jobs, such as getstatic and ldc. Compact, stack-oriented operations. Bytecode is not machine code — no processor on earth runs it directly.',
      },
      {
        term: 'Java Virtual Machine (JVM)',
        def: 'The program that runs class files. One JVM instance is created for each run. It verifies, loads, interprets and just-in-time compiles bytecode, and while it works it also provides memory, thread and security services. A very busy program — and an ordinary one.',
      },
      {
        term: 'Launcher',
        def: 'The java command. It spins up one JVM instance, loads the main class, and calls its main method. That method is the doorway — every Java application begins by walking through it.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The compile–run walk',
  },
  {
    kind: 'para',
    text: 'Start with the artifact, not the syntax — the full syntax walk is lesson 1.3’s ground. The smallest honest club program is a census card. Count its pieces: one class, one method, one statement. A **class** is the object-oriented unit of packaging — a named box that holds program pieces. The ideas belong to the object-oriented programming course, and this book owns the language that builds them, from chapter 3 onward. Asha writes the card in a file whose name must match its public class exactly: WelcomeStc.java. Match it to the letter, case included. The statement prints the banner — the forty-character line that heads every season report. And in code, the banner is a **string**: a run of characters between double quotes. You count the characters once, when you write it. After that, the computer prints it verbatim — letter for letter, every time, forever.',
  },
  {
    kind: 'algorithm',
    title: 'WelcomeStc.java — the club’s census card (the artifact, not the syntax walk)',
    lines: [
      { code: 'public class WelcomeStc', note: 'one class — the file name must match it exactly, case included (the naming law is 1.3’s ground)' },
      { code: '{', note: 'the class body opens' },
      { code: '    public static void main(String[] args)', note: 'the doorway method — 1.3 prices all four keywords' },
      { code: '    {', note: 'the method body opens' },
      { code: '        System.out.println("Sahyadri Trek Club - 5 members, 3 trails");', note: 'one statement — prints the line AND terminates it: 40 characters, 1 line of output' },
      { code: '    }', note: 'the method body closes' },
      { code: '}', note: 'the class body closes' },
    ],
    note: 'the program census: 1 class, 1 method (main), 1 statement — the smallest honest program the club needs',
  },
  {
    kind: 'para',
    text: 'Two commands. Two different programs. Mixing them up is the classic beginner’s error, so let us walk slowly. The first command is javac WelcomeStc.java. It calls the compiler. The compiler reads the source, applies the language’s checks, and writes exactly one new file: WelcomeStc.class. That is all it does. The second command is java WelcomeStc. It calls the **launcher** — note the class name, with no extension. The launcher is not a compiler, and it is not your program. Think of it as the doorman. It spins up one JVM instance, hands that instance the class WelcomeStc, and the JVM calls the method main. Only then does the banner exist — on a terminal, as one line of output. Two commands, and one honest line of text.',
  },
  {
    kind: 'algorithm',
    title: 'the two-command walk (the classic pipeline)',
    lines: [
      { code: 'javac WelcomeStc.java', note: 'the compiler: source in, bytecode out — 1 source file becomes 1 class file' },
      { code: 'java WelcomeStc', note: 'the launcher: one JVM instance, loads the main class, calls main — the banner prints' },
    ],
    note: 'two commands, two programs, one banner — the newer single-file launch (java WelcomeStc.java, Java 11+) is lesson 1.3’s census',
  },
  {
    kind: 'table',
    caption: 'the compile–run census — one command per party',
    head: ['Station', 'Command', 'Reads', 'Emits', 'Count'],
    rows: [
      ['compile', 'javac WelcomeStc.java', 'WelcomeStc.java — source', 'WelcomeStc.class — bytecode', '1 file in, 1 file out'],
      ['launch', 'java WelcomeStc', 'WelcomeStc.class — bytecode', 'the banner', '1 JVM instance, 1 output line'],
      ['gate', 'inside the launch', 'the class file’s bytes', 'a checked, linked class', '4 verifier passes, before execution'],
    ],
  },
  {
    kind: 'para',
    text: 'Now look at Asha’s folder while the two commands run. The census is right there on the disk, and you can count it. Before anything: one file, WelcomeStc.java. After the compile: two files — the source and the new WelcomeStc.class, and nothing else. The compiler leaves no temporary debris, nothing half-built. Why so clean? Because it made nothing machine-specific in the first place. After the run: still two files. The launch is a read, not a write, and the program’s whole effect on the world is one line of text on a terminal. That is the honest shape of the walk: 1 source, 1 class file, 1 output line — and the run leaves no trace behind it.',
  },
  {
    kind: 'figure',
    caption: 'The compile–run pipeline drawn as three stations, left to right. Left: the source card WelcomeStc.java — one class, one method, one println statement, written by Asha once. Centre: the compiler javac, feeding the class file WelcomeStc.class. Its dark header strip shows the first four bytes CA FE BA BE — the magic number 0xCAFEBABE — with the reminder underneath: the file carries bytecode, never machine code. Right: the launcher java, spinning one JVM instance, which prints the 40-character banner as one output line. Each station carries its promise tag: honest source once, bytecode only, any valid class file runs.',
    svg: jav11PipeSvg(),
  },
  {
    kind: 'para',
    text: 'Now peek inside WelcomeStc.class. Use a **hex dump** — a viewer that shows a file’s raw bytes, one by one — not a text editor, because the file is not text. And the first thing you meet inside is fixed by specification. The four bytes CA FE BA BE — the **magic number** 0xCAFEBABE — sit at the front of every class file ever produced. That is not a habit. It is a rule, pinned in the Java Virtual Machine specification, section 4.1. A JVM reads those four bytes before it reads anything else. A file without them is not a class file, whatever its name claims. After the header comes the real cargo: bytecode, the JVM’s instruction set — small, compact operations, designed for a machine that exists only as a program. The file also carries a **constant pool** — a warehouse where the compiler parks the names and literals the program will need. The banner string itself is parked there, waiting for its turn.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Four bytes with a joke in them',
    text: 'Read the bytes as letters: C, A, F, E, then B, A, B, E. Say them out loud — café babe. It is a joke, and the joke is load-bearing. A magic number is how a file format says what it is before anything trusts it — like a badge on a uniform. And this badge is one of the most recognisable signatures in all of computing. Every JVM ever shipped checks these four bytes first. The specification’s section 4.1 fixes them. Nothing about the joke makes the check soft. A file that fails it never becomes a class, never loads, never runs. The joke is friendly. The gate is not.',
  },
  {
    kind: 'para',
    text: 'The division of labour needs a warning label, because three misconceptions travel with every beginner. Meet them now, and you are safe. First: the class file is not machine code. It holds no instruction for any processor. None for Asha’s x64. None for Chetan’s ARM. It is written for the JVM — and the JVM is a program that must itself be installed, per machine, like any other program. Second: java does not interpret your source. The launcher never reads WelcomeStc.java. Not once. It consumes class files. Third: javac does not run your program. It only checks and emits. Compile it, see no banner, and do not worry — that is not an error, it is the design. The compiler’s promise is bytecode, full stop. Running is the other side of the contract.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The launcher is not the compiler',
    text: 'Two commands, two programs — and the exam boards know that students swap them. So hold them apart, gently but firmly. javac takes a file name and produces a file: javac WelcomeStc.java. java takes a class name and produces a run: java WelcomeStc. No .java. No .class. Case included. Give the launcher the wrong case — java welcomestc — and the JVM cannot find the class. That classpath miss, and its error, are lesson 1.3’s walk. And here is the one-line memory hook: javac carries the c of compile; java is simply the door.',
  },
  {
    kind: 'para',
    text: 'One more census item before the walk itself: the JVM is a **stack machine**. The processors you meet in a hardware course are **register machines** — their instructions name storage slots directly. The JVM’s bytecode does something gentler. It is stack-oriented: its instructions push values onto, and pop values from, an **operand stack** — a last-in-first-out workbench attached to every method call. Last in, first out — like a stack of plates. The term is defined here at first use, and walked in full below. Now, the JDK ships a tool called javap — a **disassembler**, which turns a class file back into readable instructions. Its -c flag prints a class file’s bytecode as short, human-friendly mnemonics. Run it on WelcomeStc, and the banner statement appears as three instructions — getstatic, ldc, invokevirtual — plus one closing return. That trio is worth walking slowly. Everything else in this lesson is a consequence of it.',
  },
  {
    kind: 'algorithm',
    title: 'javap -c WelcomeStc — the banner’s bytecode, disassembled',
    lines: [
      { code: 'javap -c WelcomeStc', note: 'the disassembler: the -c flag prints the bytecode of every method' },
      { code: 'public static void main(java.lang.String[]);', note: 'the doorway method, as the class file records it' },
      { code: '  Code:', note: 'the instruction stream of main' },
      { code: '     0: getstatic     #2  // Field java/lang/System.out:Ljava/io/PrintStream;', note: 'push the PrintStream — the receiver of the call to come' },
      { code: '     3: ldc           #3  // String Sahyadri Trek Club - 5 members, 3 trails', note: 'push the 40-character banner constant, lifted from the constant pool' },
      { code: '     5: invokevirtual #4  // Method java/io/PrintStream.println:(Ljava/lang/String;)V', note: 'pop two values, call println — print the line AND terminate it' },
      { code: '     8: return', note: 'main ends — the operand stack is empty' },
    ],
    note: 'the offsets 0, 3, 5, 8 are honest arithmetic: getstatic occupies 3 bytes, ldc 2, invokevirtual 3, return 1',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The banner’s bytecode, walked on the operand stack',
    steps: [
      'Take the census card’s single statement — one println carrying the forty-character banner. The compiler turned it into three instructions plus a return. The JVM will run them one at a time, and each one touches the operand stack — the last-in-first-out workbench that belongs to this method call alone.',
      'So, instruction one. getstatic reads the field System.out — an object of the class PrintStream, the program’s channel to the terminal — and pushes that object onto the operand stack. The stack now holds one value. It is the receiver of the call that is coming.',
      'Now, instruction two. ldc means load constant. It lifts the banner string from the class file’s constant pool — where the compiler parked it — and pushes it on top of the receiver. The stack now holds two values: receiver below, argument above.',
      'Check the call itself. invokevirtual pops the argument and the receiver — two values, in that order — and hands them to println. The method prints the banner and terminates the line. It returns void, which means it pushes nothing back. The stack is empty again.',
      'Hence the walk’s honest census: three instructions, one line of output, and the operand stack never holds more than two values at any moment. The closing return does one thing only — it ends main. That is the whole executable life of the club’s census card.',
    ],
    answer: 'getstatic pushes the receiver, ldc pushes the 40-character constant, invokevirtual pops both and prints — the JVM’s stack machine, walked in one small round.',
  },
  {
    kind: 'para',
    text: 'Hold on to that walk. It is not a curiosity to forget before the next page. The stack discipline is the reason the contract in the next section can be enforced at all. A verifier can check a stack machine’s future — really. Before a single instruction runs, it can prove that no instruction will ever pop an empty stack, or push a value of the wrong type. Why is that possible? Because the rules are small and local, like the rules of a board game. The same walk on a register machine, with its free memory addressing, would be far harder to certify up front. The JVM is a stack machine partly because stacks are checkable — and checkable is exactly what the next section needs.',
  },
]

// ---------------------------------------------------------------------------
// seat 11 part part-jav11-b.ts
// ---------------------------------------------------------------------------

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
    text: 'A contract has sides, and the JVM’s has exactly two. On one side stands the compiler. javac promises bytecode — only bytecode. It does not promise Windows code. It does not promise Linux code. It does not promise ARM code. It promises a file that names no operating system and no processor at all. On the other side stands the JVM. It promises to run any valid class file — whatever compiler produced it, whatever machine it lands on. Between the two sits the file itself, carrying bytecode from one side to the other, like a letter between two friends. And the word doing all the heavy lifting is valid. The JVM does not take that word on faith from anyone. It checks.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The JVM’s contract',
    text: 'Two promises, one file. First, the compiler promises to turn conforming source into a valid class file — bytecode and nothing else. Second, every JVM promises to execute any valid class file: same file, same behaviour, on every implementation of the virtual machine. In five-year-old words: the writer’s helper (the compiler) fills one box (the class file) with one special stuff (bytecode) — never with anyone’s machine code. And every JVM, on every machine, promises to open that box and run it the same way, every time. A JVM may be slow or fast, interpreted or compiled — but it may not run bytes it has not checked. The clause that makes the second promise enforceable rather than hopeful is the **verifier**, which checks the file before the first instruction executes.',
  },
  {
    kind: 'para',
    text: 'The timing clause is the contract’s spine. Say it slowly: the verifier checks a class file before the first instruction of any of its methods executes. Not during a warm-up. Not after the first crash. Not the first time a suspicious branch is taken. Before. The JVM reads the whole method’s future before it runs any of its present. The check itself is traditionally described as four passes, and each one can be said honestly in a single line:',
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
    text: 'Pass 4 deserves one extra sentence, because it is the deepest defence and the least visible. **Dataflow analysis** walks every path through a method — loops, branches, and the points where paths merge — and proves that the operand stack and the local variables hold consistent types wherever control arrives. For the banner walk of Illustration 1, pass 4 is the proof that when invokevirtual pops its two values, a String sits above a PrintStream — exactly the types println expects. That is why the walk is a walk and not a gamble. The verifier certified every pop before the interpreter performed the first push.',
  },
  {
    kind: 'para',
    text: 'Why insist on before? Because an unchecked byte stream is an attack surface — a door a stranger could walk through. A forged class file could jump into the middle of an instruction. It could treat a PrintStream as a String. It could overflow the operand stack. Those are the classic moves of hostile code, and they are precisely the moves the four passes close. By the time the interpreter fetches instruction zero — the getstatic of the banner walk — every instruction it will ever fetch has already been certified. The club’s census card is tiny, so the gate can seem ceremonial. But for a class file downloaded from a stranger, the gate is the whole reason the platform can accept it at all.',
  },
  {
    kind: 'para',
    text: 'Before verification there is arrival, and arrival is the **class loader**’s business. A loader finds class files, reads them into the JVM, and links them into a running program. And Java’s loaders work by a strict etiquette called **delegation**: ask your parent first. Watch the walk. The application loader — the one that knows the classpath and finds the club’s own classes — receives the request for WelcomeStc. Does it grab the file right away? Not yet. It hands the request upward, to the platform loader. The platform loader hands it higher still, to the bootstrap loader deep inside — the loader that owns java.lang itself. A parent answers only if it can find the class. The bootstrap finds System, PrintStream and String. It finds no WelcomeStc. So the request falls back down, step by step, until the application loader reads the club’s file from disk. Parent-first delegation is why no club class can ever quietly shadow the platform’s own classes. The parents get asked first — and the parents own the core names.',
  },
  {
    kind: 'para',
    text: 'Notice what the delegation walk quietly assumes: the promise covers more than the file format. When the banner prints on Chetan’s ARM handheld, the class WelcomeStc is the club’s. But System, PrintStream and String come from the platform installed on that machine — and they must behave there exactly as they behave on Asha’s laptop. Same words, same work, same line. So the contract has a second, quieter half: the JVM plus its platform libraries are one product, specified together. That is why ldc pushes the same 40 characters, and println terminates the line, on every implementation. And it is why a JVM is installed per machine, per architecture — one Linux x64 build, one Windows x64 build, one Linux ARM build — while the class file stays exactly one file.',
  },
  {
    kind: 'figure',
    caption: 'Write-once-run-anywhere, drawn as one picture. Top: the single class plate — WelcomeStc.class, header CA FE BA BE, compiled once by one javac run, then only ever copied. The same bytes feed three machines: Asha’s Linux x64 laptop, Bala’s Windows x64 desktop and Chetan’s Linux ARM handheld. Each machine runs one JVM instance, and each JVM’s JIT emits that machine’s own code in memory only. Each machine prints the identical 40-character banner. The census strip counts it all: 1 compile · 1 class file · 3 machines · 3 runs · 1 identical output.',
    svg: jav11MachinesSvg(),
  },
  {
    kind: 'para',
    text: 'Now price the famous phrase. Write once, run anywhere — the 1995 marketing line — is, in this book’s terms, a census. Count it with me. The club compiles once, on Asha’s laptop. The class file is then copied to Bala’s Windows x64 desktop and to Chetan’s Linux ARM handheld — not recompiled, not adapted, byte for byte the same file. And the three machines print three identical 40-character banners. One compile. One file. Three machines. Three runs. One output. Now notice what is missing from this story: no member ever installs a compiler on Bala’s or Chetan’s machines. Why not? Because there is nothing left to compile.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The three-machine run census',
    steps: [
      'Take the starting census: one source file, WelcomeStc.java; one run of the compiler javac; and one class file, WelcomeStc.class. Its bytes name no processor and no operating system anywhere in them.',
      'So, copy that one file to the other two machines — to Bala’s Windows x64 desktop and Chetan’s Linux ARM handheld. The copy is small and total. A copy is a copy: nothing in the file knows or cares which machine it lands on.',
      'Now, run the same command shape everywhere — java WelcomeStc — and watch each launcher do the same job. It spins one JVM instance of its own, verifies the same bytes, loads the same class, calls the same main.',
      'Check the outputs side by side: three terminals, three lines reading Sahyadri Trek Club - 5 members, 3 trails. That is 40 characters on each, identical character for character — including the hyphen and the comma.',
      'Hence the census the platform pins: 3 runs, 1 identical output. And the machine code that actually moved each processor’s pins? It was never in the file at all. Each machine’s JIT wrote its own, in memory, during the run.',
    ],
    answer: 'Compiled once, then copied as the same bytes to three architectures — Linux x64, Windows x64, Linux ARM — the one class file prints the same 40-character banner on all three: 3 runs, 1 identical output.',
  },
  {
    kind: 'para',
    text: 'Where did the famous phrase earn its skeptics? Not in the file format — in the layers above it. In the platform’s early years, the graphical libraries were the honest weak spot. A window that looked right on one host looked barely acceptable on another. Portability across user interfaces stayed a running complaint for years. But the class file itself kept its promise throughout — one file, three architectures, one output — and the census keeps the two claims apart. For the club’s banner, the skeptic’s complaint never even arrives. The banner never opens a window. Text on a terminal is the portable case, and the 40 characters print identically every time.',
  },
  {
    kind: 'para',
    text: 'The property that lets one file serve three processors has a name: **architecture neutrality**. The class file carries no machine code — zero bytes of it. Why? Because machine code is exactly the part of a program that cannot travel. x86-64 code is gibberish to an ARM chip. ARM code is gibberish right back. So javac emits instructions for an architecture that is neutral by not existing, and each JVM supplies the missing machine-specific code itself, at load and run time, through its **just-in-time compiler** — the **JIT** — which translates hot bytecode into the host processor’s own instructions, in memory, while the program runs. Was the idea new? Not even in the 1990s — Lisp, Smalltalk and Pascal systems had compiled to virtual machines for years. Java carried it to the mainstream. And the bet is priced both ways, as every bet in this book will be. The file gains the ability to run anywhere. It loses the ability to do anything at all without a JVM to host it.',
  },
  {
    kind: 'para',
    text: 'The contract’s honest edges should be stated now, before the services census oversells them. The JVM promises that a valid class file runs, and runs identically. It does not promise that it runs fast. It does not promise that memory is reclaimed at any particular moment. It does not promise that two threads see events in the order you happened to write them. Performance is a service, not a promise — the JIT ladder of the next section is engineering effort spent making the promise affordable. Do those caveats weaken the contract? No. They locate it. The guarantees are about meaning and safety, and the machinery that provides them is what the next section counts.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The contract’s division of labour',
    text: 'Three jobs, three parties, no overlaps. The compiler checks the language: is this source legal Java? The verifier checks the bytes: is this file a legal class? The JIT supplies the machine: what code should this processor actually run? Now watch the banner print on three machines. Nobody did all three jobs. javac did the first job once. Each JVM does the other two on every run. Exam questions live exactly on these seams: which party catches which error, and when? Here is the answer key. The compiler catches illegal source at compile time. The JVM catches invalid bytes at load time. The hardware never sees either.',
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
        def: 'The JVM’s gatekeeper. It runs four passes in order — file shape, pool and hierarchy, bytecode structure, dataflow — and it checks a class file before the first instruction executes. A file that fails any pass never runs. Never.',
      },
      {
        term: 'Class loader',
        def: 'The JVM’s part that finds, reads and links class files. Under parent delegation, a loader asks its parent first. The application loader — the one that reads your classpath — is the last to try, and that order keeps the platform’s own classes safe.',
      },
      {
        term: 'Architecture-neutral',
        def: 'The class file’s property of naming no processor. It contains bytecode only, never machine code, so the same bytes are at home on any architecture — provided a JVM is installed there to host them.',
      },
      {
        term: 'Write-once-run-anywhere',
        def: 'The priced marketing phrase for the contract. Compile once to a class file, and every JVM — on any architecture — runs those same bytes with identical output. The price: without a JVM, the file does nothing at all.',
      },
      {
        term: 'Just-in-time (JIT) compiler',
        def: 'The JVM service that translates bytecode into the host machine’s own instructions at load and run time, in memory, favouring hot methods — the ones that run again and again. The class file stays free of machine code precisely because the JIT exists.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'That is the contract, read end to end: two promises, four gate passes, one delegation walk, three machines, one banner. What remains of lesson 1.1 is the question a census naturally raises. If the JVM is checking and loading and compiling and scheduling and policing — what exactly is the full list of services it performs while the club’s program runs? That list is the runtime services census. It is the next section, and it is five items long.',
  },
]

// ---------------------------------------------------------------------------
// seat 11 part part-jav11-c.ts
// ---------------------------------------------------------------------------

function jav11BenchSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 820 574" role="img" aria-label="The JVM as a bench of five service windows. Window 1, class loading plus verification: the delegation walk, parent first, and the verifier’s four passes before the first instruction. Window 2, garbage collection: abandoned records reclaimed automatically, no free calls. Window 3, JIT compilation, with the three-tier ladder inside — interpreter, then C1, then C2, hot methods promoted. Window 4, thread scheduling: many Java threads mapped onto few cores. Window 5, security: verified bytecode, loader walls, permission checks. Each window carries a dashed tag naming the Operating Systems book as the theory owner.">`)
  parts.push(`<defs><marker id="jav11bViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="410" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the JVM’s bench — five services, one counter</text>`)
  const rows: { y: number; color: string; title: string; lines: string[] }[] = [
    { y: 40, color: '#2563eb', title: '1 · class loading + verification', lines: ['the delegation walk — parent first · the verifier’s four passes', 'checked before the first instruction executes'] },
    { y: 138, color: '#059669', title: '2 · garbage collection', lines: ['abandoned records reclaimed automatically — the collector sweeps', 'no free calls in the ledger, ever'] },
    { y: 236, color: '#7c3aed', title: '3 · JIT compilation', lines: ['tier 0 runs the banner walk — a run-once program never climbs'] },
    { y: 334, color: '#d97706', title: '4 · thread scheduling', lines: ['many Java threads mapped onto few cores', 'the booking-counter race is ch.7’s ground'] },
    { y: 432, color: '#dc2626', title: '5 · security', lines: ['verified bytecode · loader walls · permission checks', 'no forged types · no mid-instruction jumps'] },
  ]
  const tags = ['loaders + linking', 'memory management', 'what runs when', 'CPU scheduling', 'protection']
  rows.forEach((r, i) => {
    parts.push(`<rect x="30" y="${r.y}" width="560" height="88" rx="8" fill="${r.color}" fill-opacity="0.10" stroke="${r.color}" stroke-width="1.5"/>`)
    parts.push(`<text x="46" y="${r.y + 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${r.title}</text>`)
    if (i === 2) {
      parts.push(`<rect x="46" y="${r.y + 34}" width="104" height="26" rx="13" fill="#7c3aed" fill-opacity="0.15" stroke="#7c3aed" stroke-width="1.5"/>`)
      parts.push(`<text x="98" y="${r.y + 51}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">interpreter</text>`)
      parts.push(`<line x1="152" y1="${r.y + 47}" x2="178" y2="${r.y + 47}" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jav11bViolet)"/>`)
      parts.push(`<rect x="182" y="${r.y + 34}" width="56" height="26" rx="13" fill="#7c3aed" fill-opacity="0.15" stroke="#7c3aed" stroke-width="1.5"/>`)
      parts.push(`<text x="210" y="${r.y + 51}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">C1</text>`)
      parts.push(`<line x1="240" y1="${r.y + 47}" x2="266" y2="${r.y + 47}" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jav11bViolet)"/>`)
      parts.push(`<rect x="270" y="${r.y + 34}" width="56" height="26" rx="13" fill="#7c3aed" fill-opacity="0.15" stroke="#7c3aed" stroke-width="1.5"/>`)
      parts.push(`<text x="298" y="${r.y + 51}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">C2</text>`)
      parts.push(`<text x="342" y="${r.y + 51}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">hot methods climb</text>`)
    }
    r.lines.forEach((ln, j) => {
      parts.push(`<text x="46" y="${r.y + (i === 2 ? 80 : 56 + j * 18)}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${ln}</text>`)
    })
    parts.push(`<rect x="610" y="${r.y + 12}" width="180" height="64" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>`)
    parts.push(`<text x="700" y="${r.y + 34}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">theory owner</text>`)
    parts.push(`<text x="700" y="${r.y + 52}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the OS book —</text>`)
    parts.push(`<text x="700" y="${r.y + 68}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${tags[i]}</text>`)
  })
  parts.push(`<text x="410" y="548" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">every window leans on theory the Operating Systems book owns — cross-referenced there, never duplicated here</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

function jav11StackSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 860 320" role="img" aria-label="The operand stack during the banner walk, in three snapshots. After getstatic: the stack holds one value, the PrintStream receiver System.out. After ldc: two values, the receiver below and the 40-character banner constant above. At invokevirtual: both values are popped, println prints the line and returns void, and the stack ends empty. The walk never holds more than two values — the JVM is a stack machine, not a register machine.">`)
  parts.push(`<text x="430" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the operand stack during the banner walk — three snapshots</text>`)
  parts.push(`<text x="150" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#2563eb">after getstatic</text>`)
  parts.push(`<rect x="50" y="76" width="200" height="148" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<rect x="56" y="184" width="188" height="36" rx="4" fill="#2563eb" fill-opacity="0.15" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="150" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">System.out — receiver</text>`)
  parts.push(`<text x="150" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one value on the stack</text>`)
  parts.push(`<text x="430" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#7c3aed">after ldc</text>`)
  parts.push(`<rect x="330" y="76" width="200" height="148" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<rect x="336" y="184" width="188" height="36" rx="4" fill="#2563eb" fill-opacity="0.15" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="430" y="206" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">System.out — receiver</text>`)
  parts.push(`<rect x="336" y="146" width="188" height="36" rx="4" fill="#7c3aed" fill-opacity="0.15" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="430" y="168" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the banner — 40 chars</text>`)
  parts.push(`<text x="430" y="248" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">two values — the maximum</text>`)
  parts.push(`<text x="710" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#059669">at invokevirtual</text>`)
  parts.push(`<rect x="610" y="76" width="200" height="148" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="710" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">pops both values</text>`)
  parts.push(`<text x="710" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">println prints the line</text>`)
  parts.push(`<text x="710" y="148" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">and returns void</text>`)
  parts.push(`<rect x="620" y="238" width="180" height="40" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="710" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">Sahyadri Trek Club</text>`)
  parts.push(`<text x="710" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">- 5 members, 3 trails</text>`)
  parts.push(`<text x="430" y="300" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the walk never holds more than two values — the JVM is a stack machine, not a register machine</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

function jav11VerifySvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 860 310" role="img" aria-label="The verifier as a gate before execution. The class file WelcomeStc.class, headed by CA FE BA BE, arrives at a gate of four ordered passes: pass 1 the file’s shape including the magic number 0xCAFEBABE; pass 2 the pool and hierarchy; pass 3 each method’s bytecode structure; pass 4 the dataflow. Only after all four does the first instruction execute, in tier 0. A file that fails any pass never reaches tier zero and never runs.">`)
  parts.push(`<defs><marker id="jav11vAmber" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#d97706"/></marker><marker id="jav11vGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="430" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the verifier’s gate — all four passes run before the first instruction executes</text>`)
  parts.push(`<rect x="24" y="64" width="150" height="132" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="99" y="90" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">WelcomeStc.class</text>`)
  parts.push(`<rect x="42" y="100" width="114" height="22" rx="4" fill="#1e293b"/>`)
  parts.push(`<text x="99" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">CA FE BA BE</text>`)
  parts.push(`<text x="99" y="142" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the bytes as they</text>`)
  parts.push(`<text x="99" y="160" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">arrive at the JVM</text>`)
  parts.push(`<text x="99" y="184" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">4-byte header first</text>`)
  parts.push(`<line x1="178" y1="130" x2="216" y2="130" stroke="#d97706" stroke-width="1.5" marker-end="url(#jav11vAmber)"/>`)
  parts.push(`<rect x="222" y="52" width="392" height="200" rx="10" fill="#d97706" fill-opacity="0.08" stroke="#d97706" stroke-width="1.5"/>`)
  parts.push(`<text x="418" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the verifier — four passes, in order</text>`)
  const passes: { y: number; head: string; detail: string }[] = [
    { y: 88, head: 'pass 1 — the file’s shape', detail: 'magic number · versions · lengths' },
    { y: 128, head: 'pass 2 — the pool and the hierarchy', detail: 'no final-class breaks · names resolvable' },
    { y: 168, head: 'pass 3 — each method’s bytecode', detail: 'operands well-formed · branches on boundaries' },
    { y: 208, head: 'pass 4 — the dataflow', detail: 'stack and locals consistent on every path' },
  ]
  passes.forEach((p, i) => {
    parts.push(`<rect x="240" y="${p.y}" width="24" height="22" rx="11" fill="#d97706" fill-opacity="0.20" stroke="#d97706" stroke-width="1.5"/>`)
    parts.push(`<text x="252" y="${p.y + 16}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${i + 1}</text>`)
    parts.push(`<text x="274" y="${p.y + 9}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">${p.head}</text>`)
    parts.push(`<text x="274" y="${p.y + 25}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${p.detail}</text>`)
  })
  parts.push(`<line x1="616" y1="152" x2="654" y2="152" stroke="#059669" stroke-width="1.5" marker-end="url(#jav11vGreen)"/>`)
  parts.push(`<rect x="660" y="110" width="172" height="84" rx="8" fill="#059669" fill-opacity="0.12" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="746" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">only now</text>`)
  parts.push(`<text x="746" y="154" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the first instruction</text>`)
  parts.push(`<text x="746" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">executes — tier 0</text>`)
  parts.push(`<text x="430" y="286" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">a file that fails any pass never reaches tier zero — the class never runs</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks11c: Block[] = [
  {
    kind: 'heading',
    text: 'The runtime services census',
  },
  {
    kind: 'para',
    text: 'A JVM at work is not a single act. It is a bench of services — like a counter with five windows — and the bench’s census is pinned at five: class loading plus verification, garbage collection, just-in-time compilation, thread scheduling, and security. You have already queued at the first window; that window was the contract’s machinery. The other four are what the JVM is doing while your code runs, whether or not you asked. So let us walk the bench, window by window. For each service, one paragraph says what the JVM does for the club’s program. And each paragraph names the theory owner, because in every case the theory belongs to the Operating Systems book. This book owns only the exercise of it.',
  },
  {
    kind: 'figure',
    caption: 'The JVM drawn as a bench of five service windows. Window 1 — class loading + verification: the delegation walk, and the four passes before the first instruction. Window 2 — garbage collection: abandoned records reclaimed automatically, with no free calls. Window 3 — JIT compilation, with the three-tier ladder inside: interpreter → C1 → C2, hot methods promoted. Window 4 — thread scheduling: many Java threads mapped onto few cores. Window 5 — security: verified bytecode, loader walls, permission checks. Every window carries a dashed tag naming the Operating Systems book as the theory owner.',
    svg: jav11BenchSvg(),
  },
  {
    kind: 'para',
    text: 'Window one, class loading and verification, is the contract made visible. The loader’s delegation walk finds and links every class the program names. And look — the census card names more than itself before it prints anything. Through the walk of Illustration 1 it touches String, System and PrintStream from the platform. Each is found by a parent loader. Each is gated by the same four passes as the club’s own class. No favourites. The theory owner is the Operating Systems book: its process material owns what a loader is and what linking means. The JVM does not reinvent that theory. It exercises it — in its own house, on its own file format.',
  },
  {
    kind: 'para',
    text: 'Window two is **garbage collection**. Every object the program creates lives on the **heap** — the JVM’s managed memory, its own tidy storeroom. When nothing references an object any more, the object is garbage, and the collector reclaims its space automatically. Here is the ledger picture. Over the 2026 season, the club’s booking program builds 12 trip records. A trip is cancelled; its record is dropped. Does any member write a line to free it? No. The collector notices the abandonment and sweeps. The theory owner is Operating Systems again — its memory material owns allocation and reclamation. And the honest price column? Collectors charge pauses, and the C comparison that makes automatic reclamation a bet worth pricing is lesson 1.2’s ledger, walked there with two columns.',
  },
  {
    kind: 'para',
    text: 'Window three is just-in-time compilation, and it has a ladder inside. Tier zero is the **interpreter** — the executor of Illustration 1’s walk. It fetches bytecode instructions one at a time and does what they say. Interpretation is correct, and slow. So the JVM watches. A method that runs **hot** — a booking loop that processes every trip of a season, not a banner that prints once — is promoted. First to C1, a fast, conservative compiler. Then, if the heat persists, to C2, the deep optimiser. Three tiers. Promotions go upward, and hot methods are the currency. This window is also where the platform’s performance claim honestly lives. A compiler that watches running code knows things a compile-time compiler cannot. It can see which methods stay hot. It can inline a call it observes is never overridden — and undo that optimisation later if a new class arrives. And the theory owner is, once more, the OS book: the JIT’s compiler threads are themselves threads the operating system schedules.',
  },
  {
    kind: 'para',
    text: 'Window four is thread scheduling. A **thread** is an independent flow of work inside one program — one more pair of hands at the same table. Java exposes threads in the language and in its library, and a JVM typically maps many Java threads onto the few cores the operating system grants the process, coordinating who runs when. The club’s booking counter is the standing preview: two members confirming the same tent allocation from two phones is exactly the race this service makes possible, and chapter 7 prices it in full. But the algorithm that chooses which thread runs on which core is not this book’s to teach. CPU scheduling is Operating Systems ground — cross-referenced there, exercised here. The JVM is a heavy, permanent client of the OS scheduler. It is never a replacement for it.',
  },
  {
    kind: 'para',
    text: 'Window five is security — the bench’s police, built entirely from walls this lesson has already raised. Bytecode the verifier has certified cannot jump mid-instruction. It cannot forge a type. It cannot overflow the operand stack. The loader hierarchy means application code cannot quietly replace the platform’s own classes. And file or network access goes through the platform’s permission checks, not around them. The classic moves of hostile code — overrunning the runtime stack, corrupting memory outside its process space, reading or writing files without permission — are exactly the moves these walls close. Honest history keeps the census clean: the browser-sandbox era that first made these checks famous died with the browser plug-ins, and lesson 1.2 walks that history. But the in-JVM checks themselves stayed. They are what the fifth window still staffs.',
  },
  {
    kind: 'para',
    text: 'Now read the banner’s walk once more — this time as a bench customer. The loader found and linked the classes. The verifier passed the file through its gate. The interpreter, tier zero, fetched getstatic, then ldc, then invokevirtual, pushing and popping the operand stack exactly as Illustration 1 traced. And the printed line went out through platform code that was itself loaded, verified and, by then, compiled. Notice what that sentence never needed: a second program, a superuser, or any ceremony at all. That is the platform’s quietest promise. The machinery is there before you ask for it, and it is the same machinery on every machine.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'What the exams pin from this seat',
    text: 'The platform census is standing exam ground on every register this book serves. The AP CS A course asks less about the JVM’s interior than about the compile–run distinction — what javac produces, what java consumes — and that distinction anchors its unit on program building. The OCA/OCP registers go further. The roles of compiler, bytecode and JVM, the magic number, architecture neutrality, and the services census appear as pinned facts. Role questions — which party checks what, and when — are routine. Predict-the-output questions begin in chapter 2, with types and operators. Find-the-bug questions land later, at equality and concurrency. Know the census cold: three parties, four magic bytes, five services, three tiers.',
  },
  {
    kind: 'heading',
    text: 'A program, not magic',
  },
  {
    kind: 'para',
    text: 'Strip away the reverence and say it plainly: the JVM is a program. A large, careful, ordinary program, installed per machine like any other, written by engineers who eat and sleep. Its promise is kept by doing work. Parse the file. Check the bytes. Link the classes. Interpret the instructions. Compile the hot paths. Schedule the threads. Collect the garbage. Police the walls. Every one of those verbs costs something somewhere. That is the honest shape of the contract: not magic, but an engineering ledger with entries on both sides. Write once, run anywhere is true the way a bridge is true — because somebody paid for it, and keeps paying, every run.',
  },
  {
    kind: 'para',
    text: 'Where does the chapter go next? The contract had to be bought, and the buyers left a ledger. The design bets — the removals from C++, the collector, the interfaces, the checked exceptions — are lesson 1.2’s price list, walked bet by bet with two columns each: problem solved, price charged. Your first program through the real toolchain — every file-name law, every diagnostic, the six-tool census — is lesson 1.3’s walk, and the unit review redraws the whole map from memory. Beyond this chapter waits chapter 2 and the language proper: types with fixed sizes and honest two-worlds behaviour — the digital-logic book’s two-worlds honesty echoing in every primitive — then operators, control flow, strings, arrays. That is the ground the AP CS A course builds on, and the doorstep to everything else in this book.',
  },
  {
    kind: 'para',
    text: 'Carry away the census, because the rest of the book assumes it without repeating it. One banner, 40 characters. One compile, one class file, one output line. Four magic bytes, 0xCAFEBABE, checked before anything else in the file is trusted. Two promises: the compiler’s — bytecode only — and the JVM’s — any valid class file runs. Three machines — Linux x64, Windows x64 and Linux ARM — and one identical output across all three. Five runtime services. Three JIT tiers, hot methods climbing. And one operand stack that never, in the banner walk, holds more than two values. That is the whole map. Keep it in your pocket.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In the classic two-command walk, what does the command java WelcomeStc actually do?',
        options: [
          'It compiles WelcomeStc.java a second time, as a safety check, before running anything.',
          'It translates the class file into the host machine’s code and writes that code to disk.',
          'It reads WelcomeStc.java and interprets the Java source line by line.',
          'It launches one JVM instance, loads the main class, and calls main.',
          'It asks the compiler to verify the source file before the class file is read.',
        ],
        answer: 3,
        explain: 'java is the launcher, and the launcher’s whole job is the doorway. It spins up one JVM instance, hands it the main class WelcomeStc, and the JVM calls main — that is option 3, the pinned wording. Option 0 swaps the launcher for the compiler: javac already produced the class file, and nothing recompiles it at run time. Option 1 invents a disk artifact. The JIT does translate bytecode into machine code — but in memory, during the run, and nothing machine-specific is ever written back. Option 2 is the classic misconception: the launcher never reads the .java file at all. Option 4 swaps the parties’ duties. It is the JVM’s verifier that checks the class file’s bytes, not the compiler re-checking source at launch time.',
      },
      {
        q: 'Which statement about the file WelcomeStc.class is true?',
        options: [
          'Its first four bytes hold machine code for the host processor.',
          'It stores the source text of WelcomeStc.java so the JVM can recompile on demand.',
          'It is regenerated by the launcher every time the program runs on a new machine.',
          'It contains the banner’s characters but not the instructions, which stay inside javac.',
          'Its first four bytes are the magic number 0xCAFEBABE, and the rest of the file is bytecode — the JVM’s instructions, never the host’s machine code.',
        ],
        answer: 4,
        explain: 'Option 4 states the pinned census. The JVM specification fixes 0xCAFEBABE as the first four bytes of every class file, and the file’s executable content is bytecode — the JVM’s stack-oriented instruction set — with zero bytes of any processor’s machine code in it. Option 0 fails because machine code is exactly what the file must not contain, if one file is to run on three architectures. Option 1 fails because the class file carries no source, and the launcher never recompiles: the compiled bytes travel alone. Option 2 fails because a copy is a copy — the same bytes run unchanged on Linux x64, Windows x64 and Linux ARM. Option 3 fails because the instructions live in the file: the getstatic, ldc, invokevirtual trio is right there in the bytecode, and javac keeps nothing back.',
      },
      {
        q: 'When does the verifier examine a class file’s bytecode?',
        options: [
          'Before the first instruction of the class executes — every check happens up front.',
          'After the program has run once, so later runs can skip the checks.',
          'Only when the program is installed with a security profile.',
          'Only on the first machine it runs on; later machines inherit the verdict.',
          'Never at run time — the compiler already checked everything, so the JVM trusts the file.',
        ],
        answer: 0,
        explain: 'The contract’s timing clause pins it. The verifier checks the file before the first instruction executes, and pass 4’s dataflow analysis proves the whole method’s future before the interpreter fetches instruction zero — that is why option 0 is right. Option 1 turns the design upside down: there is no learning run, and skipping checks on later runs would reopen exactly the attack surface the verifier exists to close. Option 2 ties verification to an optional profile, but the gate is unconditional for every loaded class. Option 3 misunderstands portability: each JVM verifies the bytes itself, whatever any other machine concluded. Option 4 trusts a party the contract deliberately does not trust. The labour is divided — javac checks source, the JVM checks bytes — precisely because a class file may come from anywhere.',
      },
      {
        q: 'A method runs so often that the JIT promotes it. What is the promotion ladder, and what travels up it?',
        options: [
          'interpreter → C2 → C1, with hot methods demoted as they cool.',
          'source → bytecode → machine code, all at compile time.',
          'interpreter → C1 → C2, hot methods promoted tier by tier.',
          'bytecode → verifier → garbage collector, with pauses between the tiers.',
          'C1 → C2 → C3, three native compilers, with cold methods starting in C3.',
        ],
        answer: 2,
        explain: 'The pinned tier census is three rungs: tier zero, the interpreter; then C1, the fast, conservative compiler; then C2, the deep optimiser. And what climbs is a hot method, promoted tier by tier — which makes option 2 correct. Option 0 stands the ladder upside down: promotion goes up, from interpreter to C1 to C2, and the pinned census describes promotions, not demotions. Option 1 describes the compile–run pipeline of lesson 1.1’s second section, not the JIT ladder — and the ladder’s work happens at run time, not compile time. Option 3 confuses services: the verifier gates code and the collector reclaims memory, but neither is a compilation tier. Option 4 invents a third compiler and flips the cold start: every method, cold or hot, begins interpreted, in tier zero.',
      },
      {
        q: 'The club compiles WelcomeStc once on Asha’s Linux x64 laptop and copies only the class file to Bala’s Windows x64 desktop and Chetan’s Linux ARM handheld. What happens on all three machines?',
        options: [
          'Only Asha’s laptop runs it; the other two must install javac and recompile for their processors.',
          'The same bytes run on all three, each printing the identical 40-character banner — each machine’s JIT supplies its own code, in memory.',
          'All three run it, but the banner prints with different spacing on ARM, so the outputs differ.',
          'All three run it only after each machine rewrites the class file to match its own processor.',
          'Windows refuses the file, because 0xCAFEBABE is a Linux-specific marker.',
        ],
        answer: 1,
        explain: 'The write-once census is pinned. One compile; one class file whose bytes name no processor; and the same bytes running on Linux x64, Windows x64 and Linux ARM — three runs, one identical 40-character output. So option 1 is right, and its second clause names the mechanism: architecture neutrality is affordable because each JVM’s JIT translates the bytecode into that machine’s own instructions, in memory, during the run. Option 0 fails on the pinned census: no recompilation happens, and no compiler is ever installed on the visiting machines. Option 2 fails because the banner’s 40 characters print identically, character for character, on every machine — that is the contract, not a hope. Option 3 contradicts the file’s neutrality: the class file is never rewritten. Option 4 misreads the magic number: 0xCAFEBABE is the platform-wide signature of a class file, fixed by the JVM specification for every operating system.',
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
            q: 'The 2026 season ledger records 12 trips over the club’s 3 trails. The heights file lists Kalsubai at 1,646 m and Rajgad at 1,318 m, with Harishchandragad at 1,422 m between them. (a) What is the spread between the club’s highest and lowest trails? (b) What is the honest mean number of trips per trail — and why does the club call it a first pin rather than a prophecy about rosters?',
            solution: [
              'Take the three pinned heights in order: Kalsubai at 1,646 m — the highest point the club touches — then Harishchandragad at 1,422 m, then Rajgad at 1,318 m, the lowest of the three.',
              'So, the spread between highest and lowest is $1{,}646 - 1{,}318 = 328$ m — the vertical census of the club’s trail set, with Harishchandragad’s 1,422 m sitting inside it.',
              'Now, the season mean: 12 trips shared over 3 trails gives $12 \\div 3 = 4$ trips per trail — an exactly even average.',
              'Check the honesty clause: an even mean is what the arithmetic says, not what the world says — real rosters are not even. The club records the mean as a first pin, a number to revise, not a law.',
              'Hence: spread 328 m, mean 4 trips per trail. Both numbers pinned, and both one step from the ledger that produced them.',
            ],
            answer: 'Spread $328$ m; honest mean $4$ trips per trail — an exactly even average the ledger records as a first pin, not a prophecy.',
          },
          {
            q: 'Name the three parties of the JVM’s contract, and state each party’s single promise. Which party actually executes the banner statement — and inside which of the two commands?',
            solution: [
              'Take the three parties in walk order: the compiler (javac), the class file (WelcomeStc.class), and the Java Virtual Machine.',
              'So, the compiler’s promise is the narrowest: from conforming source it emits bytecode, and nothing else — no machine code, no operating system’s dialect, no processor’s instructions.',
              'Now, the class file is the courier rather than a promiser: it carries the bytecode, its constant pool, and its four header bytes (CA FE BA BE) from the compiler’s side to the JVM’s side, unchanged.',
              'Check the JVM’s promise: it runs any valid class file, verifying the file before the first instruction executes. So it is the JVM — never javac — that executes the banner statement.',
              'Hence the command split: javac WelcomeStc.java only produces the file; java WelcomeStc spins one JVM instance, loads the main class, calls main — and the banner exists only inside the second command’s run.',
            ],
            answer: 'Compiler — bytecode only; class file — the courier of those bytes; JVM — runs any valid class file. The banner executes inside the JVM, launched by java.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'For the banner statement, javap -c shows the trio getstatic, ldc, invokevirtual, then a closing return. Trace the operand stack through the trio: what does each instruction push or pop, and what is the stack’s maximum depth during the walk?',
            solution: [
              'Take the trio in stream order, each with its stack effect: getstatic fetches a field, ldc loads a constant, invokevirtual calls a method.',
              'So, getstatic reads the field System.out — a PrintStream object, the receiver of the call to come — and pushes it. The stack holds one value.',
              'Now, ldc lifts the 40-character banner string from the class file’s constant pool and pushes it on top of the receiver. The stack holds two values: receiver below, argument above.',
              'Check the call: invokevirtual pops both — the argument and the receiver — and hands them to println. println prints the banner, terminates the line, and returns void, pushing nothing back; the stack is empty before return runs.',
              'Hence the maximum depth is 2 values, reached between ldc and invokevirtual. The walk touches the stack three times, and never holds more than two values at once.',
            ],
            answer: 'getstatic pushes the receiver; ldc pushes the banner constant; invokevirtual pops both and println returns void — maximum stack depth 2.',
            figures: [
              {
                caption: 'The operand stack in three snapshots: after getstatic, one value (the PrintStream receiver); after ldc, two values (the receiver below, the banner constant above); at invokevirtual, both popped — the line printed, the stack empty.',
                svg: jav11StackSvg(),
              },
            ],
          },
          {
            q: 'The club compiles WelcomeStc once on Asha’s Linux x64 laptop, then copies the class file — the same bytes — to Bala’s Windows x64 desktop and Chetan’s Linux ARM handheld. Count the compiles, the class files, the runs, the distinct outputs, and the bytes of machine code in the file. Where does each machine’s machine code come from?',
            solution: [
              'Take the census as pinned: one source file, one run of javac, one class file — WelcomeStc.class — produced on Asha’s machine.',
              'So, the copies are copies: the same bytes on three machines means one class file in three physical places, identical to the byte, with zero recompiles — Bala and Chetan never run javac at all.',
              'Now, the runs: each machine executes java WelcomeStc — three launchers, three JVM instances, three runs of the same verified bytes.',
              'Check the outputs side by side: three terminals, three lines reading Sahyadri Trek Club - 5 members, 3 trails — 40 characters each, identical character for character. So 3 runs yield 1 identical output.',
              'Hence the machine-code census: the file contains 0 bytes of machine code — that is architecture neutrality. Each machine’s code is supplied by its own JVM’s JIT, in memory, during the run: x86-64 code on Asha’s and Bala’s machines, ARM code on Chetan’s.',
            ],
            answer: '1 compile · 1 class file (three identical copies) · 3 runs · 1 identical 40-character output · 0 bytes of machine code in the file — each machine’s JIT writes its own code, in memory.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'A JVM loads WelcomeStc.class. Put these five events in honest order, and justify the placement of the first: (i) the interpreter fetches instruction zero of main; (ii) the file’s first four bytes are checked; (iii) the dataflow of main is proven consistent; (iv) the class loader’s delegation walk resolves the platform classes the program names; (v) the banner prints. What happens to a file that fails any pass?',
            solution: [
              'Take the contract’s timing clause first, because it fixes the whole frame: the verifier checks a class file before the first instruction executes — so every checking event comes before the first fetch.',
              'So, the earliest event is (ii): the file’s first four bytes — CA FE BA BE, the magic number 0xCAFEBABE — are checked by the file-shape pass, before anything else in the file is trusted.',
              'Now, order the gate work: the delegation walk (iv) brings in WelcomeStc and the platform classes it names — String, System, PrintStream — and the verifier’s passes (iii), ending in the dataflow proof, certify the class. The two are neighbours in one loading-and-verifying phase, and both finish while instruction zero is still waiting.',
              'Check the execution boundary: only then does (i) happen — the interpreter, tier zero, fetches instruction zero, the getstatic of Illustration 1 — and the walk runs to its close, printing the banner, (v).',
              'Hence the honest order is (ii), then the (iv)-and-(iii) gate phase, then (i), then (v). And a file that fails any pass never reaches tier zero — the class never runs at all.',
            ],
            answer: '(ii) magic bytes first; then the loading-and-verifying gate phase — (iv) resolving, (iii) certifying; then (i) the first fetch; then (v) the banner. A failing file never runs.',
            figures: [
              {
                caption: 'The verifier’s gate: the class file arrives and passes four ordered checks — file shape with the magic number 0xCAFEBABE, pool and hierarchy, each method’s bytecode structure, dataflow. Only then does the first instruction execute, in tier 0; a failing file never reaches tier zero.',
                svg: jav11VerifySvg(),
              },
            ],
          },
          {
            q: 'The club upgrades the program to print two banner lines — the members line and a new trails line — using two println statements in main. (a) What does javap -c now show, in instructions? (b) What is the operand stack’s maximum depth? (c) Which JIT tier executes both statements in a program that runs once — and why?',
            solution: [
              'Take the pattern from Illustration 1: each println statement compiles to the same trio — getstatic, ldc, invokevirtual — because the statement shape is identical. Only the constant differs.',
              'So, two statements give two trios — getstatic, ldc, invokevirtual, getstatic, ldc, invokevirtual — and main still closes with exactly one return: $3 + 3 + 1 = 7$ instructions in all.',
              'Now, the stack: each trio runs its own push–push–pop cycle. Because invokevirtual empties the stack before the next getstatic pushes, the maximum depth is still 2 — the second statement begins on an empty stack, exactly as the first did.',
              'Check the tier census: the JIT ladder is interpreter → C1 → C2, promotions earned by heat — and a program that prints two lines and exits never runs any method hot. Two executions are not heat.',
              'Hence: (a) 7 instructions — two trios plus one return; (b) maximum stack depth 2; (c) tier zero, the interpreter, executes both statements. Promotion is earned by frequency, and a run-once banner never earns it.',
            ],
            answer: '(a) 7 instructions — two getstatic/ldc/invokevirtual trios plus one return; (b) maximum operand-stack depth 2; (c) tier 0, the interpreter — a run-once program never gets hot enough to climb to C1 or C2.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 12 part part-jav12-a.ts
// ---------------------------------------------------------------------------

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

export const blocks13a: Block[] = [
  {
    kind: 'heading',
    text: 'The Smallest Honest Program',
  },
  {
    kind: 'para',
    text: 'Picture the club house on the first morning of the 2026 season. The Sahyadri Trek Club opens its year with a small act of housekeeping. The club wants its charter banner — one line of text, pinned at 40 characters — up on a terminal screen before the first trek of the year. You already know this book’s world by heart. The members: Asha, Bala, Chetan, Divya and Esha — five members. The trails: Kalsubai at 1,646 m, Harishchandragad at 1,422 m and Rajgad at 1,318 m — three trails. A club founded in 2016, now living its club year 2026. Lesson 1.1 promised the platform — one compiler, one virtual machine, and **bytecode** (the little travel-language that moves between them). Lesson 1.2 priced the language’s design bets and their costs. This lesson is the receipt. The first program gets written, compiled, launched — and then deliberately broken. Why break it? So that every promise of the platform chapter is witnessed on a real screen, not just quoted from a diagram.',
  },
  {
    kind: 'para',
    text: 'Here is the whole program, and the first honest surprise is how little of it there is. One **class** (a named box that holds code), one **method** (a named job the machine can call), one **statement** (a single instruction) — the census this book pinned in lesson 1.1 as the smallest honest Java program. Java cannot ask for less. The language insists that all code live inside a class. So the class shell is unavoidable. The **launcher** (the java tool that starts a program) insists on a method it can find by an agreed name. So main is unavoidable. And the work itself insists on at least one statement. So the println call is unavoidable. Everything else in the five lines is punctuation holding those three pieces together. What the program does is equally spare: it prints the club banner — 40 characters of charter — and nothing more.',
  },
  {
    kind: 'algorithm',
    title: 'The club’s first program — WelcomeStc.java',
    lines: [
      {
        code: 'public class WelcomeStc {',
        note: 'line 1 — the class shell: all code lives inside a class; this one is public, so the file must be named WelcomeStc.java',
      },
      {
        code: '  public static void main(String[] args) {',
        note: 'line 2 — the main signature: the door the launcher knocks on, dissected word by word below',
      },
      {
        code: '    System.out.println("Sahyadri Trek Club - 5 members, 3 trails");',
        note: 'line 3 — the single statement: prints the 40-character banner and terminates the line',
      },
      {
        code: '  }',
        note: 'line 4 — the closing brace of main; the innermost pair closes first',
      },
      {
        code: '}',
        note: 'line 5 — the closing brace of the class; two braces opened, two closed',
      },
    ],
    note: 'The census: 1 class, 1 method (main), 1 statement — the smallest honest Java program; the banner carries 40 characters and prints as exactly 1 line of output.',
  },
  {
    kind: 'para',
    text: 'Read the shape before the words. Think of nested lunchboxes. A class is a named container for program code. Ours is named WelcomeStc, and everything the program does lives between its outermost braces. A method is a named, executable member of a class — Java-speak for what other languages call a function. Ours is named main, and its braces hold the actual work. A statement is a single instruction, closed by a semicolon. Ours hands one string literal — the banner text between the double quotes — to the print channel of the console. Now count the braces with me. Two open, on lines 1 and 2. Two close, on lines 4 and 5. The innermost pair closes first, the way a trek log folds shut in reverse order. That is the entire anatomy: shell, door, work.',
  },
  {
    kind: 'para',
    text: 'Why the shell at all? Java has one founding rule: everything lives inside a class. No code stands outside one — not even the first line ever executed. The rule looks like ceremony around a one-line program, and around one line it mostly is — a big bow on a tiny gift. But it is also the container discipline that keeps a system of many files organised. And here it costs three words: public class WelcomeStc. The name is ours, chosen freely from names that begin with a letter. The convention this book follows capitalises class names — WelcomeStc, String, System — exactly as they appear in the program. Careful now: case is not decoration in Java. welcomestc, WelcomeStc and WELCOMESTC are three different names, and the compiler treats them so.',
  },
  {
    kind: 'para',
    text: 'Notice what the program does not contain, because the absences are lesson 1.2’s bets made visible. There is no header to include and no preprocessor to satisfy. The compile begins at the file itself — exactly as the no-headers bet promised. There is no memory to bookkeep. The banner needs no object, so no allocation is made and none needs freeing — the garbage-collector bet, standing by idle. There is not even a format string to assemble. The statement hands one whole string to the print channel. The bets were priced as a two-column ledger in the last lesson. Here the prices are paid — as silence.',
  },
  {
    kind: 'para',
    text: 'The single statement deserves one close reading. System.out.println prints its argument and then terminates the line. The ln at the end of the name is the newline. Because of it, the banner occupies exactly one line of output: 40 characters, then the cursor drops to the next line. Now read the name piece by piece. System names the standard system class. out names its standard output channel. println is the operation on that channel. The chain reads inside-out: "call println on out, which is a member of System". The banner census follows immediately: 1 statement, 1 line of output, 40 characters. Those characters are worth counting once by hand — an exercise below asks for exactly that walk. The string is the club’s identity in miniature: five members, three trails, one line.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The club program census',
    text: 'One class (WelcomeStc), one method (main), one statement (the println call), one output line of 40 characters — the smallest honest Java program, as pinned. In five-year-old words: the tiniest real Java program is a box, a door, and one job inside — nothing else. Java demands the class shell. The launcher demands a findable main. And the banner demands the single statement. Every larger program in this book grows outward from this shell, never past it: the shell remains, and the contents multiply.',
  },
  {
    kind: 'table',
    caption: 'The census of the first program',
    head: ['Piece', 'Count', 'What it is'],
    rows: [
      ['Class', '1', 'WelcomeStc — the shell that holds all the code'],
      ['Method', '1', 'main — the door the launcher knocks on'],
      ['Statement', '1', 'the println call — prints the banner'],
      ['Output line', '1', 'the banner, terminated by the newline'],
      ['Banner characters', '40', 'Sahyadri Trek Club - 5 members, 3 trails'],
    ],
  },
  {
    kind: 'para',
    text: 'Calling the program honest is a claim about receipts, so let us be precise about what will be witnessed. The two commands of the next section will produce a **class file** — the .class artifact the compiler writes — whose first four bytes are the magic number 0xCAFEBABE. That is the fingerprint of the JVM’s class-file format, laid down in the virtual machine specification. Think of it as a secret badge that says "a JVM built me". And that file will carry no machine code at all, only bytecode, because the compiler promises bytecode and nothing more. When the launcher runs, the virtual machine will supply its five pinned runtime services — class loading with verification, garbage collection, just-in-time compilation, thread scheduling, and security — before the single statement ever executes. The scheduling and memory theory behind those services belongs to the Operating Systems course. We cross-reference it here and never duplicate it. This book owns the language and its toolchain.',
  },
  {
    kind: 'heading',
    text: 'The main Signature, Word by Word',
  },
  {
    kind: 'para',
    text: 'The second line of the program is the most questioned, most memorised and most misread line in beginner Java: public static void main(String[] args). Its proper name is the **main signature** — the method’s full calling clause. It is time to stop treating it as a magic spell. Every one of its five words is a contract clause between your class and the launcher. And each clause has a price — something it buys the program, and something it says about how Java programs start. Figure 1 lays the five clauses side by side, and the paragraphs below price each one in turn. Read them as a stack of answers to the launcher’s five questions: who may call, on what may they call, what comes back, by what name, and carrying what.',
  },
  {
    kind: 'para',
    text: 'public is an **access modifier** — a word that decides who may come in. Its price buys reach: the JVM calls main from outside the class. Picture it. The launcher is not a member of your class and never will be. It is an outside caller — the tool that spins up one virtual machine instance on your behalf. And an outside caller can only invoke a method that opens the door to outsiders. Try the wrong door and see. Declare main private and the class still compiles. But the launch dies at the doorstep, refused at the call. The language specification requires the main method of an application to be public, and modern launchers enforce the requirement. Access modifiers get their full census in a later chapter. Today the clause is priced simply: public is the door left open for the machine.',
  },
  {
    kind: 'para',
    text: 'static buys the launcher a starting point without construction. What does that mean? A static member belongs to the class itself, not to any one object built from it. So the class can be loaded and the method called with no object in existence. That is exactly the order in which a Java program starts. The launcher loads the class WelcomeStc, finds main, and calls it. No object of WelcomeStc is ever made. None is needed. Now take the word away. The JVM would face a chicken-and-egg problem. Calling main would require an object. Building an object would require running code. Running code would require calling main. Round and round — no way in. The full story of static membership waits for the chapter on classes. Today its price is simple: it is the clause the launcher needs.',
  },
  {
    kind: 'para',
    text: 'void is the returns-nothing clause: main hands no value back to the JVM. Think of a doorway. You walk through it, and it does not hand you a gift. The launcher does not collect an answer from your program — main is a doorway, not a question. When the last statement of main ends, the virtual machine winds down its services — the five pinned in lesson 1.1 — and the process exits normally. What if the method promised a value here? It would create an obligation with no collector. The launcher has no use for a returned banner, since the banner has already been printed by the statement. So the clause is priced as honesty about the conversation: nothing is owed on the way out.',
  },
  {
    kind: 'para',
    text: 'main is the agreed name — lowercase, and case sensitive. The launcher looks for exactly this name in the class you hand it. Main, MAIN and mainTrail are all different names, and a search for main will not find them. Why an agreed name at all? It is how a program gets a front door without a map. The launcher does not read your file to guess where to begin. It loads the class and knocks at main. One subtlety: the name is not a keyword of the language. It is a convention enforced by the launcher. That is why a misspelled main compiles without complaint and fails only at launch, with the machine reporting a class it cannot start.',
  },
  {
    kind: 'para',
    text: 'String[] args is the command line’s reach. An **array** is a numbered row of values — picture a row of numbered pegs, each holding one thing. Here it is a row of strings, and the launcher fills it with the words typed after the class name. Try it. Launch with java WelcomeStc kalsubai and the program sees args[0] holding the string "kalsubai" and args.length holding 1. The banner program ignores its args today — none of the three lines of code reads them. But the reach is pinned now, because it is the club’s first channel of input: chapter 2 will use it the first time the banner is asked to answer back. And the square brackets? They mark args as an array of String, not a single String. Arrays get their full treatment in chapter 2.',
  },
  {
    kind: 'figure',
    caption: 'The main signature cut open: five words, five prices — public opens the door to the outside caller; static needs no object first; void returns nothing to the JVM; main is the agreed name the launcher looks for; String[] args carries the command line.',
    svg: jav13SignatureSvg(),
  },
  {
    kind: 'table',
    caption: 'What the program sees on the command line',
    head: ['Launch command', 'args[0]', 'args[1]', 'args.length'],
    rows: [
      ['java WelcomeStc', '—', '—', '0'],
      ['java WelcomeStc kalsubai', '"kalsubai"', '—', '1'],
      ['java WelcomeStc kalsubai rajgad', '"kalsubai"', '"rajgad"', '2'],
    ],
  },
  {
    kind: 'para',
    text: 'One law remains before the program can compile, and beginners always meet it as a surprise. The public class WelcomeStc must live in a file named WelcomeStc.java, and the match must be exact — case included. The file name and the public class name are, in effect, one name written in two places. Now watch a small trap. Save the code into welcomestc.java. Have you just sloppily renamed the same file? No. On every mainstream operating system, file naming is case-sensitive. So welcomestc.java is a different file name. And a public class named WelcomeStc inside it refuses to compile — javac reads the file, meets the public class, and rejects the mismatch. The refusal happens before a single byte of bytecode is written. Nothing runs. Nothing is half-built.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The file-name law',
    text: 'The public class WelcomeStc lives in WelcomeStc.java — exact match, case included. welcomestc.java is a different file name on every mainstream operating system, and a public class WelcomeStc inside it refuses to compile. In five-year-old words: the name on the box and the name inside must match perfectly — big letters and small letters alike. Guard against silent editors too. A text editor that quietly appends its own extension to saved files has created a different file. Then the compile will not find what you believe you wrote. When javac claims it cannot find your file, check three things in order — the directory you are standing in, the spelling of the name, and the case of every letter.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'source file',
        def: 'the .java file you write with your own hands; a public class dictates the file’s exact name — WelcomeStc.java for WelcomeStc, case included',
      },
      {
        term: 'class',
        def: 'a named container for Java code — the program’s shell, like a school bag for the work. The first program has exactly one, WelcomeStc',
      },
      {
        term: 'method',
        def: 'a named, runnable member of a class — Java-speak for a function; the launcher requires one named main',
      },
      {
        term: 'statement',
        def: 'a single instruction, closed by a semicolon; the banner program contains exactly one',
      },
      {
        term: 'signature',
        def: 'a method’s full calling clause — the modifiers, the return clause, the name and the parameters; public static void main(String[] args) is the main signature',
      },
      {
        term: 'launcher',
        def: 'the java tool — the doorman: spins one JVM instance, loads the named class, and calls its main method',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The program is written, named and dissected — but the screen is still dark. Between the saved file and the glowing banner stand two commands and a bench of six tools. That walk is the next section. Coming up: the two-command walk that turns WelcomeStc.java into a running banner. The single-file shortcut that Java 11 approved. The **REPL** (a question-and-answer tool you will meet properly below), which skips the class shell entirely. And the honest diagnostics walk for the day something breaks. Something always breaks — which is precisely why the breakage gets its own section here, with the banner program as the patient.',
  },
]

// ---------------------------------------------------------------------------
// seat 13 part part-jav13-b.ts
// ---------------------------------------------------------------------------

export function jav13ToolchainSvg(): string {
  const tools: { name: string; job: string[]; walk: boolean }[] = [
    { name: 'javac', job: ['the COMPILER — source to bytecode:', 'WelcomeStc.java to WelcomeStc.class'], walk: true },
    { name: 'java', job: ['the LAUNCHER — spins one JVM instance,', 'loads the main class, calls main'], walk: true },
    { name: 'javadoc', job: ['the doc generator — turns source', 'comments into HTML reference pages'], walk: false },
    { name: 'jar', job: ['the packager — bundles class files', 'into one .jar archive'], walk: false },
    { name: 'jshell', job: ['the REPL (Java 9+) — no class shell:', '2 + 2 evaluates to 4'], walk: false },
    { name: 'jdb', job: ['the debugger — breakpoints and', 'step-by-step inspection'], walk: false },
  ]
  let cards = ''
  tools.forEach((t, i) => {
    const cx = 20 + (i % 3) * 300
    const cy = 48 + Math.floor(i / 3) * 132
    cards += `<rect x="${cx}" y="${cy}" width="280" height="116" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`
    cards += `<rect x="${cx + 14}" y="${cy + 14}" width="100" height="28" rx="6" fill="#334155"/>`
    cards += `<text x="${cx + 64}" y="${cy + 33}" text-anchor="middle" font-size="14" font-weight="600" fill="#ffffff">${t.name}</text>`
    let jy = cy + 68
    for (const j of t.job) {
      cards += `<text x="${cx + 14}" y="${jy}" font-size="12" fill="#1e293b">${j}</text>`
      jy += 17
    }
    if (t.walk) {
      cards += `<rect x="${cx + 176}" y="${cy + 16}" width="92" height="24" rx="12" fill="#d97706"/>`
      cards += `<text x="${cx + 222}" y="${cy + 32}" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">on the walk</text>`
    }
  })
  const box = (x: number, w: number, label: string, stroke: string) =>
    `<rect x="${x}" y="322" width="${w}" height="38" rx="6" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.5"/>` +
    `<text x="${x + w / 2}" y="345" text-anchor="middle" font-size="12" fill="#1e293b">${label}</text>`
  const arrow = (x1: number, x2: number) => {
    const mid = (x1 + x2) / 2
    return (
      `<line x1="${x1}" y1="341" x2="${x2 - 8}" y2="341" stroke="#334155" stroke-width="1.5"/>` +
      `<polygon points="${x2 - 8},337 ${x2},341 ${x2 - 8},345" fill="#334155"/>` +
      `<text x="${mid}" y="376" text-anchor="middle" font-size="12" font-weight="600" fill="#64748b">${x1 === 210 ? 'javac' : 'java'}</text>`
    )
  }
  return (
    `<svg viewBox="0 0 920 394" role="img" aria-label="The toolchain bench: six tool cards — javac, java, javadoc, jar, jshell, jdb — with the two walk tools badged, and the two-command walk drawn beneath">` +
    `<g font-family="ui-sans-serif, system-ui, sans-serif">` +
    `<text x="460" y="28" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">The toolchain bench — six tools, two on today’s walk</text>` +
    cards +
    `<text x="460" y="316" text-anchor="middle" font-size="12" fill="#64748b">The two-command walk — javac first, java second</text>` +
    box(30, 180, 'WelcomeStc.java', '#2563eb') +
    arrow(210, 280) +
    box(280, 190, 'WelcomeStc.class', '#7c3aed') +
    arrow(470, 540) +
    box(540, 350, 'Sahyadri Trek Club - 5 members, 3 trails', '#059669') +
    `</g></svg>`
  )
}

export const blocks13b: Block[] = [
  {
    kind: 'heading',
    text: 'The Two-Command Walk and the Toolchain Bench',
  },
  {
    kind: 'para',
    text: 'The walk from **source file** (the .java file you write) to banner is two commands long, and both were pinned in lesson 1.1: javac WelcomeStc.java, then java WelcomeStc. Nothing else is required. And nothing in this lesson complicates that spine. Every convenience added later — the single-file launch, the REPL, the debugger — is a detour around one of the two commands. Never a replacement for the platform they serve. The first command turns source into bytecode. The second turns bytecode into a running banner. Between them stands a file on disk. That file is the whole platform idea in one artifact: compiled once, runnable anywhere the JVM lives — like one packed lunch, made once, eaten on any hilltop.',
  },
  {
    kind: 'para',
    text: 'What javac does — and does not do — is the contract of lesson 1.1 made real. The compiler reads WelcomeStc.java. It checks every line against the language rules. Then it writes WelcomeStc.class into the same directory: one source in, one class file out. The class file is bytecode, and its first four bytes are the magic number 0xCAFEBABE — the fingerprint of the class-file format that the virtual machine specification lays down. That is how a JVM recognises its own food at a glance. And what is not inside the class file? Machine code. Not one instruction of any processor lives in it. Translation into a machine’s own language is the just-in-time compiler’s job at run time, tier by tier — interpreter first, then C1, then C2. Hot methods get promoted as they earn it. Note the silence too. javac that succeeds prints nothing at all, because in the compiler’s world no news is the only good news.',
  },
  {
    kind: 'para',
    text: 'What java does is spin the machine. The launcher creates one JVM instance. It loads the class you name — WelcomeStc, the class name alone, with no file extension. Then it calls its main. Before the first instruction of your code runs, the verifier checks the bytecode it was handed — exactly as the contract promises. The compiler promises only bytecode. The JVM promises to run any valid class file. And validity is checked, not assumed. Then the single statement walks the operand stack exactly as lesson 1.1’s bytecode census recorded it: getstatic to reach the output channel, ldc to load the banner constant, invokevirtual to call println. A stack machine, not a register machine, doing the club’s printing. When main ends, the JVM winds down, and the process exits with the banner behind it.',
  },
  {
    kind: 'table',
    caption: 'The two-command walk, artifact by artifact',
    head: ['Command', 'Consumes', 'Produces', 'Where the artifact lands'],
    rows: [
      ['javac WelcomeStc.java', 'the source file', 'WelcomeStc.class — bytecode, no machine code', 'in the same directory, beside the source'],
      ['java WelcomeStc', 'the class file, found on the classpath', 'one JVM instance; the banner — 40 characters, 1 line', 'on the screen; both files remain on disk'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the walk as a census of artifacts, because that is how the platform stays honest: 1 source file, 1 class file, 1 line of output. And mind this: the class file is not a copy of the source with the extension changed. It is a different substance altogether. Bytecode, addressed to a stack machine. Small enough to travel. Neutral enough to run on any machine with a JVM. That neutrality was lesson 1.1’s write-once-run-anywhere witness, and the machines are worth naming again. The same WelcomeStc.class, compiled once, runs on Linux x64, on Windows x64 and on Linux ARM — three machines, three runs, one identical 40-character banner. So the walk you are about to take is the same walk taken on every club member’s machine, whatever silicon stands underneath.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Run the banner’s two-command walk and read every artifact',
    steps: [
      'Take a terminal in the directory that holds WelcomeStc.java. List what is there before anything runs: exactly one file, the source — the census starts at 1 source and 0 class files.',
      'Now, run the first command: javac WelcomeStc.java. The compiler reads, checks and writes. On success it prints nothing, so an empty screen is the confirmation.',
      'So, list the directory again: a second file has appeared — WelcomeStc.class, the compiled bytecode. The census reads 1 source, 1 class file.',
      'Check the new artifact before trusting it. Its first four bytes are the magic number 0xCAFEBABE, the class-file fingerprint. And it contains no machine code — only bytecode that the JVM will translate at run time.',
      'Now, run the second command: java WelcomeStc — the class name alone, no extension. The launcher spins one JVM instance, loads and verifies the class, and calls main.',
      'Hence the screen receives the banner — Sahyadri Trek Club - 5 members, 3 trails, 40 characters on exactly 1 line. The process exits, and the directory ends at its final census: 1 source, 1 class file, 1 output line.',
    ],
    answer: 'The walk ends at the pinned census: 1 source file, 1 class file, 1 line of output.',
  },
  {
    kind: 'para',
    text: 'The illustration deserves one more reading — this time backwards. Where did the banner come from? It existed first as 40 characters inside double quotes. The compile froze it into a constant inside the class file. The launch thawed it onto a screen. Now notice what never happened. Nothing in the walk edited the banner. Nothing translated the banner’s meaning. Nothing asked the screen what kind of screen it was. The JVM handled the machine. The class file carried the program. The source held the intent. That division — intent in source, program in bytecode, machine behind the JVM — is the platform chapter compressed into a single receipt. Every later chapter of this book builds on it without changing it.',
  },
  {
    kind: 'figure',
    caption: 'The toolchain bench: six workstations — javac the compiler, java the launcher, javadoc the doc generator, jar the packager, jshell the REPL and jdb the debugger. The two tools on today’s walk wear amber badges, and the walk itself is drawn beneath: source, class file, banner.',
    svg: jav13ToolchainSvg(),
  },
  {
    kind: 'para',
    text: 'Six tools share the bench. Why so few? Because the platform’s contract is small: a compiler that promises bytecode, a machine that promises to run any valid class file — and everything else is convenience. This whole bench is the **toolchain** — the tool set that serves your Java from writing to running. The census, pinned: javac, java, javadoc, jar, jshell and jdb. Two of the six are on today’s walk, badged in the figure. The other four wait at the bench for the chapters that need them. Meeting all six now, even one line each, means no later tool arrives as a stranger. And the badges are worth a second look: the pair you already own is exactly the pair the platform was built around.',
  },
  {
    kind: 'para',
    text: 'javadoc is the documentation generator. It reads specially formed comments out of your source and compiles them into HTML reference pages — documentation that is itself compiled. That is why the standard library’s pages all look alike. The club will meet it the first time a program grows past one file and needs its contract written down. jar is the packager. It bundles class files into a single archive — the .jar file — so that a many-class program can travel as one artifact instead of a flock of files. One big duffel bag instead of many small ones. Packaging answers a later chapter’s need. But the name explains a lot of what you will see in the wild: most Java software ships as a jar.',
  },
  {
    kind: 'para',
    text: 'jdb is the debugger. It runs a program under supervision. It pauses at breakpoints you set. It steps statement by statement. And it shows the values living in variables while the machine holds still. Debugging is its own skill, taught where the programs get long enough to deserve it. jshell is the read-evaluate-print loop — the REPL — added in Java 9. It is the bench’s only tool that refuses the class shell outright. You type an expression. jshell evaluates it. It prints the result. And it loops for more. No class, no main, no semicolons demanded. It earns a section of its own below, because it is the right tool for questions too small for a program.',
  },
  {
    kind: 'para',
    text: 'One term from the walk table needs its definition pinned before the next section prices its failure: the **classpath**. The classpath is the list of places the JVM searches for classes — like the list of huts a guide checks when looking for a lost trekker. Today it is simply the current directory. That is why java WelcomeStc works in the directory that holds WelcomeStc.class. The launcher reads the name WelcomeStc, walks the classpath, and expects to find a class of exactly that name waiting there. Keep the definition in view. When a launch fails with a missing class, the first question is always what the classpath is. The second is whether the name sought matches the name on disk. Both questions matter in the breakage section, where one wrong letter costs a launch.',
  },
  {
    kind: 'para',
    text: 'Why must the compiler and the launcher be two separate programs at all? Because the contract has two sides, and each side owns its own tool. javac promises only bytecode, and its loyalty is to the language rules — it refuses anything the rules refuse. java promises to run any valid class file, and its loyalty is to the machine — it starts, verifies, schedules and exits. Keeping the two apart keeps the promise clean. It also makes the write-once bet literal. The machine that runs the class file never needs to see the source. The machine that checks the source never needs to know who will run the result. One more separation hides inside that one: the JVM instance is per-run. Every launch of the banner spins up exactly one JVM, which lives exactly as long as main does — a guide hired for one trek only.',
  },
  {
    kind: 'algorithm',
    title: 'The single-file launch (Java 11+)',
    lines: [
      {
        code: 'java WelcomeStc.java',
        note: 'the source file — not the class name — handed straight to the launcher',
      },
    ],
    note: 'One command instead of two: the launcher compiles the source in memory and runs it at once, and no .class file is left in the directory. Intended for single-file programs — quick runs, small experiments, student programs; when a program grows to many files, the two-command walk returns.',
  },
  {
    kind: 'para',
    text: 'Java 11 approved a shortcut for exactly this program’s shape: a single source file. Type java WelcomeStc.java — the source file, complete with its extension — and the launcher compiles it in memory and runs it at once. The directory afterwards still holds only the source, because the compile never touched the disk. Where does the shortcut sit? On the long-term-support line this book runs along. The cadence: releases every six months since 2018, every third one designated long-term support — 8, 11, 17, 21, 25. Java 25, released in September 2025, is the LTS of the club year 2026. The version numbers in this lesson all live on that line. The REPL arrived with Java 9. The single-file launch with Java 11. And the bench you use in 2026 most likely answers to Java 25.',
  },
  {
    kind: 'table',
    caption: 'Two launch paths, one artifact of difference',
    head: ['Path', 'Commands', 'Prints the banner?', 'Directory afterwards'],
    rows: [
      ['The two-command walk', 'javac WelcomeStc.java, then java WelcomeStc', 'yes — 1 line, 40 characters', 'WelcomeStc.java and WelcomeStc.class'],
      ['The single-file launch (Java 11+)', 'java WelcomeStc.java', 'yes — 1 line, 40 characters', 'WelcomeStc.java only; the compile stayed in memory'],
    ],
  },
  {
    kind: 'para',
    text: 'Now the bench’s maverick, properly. jshell is the read-evaluate-print loop. Read an expression. Evaluate it. Print the result. Loop for another. Java 9 added it, and its point is scale — it serves questions too small to be programs. The pinned witness is minimal on purpose. Type 2 + 2 at the prompt and jshell answers 4, naming the result with a numbered variable you can reuse. No class shell, no main and no semicolon stood between the question and the machine’s answer. Close the session with /exit. Two habits turn it into a laboratory rather than a toy. The up-arrow key recalls earlier lines for editing. And tab completion finishes names — the way the club finishes one another’s sentences about trails.',
  },
  {
    kind: 'algorithm',
    title: 'A jshell session (Java 9+)',
    lines: [
      { code: 'jshell', note: 'start the REPL from the terminal' },
      { code: '|  Welcome to JShell', note: 'the greeting; the prompt then waits for an expression' },
      { code: 'jshell> 2 + 2', note: 'an expression — no class, no main, no semicolon needed' },
      { code: 'jshell>   ==> 4', note: 'evaluated and printed: 4 — jshell names the result in a numbered scratch variable you can reuse in later lines' },
      { code: 'jshell> /exit', note: 'the session closes' },
    ],
    note: 'The pinned REPL witness: 2 + 2 evaluates to 4, /exit closes the session, and no class shell was ever needed.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Why version numbers keep appearing',
    text: 'The cadence is pinned: since 2018, a release every six months, in March and September. Every third release is designated long-term support — the line runs 8, 11, 17, 21, 25. Java 25, released in September 2025, is the current LTS as this book’s club year 2026 runs. The lesson’s tool facts ride that line. jshell arrived with Java 9 — the 2017 release that carried the module-system break. The single-file launch came with Java 11, the LTS that made the shortcut official. So the toolchain is younger than the language. Oak began in 1991. It was renamed and launched as Java in 1995. But the six-tool bench is stable enough to learn once and keep.',
  },
  {
    kind: 'para',
    text: 'Every command so far has succeeded. That is a dangerous way to end a toolchain lesson. The honest part of the skill is the failure walk. What does the machine say when the letter case is wrong? When a semicolon is missing? When a brace never closes? When the file name and the class name disagree? The next section breaks this exact program on purpose — twice, in a worked illustration. Then it reads each diagnostic the way this section read each artifact: as a sentence with a subject, a complaint and a pointer. The walk you own is the map. The breakage is the terrain.',
  },
]

// ---------------------------------------------------------------------------
// seat 13 part part-jav13-c.ts
// ---------------------------------------------------------------------------

export function jav13FailureSvg(): string {
  let svg =
    `<svg viewBox="0 0 960 380" role="img" aria-label="Two failure panels side by side: the case miss refused with NoClassDefFoundError, and the missing semicolon reporting exactly one error with its caret on the next line">` +
    `<g font-family="ui-sans-serif, system-ui, sans-serif">` +
    `<text x="480" y="28" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">The two classic breaks — read each diagnostic as a sentence</text>`
  svg += `<rect x="20" y="48" width="450" height="310" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`
  svg += `<text x="40" y="76" font-size="14" font-weight="600" fill="#dc2626">Break 1 — the case miss</text>`
  svg += `<rect x="34" y="92" width="422" height="140" rx="6" fill="#1e293b"/>`
  svg += `<text x="50" y="118" font-size="12" fill="#94a3b8">> java welcomestc</text>`
  svg += `<text x="50" y="140" font-size="12" fill="#e2e8f0">Error: Could not find or load main class welcomestc</text>`
  svg += `<text x="50" y="162" font-size="12" fill="#94a3b8">> java WelcomeStc</text>`
  svg += `<text x="50" y="184" font-size="12" fill="#e2e8f0">Sahyadri Trek Club - 5 members, 3 trails</text>`
  svg += `<text x="40" y="254" font-size="12" fill="#1e293b">Read it as a sentence: the launcher searched the classpath</text>`
  svg += `<text x="40" y="272" font-size="12" fill="#1e293b">for a class named welcomestc, case included, and found none —</text>`
  svg += `<text x="40" y="290" font-size="12" fill="#1e293b">case is part of a class’s name. Family: NoClassDefFoundError.</text>`
  svg += `<rect x="490" y="48" width="450" height="310" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`
  svg += `<text x="510" y="76" font-size="14" font-weight="600" fill="#dc2626">Break 2 — the missing semicolon</text>`
  svg += `<rect x="504" y="92" width="422" height="140" rx="6" fill="#1e293b"/>`
  svg += `<text x="520" y="118" font-size="12" fill="#94a3b8">> javac WelcomeStc.java</text>`
  svg += `<text x="520" y="140" font-size="12" fill="#e2e8f0">WelcomeStc.java:4: error: ';' expected</text>`
  svg += `<text x="520" y="162" font-size="12" fill="#e2e8f0">  }</text>`
  svg += `<text x="520" y="184" font-size="12" fill="#e2e8f0">  ^</text>`
  svg += `<text x="520" y="206" font-size="12" fill="#e2e8f0">1 error</text>`
  svg += `<text x="510" y="254" font-size="12" fill="#1e293b">Read it as a sentence: exactly 1 error for exactly 1 deletion;</text>`
  svg += `<text x="510" y="272" font-size="12" fill="#1e293b">the caret sits on line 4, the NEXT line, because the parser</text>`
  svg += `<text x="510" y="290" font-size="12" fill="#1e293b">crosses the end of line 3 as whitespace and only misses the</text>`
  svg += `<text x="510" y="308" font-size="12" fill="#1e293b">semicolon when line 4’s closing brace arrives.</text>`
  svg += `</g></svg>`
  return svg
}

export function jav13LaunchCompareSvg(): string {
  const box = (x: number, y: number, w: number, label: string, stroke: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="36" rx="6" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.5"/>` +
    `<text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-size="12" fill="#1e293b">${label}</text>`
  const arrow = (x1: number, x2: number, y: number, label: string) =>
    `<line x1="${x1}" y1="${y}" x2="${x2 - 8}" y2="${y}" stroke="#334155" stroke-width="1.5"/>` +
    `<polygon points="${x2 - 8},${y - 4} ${x2},${y} ${x2 - 8},${y + 4}" fill="#334155"/>` +
    `<text x="${(x1 + x2) / 2}" y="${y - 6}" text-anchor="middle" font-size="12" font-weight="600" fill="#64748b">${label}</text>`
  return (
    `<svg viewBox="0 0 780 240" role="img" aria-label="Two pipelines compared: the two-command walk leaves a class file on disk; the single-file launch compiles in memory and leaves only the source">` +
    `<g font-family="ui-sans-serif, system-ui, sans-serif">` +
    `<text x="390" y="24" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">Two pipelines — where the .class plate lands</text>` +
    `<text x="30" y="52" font-size="12" font-weight="600" fill="#64748b">The two-command walk</text>` +
    box(30, 62, 170, 'WelcomeStc.java', '#2563eb') +
    arrow(200, 262, 80, 'javac') +
    box(262, 62, 180, 'WelcomeStc.class', '#7c3aed') +
    arrow(442, 504, 80, 'java') +
    box(504, 62, 246, 'the banner — 40 characters', '#059669') +
    `<text x="30" y="120" font-size="12" fill="#64748b">after javac, the .class plate sits on disk — and stays after the run</text>` +
    `<text x="30" y="152" font-size="12" font-weight="600" fill="#64748b">The single-file launch (Java 11+)</text>` +
    box(30, 162, 170, 'WelcomeStc.java', '#2563eb') +
    arrow(200, 262, 180, 'java') +
    `<rect x="302" y="162" width="180" height="36" rx="6" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    `<text x="392" y="178" text-anchor="middle" font-size="12" fill="#94a3b8">compiled in memory —</text>` +
    `<text x="392" y="194" text-anchor="middle" font-size="12" fill="#94a3b8">no .class file left</text>` +
    arrow(482, 544, 180, 'runs') +
    box(544, 162, 206, 'the banner — 40 characters', '#059669') +
    `<text x="30" y="222" font-size="12" fill="#64748b">the launcher compiles in memory — the directory keeps exactly one file</text>` +
    `</g></svg>`
  )
}

export function jav13JshellSvg(): string {
  return (
    `<svg viewBox="0 0 760 240" role="img" aria-label="A jshell session: start the REPL, evaluate 2 + 2 to the result 4, and close with /exit, with reading notes on the right">` +
    `<g font-family="ui-sans-serif, system-ui, sans-serif">` +
    `<text x="380" y="24" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">A jshell session — no class shell needed</text>` +
    `<rect x="24" y="44" width="430" height="180" rx="6" fill="#1e293b"/>` +
    `<text x="40" y="70" font-size="12" fill="#94a3b8">> jshell</text>` +
    `<text x="40" y="92" font-size="12" fill="#e2e8f0">|  Welcome to JShell</text>` +
    `<text x="40" y="114" font-size="12" fill="#e2e8f0">jshell&gt; 2 + 2</text>` +
    `<text x="40" y="136" font-size="12" fill="#e2e8f0">==&gt; 4</text>` +
    `<text x="40" y="158" font-size="12" fill="#e2e8f0">jshell&gt; /exit</text>` +
    `<text x="478" y="70" font-size="12" fill="#1e293b">· the prompt waits for an</text>` +
    `<text x="478" y="88" font-size="12" fill="#1e293b">  expression — no class, no</text>` +
    `<text x="478" y="106" font-size="12" fill="#1e293b">  main, no semicolons</text>` +
    `<text x="478" y="124" font-size="12" fill="#1e293b">· 2 + 2 evaluates to 4,</text>` +
    `<text x="478" y="142" font-size="12" fill="#1e293b">  printed for you</text>` +
    `<text x="478" y="160" font-size="12" fill="#1e293b">· /exit closes the session</text>` +
    `</g></svg>`
  )
}

export const blocks13c: Block[] = [
  {
    kind: 'heading',
    text: 'When It Breaks — Reading Diagnostics Like Sentences',
  },
  {
    kind: 'para',
    text: 'Success teaches nothing about the machine. Failure teaches everything. The toolchain’s **diagnostics** — the failure messages tools print — are really sentences. Each has a subject (which tool spoke), a complaint (what was wrong) and a pointer (where to look). And reading them as sentences is the difference between a beginner who deletes the program and a programmer who fixes it. This section breaks the banner program deliberately, in the classic ways beginners break it by accident, and reads each sentence slowly. The breaks are pinned, priced and famous: a wrong letter at launch, a deleted semicolon at compile, an unbalanced brace, a mismatched file name. Every one of them will happen to you. The goal is that none of them surprises you.',
  },
  {
    kind: 'para',
    text: 'The first break is one letter. Picture Chetan typing quickly. He launches with java welcomestc — all lowercase — in a directory that holds a perfectly healthy WelcomeStc.class. The launch fails. The JVM cannot find the class, and the diagnostic family is NoClassDefFoundError — could not find or load main class welcomestc. Now read the sentence. The subject is the launcher. The complaint is a class it cannot find. The pointer is the name welcomestc, printed in the diagnostic exactly as typed. Case is part of a class’s name — welcomestc and WelcomeStc are as different as two trail names. So the JVM searched the classpath, found the directory holding a class named WelcomeStc, and correctly reported that no class named welcomestc lives there. The fix is not a reinstall. It is not a settings change. It is typing the name in its exact case.',
  },
  {
    kind: 'para',
    text: 'The second break is one character, deleted. Remove the semicolon from the end of line 3 — the single statement’s only terminator — and recompile. Here is the pinned law: exactly 1 compile-time error, and the error text names the token the parser was owed: a semicolon. And here is the surprise that every beginner meets once — the pointer. The diagnostic names line 4, the NEXT line, and its caret sits under line 4’s closing brace. Why there? Blame the parser’s honesty about what it knew and when. A line break is only whitespace. So after reading the println call, the parser sails on past the end of line 3, still expecting the semicolon. Only when the next token — the closing brace of line 4 — arrives does it discover that no terminator ever came. One deletion, one error, one honest pointer at the moment of discovery.',
  },
  {
    kind: 'algorithm',
    title: 'The semicolon deletion, walked honestly',
    lines: [
      {
        code: '    System.out.println("Sahyadri Trek Club - 5 members, 3 trails")',
        note: 'line 3 with the semicolon deleted — the statement no longer terminates where it should',
      },
      {
        code: '  }',
        note: 'line 4 — the closing brace of main, the token that reveals the loss',
      },
      {
        code: 'javac WelcomeStc.java',
        note: 'the compile of the damaged source',
      },
      {
        code: "WelcomeStc.java:4: error: ';' expected",
        note: 'exactly 1 error, and the line named is 4 — the NEXT line after the damage',
      },
      {
        code: '1 error',
        note: 'the count is honest: one deletion, one error',
      },
    ],
    note: 'The parser crosses the end of line 3 as mere whitespace and demands the semicolon only when line 4’s brace arrives — so the caret points at the next line, not at the crime scene.',
  },
  {
    kind: 'para',
    text: 'The third break is a deleted brace, and its discipline is counting. The five-line program opens two braces, on lines 1 and 2, and closes two, on lines 4 and 5. The pairs nest, and the innermost closes first — like nested dabbas: the smallest box shuts before the biggest. Delete one closing brace and the parser reaches the end of the file still inside an unclosed block. The compile fails, and the complaint arrives at the file’s end, not at the brace you deleted. The discipline is not to memorise a message. It is to keep the count: read the shell with one eye on pairs, the way the club reads a route card with one eye on the map. Nothing about brace balance needs the compiler’s permission to check — two open, two close, innermost first. That law is small enough to verify by eye at this program’s size, and by habit at any size.',
  },
  {
    kind: 'para',
    text: 'The fourth classic refusal was met a section ago, and it earns one honest recital here, because breakage sections are where recitals pay. A public class WelcomeStc saved inside welcomestc.java refuses to compile, because the public class name and the file name are one name in two places. Now notice what unites all four breaks. None of them is a crash of a running program. Three are the compiler refusing to build. One is the launcher refusing to start. And each refusal names its price in the diagnostic itself. That is why the reading habit, not the fix list, is the transferable skill.',
  },
  {
    kind: 'list',
    items: [
      'Read the subject first — which tool spoke? javac speaks at compile time, the launcher at start-up. The speaker names the stage the failure lives on.',
      'Read the complaint literally — the machine does not hint; it names a class it cannot find or a token it expected.',
      'Read the pointer with suspicion — the pointer marks where the machine noticed, which is sometimes the line after the crime.',
      'Fix the named thing, then reread from the top — one fix may reveal the next honest sentence.',
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Break the banner twice and read the diagnostics like sentences',
    steps: [
      'Take the healthy directory from Illustration 1 — WelcomeStc.java and WelcomeStc.class side by side. Run java WelcomeStc once, so the experiment starts from a known-good state: the banner prints, 40 characters, 1 line.',
      'Now, break one letter: launch with java welcomestc, all lowercase, leaving both files untouched.',
      'So, the launcher refuses — could not find or load main class welcomestc, the NoClassDefFoundError family. Case is part of a class name, and the classpath held no class named welcomestc, only WelcomeStc.',
      'Now, break one character instead: delete the semicolon from the end of line 3 of the source, and run javac WelcomeStc.java.',
      'So, javac reports exactly 1 compile-time error — error: \';\' expected — and the caret points at line 4, the NEXT line. The parser crossed the end of line 3 as whitespace and only missed the semicolon when line 4’s closing brace arrived.',
      'Hence the two sentences read: the first names a class the machine cannot find — fix the typing. The second names a token the parser expected earlier — restore the semicolon. Repair both and the banner returns unchanged: 1 statement, 40 characters, 1 line.',
    ],
    answer: 'One launch refusal (the NoClassDefFoundError case miss) and one compile refusal (exactly 1 error, the missing-semicolon diagnostic, caret on the next line) — both read as sentences and both repaired.',
  },
  {
    kind: 'figure',
    caption: 'The two classic breaks side by side. On the left, the case miss: java welcomestc is refused with the NoClassDefFoundError family, until the exact case returns the banner. On the right, the missing semicolon: exactly one error points its caret at the NEXT line, under the closing brace that revealed it.',
    svg: jav13FailureSvg(),
  },
  {
    kind: 'table',
    caption: 'The four classic breaks of the first program',
    head: ['Break', 'Where it bites', 'The diagnostic, read as a sentence', 'The one-line fix'],
    rows: [
      ['Case miss at launch', 'java welcomestc', 'NoClassDefFoundError — the JVM searched the classpath and cannot find the class', 'type the class name in its exact case'],
      ['Missing semicolon', 'line 3 of the source', 'error: \';\' expected — the caret on the NEXT line; exactly 1 error per deletion', 'restore the semicolon at the end of line 3'],
      ['Unbalanced braces', 'the class or method shell', 'the parser ends the file inside an unclosed block — the shell never closed', 'count braces in pairs; 2 open, 2 close here'],
      ['File-name mismatch', 'welcomestc.java holding public class WelcomeStc', 'the compile refuses the mismatched public class before writing bytecode', 'rename the file to WelcomeStc.java, case included'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The exam lens — first questions',
    text: 'This program and its failure modes are the first questions of every Java examination register. AP Computer Science A begins free-response work at exactly this shell — a class, a main, balanced braces. The OCA-style item banks open with predict-the-output items built on this very println, and find-the-bug items hidden in the signature and the file-name law. The pinned breaks are the examiners’ favourites for a reason: each costs one mark to ask, and one habit to answer. Predict-the-output properly begins in chapter 2, once the club has data to print. Find-the-bug already lives here, at the signature and the file name.',
  },
  {
    kind: 'heading',
    text: 'The Census and the Doorstep',
  },
  {
    kind: 'para',
    text: 'Look back at the whole receipt. The club’s first program is 1 class, 1 method, 1 statement, printing 40 characters on 1 line. And behind that spare frame stands everything lesson 1.1 promised. The compiler kept its promise: bytecode only, in a class file fingerprinted 0xCAFEBABE, with no machine code anywhere in it. The JVM kept its promise too. It ran the valid class file after the verifier checked it. And it brought its five services — class loading with verification, garbage collection, just-in-time compilation, thread scheduling, security — to a one-statement program that used almost none of them. That is what a platform is for: the small program pays nothing extra for the machinery standing behind it.',
  },
  {
    kind: 'para',
    text: 'Lesson 1.2’s bets are equally visible as absences. No headers were included. No memory was allocated or freed by hand. The banner’s string is one string, and the plus sign on strings — the one sanctioned overload — waits in the REPL until the club needs it. The chapter’s map, drawn in lesson 1.1 and now walked in this one, reads the same in both directions: source → bytecode → JVM → output. You have walked every edge of it yourself. javac to bytecode. The verifier and the class loader behind the launch. main and println at the far end. The unit review will ask you to draw that map from memory, and the walk you just took is why the drawing will be easy.',
  },
  {
    kind: 'para',
    text: 'The doorstep is chapter 2, and the club walks through it carrying data. Types arrive first — an int for an altitude like 1,646, a double for the fractions a water budget needs. Operators follow, and the spread becomes a one-line fact: 1,646 m at the top on Kalsubai, 1,318 m at the bottom on Rajgad, a spread of 328 m. Control flow plans the season — 12 trips over 3 trails, the honest even average of 4 per trail that lesson 1.1 pinned as a first mean. Strings and arrays complete the kit, and the String[] args channel finally gets used — the first time the banner answers back. That ground — types, operators, control flow, strings, arrays — is precisely the AP CS A foundation. That is why this chapter ended with a toolchain and the next begins with data.',
  },
  {
    kind: 'para',
    text: 'The bench is yours now. Two commands run the banner. Four more tools wait at the bench. The REPL answers small questions. And the failure sentences no longer read as insults, but as directions. The club’s banner — Sahyadri Trek Club - 5 members, 3 trails — is 40 characters of text. From here on, it is the smallest program in this book that every larger program contains: a class, a main, and the statement that did the work. Chapter 2 gives it data to say more.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'bytecode',
        def: 'the class file’s substance — instructions for the JVM’s stack machine, carried neutrally so any machine can run it after translation',
      },
      {
        term: 'class file',
        def: 'the .class artifact javac writes: fingerprinted 0xCAFEBABE in its first 4 bytes, and carrying no machine code',
      },
      {
        term: 'classpath',
        def: 'the list of places the JVM searches for classes; today, the current directory',
      },
      {
        term: 'REPL',
        def: 'read-evaluate-print loop — jshell, added in Java 9: type an expression, see its value, no class shell needed',
      },
      {
        term: 'diagnostic',
        def: 'a tool’s failure sentence — a subject (which tool spoke), a complaint, and a pointer; read literally, every time',
      },
      {
        term: 'toolchain',
        def: 'the six-tool bench: javac, java, javadoc, jar, jshell, jdb',
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Asha has Java 25 installed. In a directory holding only WelcomeStc.java, she runs java WelcomeStc.java. What is true afterwards?',
        options: [
          'The directory holds WelcomeStc.java and a fresh WelcomeStc.class — the launcher compiled to disk first.',
          'The directory holds two class files, one for the class and one for main.',
          'The directory is empty — the launcher consumed the source file to run it.',
          'The directory holds a WelcomeStc.jar archive built by the run.',
          'The directory holds WelcomeStc.java only — the compile happened in memory, and no .class file is left.',
        ],
        answer: 4,
        explain:
          'Right: the single-file launch, approved in Java 11, hands the source file itself to the launcher. The launcher compiles it in memory and runs it at once. No .class file is ever written, so the directory still holds only the source. Option 0 describes the two-command walk, where javac is a separate call that writes WelcomeStc.class to disk beside the source. Option 1 invents a second class file. But main is a method of the one class, not a class of its own, so nothing about this launch creates one. Option 2 imagines the launcher consuming the source — the launcher reads the file and leaves it exactly where it was. Option 3 drags in the jar tool, which runs only when you call it; no archive appears on its own.',
      },
      {
        q: 'Bala deletes the single semicolon from line 3 of WelcomeStc.java and runs javac WelcomeStc.java. What does javac report?',
        options: [
          'No error — the compiler inserts the missing semicolon automatically.',
          'Exactly two errors: one for the missing semicolon and one for the braces the deletion unbalanced.',
          'Exactly one compile-time error — the missing-semicolon diagnostic — and the caret points at line 4, the NEXT line.',
          'A runtime NoClassDefFoundError when the program tries to start.',
          'The compile succeeds, but the banner prints without its line break.',
        ],
        answer: 2,
        explain:
          'Right: the pinned semicolon law. Deleting one semicolon from the banner statement yields exactly one compile-time error, and the diagnostic points at the next line. Why? The parser treats the line break as ordinary whitespace, and only notices the missing terminator when the closing brace of line 4 arrives. Option 0 invents a compiler that heals code: terminators are never inserted for you. Option 1 overcounts — the braces are untouched and still balanced, two open and two close, so one deletion cannot produce two errors. Option 3 confuses compile time with run time: the program never starts, so a launch-time refusal such as NoClassDefFoundError cannot appear. Option 4 expects output from a program that never compiled: a failed compile produces no banner at all.',
      },
      {
        q: 'Why must main be declared static?',
        options: [
          'So the JVM can call main before any object of the class exists — the class loads, main runs, no object needed first.',
          'So that main becomes private to the class and hidden from outside callers.',
          'So that main is allowed to return an exit value to the JVM.',
          'So that the file name is forced to match the class name.',
          'So that main runs faster, static methods being precompiled by javac.',
        ],
        answer: 0,
        explain:
          'Right: static means the method belongs to the class itself rather than to any instance. So the launcher can load the class and call main without constructing an object first — no object exists, and none is needed. Option 1 reverses the neighbouring keyword: public, not private, is the clause that opens the door to the outside caller. Option 2 contradicts void — main hands nothing back to the JVM, and static has no say in return values. Option 3 confuses clauses with laws: the file-name law binds the public class name to the file name, and it is entirely independent of static. Option 4 invents a speed story — javac produces bytecode, never machine code, and speed comes from the just-in-time tiers inside the JVM at run time.',
      },
      {
        q: 'Divya launches with java WelcomeStc kalsubai. Inside main, what are args[0] and args.length?',
        options: [
          'args[0] is "WelcomeStc" and args.length is 2 — the class name is counted too.',
          'args[0] is "java" and args.length is 3 — every word of the command is counted.',
          'args[0] is "kalsubai" and args.length is 0 — the word is passed but not counted.',
          'args[0] is "kalsubai" and args.length is 1 — the trailing word, counted.',
          'args[0] is "Kalsubai" with a capital K and args.length is 1 — the trail name is capitalised.',
        ],
        answer: 3,
        explain:
          'Right: the pinned reach of the command line. The words typed after the class name arrive in main’s String array. So the single trailing word lands in args[0] as the exact string "kalsubai", and the count lands in args.length as 1. Option 0 overcounts by including the class name: WelcomeStc names the class to run, and it is never passed to the program. Option 1 overcounts worse: java, the launcher’s own name, is not part of the program’s view either. Option 2 contradicts the count: a word that arrives is counted, so one word means args.length is 1, not 0. Option 4 is the case trap: the argument is delivered exactly as typed, lowercase k included — nothing capitalises it on the way in.',
      },
      {
        q: 'Chetan types java welcomestc in a directory that holds a healthy WelcomeStc.class. What happens?',
        options: [
          'The banner prints — class names are case-insensitive at the launcher.',
          'javac runs first automatically, recompiles, and then the banner prints.',
          'The launch fails with the NoClassDefFoundError family — could not find or load main class welcomestc — because case is part of a class name.',
          'A compile-time error — the missing-semicolon diagnostic — appears before anything can run.',
          'The banner prints in lowercase letters as a warning.',
        ],
        answer: 2,
        explain:
          'Right: the pinned case law — welcomestc and WelcomeStc are different names, because case is part of a class’s name. The JVM searches the classpath — here, the current directory — finds no class named welcomestc, and refuses the launch with the NoClassDefFoundError family. Option 0 claims case-insensitivity, which is exactly backwards: the launcher matches class names letter by letter. Option 1 gives the launcher a job it does not have: compiling is javac’s work, and no recompilation is triggered by a launch. Option 3 summons a compile-time diagnostic where no compilation is happening — the source is not being read at launch time. Option 4 expects output from a class the machine never found: nothing prints, not even a warning banner.',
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
            q: 'Count the banner. Exactly how many characters does the statement hand to println, and how many lines of output do they occupy? Walk the count word by word.',
            solution: [
              'Take the banner between the double quotes: Sahyadri Trek Club - 5 members, 3 trails — eight words and a hyphen.',
              'So, count the non-space characters word by word: Sahyadri 8, Trek 4, Club 4, hyphen 1, the digit 5, members with its comma 8, the digit 3, trails 6.',
              'Now, add those pieces: 8 + 4 + 4 + 1 + 1 + 8 + 1 + 6 = 33 letters, digits and punctuation marks.',
              'Check the spaces: eight items in a row are separated by 7 spaces, and 33 + 7 = 40 characters in all.',
              'Hence the banner carries 40 characters. And because println prints and then terminates the line, they occupy exactly 1 line of output: 1 statement, 1 output line.',
            ],
            answer: '40 characters, occupying exactly 1 line of output.',
          },
          {
            q: 'Asha saves the working program into a file named welcomestc.java and calls javac welcomestc.java. What does the compiler do, and why? Then state the fix.',
            solution: [
              'Take the file-name law: a public class must live in a file whose name matches the class name exactly, case included.',
              'So, the file welcomestc.java and the class WelcomeStc do not match. On every mainstream operating system those are two different file names, because file naming is case-sensitive.',
              'Now, javac reads the file, meets the public class WelcomeStc inside, and refuses the mismatch: the compile fails before any bytecode is written.',
              'Check the healthy path for contrast: the same code saved in WelcomeStc.java compiles cleanly to WelcomeStc.class, because there the two names agree.',
              'Hence the fix is a rename, not a code change: the file must be WelcomeStc.java — exact match, case included.',
            ],
            answer: 'The compile refuses the mismatch; rename the file to WelcomeStc.java.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Two launch paths. Bala runs the two-command walk; Esha runs the single-file launch on the same healthy source. State what each directory holds afterwards, and name the release that approved the shortcut.',
            solution: [
              'Take the two-command walk first: javac WelcomeStc.java runs before anything else. The compiler writes WelcomeStc.class beside the source, and then java WelcomeStc runs it.',
              'So, after Bala’s walk the directory holds exactly two files: WelcomeStc.java and WelcomeStc.class. The class plate stays on disk even after the run ends.',
              'Now, take the single-file launch: Esha types java WelcomeStc.java, and the launcher compiles the source in memory and runs it at once.',
              'So, after Esha’s launch the directory still holds exactly one file — WelcomeStc.java — because no .class file is left; the compile never touched the disk.',
              'Check the release: the single-file launch arrived with Java 11, on the long-term-support line 8, 11, 17, 21, 25 — and the club year 2026 runs on Java 25, the current LTS.',
              'Hence both paths print the same 40-character banner. They differ by exactly one artifact: the .class file on disk.',
            ],
            answer: 'Two files after the walk (source plus class); one file after the single-file launch (source only) — Java 11 approved the shortcut.',
            figures: [
              {
                caption: 'Where the .class plate lands: the two-command walk leaves WelcomeStc.class on disk; the single-file launch compiles in memory and leaves only the source.',
                svg: jav13LaunchCompareSvg(),
              },
            ],
          },
          {
            q: 'The command line’s reach. The club wants the banner program to know which trail is under discussion, so Divya launches java WelcomeStc kalsubai rajgad. What does main see in args[0], args[1] and args.length? State the pinned single-word case first, then extend one step.',
            solution: [
              'Take the pinned witness first: java WelcomeStc kalsubai passes exactly one trailing word. So main sees args[0] as the string "kalsubai" and args.length as 1.',
              'So, the rule under the witness: every word typed after the class name, in order, becomes one entry of the String array. The count of entries is args.length.',
              'Now, extend one step: Divya’s command carries two trailing words — kalsubai, then rajgad.',
              'Check the assignment in order: the first word lands in args[0] as "kalsubai", and the second lands in args[1] as "rajgad".',
              'Hence args.length is 2, args[0] is "kalsubai" and args[1] is "rajgad". Nothing from the command itself — neither java nor WelcomeStc — is ever counted.',
            ],
            answer: 'args[0] "kalsubai", args[1] "rajgad", args.length 2.',
          },
          {
            q: 'Six tools, six jobs. Name each tool of the JDK bench with its one-line job, say which two are on today’s walk — and explain why the compiler and the launcher must be two separate programs at all.',
            solution: [
              'Take the census of six: javac, java, javadoc, jar, jshell and jdb.',
              'So, the jobs: javac is the compiler, source to bytecode. java is the launcher, spinning one JVM instance that loads the main class and calls main. javadoc generates HTML reference pages from source comments. jar packages class files into one archive. jshell is the read-evaluate-print loop, added in Java 9. jdb is the debugger.',
              'Now, today’s walk uses exactly two: javac to turn WelcomeStc.java into WelcomeStc.class, then java to spin the machine and print the banner.',
              'Check why two programs: the platform’s contract has two sides — the compiler promises only bytecode, and the JVM promises to run any valid class file. So each side owns its own tool, and the machine that runs the class file never needs the source.',
              'Hence the separation is the write-once-run-anywhere bet made literal: the same .class file runs on machines that never saw the compiler at all.',
            ],
            answer: 'javac the compiler, java the launcher, javadoc the doc generator, jar the packager, jshell the REPL, jdb the debugger — javac and java on the walk.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The semicolon sentence. Chetan deletes the single semicolon from line 3 of WelcomeStc.java and compiles. Predict the exact count of errors, the error text, and the line the caret points at — then explain why the pointer lands there.',
            solution: [
              'Take the pinned law: one deletion, exactly one compile-time error, and the error text is the missing-semicolon diagnostic — the parser expected a token that never came.',
              'So, predict the pointer: the diagnostic names line 4, the NEXT line after the damaged statement.',
              'Now, trace the parser: it reads the println call on line 3, and the end of the line means nothing to it. A line break is only whitespace, so it keeps reading for the statement’s terminator.',
              'Check where it stops: the next token is the closing brace of main on line 4, and only there does the parser discover that no semicolon ever arrived.',
              'Hence the caret sits under that brace — one error, one honest pointer at the moment of discovery. The fix is to restore the semicolon at the end of line 3.',
            ],
            answer: 'Exactly 1 error — the missing-semicolon diagnostic — with the caret on line 4, the next line.',
          },
          {
            q: 'The scratchpad. Bala wants to check the string plus on strings without writing a class, so he opens the REPL, evaluates 2 + 2, then evaluates the concatenation "Kalsubai" + " trail", and closes the session. Write the session as it runs, and state what each part shows.',
            solution: [
              'Take the tool: jshell, the read-evaluate-print loop that Java 9 added — no class shell, no main, no semicolons needed.',
              'So, open the terminal and start it; the greeting appears, and the prompt waits for an expression.',
              'Now, type 2 + 2 at the prompt: jshell evaluates it and prints 4 — the pinned REPL witness. It names the result with a numbered variable so it can be reused.',
              'Check the sanctioned overload: type the concatenation "Kalsubai" + " trail", and the answer is "Kalsubai trail" — the one operator Java lets you overload, on strings, exactly as lesson 1.2 pinned.',
              'Hence close the session with /exit. And note what never appeared anywhere in it: public, static, void, or a file name.',
            ],
            answer: 'The session shows 2 + 2 evaluating to 4 and "Kalsubai" + " trail" evaluating to "Kalsubai trail", closed by /exit — with no class shell needed.',
            figures: [
              {
                caption: 'The jshell session walk: the prompt, the expression 2 + 2, the printed result 4, and /exit closing the session — the REPL witness, with no class, main or semicolons in sight.',
                svg: jav13JshellSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 1R part part-jav1R-a.ts
// ---------------------------------------------------------------------------

// part-jav1R-a.ts — seat 1.R 'Unit 1 Completion Review', chunk a (CS RUN 46).
// FIRST THIRD: the unit census — four lessons, one platform, every number
// recited from the pins (1 source → 1 class → 1 banner of 40 chars; 3 machines
// one banner; 0xCAFEBABE first 4 bytes; 3 JIT tiers; 5 services; 11 buzzwords;
// 6 removals + 3 additions; 6 tools; Oak 1991 → Java 1995; six months since
// 2018; LTS 8/11/17/21/25) — then THE CONCEPT MAP walked edge by edge (the 8
// edges: javac, .class, the verifier, the class loader, the JIT, the GC, main,
// println), the map redrawn as a table, and Illustration 1 (the banner's
// journey priced station by station). Body figure 1 of 2 (jav1RMapSvg) lives
// here; the quiz (key [2, 0, 4, 3, 2]) and the mixed exercises live in chunk c.
// Every number below is pinned in pins-jav1.txt or derived from it in one step.

/* ------------------------------------------------------------------ */
/* Body figure builder: THE CONCEPT MAP — the whole unit on one map   */
/* ------------------------------------------------------------------ */

function jav1RMapSvg(): string {
  const ink = '#1e293b', mid = '#334155', muted = '#64748b', light = '#94a3b8',
    panel = '#e2e8f0', blue = '#2563eb', emerald = '#059669', accent = '#7c3aed', amber = '#d97706'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 10.5, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const box = (x: number, y: number, w: number, h: number, stroke: string, sw = 1.5, rx = 8): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${panel}" stroke="${stroke}" stroke-width="${sw}"/>`
  const head = (x1: number, y1: number, x2: number, y2: number, color: string, s = 7): string => {
    const a = Math.atan2(y2 - y1, x2 - x1)
    const b = `${x2 - s * Math.cos(a - 0.42)},${y2 - s * Math.sin(a - 0.42)}`
    const c = `${x2 - s * Math.cos(a + 0.42)},${y2 - s * Math.sin(a + 0.42)}`
    return `<polygon points="${x2},${y2} ${b} ${c}" fill="${color}"/>`
  }
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string, w = 1.8): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>` + head(x1, y1, x2, y2, color)
  const chip = (cx: number, y: number, w: number, text: string): string =>
    `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="22" rx="11" fill="${accent}" opacity="0.12" stroke="${accent}" stroke-width="1.3"/>` +
    T(cx, y + 15, text, mid, '600', 10.5)
  const pill = (x: number, y: number, w: number, text: string, color: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="24" rx="6" fill="${color}" opacity="0.09" stroke="${color}" stroke-width="1.2"/>` +
    T(x + w / 2, y + 16, text, mid, 'normal', 10.5)
  const p: string[] = []
  // banner
  p.push(T(500, 26, 'UNIT 1 · THE JAVA IDEA — the banner’s journey on one map', ink, '700', 13))
  p.push(T(500, 45, 'the pipeline of seat 1.1 · the bets of seat 1.2 hooked at each station · the tools of seat 1.3 at the doors', muted, '600', 10.5))
  // the door chips (tools) above the three pipeline arrows
  p.push(chip(205, 82, 134, 'javac — the compiler'))
  p.push(chip(411, 82, 130, 'java — the launcher'))
  p.push(chip(715, 82, 110, 'main — the door'))
  p.push(`<line x1="205" y1="104" x2="205" y2="180" stroke="${light}" stroke-width="1" stroke-dasharray="3 3"/>`)
  p.push(`<line x1="411" y1="104" x2="411" y2="180" stroke="${light}" stroke-width="1" stroke-dasharray="3 3"/>`)
  p.push(`<line x1="715" y1="104" x2="715" y2="180" stroke="${light}" stroke-width="1" stroke-dasharray="3 3"/>`)
  // station A — the source
  p.push(box(14, 118, 182, 142, blue))
  p.push(T(105, 140, 'WelcomeStc.java', ink, '700', 12.5))
  p.push(T(105, 158, 'the source — the club’s banner', muted, 'normal', 10.5))
  p.push(T(105, 174, '1 class · 1 method · 1 statement', ink, 'normal', 10))
  p.push(T(105, 190, 'the class name must match', ink, 'normal', 10.5))
  p.push(T(105, 204, 'the file name, case included', ink, 'normal', 10.5))
  p.push(T(105, 224, 'bet: no header files —', amber, '600', 10.5))
  p.push(T(105, 238, 'the class is the unit', amber, 'normal', 10.5))
  p.push(arrow(198, 189, 214, 189, mid, 2))
  // station B — the class file
  p.push(box(218, 118, 178, 142, blue))
  p.push(T(307, 140, 'WelcomeStc.class', ink, '700', 12.5))
  p.push(T(307, 158, 'the class file — bytecode', muted, '600', 10.5))
  p.push(T(307, 174, 'magic 0xCAFEBABE — the first', ink, 'normal', 10.5))
  p.push(T(307, 188, '4 bytes · JVM spec section 4.1', ink, 'normal', 10.5))
  p.push(T(307, 204, 'no machine code inside', ink, 'normal', 10.5))
  p.push(T(307, 224, 'bet: architecture-neutral —', amber, '600', 10.5))
  p.push(T(307, 238, 'the JIT translates per machine', amber, 'normal', 10.5))
  p.push(arrow(398, 189, 422, 189, mid, 2))
  // station C — the JVM, the five-service bench
  p.push(box(426, 96, 274, 172, accent, 2))
  p.push(T(563, 120, 'one JVM instance', ink, '700', 13))
  p.push(T(563, 138, 'the 5-services bench of seat 1.1', muted, '600', 10))
  p.push(pill(435, 150, 256, 'the verifier — before the first instruction', blue))
  p.push(pill(435, 180, 256, 'the class loader — the delegation walk', blue))
  p.push(pill(435, 210, 256, 'the JIT — interpreter → C1 → C2 (3 tiers)', blue))
  p.push(pill(435, 240, 256, 'the GC — reclaims, zero free calls', blue))
  p.push(T(563, 286, 'with thread scheduling + security — the 5-service census', muted, '600', 10.5))
  p.push(T(563, 303, 'the bets that bought it: robust + secure · high-performance · the GC bet', amber, '600', 10.5))
  p.push(arrow(702, 189, 726, 189, mid, 2))
  // station D — the banner
  p.push(box(730, 118, 256, 142, emerald))
  p.push(T(858, 140, 'the banner', ink, '700', 12.5))
  p.push(T(858, 158, 'Sahyadri Trek Club - 5 members, 3 trails', ink, '600', 10.5))
  p.push(T(858, 176, '40 characters · 1 statement, 1 line', muted, 'normal', 10.5))
  p.push(T(858, 194, 'System.out.println —', mid, 'normal', 10.5))
  p.push(T(858, 208, 'prints AND terminates the line', mid, 'normal', 10.5))
  p.push(T(858, 228, 'identical on all 3 machines —', emerald, '600', 10.5))
  p.push(T(858, 242, '3 runs, 1 output', emerald, 'normal', 10.5))
  // the three-machines strip — write once, run anywhere
  p.push(T(500, 330, 'WRITE ONCE, RUN ANYWHERE — compiled once, the same bytes on three machines', ink, '700', 11.5))
  p.push(box(420, 344, 160, 40, blue, 1.5, 6))
  p.push(T(500, 362, 'WelcomeStc.class', ink, '700', 10.5))
  p.push(T(500, 377, 'one plate, compiled once', muted, 'normal', 10))
  p.push(arrow(500, 384, 160, 412, muted, 1.6))
  p.push(arrow(500, 384, 500, 412, muted, 1.6))
  p.push(arrow(500, 384, 840, 412, muted, 1.6))
  const machines = [
    { x: 16, cx: 160, name: 'Linux x64', jit: 'the JIT aims at x64 machine code' },
    { x: 356, cx: 500, name: 'Windows x64', jit: 'the JIT aims at x64 under Windows' },
    { x: 696, cx: 840, name: 'Linux ARM', jit: 'the JIT aims at ARM machine code' },
  ]
  for (const m of machines) {
    p.push(box(m.x, 418, 288, 62, muted, 1.3))
    p.push(T(m.cx, 438, m.name, ink, '700', 11.5))
    p.push(T(m.cx, 455, m.jit, mid, 'normal', 10.5))
    p.push(T(m.cx, 471, 'the banner — 40 characters', emerald, '600', 10.5))
  }
  p.push(T(500, 506, '3 machines · 3 runs · 1 identical output — the same 40-character banner on every screen', ink, '600', 11))
  p.push(T(500, 532, 'THE 8 EDGES: javac · .class · the verifier · the class loader · the JIT · the GC · main · println', blue, '700', 11.5))
  p.push(T(500, 552, 'the services of seat 1.1 keep the promises · the bets of seat 1.2 bought the stations · the tools of seat 1.3 staff the doors', muted, '600', 10))
  p.push(T(500, 571, 'the 6-tool bench: javac · java · javadoc · jar · jshell · jdb', mid, '600', 10.5))
  return `<svg viewBox="0 0 1000 590" role="img" aria-label="Unit 1 concept map: the source WelcomeStc.java is compiled by javac into WelcomeStc.class, whose first 4 bytes are the magic number 0xCAFEBABE and whose body is bytecode, not machine code; the launcher java spins one JVM instance holding the verifier, the class loader, the JIT with its 3 tiers and the garbage collector, with thread scheduling and security completing the five services; main is the door the launcher calls; System.out.println prints and terminates the 40-character banner; the same class file prints identically on Linux x64, Windows x64 and Linux ARM — 3 runs, 1 identical output. The eight edges recited: javac, the class file, the verifier, the class loader, the JIT, the GC, main, println." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks1Ra: Block[] = [
  { kind: 'heading', text: 'The unit census — four lessons, one platform' },
  {
    kind: 'para',
    text: 'Four seats ago, this book opened with a charter. Meet the club again. The Sahyadri Trek Club was founded in 2016. In the club year 2026 it has five members: Asha, Bala, Chetan, Divya and Esha. They walk three trails in the Sahyadri range. Kalsubai is the highest, at 1,646 m. Harishchandragad is the middle walk, at 1,422 m. Rajgad is the lowest, at 1,318 m. From roof to floor that is a spread of 328 m. The 2026 season has logged 12 trips over those 3 trails — an honest, even average of 4 per trail. That even average is a first pin. It is also a warning: real rosters are rarely so even. The club asked one question, and it became the chapter’s question. What must a machine promise so that one program runs everywhere? Unit 1 answered it across four seats — the contract, the bets, the first program, and this review. The review’s first job is to recite what the other three built, with every number still attached. Can you say the club’s numbers already? Try once, then read on.',
  },
  {
    kind: 'para',
    text: 'A completion review in this house is a squeeze test, not a highlight reel. Here is the rule, taught to us by the mathematics shelf. Restate a lesson in one **load-bearing sentence** — one sentence that holds the whole lesson up. Take that sentence away, and the lesson collapses. If you cannot say the sentence, you do not own the lesson yet. The examiners love this squeeze too. An AP CS A item or an OCA-style question is rarely an essay. It is a count, an ordering, a role, or a one-line diagnostic read, delivered fast. So this seat does four small things, in order. It shrinks the unit to its four sentences. It redraws its one map. It drills its three question shapes. And it closes with a six-day plan that walks you to the **doorstep** of ch.2 — the ground of the next chapter, named before you cross.',
  },
  {
    kind: 'para',
    text: '**Seat 1.1 — The JVM’s Contract** answered with a pipeline and a promise. First, the pipeline. One source file, WelcomeStc.java, goes through javac, the compiler. Out comes one class file, WelcomeStc.class. Its first 4 bytes are the **magic number** 0xCAFEBABE (JVM spec section 4.1) — the plate’s signature. Its body is **bytecode**, the JVM’s own instruction set, never machine code for any processor. Then the launcher java spins one JVM instance. The JVM is the Java Virtual Machine, and it is itself a program running on each host. It loads the main class and calls main. Before the first instruction executes, the verifier checks the class file. That check is the safety line of **the contract**. The promise has two sides. The compiler promises only bytecode. The JVM promises to run any valid class file. Priced honestly, the same one class file printed the 40-character banner on three machines: Linux x64, Windows x64 and Linux ARM. The banner is Sahyadri Trek Club - 5 members, 3 trails — the single line the program prints. That is 3 runs, 1 identical output. The JVM keeps five services — class loading + verification, garbage collection, JIT compilation, thread scheduling, security — and the JIT climbs a 3-tier ladder, interpreter → C1 → C2, promoting hot methods.',
  },
  {
    kind: 'para',
    text: '**Seat 1.2 — The Design Bets Priced** asked why anyone would sign such a contract. Its answer was a ledger of **the bets** — the priced decisions of the design. The language began as Oak in 1991. James Gosling wrote it at Sun Microsystems. It was renamed Java, and launched at 1995’s SunWorld. The 1995 Sun white paper priced the design in 11 buzzwords. In the Horstmann order: Simple first, Architecture-Neutral sixth, Dynamic eleventh. The simple bet removed 6 things from C++ — pointers, operator overloading, unsigned types, goto, header files, malloc/free — and the platform added 3: the garbage collector, interfaces, checked exceptions. Every bet was priced both ways. One column names the problem it solves. The other names the price it charges. GC solves leaks — the club ledger’s 12 trip records with 3 abandoned needed zero free calls — and it charges pauses. Interfaces solve the diamond of state — one superclass, many stateless interfaces — and they charge indirection. Checked exceptions solve forgotten recovery, and they charge ceremony, with RuntimeException and Error as the unchecked escape. The applet launcher died with the browser plug-ins. The platform bets stayed. Since 2018 a release has arrived every six months, in March and September. Every third release is designated long-term support — the LTS line 8, 11, 17, 21, 25 — and Java 25 (September 2025) is the current LTS as the club year 2026 runs.',
  },
  {
    kind: 'para',
    text: '**Seat 1.3 — The First Program and the Toolchain** made the contract touchable. It used the smallest honest Java program: 1 class, 1 method, 1 statement — the statement printing one line of 40 characters. The **signature** public static void main(String[] args) carries four priced keywords. public, because the JVM calls from outside the class. static, so no object must exist first. void, because nothing returns. String[] args, so the command line can reach in. Launch with java WelcomeStc kalsubai, and "kalsubai" is left in args[0], with args.length 1. The file-name law binds the public class WelcomeStc to the file WelcomeStc.java. The names must match exactly, case included. welcomestc.java is a different file on every mainstream OS, and a public class inside it refuses to compile. The toolchain **census** — the counted list you recite cold — holds 6 tools: javac, java, javadoc, jar, jshell, jdb. The two-command walk uses the first two. javac WelcomeStc.java writes the class file. java WelcomeStc prints the banner. Since Java 11 there is also the single-file launch, java WelcomeStc.java: it compiles in memory and leaves no class file in the directory. And when it breaks, the **diagnostics read** comes out — you read each message like a sentence. Delete 1 semicolon, and javac reports exactly 1 compile-time error — error: ’;’ expected — pointing at the NEXT line. Type java welcomestc, and the JVM answers NoClassDefFoundError: the classpath miss, priced.',
  },
  {
    kind: 'algorithm',
    title: 'The banner program, recited whole — the smallest honest Java program',
    lines: [
      { code: 'public class WelcomeStc {', note: 'one public class; the file-name law — WelcomeStc.java, names matching exactly, case included' },
      { code: '  public static void main(String[] args) {', note: 'the launcher’s door: public (the JVM calls from outside), static (no object first), void (nothing returns), String[] args (the command line)' },
      { code: '    System.out.println("Sahyadri Trek Club - 5 members, 3 trails");', note: 'the one statement — prints AND terminates the line: 1 statement, 1 line of output, 40 characters' },
      { code: '  }', note: 'main closes' },
      { code: '}', note: 'the class closes — 1 class, 1 method, 1 statement: the census' },
    ],
    note: 'Recited from seat 1.3: behind these five lines stand the whole platform of seat 1.1 and every priced bet of seat 1.2.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The contract: javac compiles source into bytecode — one class file, 0xCAFEBABE at its head, no machine code. And the JVM promises to run any valid class file through its five services, with the verifier checking before the first instruction.',
      'The bets: the simple bet removed 6 things (pointers, operator overloading, unsigned types, goto, header files, malloc/free). The platform added 3 (the GC, interfaces, checked exceptions). Every bet is priced in two columns — problem solved, price charged.',
      'The first program: 1 class, 1 method, 1 statement. The signature’s four keywords are each a promise. The file-name law binds class to file. Six tools sit on the bench. And every diagnostic is a readable sentence.',
      'The review: squeeze each seat to its sentence. Redraw the map’s eight edges. Drill the three question shapes. Then spend six days owning all of it before ch.2’s doorstep.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why one sentence per seat',
    text: 'Each sentence above is load-bearing on purpose. It names its seat’s census counts. Say them: 5 services and 3 tiers; 11 buzzwords, 6 removals, 3 additions; 1 class, 1 method, 1 statement, 40 characters, 6 tools. So reciting the sentence recites the numbers. In the examination hall, the sentence is the retrievable unit. A census item is really asking one thing: do you own the sentence? Say all four out loud once now. Then check yourself against the paragraphs above. That check is the only honest way to learn what your memory quietly edited. One sentence, all the numbers. That is the whole trick. Really.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the banner’s journey, one priced station at a time',
    steps: [
      'Take the banner where it begins. Asha writes WelcomeStc.java — one public class, one method, one statement — and the file-name law binds the class name to the file name exactly, case included.',
      'So, javac compiles. Source in, bytecode out. Exactly one new file appears: WelcomeStc.class. Its first 4 bytes are the magic number 0xCAFEBABE (JVM spec section 4.1). Its body is bytecode, the JVM’s instruction set, never machine code.',
      'Now, the launcher java spins one JVM instance. It loads the main class, and it calls main. The signature public static void main(String[] args) is the door it knows. public, so the JVM can call from outside. static, so no object is needed first. void, so nothing returns. String[] args, so the command line can reach in.',
      'So, before the first instruction runs, the verifier checks the class file. The class loader completes its delegation walk too. That is the first of the five services — the platform’s safety line.',
      'Now, the statement runs on the operand stack. getstatic pushes the output stream. ldc pushes the 40-character banner constant. invokevirtual hands both to println. That is a stack machine at work, not a register machine.',
      'So, if the method runs hot, the JIT promotes it along its 3 tiers — interpreter → C1 → C2 — translating the same bytecode into each machine’s own machine code. And whatever the run abandons, the GC reclaims. The program makes zero free calls.',
      'Check the census at the end of the journey. 1 source → 1 class file → 1 banner, 40 characters, one line. And the same class file printed it on Linux x64, Windows x64 and Linux ARM. That is 3 runs, 1 identical output.',
      'Hence the journey, priced. Every station did exactly one job. And every job was bought by a bet. No header files at the source. No machine code in the class file. No free calls in the run. No object before main.',
    ],
    answer: 'Eight edges, one banner: javac → the .class (0xCAFEBABE, bytecode) → the verifier and the class loader → main on the operand stack (getstatic, ldc, invokevirtual) → println’s 40 characters — hot code promoted interpreter → C1 → C2, abandoned objects reclaimed by the GC, and the identical output on all 3 machines.',
  },
  { kind: 'heading', text: 'The map walked edge by edge' },
  {
    kind: 'para',
    text: 'The unit’s spine is one journey along eight edges. Say them: javac, .class, the verifier, the class loader, the JIT, the GC, main, println. Try it before you look — can you name all eight? Then check yourself against the figure. The figure below draws that journey once, in full. The pipeline of seat 1.1 is the backbone. The bets of seat 1.2 hang at the stations they bought. The tools of seat 1.3 stand at the doors. How do you read it? Left to right gives you the compile-run walk. The amber lines give you the bets. The bottom strip gives you write-once-run-anywhere: one class file feeding three machines. This is the one drawing you should be able to reproduce from memory on day 5 of the week plan.',
  },
  {
    kind: 'figure',
    caption: 'The Unit 1 concept map, read as one line: WelcomeStc.java → javac → WelcomeStc.class (0xCAFEBABE in the first 4 bytes, bytecode not machine code) → one JVM instance — the verifier, the class loader, the JIT’s 3 tiers, the GC, with thread scheduling and security completing the five services → main → println → the 40-character banner. The same class file prints identically on Linux x64, Windows x64 and Linux ARM: 3 runs, 1 output.',
    svg: jav1RMapSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the edges as the pipeline first. Edge one is javac. The compiler reads the source and promises only bytecode. Its work is finished before any JVM exists. Edge two is .class. The artefact crosses the gap — a plate whose first 4 bytes are the magic number, and whose instructions are the JVM’s own, stack-oriented. Run javap -c, and you see the banner walk as getstatic, ldc and invokevirtual: an operand stack being pushed and called, not registers being fetched. Edges three and four live inside the JVM. The class loader brings WelcomeStc in by its delegation walk. The verifier checks the file before the first instruction executes. Edge five is the JIT. It translates verified bytecode toward this machine’s machine code, along the 3-tier ladder, when methods run hot. Edge six is the GC. It reclaims what the run abandons — the club ledger’s 3 abandoned trip records out of 12, with zero free calls. Edge seven is main. The launcher spins one JVM instance at the door, and it calls exactly the agreed signature. Edge eight is println. One statement prints AND terminates the line — 1 statement, 1 line of output, 40 characters. Eight edges, eight jobs. Walk them once more with the figure open.',
  },
  {
    kind: 'para',
    text: 'Now tell the same journey a second time. This time, tell it as the bets that made each station possible. The no-header bet is why the source is one self-describing class, not a pair of files. The class is the unit. The package is the boundary. Architecture-neutrality is why the class file carries bytecode and nothing else. Had it carried machine code, the three-machine run would have needed three compiles. The robust-and-secure line bought the verifier, because checking beats trusting a file of unknown origin. The high-performance bet paid for the JIT, because interpretation alone would have kept the promise slowly. The GC bet took malloc/free out of the program’s hands, and gave the station its zero-free-call ledger. Even the door has a bet behind it. The threads bet built scheduling into the platform. And the signature’s static is the no-object-first promise — it lets the launcher call main the instant the class is loaded. Eight edges, and behind every one a priced decision. That is what a platform chapter is.',
  },
  {
    kind: 'table',
    caption: 'The map redrawn as a table: every station, the promise it keeps, the service that keeps it, and the bet that bought it.',
    head: ['Station (edge)', 'The promise it keeps', 'The service that keeps it', 'The bet that bought it'],
    rows: [
      ['javac', 'source in, bytecode out — the compiler promises only bytecode', 'the platform’s front door (a compile-time act, not a service)', 'no header files — the class is the unit'],
      ['.class', 'one plate, magic 0xCAFEBABE in the first 4 bytes, no machine code', 'class loading + verification (the service that receives it)', 'architecture-neutral — nothing processor-specific inside'],
      ['the verifier', 'checked before the first instruction executes', 'class loading + verification (service 1 of 5)', 'robust + secure — check, don’t trust'],
      ['the class loader', 'the class arrives whole, by the delegation walk', 'class loading + verification (service 1 of 5)', 'dynamic — classes load when the program needs them'],
      ['the JIT', 'the run is fast on this machine', 'JIT compilation (service 3 of 5): interpreter → C1 → C2', 'high-performance — priced against pure interpretation'],
      ['the GC', 'memory returns without free calls', 'garbage collection (service 2 of 5)', 'the simple bet’s malloc/free removal'],
      ['main', 'the launcher finds the agreed door and calls it', 'the launcher java — spins one JVM, loads the main class', 'static — no object needed first'],
      ['println', '1 statement prints AND terminates — 1 line, 40 characters', 'the standard library — System.out is not one of the five services', 'the + on String nearby is the one sanctioned overload'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The confusable counts',
    text: 'Five censuses in this unit sit close enough to swap under pressure. The services census is 5. The tools census is 6. The buzzword census is 11. The removal ledger is 6, with 3 additions — 9 priced bets. The JIT ladder is 3 tiers. Three traps drill themselves. Trap one: the 6 tools include javac and java, but the 5 services do not — javac has finished before any service starts. Trap two: the 11 buzzwords are design goals, not machinery — even when Robust and Secure read like services. Trap three: the JIT’s 3 tiers are tiers of one service, not three services. When a count feels shaky, rebuild it from its members. Say the members first, then the count. Never guess a census.',
  },
  {
    kind: 'para',
    text: 'The map also fixes the unit’s borders with the rest of the shelf. The Operating Systems book owns the scheduling and memory theory the JVM exercises. Thread scheduling and garbage collection are services here, theory there. This book cross-references without duplicating. The Object-Oriented Programming book owns the OO concepts. The interface is a contract there, and a language construct here. This book owns the language, and ch.3 onward implements what that book names. And the DLD book’s two-worlds honesty will echo the moment ch.2 opens its types census. The primitive world and the reference world are two different realities, and the doorstep below names them both.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'census', def: 'A list you count on purpose — 5 services, 11 buzzwords, 6 tools — built so you can recite it, check it, and be examined on it cold.' },
      { term: 'load-bearing sentence', def: 'The one-sentence squeeze of a seat. Say it, and you say the seat’s numbers.' },
      { term: 'the contract', def: 'The two-sided promise of seat 1.1. The compiler promises only bytecode. The JVM promises to run any valid class file, with the verifier checking it before the first instruction executes.' },
      { term: 'bytecode', def: 'The JVM’s own instruction set, carried in the class file. It is not machine code for any processor.' },
      { term: 'the magic number', def: '0xCAFEBABE, sitting in the first 4 bytes of every class file (JVM spec section 4.1) — the plate’s signature.' },
      { term: 'the bets', def: 'The 1995 design decisions priced in seat 1.2 — the 6 removals and the 3 additions. Each bet carries a problem-solved column and a price-charged column.' },
      { term: 'the signature', def: 'public static void main(String[] args) — the agreed entry the launcher looks for. Its four keywords are each a priced promise.' },
      { term: 'the diagnostics read', def: 'Reading a compiler or launcher message as a sentence with four slots: phase, file, line, cause.' },
      { term: 'the doorstep', def: 'The next chapter’s ground, recited before you cross — ch.2’s five-item census: types, operators, control flow, strings, arrays.' },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 1R part part-jav1R-b.ts
// ---------------------------------------------------------------------------

// part-jav1R-b.ts — seat 1.R 'Unit 1 Completion Review', chunk b (CS RUN 46).
// MIDDLE THIRD: the exam craft — the unit's three question shapes at exam
// level (the role question with Illustration 2 walking one cold, the signature
// trivia of the 4 priced keywords, the diagnostics read as four slots: phase,
// file, line, cause) — then the six-day week plan (one seat per day, the map
// redrawn from memory on day 5, the doorstep on day 6) and the ch.2 doorstep
// census (types, operators, control flow, strings, arrays — the AP CS A
// ground). Body figure 2 of 2 (jav1RWeekSvg) lives here. Every number below
// is pinned in pins-jav1.txt or derived from it in one step.

/* ------------------------------------------------------------------ */
/* Body figure builder: THE WEEK PLAN — six days on the trail board   */
/* ------------------------------------------------------------------ */

function jav1RWeekSvg(): string {
  const ink = '#1e293b', mid = '#334155', muted = '#64748b', light = '#94a3b8',
    panel = '#e2e8f0', blue = '#2563eb', emerald = '#059669', accent = '#7c3aed'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 10.5, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const head = (x1: number, y1: number, x2: number, y2: number, color: string, s = 7): string => {
    const a = Math.atan2(y2 - y1, x2 - x1)
    const b = `${x2 - s * Math.cos(a - 0.42)},${y2 - s * Math.sin(a - 0.42)}`
    const c = `${x2 - s * Math.cos(a + 0.42)},${y2 - s * Math.sin(a + 0.42)}`
    return `<polygon points="${x2},${y2} ${b} ${c}" fill="${color}"/>`
  }
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string, w = 1.6): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>` + head(x1, y1, x2, y2, color)
  const p: string[] = []
  p.push(T(500, 26, 'THE WEEK PLAN — six days on the trail board', ink, '700', 13))
  p.push(T(500, 45, 'one seat per day (days 1-4) · the map redrawn from memory (day 5) · the doorstep (day 6)', muted, '600', 10.5))
  const days = [
    {
      x: 16, y: 66, day: 'DAY 1', member: 'with Asha', stroke: blue,
      seat: 'seat 1.1 · The JVM’s Contract',
      l1: 'the pipeline: source → bytecode → JVM → output',
      l2: 'the 5 services · 0xCAFEBABE · 3 JIT tiers',
      l3: '3 machines, one 40-character banner',
    },
    {
      x: 352, y: 66, day: 'DAY 2', member: 'with Bala', stroke: blue,
      seat: 'seat 1.2 · The Design Bets Priced',
      l1: '11 buzzwords · 6 removals + 3 additions',
      l2: 'the GC bet · interfaces · checked exceptions',
      l3: 'every bet priced both ways, solved and charged',
    },
    {
      x: 688, y: 66, day: 'DAY 3', member: 'with Chetan', stroke: blue,
      seat: 'seat 1.3 · The First Program',
      l1: 'the 4 priced keywords · the 6 tools',
      l2: 'the two walks: two-command · single-file',
      l3: 'the diagnostics read like sentences',
    },
    {
      x: 16, y: 308, day: 'DAY 4', member: 'with Divya', stroke: blue,
      seat: 'seat 1.R · this completion review',
      l1: 'the census + the map’s 8 edges',
      l2: 'the exam craft · the week plan',
      l3: 'the quiz and the exercises, cold',
    },
    {
      x: 352, y: 308, day: 'DAY 5', member: 'with Esha', stroke: accent,
      seat: 'the map, redrawn from memory',
      l1: 'a blank sheet: the boxes, the 8 edges',
      l2: 'the bets hooked at each station',
      l3: 'the 90-second ownership test',
    },
    {
      x: 688, y: 308, day: 'DAY 6', member: 'the club together', stroke: emerald,
      seat: 'the doorstep · ch.2 awaits',
      l1: 'types · operators · control flow',
      l2: 'strings’ immutability · arrays, AP 2D craft',
      l3: 'the spine: search, sort, recursion',
    },
  ]
  for (const d of days) {
    const cx = d.x + 148
    p.push(`<rect x="${d.x}" y="${d.y}" width="296" height="138" rx="9" fill="${panel}" stroke="${d.stroke}" stroke-width="1.6"/>`)
    p.push(`<rect x="${d.x + 12}" y="${d.y + 12}" width="66" height="20" rx="10" fill="${d.stroke}"/>`)
    p.push(T(d.x + 45, d.y + 26, d.day, '#ffffff', '700', 10.5))
    p.push(T(d.x + 284, d.y + 26, d.member, muted, '600', 10.5, 'end'))
    p.push(T(cx, d.y + 52, d.seat, ink, '700', 12))
    p.push(T(cx, d.y + 76, d.l1, mid, 'normal', 10.5))
    p.push(T(cx, d.y + 94, d.l2, mid, 'normal', 10.5))
    p.push(T(cx, d.y + 112, d.l3, mid, 'normal', 10.5))
  }
  // the dashed trail between the cards
  p.push(arrow(314, 135, 348, 135, light))
  p.push(arrow(650, 135, 684, 135, light))
  p.push('<polyline points="836,206 836,256 164,256 164,300" fill="none" stroke="' + light + '" stroke-width="1.6" stroke-dasharray="5 4"/>')
  p.push(head(164, 256, 164, 304, light))
  p.push(arrow(314, 377, 348, 377, light))
  p.push(arrow(650, 377, 684, 377, light))
  p.push(T(500, 466, 'the club year 2026 · 5 members · 12 trips over 3 trails — Kalsubai 1,646 m · Harishchandragad 1,422 m · Rajgad 1,318 m', muted, '600', 10.5))
  return `<svg viewBox="0 0 1000 486" role="img" aria-label="The week plan as a trail board of six day cards connected by a dashed trail. Day 1 with Asha: seat 1.1, the JVM's contract — the pipeline, the five services, 0xCAFEBABE, the 3 JIT tiers, three machines and one 40-character banner. Day 2 with Bala: seat 1.2, the design bets priced — 11 buzzwords, 6 removals plus 3 additions, the GC bet, interfaces, checked exceptions, every bet priced both ways. Day 3 with Chetan: seat 1.3, the first program — the 4 priced keywords, the 6 tools, the two walks, the diagnostics read like sentences. Day 4 with Divya: this completion review — the census, the map's 8 edges, the exam craft, the week plan, the quiz and the exercises done cold. Day 5 with Esha: the map redrawn from memory — a blank sheet, the boxes, the 8 edges, the bets hooked at each station, the 90-second ownership test. Day 6 with the club together: the doorstep, chapter 2 — types, operators, control flow, strings' immutability, arrays with the AP two-dimensional craft, and the spine of searching, sorting and recursion. Beneath the board: the club year 2026, 5 members, 12 trips over 3 trails — Kalsubai 1,646 m, Harishchandragad 1,422 m, Rajgad 1,318 m." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks1Rb: Block[] = [
  { kind: 'heading', text: 'The exam craft — the unit’s questions at exam level' },
  {
    kind: 'para',
    text: 'A census can be recited. Craft must be drilled. What is craft here? This book means the small set of question shapes an exam uses on this ground. You practise each shape until it has a strategy attached — a fixed first move you make before reading the options. Unit 1’s ground draws exactly three shapes. The **role question** asks which agent does a job. The **signature question** asks what breaks when a keyword is removed. The **diagnostic question** hands you a failure and asks you to read it. Every shape below is answered from the unit’s pins alone. Nothing outside the pinned ground is needed. Learn the shape, and the question stops being scary. And that is exactly the promise the registers make: the first questions of a Java exam are always platform questions.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where this seat serves the registers',
    text: 'Where does this seat serve the exam registers? The AP CS A ground begins where this unit ends: the tools, the program structure and the language basics. Predict-the-output items start in ch.2, The Fundamental Structures. Find-the-bug items wait later in the book, at equality and at concurrency. The OCA/OCP certification registers lean on the same opening ground even harder. The compiler-versus-launcher roles, the main signature, the file-name law and the diagnostics are standing trivia there. A well-drilled reader answers each in under thirty seconds. This review’s exam-craft section is the drill for exactly those lines. And the exercises at the end of the seat walk all three shapes at full depth.',
  },
  {
    kind: 'para',
    text: 'The role question turns on one discipline. Recite the one job, never the biography. Unit 1 owns four agents: javac, java, the verifier and the JIT. Each has exactly one job. javac is the compiler. It reads source, writes bytecode, and exits. It never runs anything. java is the launcher. It spins one JVM instance, loads the main class, and calls main. The verifier is the gate. It checks the class file before the first instruction executes. The JIT is the translator. It turns hot bytecode into this machine’s machine code along the 3-tier ladder, interpreter → C1 → C2. When a stem asks "which agent", match its verb to exactly one of those four jobs. And remember the two traps the shape loves. The compiler is gone before the run begins. And the JIT translates, but it never checks.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk an exam role question cold',
    steps: [
      'Take the stem as printed: "Which agent guarantees that a class file is checked before any of its instructions execute?" It is a role question. It names no agent. It asks for one. And every option will be an agent.',
      'So, recite the one-job list before reading any option. javac compiles source to bytecode, and exits. java spins one JVM instance, loads the main class, calls main. The verifier checks the class file. The JIT translates hot methods toward machine code on the 3-tier ladder.',
      'Now, match the stem’s verb — checked, before execution — against the list. Only the verifier’s job contains checking. And only the verifier acts before the first instruction.',
      'Check the traps one by one. The JIT also touches the class file — but it translates running code, and it checks nothing. javac never sees the run at all. The class loader delivers the file, but delivering is not checking. The verifier is what makes the delivery safe.',
      'Hence the answer: the verifier. And the general strategy stands. Recite one job per agent. Then match the stem’s verb to exactly one of them. If two options look right, one of them is a biography, not a job.',
    ],
    answer: 'The verifier — the gate that checks the class file before the first instruction executes; strategy: one job per agent, then match the stem’s verb.',
  },
  {
    kind: 'para',
    text: 'The signature question is trivia with a spine. Each keyword of public static void main(String[] args) is a priced promise. The question asks which price breaks. Remove public, and the JVM can no longer call from outside the class. The door goes private. Remove static, and the no-object-first promise collapses. An object would have to exist before main could run — and the launcher builds none. Remove void, and something would have to return to the JVM, which has agreed to receive nothing. Remove String[] args, and the command line loses its reach. java WelcomeStc kalsubai could no longer drop "kalsubai" into args[0], with args.length 1. The same craft covers the file-name law. The public class WelcomeStc lives in WelcomeStc.java, names matching exactly, case included. And the case law prices the miss twice. Once at compile time: welcomestc.java refuses the public class. Once at launch: java welcomestc draws NoClassDefFoundError.',
  },
  {
    kind: 'para',
    text: 'The diagnostic question hands you a broken run, and asks you to read the message like a sentence. Every sentence has the same four slots: phase, file, line, cause. Fix the phase first, because compile-time and runtime failures never share a cause. The semicolon law is the pinned example. Delete 1 semicolon from the banner statement, and javac reports exactly 1 compile-time error — error: ’;’ expected — with the diagnostic pointing at the NEXT line. Why the next line? The compiler only notices the missing terminator when the next line’s tokens prove the statement never ended. The case law gives the other two sentences. The file saved as welcomestc.java refuses at compile time, with the name-mismatch refusal. And java welcomestc fails at launch with NoClassDefFoundError — the classpath miss, the price of asking the JVM for a class that does not exist under that name. Read phase, then file, then line, then cause. Four slots — and every diagnostic in this unit fills all four.',
  },
  {
    kind: 'table',
    caption: 'The three question shapes of Unit 1: the stems the registers print, and the first move that answers each.',
    head: ['Shape', 'A sample stem', 'The answer strategy'],
    rows: [
      ['the role question', 'Which agent checks the class file before the first instruction executes?', 'recite one job per agent — javac compiles, java launches, the verifier checks, the JIT translates — and match the stem’s verb'],
      ['the signature question', 'Deleting which keyword breaks the no-object-first promise?', 'recite the four prices — public, static, void, String[] args — and the break follows the price (here, static)'],
      ['the diagnostic question', 'Which failure produces NoClassDefFoundError?', 'fix the phase first (compile-time or runtime), then read the file name in the message — only the launch miss ever reaches the JVM'],
    ],
  },
  {
    kind: 'para',
    text: 'Craft this fresh needs a schedule. The unit closes with one. The six-day week plan is deliberately simple. One seat per day, for four days. The map redrawn from memory on day 5. The doorstep crossed on day 6. The club adopted it the way it adopts trails. A route card is fixed in advance, and that removes the nightly question of what to do next. What follows is the route card as drawn. Then comes the day-by-day reading of it. Then the doorstep it ends at.',
  },
  { kind: 'heading', text: 'The week plan and the doorstep' },
  {
    kind: 'para',
    text: 'The plan’s census is pinned. One seat per day, for 4 days. The map redrawn from memory on day 5. The doorstep on day 6. Six days in total. The five members each own a day. Asha takes day 1, on the contract. Bala takes day 2, on the bets. Chetan takes day 3, on the first program. Divya takes day 4, on this review. Esha takes day 5 — the map redrawn from memory, on a blank sheet. Day 6 belongs to the club together: the doorstep, the crossing into ch.2. The board below is the whole plan on one card. Pin it the way the club pins a route before a walk.',
  },
  {
    kind: 'figure',
    caption: 'The week plan on a trail board. Days 1-4: one seat per day — Asha on the contract, Bala on the bets, Chetan on the first program, Divya on this review. Day 5: the map redrawn from memory (Esha). Day 6: the doorstep into ch.2. Beneath the board: the club year 2026 and the trail census.',
    svg: jav1RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'Each of the first four days has the same three moves. First, re-read the seat once at reading speed. The whole lesson, not the highlights — the census paragraphs are the contract you hold with yourself. Second, re-walk the seat’s illustrations with the book closed. Seat 1.1’s bytecode stack walk and three-machine run. Seat 1.2’s GC ledger, and the diamond walked both ways. Seat 1.3’s two-command walk, and its breaks. Third, recite the census cold — the four sentences from this review’s opening. Mark every count you missed. A miss is not a failure. It is the next morning’s first re-read. Day 4, Divya’s day, is this seat: the four sentences, the map, the three question shapes, and then the quiz and the exercises below, attempted cold. Three moves, four days. That is all days 1 to 4 ask.',
  },
  {
    kind: 'para',
    text: 'Day 5 is the map redrawn from memory. It is the week’s true examination. Esha takes a blank sheet. She draws the pipeline’s boxes: source, class file, one JVM instance, the banner. She labels the eight edges — javac, .class, the verifier, the class loader, the JIT, the GC, main, println. She hooks the bets at their stations, and she benches the five services inside the JVM box. Then she adds the three machines beneath: one class file feeding Linux x64, Windows x64 and Linux ARM. Now the ninety-second test. If the whole map lands on the sheet with every count intact — 5 services, 3 tiers, 40 characters, 3 runs 1 output — the unit is owned. If a station will not come, the seat that owns it gets the first hour of day 6. Ninety seconds. That is all the test asks.',
  },
  {
    kind: 'para',
    text: 'Day 6 crosses the doorstep, and the doorstep has its own census, pinned like everything else in this unit. Chapter 2, The Fundamental Structures, walks five items. Types: the primitives and the references, two worlds with different rules — the DLD book’s two-worlds honesty echoing here. Operators. Control flow: selection and iteration. Strings, with their immutability priced. And arrays, including the AP-style two-dimensional craft. Behind the five items stands the algorithmic spine: searching, sorting and recursion — the moves that make stored data worth computing with. This is the AP CS A ground named as ch.2’s spine. And the club finally gets its data — their trails, their trips, their numbers, soon inside programs. Every number ch.2 will need is already pinned: 12 trips, 3 trails, 1,646 and 1,422 and 1,318 metres, the 328 m spread, the 4-per-trail average.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The club gets its data',
    text: 'The banner printed a fact. Ch.2’s programs will compute with them. The 2026 season’s 12 trips over 3 trails gave the honest even average $12 \\div 3 = 4$ per trail. But the mean is a first pin, not a promise. Real rosters are not even, and ch.2’s arrays will hold the real thing. The trails’ elevations arrive as integers. The spread between roof and floor is $1{,}646 - 1{,}318 = 328$ metres — ch.2’s first subtraction, already pinned in seat 1.1. And the booking-counter race the bets seat named as the ch.7 preview keeps waiting. Concurrency is a platform service whose language chapter has not yet arrived.',
  },
  {
    kind: 'para',
    text: 'The rest of this seat is the proof of ownership. First comes a five-item check at one-mark depth. It shuffles all three content seats, exactly as the registers shuffle them. Then come three sets of mixed problems. L1 asks you to identify and recite. L2 asks you to apply the censuses to concrete artefacts and failures. L3 asks you to argue the platform, the way the bets seat argued it. Every number in every solution is pinned, or one step from a pin. And every solution is a step chain in the house manner — Take, So, Now, Check, Hence. After your own attempt, you can compare moves, not just answers. Work the sets closed-book. The week plan’s whole point is that day 4 ends with the exercises done cold.',
  },
]

// ---------------------------------------------------------------------------
// seat 1R part part-jav1R-c.ts
// ---------------------------------------------------------------------------

// part-jav1R-c.ts — seat 1.R 'Unit 1 Completion Review', chunk c (CS RUN 46).
// LAST THIRD: the mixed retrieval pass — the five-item check (quiz key
// V-JAV1R [2, 0, 4, 3, 2], exactly as pinned), then the three worked mixed
// sets that are the review's bulk, spanning all three content seats:
// L1 identify/recite (the 5 services filed to stations, the buzzword and
// bet censuses corrected, the 6 tools matched, the banner program priced),
// L2 apply (the two walks' disk difference, the three diagnostics read, the
// platform-vs-language sort, the three-machine run), L3 synthesize (the three
// exam shapes walked cold, two bets priced both ways, the applet's death
// against the platform's survival). Three SOLUTION figures live here:
// the diagnostics-read cards, the platform-vs-language divider, and the
// exam-craft plate (jav1RCraftSvg, per the registry). Every number below is
// pinned in pins-jav1.txt or derived from it in one step.

/* ------------------------------------------------------------------ */
/* Solution figure builder 1: THE DIAGNOSTICS READ — three cards       */
/* ------------------------------------------------------------------ */

function jav1RDiagnosticSvg(): string {
  const ink = '#1e293b', mid = '#334155', muted = '#64748b',
    panel = '#e2e8f0', blue = '#2563eb', amber = '#d97706', red = '#dc2626'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 10.5, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(T(500, 26, 'THE DIAGNOSTICS READ — three breaks, three sentences', ink, '700', 13))
  p.push(T(500, 45, 'phase · file · line · cause — every message reads the same four slots', muted, '600', 10.5))
  const cards = [
    {
      x: 16, phase: 'COMPILE-TIME', phaseColor: red, heading: 'the deleted semicolon',
      lines: [
        { t: 'javac stops after exactly', w: 'normal', c: mid },
        { t: '1 error: ’;’ expected', w: '600', c: ink },
        { t: 'and the diagnostic points', w: 'normal', c: mid },
        { t: 'at the NEXT line, not the', w: 'normal', c: mid },
        { t: 'deleted one — the next token', w: 'normal', c: mid },
        { t: 'proves the statement never ended', w: 'normal', c: mid },
      ],
    },
    {
      x: 344, phase: 'COMPILE-TIME', phaseColor: red, heading: 'the case-flipped file',
      lines: [
        { t: 'welcomestc.java is a', w: 'normal', c: mid },
        { t: 'DIFFERENT file name on every', w: 'normal', c: mid },
        { t: 'mainstream OS — the public class', w: 'normal', c: mid },
        { t: 'WelcomeStc inside it refuses', w: 'normal', c: mid },
        { t: 'to compile: names must match', w: 'normal', c: mid },
        { t: 'exactly, case included', w: 'normal', c: mid },
      ],
    },
    {
      x: 672, phase: 'RUNTIME', phaseColor: amber, heading: 'the case-flipped launch',
      lines: [
        { t: 'java welcomestc asks the JVM', w: 'normal', c: mid },
        { t: 'for a class it cannot find:', w: 'normal', c: mid },
        { t: 'NoClassDefFoundError', w: '700', c: red },
        { t: 'the classpath miss priced —', w: 'normal', c: mid },
        { t: 'the file exists; the name typed', w: 'normal', c: mid },
        { t: 'does not', w: 'normal', c: mid },
      ],
    },
  ]
  for (const c of cards) {
    const cx = c.x + 156
    p.push(`<rect x="${c.x}" y="58" width="312" height="224" rx="9" fill="${panel}" stroke="${blue}" stroke-width="1.5"/>`)
    p.push(`<rect x="${c.x + 14}" y="70" width="104" height="20" rx="10" fill="${c.phaseColor}"/>`)
    p.push(T(c.x + 66, 84, c.phase, '#ffffff', '700', 10))
    p.push(T(cx, 114, c.heading, ink, '700', 12.5))
    c.lines.forEach((l, i) => {
      const size = i === 2 && c.phase === 'RUNTIME' ? 11.5 : 10.5
      p.push(T(cx, 140 + i * 18, l.t, l.c, l.w, size))
    })
  }
  p.push(T(500, 312, 'two compile-time refusals and one runtime miss — NoClassDefFoundError is the only break that reaches the JVM', muted, '600', 10.5))
  return `<svg viewBox="0 0 1000 332" role="img" aria-label="The diagnostics read as three cards. Card one, compile-time: the deleted semicolon — javac stops after exactly one error, semicolon expected, and the diagnostic points at the next line, not the deleted one, because the next token proves the statement never ended. Card two, compile-time: the case-flipped file — welcomestc.java is a different file name on every mainstream OS, and the public class WelcomeStc inside it refuses to compile, names must match exactly, case included. Card three, runtime: the case-flipped launch — java welcomestc asks the JVM for a class it cannot find, NoClassDefFoundError, the classpath miss priced; the file exists, the name typed does not. Beneath: two compile-time refusals and one runtime miss." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

/* ------------------------------------------------------------------ */
/* Solution figure builder 2: THE PLATFORM-VS-LANGUAGE DIVIDER         */
/* ------------------------------------------------------------------ */

function jav1RDividerSvg(): string {
  const ink = '#1e293b', mid = '#334155', muted = '#64748b', light = '#94a3b8',
    panel = '#e2e8f0', blue = '#2563eb', amber = '#d97706'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 10, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(T(450, 26, 'THE PLATFORM-VS-LANGUAGE DIVIDER', ink, '700', 13))
  p.push(T(450, 45, 'what the JVM owns · what the grammar owns — the two columns, recited', muted, '600', 10.5))
  const leftRows = [
    { label: 'class loading + verification', s1: 'the verifier checks before the first instruction executes;', s2: 'the loader walks its delegation' },
    { label: 'garbage collection', s1: 'reclaims the ledger’s 3 abandoned of 12 records —', s2: 'zero free calls in the program' },
    { label: 'JIT compilation', s1: 'interpreter → C1 → C2, hot methods promoted,', s2: 'translated per machine' },
    { label: 'thread scheduling', s1: 'the OS book owns the theory; the JVM exercises it', s2: 'the booking-counter race is ch.7’s preview' },
    { label: 'security', s1: 'the verified file is the file the JVM will run', s2: 'untrusted code checked at the door' },
  ]
  const rightRows = [
    { label: 'the 6 removals', s1: 'pointers · overloading · unsigned types · goto ·', s2: 'header files · malloc/free' },
    { label: 'the 3 additions', s1: 'the GC bet · interfaces · checked exceptions', s2: 'priced on the same ledger' },
    { label: 'the signature', s1: 'public static void main(String[] args) —', s2: 'four keywords, each a priced promise' },
    { label: 'the file-name law', s1: 'WelcomeStc lives in WelcomeStc.java —', s2: 'names matching exactly, case included' },
    { label: 'the String + exception', s1: 'the one sanctioned overload survives the ban:', s2: '"Kalsubai" + " trail" → "Kalsubai trail"' },
  ]
  p.push(`<rect x="20" y="62" width="404" height="306" rx="9" fill="${panel}" stroke="${blue}" stroke-width="1.6"/>`)
  p.push(T(222, 88, 'THE PLATFORM — the JVM’s five services', blue, '700', 12))
  leftRows.forEach((r, i) => {
    const y = 114 + i * 54
    p.push(T(40, y, r.label, ink, '700', 11, 'start'))
    p.push(T(40, y + 15, r.s1, muted, 'normal', 10, 'start'))
    p.push(T(40, y + 29, r.s2, muted, 'normal', 10, 'start'))
  })
  p.push(`<rect x="476" y="62" width="404" height="306" rx="9" fill="${panel}" stroke="${amber}" stroke-width="1.6"/>`)
  p.push(T(678, 88, 'THE LANGUAGE — the rules javac enforces', amber, '700', 12))
  rightRows.forEach((r, i) => {
    const y = 114 + i * 54
    p.push(T(496, y, r.label, ink, '700', 11, 'start'))
    p.push(T(496, y + 15, r.s1, muted, 'normal', 10, 'start'))
    p.push(T(496, y + 29, r.s2, mid, 'normal', 10, 'start'))
  })
  p.push(`<line x1="450" y1="66" x2="450" y2="364" stroke="${light}" stroke-width="1.2" stroke-dasharray="4 4"/>`)
  p.push(T(450, 394, 'the contract joins the columns: the compiler promises only bytecode; the JVM promises to run any valid class file', ink, '600', 11))
  return `<svg viewBox="0 0 900 414" role="img" aria-label="The platform-versus-language divider in two columns. The platform, the JVM's five services: class loading plus verification — the verifier checks before the first instruction executes, the loader walks its delegation; garbage collection — reclaims the ledger's 3 abandoned of 12 records with zero free calls; JIT compilation — interpreter to C1 to C2, hot methods promoted, translated per machine; thread scheduling — the OS book owns the theory, the JVM exercises it; security — the verified file is the file the JVM will run. The language, the rules javac enforces: the 6 removals — pointers, overloading, unsigned types, goto, header files, malloc and free; the 3 additions — the GC bet, interfaces, checked exceptions; the signature public static void main with String array args, four priced keywords; the file-name law — WelcomeStc lives in WelcomeStc.java, case included; the String plus exception, the one sanctioned overload. The contract joins the columns: the compiler promises only bytecode, the JVM promises to run any valid class file." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

/* ------------------------------------------------------------------ */
/* Solution figure builder 3: THE EXAM-CRAFT PLATE (registry: part c)  */
/* ------------------------------------------------------------------ */

function jav1RCraftSvg(): string {
  const ink = '#1e293b', mid = '#334155', muted = '#64748b', light = '#94a3b8',
    panel = '#e2e8f0', blue = '#2563eb', emerald = '#059669', amber = '#d97706', red = '#dc2626'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 10.5, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(T(500, 26, 'THE EXAM-CRAFT PLATE — three question shapes, three strategies', ink, '700', 13))
  p.push(T(500, 45, 'the plate recites the strategies the worked solutions below walk in full', muted, '600', 10.5))
  const panels = [
    {
      x: 16, chipText: 'SHAPE 1 · ROLES', chipColor: blue, title: 'The role question',
      stem1: '“Which agent checks the class file', stem2: 'before the first instruction executes?”',
      rows: [
        { label: 'javac', l1: 'compiles source to bytecode —', l2: 'done before the JVM exists', answer: false },
        { label: 'java', l1: 'spins one JVM, loads main,', l2: 'and calls it', answer: false },
        { label: 'the verifier', l1: 'checks the class file before', l2: 'the first instruction runs', answer: true },
        { label: 'the JIT', l1: 'translates hot methods along', l2: 'the 3-tier ladder', answer: false },
      ],
      strategy: 'strategy: recite the ONE job, match the verb',
    },
    {
      x: 344, chipText: 'SHAPE 2 · SIGNATURE', chipColor: amber, title: 'The signature question',
      stem1: 'Deleting which keyword breaks the', stem2: 'promise that no object is needed first?',
      rows: [
        { label: 'public', l1: 'the JVM calls from outside', l2: 'the class', answer: false },
        { label: 'static', l1: 'no object needed first —', l2: 'the launcher builds none', answer: true },
        { label: 'void', l1: 'nothing returns to the JVM', l2: 'when main finishes', answer: false },
        { label: 'String[] args', l1: 'the command line reaches in:', l2: 'args[0] · args.length', answer: false },
      ],
      strategy: 'strategy: each keyword is a priced promise',
    },
    {
      x: 672, chipText: 'SHAPE 3 · DIAGNOSTIC', chipColor: red, title: 'The diagnostic question',
      stem1: 'Which failure produces', stem2: 'NoClassDefFoundError?',
      rows: [
        { label: '1 semicolon gone', l1: 'compile-time: 1 error, the', l2: 'diagnostic names the NEXT line', answer: false },
        { label: 'welcomestc.java', l1: 'the name-mismatch refusal —', l2: 'also compile-time', answer: false },
        { label: 'java welcomestc', l1: 'the launch miss:', l2: 'NoClassDefFoundError', answer: true },
        { label: 'the phases', l1: 'two refusals at compile time,', l2: 'one miss at launch', answer: false },
      ],
      strategy: 'strategy: fix the phase, then read the file name',
    },
  ]
  for (const panel of panels) {
    const cx = panel.x + 156
    p.push(`<rect x="${panel.x}" y="58" width="312" height="308" rx="9" fill="${panel}" stroke="${blue}" stroke-width="1.5"/>`)
    p.push(`<rect x="${panel.x + 12}" y="70" width="150" height="20" rx="10" fill="${panel.chipColor}"/>`)
    p.push(T(panel.x + 87, 84, panel.chipText, '#ffffff', '700', 10))
    p.push(T(cx, 110, panel.title, ink, '700', 12.5))
    p.push(`<text x="${cx}" y="132" text-anchor="middle" font-size="10.5" font-style="italic" fill="${mid}" ${halo}>${panel.stem1}</text>`)
    p.push(`<text x="${cx}" y="148" text-anchor="middle" font-size="10.5" font-style="italic" fill="${mid}" ${halo}>${panel.stem2}</text>`)
    panel.rows.forEach((r, i) => {
      const ry = 170 + i * 42
      const strokeC = r.answer ? emerald : light
      p.push(`<rect x="${panel.x + 12}" y="${ry}" width="112" height="26" rx="6" fill="${emerald}" opacity="${r.answer ? 0.14 : 0}" stroke="${strokeC}" stroke-width="1.2"/>`)
      p.push(T(panel.x + 68, ry + 17, r.label, r.answer ? emerald : mid, r.answer ? '700' : '600', 10.5))
      p.push(T(panel.x + 130, ry + 11, r.l1, r.answer ? emerald : ink, r.answer ? '600' : 'normal', 10.5, 'start'))
      p.push(T(panel.x + 130, ry + 24, r.l2, r.answer ? emerald : ink, r.answer ? '600' : 'normal', 10.5, 'start'))
    })
    p.push(T(cx, 334, panel.strategy, amber, '600', 10.5))
  }
  return `<svg viewBox="0 0 1000 390" role="img" aria-label="The exam-craft plate in three panels. Panel one, the role question, asks which agent checks the class file before the first instruction executes: javac compiles source to bytecode and is done before the JVM exists; java spins one JVM, loads main and calls it; the verifier checks the class file before the first instruction runs — the answer; the JIT translates hot methods along the 3-tier ladder. Strategy: recite the one job, match the verb. Panel two, the signature question, asks which keyword's removal breaks the no-object-first promise: public lets the JVM call from outside; static means no object needed first — the answer; void means nothing returns; String array args carries the command line. Strategy: each keyword is a priced promise. Panel three, the diagnostic question, asks which failure produces NoClassDefFoundError: the deleted semicolon is compile-time, one error naming the next line; welcomestc.java is the name-mismatch refusal, also compile-time; java welcomestc is the launch miss, NoClassDefFoundError — the answer. Strategy: fix the phase, then read the file name." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks1Rc: Block[] = [
  {
    kind: 'para',
    text: 'The proof of ownership is mixed retrieval. The questions shuffle the three content seats, so no cue tells you which lesson holds the answer. The five checks below are one-mark depth, exactly as the registers ask them. The three sets after them climb the house ladder. L1 to identify and recite. L2 to apply the censuses to concrete artefacts and failures. L3 to synthesize and argue. Work them closed-book, in one sitting if you can. You have walked harder trails. The solutions are step chains in the house manner — Take, So, Now, Check, Hence. After your own attempt, you can compare moves, not just answers.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A one-mark census item asks: what does the JVM do for a running program? What is the pinned count of runtime services — and what are they?',
        options: [
          '3 — class loading, verification, and JIT compilation, with the rest left to the operating system',
          '4 — class loading + verification, garbage collection, JIT compilation, and security',
          '5 — class loading + verification, garbage collection, JIT compilation, thread scheduling, security',
          '6 — the five services plus the compiler javac, which watches every run',
          '11 — the buzzword census of the 1995 white paper',
        ],
        answer: 2,
        explain: 'The pinned census is 5: class loading + verification, garbage collection, JIT compilation, thread scheduling, security. One bench, five windows. Option 0 keeps only the loading trio, and it quietly drops garbage collection, thread scheduling and security. Option 1 has the right shape but omits thread scheduling — a real service, one the booking-counter preview of ch.7 depends on. Option 3 drags javac onto the bench. But the compiler has finished before any service starts. javac is a tool, never a runtime service. Option 4 confuses the services census with the 11-buzzword design census of the 1995 Sun white paper. Buzzwords are goals, not machinery.',
      },
      {
        q: 'The club runs javac WelcomeStc.java on Asha’s laptop. What exactly appears in the working directory afterwards?',
        options: [
          'One new file, WelcomeStc.class — a plate of JVM bytecode, carrying no machine code',
          'An executable with machine code for Asha’s processor, ready to double-click',
          'The banner Sahyadri Trek Club - 5 members, 3 trails, printed in the terminal',
          'Three class files, one each for Linux x64, Windows x64 and Linux ARM',
          'Nothing at all — javac only checks the file; the class file appears when java runs',
        ],
        answer: 0,
        explain: 'The pinned walk is 1 source → 1 class file → 1 output line. javac writes exactly WelcomeStc.class, and nothing else, before any run happens. Option 1 is the native-compiler picture the unit explicitly rejects. The class file carries no machine code — and that is the whole architecture-neutral bet. Option 2 confuses compiling with running. The banner appears only when the launcher loads the class and calls main. Option 3 inverts write-once-run-anywhere. The SAME one class file serves all three machines — 3 runs, 1 identical output — which is the point of the bet. Option 4 denies the artefact entirely. The class file is real, persistent and portable.',
      },
      {
        q: 'Which one of these is on the removal ledger of the simple bet — the six things Java priced out against C++?',
        options: [
          'garbage collection',
          'interfaces',
          'checked exceptions',
          'the + that concatenates String values',
          'header files',
        ],
        answer: 4,
        explain: 'The removal ledger holds exactly 6: pointers, operator overloading, unsigned types, goto, header files, malloc/free. Header files are among them, because the class is the unit and the package is the boundary. Options 0, 1 and 2 are the three platform additions — the GC, interfaces, checked exceptions. They were priced in the opposite direction: things Java added, not removed. Option 3 is the one sanctioned exception that survived the overloading ban, "Kalsubai" + " trail" → "Kalsubai trail". And an exception is precisely not a removal.',
      },
      {
        q: 'Chetan deletes the single semicolon at the end of the banner’s println statement. He recompiles. What does javac report?',
        options: [
          'Exactly one error, and the caret points at the line the semicolon was removed from',
          'Exactly two errors — one for the missing semicolon, one for the unbalanced braces that follow',
          'No error — the compiler inserts missing semicolons in simple statements',
          'Exactly one compile-time error, and the diagnostic points at the NEXT line',
          'No compile-time error — the break surfaces at launch as a NoClassDefFoundError',
        ],
        answer: 3,
        explain: 'The semicolon law is pinned exactly. Deleting 1 semicolon yields exactly 1 compile-time error — error: ’;’ expected — and the diagnostic points at the NEXT line. Why the next line? The compiler can only notice the missing terminator when the following tokens prove the statement never ended. Option 0 has the count right but the line wrong. That is the very trap the law exists to teach. Option 1 invents a second error. The braces are still balanced, and one missing terminator costs exactly one diagnostic. Option 2 describes a courtesy Java never offers — javac inserts nothing. Option 4 misfiles the phase. NoClassDefFoundError is the runtime classpath miss from java welcomestc, a break the compiler never sees.',
      },
      {
        q: 'The club year is 2026, and the club standardizes on one JDK. Which release — and on what cadence did it arrive?',
        options: [
          'Java 21 — the LTS line stops there, with yearly releases since 2018',
          'Java 17 — the LTS line stops there, with a release every two years',
          'Java 25 (September 2025) — the current LTS, on a six-month cadence held since 2018',
          'Java 11 — the current LTS, with the six-month cadence starting at Java 9 in 2017',
          'Java 8 — the current LTS, with the six-month cadence arriving only in 2018',
        ],
        answer: 2,
        explain: 'The LTS line is 8, 11, 17, 21, 25 — every third release designated long-term support. The cadence is a release every six months since 2018, March and September. Java 25 (September 2025) is the current LTS as the club year 2026 runs. Options 0 and 1 stop the line early. 21 and 17 are stops on the line, not the last one — and yearly or biennial releases were the old world. Option 3 has the rhythm right but the start wrong: 2018, not 2017, since Java 9 in 2017 was the module-system break. It also names the wrong current LTS. Option 4 names the line’s first stop — an LTS still famed for survival, but not the current one.',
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
            q: 'Recite the JVM’s five runtime services. Attach each one to the part of the unit’s map that most directly exercises it.',
            solution: [
              'Take the services census as pinned: class loading + verification, garbage collection, JIT compilation, thread scheduling, security. Five — no more and no fewer.',
              'So, class loading + verification walks with the class loader and the verifier. Those are the two stations that meet WelcomeStc.class before a single instruction runs. The loader brings the file in. The verifier checks it.',
              'Now, garbage collection is the GC station. That is the collector that reclaimed the club ledger’s 3 abandoned trip records out of 12, with zero free calls from the program.',
              'So, JIT compilation is the JIT station with its 3-tier ladder, interpreter → C1 → C2. It promotes the hot methods and translates per machine.',
              'Check the last two. Thread scheduling and security are whole-pipeline services with no single station. The map draws them as the bench the stations sit on. That is why the booking-counter race of ch.7 leans on scheduling.',
              'Hence the filing. Five services named. Every one is the JVM’s work, and none of them is javac’s. The compiler has finished before any service begins.',
            ],
            answer: '5 services: class loading + verification (the verifier, the class loader), garbage collection (the GC), JIT compilation (the JIT, 3 tiers: interpreter → C1 → C2), thread scheduling, security.',
          },
          {
            q: 'Bala’s revision card says the 1995 white paper listed 10 buzzwords, that Java removed 5 features from C++, and that it added 4. Correct all three numbers, then recite the censuses.',
            solution: [
              'Take the card’s three claims one at a time. Each is off by one, in a different direction.',
              'So, the white-paper census is 11 buzzwords in the Horstmann order. Say them: Simple, Object-Oriented, Distributed, Robust, Secure, Architecture-Neutral, Portable, Interpreted, High-Performance, Multithreaded, Dynamic. Simple first, Architecture-Neutral sixth, Dynamic eleventh.',
              'Now, the removal ledger holds 6, not 5: pointers, operator overloading, unsigned types, goto, header files, malloc/free. Each was priced against C++.',
              'So, the additions are 3, not 4: the garbage collector, interfaces, checked exceptions.',
              'Check the arithmetic the card should have carried. 6 removals + 3 additions = 9 priced bets on the simple-and-platform ledger, beneath the 11-goal design census.',
              'Hence the corrected card: 11 buzzwords · 6 removals · 3 additions.',
            ],
            answer: '11 buzzwords (Simple first, Architecture-Neutral sixth, Dynamic eleventh) · 6 removals (pointers, operator overloading, unsigned types, goto, header files, malloc/free) · 3 additions (the GC, interfaces, checked exceptions).',
          },
          {
            q: 'Match each of the six tools — javac, java, javadoc, jar, jshell, jdb — to its one-line job. Then name the two the two-command walk uses.',
            solution: [
              'Take the tools in the census order. javac the compiler. java the launcher. javadoc the doc generator. jar the packager. jshell the REPL. jdb the debugger.',
              'So, javac turns source into bytecode — javac WelcomeStc.java produces the one class file. And java spins one JVM instance, loads the main class and calls main.',
              'Now, javadoc generates the documentation from source. jar packages classes into archives. jshell is the read-eval-print loop (Java 9+ — 2 + 2 evaluates to 4, /exit closes the session, no class shell needed). And jdb is the debugger.',
              'Check which two the two-command walk uses. javac WelcomeStc.java, then java WelcomeStc. The compiler and the launcher — tools 1 and 2 of the 6.',
              'Hence the bench: six workstations, two of them the everyday walk.',
            ],
            answer: 'javac compiles · java launches · javadoc documents · jar packages · jshell reads-evaluates-prints (2 + 2 → 4, /exit) · jdb debugs; the walk uses javac then java.',
          },
          {
            q: 'Price the banner program’s census — the smallest honest Java program — and the banner it prints.',
            solution: [
              'Take the program exactly as seat 1.3 wrote it. One class, WelcomeStc. One method, main. One statement, System.out.println.',
              'So, the census: 1 class, 1 method, 1 statement.',
              'Now, the statement prints AND terminates the line — 1 statement, 1 line of output. The line is the banner Sahyadri Trek Club - 5 members, 3 trails, exactly 40 characters.',
              'Check the banner’s own census honestly. 5 members: Asha, Bala, Chetan, Divya, Esha. 3 trails: Kalsubai 1,646 m, Harishchandragad 1,422 m, Rajgad 1,318 m. The club was founded 2016 and walks the club year 2026 with 12 trips logged — the even average 4 per trail.',
              'Hence the priced program: 1 class + 1 method + 1 statement → 1 banner of 40 characters, printed identically on all 3 machines.',
            ],
            answer: '1 class · 1 method (main) · 1 statement · a 40-character banner — Sahyadri Trek Club - 5 members, 3 trails.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Divya runs java WelcomeStc.java on a Java 25 JDK. Chetan runs the two-command walk — javac WelcomeStc.java, then java WelcomeStc — in another directory. Both see the banner. What differs on the two disks afterwards?',
            solution: [
              'Take Chetan’s walk first. javac WelcomeStc.java writes exactly one new file, WelcomeStc.class, into the directory. Then java WelcomeStc runs that file. After the banner, the class plate is still on disk.',
              'So, Divya’s single-file launch (Java 11+) compiles in memory and runs. No .class file is left in her directory.',
              'Now, check what each command names. Divya’s java needs the SOURCE file’s name, with its .java extension. Chetan’s java needs the CLASS name, without any extension — because the launcher loads a class, not a file.',
              'Check the deeper fact both walks share. The banner is identical either way — 40 characters, one line, Sahyadri Trek Club - 5 members, 3 trails.',
              'Hence the disk difference. Chetan’s directory holds WelcomeStc.java and WelcomeStc.class. Divya’s holds only WelcomeStc.java.',
            ],
            answer: 'The two-command walk leaves WelcomeStc.class on disk; the single-file launch (Java 11+) compiles in memory and leaves no class file in the directory.',
          },
          {
            q: 'Three breaks, three diagnostics. (a) Esha deletes the semicolon from the println statement. (b) Asha saves the public class WelcomeStc inside welcomestc.java. (c) Bala types java welcomestc, with a correct WelcomeStc.class in the directory. Read each diagnostic like a sentence.',
            solution: [
              'Take break (a) first. Deleting 1 semicolon yields exactly 1 compile-time error — error: ’;’ expected — and the diagnostic points at the NEXT line. Why? The compiler only discovers the missing terminator when the next line’s tokens prove the statement never ended.',
              'So, break (b) is the file-name law. welcomestc.java is a DIFFERENT file name on every mainstream OS, and the public class WelcomeStc inside it refuses to compile. The class name and the file name must match exactly, case included.',
              'Now, break (c) changes the phase. The program compiled fine, so the break is at launch. java welcomestc asks the JVM for a class named welcomestc, which does not exist — and the JVM answers NoClassDefFoundError, the classpath miss priced.',
              'Check the phase split. (a) and (b) are compile-time refusals, so no class file is ever produced. (c) is a runtime failure — the class file exists, but the name typed does not match it.',
              'Hence the three sentences read: (a) one error, next line; (b) name-mismatch refusal; (c) NoClassDefFoundError at launch.',
            ],
            answer: '(a) exactly 1 error, pointing at the NEXT line · (b) the public-class/file-name mismatch refuses to compile · (c) NoClassDefFoundError — the runtime classpath miss.',
            figures: [
              {
                caption: 'The diagnostics read as three cards. Card one: the deleted semicolon — compile-time, one error, the NEXT line. Card two: the case-flipped file — the name-mismatch refusal. Card three: the case-flipped launch — the runtime NoClassDefFoundError.',
                svg: jav1RDiagnosticSvg(),
              },
            ],
          },
          {
            q: 'File these ten duties under the platform or the language. Here is the list. Verifying bytecode before the first instruction. Banning pointer arithmetic. Collecting garbage. Demanding a recovery list for checked exceptions. Translating bytecode per machine at run time. Reserving goto in the grammar. Scheduling threads. Spinning one JVM instance and calling main. Matching the public class name to the file name. Allowing many interfaces but one superclass.',
            solution: [
              'Take the divider as the unit drew it. The platform is the JVM — the program that promises to run any valid class file. The language is the grammar and library rules javac enforces.',
              'So, the platform’s column takes five duties. Verifying bytecode before the first instruction (the verifier). Collecting garbage (the GC service). Translating bytecode per machine at run time (the JIT). Scheduling threads (the thread-scheduling service). And spinning one JVM instance and calling main (the launcher’s job at the platform’s door).',
              'Now, the language’s column takes the other five. Banning pointer arithmetic (a removal). Demanding the recovery list for checked exceptions (an addition, enforced by javac). Reserving goto in the grammar while never using it (a removal — the word stays reserved, the construct is gone). Matching the public class name to the file name (the file-name law). And the one-superclass-many-interfaces rule (the single-inheritance bet).',
              'Check the edge case honestly. The GC is also a language-level promise — the code cannot call free. But the collector itself is platform machinery. The bet is the language’s. The service is the platform’s. And the bets chapter priced exactly that split.',
              'Hence the sort: 5 platform duties, 5 language duties. The divider is the unit’s whole argument in one exercise.',
            ],
            answer: 'Platform: the verifier, the GC, the JIT, thread scheduling, the launcher’s spin-and-call. Language: the pointer ban, checked exceptions’ recovery list, the reserved goto, the file-name law, one superclass + many interfaces.',
            figures: [
              {
                caption: 'The platform-versus-language divider. Left column: the JVM’s five services. Right column: the language’s rules — 6 removals, 3 additions, the signature, the file-name law, the String + exception.',
                svg: jav1RDividerSvg(),
              },
            ],
          },
          {
            q: 'The club copies exactly one artefact — WelcomeStc.class, not the .java — to three machines: Linux x64, Windows x64 and Linux ARM. What does each machine need to print the banner? Why does the same file work on all three? And what does the JIT do differently on each?',
            solution: [
              'Take the artefact. WelcomeStc.class is bytecode — the JVM’s instruction set, not any CPU’s. Its first 4 bytes are the magic number 0xCAFEBABE, JVM spec section 4.1, on every machine.',
              'So, each machine needs a JVM. The class file carries no machine code, so no processor can run it bare. The JVM is the program that promises to run any valid class file.',
              'Now, the same bytes work on all three because of architecture-neutrality. Nothing in the class file mentions a processor. The file compiles once, and runs anywhere a JVM lives.',
              'So, the JIT differs per machine. On Linux x64 it translates the bytecode toward x64 machine code. On Windows x64, toward x64 code under Windows’ conventions. On Linux ARM, toward ARM code. Each along the 3-tier ladder, interpreter → C1 → C2, promoting hot methods.',
              'Check the census. 3 machines, 3 JVMs, 1 identical class file → 3 runs, 1 identical output. The 40-character banner on every screen.',
              'Hence write-once-run-anywhere, priced: one compile, three machines, zero recompiles.',
            ],
            answer: 'Each machine needs a JVM; the class file carries no machine code (0xCAFEBABE first, then bytecode); the JIT translates per machine on the interpreter → C1 → C2 ladder; 3 runs, 1 identical 40-character banner.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Walk the unit’s three exam shapes cold, stating the strategy for each. (a) A role question: who checks the class file before the first instruction executes — and who translates it once main runs hot? (b) A signature question: deleting which keyword breaks the promise that no object is needed first? (c) A diagnostic question: which failure produces NoClassDefFoundError — the deleted semicolon, the welcomestc.java save, or the java welcomestc launch?',
            solution: [
              'Take shape (a), the role question. Recite one job per agent. The verifier checks the class file before the first instruction executes. The JIT translates hot methods toward machine code on the 3-tier ladder, interpreter → C1 → C2.',
              'So, shape (b) is the signature. Each keyword of public static void main(String[] args) is a priced promise. public: the JVM calls from outside. static: no object needed first. void: nothing returns. String[] args: the command line reaches in. Deleting static breaks the no-object promise — an object would have to exist before main could run, and the launcher builds none.',
              'Now, shape (c) is the diagnostic read. Fix the phase first. The deleted semicolon is compile-time — exactly 1 error, pointing at the NEXT line. The welcomestc.java save is the file-name refusal, also compile-time. Only the java welcomestc launch reaches the JVM, and it fails there: the class cannot be found, NoClassDefFoundError, the classpath miss priced.',
              'Check the strategy line for each shape. Roles: recite the one job, never the biography. Signatures: recite the price, and the break follows. Diagnostics: phase first, then the file name in the message.',
              'Hence the plate: three shapes, three strategies, all on pinned ground.',
            ],
            answer: '(a) the verifier checks first; the JIT translates hot methods · (b) static · (c) the java welcomestc launch — the other two never reach the JVM.',
            figures: [
              {
                caption: 'The exam-craft plate. The role question: one job per agent — the verifier is the answer. The signature question: one price per keyword — static is the answer. The diagnostic question: one phase per failure — the launch miss is the answer. Each panel carries its strategy line.',
                svg: jav1RCraftSvg(),
              },
            ],
          },
          {
            q: 'Price two of the unit’s bets both ways — problem solved AND price charged, as the honesty ledger demands — on club ground. Bet one: the GC bet on the trip ledger. Bet two: the checked-exceptions bet.',
            solution: [
              'Take the GC bet on the club’s ledger. 12 trip records were built over the 2026 season, and 3 of them were abandoned. Under C’s manual rule, every record would need a matching free call — and 3 forgotten calls would leak.',
              'So, the solved column. The club’s Java program needs NO free calls at all. The collector notices the 3 abandoned records are unreachable, and reclaims them. Leaks, dangling pointers and double frees all vanish with the bookkeeping.',
              'Now, the charged column. The collector runs on the JVM’s schedule, not the program’s. Pauses while it works. Its own overhead on every allocation. And unreachable-but-not-useless objects wait until it decides.',
              'So, the checked-exceptions bet both ways. Solved: the compiler demands a recovery list, so a program cannot forget that a file read can fail and ship anyway. Charged: ceremony — the try-and-recover scaffolding the compiler insists on, with RuntimeException and Error as the unchecked escape. The debate is walked, and the verdict waits at ch.5.',
              'Check the two-column law the unit pinned. Every bet has BOTH columns. The ledger’s honesty is the method, applied here to GC and to checked exceptions.',
              'Hence the priced pair. GC solves leaks (zero free calls on 12 records) and charges pauses. Checked exceptions solve forgotten recovery and charge ceremony.',
            ],
            answer: 'GC — solves: leaks (the 3 abandoned of 12 records reclaimed, zero free calls); charges: pauses and the collector’s own overhead. Checked exceptions — solve: forgotten recovery; charge: ceremony, with RuntimeException and Error the unchecked escape.',
          },
          {
            q: 'The applet bet died with the browser plug-ins, yet the club still runs Java everywhere in 2026. Separate what died from what stayed, using the unit’s censuses. And name the platform bets that carried the language from Oak 1991 to Java 25 (September 2025).',
            solution: [
              'Take the historical record. Oak began in 1991 — James Gosling at Sun Microsystems. It was renamed Java, and it launched at 1995’s SunWorld. The launcher everyone remembers from 1995 was the applet: the program-in-a-browser.',
              'So, what died: the applet bet. The browser plug-ins are gone, and with them that delivery vehicle. The unit’s census keeps this death separate from the platform’s survival.',
              'Now, what stayed: the platform bets. Bytecode (the class file with 0xCAFEBABE at its head, run by any JVM). The GC (no manual free calls). And the safety line (the verifier checking before the first instruction). These are the very stations the unit’s map walks.',
              'So, trace the through-line the club rides. Java 9 (2017) was the module-system break. Then a release every six months since 2018 — March and September — with every third release designated long-term support: 8, 11, 17, 21, 25. Java 25 (September 2025) is the current LTS as the club year 2026 runs.',
              'Check the moral the unit draws. A delivery mechanism is not a platform. The browser door closed, and the bytecode contract held. That is why the same WelcomeStc.class still prints its 40 characters on Linux x64, Windows x64 and Linux ARM.',
              'Hence the separation. The applet died. The platform bets — bytecode, GC, safety — stayed, and they carried the language to its current LTS.',
            ],
            answer: 'Died: the applet, the browser plug-in launcher. Stayed: bytecode (0xCAFEBABE), the GC, the verifier’s safety — from Oak 1991 through the 1995 SunWorld launch to Java 25 (September 2025), the current LTS, on the six-month cadence held since 2018.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 1.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson11: Lesson = {
  id: 'jav-the-jvm-contract',
  number: '1.1',
  title: 'The JVM’s Contract',
  concepts: [
    'the charter census: the Sahyadri Trek Club — 5 members, 3 trails (Kalsubai 1,646 m, Harishchandragad 1,422 m, Rajgad 1,318 m), founded 2016, the club year 2026, 12 trips with the honest even mean 4 per trail',
    'the compile-run walk: WelcomeStc.java → javac → WelcomeStc.class → java → the 40-char banner — 1 source, 1 class file, 1 output line',
    'the class-file census: the magic number 0xCAFEBABE over the first 4 bytes (JVM spec §4.1), bytecode as the JVM’s instruction set — not machine code, the stack-machine honesty (getstatic / ldc / invokevirtual)',
    'javac the COMPILER and java the LAUNCHER (spins one JVM instance, loads the main class, calls main); write-once-run-anywhere priced: compiled once, the same bytes run on 3 machines with 1 identical output',
    'the runtime-services census: 5 services (class loading + verification, garbage collection, JIT compilation with the 3-tier ladder interpreter → C1 → C2, thread scheduling, security) — each cross-referenced to the OS book that owns its theory',
    'the contract’s two sides: the compiler promises only bytecode; the JVM promises to run any valid class file, the verifier checking it BEFORE the first instruction executes',
  ],
  objectives: [
    'walk the banner’s compile–run pipeline and name every artifact it leaves behind',
    'read the class file’s opening bytes and say what the magic number certifies',
    'tell javac and java apart by what each one does with the same file',
    'recite the five runtime services and name the OS-book theory behind each',
    'price write-once-run-anywhere on the three-machine census',
  ],
  prerequisites: [],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ap-csa',
  ],
  blocks: [...blocks11a, ...blocks11b, ...blocks11c],
}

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

// ---------------------------------------------------------------------------
// Lesson 1.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson13: Lesson = {
  id: 'jav-first-program-toolchain',
  number: '1.3',
  title: 'The First Program and the Toolchain',
  concepts: [
    'the smallest honest Java program: 1 class, 1 method, 1 statement — the 40-char banner on the screen',
    'the main signature priced keyword by keyword: public (the JVM calls from outside), static (no object first), void (nothing returns), main (the agreed name), String[] args (the command line: args[0] is "kalsubai", args.length 1)',
    'the file-name law: the public class WelcomeStc lives in WelcomeStc.java — the names match exactly, case included',
    'the toolchain census: 6 tools (javac, java, javadoc, jar, jshell, jdb) + the two-command walk and the Java 11+ single-file launch that compiles in memory',
    'the honest diagnostics: the case law (java welcomestc → NoClassDefFoundError, the classpath miss), the semicolon law (1 deletion → exactly 1 error, pointing at the NEXT line), the brace discipline',
    'jshell the REPL (Java 9+): 2 + 2 → 4, no class shell needed, /exit closes the session',
  ],
  objectives: [
    'write and run the banner program through the two-command walk, reading every artifact',
    'price each keyword of the main signature by what breaks without it',
    'run the toolchain census and match each tool to its one-line job',
    'break the program twice on purpose and read the diagnostics like sentences',
    'try the program in jshell and explain what the REPL leaves out',
  ],
  prerequisites: [
    'jav-the-jvm-contract',
    'jav-design-bets-priced',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ap-csa',
  ],
  blocks: [...blocks13a, ...blocks13b, ...blocks13c],
}

// ---------------------------------------------------------------------------
// Lesson 1.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson1R: Lesson = {
  id: 'jav-unit-1-completion-review',
  number: '1.R',
  title: 'Unit 1 Completion Review',
  concepts: [
    'the unit census: the contract (1 source → 1 class → 1 banner; 3 machines one banner; 0xCAFEBABE 4 bytes; 3 JIT tiers; 5 services), the bets (11 buzzwords, 6 removals + 3 additions), the first program (the signature priced, 6 tools, the honest diagnostics)',
    'the concept map walked edge by edge (8 edges: javac, .class, the verifier, the class loader, the JIT, the GC, main, println) — the banner’s journey told as pipeline then as bets',
    'the exam craft: the role question (compiler vs launcher vs verifier vs JIT), the signature question (which keyword missing → which break), the diagnostic question — each with its answer strategy',
    'the week plan: one seat per day (4 days), the map redrawn from memory on day 5, the doorstep on day 6',
    'the doorstep: chapter 2 The Fundamental Structures — types (the primitives/references two worlds), operators, selection and iteration, strings’ immutability, arrays incl. the AP-style 2D craft, and the algorithmic spine (searching, sorting, recursion)',
  ],
  objectives: [
    'recite the unit census seat by seat, with every pinned number still attached',
    'walk the 8-edge concept map and name each edge’s promise and its service',
    'solve the three exam question shapes cold — role, signature, diagnostic',
    'state the two-column honesty — problem solved, price charged — for every bet recited',
    'say what chapter 2 gives the club, and why it starts with the two worlds',
  ],
  prerequisites: [
    'jav-the-jvm-contract',
    'jav-design-bets-priced',
    'jav-first-program-toolchain',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ap-csa',
  ],
  blocks: [...blocks1Ra, ...blocks1Rb, ...blocks1Rc],
}

// ---------------------------------------------------------------------------
// Chapter 1 export
// ---------------------------------------------------------------------------

export const chapter1: Chapter = {
  number: 1,
  slug: 'the-java-idea',
  title: 'The Java Idea',
  summary: 'What is Java, and why does it keep its promises? This chapter priced the platform. First the JVM\'s contract, walked on the club\'s own first program — the compile-run pipeline, bytecode and its magic number, the stack-machine honesty, write-once-run-anywhere on three machines, and the five runtime services with the tiered JIT inside. Then the language\'s design bets, priced on a two-column ledger — the white-paper buzzwords, the six removals against C++, GC on the club\'s abandoned records, single inheritance with stateless interfaces against the diamond, checked exceptions both ways, the release cadence and the LTS line. Last, the first program through the real toolchain — the main signature priced keyword by keyword, the file-name law, the six-tool bench, jshell, and the honest diagnostics read like sentences. The unit review closes the chapter.',
  status: 'complete',
  lessons: [
  lesson11,
  lesson12,
  lesson13,
  lesson1R
  ],
  plannedLessons: [],
}
