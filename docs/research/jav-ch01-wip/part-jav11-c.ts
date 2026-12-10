import type { Block } from '../../../src/data/library/types'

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
    text: 'A JVM at work is not a single act but a bench of services, and the bench’s census is pinned at five: class loading plus verification, garbage collection, just-in-time compilation, thread scheduling, and security. You have already queued at the first window as the contract’s machinery; the other four are what the JVM is doing while your code runs, whether or not you asked. Walk the bench window by window. For each service, one paragraph says what the JVM does for the club’s program — and names the theory owner, because in every case the theory belongs to the Operating Systems book, and this book owns only the exercise of it.',
  },
  {
    kind: 'figure',
    caption: 'The JVM as a bench of five service windows. Window 1 — class loading + verification: the delegation walk and the four passes before the first instruction. Window 2 — garbage collection: abandoned records reclaimed, no free calls. Window 3 — JIT compilation, with the three-tier ladder inside, interpreter → C1 → C2, hot methods promoted. Window 4 — thread scheduling: many Java threads onto few cores. Window 5 — security: verified bytecode, loader walls, permission checks. Each window carries a dashed tag naming the Operating Systems book as the theory owner.',
    svg: jav11BenchSvg(),
  },
  {
    kind: 'para',
    text: 'Window one, class loading and verification, is the contract made visible. The loader’s delegation walk finds and links every class the program names — and the census card names more than itself before it prints anything: through the walk of Illustration 1 it touches String, System and PrintStream from the platform, each found by a parent loader, each gated by the same four passes as the club’s own class. The theory owner is the Operating Systems book: its process material owns what a loader is and what linking means, and the JVM does not reinvent that theory — it exercises it, in its own house, on its own file format.',
  },
  {
    kind: 'para',
    text: 'Window two is garbage collection. Every object the program creates lives on the heap — the JVM’s managed memory — and when nothing references an object any more, the object is garbage, and the collector reclaims its space automatically. The ledger picture: over the 2026 season the club’s booking program builds 12 trip records, and when a trip is cancelled and its record is dropped, no member writes a line to free it — the collector notices the abandonment and sweeps. The theory owner is Operating Systems again, whose memory material owns allocation and reclamation. The honest price column — collectors charge pauses, and the C comparison that makes automatic reclamation a bet worth pricing — is lesson 1.2’s ledger, walked there with two columns.',
  },
  {
    kind: 'para',
    text: 'Window three is just-in-time compilation, and it has a ladder inside. Tier zero is the interpreter — the executor of Illustration 1’s walk, fetching bytecode instructions one at a time and doing what they say. Interpretation is correct and slow, so the JVM watches. A method that runs hot — a booking loop that processes every trip of a season, not a banner that prints once — is promoted: first to C1, a fast, conservative compiler, and then, if the heat persists, to C2, the deep optimiser. Three tiers, promotions upward, hot methods the currency. This window is also where the platform’s performance claim honestly lives: a compiler that watches running code knows things a compile-time compiler cannot — it can see which methods stay hot, and it can inline a call it observes is never overridden, undoing that optimisation later if a new class arrives. And the theory owner is, once more, the OS book: the JIT’s compiler threads are themselves threads the operating system schedules.',
  },
  {
    kind: 'para',
    text: 'Window four is thread scheduling. Java exposes threads — independent flows of execution inside one program — in the language and in its library, and a JVM typically maps many Java threads onto the few cores the operating system grants the process, coordinating who runs when. The club’s booking counter is the standing preview: two members confirming the same tent allocation from two phones is exactly the race this service makes possible, and chapter 7 prices it in full. But the algorithm that chooses which thread runs on which core is not this book’s to teach: CPU scheduling is Operating Systems ground, cross-referenced there and exercised here. The JVM is a heavy, permanent client of the OS scheduler; it is never a replacement for it.',
  },
  {
    kind: 'para',
    text: 'Window five is security — the bench’s police, built entirely from walls this lesson has already raised. Bytecode the verifier has certified cannot jump mid-instruction, forge a type, or overflow the operand stack; the loader hierarchy means application code cannot quietly replace the platform’s own classes; and file or network access goes through the platform’s permission checks, not around them. The classic moves of hostile code — overrunning the runtime stack, corrupting memory outside its process space, reading or writing files without permission — are exactly the moves these walls close. Honest history keeps the census clean: the browser-sandbox era that first made these checks famous died with the browser plug-ins, and lesson 1.2 walks that history — but the in-JVM checks themselves stayed, and they are what the fifth window still staffs.',
  },
  {
    kind: 'para',
    text: 'Read the banner’s walk once more, now as a bench customer. The loader found and linked the classes; the verifier passed the file through its gate; the interpreter — tier zero — fetched getstatic, then ldc, then invokevirtual, pushing and popping the operand stack exactly as Illustration 1 traced; the printed line went out through platform code that was itself loaded, verified and, by then, compiled. Nothing in that sentence required a second program, a superuser, or any ceremony at all. That is the platform’s quietest promise: the machinery is there before you ask for it, and it is the same machinery on every machine.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'What the exams pin from this seat',
    text: 'The platform census is standing exam ground on every register this book serves. The AP CS A course asks less about the JVM’s interior than about the compile–run distinction — what javac produces, what java consumes — and that distinction anchors its unit on program building. The OCA/OCP registers go further: the roles of compiler, bytecode and JVM, the magic number, architecture neutrality, and the services census appear as pinned facts, and role questions — which party checks what, and when — are routine. Predict-the-output questions begin in chapter 2 with types and operators; find-the-bug questions land later, at equality and concurrency. Know the census cold: three parties, four magic bytes, five services, three tiers.',
  },
  {
    kind: 'heading',
    text: 'A program, not magic',
  },
  {
    kind: 'para',
    text: 'Strip the reverence and say plainly what the JVM is: a program. A large, careful, ordinary program, installed per machine like any other, written by engineers who eat and sleep. Its promise is kept by doing work — parse the file, check the bytes, link the classes, interpret the instructions, compile the hot paths, schedule the threads, collect the garbage, police the walls — and every one of those verbs costs something somewhere. That is the honest shape of the contract: not magic, but an engineering ledger with entries on both sides. Write once, run anywhere is true the way a bridge is true — because somebody paid for it, and keeps paying, every run.',
  },
  {
    kind: 'para',
    text: 'Where the chapter goes next. The contract had to be bought, and the buyers left a ledger: the design bets — the removals from C++, the collector, the interfaces, the checked exceptions — are lesson 1.2’s price list, walked bet by bet with two columns each, problem solved and price charged. Your first program through the real toolchain — every file-name law, every diagnostic, the six-tool census — is lesson 1.3’s walk, and the unit review redraws the whole map from memory. Beyond this chapter waits chapter 2 and the language proper: types with fixed sizes and honest two-worlds behaviour — where the digital-logic book’s two-worlds honesty echoes in every primitive — operators, control flow, strings, arrays. That is the ground the AP CS A course builds on, and the doorstep to everything else in this book.',
  },
  {
    kind: 'para',
    text: 'Carry away the census, because the rest of the book assumes it without repeating it. One banner, 40 characters. One compile, one class file, one output line. Four magic bytes, 0xCAFEBABE, checked before anything else in the file is trusted. Two promises: the compiler’s — bytecode only — and the JVM’s — any valid class file runs. Three machines, Linux x64, Windows x64 and Linux ARM, and one identical output across all three. Five runtime services. Three JIT tiers, hot methods climbing. And one operand stack that never, in the banner walk, holds more than two values.',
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
        explain: 'java is the launcher, and the launcher’s whole job is the doorway: spin up one JVM instance, hand it the main class WelcomeStc, and have the JVM call main — that is option 3, the pinned wording. Option 0 confuses the launcher with the compiler: javac already produced the class file, and nothing recompiles it at run time. Option 1 invents a disk artifact: the JIT does translate bytecode into machine code, but in memory, during the run — nothing machine-specific is ever written back. Option 2 is the source-interpretation misconception: the launcher never reads the .java file at all. Option 4 swaps the parties’ duties: it is the JVM’s verifier that checks the class file’s bytes, not the compiler re-checking source at launch time.',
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
        explain: 'Option 4 states the pinned census: the JVM specification fixes 0xCAFEBABE as the first four bytes of every class file, and the file’s executable content is bytecode — the JVM’s stack-oriented instruction set — with zero bytes of any processor’s machine code in it. Option 0 fails because machine code is exactly what the file must not contain if one file is to run on three architectures. Option 1 fails because the class file carries no source and the launcher never recompiles: the compiled bytes travel alone. Option 2 fails because a copy is a copy — the same bytes run unchanged on Linux x64, Windows x64 and Linux ARM. Option 3 fails because the instructions live in the file: the getstatic, ldc, invokevirtual trio is right there in the bytecode, and javac keeps nothing back.',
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
        explain: 'The contract’s timing clause pins it: the verifier checks the file before the first instruction executes, and pass 4’s dataflow analysis proves the whole method’s future before the interpreter fetches instruction zero — that is why option 0 is right. Option 1 inverts the design: there is no learning run, and skipping checks on later runs would reopen exactly the attack surface the verifier exists to close. Option 2 ties verification to an optional profile, but the gate is unconditional for every loaded class. Option 3 misunderstands portability: each JVM verifies the bytes itself, whatever any other machine concluded. Option 4 trusts a party the contract deliberately does not trust: the labour is divided — javac checks source, the JVM checks bytes — precisely because a class file may come from anywhere.',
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
        explain: 'The pinned tier census is three rungs: tier zero, the interpreter; then C1, the fast, conservative compiler; then C2, the deep optimiser — and what climbs is a hot method, promoted tier by tier, which makes option 2 correct. Option 0 stands the ladder upside down: promotion goes up from interpreter to C1 to C2, and the pinned census describes promotions, not demotions. Option 1 describes the compile–run pipeline of lesson 1.1’s second section, not the JIT ladder, and the ladder’s work happens at run time, not compile time. Option 3 confuses services: the verifier gates code and the collector reclaims memory, but neither is a compilation tier. Option 4 invents a third compiler and inverts the cold start: every method, cold or hot, begins interpreted, in tier zero.',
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
        explain: 'The write-once census is pinned: one compile, one class file whose bytes name no processor, and the same bytes running on Linux x64, Windows x64 and Linux ARM — three runs, one identical 40-character output — so option 1 is right, and its second clause names the mechanism: architecture neutrality is affordable because each JVM’s JIT translates the bytecode into that machine’s own instructions in memory during the run. Option 0 fails on the pinned census: no recompilation happens, and no compiler is ever installed on the visiting machines. Option 2 fails because the banner’s 40 characters print identically, character for character, on every machine — that is the contract, not a hope. Option 3 contradicts the file’s neutrality: the class file is never rewritten. Option 4 misreads the magic number: 0xCAFEBABE is the platform-wide signature of a class file, fixed by the JVM specification for every operating system.',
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
            q: 'The 2026 season ledger records 12 trips over the club’s 3 trails, and the heights file lists Kalsubai at 1,646 m and Rajgad at 1,318 m, with Harishchandragad at 1,422 m between them. (a) What is the spread between the club’s highest and lowest trails? (b) What is the honest mean number of trips per trail, and why does the club call it a first pin rather than a prophecy about rosters?',
            solution: [
              'Take the three pinned elevations in order: Kalsubai at 1,646 m — the highest point the club touches — Harishchandragad at 1,422 m, and Rajgad at 1,318 m, the lowest of the three.',
              'So, the spread between highest and lowest is $1{,}646 - 1{,}318 = 328$ m — the vertical census of the club’s trail set, with Harishchandragad’s 1,422 m sitting inside it.',
              'Now, the season mean: 12 trips shared over 3 trails gives $12 \\div 3 = 4$ trips per trail — an exactly even average.',
              'Check the honesty clause: an even mean is what the arithmetic says, not what the world says, because real rosters are not even — the club records the mean as a first pin, a number to revise, not a law.',
              'Hence: spread 328 m, mean 4 trips per trail — both numbers pinned, and both one step from the ledger that produced them.',
            ],
            answer: 'Spread $328$ m; honest mean $4$ trips per trail — an exactly even average the ledger records as a first pin, not a prophecy.',
          },
          {
            q: 'Name the three parties of the JVM’s contract and state each party’s single promise. Which party actually executes the banner statement — and inside which of the two commands?',
            solution: [
              'Take the three parties in walk order: the compiler (javac), the class file (WelcomeStc.class), and the Java Virtual Machine.',
              'So, the compiler’s promise is the narrowest: from conforming source it emits bytecode — and nothing else; no machine code, no operating system’s dialect, no processor’s instructions.',
              'Now, the class file is the courier rather than a promiser: it carries the bytecode, its constant pool, and its four header bytes (CA FE BA BE) from the compiler’s side to the JVM’s side, unchanged.',
              'Check the JVM’s promise: it runs any valid class file, verifying the file before the first instruction executes — and it is therefore the JVM, never javac, that executes the banner statement.',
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
            q: 'For the banner statement, javap -c shows the trio getstatic, ldc, invokevirtual followed by a closing return. Trace the operand stack through the trio: what does each instruction push or pop, and what is the stack’s maximum depth during the walk?',
            solution: [
              'Take the trio in stream order, each with its stack effect: getstatic fetches a field, ldc loads a constant, invokevirtual calls a method.',
              'So, getstatic reads the field System.out — a PrintStream object, the receiver of the call to come — and pushes it: the stack holds one value.',
              'Now, ldc lifts the 40-character banner string from the class file’s constant pool and pushes it on top of the receiver: the stack holds two values, receiver below, argument above.',
              'Check the call: invokevirtual pops both — the argument and the receiver — and hands them to println, which prints the banner, terminates the line, and returns void, pushing nothing back; the stack is empty before return runs.',
              'Hence the maximum depth is 2 values, reached between ldc and invokevirtual — the walk touches the stack three times and never holds more than two values at once.',
            ],
            answer: 'getstatic pushes the receiver; ldc pushes the banner constant; invokevirtual pops both and println returns void — maximum stack depth 2.',
            figures: [
              {
                caption: 'The operand stack in three snapshots: after getstatic, one value (the PrintStream receiver); after ldc, two values (receiver below, banner constant above); at invokevirtual, both popped, the line printed, the stack empty.',
                svg: jav11StackSvg(),
              },
            ],
          },
          {
            q: 'The club compiles WelcomeStc once on Asha’s Linux x64 laptop and copies the class file — the same bytes — to Bala’s Windows x64 desktop and Chetan’s Linux ARM handheld. Count the compiles, the class files, the runs, the distinct outputs, and the bytes of machine code in the file. Where does each machine’s machine code come from?',
            solution: [
              'Take the census as pinned: one source file, one run of javac, one class file — WelcomeStc.class — produced on Asha’s machine.',
              'So, the copies are copies: the same bytes on three machines means one class file in three physical places, identical to the byte, with zero recompiles — Bala and Chetan never run javac at all.',
              'Now, the runs: each machine executes java WelcomeStc — three launchers, three JVM instances, three runs of the same verified bytes.',
              'Check the outputs side by side: three terminals, three lines reading Sahyadri Trek Club - 5 members, 3 trails — 40 characters each, identical character for character — so 3 runs yield 1 identical output.',
              'Hence the machine-code census: the file contains 0 bytes of machine code — that is architecture neutrality — and each machine’s code is supplied by its own JVM’s JIT, in memory, during the run: x86-64 code on Asha’s and Bala’s machines, ARM code on Chetan’s.',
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
              'Take the contract’s timing clause first, because it fixes the whole frame: the verifier checks a class file before the first instruction executes — so every checking event precedes the first fetch.',
              'So, the earliest event is (ii): the file’s first four bytes — CA FE BA BE, the magic number 0xCAFEBABE — are checked by the file-shape pass before anything else in the file is trusted.',
              'Now, order the gate work: the delegation walk (iv) brings in WelcomeStc and the platform classes it names — String, System, PrintStream — and the verifier’s passes (iii), ending in the dataflow proof, certify the class; these two are neighbours in one loading-and-verifying phase, and both finish while instruction zero is still waiting.',
              'Check the execution boundary: only then does (i) happen — the interpreter, tier zero, fetches instruction zero, the getstatic of Illustration 1 — and the walk runs to its close, printing the banner, (v).',
              'Hence the honest order is (ii), then the (iv)-and-(iii) gate phase, then (i), then (v); and a file that fails any pass never reaches tier zero — the class never runs at all.',
            ],
            answer: '(ii) magic bytes first; then the loading-and-verifying gate phase — (iv) resolving, (iii) certifying; then (i) the first fetch; then (v) the banner. A failing file never runs.',
            figures: [
              {
                caption: 'The verifier’s gate: the class file arrives, passes four ordered checks — file shape with the magic number 0xCAFEBABE, pool and hierarchy, each method’s bytecode structure, dataflow — and only then does the first instruction execute in tier 0; a failing file never reaches tier zero.',
                svg: jav11VerifySvg(),
              },
            ],
          },
          {
            q: 'The club upgrades the program to print two banner lines — the members line and a new trails line — using two println statements in main. (a) What does javap -c now show, in instructions? (b) What is the operand stack’s maximum depth? (c) Which JIT tier executes both statements in a program that runs once, and why?',
            solution: [
              'Take the pattern from Illustration 1: each println statement compiles to the same trio — getstatic, ldc, invokevirtual — because the statement shape is identical; only the constant differs.',
              'So, two statements give two trios — getstatic, ldc, invokevirtual, getstatic, ldc, invokevirtual — and main still closes with exactly one return: $3 + 3 + 1 = 7$ instructions in all.',
              'Now, the stack: each trio runs its own push–push–pop cycle, and because invokevirtual empties the stack before the next getstatic pushes, the maximum depth is still 2 — the second statement begins on an empty stack, exactly as the first did.',
              'Check the tier census: the JIT ladder is interpreter → C1 → C2, promotions earned by heat, and a program that prints two lines and exits never runs any method hot — two executions are not heat.',
              'Hence: (a) 7 instructions, two trios plus one return; (b) maximum stack depth 2; (c) tier zero, the interpreter, executes both statements — promotion is earned by frequency, and a run-once banner never earns it.',
            ],
            answer: '(a) 7 instructions — two getstatic/ldc/invokevirtual trios plus one return; (b) maximum operand-stack depth 2; (c) tier 0, the interpreter — a run-once program never gets hot enough to climb to C1 or C2.',
          },
        ],
      },
    ],
  },
]
