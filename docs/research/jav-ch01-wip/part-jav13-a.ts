import type { Block } from '../../../src/data/library/types'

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
