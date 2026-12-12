import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 1 — THE CONTRACT: the Java Memory Model drawn as the    */
/* rulebook standing between the club's two registration desks and the */
/* machine room beneath them — the three games that stay legal unless */
/* an edge of happens-before forbids them.                            */
/* ------------------------------------------------------------------ */

function jav72ContractSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 410" role="img" aria-label="The contract. Desk A and desk B, the two registration desks, sit above a contract plate labelled the Java Memory Model, which says which reads may see which writes. Arrows run from each desk to the contract. Below the contract, three machine boxes: the compiler may reorder the instructions it issues, the CPU may execute out of order, the caches may delay the writes — each game invisible to one thread. A dashed amber line drops from the contract to the machine row, and the bottom strip states the law: one desk alone never notices, two desks see through it.">`)
  parts.push(`<defs><marker id="jav72aArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the memory contract — who may see what, and when</text>`)
  // desk A — the left thread
  parts.push(`<rect x="48" y="44" width="214" height="100" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="155" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">desk A — thread A</text>`)
  parts.push(`<text x="155" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">stamps its 1,000 sign-ups</text>`)
  parts.push(`<text x="155" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">runs on its own core</text>`)
  // desk B — the right thread
  parts.push(`<rect x="538" y="44" width="214" height="100" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="645" y="70" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">desk B — thread B</text>`)
  parts.push(`<text x="645" y="92" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">reads the shared counter</text>`)
  parts.push(`<text x="645" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">runs on its own core</text>`)
  // the contract plate between them
  parts.push(`<rect x="293" y="40" width="214" height="108" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="66" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">THE CONTRACT</text>`)
  parts.push(`<text x="400" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">the Java Memory Model</text>`)
  parts.push(`<text x="400" y="108" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">which reads may see</text>`)
  parts.push(`<text x="400" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">which writes</text>`)
  // the desks touch the contract
  parts.push(`<line x1="262" y1="94" x2="291" y2="94" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav72aArrow)"/>`)
  parts.push(`<line x1="538" y1="94" x2="509" y2="94" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jav72aArrow)"/>`)
  // the drop to the machine row, and the amber honesty between
  parts.push(`<line x1="400" y1="148" x2="400" y2="194" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<text x="400" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706" paint-order="stroke" stroke="#ffffff" stroke-width="4">the machine may play its three games — unless an edge forbids them</text>`)
  // the machine row — three legal games
  parts.push(`<rect x="48" y="196" width="214" height="96" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="155" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the compiler</text>`)
  parts.push(`<text x="155" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">may reorder instructions</text>`)
  parts.push(`<text x="155" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">registers, loop hoisting</text>`)
  parts.push(`<text x="155" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one thread never notices</text>`)
  parts.push(`<rect x="293" y="196" width="214" height="96" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the CPU</text>`)
  parts.push(`<text x="400" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">may execute out of order</text>`)
  parts.push(`<text x="400" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">parallel pipelines</text>`)
  parts.push(`<text x="400" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one thread never notices</text>`)
  parts.push(`<rect x="538" y="196" width="214" height="96" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
  parts.push(`<text x="645" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">the caches</text>`)
  parts.push(`<text x="645" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">may delay the writes</text>`)
  parts.push(`<text x="645" y="264" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">per-core cached copies</text>`)
  parts.push(`<text x="645" y="284" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one thread never notices</text>`)
  // the law strip
  parts.push(`<rect x="48" y="316" width="704" height="76" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="344" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">one desk alone never notices — the as-if-serial illusion holds</text>`)
  parts.push(`<text x="400" y="368" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">two desks see through it — the contract is the only promise between them</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks72a: Block[] = [
  {
    kind: 'heading',
    text: 'Why the machine was allowed to break the counter',
  },
  {
    kind: 'para',
    text: 'Lesson 7.1 ended owing us an answer. The Sahyadri Trek Club opened club year 2026 with two registration desks — two threads — sharing one sign-up counter, each desk stamping 1,000 sign-ups for an honest total of 2,000. The naive counter++ broke: the program observed fewer than 2,000, and — the detail that mattered most — a different wrong number on every run. We named the crime with the atomicity census (counter++ is three steps: read, add, write) and caught the tiny lost update red-handed: both desks read 41, both wrote 42, and the honest 43 never arrived. Two doors then fixed it: the intrinsic lock, which serialised the desks to a 2,000-exact total, and the compare-and-swap inside AtomicLong, which reached 2,000 exact without a lock at all. What we never asked is the question this lesson exists to answer: who permitted the machine to behave that way?',
  },
  {
    kind: 'para',
    text: 'The unsettling answer is that nobody malfunctioned. The broken counter was not a compiler bug, not a faulty chip, not a scheduler glitch: every wrong number it ever printed was behaviour the platform is allowed to exhibit. Java deliberately separates what your program says from what the machine does, and between the two stands a written contract that enumerates exactly which observations are guaranteed and which are left to the machine’s discretion. That contract is the Java Memory Model — the JMM — and it is the most misunderstood abbreviation in Java concurrency. Without it there is nothing to argue with: the compiler and the CPU may reorder freely and the program has no promises at all. With it, reasoning about the two desks becomes almost mechanical, because every guarantee arrives as a named, checkable edge between two actions. Ch. 1’s platform bet is cashed here: the threads exist because the JVM is a platform, and a platform must say what its memory promises.',
  },
  {
    kind: 'para',
    text: 'Start from the picture most programmers carry without noticing they carry it: memory as one whiteboard in the club room. A desk writes 42; the write lands instantly; any desk that reads afterwards sees 42; and every desk sees every write in the same order. The formal name for this picture is sequential consistency — one global order of all actions, every read fetching the newest write in that order. It is a lovely picture, and no modern machine promises it. Real compilers reorder the instructions they emit, real processors execute out of order across parallel pipelines, and real memory systems let each core keep its own cached copy of shared data. A language that demanded sequential consistency on this hardware would be forbidding most of what makes computers fast.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Java Memory Model (JMM)',
        def: 'The contract between the Java program and the machine: the rules that say which reads are guaranteed to see which writes. Outside its guarantees the compiler, the CPU and the caches may reorder and delay freely — a program that relies on more has no promises at all.',
      },
      {
        term: 'Action',
        def: 'One step the memory model reasons about — a read or write of a variable, a lock or unlock of a monitor, the start of a thread, the return of a join. Happens-before orders actions, not whole threads and not whole methods.',
      },
      {
        term: 'Sequential consistency',
        def: 'The idealised execution picture — one global order of all actions, every read seeing the newest write in that order. Real hardware does not provide it; a correctly synchronised Java program nevertheless behaves as if it did.',
      },
      {
        term: 'As-if-serial illusion',
        def: 'The guarantee that within one thread, every game the machine plays stays invisible: the thread observes its own actions in the order the source code wrote them. One desk never notices; two desks do.',
      },
      {
        term: 'Memory barrier',
        def: 'The machine-room instruction the JVM inserts wherever the contract requires an edge — the price the hardware pays to keep a promise. Java programmers never write barriers; they write synchronized and volatile, and the JVM places them.',
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The JMM verdict',
    text: 'The Java Memory Model is the contract that says which reads may see which writes. Without it, the compiler and the CPU may reorder freely and the program has no promises. Every guarantee in this chapter — every single one — is a happens-before edge: a written, named, checkable ordering between two actions. No edge, no promise; that is the whole contract in four words.',
  },
  {
    kind: 'para',
    text: 'It helps to picture the JMM as the club’s constitution standing between the two desks and the machine room. The constitution does not control what the machine can do — pipelined execution, register allocation and per-core caches are exactly why modern hardware is fast, and the contract’s authors had no intention of outlawing them. What the constitution controls is what the machine may do unnoticed. Every trick is permitted as long as no single thread can tell the difference; the moment two threads share data, the tricks become visible, and only the contract’s edges forbid them. Performance on one side, promises on the other: the JMM is the negotiated border, and it was drawn deliberately narrow.',
  },
  {
    kind: 'figure',
    caption: 'The contract. The two registration desks sit above the Java Memory Model — the contract that says which reads may see which writes — and beneath it the machine room where three games stay legal: the compiler may reorder the instructions it issues, the CPU may execute out of order, the caches may delay the writes. The bottom strip carries the law: one desk alone never notices, two desks see through it.',
    svg: jav72ContractSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure as a statement of responsibility. The two desks on top are your threads; the contract in the middle is the JMM; the three games at the bottom are the machine’s freedoms. Notice what the contract did not do in 7.1: it did not stop the two desks interleaving their read-add-write steps, because interleaving is the scheduler’s business — the Operating Systems volume on this shelf owns that theory, the queue and the quantum and the dispatch. What the contract owns is visibility and ordering: which write a read may observe. The broken counter varied run to run precisely because, outside the contract’s edges, the machine is free to improvise — and to improvise differently every time. Variance is not noise around the truth. Variance is the truth about an unordered program.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'A contract with a revision number',
    text: 'The happens-before form of the memory model was settled by JSR 133 and ships with Java 5.0 and later; earlier platforms carried an older, looser specification that could not support the guarantees this lesson teaches. Nothing here depends on a vendor or a chip: the JVM inserts the memory barriers — the machine-room instructions that enforce the edges — wherever the contract demands them, on every architecture. Every statement in this lesson assumes Java 5.0 or later, which by now is simply Java.',
  },
  {
    kind: 'heading',
    text: 'The reordering honesty: one desk never notices',
  },
  {
    kind: 'para',
    text: 'Meet the three games by name, because each is legal and each was invisible until the second desk opened. The compiler may reorder: it may issue your statements in a different order than you wrote them, keep a value in a register instead of writing it back, or hoist a read out of a loop — anything, provided one thread alone cannot tell. The CPU may reorder: modern processors run instructions out of order, in parallel pipelines, guessing ahead and discarding wrong guesses. The caches may delay: each core keeps its own copy of recently used memory, and a write may sit in one core’s cache for a while before every other core can observe it. None of these is a defect. All three together are a fair share of why your phone is fast.',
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
    text: 'Here is the smallest club program that catches the machine red-handed — two desks, two shared fields, no locks, no volatile. Desk A prices the Kalsubai DayTrip for the notice board: it writes the fee of 500 rupees first, then flips the board’s open flag to true. Desk B spins on the flag and, the instant it sees true, reads the fee. Under the whiteboard picture of memory, desk B can only ever print 500. Under the actual contract, two other observations are on the menu, and both are legal.',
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
    text: 'Run it enough times and both honest surprises appear. Desk B may print fee = 0: the write to open became visible while the write to fee was still in flight, so desk B saw the pair arrive in the opposite order desk A issued it — a reordering. And desk B may print nothing at all, ever: the read of open may be hoisted out of the spin loop, or served forever from desk B’s own cached copy of false, so the loop never ends — 7.1’s stop-flag walk, now explained at the machine level. Neither behaviour throws; neither warns. The wrong number — or the missing number — arrives silently, exactly as the lost update did.',
  },
  {
    kind: 'table',
    caption: 'Desk B’s three honest observations of the TrailBoard — a program with no edges is a program with a menu, and the machine picks from it run to run.',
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
    text: 'The compiler may reorder, the CPU may reorder, the caches may delay — and the single-threaded illusion is preserved: one thread alone never notices any of it. A multi-threaded program sees straight through the illusion. That is the whole situation: within a thread, the machine is a perfect actor reciting your program in order; between threads, the order is theatre — unless the contract supplies an edge.',
  },
  {
    kind: 'para',
    text: 'Why would the language permit such games at all? Because forbidding them is forbidding speed. The as-if-serial illusion — a thread’s own actions always appear to happen in the order the source code wrote them — is cheap to maintain: the machine must only preserve appearances for the one observer that matters, the thread itself. Sequential consistency across all threads would force the machine to flush caches and stall pipelines at every shared variable, whether or not another thread cared. The JMM’s bargain is sharper: pay the synchronisation cost only where the program declares sharing — at locks, at volatile fields, at thread start and join. The declaration creates the edge; everything undeclared stays free.',
  },
  {
    kind: 'para',
    text: 'So far we have catalogued the machine’s freedoms. The useful half of the contract is its promises: the specific, named situations in which a read is guaranteed to observe a write — and everything that write itself observed. Those promises are collected into one relation, happens-before, and its rulebook holds exactly five rules. Learn them the way you learned the arithmetic tables: by heart, in both directions — what each rule orders, and the far larger world it leaves unordered. The census is next.',
  },
]
