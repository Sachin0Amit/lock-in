import type { Block } from '../../../src/data/library/types'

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
    text: 'A census can be recited; craft must be drilled. By craft this book means the small set of question shapes an examination uses on this ground, practised until each shape has a strategy attached — a fixed first move you make before reading the options. Unit 1’s ground draws exactly three shapes: the role question, which asks which agent does a job; the signature question, which asks what breaks when a keyword is removed; and the diagnostic question, which hands you a failure and asks you to read it. Every shape below is answered entirely from the unit’s pins — nothing outside the pinned ground is needed — and that is precisely the promise the registers make: the first questions of a Java exam are always platform questions.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where this seat serves the registers',
    text: 'The AP CS A ground begins where this unit ends: the tools, the program structure and the language basics, with predict-the-output items starting in ch.2, The Fundamental Structures, and find-the-bug items waiting later in the book at equality and at concurrency. The OCA/OCP certification registers lean on the same opening ground even harder: the compiler-versus-launcher roles, the main signature, the file-name law and the diagnostics are standing trivia, and a well-drilled reader answers each in under thirty seconds. This review’s exam-craft section is the drill for exactly those lines — and the exercises at the end of the seat walk all three shapes at full depth.',
  },
  {
    kind: 'para',
    text: 'The role question turns on one discipline: recite the one job, never the biography. The four agents Unit 1 owns are javac, java, the verifier and the JIT, and each has exactly one job. javac is the compiler — it reads source and writes bytecode, then exits; it never runs anything. java is the launcher — it spins one JVM instance, loads the main class, and calls main. The verifier is the gate — it checks the class file before the first instruction executes. The JIT is the translator — it turns hot bytecode into this machine’s machine code along the 3-tier ladder, interpreter → C1 → C2. When a stem asks "which agent", match its verb to exactly one of those four jobs, and remember the two traps the shape loves: the compiler is gone before the run begins, and the JIT translates but never checks.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk an exam role question cold',
    steps: [
      'Take the stem as printed: "Which agent guarantees that a class file is checked before any of its instructions execute?" — a role question; it names no agent, it asks for one, and every option will be an agent.',
      'So, recite the one-job list before reading any option: javac compiles source to bytecode and exits; java spins one JVM instance, loads the main class, calls main; the verifier checks the class file; the JIT translates hot methods toward machine code on the 3-tier ladder.',
      'Now, match the stem’s verb — checked, before execution — against the list: only the verifier’s job contains checking, and only the verifier acts before the first instruction.',
      'Check the traps one by one: the JIT also touches the class file, but it translates running code, it checks nothing; javac never sees the run at all; the class loader delivers the file, but delivering is not checking — the verifier is what makes the delivery safe.',
      'Hence the answer — the verifier — and the general strategy: recite one job per agent, then match the stem’s verb to exactly one of them; if two options look right, one of them is a biography, not a job.',
    ],
    answer: 'The verifier — the gate that checks the class file before the first instruction executes; strategy: one job per agent, then match the stem’s verb.',
  },
  {
    kind: 'para',
    text: 'The signature question is trivia with a spine: each keyword of public static void main(String[] args) is a priced promise, and the question asks which price breaks. Remove public and the JVM can no longer call from outside the class — the door goes private. Remove static and the no-object-first promise collapses: an object would have to exist before main could run, and the launcher builds none. Remove void and something would have to return to the JVM, which has agreed to receive nothing. Remove String[] args and the command line loses its reach — java WelcomeStc kalsubai could no longer drop "kalsubai" into args[0] with args.length 1. The same craft covers the file-name law: the public class WelcomeStc lives in WelcomeStc.java, names matching exactly, case included — and the case law prices the miss twice, once at compile time (welcomestc.java refuses the public class) and once at launch (java welcomestc draws NoClassDefFoundError).',
  },
  {
    kind: 'para',
    text: 'The diagnostic question hands you a broken run and asks you to read the message like a sentence — and every sentence has the same four slots: phase, file, line, cause. Fix the phase first, because compile-time and runtime failures never share a cause. The semicolon law is the pinned example: delete 1 semicolon from the banner statement and javac reports exactly 1 compile-time error — error: ’;’ expected — with the diagnostic pointing at the NEXT line, because the compiler only discovers the missing terminator when the next line’s tokens prove the statement never ended. The case law gives the other two sentences: the file saved as welcomestc.java refuses at compile time with the name-mismatch refusal, while java welcomestc fails at launch with NoClassDefFoundError — the classpath miss, the price of asking the JVM for a class that does not exist under that name. Read phase, then file, then line, then cause: four slots, and every diagnostic in this unit fills all four.',
  },
  {
    kind: 'table',
    caption: 'The three question shapes of Unit 1 — the stems the registers print and the first move that answers them.',
    head: ['Shape', 'A sample stem', 'The answer strategy'],
    rows: [
      ['the role question', 'Which agent checks the class file before the first instruction executes?', 'recite one job per agent — javac compiles, java launches, the verifier checks, the JIT translates — and match the stem’s verb'],
      ['the signature question', 'Deleting which keyword breaks the no-object-first promise?', 'recite the four prices — public, static, void, String[] args — and the break follows the price (here, static)'],
      ['the diagnostic question', 'Which failure produces NoClassDefFoundError?', 'fix the phase first (compile-time or runtime), then read the file name in the message — only the launch miss ever reaches the JVM'],
    ],
  },
  {
    kind: 'para',
    text: 'Craft this fresh needs a schedule, and the unit closes with one. The six-day week plan is deliberately simple: one seat per day for four days, the map redrawn from memory on day 5, and the doorstep crossed on day 6. The club adopted it the way it adopts trails — a route card fixed in advance, which removes the nightly question of what to do next. What follows is the route card as drawn, then the day-by-day reading of it, then the doorstep it ends at.',
  },
  { kind: 'heading', text: 'The week plan and the doorstep' },
  {
    kind: 'para',
    text: 'The plan’s census is pinned: one seat per day (4 days), the map redrawn from memory on day 5, the doorstep on day 6 — six days in total. The five members each own a day: Asha takes day 1 on the contract, Bala day 2 on the bets, Chetan day 3 on the first program, Divya day 4 on this review, and Esha day 5, the map redrawn from memory on a blank sheet. Day 6 belongs to the club together — the doorstep, the crossing into ch.2. The board below is the whole plan on one card; pin it the way the club pins a route before a walk.',
  },
  {
    kind: 'figure',
    caption: 'The week plan on a trail board: days 1-4 one seat per day (Asha on the contract, Bala on the bets, Chetan on the first program, Divya on this review), day 5 the map redrawn from memory (Esha), day 6 the doorstep into ch.2 — the club year 2026 and the trail census beneath.',
    svg: jav1RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'Each of the first four days has the same three moves. First, re-read the seat once at reading speed — the whole lesson, not the highlights, because the census paragraphs are the contract you hold with yourself. Second, re-walk the seat’s illustrations with the book closed: seat 1.1’s bytecode stack walk and three-machine run, seat 1.2’s GC ledger and the diamond walked both ways, seat 1.3’s two-command walk and its breaks. Third, recite the census cold — the four sentences from this review’s opening — and mark every count you missed; a miss is not a failure, it is the next morning’s first re-read. Day 4, Divya’s day, is this seat: the four sentences, the map, the three question shapes, and then the quiz and the exercises below, attempted cold.',
  },
  {
    kind: 'para',
    text: 'Day 5 is the map redrawn from memory, and it is the week’s true examination. Esha takes a blank sheet and draws the pipeline’s boxes — source, class file, one JVM instance, the banner; labels the eight edges — javac, .class, the verifier, the class loader, the JIT, the GC, main, println; hooks the bets at their stations and benches the five services inside the JVM box; and adds the three machines beneath, one class file feeding Linux x64, Windows x64 and Linux ARM. The ninety-second test: if the whole map lands on the sheet with every count intact — 5 services, 3 tiers, 40 characters, 3 runs 1 output — the unit is owned. If a station will not come, the seat that owns it gets the first hour of day 6.',
  },
  {
    kind: 'para',
    text: 'Day 6 crosses the doorstep, and the doorstep has its own census, pinned like everything else in this unit. Chapter 2, The Fundamental Structures, walks five items: types — the primitives and the references, two worlds with different rules, the DLD book’s two-worlds honesty echoing here; operators; control flow — selection and iteration; strings — with their immutability priced; and arrays — including the AP-style two-dimensional craft. Behind the five items stands the algorithmic spine: searching, sorting and recursion, the moves that make stored data worth computing with. This is the AP CS A ground named as ch.2’s spine, and the club finally gets its data: every number ch.2 will need is already pinned — 12 trips, 3 trails, 1,646 and 1,422 and 1,318 metres, the 328 m spread, the 4-per-trail average.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The club gets its data',
    text: 'The banner printed a fact; ch.2’s programs will compute with them. The 2026 season’s 12 trips over 3 trails gave the honest even average $12 \\div 3 = 4$ per trail — and the mean is a first pin, not a promise, because real rosters are not even and ch.2’s arrays will hold the real thing. The trails’ elevations arrive as integers, and the spread between roof and floor is $1{,}646 - 1{,}318 = 328$ metres — ch.2’s first subtraction, already pinned in seat 1.1. And the booking-counter race the bets seat named as the ch.7 preview keeps waiting, because concurrency is a platform service whose language chapter has not yet arrived.',
  },
  {
    kind: 'para',
    text: 'The rest of this seat is the proof of ownership. First a five-item check at one-mark depth, shuffling all three content seats exactly as the registers shuffle them. Then three sets of mixed problems: L1 to identify and recite, L2 to apply the censuses to concrete artefacts and failures, L3 to argue the platform the way the bets seat argued it. Every number in every solution is pinned or one step from a pin, and every solution is a step chain in the house manner — Take, So, Now, Check, Hence — so that after your own attempt you can compare moves, not just answers. Work the sets closed-book; the week plan’s whole point is that day 4 ends with the exercises done cold.',
  },
]
