import type { Block, Lesson } from '../../src/data/library/types'
export const blocks13a: Block[] = [
  {
    kind: 'heading',
    text: 'The Smallest Honest Program',
  },
  {
    kind: 'para',
    text: 'The Sahyadri Trek Club opens its 2026 season with an act of housekeeping: the club wants its charter banner — one line of text, pinned at 40 characters — up on a terminal screen before the first trek of the year. The identity is already fixed in this book’s world: Asha, Bala, Chetan, Divya and Esha, five members; Kalsubai at 1,646 m, Harishchandragad at 1,422 m and Rajgad at 1,318 m, three trails; a club founded in 2016 and now living its club year 2026. Lesson 1.1 promised the platform — one compiler, one virtual machine, and bytecode travelling between them. Lesson 1.2 priced the language’s design bets and their costs. This lesson is the receipt: the first program, written, compiled, launched — and then deliberately broken, so that every promise of the platform chapter is witnessed on a real screen rather than quoted from a diagram.',
  },
  {
    kind: 'para',
    text: 'Here is the whole program, and the first honest surprise is how little of it there is: one class, one method, one statement — the census this book pinned in lesson 1.1 as the smallest honest Java program. Java cannot ask for less. The language insists that all code live inside a class, so the class shell is unavoidable; the launcher insists on a method it can find by an agreed name, so main is unavoidable; and the work itself insists on at least one statement, so the println call is unavoidable. Everything else in the five lines is punctuation holding those three pieces together. What the program does is equally spare: it prints the club banner — 40 characters of charter — and nothing more.',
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
    text: 'Read the shape before the words. A class is a named container for program code; ours is named WelcomeStc, and everything the program does lives between its outermost braces. A method is a named, executable member of a class — Java-speak for what other languages call a function; ours is named main, and its braces hold the actual work. A statement is a single instruction, closed by a semicolon; ours hands one string literal — the banner text between the double quotes — to the print channel of the console. Two braces open, on lines 1 and 2, and two close, on lines 4 and 5; the innermost pair closes first, the way a trek log folds shut in reverse order. That is the entire anatomy: shell, door, work.',
  },
  {
    kind: 'para',
    text: 'Why the shell at all? Because Java’s founding rule is that everything lives inside a class: no code stands outside one, not even the first line ever executed. The rule looks like ceremony around a one-line program, and around one line it mostly is — but it is also the container discipline that keeps a system of many files organised, and here it costs three words: public class WelcomeStc. The name is ours, chosen freely from names that begin with a letter; the convention this book follows capitalises class names — WelcomeStc, String, System — exactly as they appear in the program. Case is not decoration in Java: welcomestc, WelcomeStc and WELCOMESTC are three different names, and the compiler treats them so.',
  },
  {
    kind: 'para',
    text: 'Notice what the program does not contain, because the absences are lesson 1.2’s bets made visible. There is no header to include and no preprocessor to satisfy — the compile begins at the file itself, exactly as the no-headers bet promised. There is no memory to bookkeep: the banner needs no object, so no allocation is made and none needs freeing — the garbage-collector bet, standing by idle. There is not even a format string to assemble: the statement hands one whole string to the print channel. The bets were priced as a two-column ledger in the last lesson; here the prices are paid as silence.',
  },
  {
    kind: 'para',
    text: 'The single statement deserves one close reading. System.out.println prints its argument and then terminates the line — the ln at the end of the name is the newline, and because of it the banner occupies exactly one line of output: 40 characters, then the cursor drops to the next line. System names the standard system class, out names its standard output channel, and println is the operation on that channel; the chain reads inside-out as "call println on out, which is a member of System". The banner census follows immediately: 1 statement, 1 line of output, 40 characters. Those characters are worth counting once by hand — an exercise below asks for exactly that walk — because the string is the club’s identity in miniature: five members, three trails, one line.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The club program census',
    text: 'One class (WelcomeStc), one method (main), one statement (the println call), one output line of 40 characters — the smallest honest Java program, as pinned. Java demands the class shell, the launcher demands a findable main, and the banner demands the single statement. Every larger program in this book grows outward from this shell, never past it: the shell remains, and the contents multiply.',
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
    text: 'Calling the program honest is a claim about receipts, so let us be precise about what will be witnessed. The two commands of the next section will produce a class file whose first four bytes are the magic number 0xCAFEBABE — the fingerprint of the JVM’s class-file format, laid down in the virtual machine specification — and that file will carry no machine code at all, only bytecode, because the compiler promises bytecode and nothing more. When the launcher runs, the virtual machine will supply its five pinned runtime services — class loading with verification, garbage collection, just-in-time compilation, thread scheduling, and security — before the single statement ever executes. The scheduling and memory theory behind those services belongs to the Operating Systems course, cross-referenced here and never duplicated; this book owns the language and its toolchain.',
  },
  {
    kind: 'heading',
    text: 'The Main Signature, Keyword by Keyword',
  },
  {
    kind: 'para',
    text: 'The second line of the program is the most questioned, most memorised and most misread line in beginner Java: public static void main(String[] args). It is time to stop treating it as an incantation. Every one of its five words is a contract clause between your class and the launcher, and each clause has a price — something it buys the program, and something it says about how Java programs start. Figure 1 lays the five clauses side by side, and the paragraphs below price each one in turn. Read them as a stack of answers to the launcher’s five questions: who may call, on what may they call, what comes back, by what name, and carrying what.',
  },
  {
    kind: 'para',
    text: 'public is an access modifier, and its price buys reach: the JVM calls main from outside the class. The launcher is not a member of your class and never will be — it is an outside caller, the tool that spins up one virtual machine instance on your behalf — and an outside caller can only invoke a method that opens the door to outsiders. Declare main private and the class still compiles, but the launch dies at the doorstep, refused at the call. The language specification requires the main method of an application to be public, and modern launchers enforce the requirement. Access modifiers get their full census in a later chapter; today the clause is priced simply — public is the door left open for the machine.',
  },
  {
    kind: 'para',
    text: 'static buys the launcher a starting point without construction. A static member belongs to the class itself rather than to any one object built from it, so the class can be loaded and the method called with no object in existence. That is exactly the order in which a Java program starts: the launcher loads the class WelcomeStc, finds main, and calls it — no object of WelcomeStc is ever made, and none is needed. Without the clause, the JVM would face a chicken-and-egg problem: calling main would require an object, building an object would require running code, and running code would require calling main. The full story of static membership waits for the chapter on classes; today its price is the clause the launcher needs.',
  },
  {
    kind: 'para',
    text: 'void is the returns-nothing clause: main hands no value back to the JVM. The launcher does not collect an answer from your program — main is a doorway, not a question. When the last statement of main ends, the virtual machine winds down its services, the five pinned in lesson 1.1, and the process exits normally. A method that promised a value here would create an obligation with no collector: the launcher has no use for a returned banner, since the banner has already been printed by the statement. So the clause is priced as honesty about the conversation: nothing is owed on the way out.',
  },
  {
    kind: 'para',
    text: 'main is the agreed name, lowercase and case sensitive. The launcher looks for exactly this name in the class you hand it; Main, MAIN and mainTrail are all different names, and a search for main will not find them. An agreed name is how a program gets a front door without a map: the launcher does not read your file to guess where to begin — it loads the class and knocks at main. The name is not a keyword of the language but a convention enforced by the launcher, which is why a misspelled main compiles without complaint and fails only at launch, with the machine reporting a class it cannot start.',
  },
  {
    kind: 'para',
    text: 'String[] args is the command line’s reach. An array is a numbered row of values; here it is a row of strings, and the launcher fills it with the words typed after the class name. Launch with java WelcomeStc kalsubai and the program sees args[0] holding the string "kalsubai" and args.length holding 1. The banner program ignores its args today — none of the three lines of code reads them — but the reach is pinned now because it is the club’s first channel of input: chapter 2 will use it the first time the banner is asked to answer back. The square brackets mark args as an array of String, not a single String; arrays get their full treatment in chapter 2.',
  },
  {
    kind: 'figure',
    caption: 'The main signature dissected: five words, five prices — public opens the door to the outside caller; static needs no object first; void returns nothing to the JVM; main is the agreed name the launcher looks for; String[] args carries the command line.',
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
    text: 'One law remains before the program can compile, and beginners always meet it as a surprise: the public class WelcomeStc must live in a file named WelcomeStc.java, and the match must be exact — case included. The file name and the public class name are, in effect, one name written in two places. Save the code into welcomestc.java and you have not sloppily renamed the same file: on every mainstream operating system, file naming is case-sensitive, so welcomestc.java is a different file name, and a public class named WelcomeStc inside it refuses to compile — javac reads the file, meets the public class, and rejects the mismatch. The refusal happens before a single byte of bytecode is written; nothing runs, nothing is half-built.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The file-name law',
    text: 'The public class WelcomeStc lives in WelcomeStc.java — exact match, case included; welcomestc.java is a different file name on every mainstream operating system, and a public class WelcomeStc inside it refuses to compile. Guard against silent editors too: a text editor that quietly appends its own extension to saved files has created a different file, and the compile will not find what you believe you wrote. When javac claims it cannot find your file, check three things in order — the directory you are standing in, the spelling of the name, and the case of every letter.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'source file',
        def: 'the .java file a programmer writes; a public class dictates the file’s exact name — WelcomeStc.java for WelcomeStc, case included',
      },
      {
        term: 'class',
        def: 'a named container for Java code; the program’s shell. The first program has exactly one, WelcomeStc',
      },
      {
        term: 'method',
        def: 'a named, executable member of a class — Java-speak for a function; the launcher requires one named main',
      },
      {
        term: 'statement',
        def: 'a single instruction, closed by a semicolon; the banner program contains exactly one',
      },
      {
        term: 'signature',
        def: 'a method’s full calling clause — modifiers, return clause, name and parameters; public static void main(String[] args) is the main signature',
      },
      {
        term: 'launcher',
        def: 'the java tool: spins one JVM instance, loads the named class, and calls its main method',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The program is written, named and dissected; the screen is still dark. Between the saved file and the glowing banner stand two commands and a bench of six tools, and that walk is the next section: the two-command walk that turns WelcomeStc.java into a running banner, the single-file shortcut that Java 11 approved, the REPL that skips the class shell entirely, and the honest diagnostics walk for the day something breaks. Something always breaks — which is precisely why the breakage gets its own section here, with the banner program as the patient.',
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
    text: 'The walk from source to banner is two commands long, and both were pinned in lesson 1.1: javac WelcomeStc.java, then java WelcomeStc. Nothing else is required, and nothing in this lesson complicates that spine — every convenience added later (the single-file launch, the REPL, the debugger) is a detour around one of the two commands, never a replacement for the platform they serve. The first command turns source into bytecode; the second turns bytecode into a running banner. Between them stands a file on disk, and that file is the whole platform idea in one artifact: compiled once, runnable anywhere the JVM lives.',
  },
  {
    kind: 'para',
    text: 'What javac does — and does not do — is the contract of lesson 1.1 made operational. The compiler reads WelcomeStc.java, checks every line against the language rules, and writes WelcomeStc.class into the same directory: one source in, one class file out. The class file is bytecode, and its first four bytes are the magic number 0xCAFEBABE — the fingerprint of the class-file format that the virtual machine specification lays down, and the reason a JVM can recognise its own food at a glance. What the class file does not contain is machine code: not one instruction of any processor lives in it, because translation into a machine’s own language is the just-in-time compiler’s job at run time, tier by tier — interpreter first, then C1, then C2, with hot methods promoted as they earn it. Note the silence, too: javac that succeeds prints nothing at all, because in the compiler’s world no news is the only good news.',
  },
  {
    kind: 'para',
    text: 'What java does is spin the machine. The launcher creates one JVM instance, loads the class you name — WelcomeStc, the class name alone, with no file extension — and calls its main. Before the first instruction of your code runs, the verifier checks the bytecode it was handed, exactly as the contract promises: the compiler promises only bytecode, the JVM promises to run any valid class file, and validity is checked, not assumed. Then the single statement walks the operand stack exactly as lesson 1.1’s bytecode census recorded it: getstatic to reach the output channel, ldc to load the banner constant, invokevirtual to call println — a stack machine, not a register machine, doing the club’s printing. When main ends, the JVM winds down, and the process exits with the banner behind it.',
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
    text: 'Read the walk as a census of artifacts, because that is how the platform stays honest: 1 source file, 1 class file, 1 line of output. The class file is not a copy of the source with the extension changed — it is a different substance altogether, bytecode addressed to a stack machine, small enough to travel and neutral enough to run on any machine with a JVM. That neutrality was lesson 1.1’s write-once-run-anywhere witness, and it is worth naming the machines again: the same WelcomeStc.class, compiled once, runs on Linux x64, on Windows x64 and on Linux ARM — three machines, three runs, one identical 40-character banner. The walk you are about to take is therefore the same walk taken on every club member’s machine, whatever silicon stands underneath.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Run the banner’s two-command walk and read every artifact',
    steps: [
      'Take a terminal in the directory that holds WelcomeStc.java, and list what is there before anything runs: exactly one file, the source — the census starts at 1 source and 0 class files.',
      'Now, run the first command: javac WelcomeStc.java. The compiler reads, checks and writes; on success it prints nothing, so an empty screen is the confirmation.',
      'So, list the directory again: a second file has appeared — WelcomeStc.class, the compiled bytecode — and the census reads 1 source, 1 class file.',
      'Check the new artifact before trusting it: its first four bytes are the magic number 0xCAFEBABE, the class-file fingerprint, and it contains no machine code — only bytecode that the JVM will translate at run time.',
      'Now, run the second command: java WelcomeStc — the class name alone, no extension. The launcher spins one JVM instance, loads and verifies the class, and calls main.',
      'Hence the screen receives the banner — Sahyadri Trek Club - 5 members, 3 trails, 40 characters on exactly 1 line — and the process exits, leaving the directory at its final census: 1 source, 1 class file, 1 output line.',
    ],
    answer: 'The walk ends at the pinned census: 1 source file, 1 class file, 1 line of output.',
  },
  {
    kind: 'para',
    text: 'The illustration deserves one more reading, this time backwards. The banner existed first as 40 characters inside double quotes; the compile froze it into a constant inside the class file; the launch thawed it onto a screen. Nothing in the walk edited the banner, translated the banner’s meaning, or asked the screen what kind of screen it was — the JVM handled the machine, the class file carried the program, and the source held the intent. That division — intent in source, program in bytecode, machine behind the JVM — is the platform chapter compressed into a single receipt, and every later chapter of this book builds on it without changing it.',
  },
  {
    kind: 'figure',
    caption: 'The toolchain bench: six workstations — javac the compiler, java the launcher, javadoc the doc generator, jar the packager, jshell the REPL and jdb the debugger — with the two tools on today’s walk badged in amber, and the walk itself drawn beneath: source, class file, banner.',
    svg: jav13ToolchainSvg(),
  },
  {
    kind: 'para',
    text: 'Six tools share the bench, and the bench is small because the platform’s contract is small: a compiler that promises bytecode, a machine that promises to run any valid class file, and everything else is convenience. The census, pinned: javac, java, javadoc, jar, jshell and jdb. Two of the six are on today’s walk, badged in the figure; the other four wait at the bench for the chapters that need them. Meeting all six now, even one line each, means no later tool arrives as a stranger — and the badges are worth a second look, because the pair you already own is exactly the pair the platform was built around.',
  },
  {
    kind: 'para',
    text: 'javadoc is the documentation generator: it reads specially formed comments out of your source and compiles them into HTML reference pages — documentation that is itself compiled, which is why the standard library’s pages all look alike. The club will meet it the first time a program grows past one file and needs its contract written down. jar is the packager: it bundles class files into a single archive — the .jar file — so that a many-class program can travel as one artifact instead of a flock of files. Packaging answers a later chapter’s need, but the name explains a lot of what you will see in the wild: most Java software ships as a jar.',
  },
  {
    kind: 'para',
    text: 'jdb is the debugger: it runs a program under supervision, pausing at breakpoints you set, stepping statement by statement, and showing the values living in variables while the machine holds still. Debugging is its own skill, taught where the programs get long enough to deserve it. jshell is the read-evaluate-print loop — the REPL — added in Java 9, and it is the bench’s only tool that refuses the class shell outright: you type an expression, jshell evaluates it, prints the result, and loops for more, with no class, no main and no semicolons demanded. It earns a section of its own below, because it is the right tool for questions too small for a program.',
  },
  {
    kind: 'para',
    text: 'One term from the walk table needs its definition pinned before the next section prices its failure: the classpath. The classpath is the list of places the JVM searches for classes — today, simply the current directory, which is why java WelcomeStc works in the directory that holds WelcomeStc.class. The launcher reads the name WelcomeStc, walks the classpath, and expects to find a class of exactly that name waiting there. Keep the definition in view: when a launch fails with a missing class, the first question is always what the classpath is, and the second is whether the name sought matches the name on disk — and both questions matter in the breakage section, where one wrong letter costs a launch.',
  },
  {
    kind: 'para',
    text: 'Why must the compiler and the launcher be two separate programs at all? Because the contract has two sides, and each side owns its own tool. javac promises only bytecode, and its loyalties are to the language rules — it refuses anything the rules refuse. java promises to run any valid class file, and its loyalties are to the machine — it starts, verifies, schedules and exits. Keeping the two apart keeps the promise clean, and it also makes the write-once bet literal: the machine that runs the class file never needs to see the source, and the machine that checks the source never needs to know who will run the result. One more separation hides inside that one: the JVM instance is per-run — every launch of the banner spins up exactly one JVM, which lives exactly as long as main does.',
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
    text: 'Java 11 approved a shortcut for exactly this program’s shape: a single source file. Type java WelcomeStc.java — the source file, complete with its extension — and the launcher compiles it in memory and runs it at once; the directory afterwards still holds only the source, because the compile never touched the disk. The shortcut sits on the long-term-support line this book runs along: releases every six months since 2018, every third one designated long-term support — 8, 11, 17, 21, 25 — with Java 25, released in September 2025, as the LTS of the club year 2026. The version numbers in this lesson all live on that line: the REPL arrived with Java 9, the single-file launch with Java 11, and the bench you use in 2026 most likely answers to Java 25.',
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
    text: 'Now the bench’s maverick, properly. jshell is the read-evaluate-print loop: read an expression, evaluate it, print the result, loop for another. Java 9 added it, and its point is scale — it serves questions too small to be programs. The pinned witness is minimal on purpose: type 2 + 2 at the prompt and jshell answers 4, naming the result with a numbered variable you can reuse; no class shell, no main and no semicolon stood between the question and the machine’s answer. Close the session with /exit. Two habits turn it into a laboratory rather than a toy: the up-arrow key recalls earlier lines for editing, and tab completion finishes names the way the club finishes one another’s sentences about trails.',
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
    text: 'The cadence is pinned: since 2018, a release every six months, in March and September, and every third release is designated long-term support — the line runs 8, 11, 17, 21, 25. Java 25, released in September 2025, is the current LTS as this book’s club year 2026 runs. The lesson’s tool facts ride that line: jshell arrived with Java 9 — the 2017 release that carried the module-system break — and the single-file launch with Java 11, the LTS that made the shortcut official. The toolchain is thus younger than the language — Oak began in 1991, renamed and launched as Java in 1995 — but the six-tool bench is stable enough to learn once and keep.',
  },
  {
    kind: 'para',
    text: 'Every command so far has succeeded, which is a dangerous way to end a toolchain lesson. The honest part of the skill is the failure walk: what the machine says when the letter case is wrong, when a semicolon is missing, when a brace never closes, when the file name and the class name disagree. The next section breaks this exact program on purpose — twice in a worked illustration — and reads each diagnostic the way this section read each artifact: as a sentence with a subject, a complaint and a pointer. The walk you own is the map; the breakage is the terrain.',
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
    text: 'Success teaches nothing about the machine; failure teaches everything. The toolchain’s diagnostics are sentences — each has a subject (which tool spoke), a complaint (what was wrong) and a pointer (where to look) — and reading them as sentences is the difference between a beginner who deletes the program and a programmer who fixes it. This section breaks the banner program deliberately, in the classic ways beginners break it by accident, and reads each sentence slowly. The breaks are pinned, priced and famous: a wrong letter at launch, a deleted semicolon at compile, an unbalanced brace, a mismatched file name. Every one of them will happen to you; the goal is that none of them surprises you.',
  },
  {
    kind: 'para',
    text: 'The first break is one letter. Chetan, typing quickly, launches with java welcomestc — all lowercase — in a directory that holds a perfectly healthy WelcomeStc.class. The launch fails: the JVM cannot find the class, and the diagnostic family is NoClassDefFoundError — could not find or load main class welcomestc. Read the sentence: the subject is the launcher; the complaint is a class it cannot find; the pointer is the name welcomestc, printed in the diagnostic exactly as typed. Case is part of a class’s name — welcomestc and WelcomeStc are as different as two trail names — so the JVM searched the classpath, found the directory holding a class named WelcomeStc, and correctly reported that no class named welcomestc lives there. The fix is not a reinstall and not a settings change: it is typing the name in its exact case.',
  },
  {
    kind: 'para',
    text: 'The second break is one character, deleted. Remove the semicolon from the end of line 3 — the single statement’s only terminator — and recompile. The pinned law: exactly 1 compile-time error, and the error text names the token the parser was owed: a semicolon. The surprise that every beginner meets once is the pointer: the diagnostic names line 4, the NEXT line, and its caret sits under line 4’s closing brace. The reason is the parser’s honesty about what it knew and when: a line break is only whitespace, so after reading the println call the parser sails on past the end of line 3, still expecting the semicolon, and only when the next token — the closing brace of line 4 — arrives does it discover that no terminator ever came. One deletion, one error, one honest pointer at the moment of discovery.',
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
    text: 'The third break is a deleted brace, and its discipline is counting. The five-line program opens two braces, on lines 1 and 2, and closes two, on lines 4 and 5; the pairs nest, and the innermost closes first. Delete one closing brace and the parser reaches the end of the file still inside an unclosed block — the compile fails, and the complaint arrives at the file’s end rather than at the brace you deleted. The discipline is not to memorise a message but to keep the count: read the shell with one eye on pairs, the way the club reads a route card with one eye on the map. Nothing about brace balance needs the compiler’s permission to check — two open, two close, innermost first — a law small enough to verify by eye at this program’s size, and by habit at any size.',
  },
  {
    kind: 'para',
    text: 'The fourth classic refusal was met a section ago and earns one honest recital here, because breakage sections are where recitals pay: a public class WelcomeStc saved inside welcomestc.java refuses to compile, because the public class name and the file name are one name in two places. Notice what unites all four breaks: none of them is a crash of a running program. Three are the compiler refusing to build; one is the launcher refusing to start — and each refusal names its price in the diagnostic itself, which is why the reading habit, not the fix list, is the transferable skill.',
  },
  {
    kind: 'list',
    items: [
      'Read the subject first — which tool spoke: javac speaks at compile time, the launcher at start-up; the speaker names the stage the failure lives on.',
      'Read the complaint literally — the machine does not hint; it names a class it cannot find or a token it expected.',
      'Read the pointer with suspicion — the pointer marks where the machine noticed, which is sometimes the line after the crime.',
      'Fix the named thing, then reread from the top — one fix may reveal the next honest sentence.',
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Break the banner twice and read the diagnostics like sentences',
    steps: [
      'Take the healthy directory from Illustration 1 — WelcomeStc.java and WelcomeStc.class side by side — and run java WelcomeStc once, so the experiment starts from a known-good state: the banner prints, 40 characters, 1 line.',
      'Now, break one letter: launch with java welcomestc, all lowercase, leaving both files untouched.',
      'So, the launcher refuses — could not find or load main class welcomestc, the NoClassDefFoundError family — because case is part of a class name, and the classpath held no class named welcomestc, only WelcomeStc.',
      'Now, break one character instead: delete the semicolon from the end of line 3 of the source, and run javac WelcomeStc.java.',
      'So, javac reports exactly 1 compile-time error — error: \';\' expected — and the caret points at line 4, the NEXT line, because the parser crosses the end of line 3 as whitespace and only misses the semicolon when line 4’s closing brace arrives.',
      'Hence the two sentences read: the first names a class the machine cannot find — fix the typing; the second names a token the parser expected earlier — restore the semicolon. Repair both and the banner returns unchanged: 1 statement, 40 characters, 1 line.',
    ],
    answer: 'One launch refusal (the NoClassDefFoundError case miss) and one compile refusal (exactly 1 error, the missing-semicolon diagnostic, caret on the next line) — both read as sentences and both repaired.',
  },
  {
    kind: 'figure',
    caption: 'The two classic breaks side by side: the case miss, where java welcomestc is refused with the NoClassDefFoundError family until the exact case returns the banner; and the missing semicolon, where exactly one error points its caret at the NEXT line, under the closing brace that revealed it.',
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
    text: 'This program and its failure modes are the first questions of every Java examination register. AP Computer Science A begins free-response work at exactly this shell — a class, a main, balanced braces — and the OCA-style item banks open with predict-the-output items built on this very println and find-the-bug items hidden in the signature and the file-name law. The pinned breaks are the examiners’ favourites for a reason: each costs one mark to ask and one habit to answer. Predict-the-output properly begins in chapter 2, once the club has data to print; find-the-bug already lives here, at the signature and the file name.',
  },
  {
    kind: 'heading',
    text: 'The Census and the Doorstep',
  },
  {
    kind: 'para',
    text: 'Look back at the whole receipt. The club’s first program is 1 class, 1 method, 1 statement, printing 40 characters on 1 line — and behind that spare frame stands everything lesson 1.1 promised. The compiler kept its promise: bytecode only, in a class file fingerprinted 0xCAFEBABE, with no machine code anywhere in it. The JVM kept its promise: it ran the valid class file after the verifier checked it, and it brought its five services — class loading with verification, garbage collection, just-in-time compilation, thread scheduling, security — to a one-statement program that used almost none of them. That is what a platform is for: the small program pays nothing extra for the machinery standing behind it.',
  },
  {
    kind: 'para',
    text: 'Lesson 1.2’s bets are equally visible as absences. No headers were included; no memory was allocated or freed by hand; the banner’s string is one string, and the plus sign on strings — the one sanctioned overload — waits in the REPL until the club needs it. The chapter’s map, drawn in lesson 1.1 and now walked in this one, reads the same in both directions: source → bytecode → JVM → output. You have walked every edge of it yourself: javac to bytecode, the verifier and the class loader behind the launch, main and println at the far end. The unit review will ask you to draw that map from memory, and the walk you just took is why the drawing will be easy.',
  },
  {
    kind: 'para',
    text: 'The doorstep is chapter 2, and the club walks through it carrying data. Types arrive first — an int for an altitude like 1,646, a double for the fractions a water budget needs; operators follow, and the spread becomes a one-line fact: 1,646 m at the top on Kalsubai, 1,318 m at the bottom on Rajgad, a spread of 328 m. Control flow plans the season — 12 trips over 3 trails, the honest even average of 4 per trail that lesson 1.1 pinned as a first mean. Strings and arrays complete the kit, and the String[] args channel finally gets used, the first time the banner answers back. That ground — types, operators, control flow, strings, arrays — is precisely the AP CS A foundation, which is why this chapter ended with a toolchain and the next begins with data.',
  },
  {
    kind: 'para',
    text: 'The bench is yours now. Two commands run the banner; four more tools wait at the bench; the REPL answers small questions; and the failure sentences no longer read as insults but as directions. The club’s banner — Sahyadri Trek Club - 5 members, 3 trails — is 40 characters of text and, from here on, the smallest program in this book that every larger program contains: a class, a main, and the statement that did the work. Chapter 2 gives it data to say more.',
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
          'Right: the single-file launch, approved in Java 11, hands the source file itself to the launcher, which compiles it in memory and runs it at once — no .class file is ever written, so the directory still holds only the source. Option 0 describes the two-command walk, where javac is a separate call that writes WelcomeStc.class to disk beside the source. Option 1 invents a second class file: main is a method of the one class, not a class of its own, so nothing about this launch creates one. Option 2 imagines the launcher consuming the source — the launcher reads the file and leaves it exactly where it was. Option 3 drags in the jar tool, which runs only when you call it; no archive appears on its own.',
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
          'Right: the pinned semicolon law — deleting one semicolon from the banner statement yields exactly one compile-time error, and the diagnostic points at the next line, because the parser treats the line break as ordinary whitespace and only notices the missing terminator when the closing brace of line 4 arrives. Option 0 invents a compiler that heals code: terminators are never inserted for you. Option 1 overcounts — the braces are untouched and still balanced, two open and two close, so one deletion cannot produce two errors. Option 3 confuses compile time with run time: the program never starts, so a launch-time refusal such as NoClassDefFoundError cannot appear. Option 4 expects output from a program that never compiled: a failed compile produces no banner at all.',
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
          'Right: static means the method belongs to the class itself rather than to any instance, so the launcher can load the class and call main without constructing an object first — no object exists, and none is needed. Option 1 reverses the neighbouring keyword: public, not private, is the clause that opens the door to the outside caller. Option 2 contradicts void — main hands nothing back to the JVM, and static has no say in return values. Option 3 confuses clauses with laws: the file-name law binds the public class name to the file name and is entirely independent of static. Option 4 invents a speed story — javac produces bytecode, never machine code, and speed comes from the just-in-time tiers inside the JVM at run time.',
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
          'Right: the pinned reach of the command line — the words typed after the class name arrive in main’s String array, so the single trailing word lands in args[0] as the exact string "kalsubai" and the count lands in args.length as 1. Option 0 overcounts by including the class name: WelcomeStc names the class to run and is never passed to the program. Option 1 overcounts worse: java, the launcher’s own name, is not part of the program’s view either. Option 2 contradicts the count: a word that arrives is counted, so one word means args.length is 1, not 0. Option 4 is the case trap: the argument is delivered exactly as typed, lowercase k included — nothing capitalises it on the way in.',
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
          'Right: the pinned case law — welcomestc and WelcomeStc are different names, because case is part of a class’s name. The JVM searches the classpath, here the current directory, finds no class named welcomestc, and refuses the launch with the NoClassDefFoundError family. Option 0 claims case-insensitivity, which is exactly backwards: the launcher matches class names letter by letter. Option 1 gives the launcher a job it does not have: compiling is javac’s work, and no recompilation is triggered by a launch. Option 3 summons a compile-time diagnostic where no compilation is happening — the source is not being read at launch time. Option 4 expects output from a class the machine never found: nothing prints, not even a warning banner.',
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
              'Hence the banner carries 40 characters, and because println prints and then terminates the line, they occupy exactly 1 line of output: 1 statement, 1 output line.',
            ],
            answer: '40 characters, occupying exactly 1 line of output.',
          },
          {
            q: 'Asha saves the working program into a file named welcomestc.java and calls javac welcomestc.java. What does the compiler do, and why? Then state the fix.',
            solution: [
              'Take the file-name law: a public class must live in a file whose name matches the class name exactly, case included.',
              'So, the file welcomestc.java and the class WelcomeStc do not match — on every mainstream operating system those are two different file names, because file naming is case-sensitive.',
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
              'Take the two-command walk first: javac WelcomeStc.java runs before anything else, so the compiler writes WelcomeStc.class beside the source, and then java WelcomeStc runs it.',
              'So, after Bala’s walk the directory holds exactly two files: WelcomeStc.java and WelcomeStc.class — the class plate stays on disk even after the run ends.',
              'Now, take the single-file launch: Esha types java WelcomeStc.java, and the launcher compiles the source in memory and runs it at once.',
              'So, after Esha’s launch the directory still holds exactly one file — WelcomeStc.java — because no .class file is left; the compile never touched the disk.',
              'Check the release: the single-file launch arrived with Java 11, on the long-term-support line 8, 11, 17, 21, 25 — and the club year 2026 runs on Java 25, the current LTS.',
              'Hence both paths print the same 40-character banner, and they differ by exactly one artifact: the .class file on disk.',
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
              'Take the pinned witness first: java WelcomeStc kalsubai passes exactly one trailing word, so main sees args[0] as the string "kalsubai" and args.length as 1.',
              'So, the rule under the witness: every word typed after the class name, in order, becomes one entry of the String array, and the count of entries is args.length.',
              'Now, extend one step: Divya’s command carries two trailing words — kalsubai, then rajgad.',
              'Check the assignment in order: the first word lands in args[0] as "kalsubai", and the second lands in args[1] as "rajgad".',
              'Hence args.length is 2, args[0] is "kalsubai" and args[1] is "rajgad" — and nothing from the command itself, neither java nor WelcomeStc, is ever counted.',
            ],
            answer: 'args[0] "kalsubai", args[1] "rajgad", args.length 2.',
          },
          {
            q: 'Six tools, six jobs. Name each tool of the JDK bench with its one-line job, say which two are on today’s walk — and explain why the compiler and the launcher must be two separate programs at all.',
            solution: [
              'Take the census of six: javac, java, javadoc, jar, jshell and jdb.',
              'So, the jobs: javac is the compiler, source to bytecode; java is the launcher, spinning one JVM instance that loads the main class and calls main; javadoc generates HTML reference pages from source comments; jar packages class files into one archive; jshell is the read-evaluate-print loop, added in Java 9; jdb is the debugger.',
              'Now, today’s walk uses exactly two: javac to turn WelcomeStc.java into WelcomeStc.class, then java to spin the machine and print the banner.',
              'Check why two programs: the platform’s contract has two sides — the compiler promises only bytecode, and the JVM promises to run any valid class file — so each side owns its own tool, and the machine that runs the class file never needs the source.',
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
              'Now, trace the parser: it reads the println call on line 3, and the end of the line means nothing to it — a line break is only whitespace, so it keeps reading for the statement’s terminator.',
              'Check where it stops: the next token is the closing brace of main on line 4, and only there does the parser discover that no semicolon ever arrived.',
              'Hence the caret sits under that brace — one error, one honest pointer at the moment of discovery — and the fix is to restore the semicolon at the end of line 3.',
            ],
            answer: 'Exactly 1 error — the missing-semicolon diagnostic — with the caret on line 4, the next line.',
          },
          {
            q: 'The scratchpad. Bala wants to check the string plus on strings without writing a class, so he opens the REPL, evaluates 2 + 2, then evaluates the concatenation "Kalsubai" + " trail", and closes the session. Write the session as it runs, and state what each part shows.',
            solution: [
              'Take the tool: jshell, the read-evaluate-print loop that Java 9 added — no class shell, no main, no semicolons needed.',
              'So, open the terminal and start it; the greeting appears, and the prompt waits for an expression.',
              'Now, type 2 + 2 at the prompt: jshell evaluates it and prints 4 — the pinned REPL witness — naming the result with a numbered variable so it can be reused.',
              'Check the sanctioned overload: type the concatenation "Kalsubai" + " trail", and the answer is "Kalsubai trail" — the one operator Java lets you overload, on strings, exactly as lesson 1.2 pinned.',
              'Hence close the session with /exit — and note what never appeared anywhere in it: public, static, void, or a file name.',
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

