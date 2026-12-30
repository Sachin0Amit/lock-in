import type { Block, Lesson } from '../../src/data/library/types'
export const blocks72a: Block[] = [
  {
    kind: 'heading',
    text: 'Why the machine was allowed to break the counter',
  },
  {
    kind: 'para',
    text: 'Lesson 7.1 ended owing us an answer. Let us collect it now. The Sahyadri Trek Club opened club year 2026 with two registration desks. Two desks means two **threads** — two workers the computer runs at the same time, sharing one club room. The desks shared one sign-up counter. Each desk stamped 1,000 sign-ups. So the honest total was 2,000. But the naive counter++ broke. The program observed fewer than 2,000. And here is the detail that mattered most: a different wrong number on every run. We named the crime with the atomicity census. counter++ is three steps: read, add, write. Then we caught the tiny lost update red-handed. Both desks read 41. Both wrote 42. The honest 43 never arrived. Two doors then fixed it. The first was the **intrinsic lock** — the lock built inside every Java object — and it serialised the desks to a 2,000-exact total. The second was the **compare-and-swap** — swap only if nobody moved it first — inside AtomicLong, which reached 2,000 exact without a lock at all. But one question we never asked. This lesson exists to answer it: who permitted the machine to behave that way?',
  },
  {
    kind: 'para',
    text: 'The unsettling answer: nobody malfunctioned. Nothing broke. The broken counter was not a compiler bug. It was not a faulty chip. It was not a scheduler glitch. Every wrong number it ever printed was behaviour the platform is allowed to exhibit. The machine was ALLOWED. Java deliberately separates two things: what your program says, and what the machine does. Between the two stands a written contract. It lists exactly which observations are guaranteed. It lists which are left to the machine’s discretion. That contract is the **Java Memory Model** — the JMM — the written promise sheet between your program and the machine. It is the most misunderstood abbreviation in Java concurrency. Without it there is nothing to argue with: the compiler and the CPU may reorder freely and the program has no promises at all. With it, reasoning about the two desks becomes almost mechanical. Why? Because every guarantee arrives as a named, checkable edge between two actions. Ch. 1’s platform bet is cashed here. The threads exist because the JVM is a platform. And a platform must say what its memory promises.',
  },
  {
    kind: 'para',
    text: 'Start from a picture. It is the one most programmers carry without noticing they carry it: memory as one whiteboard in the club room. Watch a desk write 42. The write lands instantly. Any desk that reads afterwards sees 42. And every desk sees every write in the same order. Lovely, yes? The formal name for this picture is **sequential consistency** — one global order of all actions, with every read fetching the newest write in that order. It is a lovely picture. And no modern machine promises it. Real compilers reorder the instructions they emit. Real processors run out of order across parallel pipelines. Real memory systems let each core keep its own cached copy of shared data. Now ask: could a language demand sequential consistency on this hardware? It could — and it would be forbidding most of what makes computers fast.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Java Memory Model (JMM)',
        def: 'The contract between the Java program and the machine. Its rules say which reads are guaranteed to see which writes. Outside its guarantees, the compiler, the CPU and the caches may reorder and delay freely. A program that relies on more has no promises at all.',
      },
      {
        term: 'Action',
        def: 'One step the memory model reasons about. A read or write of a variable. A lock or unlock of a monitor. The start of a thread. The return of a join. Happens-before orders actions — not whole threads, and not whole methods.',
      },
      {
        term: 'Sequential consistency',
        def: 'The idealised execution picture. One global order of all actions, every read seeing the newest write in that order. Real hardware does not provide it. A correctly synchronised Java program nevertheless behaves as if it did.',
      },
      {
        term: 'As-if-serial illusion',
        def: 'The guarantee that, within one thread, every game the machine plays stays invisible. The thread observes its own actions in the order the source code wrote them. One desk never notices. Two desks do.',
      },
      {
        term: 'Memory barrier',
        def: 'The machine-room instruction the JVM inserts wherever the contract requires an edge. It is the price the hardware pays to keep a promise. Java programmers never write barriers. They write synchronized and volatile, and the JVM places them.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The JMM verdict',
    text: 'The Java Memory Model is the contract that says which reads may see which writes. Without it, the compiler and the CPU may reorder freely and the program has no promises. Every guarantee in this chapter — every single one — is a **happens-before** edge: a written, named, checkable ordering between two **actions** — the single steps the contract counts, like one read or one write. No edge, no promise. That is the whole contract in four words.',
  },
  {
    kind: 'para',
    text: 'It helps to picture the JMM as the club’s constitution. It stands between the two desks and the machine room. Does the constitution control what the machine can do? No. Pipelined execution, register allocation and per-core caches are exactly why modern hardware is fast. The contract’s authors had no intention of outlawing them. What the constitution controls is what the machine may do unnoticed. Every trick is permitted — as long as no single thread can tell the difference. The moment two threads share data, the tricks become visible. And only the contract’s edges forbid them. In five-year-old words: picture a cook in a busy kitchen. The cook may chop, stir and swap pots in any order, as long as every single dish arrives looking right. One order at a time, and the tricks never show. Two orders sharing plates — and the tricks land on the table. So the border reads: performance on one side, promises on the other. The JMM is the negotiated border, and it was drawn deliberately narrow.',
  },
  {
    kind: 'figure',
    caption: 'The contract. The two registration desks sit on top. Beneath them sits the Java Memory Model — the contract that says which reads may see which writes. Beneath that, the machine room, where three games stay legal: the compiler may reorder the instructions it issues; the CPU may execute out of order; the caches may delay the writes. And the bottom strip carries the law: one desk alone never notices, two desks see through it.',
    svg: jav72ContractSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure as a statement of responsibility. The two desks on top are your threads. The contract in the middle is the JMM. The three games at the bottom are the machine’s freedoms. Now notice what the contract did not do in 7.1. It did not stop the two desks interleaving their read-add-write steps. Why not? Because interleaving is the scheduler’s business. The Operating Systems volume on this shelf owns that theory — the queue, the quantum, the dispatch. What the contract owns is visibility and ordering: which write a read may observe. And the broken counter varied run to run for exactly that reason. Outside the contract’s edges, the machine is free to improvise — and to improvise differently every time. Variance is not noise around the truth. Variance is the truth about an unordered program.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'A contract with a revision number',
    text: 'The happens-before form of the memory model was settled by JSR 133. It ships with Java 5.0 and later. Earlier platforms carried an older, looser specification. That old spec could not support the guarantees this lesson teaches. And nothing here depends on a vendor or a chip. The JVM inserts the **memory barriers** — the machine-room instructions that enforce the edges — wherever the contract demands them, on every architecture. So one assumption stands behind every statement in this lesson: Java 5.0 or later. By now, that is simply Java.',
  },
  {
    kind: 'heading',
    text: 'The reordering honesty: one desk never notices',
  },
  {
    kind: 'para',
    text: 'Meet the three games by name. Each is legal. Each was invisible until the second desk opened. Game one: the compiler may reorder. It may issue your statements in a different order than you wrote them. It may keep a value in a register instead of writing it back. It may hoist a read out of a loop. Anything goes — provided one thread alone cannot tell. Game two: the CPU may reorder. Modern processors run instructions out of order, in parallel pipelines. They guess ahead. They discard wrong guesses. Game three: the caches may delay. Each core keeps its own copy of recently used memory. A write may sit in one core’s cache for a while before every other core can observe it. Is any of this a defect? No. None of these is a defect. All three together are a fair share of why your phone is fast.',
  },
  {
    kind: 'table',
    caption: 'The three games the machine may play — each one legal, each one invisible to a lone thread, each one obvious to the second desk.',
    head: ['The player', 'The game it may play', 'Why one desk never notices', 'Who sees through it'],
    rows: [
      ['the compiler', 'reorder the instructions it issues; keep values in registers; hoist reads out of loops', 'the single-threaded result is unchanged — the illusion holds', 'a second desk reading the hoisted or delayed value'],
      ['the CPU', 'execute instructions out of order across parallel pipelines', 'the answers a thread computes for itself are identical', 'a second desk watching the writes land in a foreign order'],
      ['the caches', 'delay when a write becomes visible beyond its own core', 'the writing core reads back its own writes instantly', 'a second desk looping on a value that never seems to change'],
    ],
  },
  {
    kind: 'para',
    text: 'Here is the smallest club program that catches the machine red-handed. Two desks. Two shared fields. No locks. No **volatile** — the keyword that promises a fresh read of one field. Desk A prices the Kalsubai DayTrip for the notice board. First it writes the fee of 500 rupees. Then it flips the board’s open flag to true. Desk B spins on the flag. The instant it sees true, it reads the fee. Now ask: what can desk B print? Under the whiteboard picture of memory, only 500 — ever. Under the actual contract, two other observations are on the menu. And both are legal.',
  },
  {
    kind: 'algorithm',
    title: 'The TrailBoard witness — two plain fields, no edges',
    lines: [
      { code: 'public class TrailBoard {', note: 'two plain static fields — no lock, no volatile anywhere' },
      { code: '  static int fee = 0;', note: 'the Kalsubai DayTrip fee — desk A writes it' },
      { code: '  static boolean open = false;', note: 'the notice-board flag — desk A flips it last' },
      { code: '  public static void main(String[] args) {', note: 'the opening day of club year 2026' },
      { code: '    Thread deskA = new Thread(() -> {', note: 'a Runnable — 4.2’s one-method task contract, as a lambda' },
      { code: '      fee = 500;', note: 'the fee goes up first…' },
      { code: '      open = true;', note: '…and only then does the board open' },
      { code: '    });', note: 'desk A issues the two writes in exactly this order' },
      { code: '    Thread deskB = new Thread(() -> {', note: 'the reading desk' },
      { code: '      while (!open) { }', note: 'spin until the board opens' },
      { code: '      System.out.println("fee = " + fee);', note: 'what may this print? Three answers are legal' },
      { code: '    });', note: 'and no edge connects the two desks — none at all' },
      { code: '    deskA.start();', note: 'the concurrency begins' },
      { code: '    deskB.start();', note: 'two desks, one shared board' },
      { code: '  }', note: 'run it many times — a menu of outcomes, not one' },
      { code: '}', note: 'the witness the census must now explain' },
    ],
    note: 'The two writes are issued fee first, open second; the read of open guards the read of fee. In the whiteboard picture that discipline would be enough. In the contract it is worth nothing, because nothing in the program creates an edge between desk A’s writes and desk B’s reads.',
  },
  {
    kind: 'para',
    text: 'Run it enough times and both honest surprises appear. Surprise one: desk B may print fee = 0. How? The write to open became visible while the write to fee was still in flight. Desk B saw the pair arrive in the opposite order desk A issued it. That is a reordering. Surprise two: desk B may print nothing at all, ever. The read of open may be hoisted out of the spin loop. Or it may be served forever from desk B’s own cached copy of false. So the loop never ends. You met this in 7.1 as the stop-flag walk. Now it is explained at the machine level. Neither behaviour throws. Neither warns. The wrong number — or the missing number — arrives silently, exactly as the lost update did.',
  },
  {
    kind: 'table',
    caption: 'Desk B’s three honest observations of the TrailBoard. A program with no edges is a program with a menu. And the machine picks from it run to run.',
    head: ['The observation', 'What the machine did', 'Guaranteed?'],
    rows: [
      ['prints fee = 500', 'the pair of writes arrived in the order desk A issued them', 'allowed — but it is timing, never a promise'],
      ['prints fee = 0', 'the open write overtook the fee write; one arrived, one was delayed or reordered', 'allowed — no edge orders the pair'],
      ['prints nothing — spins forever', 'the open read was hoisted out of the loop, or served from a stale cached copy', 'allowed — visibility is not promised either'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The reordering honesty',
    text: 'The compiler may reorder, the CPU may reorder, the caches may delay — and the single-threaded illusion is preserved: one thread alone never notices any of it. A multi-threaded program sees straight through the illusion. That is the whole situation. Inside one thread, the machine is a perfect actor. It recites your program in order, every time. Between threads, the order is theatre — unless the contract supplies an edge.',
  },
  {
    kind: 'para',
    text: 'Why would the language permit such games at all? Because forbidding them is forbidding speed. The **as-if-serial illusion** — a thread’s own actions always appear to happen in the order the source code wrote them — is cheap to maintain. The machine must only preserve appearances for the one observer that matters: the thread itself. Sequential consistency across all threads would cost far more. It would force the machine to flush caches and stall pipelines at every shared variable — whether or not another thread cared. The JMM’s bargain is sharper. Pay the synchronisation cost only where the program declares sharing. Where is that? At locks. At volatile fields. At thread start and join. The declaration creates the edge. Everything undeclared stays free.',
  },
  {
    kind: 'para',
    text: 'So far we have catalogued the machine’s freedoms. Now comes the useful half of the contract: its promises. The specific, named situations in which a read is guaranteed to observe a write — and everything that write itself observed. Those promises are collected into one relation: happens-before. Its rulebook holds exactly five rules. Learn them the way you learned the arithmetic tables. By heart. In both directions. What each rule orders. And the far larger world it leaves unordered. The census is next.',
  },
]

// ---------------------------------------------------------------------------
// seat 72 part part-jav72-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE FIVE RULES: the happens-before census drawn as   */
/* five ordered edges — program order inside one thread, the monitor   */
/* unlock-lock edge, the volatile write-read edge, start and join —   */
/* with the piggy-back transitivity strip beneath.                    */
/* ------------------------------------------------------------------ */

function jav72RulesSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 640" role="img" aria-label="The five rules of the happens-before census, each drawn as one ordered edge. Rule 1, program order: write x before read x, inside one thread. Rule 2, the monitor rule: desk A unlocks M before desk B locks the same monitor. Rule 3, the volatile rule: desk A writes the volatile field before desk B reads it. Rule 4, the start rule: the main desk calls start, ordering everything before it into the new desk’s run. Rule 5, the join rule: everything in the desk thread’s run happens-before the join that returns. The bottom strip carries the piggy-back rule: A before B and B before C gives A before C — the rules chain.">`)
  parts.push(`<defs><marker id="jav72rArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the happens-before census — five rules, five edges</text>`)
  // one row per rule
  const rules = [
    {
      n: '1', title: 'rule 1 — program order',
      t1: 'each action in a thread happens-before every',
      t2: 'later action in that thread — the private edge',
      a1: 'write x', a2: 'desk A', b1: 'read x later', b2: 'the same desk',
    },
    {
      n: '2', title: 'rule 2 — the monitor rule',
      t1: 'an unlock happens-before every subsequent lock',
      t2: 'of that same monitor — the lock’s memory half',
      a1: 'unlock M', a2: 'desk A', b1: 'lock M', b2: 'desk B',
    },
    {
      n: '3', title: 'rule 3 — the volatile rule',
      t1: 'a write to a volatile field happens-before every',
      t2: 'subsequent read of that field — never atomicity',
      a1: 'volatile write', a2: 'desk A', b1: 'volatile read', b2: 'desk B',
    },
    {
      n: '4', title: 'rule 4 — the start rule',
      t1: 'a call to Thread.start happens-before every',
      t2: 'action in the started thread — the hand-over',
      a1: 'start()', a2: 'the main desk', b1: 'all of run()', b2: 'the new desk',
    },
    {
      n: '5', title: 'rule 5 — the join rule',
      t1: 'everything in a thread happens-before the join',
      t2: 'that returns — the collection edge',
      a1: 'all of run()', a2: 'the desk thread', b1: 'join() returns', b2: 'the joining desk',
    },
  ]
  for (let i = 0; i < rules.length; i++) {
    const r = rules[i]
    const y = 48 + i * 104
    parts.push(`<rect x="24" y="${y}" width="768" height="96" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
    parts.push(`<circle cx="72" cy="${y + 48}" r="24" fill="#2563eb"/>`)
    parts.push(`<text x="72" y="${y + 53}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#ffffff">${r.n}</text>`)
    parts.push(`<text x="112" y="${y + 32}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${r.title}</text>`)
    parts.push(`<text x="112" y="${y + 54}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${r.t1}</text>`)
    parts.push(`<text x="112" y="${y + 74}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${r.t2}</text>`)
    parts.push(`<rect x="430" y="${y + 28}" width="150" height="40" rx="6" fill="#1e293b" stroke="#334155" stroke-width="1.0"/>`)
    parts.push(`<text x="505" y="${y + 44}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${r.a1}</text>`)
    parts.push(`<text x="505" y="${y + 62}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#e2e8f0">${r.a2}</text>`)
    parts.push(`<line x1="580" y1="${y + 48}" x2="640" y2="${y + 48}" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav72rArrow)"/>`)
    parts.push(`<rect x="640" y="${y + 28}" width="150" height="40" rx="6" fill="#1e293b" stroke="#334155" stroke-width="1.0"/>`)
    parts.push(`<text x="715" y="${y + 44}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${r.b1}</text>`)
    parts.push(`<text x="715" y="${y + 62}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#e2e8f0">${r.b2}</text>`)
  }
  // the transitivity strip
  parts.push(`<rect x="24" y="568" width="768" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="592" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the piggy-back rule — A before B and B before C gives A before C</text>`)
  parts.push(`<text x="400" y="612" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the rules compose: program order feeds an edge, the edge feeds program order again</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks72b: Block[] = [
  {
    kind: 'heading',
    text: 'The happens-before census: five rules and a chain',
  },
  {
    kind: 'para',
    text: 'Happens-before is a relation between two actions, and the whole contract flows through it. If action A happens-before action B, then B is guaranteed to observe A’s effects. And — through the chaining rule you will meet shortly — everything A itself observed before it happened. Now flip it. If there is no happens-before path from a write to a read, what then? The read is licensed to observe any value the variable has ever held. Any value at all — including the default it was born with. Not "probably the latest value." Not "almost always the fresh value." Licensed to any prior value. The relation is written with an arrow, A → B. And the exam desk cares about the direction of every arrow it shows you.',
  },
  {
    kind: 'para',
    text: 'Where do the arrows come from? Exactly five rules create them. One rule is free and private: **program order** — the ordering inside a single thread. The other four are doors you have already walked through. You just did not know their legal names. The **monitor** rule — monitor is the formal name for the lock inside a Java object — the intrinsic lock of 7.1. The volatile rule — the visibility verdict of 7.1. And the two lifecycle rules: start and join. Every inter-thread guarantee in the entire Java platform is one of these five edges. Or a chain built from them. That is not rhetoric. It is the specification.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Program order: each action in a thread happens-before every action in that same thread that comes later in the program order.',
      'The monitor rule: an unlock on a monitor happens-before every subsequent lock of that same monitor.',
      'The volatile rule: a write to a volatile field happens-before every subsequent read of that same field.',
      'The start rule: a call to Thread.start happens-before every action in the started thread.',
      'The join rule: everything in a thread happens-before any other thread’s return from join on that thread.',
    ],
  },
  {
    kind: 'figure',
    caption: 'The five rules of the happens-before census, each drawn as one ordered edge. Program order inside one thread. The unlock → lock edge between the two desks on the same monitor. The volatile write → read edge on one field. start() handing a fully visible world to the started thread. And the whole thread handing its work back through the join that returns. The bottom strip carries the sixth fact: the rules chain.',
    svg: jav72RulesSvg(),
  },
  {
    kind: 'table',
    caption: 'The census at club scale — each rule as the edge it creates and the walk in the Sahyadri Trek Club that shows it.',
    head: ['Rule', 'The edge', 'The club reading'],
    rows: [
      ['1 — program order', 'within one thread: earlier action → later action', 'desk A’s own writes stay ordered for desk A’s own later reads — the private edge'],
      ['2 — monitor', 'unlock of M → subsequent lock of M', 'desk A releases the ledger lock; desk B’s later acquire is ordered after the whole batch'],
      ['3 — volatile', 'write of the field → subsequent read of the field', 'the closing desk writes the volatile open = false and the front desk’s read sees it — the stop flag that works'],
      ['4 — start', 'start() → everything in the started thread', 'whatever the main desk writes before start() is visible inside the new desk’s run'],
      ['5 — join', 'everything in the thread → the join that returns', 'the main desk, back from join(), sees everything the desk thread did'],
    ],
  },
  {
    kind: 'para',
    text: 'Rule 1 is the quiet one. Program order is free. It needs no keyword. And it orders everything a thread does. But it orders all that only for that thread’s own eyes. Alone, rule 1 cannot carry anything across the aisle between the desks. What makes it powerful is its role as connector. Picture every chain you will ever audit. Program order is the track inside each thread. The other four rules are the bridges between tracks. Track and bridge — that division of labour is the entire architecture of Java’s guarantees. It is also why the census has five members rather than one.',
  },
  {
    kind: 'para',
    text: 'Rules 2 and 3 are the inter-thread doors. 7.1 already walked you through both — without naming the edges. Take the intrinsic lock first. Its famous guarantee is one desk holding the lock excludes the other. But that is only half of what synchronized buys. The other half is rule 2, the memory half: the unlock happens-before the next lock of that monitor. So the second desk to acquire sees everything the first did before releasing. Now take volatile. The volatile verdict of 7.1 is rule 3 stated exactly: a volatile write happens-before every subsequent read of that same field. Visibility and ordering. One write to one read. Now the honest limit. Neither rule makes counter++ atomic. The increment is a read, an add and a write — three actions. Rule 3 orders the volatile write against subsequent reads of the field. But the two desks’ read-add-write sequences may still interleave between the steps. Fresh values, interleaved steps: the same lost update with perfect eyesight.',
  },
  {
    kind: 'para',
    text: 'Rules 4 and 5 are the lifecycle edges. They are the only free inter-thread guarantees Java gives. Rule 4 hands a fully visible world to a new thread. Everything the parent did before calling start() is visible inside run(). No lock needed. That is why “prepare the shared data, then start the thread” is a correct pattern. And it is why writing the data after start() is not. Rule 5 collects the finished world back. Everything the thread did is visible to whoever returns from join() on it. So start and join bracket a thread’s life with edges. The danger zone is everything outside the bracket: reads before join returns, writes after start has.',
  },
  {
    kind: 'algorithm',
    title: 'The lifecycle hand-off — plain fields, guaranteed by start and join',
    lines: [
      { code: 'public class DeskLaunch {', note: 'a plain field — no lock, no volatile anywhere' },
      { code: '  static int stamped = 0;', note: 'the shared count, unprotected on paper' },
      { code: '  public static void main(String[] args)', note: 'the main desk launches one desk thread' },
      { code: '      throws InterruptedException {', note: 'join may throw — the checked honesty' },
      { code: '    stamped = 500;', note: 'written BEFORE start — rule 4 will carry it' },
      { code: '    Thread deskB = new Thread(() -> {', note: 'the 4.2 Runnable contract, as a lambda' },
      { code: '      System.out.println("sees " + stamped);', note: 'guaranteed to print sees 500 — rule 4' },
      { code: '      stamped = 1000;', note: 'the whole batch, one plain write' },
      { code: '    });', note: 'run() ends after the write' },
      { code: '    deskB.start();', note: 'rule 4: everything before start() is visible in run()' },
      { code: '    deskB.join();', note: 'rule 5: all of run() is visible after return' },
      { code: '    System.out.println("total " + stamped);', note: 'guaranteed to print total 1000 — rule 5' },
      { code: '  }', note: 'no monitor was ever taken' },
      { code: '}', note: 'both prints are guaranteed by the lifecycle edges alone' },
    ],
    note: 'Two edges do all the work. Outbound: the write of 500 happens-before start() by program order, and start() happens-before everything in run() by rule 4 — chained, the print inside run() is guaranteed 500. Inbound: the write of 1000 happens inside run(), and everything in run() happens-before the join that returns by rule 5 — chained, the print after join is guaranteed 1,000.',
  },
  {
    kind: 'para',
    text: 'Walk the program with the census in hand. The main desk writes stamped = 500. A plain field. No lock. No volatile. Then it starts deskB. Rule 4 orders that write into deskB’s run(). So the read inside run() is guaranteed to print 500. Nothing else ordered it. DeskB then writes stamped = 1000, still plain, and the main desk joins. Rule 5 orders that write before the return of join(). So the print after join is guaranteed 1,000. Pause on that. No lock was taken anywhere in the program. And yet both prints are guaranteed. The edges came from the lifecycle, not from a monitor. The honesty cuts the same way. Had the main desk printed stamped before join() — or written it after start() returned — that access would sit on no edge at all.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Order five given edges and name the rule that carries each',
    steps: [
      'Take edge 1: desk A writes fee = 500 and later, in the same method, reads fee back to print a receipt. Both actions belong to one thread. So rule 1 — program order — carries the edge. The print is guaranteed to see 500. No other rule is needed.',
      'So, take edge 2: Asha unlocks the roster monitor. A moment later Divya acquires that same monitor. One monitor. An unlock, then a subsequent lock. Rule 2 carries the edge. And here is the part this lesson adds: the edge carries everything Asha did before her release.',
      'Now, edge 3: the closing desk writes the volatile open = false. The front desk reads open afterwards and stops serving. One volatile field. A write, then a subsequent read. Rule 3 carries it. Note what it orders: the pair. And note what it never claims: that the flag flip is atomic.',
      'Check edge 4: the main desk fills a plain shared roster with the five members. Then it calls start() on Bala’s desk thread, which reads the roster inside run(). Rule 4 carries everything before start() into the new thread. Bala is guaranteed to see all five.',
      'Hence edge 5: Esha’s desk thread finishes writing her 412 logged kilometres into the shared sheet. The main desk returns from join() and reads the sheet. Rule 5 carries everything in her run() out to whoever joined. So the 412 is guaranteed visible.',
    ],
    answer: 'Edge 1 — rule 1 (program order, one thread); edge 2 — rule 2 (monitor unlock → lock); edge 3 — rule 3 (volatile write → read); edge 4 — rule 4 (start); edge 5 — rule 5 (join). Every inter-thread guarantee in Java is one of these five rules or a chain of them.',
  },
  {
    kind: 'para',
    text: 'Five rules, five kinds of edge. And one property turns five rules into every guarantee the platform ever gives you: happens-before is **transitive** — A before B and B before C gives A before C, like dominoes falling. If A happens-before B and B happens-before C, then A happens-before C. Practitioners call the technique **piggy-backing** — letting a plain variable ride on the edge of a guarded one. An ordinary variable with no rule of its own can ride the edge of a variable that has one. Picture it. A plain write before a volatile write. A plain read after a volatile read. The volatile pair in between. The plain cargo crosses on the volatile bridge. That is why the census is not five isolated promises. It is one compositional system. And the audit skill this lesson builds is exactly the skill of reading chains.',
  },
  {
    kind: 'derivation',
    title: 'The piggy-back chain, formally',
    statement: 'If action A happens-before B and B happens-before C, then A happens-before C — happens-before is transitive, so guarantees composed through intermediate actions still order the ends.',
    steps: [
      {
        label: 'Program order, desk A',
        formula: 'W \\rightarrow U',
        explanation: 'Desk A writes the final ledger row W. Then it releases the monitor U. Rule 1 orders the write before the unlock inside desk A’s own thread.',
      },
      {
        label: 'The monitor rule',
        formula: 'U \\rightarrow L',
        explanation: 'Desk A unlocks U. Desk B later locks the same monitor at L. Rule 2 orders every unlock before each subsequent lock of that monitor.',
      },
      {
        label: 'Program order, desk B',
        formula: 'L \\rightarrow R',
        explanation: 'Desk B has acquired the lock at L. Now it reads the ledger at R. Rule 1 orders the acquire before the read inside desk B’s own thread.',
      },
      {
        label: 'Transitivity, twice',
        formula: 'W \\rightarrow U \\rightarrow L \\rightarrow R',
        explanation: 'Chain the three edges by the piggy-back rule. That gives W before R. So desk B’s read is guaranteed to observe desk A’s final row — though no rule mentions W and R together.',
      },
    ],
    result: 'The piggy-back rule: A before B and B before C chains — the safe path is transitive. A guarantee need not be direct; it may ride any chain of edges, and the ends of the chain are as ordered as its links.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The piggy-back rule',
    text: 'If A happens-before B and B happens-before C, then A happens-before C. The five rules are not five separate promises — they compose. Program order feeds the monitor edge. The monitor edge feeds program order again. And a whole batch of plain writes crosses from one desk to the other on the chain. So when you audit a program, you are auditing for chains, not single edges.',
  },
  {
    kind: 'heading',
    text: 'The data race, defined',
  },
  {
    kind: 'para',
    text: 'With the census in hand, the central definition of the chapter can be stated in one breath. First: two accesses are said to **conflict** when they target the same variable and at least one of them is a write. Second: two conflicting accesses that are not ordered by happens-before — no edge, no chain, nothing — constitute a **data race** — a licence for the machine to improvise. And a program with no data races has a name worth remembering: a **correctly synchronised program** — every conflicting pair ordered by an edge or a chain. The definition is deliberately narrow. Two reads never conflict. It does not matter how many threads perform them. A variable touched by only one thread can never race. So sharing is not the crime. Sharing without an edge is.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The data race defined',
    text: 'Two conflicting accesses — at least one a write — to the same variable, unordered by happens-before: that is a data race. In five-year-old words: two hands reach for the same jar. At least one hand wants to swap what is inside. And nobody drew an arrow saying who goes first. That jar is trouble — the machine may serve either hand any old value. A correctly synchronised program has none. The test is always the same two questions. One: do the accesses conflict? Same variable, a write present. Two: does an edge or a chain of edges order them? No to the second question is the race.',
  },
  {
    kind: 'para',
    text: 'What does a race-free program earn? The most soothing theorem in the memory model. A correctly synchronised program is guaranteed to behave as if sequentially consistent — one global order of all actions, every read seeing the latest write in that order. The whiteboard picture of the club room returns. Not because the hardware underneath became honest. Because the program’s edges force every observation that matters to agree with one order. This is the prize the two desks wanted all along: one shared truth. Now notice what the theorem does not say. It does not say a program with races is broken in any particular way. It says an unordered program has no story you may rely on. Which is worse.',
  },
  {
    kind: 'para',
    text: 'Run the honest census of pairs that only look racy. Locals and parameters never race. They are confined to one thread — each desk’s own notepad — and 7.3 leans on that confinement hard. A volatile write followed by a read of the same field is not a race. Rule 3 orders exactly that pair. That is the whole point of the modifier. Accesses bridged by start or join are not races either. So the question is never “is this variable shared?” The question is “is this conflicting pair ordered?” With the five rules and the chain, you now own the complete rulebook for answering it. What remains? Two things: the worst thing a data race can buy, and the beautiful thing a lock edge carries when you use one.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Happens-before',
        def: 'The contract’s ordering relation between two actions. If A happens-before B, B is guaranteed to observe A’s effects; the relation is created by the five rules and chains transitively.',
      },
      {
        term: 'Program order',
        def: 'The textual order of actions within one thread. Rule 1 makes it a happens-before edge — but only for that thread’s own observations.',
      },
      {
        term: 'Conflicting accesses',
        def: 'Two accesses to the same variable of which at least one is a write. Two reads never conflict; a race needs a write in the pair.',
      },
      {
        term: 'Data race',
        def: 'Two conflicting accesses unordered by happens-before. Not a crash, not an exception — a licence for the machine to improvise.',
      },
      {
        term: 'Correctly synchronised program',
        def: 'A program with no data races — every conflicting pair ordered by an edge or a chain. Such a program is guaranteed to behave as if sequentially consistent.',
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 72 part part-jav72-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE HALF-BUILT LEDGER: the publication walk. Desk A */
/* constructs (rows = 1,000) and then publishes through a plain field;*/
/* the two writes travel toward desk B and may arrive in either order */
/* — the reference first, the field write still in flight.            */
/* ------------------------------------------------------------------ */

function jav72LedgerSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 540" role="img" aria-label="The half-built ledger — the publication walk. Desk A runs the constructor, which writes rows = 1,000 into the fresh Batch, and then publishes by storing the reference into a plain field. Two writes travel toward desk B and may arrive in either order: the reference may be seen first while the field write is still in flight. Desk B then holds a non-null latest whose rows still reads the default 0 — an improperly published, half-built object. The bottom strip names the situation and the cures.">`)
  parts.push(`<defs><marker id="jav72lBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<defs><marker id="jav72lPurple" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the publication walk — a plain field can leak a half-built ledger</text>`)
  // desk A's two writes, issued in order
  parts.push(`<rect x="48" y="48" width="340" height="64" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="218" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">desk A — the constructor runs</text>`)
  parts.push(`<text x="218" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">writes rows = 1,000 into the fresh Batch</text>`)
  parts.push(`<line x1="388" y1="80" x2="412" y2="80" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav72lBlue)"/>`)
  parts.push(`<rect x="412" y="48" width="340" height="64" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="582" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">desk A — the publish lands</text>`)
  parts.push(`<text x="582" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">latest = the new Batch — a plain field</text>`)
  // the two writes race toward the reader — they may cross
  parts.push(`<line x1="218" y1="112" x2="520" y2="348" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav72lBlue)"/>`)
  parts.push(`<line x1="582" y1="112" x2="280" y2="348" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jav72lPurple)"/>`)
  parts.push(`<text x="270" y="180" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#2563eb" paint-order="stroke" stroke="#ffffff" stroke-width="4">the field write — rows = 1,000</text>`)
  parts.push(`<text x="612" y="180" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="4">the reference — latest</text>`)
  parts.push(`<text x="400" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="4">the two writes may arrive in either order</text>`)
  parts.push(`<text x="400" y="276" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="4">the reference may be seen first</text>`)
  // the reader
  parts.push(`<rect x="250" y="356" width="300" height="88" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="382" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">desk B — the read, after the publish</text>`)
  parts.push(`<text x="400" y="406" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">latest is not null — the reference arrived</text>`)
  parts.push(`<text x="400" y="428" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">but rows reads 0 — the field write in flight</text>`)
  // the naming strip
  parts.push(`<rect x="48" y="464" width="704" height="60" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="488" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a plain-field publication — the JMM names it: an improperly published object</text>`)
  parts.push(`<text x="400" y="510" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the cures: an edge on the publish (rule 2 or rule 3) — or final fields, frozen at construction</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure A — THE PIGGY-BACK AUDIT: two chains with every     */
/* link named (rule 1, rule 3, rule 1 across the volatile bridge;    */
/* rule 1, rule 2, rule 1 across the monitor bridge).                 */
/* ------------------------------------------------------------------ */

function jav72ChainSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 300" role="img" aria-label="The piggy-back audit as two chains. Chain one, the volatile piggy-back: write seats = 12 in desk A, then write the volatile ready = true in desk A, then read ready = true in desk B, then read seats in desk B — linked by rule 1, rule 3, rule 1, so the print of seats is guaranteed 12. Chain two, the monitor piggy-back: write total = 6,000 in desk A, then unlock the ledger in desk A, then lock the ledger in desk B, then read total in desk B — linked by rule 1, rule 2, rule 1, so the read is guaranteed 6,000. The bottom strip: A before B and B before C gives A before C; walk the chain, a gap is the race.">`)
  parts.push(`<defs><marker id="jav72chArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the piggy-back audit — two chains, every link named</text>`)
  parts.push(`<text x="15" y="64" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">chain 1 — the volatile piggy-back (rule 1 · rule 3 · rule 1)</text>`)
  const lane1 = [
    { x: 15, l1: 'write seats = 12', l2: 'desk A · plain' },
    { x: 215, l1: 'write ready = true', l2: 'desk A · volatile' },
    { x: 415, l1: 'read ready = true', l2: 'desk B · volatile' },
    { x: 615, l1: 'read seats — 12', l2: 'desk B · plain' },
  ]
  for (let i = 0; i < lane1.length; i++) {
    const n = lane1[i]
    const cx = n.x + 85
    parts.push(`<rect x="${n.x}" y="76" width="170" height="46" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${n.l1}</text>`)
    parts.push(`<text x="${cx}" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${n.l2}</text>`)
    if (i < lane1.length - 1) {
      parts.push(`<line x1="${n.x + 170}" y1="99" x2="${n.x + 200}" y2="99" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav72chArrow)"/>`)
    }
  }
  parts.push(`<text x="15" y="168" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">chain 2 — the monitor piggy-back (rule 1 · rule 2 · rule 1)</text>`)
  const lane2 = [
    { x: 15, l1: 'write total = 6,000', l2: 'desk A · plain' },
    { x: 215, l1: 'unlock the ledger', l2: 'desk A · release' },
    { x: 415, l1: 'lock the ledger', l2: 'desk B · acquire' },
    { x: 615, l1: 'read total — 6,000', l2: 'desk B · plain' },
  ]
  for (let i = 0; i < lane2.length; i++) {
    const n = lane2[i]
    const cx = n.x + 85
    parts.push(`<rect x="${n.x}" y="180" width="170" height="46" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${n.l1}</text>`)
    parts.push(`<text x="${cx}" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${n.l2}</text>`)
    if (i < lane2.length - 1) {
      parts.push(`<line x1="${n.x + 170}" y1="203" x2="${n.x + 200}" y2="203" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav72chArrow)"/>`)
    }
  }
  parts.push(`<rect x="15" y="244" width="770" height="42" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="270" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">A before B and B before C gives A before C — walk the chain; a gap is the race</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure B — THE UNLOCK-CARRIES-ALL TIMELINE: desk A's whole */
/* batch inside the lock, the rule-2 edge from the release to desk B's */
/* acquire, and the band carrying everything desk A did before it.    */
/* ------------------------------------------------------------------ */

function jav72CarrySvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 330" role="img" aria-label="The unlock that carries everything — a two-desk timeline. Desk A, inside the club ledger lock, writes trail = Kalsubai, then rows = rows + 1,000, and then releases. A band descends from the whole of desk A's locked batch to desk B's acquire of the same lock: the rule-2 edge, unlock happens-before lock, carries EVERYTHING desk A did before the release, plain fields included. Desk B, after the acquire, reads trail and sees Kalsubai complete, and reads rows and sees the whole 1,000. Desk C reads trail with no lock — no edge, no promise.">`)
  parts.push(`<defs><marker id="jav72cyArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the unlock that carries everything — the two-desk timeline</text>`)
  // desk A's panel — the batch inside the lock
  parts.push(`<rect x="48" y="44" width="704" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="64" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">desk A — the whole batch INSIDE the lock</text>`)
  parts.push(`<rect x="64" y="74" width="200" height="34" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="164" y="95" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">trail = Kalsubai</text>`)
  parts.push(`<rect x="284" y="74" width="200" height="34" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="384" y="95" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">rows = rows + 1,000</text>`)
  parts.push(`<rect x="504" y="74" width="200" height="34" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="604" y="95" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the release — unlock</text>`)
  // the band that carries everything, and the rule-2 edge through it
  parts.push(`<polygon points="64,132 704,132 224,192 64,192" fill="#e2e8f0" opacity="0.6"/>`)
  parts.push(`<line x1="604" y1="110" x2="148" y2="220" stroke="#059669" stroke-width="2.0" marker-end="url(#jav72cyArrow)"/>`)
  parts.push(`<text x="400" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="4">rule 2 — the unlock happens-before the subsequent lock</text>`)
  parts.push(`<text x="400" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="4">the band carries EVERYTHING desk A did before the release</text>`)
  // desk B's panel — after the acquire
  parts.push(`<rect x="48" y="196" width="704" height="84" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">desk B — after the acquire of the same lock</text>`)
  parts.push(`<rect x="64" y="224" width="160" height="34" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="144" y="245" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">lock the ledger</text>`)
  parts.push(`<rect x="244" y="224" width="250" height="34" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="369" y="245" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">read trail — sees Kalsubai, complete</text>`)
  parts.push(`<rect x="514" y="224" width="190" height="34" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="609" y="245" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">read rows — the whole 1,000</text>`)
  // desk C — outside the lock
  parts.push(`<text x="400" y="308" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="4">desk C reads trail with no lock — no edge, no promise</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks72c: Block[] = [
  {
    kind: 'para',
    text: 'The lost update of 7.1 was a data race that bought a wrong number. There is a worse purchase. Interviewers love it. The OCP loves it too. It is a data race on the **publication** — the act of showing a fresh object to another thread — of a brand-new object. Watch the shape of it in the club’s terms. Desk A finishes a batch. It constructs a fresh Batch ledger. The constructor writes rows = 1,000. Then desk A stores the reference into a plain static field named latest. No lock guards latest. It is not volatile. Desk B, on another thread, checks whether latest is null. When it is not, desk B reads latest.rows. So what can desk B observe? Under the whiteboard picture, two possibilities: null, or a complete batch. Under the contract, a third observation is on the menu.',
  },
  {
    kind: 'algorithm',
    title: 'The publication walk — a fresh object out through a plain field',
    lines: [
      { code: 'class Batch {', note: 'a tiny batch ledger' },
      { code: '  int rows;', note: 'NOT final — the risk lives here' },
      { code: '  Batch(int rows) { this.rows = rows; }', note: 'the constructor writes rows = 1,000' },
      { code: '}', note: 'a plain class, no guard, no final' },
      { code: 'public class FrontDesk {', note: 'the two desks and one publish field' },
      { code: '  static Batch latest;', note: 'plain — no lock, no volatile' },
      { code: '  public static void main(String[] args) {', note: 'the club year 2026 batch hand-off' },
      { code: '    Thread deskA = new Thread(() -> {', note: 'the writing desk' },
      { code: '      latest = new Batch(1000);', note: 'construct, then publish — two writes' },
      { code: '    });', note: 'nothing orders these writes against desk B' },
      { code: '    Thread deskB = new Thread(() -> {', note: 'the reading desk' },
      { code: '      if (latest != null) {', note: 'the null check is itself a racy read' },
      { code: '        System.out.println("rows = " + latest.rows);', note: 'may print rows = 0' },
      { code: '      }', note: 'a non-null reference over a half-built interior' },
      { code: '    });', note: 'no edge reaches desk B from desk A' },
      { code: '    deskA.start();', note: 'the two desks run concurrently' },
      { code: '    deskB.start();', note: 'and the race is on' },
      { code: '  }', note: 'run it — the whiteboard picture is not what happens' },
      { code: '}', note: 'the walk the contract must now price' },
    ],
    note: 'Constructing the Batch is one write (rows travelling from its default 0 to 1,000); publishing is another (latest travelling from null to the reference). Desk B performs two reads. Nothing in the program orders any of the four accesses against each other.',
  },
  {
    kind: 'para',
    text: 'See the walk as the machine sees it. Constructing the Batch is a write: the rows field travels from its default 0 to 1,000 inside the constructor. Publishing is another write: the latest field travels from null to a reference to the new object. Desk B performs two reads. The null check on latest. Then the read of rows. And nothing in the program orders any of these four accesses against each other. Nothing. So the machine is licensed to let the reference write arrive at desk B while the field write is still in flight. Now watch desk B. It passes the null check — latest is not null. And it reads rows as 0. The object is half-built at the moment of observation: a default observed before the constructor ran. It gets worse. The delayed write may land a moment later. Then desk B sees rows change from 0 to 1,000 — with no code anywhere writing it after the read. An object that appears to mutate by itself.',
  },
  {
    kind: 'figure',
    caption: 'The half-built ledger. Desk A runs the constructor — rows = 1,000 — and then publishes through a plain field. The two writes travel toward desk B. They may arrive in either order: the reference first, the field write still in flight. So desk B can hold a non-null latest whose rows still reads the default 0. That is an improperly published object. The naming strip beneath records the cures.',
    svg: jav72LedgerSvg(),
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The improperly published object',
    text: 'A freshly constructed object published through a non-volatile, non-synchronised field may be seen half-built by another thread. A field’s default observed before the constructor’s write. The reference is current. The interior is stale. The JMM names the situation an **improperly published object** — an object shown through a door with no edge. And the name is a verdict. Nothing about this publication was promised. Not the order. Not the freshness. Not even the stability of what was already read.',
  },
  {
    kind: 'para',
    text: 'Notice what the TrailBoard witness and this walk share. Both are the same crime at different scales. fee = 0 was one int arriving late. rows = 0 is a whole object whose interior arrived late. The unit of the illusion changes — first a number, then an object. But the mechanism never does: conflicting accesses, unordered, licensed to any prior value. That is why the definition of a data race names accesses and not objects. A race is between two touches of one variable. And every larger disaster is assembled from those small ones.',
  },
  {
    kind: 'algorithm',
    title: 'The two-desk shift — three shared fields, an audit pending',
    lines: [
      { code: 'public class DeskShift {', note: 'the audit target of Illustration 2' },
      { code: '  static int signups = 0;', note: 'plain — both desks touch it' },
      { code: '  static volatile boolean open = true;', note: 'volatile — the closing flag' },
      { code: '  static Batch latest;', note: 'plain — the publish field from the walk' },
      { code: '  public static void main(String[] args) {', note: 'the closing shift begins' },
      { code: '    Thread deskA = new Thread(() -> {', note: 'the closing desk' },
      { code: '      signups = signups + 1000;', note: 'a plain read-modify-write' },
      { code: '      latest = new Batch(1000);', note: 'a racy publication' },
      { code: '      open = false;', note: 'the volatile write — ordered by rule 3' },
      { code: '    });', note: 'three writes, three different guarantees' },
      { code: '    Thread deskB = new Thread(() -> {', note: 'the board desk' },
      { code: '      while (open) { }', note: 'spins on the volatile flag — exits promptly' },
      { code: '      System.out.println("signups = " + signups);', note: 'a racy read?' },
      { code: '      if (latest != null) {', note: 'another racy read?' },
      { code: '        System.out.println("rows = " + latest.rows);', note: 'a racy read of the interior?' },
      { code: '      }', note: 'the audit decides, pair by pair' },
      { code: '    });', note: 'which pairs conflict, and which are ordered?' },
      { code: '    deskA.start();', note: 'the shift runs' },
      { code: '    deskB.start();', note: 'the audit is now your job' },
      { code: '  }', note: 'the answers wait in Illustration 2' },
      { code: '}', note: 'three fields, three verdicts' },
    ],
    note: 'Desk A touches signups (read and write), latest (write) and open (volatile write). Desk B touches open (read), signups (read), latest (read) and latest.rows (read). The audit pairs them: same variable, a write present, an edge or none.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Find the data races in a two-desk shift and remove each by a rule',
    steps: [
      'Take the fields one by one. signups: desk A reads and writes it, desk B reads it. Conflicting accesses. A write is present. And no edge orders A’s write against B’s read. That is race 1. Its cure is the club ledger lock. Rule 2’s unlock → lock edge orders the whole batch before the board read.',
      'So, examine open: desk A writes it, desk B reads it. Conflicting too. A write is present. But open is volatile. Rule 3 orders A’s write of false before B’s subsequent read. So this pair is not a race. It is exactly the pair the modifier exists for. And the loop that exits promptly is the edge made visible.',
      'Now, take latest: desk A writes the reference, desk B reads it. Conflicting again. And latest is plain. That is race 2 — a worse one than the first. Why worse? What may arrive half-built is a whole object rather than one number.',
      'Check the cures for race 2. Cure one: declare latest volatile. Rule 3 orders the publish before the read, and program order inside desk A carries the constructor’s writes into the volatile publish — a piggy-back. Cure two: publish and read inside the lock. Rule 2 carries it. Cure three: make rows final and ride the final-field guarantee this lesson prices below.',
      'Hence the audit’s verdict. Two races. Each removed by a named rule. And one pair that only looked racy but was already ordered. The test never changes. Same variable? A write present? And does an edge or a chain order the pair?',
    ],
    answer: 'Races: signups (desk A’s read-modify-write against desk B’s read) and latest (desk A’s publish against desk B’s read). The volatile pair on open is ordered by rule 3 and never raced. Remove race 1 with the monitor rule; remove race 2 with the volatile rule, the monitor rule, or the final-field guarantee.',
  },
  {
    kind: 'heading',
    text: 'The unlock that carries everything',
  },
  {
    kind: 'para',
    text: 'Now the constructive half of the lesson. What does a lock edge carry when you actually use one? Return to the club ledger. It is the same lock that fixed 7.1’s counter. Desk A takes the ledger lock and completes its sign-up batch inside. Every one of its 1,000 rows is written under the monitor — plain fields and guarded fields alike. Then it releases. Desk B acquires the same lock. Now the census says what the unlock → lock edge of rule 2 carries. Not the guarded field. Not the batch. Everything. Every write desk A performed before the release — however plain, however unguarded — becomes visible to desk B after the acquire. The ledger reads complete, not half.',
  },
  {
    kind: 'algorithm',
    title: 'The two-desk ledger — the edge takes the plain fields too',
    lines: [
      { code: 'public class SignupLedger {', note: 'the club ledger, lock-guarded' },
      { code: '  private long rows = 0;', note: 'guarded by this' },
      { code: '  private String trail = "none";', note: 'plain — yet carried by the same edge' },
      { code: '  public synchronized void addBatch(String t, long n) {', note: 'desk A: the whole batch inside' },
      { code: '    trail = t;', note: 'a plain write, made before the release' },
      { code: '    rows = rows + n;', note: 'the guarded write, before the release too' },
      { code: '  }', note: 'the unlock at the end of the method' },
      { code: '  public synchronized String readTrail() {', note: 'desk B: the read inside the same lock' },
      { code: '    return trail;', note: 'guaranteed the fresh value — the edge carried it' },
      { code: '  }', note: 'an acquire preceded this read' },
      { code: '}', note: 'had readTrail not been synchronized — no promise' },
    ],
    note: 'The chain is the whole story: desk A’s write of trail happens-before its unlock by rule 1; the unlock happens-before desk B’s lock by rule 2; the lock happens-before the read of trail by rule 1 again. Piggy-back the three links and readTrail is guaranteed to return the trail desk A wrote — even though trail is a plain, unguarded, non-volatile field.',
  },
  {
    kind: 'table',
    caption: 'What the unlock → lock edge carries — and what it does not. The edge is a bridge with two on-ramps, not a broadcast.',
    head: ['The access', 'Where it sits', 'The verdict'],
    rows: [
      ['desk A’s guarded write of rows', 'inside the lock, before the release', 'carried — visible to desk B after the acquire'],
      ['desk A’s plain write of trail', 'inside the lock, before the release', 'carried — the edge takes everything before the release, plain fields included'],
      ['a write desk A performs after releasing', 'outside the lock, after the release', 'no promise — the edge ends at the release'],
      ['desk C’s plain read of trail', 'no acquire — outside the lock entirely', 'no promise — the edge serves only its two ends'],
    ],
  },
  {
    kind: 'para',
    text: 'This is the half of the synchronized fix that 7.1 priced only implicitly. The lock bought exclusion — one desk at a time. That exclusion produced the 2,000-exact total. But the lock also bought rule 2’s edge. The edge is what made the total observable. A desk that printed the counter after acquiring the lock was guaranteed to see the completed work. A desk that printed it without the lock — every add correct, every exclusion honoured — could still have printed a stale number. So hold this carefully. Correct results and visible results are different purchases. And the lock is one of the only keywords that buys both at once. Volatile buys the edge without exclusion. The atomic classes buy atomicity and ride the volatile rule for their memory semantics. Each door is priced by which edges it creates.',
  },
  {
    kind: 'para',
    text: 'One more guarantee closes the census. It is the strangest one. There is a case where even a racy publication is forgiven. Make the Batch interior final — rows becomes a final field. Then the contract steps in, uninvited. The **final-field guarantee** — the JMM’s freeze on fields declared final: a properly constructed object with final fields is seen with its final fields set, even through a data race on the publication. The JVM is required to make the constructor’s writes to final fields — and to everything reachable only through them — visible to any thread that obtains the reference. The writes freeze when the constructor completes. The publication cannot be reordered ahead of them. Desk B may still see null — the race on latest remains a race. But it can never again see a non-null latest with rows = 0. The half-built interior is off the menu.',
  },
  {
    kind: 'algorithm',
    title: 'The final Batch — the guarantee rides the final field',
    lines: [
      { code: 'class FinalBatch {', note: 'the same tiny ledger, one word changed' },
      { code: '  final int rows;', note: 'final — the guarantee rides it' },
      { code: '  FinalBatch(int rows) {', note: 'proper construction' },
      { code: '    this.rows = rows;', note: 'the constructor’s write, frozen at completion' },
      { code: '  }', note: 'this never escapes — the boundary 7.3 prices' },
      { code: '}', note: 'published racy or safe, the finals are seen set' },
    ],
    note: 'Change one word in the publication walk — rows becomes final — and the half-built observation disappears from the menu while the race on latest remains: desk B may still see null, but through a non-null reference, rows is guaranteed to read 1,000. The freeze covers the final fields and everything reachable only through them.',
  },
  {
    kind: 'para',
    text: 'Price the guarantee’s limits honestly. The exam desk tests them. The real one does too. The freeze covers the object as constructed: the final fields set by the constructor, and the objects reachable only through those fields. It does not bless later mutation. If the object is mutable and someone writes to it after construction, those writes need their own edges. The guarantee does not follow the object into its mutable life. And it presumes proper construction: this must never escape the constructor. That is the leak where a constructor publishes the half-built object to the outside world — 7.3 prices it as the this-escape. A record — lesson 3.3’s carrier — is the natural fit here. Every component final by design. No setters to remove. That is precisely the ground the next lesson builds on.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The final-field guarantee',
    text: 'A properly constructed object with final fields is seen with its final fields set — even through a data race on the publication. The constructor’s writes to final fields, and to everything reachable only through those fields, are frozen at construction. They cannot be reordered with the publication. So the race on the reference may still show null. But never a half-built interior. This is the guarantee 7.3 builds the whole immutability recipe on.',
  },
  {
    kind: 'para',
    text: 'Close with the border between books. Drawing it precisely is itself a skill. The Operating Systems volume owns the scheduling theory. The ready queue. The quantum. The dispatch decision. That is WHEN a thread runs. This volume owns the Java memory contract. That is WHAT a running thread may see. Two different questions. Two different shelves. One machine underneath. The OS book’s first chapter priced the dispatcher. This lesson priced the visibility. In 7.1, the scheduler’s pause between two bytecode steps created the window for the lost update. In this lesson, the contract’s missing edge created the invisible write. The first problem is cured by exclusion. The second is cured by edges. And confusing the two cures is the classic interview stumble.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Two books, one machine',
    text: 'The Operating Systems volume owns the scheduling theory: the queue, the quantum, the dispatch — when a thread gets the core. This chapter owns the Java memory contract: which reads may see which writes — what a thread observes when it runs. So the scheduler decides when. The contract decides what. Cross-reference the one. Master the other. And never blur the two questions into one.',
  },
  {
    kind: 'para',
    text: 'The OCP registers cash this lesson directly, in three standing families. Family one, rule recognition: given a pair of actions, name which of the five edges orders them. Illustration 1 is that family in miniature. Family two, race identification: given a walk, find the conflicting pairs left unordered and name the cure. Illustration 2 is that family. Family three, the volatile-versus-synchronized distinction: volatile gives rule 3’s edge — visibility and ordering — but never atomicity for counter++. A monitor gives exclusion and rule 2’s **carrying edge** — the edge that hauls every pre-release write across with it — buying atomicity for compound actions as well. Can you do all three families? If you can do both illustrations and recite that last sentence, you can.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCP lens',
    text: 'Three standing question families. Rule recognition: which edge orders this pair? Check the arrow’s direction before answering. Race identification: same variable, a write present, no edge — name it and name the cure. And volatile versus synchronized: visibility and ordering but never atomicity, versus exclusion plus the edge that carries everything before the release. The five rules, the definition, the distinction: the census in three questions.',
  },
  {
    kind: 'para',
    text: 'The broken counter broke because nothing ordered it. Every fix worked because it supplied edges. The half-built ledger was repaired the same way — or escaped entirely by the final-field freeze. That completes the contract. And it sets up the deepest move in the chapter. An object that cannot change after construction has nothing to race over. No edges are needed for reads that can never be wrong. Every desk reads the same truth, forever. That is 7.3, the immutability lesson: the recipe (no setters, all fields final, the class final, defensive copies), the four safe-publication doors, and the record cashing 3.3’s promise. The final-field guarantee you just learned was its first brick.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Publication',
        def: 'Making an object visible to another thread — typically by storing its reference into a field the other thread reads. Publishing is a write like any other. And it needs an edge like any other.',
      },
      {
        term: 'Improperly published object',
        def: 'An object made visible through a non-volatile, non-synchronised field. The publishing write races with the reader. So the reader may see the reference while the constructor’s field writes are still unobserved.',
      },
      {
        term: 'Final-field guarantee',
        def: 'The JMM’s freeze: a properly constructed object with final fields is seen with its final fields set, even through a data race on the publication. The interior is guaranteed; the reference may still be null.',
      },
      {
        term: 'The carrying edge',
        def: 'What rule 2 gives a lock. The unlock happens-before the subsequent lock. And the edge carries everything the releasing thread did before the release — plain fields included — into everything the acquiring thread does after the acquire.',
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'What exactly is the Java Memory Model?',
        options: [
          'A description of the CPU’s cache hierarchy that the JVM must mirror exactly',
          'The contract that says which reads may see which writes — without it, the compiler and the CPU may reorder freely and the program has no promises',
          'The scheduler’s policy for dividing the quantum among the threads',
          'A class in the standard library that programs import to obtain thread safety',
          'The garbage collector’s promise that objects are collected in program order',
        ],
        answer: 1,
        explain: 'Option 1 is the verdict itself. The JMM is a contract about read-write visibility. Outside its guarantees, reordering is free. Option 0 confuses the contract with one particular machine. The JMM exists precisely to shield Java from every different hardware memory model. Option 2 belongs to the Operating Systems volume. Scheduling decides when threads run, not what they may see. Option 3 invents an API. No import makes a program thread-safe. The guarantees come from synchronized, volatile, start and join — not from a library class. Option 4 is doubly wrong. Collection order has nothing to do with visibility. And the collector lives under the contract, not above it.',
      },
      {
        q: 'Four of the five are happens-before rules that Java guarantees. Which one is NOT a rule?',
        options: [
          'Program order: each action in a thread happens-before every later action in that thread',
          'A monitor unlock happens-before every subsequent lock of that same monitor',
          'A volatile write happens-before every subsequent read of that same field',
          'A volatile read happens-before every subsequent write of that same field',
          'A call to Thread.start happens-before every action in the started thread',
        ],
        answer: 3,
        explain: 'Option 3 is the impostor. The volatile rule runs write-then-read. A write happens-before every subsequent read. So the inverted direction is guaranteed nothing. Options 0, 1, 2 and 4 are rules 1, 2, 3 and 4 of the census, quoted straight. The join rule — everything in a thread happens-before the join that returns — completes the five. The exam desk loves this inversion. Check the direction of every edge before answering.',
      },
      {
        q: 'Desk A publishes a freshly constructed object through a plain, non-volatile, non-synchronised static field. Desk B reads the field, then reads a field of the object. What may desk B honestly observe?',
        options: [
          'Only two outcomes: null, or the fully constructed object — half-built states cannot happen in Java',
          'A compile-time error, because the compiler refuses racy publications',
          'Only null forever, because a plain field’s write is never visible to another thread',
          'A non-null reference whose interior field still holds its default — the constructor’s write not yet observed — a half-built, improperly published object',
          'A null reference while the interior field reads 1,000 — the object without its reference',
        ],
        answer: 3,
        explain: 'Option 3 is the publication walk. The reference write may become visible before the constructor’s field write. So desk B sees a non-null reference over an interior still at its default. The JMM calls this an improperly published object. Its state may even appear to change later, when the delayed write lands. Option 0 is the whiteboard illusion. Reordering puts a third outcome on the menu. Option 1 invents a compiler guarantee. Races compile happily and fail silently. Option 2 overstates staleness. A plain write is not forbidden to be seen — merely not promised. So non-null observations happen constantly. Option 4 reverses the physics. Desk B reads the interior only through the reference. It cannot read a field of an object it cannot see.',
      },
      {
        q: 'A program is called correctly synchronised when which condition holds?',
        options: [
          'It contains no data races — every pair of conflicting accesses to the same variable is ordered by happens-before',
          'It uses at least one synchronized block somewhere in the program',
          'All of its shared variables are declared static',
          'It ran 1,000 times during testing and never lost an update',
          'Every thread it starts is joined before the program exits',
        ],
        answer: 0,
        explain: 'Option 0 is the definition. Conflicting means the same variable with at least one write present. Correctly synchronised means every such pair is ordered by an edge or a chain. Such a program is guaranteed to behave as if sequentially consistent. Option 1 fails because one synchronized block does not order accesses that bypass it. A program can hold locks and still race elsewhere. Option 2 is backwards. Static fields are the ones most easily shared and most easily raced. Option 3 is testing’s oldest trap. The machine improvises differently run to run. That is exactly why 7.1’s broken counter printed a different wrong number each time. Option 4 confuses lifecycle discipline with race freedom. join orders what it orders. Accesses outside the bracket stay unordered.',
      },
      {
        q: 'Desk A completes its whole 1,000-row sign-up batch inside the club ledger lock and releases it. Desk B then acquires the same lock and reads. What does the unlock → lock edge guarantee?',
        options: [
          'Only the guarded counter field is visible to desk B',
          'Nothing, unless the shared fields are also declared volatile',
          'Only the writes desk A performed after the release',
          'That the two desks must run on the same CPU core',
          'Everything desk A did before the release — the whole batch, plain fields included — is visible to desk B after the acquire',
        ],
        answer: 4,
        explain: 'Option 4 is the two-desk ledger walk. The unlock happens-before the subsequent lock. By the piggy-back rule, the edge carries everything desk A did before the release — plain writes included — into everything desk B does after the acquire. The ledger reads complete, not half. Option 0 sells the edge short. It is not a per-field escort. It is a hand-off of everything before it. Option 1 invents a double tariff. The monitor edge exists without volatile, and volatile exists without monitors. Option 2 reverses the edge. Only pre-release work is carried. Post-release writes are back in the free zone. Option 3 misunderstands the mechanism. The guarantee comes from the contract and its barriers — not from co-locating threads on one core.',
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
            q: 'Five edges arrive at the audit desk. Name the rule that carries each. (a) Desk A writes the int slots = 12. Later, in the same method, it reads slots to print the roster. (b) Asha unlocks the roster monitor. Divya acquires that same monitor a moment later. (c) The closing desk writes the volatile open = false. The front desk reads open afterwards and stops serving. (d) The main desk fills the plain int roster = 5. Then it calls start() on Bala’s desk thread, which reads roster inside run(). (e) Esha’s desk thread writes the plain int km = 412. The main desk returns from join() and reads km.',
            solution: [
              'Take edge (a): both actions belong to one thread. The write and the later read of slots sit in desk A’s own method. So rule 1, program order, carries it. The print is guaranteed to see 12.',
              'So, take edge (b): one monitor. An unlock, then a subsequent lock. Rule 2 carries it. And everything Asha did before her release becomes visible to Divya after her acquire.',
              'Now, edge (c): one volatile field. A write, then a subsequent read. Rule 3 carries it. That is exactly why the front desk’s loop stops. The read is guaranteed to see false.',
              'Check edge (d): the write of roster happens before start() by program order in the main desk. And rule 4 orders start() before every action in the started thread. Chained, Bala’s read is guaranteed to see the 5 members.',
              'Hence edge (e): rule 5 orders everything in Esha’s run() before the join that returns. So the main desk’s read of km is guaranteed to see 412. A plain field — visible because the lifecycle edge carried it.',
            ],
            answer: 'Edge a — rule 1; edge b — rule 2; edge c — rule 3; edge d — rule 4; edge e — rule 5. Every inter-thread guarantee in Java is one of the five rules or a chain of them.',
          },
          {
            q: 'The atomicity census against the ordering census. Two desks share a volatile int signups. Each desk runs signups++ a total of 1,000 times — an honest 2,000 across the club year. Explain exactly what rule 3 guarantees for the volatile field. And explain exactly why the final total can still fall below 2,000.',
            solution: [
              'Take what rule 3 says: a volatile write happens-before every subsequent read of that same field. So every desk’s read is guaranteed to see the most recent write. No desk ever works from a stale value.',
              'So, take the census of one increment: signups++ is three actions. Read the value. Add one. Write it back. Rule 3 orders volatile accesses of the field. It does not — and cannot — merge three actions into one.',
              'Now, run the tiny lost-update walk with perfectly fresh values. Both desks read 41. Both are guaranteed to see 41, because visibility is perfect. Then both add one. Both write 42. Two writes land. One increment is lost. The honest 43 never arrives.',
              'Check the arithmetic honestly. 2,000 increments, each reading a fresh value, can still total fewer than 2,000. Why? Interleaving between the steps — not staleness — is what loses the update.',
              'Hence 7.1’s volatile verdict, now derived rather than asserted. Visibility and ordering: yes. Atomicity for a compound operation: never. The cure is exclusion — the lock — or the compare-and-swap door. Not a stronger adjective on the field.',
            ],
            answer: 'Rule 3 guarantees every read the latest write — nothing more. signups++ remains read-add-write, two desks may interleave between any two of the three steps, and the total can fall below the honest 2,000.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The TrailBoard witness. Desk A runs fee = 500 and then open = true on two plain static fields. Desk B spins on open and then prints fee. List desk B’s three honest outcomes. For each one, name the freedom that produces it.',
            solution: [
              'Take outcome one: desk B prints fee = 500. This is what the whiteboard picture expects. It is allowed. But it is a coincidence of timing, not a promise. Why? Nothing orders the two writes against desk B’s reads.',
              'So, outcome two: desk B prints fee = 0. The write to open became visible while the write to fee was still in flight. The caches delivered one and delayed the other — or the pair was reordered. So desk B sees the flag true and the fee still at its default 0.',
              'Now, outcome three: desk B prints nothing at all, ever. The read of open may be hoisted out of the spin loop by the compiler. Or it may be served forever from desk B’s own cached copy. Either way the loop never ends. That is 7.1’s stop-flag walk, explained at the machine level.',
              'Check the pattern. Each outcome is produced by one of the three games — reordering, delaying, hoisting. And each game is legal for one precise reason: no happens-before edge orders desk A’s writes against desk B’s reads.',
              'Hence the moral of the witness. An unordered program is not a program with one wrong answer. It is a program with a menu of answers. And the machine picks from the menu differently every run. The variance is the lesson.',
            ],
            answer: 'The three outcomes: fee = 500 (lucky timing, never guaranteed); fee = 0 (the open write overtook the fee write); no print at all (the open read never sees true — hoisted or cached). All three are legal, because no edge orders the pair.',
          },
          {
            q: 'The lifecycle hand-off, both directions. The main desk writes the plain int batch = 1000. Then it starts deskB, which reads batch and writes the plain int total = 1000. Then the main desk joins deskB and prints total. No lock. No volatile anywhere. Prove both reads are guaranteed, naming every edge. And state exactly where the guarantees end.',
            solution: [
              'Take the outbound chain. The write batch = 1000 happens-before the call to start() by rule 1 in the main desk. And rule 4 orders start() before every action in deskB’s run(). Chained by the piggy-back rule, the write happens-before deskB’s read.',
              'So, deskB’s read of batch is guaranteed to see 1,000. With no lock and no volatile. The edge is a gift of the lifecycle.',
              'Now, the inbound chain. deskB’s write total = 1000 happens inside run(). Rule 5 orders everything in run() before the join that returns. And the print sits after join() by rule 1 in the main desk. Chained, the write happens-before the print.',
              'Check the boundary honestly. Had the main desk printed total before calling join(), that access would sit on no edge at all. Had it written batch after start() returned — the same. The free zone again.',
              'Hence the pattern’s name. start() hands a fully visible world to the new thread. join() collects the finished world back. The lifecycle edges are the only free inter-thread guarantees Java gives. Use them where they fit. And nowhere else.',
            ],
            answer: 'Both reads are guaranteed: batch = 1000 by rule 1 feeding rule 4, and total = 1000 by rule 5 feeding rule 1. The guarantees exist only at the exact edges — reads before join() returns and writes after start() has are unordered.',
          },
          {
            q: 'The unlock that carries everything. Inside the club ledger lock, desk A writes the plain field trail to the value Kalsubai. Then it writes rows = rows + 1000, and releases. rows is guarded; trail is not. Desk B acquires the same lock and calls readTrail(). A third desk, C, reads trail through a plain getter with no lock at all. State what desk B is guaranteed to see. State what desk C may see. And say why the two answers differ.',
            solution: [
              'Take desk A’s interior. Both writes happen before the release — the plain write of trail and the guarded write of rows. And rule 1 orders each of them before the unlock inside desk A’s thread.',
              'So, take the crossing. Rule 2 orders desk A’s unlock before desk B’s subsequent lock of the same monitor. And by the piggy-back rule the whole chain — trail written, then unlock, then lock, then read — is ordered end to end.',
              'Now, desk B’s verdict. readTrail() is guaranteed to return Kalsubai. The ledger reads complete, not half. The unlock → lock edge carried everything desk A did before the release, the plain write included.',
              'Check desk C. A plain getter acquires no monitor. So no edge reaches C from desk A’s unlock. C may read the stale none. It may read the fresh Kalsubai. It may read anything the machine is licensed to show. Because the edge serves only its two ends.',
              'Hence the audit rule. An edge is a bridge with two on-ramps, not a broadcast. Everything before the release is visible after the acquire — to those who acquire.',
            ],
            answer: 'Desk B is guaranteed Kalsubai — the edge carries every pre-release write, plain fields included. Desk C gets no guarantee at all, because no edge reaches a lock-free reader.',
            figures: [
              {
                caption: 'The two-desk timeline. Desk A’s whole batch sits inside the lock. The rule-2 edge runs from the release to desk B’s acquire. The band carries everything desk A did before the release into desk B’s reads. And desk C stands outside the lock, on no edge.',
                svg: jav72CarrySvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The half-built ledger, door by door. The FrontDesk program publishes a fresh Batch(1000) through a plain static field. The interior field rows is not final. Price the walk first. Then price three doors out of it. Door one: declare the publish field volatile. Door two: publish and read under the ledger lock. Door three: declare rows final. For each door, name the rule or the guarantee that does the work.',
            solution: [
              'Take the race first. Desk A’s write of latest and desk B’s reads of latest and rows are conflicting and unordered. So desk B may see a non-null latest over an interior still at the default 0. That is the improperly published, half-built object. Its state may even appear to change when the delayed write lands.',
              'So, door one — volatile. Rule 3 orders the write of latest before desk B’s read. And rule 1 inside desk A ordered the constructor’s write of rows before the publish. Chained by the piggy-back rule, desk B sees rows = 1,000. The menu of observations collapses to null-or-whole.',
              'Now, door two — the lock. Publish inside synchronized. Read inside the same monitor. That puts rule 2’s unlock → lock edge across the hand-off. And that edge carries everything desk A did before the release — the constructor’s writes included.',
              'Check door three — final. The final-field guarantee is a different kind of door. The publication may still be a data race on latest. Null remains possible. But a properly constructed object with final fields is seen with its final fields set. Desk B can never read rows = 0 through a non-null reference.',
              'Hence the ranking the next lesson cashes. The volatile and lock doors order the publication. The final door guarantees the interior. And the deepest door of all removes the mutability — the immutable Batch that 7.3 builds on this guarantee.',
            ],
            answer: 'Volatile — rule 3 plus the piggy-back chain; lock — rule 2’s edge carries all pre-release writes; final — the final-field guarantee forgives the racy publication. Each door removes the half-built read; only immutability, next lesson, removes the shared mutable state itself.',
          },
          {
            q: 'A full-chain audit. Desk A first writes the plain int seats = 12. Then it writes the volatile boolean ready = true. Desk B spins on ready. When it reads true, it reads seats and prints it. Only then does it acquire the club ledger monitor and read the plain int total. Desk A had earlier set total to 6,000 — the Kalsubai DayTrip fee of 500 across 12 seats — before releasing that same monitor. Prove both prints are guaranteed, naming every edge. Then state the audit method.',
            solution: [
              'Take chain one, seat by seat. seats = 12 happens-before ready = true by rule 1 inside desk A. The volatile write happens-before desk B’s read of ready by rule 3. And desk B’s read of ready happens-before desk B’s read of seats by rule 1 inside desk B.',
              'So, chain the three edges by the piggy-back rule. seats = 12 happens-before the read of seats. The print is guaranteed to show 12 — even though seats is a plain, unlocked, un-volatile field. The volatile field ordered the door. Program order carried the cargo through it.',
              'Now, chain two. Desk A’s total = 6000 happens-before its unlock by rule 1. The unlock happens-before desk B’s lock by rule 2. And the lock happens-before the read of total by rule 1 inside desk B. Chained, the read is guaranteed 6,000.',
              'Check both chains for gaps. Every link is one of the five rules. Program order feeding an edge. The edge feeding program order. And no link is missing. So no conflicting pair is left unordered on either path. No data race where it matters.',
              'Hence the audit method to carry to the exam desk and the real one. To certify a read, walk backwards from the read to the write it needs. Name each edge. The first gap you cannot fill is the data race. And the rule you would have needed there is the fix.',
            ],
            answer: 'The seats print is guaranteed 12 (rule 1 → rule 3 → rule 1); the total read is guaranteed 6,000 (rule 1 → rule 2 → rule 1). Certify reads by walking the chain backwards; a gap is the race.',
            figures: [
              {
                caption: 'The piggy-back audit as two chains. The volatile chain (rule 1, rule 3, rule 1) carries seats = 12 to desk B’s print. The monitor chain (rule 1, rule 2, rule 1) carries total = 6,000 to desk B’s read. Every link named.',
                svg: jav72ChainSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 73 part part-jav73-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE LOCK TAX VERSUS THE FINAL SEAL: on the left,    */
/* 7.1's lock door taxing every reader of a mutable ledger; on the     */
/* right, the immutable roster sealed at construction — no door, no    */
/* queue, no race, every desk reads the same truth forever.            */
/* ------------------------------------------------------------------ */

function jav73SealSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 440" role="img" aria-label="The lock tax versus the final seal. Left — the lock door of lesson 7.1: a mutable ledger behind one intrinsic lock, marked LOCKED; desk A holds the lock and reads while desk B and any other reader wait in the queue; every reader pays acquire, read, release. Right — the final seal: an immutable ledger carrying Kalsubai 1,646 m, Harishchandragad 1,422 m and Rajgad 1,318 m, with no setters and no mutation doors; desk A and desk B read at the same moment and no reader ever waits — no lock, no queue, no race. Bottom law: the lock taxes every reader of mutable state; the sealed ledger needs no door at all — a state that cannot change after construction is thread-safe by construction.">`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the lock tax versus the final seal</text>`)
  // left panel — the lock door
  parts.push(`<rect x="24" y="48" width="360" height="296" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="204" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">THE LOCK DOOR — 7.1’s tax</text>`)
  parts.push(`<text x="204" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">a mutable ledger behind one lock</text>`)
  parts.push(`<rect x="150" y="106" width="108" height="104" rx="6" fill="#1e293b"/>`)
  parts.push(`<circle cx="204" cy="148" r="6" fill="#e2e8f0"/>`)
  parts.push(`<rect x="201" y="152" width="6" height="14" fill="#e2e8f0"/>`)
  parts.push(`<text x="204" y="198" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">LOCKED</text>`)
  const queue = [
    { y: 222, label: 'desk A — holds the lock, reading', border: '#059669' },
    { y: 252, label: 'desk B — waits in the queue', border: '#d97706' },
    { y: 282, label: 'any other reader — waits too', border: '#64748b' },
  ]
  for (const q of queue) {
    parts.push(`<rect x="54" y="${q.y}" width="300" height="26" rx="6" fill="#334155" stroke="${q.border}" stroke-width="1.5"/>`)
    parts.push(`<text x="204" y="${q.y + 18}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${q.label}</text>`)
  }
  parts.push(`<text x="204" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">acquire → read → release — the tax on every read</text>`)
  // right panel — the final seal
  parts.push(`<rect x="416" y="48" width="360" height="296" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="596" y="74" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">THE FINAL SEAL — no door at all</text>`)
  parts.push(`<text x="596" y="94" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">an immutable ledger — state fixed at construction</text>`)
  parts.push(`<rect x="442" y="106" width="308" height="104" rx="6" fill="#1e293b"/>`)
  parts.push(`<text x="596" y="130" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">THE SEALED LEDGER</text>`)
  parts.push(`<text x="596" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">Kalsubai 1,646 m</text>`)
  parts.push(`<text x="596" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">Harishchandragad 1,422 m · Rajgad 1,318 m</text>`)
  parts.push(`<text x="596" y="196" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">no setters · no mutation doors</text>`)
  const free = [
    { y: 222, label: 'desk A — reads now', border: '#059669' },
    { y: 252, label: 'desk B — reads at the same moment', border: '#059669' },
    { y: 282, label: 'any reader — never waits', border: '#059669' },
  ]
  for (const r of free) {
    parts.push(`<rect x="446" y="${r.y}" width="300" height="26" rx="6" fill="#334155" stroke="${r.border}" stroke-width="1.5"/>`)
    parts.push(`<text x="596" y="${r.y + 18}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">${r.label}</text>`)
  }
  parts.push(`<text x="596" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">no lock · no queue · no race — the same truth forever</text>`)
  // the law strip
  parts.push(`<rect x="24" y="368" width="752" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="392" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the lock taxes every reader of mutable state — the sealed ledger needs no door at all</text>`)
  parts.push(`<text x="400" y="412" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">a state that cannot change after construction is thread-safe by construction</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 7.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson72: Lesson = {
  id: 'jav-happens-before',
  number: '7.2',
  title: 'The Memory Model’s Happens-Before',
  concepts: [
    'the JMM verdict: the Java Memory Model is the CONTRACT that says which reads may see which writes — without it the compiler and the CPU may reorder freely and the program has no promises; the broken counter was not bad luck, the machine was ALLOWED',
    'the reordering honesty: the compiler may reorder, the CPU may reorder, the caches may delay — the single-threaded illusion is preserved, the multi-threaded program sees through it; a single thread never notices, two desks do',
    'THE HAPPENS-BEFORE CENSUS, five rules: (1) program order within one thread; (2) a monitor UNLOCK happens-before every subsequent LOCK of the same monitor; (3) a volatile WRITE happens-before every subsequent read of that field; (4) Thread.start happens-before everything in the started thread; (5) everything in a thread happens-before the join that returns; the piggy-back rule: A before B before C chains — the rules are transitive',
    'THE DATA RACE DEFINED: two conflicting accesses (at least one a write) to the same variable, unordered by happens-before — a correctly synchronised program has NONE; THE PUBLICATION WALK: a freshly constructed object published through a non-volatile, non-synchronised field may be seen HALF-BUILT (a default observed before the constructor ran) — an improperly published object',
    'the two-desk ledger and the close: the unlock-lock edge carries EVERYTHING desk A did before the release; the final-field guarantee (a properly constructed object with final fields is seen with its final fields set — even through a data race on the publication); the OS cross-reference: Operating Systems owns the scheduling theory, this chapter owns the Java memory contract',
  ],
  objectives: [
    'recite the five happens-before rules and say what each legitimises',
    'identify the data races in a two-desk walk and remove each by a rule',
    'explain the reordering honesty with the single-threaded illusion',
    'walk the publication failure and name the improperly published object',
    'carry a batch through the unlock-lock edge and say what the acquiring desk sees',
  ],
  prerequisites: [
    'jav-atomicity-visibility',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-jcip',
  ],
  blocks: [...blocks72a, ...blocks72b, ...blocks72c],
}

