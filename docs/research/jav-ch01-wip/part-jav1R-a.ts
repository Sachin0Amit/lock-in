import type { Block } from '../../../src/data/library/types'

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
    text: 'Four seats ago, this book opened with a charter. The Sahyadri Trek Club — founded in 2016, five members strong in the club year 2026: Asha, Bala, Chetan, Divya and Esha — walks three trails in the Sahyadri range: Kalsubai at 1,646 m the highest, Harishchandragad at 1,422 m the middle walk, Rajgad at 1,318 m the lowest, a spread of 328 m between roof and floor. The 2026 season has logged 12 trips over those 3 trails, the honest even average of 4 per trail — a first pin, and a warning that real rosters are rarely so even. The club’s question became the chapter’s question: what must a machine promise so that one program runs everywhere? Unit 1 answered it across four seats — the contract, the bets, the first program, and this review — and the review’s first job is to recite what the other three built, with every number still attached.',
  },
  {
    kind: 'para',
    text: 'A completion review in this house is a compression test, not a highlight reel. The rule the mathematics shelf taught us: if you cannot restate a lesson in one load-bearing sentence — one sentence whose removal collapses the lesson — you do not own it yet. Compression is also exactly what the examination registers reward, because an AP CS A item or an OCA-style question is rarely an essay; it is a count, an ordering, a role, or a one-line diagnostic read delivered fast. So this seat shrinks the unit to its four sentences, then redraws its one map, then drills its three question shapes, and closes with a six-day plan that walks you to the doorstep of ch.2.',
  },
  {
    kind: 'para',
    text: '**Seat 1.1 — The JVM’s Contract** answered with a pipeline and a promise. The pipeline: one source file, WelcomeStc.java, goes through javac — the compiler — and comes out as one class file, WelcomeStc.class, whose first 4 bytes are the magic number 0xCAFEBABE (JVM spec section 4.1) and whose body is bytecode, the JVM’s own instruction set, never machine code for any processor. The launcher java then spins one JVM instance — the Java Virtual Machine, itself a program running on each host — loads the main class, and calls main; before the first instruction executes, the verifier checks the class file, which is the safety line of the contract. The promise has two sides: the compiler promises only bytecode, and the JVM promises to run any valid class file. Priced honestly, the same one class file printed the 40-character banner — Sahyadri Trek Club - 5 members, 3 trails, the single line the program prints — on three machines, Linux x64, Windows x64 and Linux ARM: 3 runs, 1 identical output. The JVM keeps five services — class loading + verification, garbage collection, JIT compilation, thread scheduling, security — and the JIT climbs a 3-tier ladder, interpreter → C1 → C2, promoting hot methods.',
  },
  {
    kind: 'para',
    text: '**Seat 1.2 — The Design Bets Priced** asked why anyone would sign such a contract, and answered with a ledger. The language began as Oak in 1991 — James Gosling at Sun Microsystems — was renamed Java, and launched at 1995’s SunWorld; the 1995 Sun white paper priced the design in 11 buzzwords (Simple first, Architecture-Neutral sixth, Dynamic eleventh, in the Horstmann order). The simple bet removed 6 things from C++ — pointers, operator overloading, unsigned types, goto, header files, malloc/free — and the platform added 3: the garbage collector, interfaces, checked exceptions. Every bet was priced both ways, a problem-solved column and a price-charged column: GC solves leaks — the club ledger’s 12 trip records with 3 abandoned needed zero free calls — and charges pauses; interfaces solve the diamond of state — one superclass, many stateless interfaces — and charge indirection; checked exceptions solve forgotten recovery and charge ceremony, with RuntimeException and Error as the unchecked escape. The applet launcher died with the browser plug-ins, but the platform bets stayed. Since 2018 a release has arrived every six months, March and September; every third release is designated long-term support — the LTS line 8, 11, 17, 21, 25 — and Java 25 (September 2025) is the current LTS as the club year 2026 runs.',
  },
  {
    kind: 'para',
    text: '**Seat 1.3 — The First Program and the Toolchain** made the contract tangible in the smallest honest Java program: 1 class, 1 method, 1 statement, the statement printing one line of 40 characters. The signature public static void main(String[] args) carries four priced keywords: public because the JVM calls from outside the class, static so no object must exist first, void because nothing returns, String[] args so the command line can reach in — java WelcomeStc kalsubai leaves "kalsubai" in args[0] with args.length 1. The file-name law binds the public class WelcomeStc to the file WelcomeStc.java, names matching exactly, case included; welcomestc.java is a different file on every mainstream OS, and a public class inside it refuses to compile. The toolchain census counts 6 tools — javac, java, javadoc, jar, jshell, jdb — and the two-command walk uses the first two: javac WelcomeStc.java writes the class file, java WelcomeStc prints the banner; since Java 11 the single-file launch, java WelcomeStc.java, compiles in memory and leaves no class file in the directory. And when it breaks, the diagnostics read like sentences: delete 1 semicolon and javac reports exactly 1 compile-time error — error: ’;’ expected — pointing at the NEXT line; type java welcomestc and the JVM answers NoClassDefFoundError, the classpath miss priced.',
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
      'The contract: javac compiles source to bytecode — one class file, 0xCAFEBABE at its head, no machine code — and the JVM promises to run any valid class file through its five services, the verifier checking before the first instruction.',
      'The bets: the simple bet removed 6 (pointers, operator overloading, unsigned types, goto, header files, malloc/free) and the platform added 3 (the GC, interfaces, checked exceptions), every bet priced in two columns — problem solved, price charged.',
      'The first program: 1 class, 1 method, 1 statement — the signature’s four keywords each a promise, the file-name law binding class to file, six tools on the bench, and every diagnostic a readable sentence.',
      'The review: compress each seat to its sentence, redraw the map’s eight edges, drill the three question shapes, and spend six days owning all of it before ch.2’s doorstep.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why one sentence per seat',
    text: 'Each sentence above is deliberately load-bearing: it names its seat’s census counts (5 services and 3 tiers; 11 buzzwords, 6 removals, 3 additions; 1 class, 1 method, 1 statement, 40 characters, 6 tools), so reciting the sentence recites the numbers. In the examination hall the sentence is the retrievable unit — a census item is really asking whether you own the sentence. Say all four out loud once now, then check yourself against the paragraphs above; that check is the only honest way to learn what your memory quietly edited.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the banner’s journey, pricing each station',
    steps: [
      'Take the banner where it begins: Asha writes WelcomeStc.java — one public class, one method, one statement — and the file-name law binds the class name to the file name exactly, case included.',
      'So, javac compiles: source in, bytecode out — exactly one new file, WelcomeStc.class, whose first 4 bytes are the magic number 0xCAFEBABE (JVM spec section 4.1) and whose body is bytecode, the JVM’s instruction set, never machine code.',
      'Now, the launcher java spins one JVM instance, loads the main class, and calls main — the signature public static void main(String[] args) is the door it knows: public so the JVM can call from outside, static so no object is needed first, void so nothing returns, String[] args so the command line can reach in.',
      'So, before the first instruction executes, the verifier checks the class file and the class loader completes its delegation walk — the first of the five services, the platform’s safety line.',
      'Now, the statement runs on the operand stack: getstatic pushes the output stream, ldc pushes the 40-character banner constant, invokevirtual hands both to println — a stack machine at work, not a register machine.',
      'So, if the method runs hot, the JIT promotes it along its 3 tiers — interpreter → C1 → C2 — translating the same bytecode into each machine’s own machine code; and whatever the run abandons, the GC reclaims with zero free calls from the program.',
      'Check the census at the end of the journey: 1 source → 1 class file → 1 banner, 40 characters, one line — and the same class file printed it on Linux x64, Windows x64 and Linux ARM: 3 runs, 1 identical output.',
      'Hence the journey priced: every station did exactly one job, and every job was bought by a bet — no header files at the source, no machine code in the class file, no free calls in the run, no object before main.',
    ],
    answer: 'Eight edges, one banner: javac → the .class (0xCAFEBABE, bytecode) → the verifier and the class loader → main on the operand stack (getstatic, ldc, invokevirtual) → println’s 40 characters — hot code promoted interpreter → C1 → C2, abandoned objects reclaimed by the GC, and the identical output on all 3 machines.',
  },
  { kind: 'heading', text: 'The map walked edge by edge' },
  {
    kind: 'para',
    text: 'The unit’s spine is a single journey told along eight edges: javac, .class, the verifier, the class loader, the JIT, the GC, main, println. The figure below draws that journey once, in full — the pipeline of seat 1.1 as the backbone, the bets of seat 1.2 hooked at the stations they bought, and the tools of seat 1.3 standing at the doors. Read it left to right for the compile-run walk, read the amber lines for the bets, and read the bottom strip for write-once-run-anywhere: one class file feeding three machines. This is the one drawing you should be able to reproduce from memory on day 5 of the week plan.',
  },
  {
    kind: 'figure',
    caption: 'The Unit 1 concept map: WelcomeStc.java → javac → WelcomeStc.class (0xCAFEBABE in the first 4 bytes, bytecode not machine code) → one JVM instance — the verifier, the class loader, the JIT’s 3 tiers, the GC, with thread scheduling and security completing the five services → main → println → the 40-character banner. The same class file prints identically on Linux x64, Windows x64 and Linux ARM: 3 runs, 1 output.',
    svg: jav1RMapSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the edges as the pipeline first. Edge one, javac: the compiler reads the source and promises only bytecode — its work is finished before any JVM exists. Edge two, .class: the artefact crosses the gap, a plate whose first 4 bytes are the magic number and whose instructions are the JVM’s own, stack-oriented — javap -c shows the banner walk as getstatic, ldc and invokevirtual, an operand stack being pushed and called rather than registers being fetched. Edges three and four live inside the JVM: the class loader brings WelcomeStc in by its delegation walk, and the verifier checks the file before the first instruction executes. Edge five, the JIT, translates verified bytecode toward this machine’s machine code along the 3-tier ladder when methods run hot. Edge six, the GC, reclaims what the run abandons — the club ledger’s 3 abandoned trip records out of 12, with zero free calls. Edge seven, main: the launcher spun one JVM instance at the door and calls exactly the agreed signature. Edge eight, println: one statement prints AND terminates the line — 1 statement, 1 line of output, 40 characters.',
  },
  {
    kind: 'para',
    text: 'Now tell the same journey a second time, as the bets that made each station possible. The no-header bet is why the source is one self-describing class rather than a pair of files — the class is the unit, the package the boundary. Architecture-neutrality is why the class file carries bytecode and nothing else; had it carried machine code, the three-machine run would have needed three compiles. The robust-and-secure line bought the verifier, because checking beats trusting a file of unknown origin. The high-performance bet paid for the JIT, since interpretation alone would have kept the promise slowly. The GC bet removed malloc/free from the program’s hands and gave the station its zero-free-call ledger. Even the door has a bet behind it: the threads bet built scheduling into the platform, and the signature’s static is the no-object-first promise that lets the launcher call main the instant the class is loaded. Eight edges, and behind every one a priced decision — that is what a platform chapter is.',
  },
  {
    kind: 'table',
    caption: 'The map redrawn as a table — every station, the promise it keeps, the service that keeps it, the bet that bought it.',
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
    text: 'Five censuses in this unit sit close enough to swap under pressure: the services census is 5; the tools census is 6; the buzzword census is 11; the removal ledger is 6 with 3 additions (9 priced bets); the JIT ladder is 3 tiers. Three traps drill themselves: the 6 tools include javac and java, but the 5 services do not — javac has finished before any service starts; the 11 buzzwords are design goals, not machinery, though Robust and Secure read like services; and the JIT’s 3 tiers are tiers of one service, not three services. When a count feels shaky, rebuild it from its members — never guess a census.',
  },
  {
    kind: 'para',
    text: 'The map also fixes the unit’s borders with the rest of the shelf. The Operating Systems book owns the scheduling and memory theory the JVM exercises — thread scheduling and garbage collection are services here, theory there, and this book cross-references without duplicating. The Object-Oriented Programming book owns the OO concepts — the interface is a contract there and a language construct here; this book owns the language, and ch.3 onward implements what that book names. And the DLD book’s two-worlds honesty will echo the moment ch.2 opens its types census: the primitive world and the reference world are two different realities, and the doorstep below names them both.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'census', def: 'A deliberately counted list — 5 services, 11 buzzwords, 6 tools — built so it can be recited, checked and examined cold.' },
      { term: 'load-bearing sentence', def: 'The one-sentence compression of a seat; reciting it recites the seat’s numbers.' },
      { term: 'the contract', def: 'The two-sided promise of seat 1.1 — the compiler promises only bytecode; the JVM promises to run any valid class file, the verifier checking it before the first instruction executes.' },
      { term: 'bytecode', def: 'The JVM’s instruction set, carried in the class file; it is not machine code for any processor.' },
      { term: 'the magic number', def: '0xCAFEBABE, occupying the first 4 bytes of every class file (JVM spec section 4.1) — the plate’s signature.' },
      { term: 'the bets', def: 'The 1995 design decisions priced in seat 1.2 — the 6 removals and the 3 additions — each with a problem-solved column and a price-charged column.' },
      { term: 'the signature', def: 'public static void main(String[] args) — the agreed entry the launcher looks for, its four keywords each a priced promise.' },
      { term: 'the diagnostics read', def: 'Reading a compiler or launcher message as a sentence with four slots: phase, file, line, cause.' },
      { term: 'the doorstep', def: 'The next chapter’s ground, recited before crossing — ch.2’s five-item census: types, operators, control flow, strings, arrays.' },
    ],
  },
]
