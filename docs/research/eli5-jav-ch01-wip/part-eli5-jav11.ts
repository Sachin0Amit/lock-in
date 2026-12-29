import type { Block, Lesson } from '../../src/data/library/types'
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

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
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

