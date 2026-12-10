import type { Block } from '../../../src/data/library/types'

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
