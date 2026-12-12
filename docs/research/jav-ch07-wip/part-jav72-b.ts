import type { Block } from '../../../src/data/library/types'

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
    text: 'Happens-before is a relation between two actions, and the whole contract flows through it. If action A happens-before action B, then B is guaranteed to observe A’s effects — and, through the chaining rule you will meet shortly, everything A itself observed before it happened. If there is no happens-before path from a write to a read, the read is licensed to observe any value the variable has ever held, including the default it was born with — not “probably the latest value,” not “almost always the fresh value”: licensed to any prior value. The relation is written with an arrow, A → B, and the exam desk cares about the direction of every arrow it shows you.',
  },
  {
    kind: 'para',
    text: 'Where do the arrows come from? Exactly five rules create them. One rule is free and private: program order, the ordering inside a single thread. The other four are doors you have already walked through without knowing their legal names: the monitor rule — the intrinsic lock of 7.1 — the volatile rule — the visibility verdict of 7.1 — and the two lifecycle rules, start and join. Every inter-thread guarantee in the entire Java platform is one of these five edges or a chain built from them. That is not rhetoric; it is the specification.',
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
    caption: 'The five rules of the happens-before census, each drawn as one ordered edge: program order inside one thread; the unlock → lock edge between the two desks on the same monitor; the volatile write → read edge on one field; start() handing a fully visible world to the started thread; and the whole thread handing its work back through the join that returns. The bottom strip carries the sixth fact: the rules chain.',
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
    text: 'Rule 1 is the quiet one. Program order is free, needs no keyword, and orders everything a thread does — but it orders it only for that thread’s own eyes. Alone, rule 1 cannot carry anything across the aisle between the desks; what makes it powerful is its role as connector. In every chain you will ever audit, program order is the track inside each thread, and the other four rules are the bridges between tracks. That division of labour — track and bridge — is the entire architecture of Java’s guarantees, and it is why the census has five members rather than one.',
  },
  {
    kind: 'para',
    text: 'Rules 2 and 3 are the inter-thread doors, and 7.1 already walked you through both without naming the edges. The intrinsic lock’s famous guarantee — one desk holding the lock excludes the other — is only half of what synchronized buys; the other half is rule 2, the memory half: the unlock happens-before the next lock of that monitor, so the second desk to acquire sees everything the first did before releasing. And the volatile verdict of 7.1 is rule 3 stated exactly: a volatile write happens-before every subsequent read of that same field — visibility and ordering, one write to one read. Neither rule makes counter++ atomic. The increment is a read, an add and a write — three actions — and rule 3 orders the volatile write against subsequent reads of the field, but the two desks’ read-add-write sequences may still interleave between the steps. Fresh values, interleaved steps: the same lost update with perfect eyesight.',
  },
  {
    kind: 'para',
    text: 'Rules 4 and 5 are the lifecycle edges, and they are the only free inter-thread guarantees Java gives. Rule 4 hands a fully visible world to a new thread: everything the parent did before calling start() is visible inside run(), no lock needed — which is why “prepare the shared data, then start the thread” is a correct pattern, and why writing the data after start() is not. Rule 5 collects the finished world back: everything the thread did is visible to whoever returns from join() on it. Between them, start and join bracket a thread’s life with edges; the danger zone is everything outside the bracket — reads before join returns, writes after start has.',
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
    text: 'Walk the program with the census in hand. The main desk writes stamped = 500 — plain field, no lock, no volatile — and then starts deskB. Rule 4 orders that write into deskB’s run(), so the read inside run() is guaranteed to print 500; nothing else ordered it. DeskB then writes stamped = 1000, still plain, and the main desk joins. Rule 5 orders that write before the return of join(), so the print after join is guaranteed 1,000. No lock was taken anywhere in the program, and yet both prints are guaranteed — the edges came from the lifecycle, not from a monitor. The honesty cuts the same way: had the main desk printed stamped before join(), or written it after start() returned, that access would sit on no edge at all.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Order five given edges and name the rule that carries each',
    steps: [
      'Take edge 1: desk A writes fee = 500 and later, in the same method, reads fee back to print a receipt. Both actions belong to one thread, so rule 1 — program order — carries the edge: the print is guaranteed to see 500, and no other rule is needed.',
      'So, take edge 2: Asha unlocks the roster monitor, and a moment later Divya acquires that same monitor. One monitor, an unlock followed by a subsequent lock — rule 2 carries the edge, and (the part this lesson adds) the edge carries everything Asha did before her release.',
      'Now, edge 3: the closing desk writes the volatile open = false, and the front desk reads open afterwards and stops serving. One volatile field, a write then a subsequent read — rule 3 carries it; note that it orders the pair, and never claims the flag flip is atomic.',
      'Check edge 4: the main desk fills a plain shared roster with the five members and then calls start() on Bala’s desk thread, which reads the roster inside run(). Rule 4 carries everything before start() into the new thread — Bala is guaranteed to see all five.',
      'Hence edge 5: Esha’s desk thread finishes writing her 412 logged kilometres into the shared sheet, and the main desk returns from join() and reads the sheet. Rule 5 carries everything in her run() out to whoever joined, so the 412 is guaranteed visible.',
    ],
    answer: 'Edge 1 — rule 1 (program order, one thread); edge 2 — rule 2 (monitor unlock → lock); edge 3 — rule 3 (volatile write → read); edge 4 — rule 4 (start); edge 5 — rule 5 (join). Every inter-thread guarantee in Java is one of these five rules or a chain of them.',
  },
  {
    kind: 'para',
    text: 'Five rules, five kinds of edge — and one property that turns five rules into every guarantee the platform ever gives you: happens-before is transitive. If A happens-before B and B happens-before C, then A happens-before C. Practitioners call the technique piggy-backing: an ordinary variable with no rule of its own can ride the edge of a variable that has one. A plain write before a volatile write; a plain read after a volatile read; the volatile pair in between — the plain cargo crosses on the volatile bridge. This is why the census is not five isolated promises but one compositional system, and the audit skill this lesson builds is exactly the skill of reading chains.',
  },
  {
    kind: 'derivation',
    title: 'The piggy-back chain, formally',
    statement: 'If action A happens-before B and B happens-before C, then A happens-before C — happens-before is transitive, so guarantees composed through intermediate actions still order the ends.',
    steps: [
      {
        label: 'Program order, desk A',
        formula: 'W \\rightarrow U',
        explanation: 'Desk A writes the final ledger row W and then releases the monitor U; rule 1 orders the write before the unlock inside desk A’s own thread.',
      },
      {
        label: 'The monitor rule',
        formula: 'U \\rightarrow L',
        explanation: 'Desk A unlocks U, and desk B later locks the same monitor at L; rule 2 orders every unlock before each subsequent lock of that monitor.',
      },
      {
        label: 'Program order, desk B',
        formula: 'L \\rightarrow R',
        explanation: 'Desk B, having acquired the lock at L, reads the ledger at R; rule 1 orders the acquire before the read inside desk B’s own thread.',
      },
      {
        label: 'Transitivity, twice',
        formula: 'W \\rightarrow U \\rightarrow L \\rightarrow R',
        explanation: 'Chaining the three edges by the piggy-back rule gives W before R: desk B’s read is guaranteed to observe desk A’s final row, though no rule mentions W and R together.',
      },
    ],
    result: 'The piggy-back rule: A before B and B before C chains — the safe path is transitive. A guarantee need not be direct; it may ride any chain of edges, and the ends of the chain are as ordered as its links.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The piggy-back rule',
    text: 'If A happens-before B and B happens-before C, then A happens-before C. The five rules are not five separate promises — they compose. Program order feeds the monitor edge; the monitor edge feeds program order again; and a whole batch of plain writes crosses from one desk to the other on the chain. When you audit a program you are auditing for chains, not single edges.',
  },
  {
    kind: 'heading',
    text: 'The data race, defined',
  },
  {
    kind: 'para',
    text: 'With the census in hand, the central definition of the chapter can be stated in one breath. Two accesses conflict when they target the same variable and at least one of them is a write. Two conflicting accesses that are not ordered by happens-before — no edge, no chain, nothing — constitute a data race. And a program with no data races has a name worth remembering: a correctly synchronised program. The definition is deliberately narrow. Two reads never conflict, no matter how many threads perform them. A variable touched by only one thread can never race. Sharing is not the crime; sharing without an edge is.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The data race defined',
    text: 'Two conflicting accesses — at least one a write — to the same variable, unordered by happens-before: that is a data race. A correctly synchronised program has none. The test is always the same two questions: do the accesses conflict (same variable, a write present), and does an edge or a chain of edges order them? No to the second question is the race.',
  },
  {
    kind: 'para',
    text: 'What does a race-free program earn? The most soothing theorem in the memory model: a correctly synchronised program is guaranteed to behave as if sequentially consistent — one global order of all actions, every read seeing the latest write in that order. The whiteboard picture of the club room returns, not because the hardware underneath became honest, but because the program’s edges force every observation that matters to agree with one order. This is the prize the two desks wanted all along: one shared truth. And notice what the theorem does not say. It does not say a program with races is broken in any particular way; it says an unordered program has no story you may rely on, which is worse.',
  },
  {
    kind: 'para',
    text: 'Run the honest census of pairs that only look racy. Locals and parameters never race — they are confined to one thread, each desk’s own notepad, and 7.3 leans on that confinement hard. A volatile write followed by a read of the same field is not a race — rule 3 orders exactly that pair, which is the whole point of the modifier. Accesses bridged by start or join are not races. The question is never “is this variable shared?” but “is this conflicting pair ordered?” — and with the five rules and the chain, you now own the complete rulebook for answering it. What remains is to see the worst thing a data race can buy, and the beautiful thing a lock edge carries when you use one.',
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
