import type { Block } from '../../../src/data/library/types'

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
    text: 'The club, the ledger, and the question',
  },
  {
    kind: 'para',
    text: 'The Sahyadri Trek Club keeps honest books. Founded in Pune in 2016, the club has spent a decade walking the same three trails in the Western Ghats: Kalsubai at 1,646 metres — the highest point the club touches — Harishchandragad at 1,422 metres, and Rajgad at 1,318 metres. The club year 2026 closed with five members on the rolls — Asha, Bala, Chetan, Divya and Esha — and a season census the ledger records without decoration: 12 trips spread over the 3 trails. Divide honestly and the mean is 4 trips per trail, a number the club treats as a first pin rather than a prophecy, because real rosters are never this even. The 328-metre spread between Kalsubai and Rajgad is the same kind of number — measured, written down, and used.',
  },
  {
    kind: 'para',
    text: 'Divya keeps the ledger and Esha plans the routes, but the ledger itself wants to be a program. Every trip is a record — who walked, which trail, what the weather did — and the members want one small program that opens each season report by printing a census banner: Sahyadri Trek Club - 5 members, 3 trails. Forty characters, one line, printed at the top of every report the club files. Writing that line is not the trouble. The trouble is that the members keep different machines, and the three that matter for this lesson are truly different: Asha drafts the ledger on a Linux laptop with an x64 processor, Bala keeps the accounts on a Windows desktop, also x64, and Chetan logs the trails in the field on a small Linux ARM handheld. One program, three kinds of machine — and no member is willing to maintain three versions of anything.',
  },
  {
    kind: 'para',
    text: 'So this chapter asks one question and answers it slowly. What must a machine promise so that one program runs everywhere — so that Asha compiles the ledger opener once, and the very same file runs on Bala’s Windows box and Chetan’s ARM handheld without a single change? Java’s answer, the platform answer this whole book walks, is a three-party contract. The three parties are the compiler, the class file, and the Java Virtual Machine — the JVM. Each party holds exactly one promise. This lesson, 1.1, reads the contract clause by clause; lesson 1.2 then prices the design bets that made the contract affordable, and lesson 1.3 walks your first program through the real toolchain, every file-name law and diagnostic included.',
  },
  {
    kind: 'list',
    items: [
      'The compiler — the program javac. It reads source code, the Java you write, and promises only bytecode: a file of instructions for a machine that does not exist in silicon.',
      'The class file — WelcomeStc.class. The compiled artifact: one file per class, carrying bytecode, its constants, and a famous four-byte signature, and nothing that belongs to any one operating system.',
      'The Java Virtual Machine — the JVM. A program, installed on the real machine, that promises to execute any valid class file: it checks, loads, interprets, compiles, schedules and polices.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A platform, not just a language',
    text: 'Why does a whole lesson go to the machine and not the language? Because Java was never only a language. A language gives you syntax; a platform gives you an execution environment — the engineering that turns files into running programs — plus the libraries that make the programs useful. The JVM is the heart of that environment, and it is the reason one file can cross three machines. The language matters, and this book teaches it from chapter 2 onward; but the promise the club needs — run anywhere — is made by the platform, and the platform’s promises are what this lesson reads.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Compiler',
        def: 'The program javac. It reads .java source files, checks them against the language’s rules, and emits bytecode — one .class file per class. It never runs the program it compiles.',
      },
      {
        term: 'Class file',
        def: 'The compiled unit the JVM consumes. It carries bytecode, a constant pool of names and literals, and a fixed four-byte header beginning 0xCAFEBABE. It carries no machine code.',
      },
      {
        term: 'Bytecode',
        def: 'The JVM’s instruction set: compact, stack-oriented operations such as getstatic and ldc. Bytecode is not machine code — no processor executes it directly.',
      },
      {
        term: 'Java Virtual Machine (JVM)',
        def: 'The program that executes class files. One JVM instance is created per run; it verifies, loads, interprets and just-in-time compiles bytecode while providing memory, thread and security services.',
      },
      {
        term: 'Launcher',
        def: 'The java command. It spins up one JVM instance, loads the main class, and calls its main method — the doorway through which every Java application begins.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The compile–run walk',
  },
  {
    kind: 'para',
    text: 'Start with the artifact, not the syntax — the full syntactic walk is lesson 1.3’s ground. The smallest honest club program is a census card: one class, one method, one statement. A class is the object-oriented unit of packaging; the concepts belong to the object-oriented programming course, and this book owns the language that implements them, from chapter 3 onward. Asha writes the card in a file whose name must match its public class exactly: WelcomeStc.java. The statement prints the banner — the forty-character line that heads every season report. In code, the banner is a string: a run of characters between double quotes, counted once at write time and printed verbatim ever after.',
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
    text: 'Compilation and execution are two commands run by two different programs, and confusing the two is the classic beginner’s error. The first command, javac WelcomeStc.java, invokes the compiler: it reads the source, applies the language’s checks, and writes exactly one new file, WelcomeStc.class. The second command, java WelcomeStc, invokes the launcher — note the class name, with no extension. The launcher is not a compiler and it is not your program; it is the doorman. It spins up one JVM instance, hands that instance the class WelcomeStc, and the JVM calls the method main. Only then does the banner exist, on a terminal, as one line of output.',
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
    text: 'It is worth looking at Asha’s directory while the two commands run, because the census is visible on disk. Before anything: one file, WelcomeStc.java. After the compile: two files — the source and the new WelcomeStc.class, and nothing else; the compiler leaves no temporary machine-specific debris, because it made nothing machine-specific. After the run: still two files — the launch is a read, not a write, and the program’s whole effect on the world is one line of text on a terminal. That is the honest shape of the walk: 1 source, 1 class file, 1 output line, and the run leaves no trace behind it.',
  },
  {
    kind: 'figure',
    caption: 'The compile–run pipeline as three stations. Left: the source card WelcomeStc.java — one class, one method, one println statement, written by Asha once. Centre: the compiler javac feeding the class file WelcomeStc.class, whose dark header strip shows the first four bytes CA FE BA BE — the magic number 0xCAFEBABE — above the reminder that the file carries bytecode, never machine code. Right: the launcher java spinning one JVM instance, which prints the 40-character banner as one output line. Each station carries its promise tag: honest source once, bytecode only, any valid class file runs.',
    svg: jav11PipeSvg(),
  },
  {
    kind: 'para',
    text: 'Look inside WelcomeStc.class — with a hex dump, not a text editor, because it is not text — and the first thing you meet is fixed by specification. The four bytes CA FE BA BE — the magic number 0xCAFEBABE — occupy the first four bytes of every class file ever produced, a fact the Java Virtual Machine specification pins in its section 4.1. A JVM reads those bytes before it reads anything else, and a file without them is not a class file, whatever its name claims. After the header comes the real cargo: bytecode, the JVM’s instruction set, compact operations designed for a machine that exists only as a program. The file also carries a constant pool — the warehouse where the compiler parks the names and literals the program will need, including the banner string itself.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Four bytes with a joke in them',
    text: 'Read the bytes as letters — C, A, F, E, then B, A, B, E — and the file format’s header spells café babe. It is a joke, and the joke is load-bearing: a magic number is how a file format says what it is before anything trusts it, and this one is among the most recognisable signatures in computing. Every JVM ever shipped checks these four bytes first; the specification’s section 4.1 fixes them. Nothing about the joke makes the check soft — a file that fails it never becomes a class, never loads, never runs.',
  },
  {
    kind: 'para',
    text: 'The division of labour deserves a warning label, because three misconceptions travel with every beginner. First: the class file is not machine code. It contains no instruction for any processor — none for Asha’s x64, none for Chetan’s ARM; it is written for the JVM, and the JVM is a program that must itself be installed, per machine, like any other. Second: java does not interpret your source. The launcher never reads WelcomeStc.java; it consumes class files. Third: javac does not run your program. It only checks and emits — compile it and see no banner is not an error, it is the design. The compiler’s promise is bytecode, full stop; running is the other side of the contract.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The launcher is not the compiler',
    text: 'Two commands, two programs, and the exam boards know that students swap them. javac takes a file name and produces a file: javac WelcomeStc.java. java takes a class name and produces a run: java WelcomeStc — no .java, no .class, case included. Give the launcher the wrong case — java welcomestc — and the JVM cannot find the class; that classpath miss and its error are lesson 1.3’s walk. The one-line memory hook: javac carries the c of compile; java is simply the door.',
  },
  {
    kind: 'para',
    text: 'One more census item before the walk itself: the JVM is a stack machine. The processors you meet in a hardware course are register machines — their instructions name storage slots. The JVM’s bytecode is stack-oriented: its instructions push values onto, and pop values from, an operand stack — a last-in-first-out workbench attached to every method call, defined at first use here and walked in full below. The JDK ships a disassembler, javap, whose -c flag prints a class file’s bytecode as readable mnemonics. Run it on WelcomeStc and the banner statement appears as three instructions — getstatic, ldc, invokevirtual — plus one closing return. That trio is worth walking slowly, because everything else in this lesson is a consequence of it.',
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
    title: 'Illustration 1. Walk the banner’s bytecode on the operand stack',
    steps: [
      'Take the census card’s single statement — one println carrying the forty-character banner. The compiler has turned it into three instructions plus a return, and the JVM will execute them one at a time, each one touching the operand stack, the last-in-first-out workbench that belongs to this method call alone.',
      'So, instruction one: getstatic reads the field System.out — an object of the class PrintStream, the program’s channel to the terminal — and pushes that object onto the operand stack. The stack now holds one value: the receiver of the call that is coming.',
      'Now, instruction two: ldc — load constant — lifts the banner string from the class file’s constant pool, where the compiler parked it, and pushes it on top of the receiver. The stack now holds two values: receiver below, argument above.',
      'Check the call itself: invokevirtual pops the argument and the receiver — two values, in that order — and hands them to println. The method prints the banner and terminates the line; it returns void, which means it pushes nothing back. The stack is empty again.',
      'Hence the walk’s honest census: three instructions, one line of output, and the operand stack never holds more than two values at any moment. The closing return does nothing but end main. That is the whole executable life of the club’s census card.',
    ],
    answer: 'getstatic pushes the receiver, ldc pushes the 40-character constant, invokevirtual pops both and prints — the JVM’s stack machine in one walk.',
  },
  {
    kind: 'para',
    text: 'Hold on to that walk, because it is not a curiosity to forget before the next page. The stack discipline is the reason the contract in the next section can be enforced at all. A verifier can check a stack machine’s future: it can prove, before a single instruction runs, that no instruction will ever pop an empty stack or push a value of the wrong type, because the rules are small and local. The same walk on a register machine with arbitrary memory addressing would be far harder to certify up front. The JVM is a stack machine partly because stacks are checkable — and checkable is exactly what the next section needs.',
  },
]
