import type { Block, Lesson } from '../../src/data/library/types'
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
/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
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

