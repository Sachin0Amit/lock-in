import type { Block } from '../../../src/data/library/types'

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
