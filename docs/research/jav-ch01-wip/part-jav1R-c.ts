import type { Block } from '../../../src/data/library/types'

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
    text: 'The proof of ownership is mixed retrieval: questions that shuffle the three content seats so that no cue tells you which lesson holds the answer. The five checks below are one-mark depth, exactly as the registers ask them. The three sets after them climb the house ladder: L1 to identify and recite, L2 to apply the censuses to concrete artefacts and failures, L3 to synthesize and argue. Work them closed-book, in one sitting if you can; the solutions are step chains in the house manner — Take, So, Now, Check, Hence — so that after your own attempt you can compare moves, not just answers.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A one-mark census item asks what the JVM does for a running program. What is the pinned count of runtime services, and what are they?',
        options: [
          '3 — class loading, verification, and JIT compilation, with the rest left to the operating system',
          '4 — class loading + verification, garbage collection, JIT compilation, and security',
          '5 — class loading + verification, garbage collection, JIT compilation, thread scheduling, security',
          '6 — the five services plus the compiler javac, which watches every run',
          '11 — the buzzword census of the 1995 white paper',
        ],
        answer: 2,
        explain: 'The pinned census is 5: class loading + verification, garbage collection, JIT compilation, thread scheduling, security — one bench, five windows. Option 0 keeps only the loading trio and quietly drops garbage collection, thread scheduling and security. Option 1 has the right shape but omits thread scheduling, a real service the booking-counter preview of ch.7 depends on. Option 3 drags javac onto the bench, but the compiler has finished before any service starts — javac is a tool, never a runtime service. Option 4 confuses the services census with the 11-buzzword design census of the 1995 Sun white paper: buzzwords are goals, not machinery.',
      },
      {
        q: 'The club runs javac WelcomeStc.java on Asha’s laptop. What exactly appears in the working directory?',
        options: [
          'One new file, WelcomeStc.class — a plate of JVM bytecode, carrying no machine code',
          'An executable with machine code for Asha’s processor, ready to double-click',
          'The banner Sahyadri Trek Club - 5 members, 3 trails, printed in the terminal',
          'Three class files, one each for Linux x64, Windows x64 and Linux ARM',
          'Nothing at all — javac only checks the file; the class file appears when java runs',
        ],
        answer: 0,
        explain: 'The pinned walk is 1 source → 1 class file → 1 output line: javac writes exactly WelcomeStc.class, and nothing else, before any run happens. Option 1 is the native-compiler picture the unit explicitly rejects — the class file carries no machine code, which is the whole architecture-neutral bet. Option 2 confuses compiling with running: the banner appears only when the launcher loads the class and calls main. Option 3 inverts write-once-run-anywhere — the SAME one class file serves all three machines, 3 runs, 1 identical output, which is the point of the bet. Option 4 denies the artefact entirely: the class file is real, persistent and portable.',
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
        explain: 'The removal ledger holds exactly 6: pointers, operator overloading, unsigned types, goto, header files, malloc/free — header files among them because the class is the unit and the package the boundary. Options 0, 1 and 2 are the three platform additions — the GC, interfaces, checked exceptions — priced in the opposite direction: things Java added, not removed. Option 3 is the one sanctioned exception that survived the overloading ban, "Kalsubai" + " trail" → "Kalsubai trail" — and an exception is precisely not a removal.',
      },
      {
        q: 'Chetan deletes the single semicolon at the end of the banner’s println statement and recompiles. What does javac report?',
        options: [
          'Exactly one error, and the caret points at the line the semicolon was removed from',
          'Exactly two errors — one for the missing semicolon, one for the unbalanced braces that follow',
          'No error — the compiler inserts missing semicolons in simple statements',
          'Exactly one compile-time error, and the diagnostic points at the NEXT line',
          'No compile-time error — the break surfaces at launch as a NoClassDefFoundError',
        ],
        answer: 3,
        explain: 'The semicolon law is pinned exactly: deleting 1 semicolon yields exactly 1 compile-time error — error: ’;’ expected — and the diagnostic points at the NEXT line, because the compiler can only notice the missing terminator when the following tokens prove the statement never ended. Option 0 has the count right but the line wrong, which is the very trap the law exists to teach. Option 1 invents a second error: the braces are still balanced, and one missing terminator costs exactly one diagnostic. Option 2 describes a courtesy Java never offers — javac inserts nothing. Option 4 misfiles the phase: NoClassDefFoundError is the runtime classpath miss from java welcomestc, a break the compiler never sees.',
      },
      {
        q: 'The club year is 2026 and the club standardizes on one JDK. Which release, and on what cadence did it arrive?',
        options: [
          'Java 21 — the LTS line stops there, with yearly releases since 2018',
          'Java 17 — the LTS line stops there, with a release every two years',
          'Java 25 (September 2025) — the current LTS, on a six-month cadence held since 2018',
          'Java 11 — the current LTS, with the six-month cadence starting at Java 9 in 2017',
          'Java 8 — the current LTS, with the six-month cadence arriving only in 2018',
        ],
        answer: 2,
        explain: 'The LTS line is 8, 11, 17, 21, 25 — every third release designated long-term support — and the cadence is a release every six months since 2018, March and September; Java 25 (September 2025) is the current LTS as the club year 2026 runs. Options 0 and 1 stop the line early: 21 and 17 are stops on the line, not the last one, and yearly or biennial releases were the old world. Option 3 has the rhythm right but the start wrong — 2018, not 2017, since Java 9 in 2017 was the module-system break — and names the wrong current LTS. Option 4 names the line’s first stop, an LTS still famed for survival but not the current one.',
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
            q: 'Recite the JVM’s five runtime services, and attach each to the part of the unit’s map that most directly exercises it.',
            solution: [
              'Take the services census as pinned: class loading + verification, garbage collection, JIT compilation, thread scheduling, security — five, no more and no fewer.',
              'So, class loading + verification walks with the class loader and the verifier, the two stations that meet WelcomeStc.class before a single instruction runs — the loader brings the file in, the verifier checks it.',
              'Now, garbage collection is the GC station — the collector that reclaimed the club ledger’s 3 abandoned trip records out of 12 with zero free calls from the program.',
              'So, JIT compilation is the JIT station with its 3-tier ladder, interpreter → C1 → C2, promoting the hot methods and translating per machine.',
              'Check the last two: thread scheduling and security are whole-pipeline services with no single station — the map draws them as the bench the stations sit on, which is why the booking-counter race of ch.7 leans on scheduling.',
              'Hence the filing: five services named, every one the JVM’s work and none of them javac’s — the compiler has finished before any service begins.',
            ],
            answer: '5 services: class loading + verification (the verifier, the class loader), garbage collection (the GC), JIT compilation (the JIT, 3 tiers: interpreter → C1 → C2), thread scheduling, security.',
          },
          {
            q: 'Bala’s revision card says the 1995 white paper listed 10 buzzwords, that Java removed 5 features from C++, and that it added 4. Correct all three numbers and recite the censuses.',
            solution: [
              'Take the card’s three claims one at a time — each is off by one in a different direction.',
              'So, the white-paper census is 11 buzzwords in the Horstmann order: Simple, Object-Oriented, Distributed, Robust, Secure, Architecture-Neutral, Portable, Interpreted, High-Performance, Multithreaded, Dynamic — Simple first, Architecture-Neutral sixth, Dynamic eleventh.',
              'Now, the removal ledger holds 6, not 5: pointers, operator overloading, unsigned types, goto, header files, malloc/free — each priced against C++.',
              'So, the additions are 3, not 4: the garbage collector, interfaces, checked exceptions.',
              'Check the arithmetic the card should have carried: 6 removals + 3 additions = 9 priced bets on the simple-and-platform ledger, beneath the 11-goal design census.',
              'Hence the corrected card: 11 buzzwords · 6 removals · 3 additions.',
            ],
            answer: '11 buzzwords (Simple first, Architecture-Neutral sixth, Dynamic eleventh) · 6 removals (pointers, operator overloading, unsigned types, goto, header files, malloc/free) · 3 additions (the GC, interfaces, checked exceptions).',
          },
          {
            q: 'Match each of the six tools — javac, java, javadoc, jar, jshell, jdb — to its one-line job, and name the two the two-command walk uses.',
            solution: [
              'Take the tools in the census order: javac the compiler, java the launcher, javadoc the doc generator, jar the packager, jshell the REPL, jdb the debugger.',
              'So, javac turns source into bytecode — javac WelcomeStc.java produces the one class file — while java spins one JVM instance, loads the main class and calls main.',
              'Now, javadoc generates the documentation from source, jar packages classes into archives, jshell is the read-eval-print loop (Java 9+ — 2 + 2 evaluates to 4, /exit closes the session, no class shell needed), and jdb is the debugger.',
              'Check which two the two-command walk uses: javac WelcomeStc.java, then java WelcomeStc — the compiler and the launcher, tools 1 and 2 of the 6.',
              'Hence the bench: six workstations, two of them the everyday walk.',
            ],
            answer: 'javac compiles · java launches · javadoc documents · jar packages · jshell reads-evaluates-prints (2 + 2 → 4, /exit) · jdb debugs; the walk uses javac then java.',
          },
          {
            q: 'Price the banner program’s census — the smallest honest Java program — and the banner it prints.',
            solution: [
              'Take the program exactly as seat 1.3 wrote it: one class WelcomeStc, one method main, one statement System.out.println.',
              'So, the census: 1 class, 1 method, 1 statement.',
              'Now, the statement prints AND terminates the line — 1 statement, 1 line of output — and the line is the banner Sahyadri Trek Club - 5 members, 3 trails, exactly 40 characters.',
              'Check the banner’s own census honestly: 5 members (Asha, Bala, Chetan, Divya, Esha) and 3 trails (Kalsubai 1,646 m, Harishchandragad 1,422 m, Rajgad 1,318 m) — the club founded 2016, walking the club year 2026 with 12 trips logged, the even average 4 per trail.',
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
            q: 'Divya runs java WelcomeStc.java on a Java 25 JDK; Chetan runs the two-command walk, javac WelcomeStc.java then java WelcomeStc, in another directory. Both see the banner. What differs on the two disks afterwards?',
            solution: [
              'Take Chetan’s walk first: javac WelcomeStc.java writes exactly one new file, WelcomeStc.class, into the directory, and java WelcomeStc then runs that file — after the banner, the class plate is still on disk.',
              'So, Divya’s single-file launch (Java 11+) compiles in memory and runs — no .class file is left in her directory.',
              'Now, check what each command names: Divya’s java needs the SOURCE file’s name with its .java extension; Chetan’s java needs the CLASS name without any extension, because the launcher loads a class, not a file.',
              'Check the deeper fact both walks share: the banner is identical either way — 40 characters, one line, Sahyadri Trek Club - 5 members, 3 trails.',
              'Hence the disk difference: Chetan’s directory holds WelcomeStc.java and WelcomeStc.class; Divya’s holds only WelcomeStc.java.',
            ],
            answer: 'The two-command walk leaves WelcomeStc.class on disk; the single-file launch (Java 11+) compiles in memory and leaves no class file in the directory.',
          },
          {
            q: 'Three breaks, three diagnostics: (a) Esha deletes the semicolon from the println statement; (b) Asha saves the public class WelcomeStc inside welcomestc.java; (c) Bala types java welcomestc with a correct WelcomeStc.class in the directory. Read each diagnostic like a sentence.',
            solution: [
              'Take break (a) first: deleting 1 semicolon yields exactly 1 compile-time error — error: ’;’ expected — and the diagnostic points at the NEXT line, because the compiler only discovers the missing terminator when the next line’s tokens prove the statement never ended.',
              'So, break (b) is the file-name law: welcomestc.java is a DIFFERENT file name on every mainstream OS, and the public class WelcomeStc inside it refuses to compile — the class name and the file name must match exactly, case included.',
              'Now, break (c) changes the phase: the program compiled fine, so the break is at launch — java welcomestc asks the JVM for a class named welcomestc, which does not exist, and the JVM answers NoClassDefFoundError, the classpath miss priced.',
              'Check the phase split: (a) and (b) are compile-time refusals, so no class file is ever produced; (c) is a runtime failure — the class file exists, but the name typed does not match it.',
              'Hence the three sentences read: (a) one error, next line; (b) name-mismatch refusal; (c) NoClassDefFoundError at launch.',
            ],
            answer: '(a) exactly 1 error, pointing at the NEXT line · (b) the public-class/file-name mismatch refuses to compile · (c) NoClassDefFoundError — the runtime classpath miss.',
            figures: [
              {
                caption: 'The diagnostics read as three cards: the deleted semicolon (compile-time, one error, the NEXT line), the case-flipped file (the name-mismatch refusal), the case-flipped launch (the runtime NoClassDefFoundError).',
                svg: jav1RDiagnosticSvg(),
              },
            ],
          },
          {
            q: 'File these ten duties under the platform or the language: verifying bytecode before the first instruction; banning pointer arithmetic; collecting garbage; demanding a recovery list for checked exceptions; translating bytecode per machine at run time; reserving goto in the grammar; scheduling threads; spinning one JVM instance and calling main; matching the public class name to the file name; allowing many interfaces but one superclass.',
            solution: [
              'Take the divider as the unit drew it: the platform is the JVM — the program that promises to run any valid class file; the language is the grammar and library rules javac enforces.',
              'So, the platform’s column takes five duties: verifying bytecode before the first instruction (the verifier), collecting garbage (the GC service), translating bytecode per machine at run time (the JIT), scheduling threads (the thread-scheduling service), and spinning one JVM instance and calling main (the launcher’s job at the platform’s door).',
              'Now, the language’s column takes the other five: banning pointer arithmetic (a removal), demanding the recovery list for checked exceptions (an addition, enforced by javac), reserving goto in the grammar while never using it (a removal — the word stays reserved, the construct is gone), matching the public class name to the file name (the file-name law), and the one-superclass-many-interfaces rule (the single-inheritance bet).',
              'Check the edge case honestly: the GC is also a language-level promise — the code cannot call free — but the collector itself is platform machinery; the bet is the language’s, the service is the platform’s, and the bets chapter priced exactly that split.',
              'Hence the sort: 5 platform duties, 5 language duties — the divider is the unit’s whole argument in one exercise.',
            ],
            answer: 'Platform: the verifier, the GC, the JIT, thread scheduling, the launcher’s spin-and-call. Language: the pointer ban, checked exceptions’ recovery list, the reserved goto, the file-name law, one superclass + many interfaces.',
            figures: [
              {
                caption: 'The platform-versus-language divider: the JVM’s five services in the left column, the language’s rules — 6 removals, 3 additions, the signature, the file-name law, the String + exception — in the right.',
                svg: jav1RDividerSvg(),
              },
            ],
          },
          {
            q: 'The club copies exactly one artefact — WelcomeStc.class, not the .java — to three machines: Linux x64, Windows x64 and Linux ARM. What does each machine need to print the banner, why does the same file work on all three, and what does the JIT do differently on each?',
            solution: [
              'Take the artefact: WelcomeStc.class is bytecode — the JVM’s instruction set, not any CPU’s — and its first 4 bytes are the magic number 0xCAFEBABE, JVM spec section 4.1, on every machine.',
              'So, each machine needs a JVM: the class file carries no machine code, so no processor can run it bare — the JVM is the program that promises to run any valid class file.',
              'Now, the same bytes work on all three because of architecture-neutrality: nothing in the class file mentions a processor, so the file compiles once and runs anywhere a JVM lives.',
              'So, the JIT differs per machine: on Linux x64 it translates the bytecode toward x64 machine code, on Windows x64 toward x64 code under Windows’ conventions, on Linux ARM toward ARM code — each along the 3-tier ladder, interpreter → C1 → C2, promoting hot methods.',
              'Check the census: 3 machines, 3 JVMs, 1 identical class file → 3 runs, 1 identical output — the 40-character banner on every screen.',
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
            q: 'Walk the unit’s three exam shapes cold, stating the strategy for each: (a) a role question — who checks the class file before the first instruction executes, and who translates it once main runs hot? (b) a signature question — deleting which keyword breaks the promise that no object is needed first? (c) a diagnostic question — which failure produces NoClassDefFoundError: the deleted semicolon, the welcomestc.java save, or the java welcomestc launch?',
            solution: [
              'Take shape (a), the role question: recite one job per agent — the verifier checks the class file before the first instruction executes, and the JIT translates hot methods toward machine code on the 3-tier ladder, interpreter → C1 → C2.',
              'So, shape (b) is the signature: each keyword of public static void main(String[] args) is a priced promise — public: the JVM calls from outside; static: no object needed first; void: nothing returns; String[] args: the command line reaches in. Deleting static breaks the no-object promise — an object would have to exist before main could run, and the launcher builds none.',
              'Now, shape (c) is the diagnostic read: fix the phase first. The deleted semicolon is compile-time (exactly 1 error, pointing at the NEXT line) and the welcomestc.java save is the file-name refusal (also compile-time); only the java welcomestc launch reaches the JVM, and it fails there — the class cannot be found, NoClassDefFoundError, the classpath miss priced.',
              'Check the strategy line for each shape: roles — recite the one job, never the biography; signatures — recite the price, the break follows; diagnostics — phase first, then the file name in the message.',
              'Hence the plate: three shapes, three strategies, all on pinned ground.',
            ],
            answer: '(a) the verifier checks first; the JIT translates hot methods · (b) static · (c) the java welcomestc launch — the other two never reach the JVM.',
            figures: [
              {
                caption: 'The exam-craft plate: the role question (one job per agent — the verifier the answer), the signature question (one price per keyword — static the answer), the diagnostic question (one phase per failure — the launch miss the answer), each with its strategy line.',
                svg: jav1RCraftSvg(),
              },
            ],
          },
          {
            q: 'Price two of the unit’s bets both ways — problem solved and price charged, the honesty ledger’s demand — on club ground: the GC bet on the trip ledger, and the checked-exceptions bet.',
            solution: [
              'Take the GC bet on the club’s ledger: 12 trip records built over the 2026 season, 3 of them abandoned — under C’s manual rule every record would need a matching free call, and 3 forgotten calls would leak.',
              'So, the solved column: the club’s Java program needs NO free calls at all — the collector notices the 3 abandoned records are unreachable and reclaims them, and leaks, dangling pointers and double frees all vanish with the bookkeeping.',
              'Now, the charged column: the collector runs on the JVM’s schedule, not the program’s — pauses while it works, its own overhead on every allocation, and unreachable-but-not-useless objects wait until it decides.',
              'So, the checked-exceptions bet both ways: solved — the compiler demands a recovery list, so a program cannot forget that a file read can fail and ship anyway; charged — ceremony, the try-and-recover scaffolding the compiler insists on, with RuntimeException and Error as the unchecked escape, the debate walked and the verdict waiting at ch.5.',
              'Check the two-column law the unit pinned: every bet has BOTH columns — the ledger’s honesty is the method, applied here to GC and to checked exceptions.',
              'Hence the priced pair: GC solves leaks (zero free calls on 12 records) and charges pauses; checked exceptions solve forgotten recovery and charge ceremony.',
            ],
            answer: 'GC — solves: leaks (the 3 abandoned of 12 records reclaimed, zero free calls); charges: pauses and the collector’s own overhead. Checked exceptions — solve: forgotten recovery; charge: ceremony, with RuntimeException and Error the unchecked escape.',
          },
          {
            q: 'The applet bet died with the browser plug-ins, yet the club still runs Java everywhere in 2026. Separate, with the unit’s censuses, what died from what stayed — and name the platform bets that carried the language from Oak 1991 to Java 25 (September 2025).',
            solution: [
              'Take the historical record: Oak began in 1991 — James Gosling at Sun Microsystems — was renamed Java, and launched at 1995’s SunWorld; the launcher everyone remembers from 1995 was the applet, the program-in-a-browser.',
              'So, what died: the applet bet — the browser plug-ins are gone, and with them that delivery vehicle; the unit’s census keeps this death separate from the platform’s survival.',
              'Now, what stayed: the platform bets — bytecode (the class file with 0xCAFEBABE at its head, run by any JVM), the GC (no manual free calls), and the safety line (the verifier checking before the first instruction) — the very stations the unit’s map walks.',
              'So, trace the through-line the club rides: Java 9 (2017) was the module-system break, then a release every six months since 2018 — March and September — with every third release designated long-term support: 8, 11, 17, 21, 25; Java 25 (September 2025) is the current LTS as the club year 2026 runs.',
              'Check the moral the unit draws: a delivery mechanism is not a platform — the browser door closed and the bytecode contract held, which is why the same WelcomeStc.class still prints its 40 characters on Linux x64, Windows x64 and Linux ARM.',
              'Hence the separation: the applet died; the platform bets — bytecode, GC, safety — stayed, and they carried the language to its current LTS.',
            ],
            answer: 'Died: the applet, the browser plug-in launcher. Stayed: bytecode (0xCAFEBABE), the GC, the verifier’s safety — from Oak 1991 through the 1995 SunWorld launch to Java 25 (September 2025), the current LTS, on the six-month cadence held since 2018.',
          },
        ],
      },
    ],
  },
]
