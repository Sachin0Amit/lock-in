import type { Block, Lesson } from '../../src/data/library/types'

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

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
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

