import type { Block, Lesson } from '../../src/data/library/types'
export const blocks7Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The Unit Census — Five Lessons, One Arc',
  },
  {
    kind: 'para',
    text: 'Chapter seven closes here. Four content lessons plus this review make five. Together they answer the one question a growing program cannot dodge. What may happen when two hands touch the same state at once? Picture the club on opening morning. Two registration desks. One shared sign-up counter. That little picture is the whole unit. One counter. Two stamping hands. And a number that has to come out right every single morning. Lesson 7.1 priced the question on a broken counter. It found two distinct failures. An update can be lost in flight. And a write can go un-seen. Lesson 7.2 named the contract underneath: the **Java Memory Model** — the rulebook that says which reads may see which writes. Its **happens-before** rules, the little order-promises, do that work. Lesson 7.3 found the design escape. State that cannot change cannot race. And the unit learned to publish that safe state properly. Lesson 7.4 built the machinery. The **executor** — the clerk who owns the thread lifecycle — runs the tasks. The **Futures** — the little receipts — carry the results home. And the **concurrent collections** make the shared census thread-safe.',
  },
  {
    kind: 'para',
    text: 'The unit’s numbers all belong to one world. Meet it once more before the numbers are spent. The Sahyadri Trek Club lives in Pune. It was founded in 2016, and the club year is 2026. Five members carry the roster: Asha, Bala, Chetan, Divya and Esha. The season walks three trails at three day fees. Kalsubai costs 500 rupees. Harishchandragad costs 450. Rajgad costs 400. And the club year opens with the unit’s founding image. Two registration desks — two threads — share ONE sign-up counter. Each desk stamps its own sign-ups while the other stamps beside it. Can you already feel the trouble? Every census below — the broken counter, the happens-before rules, the immutable merge, the pooled trips — is these desks and these trails again, priced in the unit’s own vocabulary.',
  },
  {
    kind: 'table',
    caption: 'The season’s three trails — the fee census behind the unit’s arithmetic, pinned at the door.',
    head: ['Trail', 'Day fee (rupees)', 'The unit’s pinned walk'],
    rows: [
      ['Kalsubai', '500', 'the DayTrip — 500 × 12 = 6,000, carried home by a Future'],
      ['Harishchandragad', '450', 'the Expedition — 450 × 10 + 2,500 = 7,000, the second Future'],
      ['Rajgad', '400', 'the short trail — the fee pinned for the ledger’s census'],
    ],
  },
  {
    kind: 'para',
    text: 'Lesson 7.1 owned the break itself. Each desk stamps 1,000 sign-ups. So the honest total is 2,000. And the naive counter++ reports FEWER than 2,000. But wait — no fixed broken number exists. The count varies from run to run. And that variance is the lesson itself. Why? Because it proves the failure rides the scheduler, not the code. The **atomicity census** explains why. counter++ is THREE operations. Read the value. Add one. Write it back. And between any two of those steps, the other desk may interleave. The tiny lost-update walk pinned the mechanism. Both desks read 41. Desk A writes 42. Desk B writes 42. The counter holds 42, though two sign-ups happened past 41. One registration is lost. The honest 43 never arrives. And the loss is SILENT. No exception. No warning. Just a wrong number. The 5.1 exceptions at least announced themselves. This failure does not.',
  },
  {
    kind: 'para',
    text: 'The same lesson priced the repairs, and one near-miss. The thread census came first. The Thread object. The Runnable contract — the one-abstract-method echo from 4.2. And the start() versus run() verdict: run is an ordinary call. start alone creates the concurrency. Then the lock door. synchronized, the intrinsic lock, one lock per object. A desk holding the lock excludes the other entirely. And the serialised total is 2,000 EXACT every run. Then the CAS door. AtomicLong rides compare-and-swap, the hardware conditional write. It lands the same 2,000 exact, without any lock. The visibility lesson then darkened the picture. A write by one desk may sit un-seen by the other. Caching. Thread-local copies. So the volatile verdict had to be learned precisely. volatile guarantees visibility and ordering for the marked field. Every read sees the latest write. But NEVER atomicity for compound operations. volatile counter++ still breaks. The stop-flag walk priced it. Without volatile, the closing desk’s false may never be seen. And the loop never ends. Effective Java item 78 named the whole discipline in one sentence: synchronize access to shared mutable data. Not synchronizing is not an optimisation. It is a bug. And three medicines live in this unit: the lock, the CAS door, and volatile. Each cures its own illness — and only its own.',
  },
  {
    kind: 'table',
    caption: 'The counter bench. Four doors on one shared field, each with its verdict — and only two of them land the honest total.',
    head: ['The door', 'What it promises', 'The verdict on counter++'],
    rows: [
      ['plain counter++', 'nothing — three separate steps', 'fewer than 2,000; the number varies run to run'],
      ['synchronized', 'mutual exclusion — the intrinsic lock', '2,000 exact, every run'],
      ['AtomicLong — CAS', 'the hardware conditional write', '2,000 exact, with no lock held'],
      ['volatile', 'visibility and ordering only', 'the compound ++ still breaks — atomicity never'],
    ],
  },
  {
    kind: 'para',
    text: 'Lesson 7.2 owned the contract. The Java Memory Model is the rulebook that says which reads may see which writes. Without it, the compiler and the CPU may reorder freely. The program has no promises at all. A promise-free world sounds scary. It is. That is why the contract exists. The single-threaded illusion is preserved. But the multi-threaded program sees through it. The happens-before census counted five rules. And the **piggy-back rule** chains them. A before B, and B before C, gives A before C. So the safe path is transitive. On those rules the **data race** was defined. Two conflicting accesses, at least one a write, unordered by happens-before. A correctly synchronised program has none. The publication walk darkened it again. An object published through a non-volatile, non-synchronised field may be seen HALF-BUILT. The default of a field, observed before the constructor ran. The JMM terms it an **improperly published object**. The **final-field guarantee** answered for the immutable future. A properly constructed object with final fields is seen with those fields set, even through a data race on the publication. That is the ground 7.3 stood on. And the unlock-carries-all ledger priced the craft. Desk A completes the batch inside the lock and releases. Desk B acquires the same lock. And the unlock-lock edge carries EVERYTHING desk A did before the release.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Program order — within one thread, each action happens-before every action that follows it in that thread’s code. Your own desk’s steps keep their own order.',
      'Monitor unlock → lock — an unlock of a monitor happens-before every subsequent lock of the same monitor. The ledger handed over, key to key.',
      'Volatile write → read — a write of a volatile field happens-before every subsequent read of that field. The flag everyone sees the moment it flips.',
      'Thread start — Thread.start happens-before every action in the started thread. The caller’s preparations all arrive before the worker’s first step.',
      'Join — every action in a thread happens-before the join that returns. The worker’s whole day is visible once you stop waiting for it.',
    ],
  },
  {
    kind: 'para',
    text: 'Lesson 7.3 owned the escape. The immutable verdict comes first. An object whose state cannot change after construction is thread-safe by construction. No locks needed. No races possible. Every desk reads the same truth forever. An unchangeable thing is a peaceful thing. The recipe census gave the four rules. No setters. All fields final. The class final, or the constructors private with factories. Defensive copies for any mutable interior. The ledger walk used a final List wrapped at construction — List.of, since Java 9 — with the three trails pinned as an immutable roster. The record cash from 3.3 made the same point by design. All components final. No setters even expressible. The local-variable verdict freed the desk’s own notepad. Locals and parameters are never shared. So no visibility problem and no race can touch them. The **safe publication** census counted the four doors. The static initializer. The volatile field. The final field correctly constructed. And the lock-guarded field. The **this-escape** warned the other way. Publishing this from inside the constructor leaks a half-built object. Picture the desk stamping the ledger before the ink dries. The listener-registration-in-constructor is the classic bug. The three treatments closed the seat. Confine the state. Guard it. Or remove it. The best is the third. And the snapshot walk proved it. Each desk builds its own 1,000-row immutable batch, and publishes once. The merge is a fresh immutable of 2,000 rows. No lock anywhere. Why no lock? Because nobody can change it, so nobody can race.',
  },
  {
    kind: 'para',
    text: 'Lesson 7.4 owned the machinery. The executor verdict: tasks, not threads. The Executor owns the lifecycle. The club submits registrations. And the task census splits the two kinds. Runnable is the fire-and-forget. Callable is the value-returning. The pool census pinned newFixedThreadPool(2). Two desks, two workers. submit and invokeAll are the doors. And the lifecycle discipline stands behind them. Submit while open. shutdown refuses new work. awaitTermination is the honest close. isTerminated is the all-done verdict. The Future census: submit returns a Future, the receipt for an in-flight result. And get() blocks until the answer exists. The two-callable walk priced it. The Kalsubai DayTrip at 500 × 12 = 6,000. The Harishchandragad Expedition at 450 × 10 + 2,500 = 7,000. Two Futures arrive, and the merged census is 13,000. The deadlock warning priced the one catastrophe. Two locks taken in opposite orders. Each desk holds one. Each waits for the other. Neither moves. That is the deadlock diamond. The rule is all-or-nothing lock ordering. The **concurrent census** counted three collections. ConcurrentHashMap, the lock-striped map. Its get is lock-free. Its putIfAbsent is the atomic compound a plain HashMap cannot promise. Its size is an ESTIMATE under concurrency. CopyOnWriteArrayList, the subscriber list where mutations copy and readers never lock. And BlockingQueue, the registration queue handing work from desk to desk through offer, poll and take. The fail-fast echo returned from 6.1. A plain HashMap iterated while written throws ConcurrentModificationException. The ConcurrentHashMap iterates without throwing. The legacy door Collections.synchronizedMap was named and set aside. CompletableFuture was named, with its thenApply and thenCombine. And the virtual doorstep stood at the end. Java 21, the LTS release, Thread.ofVirtual, and the millions-of-light-threads direction of the platform.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'Ask what may happen when two hands touch one counter — the whole unit is the answer. In five-year-old words: two friends share one notebook, and every lesson here is about that notebook. The atomicity census says an update can be lost in flight. The memory model says a write can go un-seen. The lock and the CAS door make the update whole. The five rules restore the order. Immutability removes the question. And the executor runs it all without the club hiring threads. Every exam question in this unit is one of those clauses wearing a costume. Really.',
  },
  {
    kind: 'equation',
    latex: '500 \\times 12 + 450 \\times 10 + 2500 = 6000 + 7000 = 13000',
    note: 'The unit’s arithmetic emblem. Two callables on the pool of 2. Two receipts carried home. The Kalsubai DayTrip 6,000. The Harishchandragad Expedition 7,000. Merged into the 13,000 census.',
  },
  {
    kind: 'algorithm',
    title: 'The unit in one program — the break, the doors, the merge',
    lines: [
      { code: 'class SeasonCounter {', note: '7.1 — one shared field, and every door of the unit priced on it, one line at a time.' },
      { code: '  private long broken = 0;', note: 'The broken counter: two desks, 1,000 sign-ups each, the honest 2,000.' },
      { code: '  void signBroken() { broken++; }', note: 'THREE operations — read, add, write. And the other desk may interleave between any two. The total lands under 2,000, varying run to run.' },
      { code: '  private long guarded = 0;', note: 'The lock door’s field.' },
      { code: '  synchronized void signGuarded() { guarded++; }', note: 'The intrinsic lock, one per object. Mutual exclusion. And the serialised total is 2,000 exact.' },
      { code: '  private final AtomicLong atomic = new AtomicLong(0);', note: 'The CAS door — AtomicLong riding compare-and-swap, the hardware conditional write.' },
      { code: '  void signAtomic() { atomic.incrementAndGet(); }', note: 'The same 2,000 exact, with no lock held — the lock-free door.' },
      { code: '  private volatile boolean open = true;', note: 'The visibility door — the stop-flag, where a single write must be seen.' },
      { code: '  void close() { open = false; }', note: 'With volatile, the closing desk’s false is seen. The loop ends promptly. Without it, the loop may run forever on the stale true.' },
      { code: '}', note: '7.2 stands underneath. The unlock happens-before the next lock. The volatile write, before the read. The five rules legitimise every promise above.' },
      { code: 'record Trail(String name, int fee) { }', note: '7.3 — the record from 3.3. All components final. No setters by design. The immutable carrier, published safely anywhere.' },
      { code: 'Trail kalsubai = new Trail("Kalsubai", 500);', note: 'The trail roster as records — Kalsubai 500, Harishchandragad 450, Rajgad 400 — no mutation doors anywhere.' },
      { code: 'ExecutorService pool = Executors.newFixedThreadPool(2);', note: '7.4 — the pool of 2: tasks, not threads; the Executor owns the lifecycle.' },
      { code: 'Future<Integer> dayTrip = pool.submit(() -> 500 * 12);', note: 'The Kalsubai DayTrip — a Callable, and the Future is its receipt: get() blocks until 6,000 exists.' },
      { code: 'Future<Integer> expedition = pool.submit(() -> 450 * 10 + 2500);', note: 'The Harishchandragad Expedition — 450 × 10 + 2,500, and the second receipt carries 7,000.' },
      { code: 'System.out.println(dayTrip.get() + expedition.get());', note: 'The merged census — both Futures honoured, and the one printed line of the unit’s arithmetic: 13,000.' },
      { code: 'pool.shutdown();', note: 'The discipline: shutdown refuses new work, then the honest close follows.' },
      { code: 'pool.awaitTermination(1, TimeUnit.MINUTES);', note: 'awaitTermination waits it out; isTerminated is the all-done verdict — the pool drains in order of completion, not submission.' },
    ],
    note: 'Four seats in one walk. The field and its doors. The contract underneath them. The immutable record that needs none of it. And the pool of 2 that runs the season’s arithmetic to the 13,000 merge. Every number is pinned — the honest 2,000, the volatile verdict, the fees 500 and 450, the merge 13,000.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The review’s three temptations',
    text: 'Reciting the census is not owning it. Beware three temptations. Temptation one: believing volatile makes the counter thread-safe. It does not. volatile buys visibility and ordering, never atomicity. And volatile counter++ loses updates exactly as the plain one does. Temptation two: believing the broken counter prints one fixed wrong number. The honesty pin says no fixed broken number exists. The count varies run to run. And that variance is itself the evidence that the scheduler, not the code, chooses the interleaving. Temptation three: believing an immutable object is automatically safe in every handoff. The object is safe. But the publication may still be racy. That is exactly why the four doors exist. The final-field guarantee is the one comfort, and it covers only the final fields. Each temptation squashes an active law into a slogan. And the exam tests the law, not the slogan. Say each temptation out loud, then say its cure. The slogan dies quietly.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'unit census', def: 'A whole unit retold as one counted list. Here: 4 content seats plus this review, on the arc the broken counter → the memory contract → the immutable answer → the executor craft.' },
      { term: 'atomicity census', def: 'The three-step verdict. counter++ is read, add, write — three operations, and another thread may interleave between any two of them.' },
      { term: 'happens-before', def: 'The memory model’s ordering relation, in five rules — program order, unlock-lock, volatile write-read, start, join — chained transitively by the piggy-back rule.' },
      { term: 'data race', def: 'Two conflicting accesses, at least one a write, to the same variable, unordered by happens-before. A correctly synchronised program has none.' },
      { term: 'safe publication', def: 'The guaranteed handoff of an object from one thread to another. One of the four doors: the static initializer, a volatile field, a final field correctly constructed, a lock-guarded field.' },
      { term: 'executor service', def: 'The machinery that owns the thread lifecycle. Tasks, not threads: the pool of 2 runs the submitted callables and hands back Futures.' },
      { term: 'concurrent census', def: 'The three collections built for many hands. ConcurrentHashMap the striped map. CopyOnWriteArrayList the copying list. BlockingQueue the handing queue.' },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the concurrency journey, station by station',
    steps: [
      'Take the journey as the desks open the season. Out loud. Without reopening the lessons. And hold every number to the pins.',
      'So, station one is the break (7.1). Two desks share one counter. Each stamps 1,000 of the honest 2,000. But counter++ is three operations. So the tiny walk had both desks read 41, and both write 42. The honest 43 never arrived. The wrong number stayed silent. The lock door and the CAS door each landed 2,000 exact. And the volatile verdict separated visibility from atomicity, while the stop-flag warned what un-seen means.',
      'Now, station two is the contract (7.2). The JMM says which reads may see which writes. The five happens-before rules — program order, unlock-lock, volatile write-read, start, join — chain by the piggy-back. The data race is two conflicting accesses unordered by the relation. And the improperly published object may be seen half-built, though final fields keep their guarantee.',
      'Now, station three is the escape (7.3). The recipe: no setters, all fields final, the class final, defensive copies. The four publication doors. The this-escape named. And the 2,000-row snapshot merge, proving that two 1,000-row immutables need no lock to become one truth.',
      'Check station four, the machinery (7.4). The pool of 2 ran two callables. 500 × 12 = 6,000. And 450 × 10 + 2,500 = 7,000. The two Futures merged to 13,000. The shutdown discipline closed the pool. And the concurrent census made the ledger, the list and the queue safe under many hands, with the Java 21 doorstep standing at the end.',
      'Hence the retell holds. Four stations, one census. And any number that will not come back from memory names the lesson to reopen.',
    ],
    answer: 'One arc: the break priced on 41 → 42 against the honest 43, the contract in five rules, the escape in a 2,000-row lock-free merge, the machinery in a 13,000 merge of two Futures — witnessed end to end by the pins.',
  },
  {
    kind: 'figure',
    caption: 'The Unit 7 concept map, drawn as one trail. The four content seats stand as stations — the broken counter, the memory contract, the immutable answer, the executor craft — each with its one-line law and its pinned witnesses. Below sit the unit’s two emblems. The lost-update walk: both desks reading 41, both writing 42, the honest 43 struck out — one sign-up lost, the wrong number silent. And the two Futures: the pool of 2 carrying 6,000 and 7,000 to the 13,000 merge. The trail continues to chapter 8.',
    svg: jav7RMapSvg(),
  },
]

// ---------------------------------------------------------------------------
// seat 7R part part-jav7R-b.ts
// ---------------------------------------------------------------------------

// =====================================================================
// Seat 7.R — 'Unit 7 Completion Review' — part B (middle third).
// Body Figure 2: THE WEEK PLAN — the six-day board (one seat per day
// for four days, the map redrawn on day 5, the ch.8 doorstep on
// day 6). Every number is the pinned census of pins-jav7.txt.
// =====================================================================

function jav7RWeekSvg(): string {
  const days = [
    { chip: 'Day 1', color: '#2563eb', title: '7.1 Atomicity', d1: 'the broken counter', d2: 'the walk · the doors' },
    { chip: 'Day 2', color: '#2563eb', title: '7.2 Memory Model', d1: 'the JMM · five rules', d2: 'the race defined' },
    { chip: 'Day 3', color: '#2563eb', title: '7.3 Immutability', d1: 'the recipe · 4 doors', d2: 'the 2,000-row merge' },
    { chip: 'Day 4', color: '#2563eb', title: '7.4 Executors', d1: 'pool of 2 · Futures', d2: '6,000 + 7,000 = 13,000' },
    { chip: 'Day 5', color: '#7c3aed', title: 'Redraw the map', d1: 'eleven edges, cold', d2: 'the table checked' },
    { chip: 'Day 6', color: '#7c3aed', title: 'The doorstep', d1: 'ch.8 Effective Craft', d2: 'the census read cold' },
  ]
  const xs = [36, 208, 380, 552, 724, 896]
  let s = '<svg viewBox="0 0 1092 300" role="img" aria-label="The week plan board: Day 1 atomicity — the broken counter, the walk, the doors. Day 2 the memory model — the JMM, five rules, the race defined. Day 3 immutability — the recipe, four doors, the 2,000-row merge. Day 4 executors — the pool of 2, the Futures, 6,000 + 7,000 = 13,000. Day 5 redraw the map — eleven edges from memory, the table checked. Day 6 the doorstep — chapter 8 The Effective Craft, the census read cold. The doorstep banner: chapter 8 The Effective Craft — the creation idioms, static factories and builders; the equals and hashCode craft deepened; the immutability playbook with 7.3 cashed; the common pitfalls census; the ecosystem tour, the build tools and the test discipline named.">'
  s += '<defs><marker id="j7rWeekArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="40" font-size="12" fill="#64748b">the six-day board — four seats, one redraw, one doorstep</text>'
  xs.forEach((x, i) => {
    const d = days[i]
    s += `<rect x="${x}" y="56" width="156" height="112" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="66" width="52" height="18" rx="5" fill="${d.color}"/>`
    s += `<text x="${x + 36}" y="79" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${d.chip}</text>`
    s += `<text x="${x + 10}" y="106" font-size="13" fill="#1e293b" font-weight="700">${d.title}</text>`
    s += `<text x="${x + 10}" y="128" font-size="12" fill="#334155">${d.d1}</text>`
    s += `<text x="${x + 10}" y="146" font-size="12" fill="#334155">${d.d2}</text>`
  })
  for (let i = 0; i < 5; i++) {
    s += `<line x1="${xs[i] + 158}" y1="112" x2="${xs[i] + 169}" y2="112" stroke="#64748b" stroke-width="1.5" marker-end="url(#j7rWeekArr)"/>`
  }
  s += '<line x1="974" y1="172" x2="974" y2="192" stroke="#64748b" stroke-width="1.5" marker-end="url(#j7rWeekArr)"/>'
  s += '<rect x="36" y="196" width="1020" height="76" rx="8" fill="#059669"/>'
  s += '<text x="56" y="222" font-size="13" fill="#ffffff" font-weight="700">the doorstep — chapter 8 · The Effective Craft</text>'
  s += '<text x="56" y="244" font-size="12" fill="#ffffff">the creation idioms — static factories, builders · the equals and hashCode craft deepened</text>'
  s += '<text x="56" y="262" font-size="12" fill="#ffffff">the immutability playbook (7.3 cashed) · the common pitfalls census · the ecosystem tour</text>'
  s += '</g></svg>'
  return s
}

export const blocks7Rb: Block[] = [
  {
    kind: 'heading',
    text: 'The Concept Map, Edge by Edge',
  },
  {
    kind: 'para',
    text: 'The map’s first edge is the shared counter. It is a field born to be touched by two hands. That is the whole reason the unit exists. Two hands. One counter. Everything else follows from there. The second edge is the **interleave** — the scheduler’s freedom to pause a thread between ANY two steps. And that freedom is real, not hypothetical. The race window opens between the read and the write of even one increment. Now name the borders of the map. The unit does not own everything it walks through. Operating Systems owns the SCHEDULING theory — the queue, the quantum, the dispatch. That book’s ch. 1 priced the dispatcher. This chapter owns the JAVA memory contract. So the census here never re-derives the scheduler. It only honours its freedom. And ch. 1’s platform bets are cashed at the same edge. The threads exist at all because the JVM is a platform — one runtime many programs share.',
  },
  {
    kind: 'para',
    text: 'The third edge is the atomicity break. counter++ is read, add, write — three operations. And the interleaving can land both desks on 42 past 41, with the honest 43 never arriving. The fourth edge is the visibility break, and it is a DIFFERENT failure. A write by one desk may sit un-seen by the other. Caching. Thread-local copies. So the other desk loops on a stale value forever. The wrong answer arrives without a race on the counter itself. The two breaks confuse the novice because they share one symptom: a wrong number. But they need different medicine. The lock cures the interleave. Only a visibility discipline cures the un-seen write. The stop-flag walk is the visibility edge’s own emblem. The un-seen false that loops forever. And the volatile verdict is its precise cure. Visible and ordered. Never atomic.',
  },
  {
    kind: 'para',
    text: 'The fifth edge is the lock. synchronized, the intrinsic lock, one per object. Mutual exclusion. The serialised 2,000 exact. And the unlock-lock edge that carries everything the first desk did before the release. The sixth edge is the memory model — the contract that legitimises the break. Without the JMM, the compiler and the CPU may reorder freely, and the caches may delay. All while the single-threaded illusion is preserved. Only the multi-threaded program sees through it. The lock is the craft answer. The model is the theory that says why the craft answer is allowed to work at all. And this is the honesty the exam probes. The machine is ALLOWED to do what it did to the counter. Only the contract’s rules draw the lines the craft can stand on.',
  },
  {
    kind: 'para',
    text: 'The seventh edge is the happens-before rules — the order restored. Program order within a thread. Unlock before the next lock of the same monitor. A volatile write before the read of that field. start before the started thread’s every action. And everything in a thread before the join that returns. The eighth edge is the immutable escape, and it is the deepest one. Remove the shared mutable state, and there is nothing left to order. No contract needed. No locks. No races. Every desk reading the same truth forever. The three treatments of shared mutable state name the whole design space. Confine it. Guard it. Or remove it. The best is the third. And the 2,000-row snapshot merge proved it: two immutable 1,000-row batches becoming one fresh immutable truth, with no lock anywhere.',
  },
  {
    kind: 'para',
    text: 'The ninth edge is safe publication, because even an immutable object must be handed over. The four doors: the static initializer, the volatile field, the final field correctly constructed, and the lock-guarded field. Beneath the third door stands the final-field guarantee from 7.2. A properly constructed object is seen with its final fields set, even through a data race on the publication. And the this-escape guards the door’s other side. Publishing this from inside the constructor leaks a half-built object. Picture the desk stamping the ledger before the ink dries. The listener registration in the constructor is the classic bug. The record cash from 3.3 rides this edge too. An immutable carrier with all components final is exactly the object the doors were built to hand over.',
  },
  {
    kind: 'para',
    text: 'The tenth edge is the executor. Tasks, not threads. The pool owns the lifecycle. The club submits registrations. And the Futures carry the results home. The eleventh edge is the concurrent collections — the census made thread-safe. The fee ledger in a ConcurrentHashMap, with its lock-free get and its atomic putIfAbsent. The subscriber list in a CopyOnWriteArrayList, where readers never lock. And the registration queue in a BlockingQueue, handing work from desk to desk. Together the last two edges are the machinery the first nine edges earned. The hazard priced. The contract named. The escape designed. Then handed to a pool of 2 that runs it all without the club ever hiring a thread.',
  },
  {
    kind: 'table',
    caption: 'The map redrawn as a table. The law each seat taught, with its pinned witness.',
    head: ['Seat', 'The law it taught', 'The pinned witness'],
    rows: [
      ['7.1 The broken counter', 'An interleaved compound operation loses updates silently; visibility is its own failure', 'the tiny walk 41 → 42 / 42 · fewer than 2,000, varying run to run · the lock 2,000 · the CAS 2,000 · the volatile verdict · the stop-flag'],
      ['7.2 The memory contract', 'Which reads may see which writes — the five happens-before rules, transitively chained', 'program order · unlock-lock · volatile write-read · start · join · the data race defined · the half-built publication · the final-field guarantee'],
      ['7.3 The immutable answer', 'State that cannot change cannot race; publication is its own discipline', 'the 4-rule recipe · the four doors · the this-escape · the record cash · the 2,000-row lock-free merge'],
      ['7.4 The executor craft', 'Tasks, not threads — the pool owns the lifecycle; the collections own the shared structures', 'newFixedThreadPool(2) · 6,000 + 7,000 = 13,000 · shutdown then awaitTermination · the deadlock warning · the concurrent census · Java 21'],
      ['7.R This review', 'The census recited, the map walked, the craft drilled, the door opened', '4 + 1 lessons · the eleven edges · the six-day plan · the ch. 8 doorstep'],
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The spine, as one law',
    text: 'Shared mutable state must be ordered — by a lock, by a contract, or by removal. In five-year-old words: one toy, two hands, trouble. The lock says one hand at a time. The contract says here are the promises about who sees what. Removal says glue the toy shut, and there is nothing left to fight over. The lock answers one at a time. The memory model answers with the five rules that say what a read may see. Immutability answers by leaving nothing to order. When an exam question looks unfamiliar, find the shared mutable state. Then ask which of the three answers is being priced. The question becomes a census you already own.',
  },
  {
    kind: 'heading',
    text: 'The Exam Craft — the Unit’s Question Shapes',
  },
  {
    kind: 'para',
    text: 'This unit’s exams ask in three shapes. The predict-the-output question prints a walk and demands its verdict. Which interleavings lose the update? The happens-before rule recognition. The volatile counter verdict. The find-the-bug question plants one broken law — the this-escape, the opposite lock orders, the un-synchronised shared mutable data — and asks for the name and the repair. The recognition trivia question asks the census cold — the five rules, putIfAbsent, the three concurrent collections. The OCA and OCP registers ask exactly these shapes. The happens-before rule recognition, the data-race identification and the volatile-versus-synchronized distinction are standing OCP questions. And the executor lifecycle questions ride with them. The three worked chains below drill one of each, cold.',
  },
  {
    kind: 'para',
    text: 'Walk the predict-the-output method first, because it is the unit’s signature. Read the shared state. Read the compound operation. Split it into its three steps. Then enumerate the interleavings the scheduler allows, and price each one. Which keep the honest total? Which lose the update? The bench is the tiny walk from 41. Two desks. One increment each. Six steps in flight. Can you already see the two ways they can tangle? The algorithm below prints the walk’s three candidate interleavings. And the worked chain walks them cold.',
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — one increment each, three interleavings',
    lines: [
      { code: 'class TinyWalk {', note: 'The predict-the-output plant: two desks, one shared field, one increment each.' },
      { code: '  private int counter = 41;', note: 'Both desks will pass 41 — the tiny walk’s opening value.' },
      { code: '  void deskA() { counter++; }', note: 'THREE steps for desk A: read counter, add one, write it back.' },
      { code: '  void deskB() { counter++; }', note: 'The same three steps for desk B — and the scheduler may pause between ANY two of them.' },
      { code: '  private volatile int vCounter = 41;', note: 'The variant: the field marked volatile — visibility and ordering, never atomicity.' },
      { code: '  void signVolatile() { vCounter++; }', note: 'The volatile verdict: the ++ is still read, add, write — the crossed read loses the same update.' },
      { code: '}', note: 'The questions: what does counter hold after both desks sign, under each interleaving — and what changes, if anything, under volatile?' },
    ],
    note: 'The register asks two questions of this snippet. First: which interleavings keep the honest 43, and which lose the update to 42? Second: does volatile change the verdict? The pinned answer is that it does not, because visibility is not atomicity.',
  },
  {
    kind: 'table',
    caption: 'The three interleavings of the tiny walk. Two increments from 41, with the verdict each one earns.',
    head: ['The interleaving', 'The six steps in order', 'The verdict'],
    rows: [
      ['I — fully serial', 'A reads 41 · A writes 42 · B reads 42 · B writes 43', 'the counter 43 — the honest walk, nothing lost'],
      ['II — the crossed read', 'A reads 41 · B reads 41 · A writes 42 · B writes 42', 'the counter 42 — one sign-up lost, desk A the victim'],
      ['III — crossed read, swapped writes', 'B reads 41 · A reads 41 · B writes 42 · A writes 42', 'the counter 42 — one sign-up lost, desk B the victim'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk an interleaved predict-the-output cold and say what is lost',
    steps: [
      'Take the snippet the exam way. Read the shared state first. Counter at 41, two desks signing once each. Then read the compound operation second. Each sign is three steps — read, add, write — and the scheduler may pause between any two of them.',
      'So, price interleaving I first. Desk A runs all three steps, then desk B does. A reads 41, A writes 42, B reads 42, B writes 43. The counter holds the honest 43. Nothing is lost, because the second read lands after the first write in the serial world.',
      'Now, price interleaving II. Both desks read before either writes. A reads 41, B reads 41, A writes 42, B writes 42. Both additions started from the same 41. Both wrote 42. So the counter holds 42: one sign-up lost, the honest 43 never arriving.',
      'Check interleaving III. The same crossed read, with the writes swapped. B reads 41, A reads 41, B writes 42, A writes 42. The verdict is the same 42. Only the victim changes. The loss is symmetric, because the failure is the shared stale read — not which desk runs second.',
      'Hence the cold answer. The walk lands on 43 or 42, according to the interleaving. Two of the three lose the update. And the variant changes nothing. volatile orders and makes visible, but the ++ is still three steps. So the crossed read loses the update under volatile, exactly as without it.',
    ],
    answer: 'Interleaving I keeps the honest 43; interleavings II and III both land the counter on 42, one sign-up lost — and volatile would not save them, because visibility is not atomicity.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why the OCP loves the crossed read',
    text: 'The predict-the-output register’s favourite plant is the volatile counter. The question asks which fix makes counter++ safe. And the standing trap is the answer “volatile”. In five-year-old words: the exam shows you a broken piggy bank and asks how to mend it. The shiny wrong answer says “make it easier to see”. But seeing was never the problem. The verdict is pinned. volatile guarantees visibility and ordering for the marked field. Every read sees the latest write. But NEVER atomicity for compound operations. volatile counter++ still breaks, because the three-step census is untouched by visibility alone. The two safe doors are the lock (mutual exclusion, the serialised 2,000 exact) and the CAS class (the hardware conditional write, 2,000 exact without a lock). The volatile-versus-synchronized distinction is a standing OCP question precisely because the trap works so well.',
  },
  {
    kind: 'para',
    text: 'The find-the-bug shape is won by naming laws, not by staring at characters. This unit plants three bugs worth knowing cold. The this-escape: a constructor publishing this before the ink dries. The opposite lock orders: two desks each holding one lock and waiting for the other. And the un-synchronised shared mutable data: the plain field read and written by two desks with no discipline at all — the bug Effective Java item 78 names in one sentence: synchronize access to shared mutable data. The exam asks for both halves. The name of the law. And the repair. The audit below walks all three.',
  },
  {
    kind: 'algorithm',
    title: 'The exam snippet — three planted bugs',
    lines: [
      { code: '// bug 1 — the this-escape', note: 'The 7.3 classic: publishing this from inside the constructor.' },
      { code: 'class LedgerPanel {', note: 'A panel under construction — its fields not yet all set.' },
      { code: '  LedgerPanel(EventBus bus) {', note: 'The constructor runs while the object is still half-built.' },
      { code: '    bus.register(this);', note: 'THE BUG: this escapes before the constructor finishes — a reader on the bus may see the panel with its fields still at defaults, the improperly published object made by hand.' },
      { code: '  }', note: 'The repair: register from a factory method or a start method — never inside the constructor.' },
      { code: '}', note: 'The publication law, broken at the birth.' },
      { code: '// bug 2 — the opposite lock orders', note: 'The deadlock diamond.' },
      { code: 'void deskA() {', note: 'Desk A takes the fee ledger first.' },
      { code: '  synchronized (fees) {', note: 'The fee ledger’s monitor, held.' },
      { code: '    synchronized (signUps) { stamp(); }', note: 'The sign-up book taken second, inside it.' },
      { code: '  }', note: 'Desk A’s order: fees, then signUps.' },
      { code: '}', note: '' },
      { code: 'void deskB() {', note: 'Desk B takes them the other way round.' },
      { code: '  synchronized (signUps) {', note: 'The sign-up book first.' },
      { code: '    synchronized (fees) { stamp(); }', note: 'THE BUG: each desk can hold one lock and wait forever for the other — the deadlock diamond, neither moves. The repair: one agreed order, all-or-nothing.' },
      { code: '  }', note: 'Desk B’s order: signUps, then fees — the mirror.' },
      { code: '}', note: 'The lock-ordering law, broken by symmetry.' },
      { code: '// bug 3 — the un-synchronised shared mutable data', note: 'The EJ item 78 plant.' },
      { code: 'private int shared = 0;', note: 'A mutable field, no lock, no volatile, two desks.' },
      { code: 'void writer() { shared = 41; }', note: 'A write with no discipline — and a reader may loop on a stale value forever: not synchronizing is not an optimisation, it is a bug.' },
    ],
    note: 'Three plants, three broken laws. The publication law. The lock-ordering law. The synchronisation law. And three repairs, each one line. Register outside the constructor. Take the locks in one agreed order. And put the shared field behind a door — the lock, the CAS class, or volatile where a single write is all that crosses.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Find the bug — three audits, one chain',
    steps: [
      'Take the three plants one at a time. Name the law each breaks before touching the repair. That order is the method.',
      'So, audit one. The constructor’s bus.register(this) is the this-escape. The object is published before construction finishes. So a reader may see the half-built panel, its fields at defaults. The repair: register outside the constructor, from a factory or a start method. Then only a fully built object ever leaves the room.',
      'Now, audit two. The two nested synchronized blocks in opposite orders are the deadlock diamond. Desk A holds fees and waits for signUps. Desk B holds signUps and waits for fees. Neither ever moves. The repair is the all-or-nothing lock ordering rule: both desks take the locks in one agreed order.',
      'Check audit three. The plain shared field, written by one desk and read by the other with no discipline, is the EJ item 78 bug: synchronize access to shared mutable data. The repair is any one of the unit’s doors. The lock. The CAS class. Or the volatile flag, when a single write or read — rather than a compound — is all that crosses the desks.',
      'Hence the pattern across all three. Each bug is a broken LAW named at a glance — the publication law, the lock-ordering law, the synchronisation law. And find-the-bug questions are won by naming the law first, and writing the repair second.',
    ],
    answer: 'The this-escape → register outside the constructor; the opposite lock orders → one agreed order, all-or-nothing; the un-synchronised shared field → EJ 78’s sentence, with the lock, the CAS door, or volatile as the door fits.',
  },
  {
    kind: 'para',
    text: 'The recognition trivia shape asks the census cold. And the census is short enough to own completely. The five happens-before rules, in order. Program order within one thread. Monitor unlock before the subsequent lock of the same monitor. Volatile write before the subsequent read of that field. Thread.start before everything in the started thread. And everything in a thread before the join that returns. The atomic compound: putIfAbsent is the check-and-put that a plain HashMap cannot promise. One indivisible step, where the hand-rolled version has a race window between its read and its write. The three concurrent collections. ConcurrentHashMap, the striped map with lock-free get and size an estimate. CopyOnWriteArrayList, the copying list whose readers never lock. BlockingQueue, the handing queue of offer, poll and take. The OCA and OCP registers ask these as one-point recognition questions. And the worked chain below drills all three benches cold.',
  },
  {
    kind: 'list',
    items: [
      'Take the five rules first, in their census order — program order, unlock-lock, volatile write-read, start, join. Every ordering question on the exam is one of these five wearing club clothes.',
      'So, the rule behind the ledger. Desk A’s batch completes inside the lock, and releases. Desk B acquires the same lock. That is the unlock-lock edge. And it carries EVERYTHING desk A did before the release — the piggy-back chaining the rest.',
      'Now, putIfAbsent. The fee ledger needs the check-and-put as ONE step. Why? Two desks both seeing the key absent would both put. The tiny walk again, at map scale.',
      'Now, the three collections matched to their jobs. The fee ledger to ConcurrentHashMap. The subscriber list to CopyOnWriteArrayList. The registration queue to BlockingQueue.',
      'Check the honesty clauses as they arrive. size is an ESTIMATE under concurrency. Iteration is weakly consistent — no ConcurrentModificationException where 6.1’s plain HashMap threw it.',
      'Hence the trivia owned. Five rules. One atomic compound. Three collections. The recognition shape is answered before it is asked.',
    ],
  },
  {
    kind: 'list',
    items: [
      'The prediction: split the compound operation into its steps. Enumerate the interleavings. Price each one. Which lose the update?',
      'The volatile verdict: visibility and ordering, never atomicity — the ++ still breaks under the crossed read. Seeing the latest value does not make the three steps one.',
      'The bug hunt: name the law — the publication law, the lock-ordering law, the synchronisation law — then write the repair. Name first. Mend second.',
      'The trivia: the five rules, putIfAbsent, the three concurrent collections — asked cold, answered from the census.',
      'The registers: OCA and OCP both — the happens-before recognition, the data-race identification, the volatile-versus-synchronized distinction and the executor lifecycle are standing exams.',
    ],
  },
  {
    kind: 'heading',
    text: 'The Week Plan and the Doorstep',
  },
  {
    kind: 'para',
    text: 'The unit closes better than it opens if the closing is scheduled. Day 1 rewalks the break (7.1). The two desks. The three-step census. The tiny walk 41 → 42 against the honest 43. The lock and CAS doors each landing 2,000 exact. The volatile verdict, and the stop-flag. Day 2 recites the contract (7.2). The JMM. The reordering honesty. The five rules with the piggy-back. The data race defined. The half-built publication. The final-field guarantee. Day 3 rebuilds the escape (7.3). The four-rule recipe. The four publication doors. The this-escape. The three treatments. And the 2,000-row snapshot merge. Day 4 runs the machinery (7.4). The pool of 2. The two Futures carrying 6,000 and 7,000 to the 13,000 merge. The shutdown discipline. The deadlock warning. The concurrent census. And the Java 21 doorstep. Day 5 is the review’s one real examination. Redraw the concept map from memory. Eleven edges with their witnesses. Check it against the redrawn table. The edge that will not come back names the lesson to reopen. Day 6 stands on the doorstep, and reads chapter 8’s census before crossing. Six days. One census. One honest close.',
  },
  {
    kind: 'figure',
    caption: 'The week plan. One content seat per day, for four days — the broken counter, the memory contract, the immutable answer, the executor craft. Then day 5 redraws the concept map from memory: eleven edges, the table checked. And day 6 stands at the doorstep. The banner marks chapter 8 “The Effective Craft” and its census: the creation idioms — static factories and builders — the equals and hashCode craft deepened, the immutability playbook with 7.3 cashed, the common pitfalls census, and the ecosystem tour.',
    svg: jav7RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'The redraw is not decoration. It is the review’s one real examination. A census recited from the page feels like knowledge. But it tests like a slogan. A map redrawn from memory shows exactly which edge is weak. And the weak edge — not the strong one — is what the exam will find. Retrieval practice means pulling the knowledge out, rather than pushing it in again. That is what turns a unit from visited to owned. And the redraw is its cheapest honest form. Try it with a pencil and a blank page. That blank page is the honest mirror. When all eleven edges come back with their witnesses — the tiny walk 41 → 42 / 42, the five rules, the four doors, the 13,000 merge — the unit is done. And the doorstep is the next trailhead.',
  },
]

// ---------------------------------------------------------------------------
// seat 7R part part-jav7R-c.ts
// ---------------------------------------------------------------------------

// =====================================================================
// Seat 7.R — 'Unit 7 Completion Review' — part C (last third).
// Solution Figure 1: THE TREATMENT BENCH (confine / guard / remove
// matched to three club states) — attached to the 7.3 exercise.
// Solution Figure 2: THE INTERLEAVING TRACE (the three interleavings
// of the tiny walk, with their verdicts) — attached to the
// predict-the-output exercise. The part ends with the quiz (key
// [4, 2, 3, 0, 3]) and the exercises bar. Every number is the pinned
// census of pins-jav7.txt.
// =====================================================================

function jav7RCraftSvg(): string {
  const rows = [
    {
      state: 'the desk’s own notepad — locals, parameters',
      box: 'CONFINE', color: '#2563eb',
      just: 'never shared — safe by confinement · ThreadLocal the named door',
    },
    {
      state: 'the shared sign-up counter — must change, must be shared',
      box: 'GUARD', color: '#d97706',
      just: 'the lock or the CAS door — mutual exclusion, 2,000 exact',
    },
    {
      state: 'the trail roster — every desk reads, none changes',
      box: 'REMOVE', color: '#059669',
      just: 'the immutable record — no shared mutable state, no contract needed',
    },
  ]
  let s = '<svg viewBox="0 0 1092 288" role="img" aria-label="The treatment bench: three club states matched to their treatments. The desk’s own notepad — locals and parameters — is confined: never shared, safe by confinement, ThreadLocal the named door. The shared sign-up counter — mutable, shared, must change — is guarded: the lock or the CAS door, mutual exclusion, 2,000 exact. The trail roster — read by every desk, changed by none — is removed: the immutable record, no shared mutable state, no contract needed. The strip beneath: confine, guard, remove — the three treatments of shared mutable state, and the best is the third.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="36" font-size="12" fill="#64748b">the treatment bench — three states, three treatments, one ladder</text>'
  rows.forEach((r, i) => {
    const y = 56 + i * 56
    s += `<rect x="36" y="${y}" width="372" height="40" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>`
    s += `<text x="52" y="${y + 24}" font-size="12" fill="#1e293b">${r.state}</text>`
    s += `<line x1="414" y1="${y + 20}" x2="432" y2="${y + 20}" stroke="#2563eb" stroke-width="1.5"/>`
    s += `<polygon points="440,${y + 20} 430,${y + 15.5} 430,${y + 24.5}" fill="#2563eb"/>`
    s += `<rect x="444" y="${y + 6}" width="170" height="28" rx="6" fill="${r.color}"/>`
    s += `<text x="529" y="${y + 25}" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">${r.box}</text>`
    s += `<text x="632" y="${y + 24}" font-size="12" fill="#334155">${r.just}</text>`
  })
  s += '<rect x="36" y="224" width="1020" height="44" rx="8" fill="#1e293b"/>'
  s += '<text x="56" y="246" font-size="13" fill="#ffffff" font-weight="700">confine · guard · remove — the three treatments of shared mutable state</text>'
  s += '<text x="56" y="264" font-size="12" fill="#ffffff">the best is the third: the state that cannot change cannot race — no locks, no contract needed</text>'
  s += '</g></svg>'
  return s
}

function jav7RTraceSvg(): string {
  const lanes = [
    {
      title: 'interleaving I — the serial walk', tcolor: '#059669',
      steps: ['A reads 41', 'A writes 42', 'B reads 42', 'B writes 43'],
      crossReads: false,
      verdict: 'the counter 43 — nothing lost', vcolor: '#059669',
    },
    {
      title: 'interleaving II — the crossed read', tcolor: '#dc2626',
      steps: ['A reads 41', 'B reads 41', 'A writes 42', 'B writes 42'],
      crossReads: true,
      verdict: 'the counter 42 — one sign-up lost', vcolor: '#dc2626',
    },
    {
      title: 'interleaving III — the writes swapped', tcolor: '#dc2626',
      steps: ['B reads 41', 'A reads 41', 'B writes 42', 'A writes 42'],
      crossReads: true,
      verdict: 'the counter 42 — one sign-up lost', vcolor: '#dc2626',
    },
  ]
  let s = '<svg viewBox="0 0 1092 384" role="img" aria-label="The interleaving trace: three walks of two increments from 41. Interleaving I, the serial walk — A reads 41, A writes 42, B reads 42, B writes 43 — keeps the honest 43, nothing lost. Interleaving II, the crossed read — A reads 41, B reads 41, A writes 42, B writes 42 — loses one sign-up, desk A the victim. Interleaving III, the writes swapped — B reads 41, A reads 41, B writes 42, A writes 42 — loses one sign-up, desk B the victim; the amber read boxes mark the shared stale read. The strip beneath: the scheduler may pause between any two steps, and the lost update is silent — no exception, no warning, just a wrong number.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="36" font-size="12" fill="#64748b">the interleaving trace — three walks, two verdicts, one lost sign-up</text>'
  lanes.forEach((lane, li) => {
    const y0 = 56 + li * 96
    s += `<text x="36" y="${y0 + 12}" font-size="12" fill="${lane.tcolor}" font-weight="700">${lane.title}</text>`
    const cy = y0 + 42
    lane.steps.forEach((step, i) => {
      const bx = 36 + i * 192
      const cross = lane.crossReads && i < 2
      s += `<rect x="${bx}" y="${y0 + 20}" width="168" height="44" rx="6" fill="#e2e8f0" stroke="${cross ? '#d97706' : '#94a3b8'}" stroke-width="${cross ? 1.5 : 1.2}"/>`
      s += `<text x="${bx + 84}" y="${y0 + 46}" font-size="12" fill="#1e293b" text-anchor="middle">${step}</text>`
      if (i < 3) {
        s += `<line x1="${bx + 172}" y1="${cy}" x2="${bx + 184}" y2="${cy}" stroke="#2563eb" stroke-width="1.5"/>`
        s += `<polygon points="${bx + 192},${cy} ${bx + 182},${cy - 4.5} ${bx + 182},${cy + 4.5}" fill="#2563eb"/>`
      }
    })
    s += `<line x1="788" y1="${cy}" x2="800" y2="${cy}" stroke="#2563eb" stroke-width="1.5"/>`
    s += `<polygon points="808,${cy} 798,${cy - 4.5} 798,${cy + 4.5}" fill="#2563eb"/>`
    s += `<rect x="812" y="${y0 + 20}" width="240" height="44" rx="6" fill="${lane.vcolor}"/>`
    s += `<text x="932" y="${y0 + 46}" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${lane.verdict}</text>`
  })
  s += '<rect x="36" y="324" width="1020" height="44" rx="8" fill="#1e293b"/>'
  s += '<text x="56" y="346" font-size="13" fill="#ffffff" font-weight="700">the scheduler may pause between ANY two steps — the race window is real, not hypothetical</text>'
  s += '<text x="56" y="364" font-size="12" fill="#ffffff">the lost update is silent — no exception, no warning, just a wrong number</text>'
  s += '</g></svg>'
  return s
}

export const blocks7Rc: Block[] = [
  {
    kind: 'para',
    text: 'The doorstep of the last day opens onto chapter 8 — “The Effective Craft”. The census at its door is five clauses deep. The creation idioms come first. Static factories and builders: the doors that replace raw constructors with named, readable births. The equals and hashCode craft is deepened. The 3.2 contract returns, with the full discipline of the hashing containers riding on it. The immutability playbook cashes 7.3 directly. The recipe, the four doors and the record all arrive as design habits, rather than concurrency answers. The common pitfalls census gathers the traps the book has priced. And this chapter’s own traps lead it: the un-synchronised shared mutable data of EJ item 78, the this-escape, the opposite lock orders. And the ecosystem tour names the world the craft lives inside. The build tools Maven and Gradle. And the test discipline JUnit.',
  },
  {
    kind: 'para',
    text: 'The handover is not a new trail. It is a ridge walk. The immutable carrier 7.3 built — the record with all components final — is exactly the object a static factory should return. So the creation idioms are 7.3’s design arriving at the birth 3.1 priced. Safe publication is the recipe’s delivery. The four doors remain the rule even after the concurrency chapter closes. Why? A half-built handoff is a bug in any chapter. The executor’s discipline — shutdown then awaitTermination, tasks that end — is what makes the craft testable. That is where the ecosystem tour picks it up. A pool that never ends cannot be tested honestly. Chapter 8 receives, in short, a program whose state is ordered by contract and by design. And it teaches that program to be written well.',
  },
  {
    kind: 'algorithm',
    title: 'The doorstep snippet — the static factory and the immutable season',
    lines: [
      { code: 'public final class Season {', note: 'Recipe rule 3: the class final — no subclass can add a mutation door.' },
      { code: '  private final List<String> roster;', note: 'Recipe rule 2: all fields final — the state is set once, at birth.' },
      { code: '  private Season(List<String> names) {', note: 'The private constructor — ch. 8’s idiom of a single controlled door.' },
      { code: '    this.roster = List.copyOf(names);', note: 'Recipe rule 4: the defensive copy — no caller keeps a mutation door into the season.' },
      { code: '  }', note: 'The one room where the state is set.' },
      { code: '  public static Season of(String... names) {', note: 'The static factory — the creation idiom ch. 8 opens with: a named, readable door over the raw constructor.' },
      { code: '    return new Season(List.of(names));', note: 'List.of — the immutable wrap since Java 9, the 7.3 ledger walk arriving as an idiom.' },
      { code: '  }', note: '' },
      { code: '  public int size() { return roster.size(); }', note: 'Recipe rule 1: no setters — the only questions are questions, never commands to change.' },
      { code: '}', note: 'Published safely through a final field — door three of the four — the season can never be seen half-built.' },
    ],
    note: 'The doorstep census in one snippet. The creation idiom: the static factory. The immutability playbook: all four recipe rules cashed. And the safe publication: the final field. 7.3’s whole seat, arriving as ch. 8’s opening habit. The equals and hashCode craft deepened and the pitfalls census wait one door further in.',
  },
  {
    kind: 'para',
    text: 'The unit is now one census, one map, one craft and one plan. The census said what each seat taught. The map walked the eleven edges, from the shared counter to the thread-safe census. The craft drilled the three exam shapes. The plan scheduled the week and marked the door. The quiz below checks the spine. The exercises walk every seat one more time, from the tiny walk to the doorstep audit. And the doorstep itself stands open. Take the quiz cold. Grade yourself honestly. And let the misses name the station of the map to revisit, before the trail continues.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'concept map', def: 'The unit drawn as stations and edges. Here: four stations and eleven edges, from the shared counter to the concurrent census — redrawn from memory on day 5.' },
      { term: 'predict-the-output', def: 'The exam shape that prints a walk and demands its verdict. This unit’s signature is the interleaved counter: split the steps, enumerate the interleavings, price each.' },
      { term: 'find-the-bug', def: 'The exam shape that plants one broken law — the this-escape, the opposite lock orders, the un-synchronised shared mutable data — and asks for the name and the repair.' },
      { term: 'recognition trivia', def: 'The exam shape that asks the census cold. The five happens-before rules, putIfAbsent the atomic compound, the three concurrent collections.' },
      { term: 'the redraw', def: 'The review’s one real examination. The concept map rebuilt from memory, edge by edge with witnesses. The weak edge names the lesson to reopen.' },
      { term: 'doorstep', def: 'The first threshold of the next chapter. Chapter 8 “The Effective Craft”: the creation idioms, the equals and hashCode craft deepened, the immutability playbook, the pitfalls census, the ecosystem tour.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club year opens two registration desks sharing one sign-up counter. Each desk stamps 1,000 sign-ups. What does the naive counter++ report at the close?',
        options: [
          'Exactly 2,000 — the counter is one field, and the JVM never lets two writes to one field land out of order.',
          'Some number above 2,000 — two desks stamping concurrently double-count a few of the sign-ups.',
          'Exactly 1,000 — whichever desk finishes last overwrites everything the first desk wrote.',
          'Fewer than 2,000 by a fixed, predictable margin — the same shortfall every run, so the total can be corrected with a simple constant.',
          'Fewer than 2,000 — and the exact number varies from run to run, because which interleavings lose the update depends on the scheduler.',
        ],
        answer: 4,
        explain: 'The atomicity census is the reason. counter++ is THREE operations. Read, add, write. And between any two of them the other desk may interleave. So crossed reads lose updates, and the naive counter lands somewhere under the honest 2,000. The exact figure is decided by the scheduler each run. That variance IS the lesson. And no fixed broken number exists: option 4. Option 0 invents a guarantee the platform never makes. The field is one, but the operation is three. Option 1 reverses the failure. Lost updates under-count, never over-count, because both desks write back values computed from the same stale read. Option 2 describes total overwrite. Both desks’ writes land. The total climbs well past 1,000. It is just short of the honest figure. Option 3 invents a fixed margin. The honesty pin refuses any fixed broken number. Run to run, the count varies. Say the three steps out loud — read, add, write — and the trap dissolves.',
      },
      {
        q: 'Desk A completes its sign-up batch inside the lock and releases it. Desk B then acquires the same lock and reads the ledger. Which happens-before rule guarantees that desk B sees everything desk A wrote before the release?',
        options: [
          'Program order — each action in a thread happens-before every action that follows it in that thread’s code.',
          'The volatile rule — a write of a volatile field happens-before every subsequent read of that field.',
          'The monitor rule — an unlock happens-before every subsequent lock of the same monitor, and the edge carries everything done before the release.',
          'The start rule — Thread.start happens-before every action in the started thread.',
          'The join rule — every action in a thread happens-before the join that returns.',
        ],
        answer: 2,
        explain: 'The unlock-lock edge is rule two of the five. A monitor unlock happens-before every subsequent lock of the same monitor. And by the piggy-back transitivity, everything desk A did before the release is visible to desk B after the acquire. So the ledger reads complete, not half: option 2. Option 0 is rule one. But program order orders only the actions within ONE thread. It says nothing about what another thread may see. Option 1 is rule three, and no volatile field is in this walk. The monitor is doing the ordering. Option 3 is rule four, which orders a caller’s actions before a STARTED thread’s. No thread starts here. Option 4 is rule five, which orders a FINISHED thread’s actions before the join’s return. No join is awaited here. Five rules, and the second one is doing today’s work.',
      },
      {
        q: 'A mutable ledger class has setters, non-final fields, an extendable class, and one field holding a plain ArrayList of rows. Which set of changes applies the immutability recipe in full?',
        options: [
          'Make every field private and mark every getter synchronized — the lock then protects the state from every reader.',
          'Mark every field volatile — visibility and ordering are then guaranteed for each field.',
          'Keep the setters but make them package-private, and make the class final so no subclass adds more.',
          'Remove the setters, make every field final, make the class final or the constructors private with factories, and wrap the mutable interior in a defensive copy.',
          'Publish the ledger through a static initializer so it is handed over safely exactly once.',
        ],
        answer: 3,
        explain: 'The recipe census is four rules, and option 3 is all four. No setters — the mutation doors removed. All fields final — the state fixed at construction. The class final, or the constructors private with factories — no subclass can reopen a door. And defensive copies for any mutable interior — the ArrayList can no longer be reached from outside. Option 0 is the guard treatment, not removal. Locks tax every reader, and the state stays mutable. Option 1 is the visibility fix. A volatile mutable object is still mutable, and volatile never buys atomicity for compound operations anyway. Option 2 keeps a setter. A setter is a mutation door, and the recipe’s first rule refuses it, whatever its access level. Option 4 is a safe-publication door, not an immutability rule. It makes the handoff safe but leaves the object as mutable as it was. Four rules, one sweep — and the mutable insides sealed away.',
      },
      {
        q: 'The pool of 2 runs two callables: the Kalsubai DayTrip at 500 × 12, and the Harishchandragad Expedition at 450 × 10 plus a guide cost of 2,500. What do the two Futures carry, and what does the merged census report?',
        options: [
          'The DayTrip Future carries 6,000, the Expedition Future carries 7,000, and the merged census reports 13,000.',
          'The DayTrip Future carries 6,000, the Expedition Future carries 4,500, and the merged census reports 10,500.',
          'Both Futures carry 13,000 — each get() returns the merged total rather than its own callable’s answer.',
          'The DayTrip Future carries 6,000, the Expedition Future carries 7,000, and the merged census reports 14,000 once the pool’s scheduling overhead is added.',
          'The merge reports 13,000 only when the callables run one after another — run in parallel, each Future loses part of its work to the other.',
        ],
        answer: 0,
        explain: 'The arithmetic is pinned. 500 × 12 = 6,000 for the DayTrip. And 450 × 10 + 2,500 = 4,500 + 2,500 = 7,000 for the Expedition. Each Future is the receipt for its OWN in-flight result. get() blocks until that answer exists. And the merge is the club’s addition: 6,000 + 7,000 = 13,000. Option 0. Option 1 forgets the guide cost. 4,500 is the trekkers’ fees alone. Option 2 confuses the receipt with the ledger. A Future carries one callable’s answer, never the merged total. Option 3 invents a scheduling overhead that appears nowhere in the pins. Option 4 mistakes concurrency for corruption. The two callables share no state, so running them in parallel loses nothing. The pool of 2 exists precisely to run them side by side. Two receipts, one honest addition. Nothing is lost, because nothing is shared.',
      },
      {
        q: 'The fee ledger is a ConcurrentHashMap both desks read and write. Why does the club use putIfAbsent rather than a hand-rolled check-then-put?',
        options: [
          'Because putIfAbsent is faster than put — the striped map skips the stripe lookup when the key is absent.',
          'Because a plain put would throw ConcurrentModificationException the moment another desk held the map.',
          'Because putIfAbsent locks the whole table for the duration of the call — the only way two desks can safely share a map.',
          'Because the check-then-put is a compound — read the key, decide, write — and putIfAbsent performs it as one atomic step, which the hand-rolled two-step cannot promise under concurrency.',
          'Because putIfAbsent guarantees that size returns an exact count even while both desks are writing.',
        ],
        answer: 3,
        explain: 'The hand-rolled version — look up the key, find it absent, put — is two operations with a race window between them. Two desks can both see the key absent, and both put. The tiny lost-update walk again, at map scale. putIfAbsent is the atomic compound: the check-and-put as one indivisible step. Exactly the promise a plain HashMap cannot make: option 3. Option 0 invents a speed claim. The pin is atomicity, not performance. Option 1 invokes the wrong exception. The ConcurrentModificationException of the 6.1 fail-fast echo belongs to a plain HashMap iterated while written. And put on a ConcurrentHashMap throws nothing. Option 2 inverts the census. The concurrent map never takes the whole-table lock. get is lock-free, and the striping is fine-grained. Option 4 inverts the honesty. size is an ESTIMATE under concurrency, precisely because the map refuses to stop the world to count. One step instead of two — that is the whole promise.',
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
            q: 'The club year opens two registration desks sharing one sign-up counter. Each desk stamps 1,000 sign-ups. Recite the broken counter. Why can the naive counter++ not report the honest 2,000? What does the tiny walk show? And what does each of the two safe doors promise?',
            solution: [
              'Take the census first. counter++ is THREE operations. Read the value. Add one. Write it back. And the scheduler may pause the desk between any two of them. Hold the three steps in your head. They are the whole story.',
              'So, the honest total is 2,000 — 1,000 sign-ups from each desk. But the naive counter reports FEWER. And the exact number varies from run to run. That variance is the lesson. No fixed broken number exists.',
              'Now, the tiny walk pins the mechanism. Both desks read 41. Desk A writes 42. Desk B writes 42. The counter holds 42, though two sign-ups happened past 41. One registration is lost. The honest 43 never arrives. And the loss is silent. No exception. No warning. Just a wrong number.',
              'Check the lock door. synchronized, the intrinsic lock, one lock per object. A desk holding the lock excludes the other entirely. And the serialised total is 2,000 EXACT every run.',
              'Hence the CAS door. AtomicLong riding compare-and-swap, the hardware conditional write. The same 2,000 exact, with no lock held at all.',
            ],
            answer: 'counter++ is read · add · write; the naive total lands under the honest 2,000, varying run to run; the tiny walk 41 → 42 / 42 with the honest 43 never arriving; the lock and the CAS door each land 2,000 exact.',
          },
          {
            q: 'Recite the five happens-before rules in census order. Name the relation that chains them. And define the data race in terms of it.',
            solution: [
              'Take the census in order, one rule per clause.',
              'So, rules one and two. Program order: each action in a thread happens-before every later action of that same thread. And the monitor rule: an unlock happens-before every subsequent lock of the same monitor.',
              'Now, rules three and four. A volatile write happens-before every subsequent read of that field. And Thread.start happens-before every action in the started thread.',
              'Check rule five. Everything in a thread happens-before the join that returns. The finished thread’s whole work is visible once the wait ends.',
              'Now, the chaining. The piggy-back rule: A before B and B before C gives A before C. The relation is transitive. So the safe path composes.',
              'Hence the data race defined. Two conflicting accesses, at least one a write, to the same variable, unordered by happens-before. A correctly synchronised program has none. Say the five rules out loud until they march in order.',
            ],
            answer: 'Program order · unlock-lock · volatile write-read · start · join — chained transitively by the piggy-back; the data race is two conflicting accesses unordered by the relation.',
          },
          {
            q: 'Recite the four-rule immutability recipe and the four safe-publication doors. And say why the this-escape breaks the very doors the recipe opens.',
            solution: [
              'Take the recipe as four doors closed in order. No setters. All fields final. The class final, or the constructors private with factories. And defensive copies for any mutable interior.',
              'So, the four publication doors. The static initializer. A volatile field. A final field correctly constructed. And a lock-guarded field. These are the guaranteed handoffs from one thread to another.',
              'Now, the this-escape. Publishing this — or an inner instance — from inside the constructor leaks a half-built object. Picture the desk stamping the ledger before the ink dries. The listener-registration-in-constructor is the classic bug.',
              'Check why it breaks the doors. The publication happens before the construction finishes. So a reader may see fields at their defaults. That is the improperly published object, made by hand. And no final-field guarantee can cover a constructor still running.',
              'Hence the repair sits outside the constructor. Register from a factory or a start method. Then only a fully built object is ever published.',
            ],
            answer: 'No setters · all fields final · class final · defensive copies; published through the static initializer, a volatile field, a final field or a lock-guarded field — and this never leaves a running constructor.',
          },
          {
            q: 'The pool of 2 runs the two-callable walk. Price both callables. Name the receipts, and what get() does. And recite the shutdown discipline that closes the pool.',
            solution: [
              'Take the pool first. newFixedThreadPool(2) — two workers. Tasks, not threads. The Executor owns the lifecycle.',
              'So, the Kalsubai DayTrip callable prices 500 × 12 = 6,000. And submit hands back a Future — the receipt for the in-flight result.',
              'Now, the Harishchandragad Expedition prices 450 × 10 + 2,500 = 4,500 + 2,500 = 7,000. It arrives as the second Future.',
              'Check the merge. Each get() blocks until its own answer exists. And the merged census is 6,000 + 7,000 = 13,000.',
              'Hence the discipline. shutdown refuses new work. awaitTermination waits out what remains. And isTerminated reports the all-done verdict. The pool drains in order of completion, not submission.',
            ],
            answer: '6,000 and 7,000 as two Futures — get() blocking until each exists — merged to 13,000; then shutdown, awaitTermination, isTerminated.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The club’s stop-flag. One desk sets the shared is-open boolean to false while the other loops on it. Explain the failure without volatile. Explain the fix volatile buys. And give the verdict when the same field is replaced by a shared counter++ — with the pin that separates the two halves.',
            solution: [
              'Take the failure first. Without volatile, the closing desk’s write of false may sit un-seen. Caching. Thread-local copies. So the looping desk reads the stale true forever, and never stops.',
              'So, the fix. Marking the field volatile guarantees visibility and ordering. Every read of the flag sees the latest write. And the loop ends promptly.',
              'Now, the counter variant. A volatile counter++ still breaks — the verdict is pinned. The increment is a compound of three steps. And visibility cannot make a compound atomic.',
              'Check the pin that separates the two halves. volatile is the visibility-and-ordering door. Atomicity for compound operations is NEVER on its list. The stop-flag is a single write. That is why volatile suffices there — and only there.',
              'Hence the two failures named. The un-seen write is the visibility break, fixed by volatile. The crossed read is the atomicity break, fixed by the lock or the CAS door.',
            ],
            answer: 'The un-seen false loops forever; volatile makes every read see the latest write and the loop ends; volatile counter++ still breaks — visibility is not atomicity, so the compound needs the lock or the CAS door.',
          },
          {
            q: 'A two-desk walk is printed. Desk A builds a ledger and drops it into a plain shared field. Desk B reads the field and calls a method on it. Name the race. Say what desk B may see. Name the guarantee that rescues the final fields. And name the two rules that would remove the race outright.',
            solution: [
              'Take the publication first. A fresh object dropped into a non-volatile, non-synchronised field is an unsafe publication — the JMM’s improperly published object.',
              'So, what desk B may see: the half-built object. A field observed at its default, before the constructor’s assignment has been seen. Why? The compiler, the CPU and the caches may reorder and delay.',
              'Now, the data race named. Desk A’s write and desk B’s read of the field are two conflicting accesses, unordered by happens-before. A textbook data race.',
              'Check the rescue. The final-field guarantee: a properly constructed object is seen with its final fields set, even through the race on the publication. But it covers the final fields, not the publication itself.',
              'Hence the two rules that remove the race outright. The volatile rule: the write happens-before the subsequent read of that field. Or the monitor rule: the unlock before the next lock of the same monitor, carrying everything done before the release.',
            ],
            answer: 'An unsafe publication — desk B may see the half-built object; the final fields keep their guarantee; the race is removed by the volatile rule or the unlock-lock rule.',
          },
          {
            q: 'Choose the treatment for three club states. The desk’s own notepad. The shared sign-up counter. And the trail roster every desk reads and none changes. Justify each against the census of confine, guard and remove.',
            solution: [
              'Take the three treatments as the census states them. Confine the state to one thread. Guard it with a lock. Or remove it by immutability. The best is the third.',
              'So, the notepad. Locals and parameters are never shared. No visibility problem. No race. So confinement is not even a choice, but a fact. The desk’s own notepad is safe by construction. And ThreadLocal extends the same idea where a per-thread copy is wanted.',
              'Now, the sign-up counter. Mutable. Shared. And it MUST change. It cannot be confined or removed. So it is guarded. synchronized for mutual exclusion, or the CAS door of AtomicLong for the lock-free version. Either lands the serialised 2,000 exact.',
              'Check the trail roster. Read by every desk. Never changing. That is the removable case. The record with all components final — or the final List wrapped at construction — is thread-safe by construction. No lock anywhere.',
              'Hence the bench. Confine the notepad. Guard the counter. Remove the roster. Three states, three treatments, and the third the best — drawn below. Draw the bench yourself once. The three boxes will remember you.',
            ],
            answer: 'Confinement for the notepad — never shared; the lock or CAS guard for the counter — 2,000 exact; removal for the roster — the immutable record, no lock anywhere.',
            figures: [
              {
                caption: 'The treatment bench. Three club states matched to their treatments. The desk’s own notepad is confined — never shared, safe by construction, ThreadLocal the named door. The shared sign-up counter is guarded — the lock or the CAS door, mutual exclusion, 2,000 exact. And the trail roster is removed — the immutable record, no shared mutable state, no contract needed. The strip beneath names the census: confine · guard · remove — and the best is the third.',
                svg: jav7RCraftSvg(),
              },
            ],
          },
          {
            q: 'Match the three concurrent collections to three club jobs. The fee ledger both desks write. The subscriber list read at every desk while one editor changes it. And the registration queue handing work from the desks to the trip desk. Then price the honesty clauses: putIfAbsent, size, and the fail-fast echo.',
            solution: [
              'Take the ledger first. Written by both desks, keyed by trail — the ConcurrentHashMap, the lock-striped map whose get is lock-free. The fee ledger holds Kalsubai 500, Harishchandragad 450 and Rajgad 400. And the atomic compound it needs is putIfAbsent — the check-and-put in one step that a plain HashMap cannot promise.',
              'So, the subscriber list. Read constantly by every desk while one editor changes it — the CopyOnWriteArrayList, where mutations copy and readers never lock, and where iteration is weakly consistent.',
              'Now, the registration queue. Work handed from desk to desk — the BlockingQueue, with offer, poll and take the doors. The desks submit. The trip desk takes.',
              'Check the honesty clauses. size on the concurrent map is an ESTIMATE under concurrency — the map refuses to stop the world to count. And the fail-fast echo stands. A plain HashMap iterated while written throws ConcurrentModificationException. The ConcurrentHashMap iterates without throwing.',
              'Hence the census matched. The striped map for the ledger. The copying list for the subscribers. The blocking queue for the hand-offs. Three jobs, three collections — each honest about what it does not promise.',
            ],
            answer: 'The fee ledger — ConcurrentHashMap with putIfAbsent; the subscriber list — CopyOnWriteArrayList; the registration queue — BlockingQueue — with size an estimate and iteration weakly consistent.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Walk the predict-the-output cold. The shared counter holds 41, and two desks each run one counter++ — first serially, then with both reads crossed, then with the writes swapped. Give each interleaving’s steps and verdict. Say which lose the update. And state what changes if the field is volatile.',
            solution: [
              'Take the method first. Read the shared state. Split each increment into its three steps — read, add, write. Then enumerate the interleavings, and price each.',
              'So, interleaving I, the serial walk. A reads 41, A writes 42, B reads 42, B writes 43. The counter holds the honest 43. Nothing lost.',
              'Now, interleaving II, the crossed read. A reads 41, B reads 41, A writes 42, B writes 42. The counter holds 42. One sign-up lost, desk A the victim. The honest 43 never arrives.',
              'Check interleaving III, the crossed read with the writes swapped. B reads 41, A reads 41, B writes 42, A writes 42. The same 42. Only the victim is exchanged. The failure is the shared stale read, so the loss is symmetric.',
              'Now, the volatile variant. volatile buys visibility and ordering for the marked field, never atomicity for a compound. The crossed read loses the update under volatile, exactly as without it.',
              'Hence the verdicts: 43, 42, 42. Two of the three interleavings lose the update. No visibility promise saves them. Only the lock or the CAS door does. The three walks are drawn below.',
            ],
            answer: 'I: A reads 41, A writes 42, B reads 42, B writes 43 — the honest 43; II and III: both read 41, both write 42 — the counter 42, one lost either way; volatile changes nothing.',
            figures: [
              {
                caption: 'The interleaving trace. Three walks of two increments from 41. Interleaving I runs serially — A reads 41, A writes 42, B reads 42, B writes 43 — and keeps the honest 43. Interleavings II and III cross the reads — both desks read 41, the amber pair, then both write 42. Each loses one sign-up. Only the victim differs. Both verdict boxes read the counter 42. And the strip states the law: the scheduler may pause between any two steps, and the lost update is silent.',
                svg: jav7RTraceSvg(),
              },
            ],
          },
          {
            q: 'The find-the-bug triple audit. A constructor calls bus.register(this). Two desks take the fees and signUps locks in opposite orders. And a plain shared int is written by one desk and looped on by another, with no discipline. Name each bug, its symptom, and its repair.',
            solution: [
              'Take the first plant. bus.register(this) inside the constructor is the this-escape. The object is published before construction finishes. The desk stamps the ledger before the ink dries.',
              'So, the symptom. A reader on the bus may see the half-built object — a field still at its default. The improperly published object, made by hand. The repair: register from a factory or a start method, never from the constructor.',
              'Now, the second plant. The opposite lock orders are the deadlock diamond. Desk A holds fees and waits for signUps. Desk B holds signUps and waits for fees. Neither ever moves.',
              'Check its repair. The all-or-nothing lock ordering rule: both desks take the locks in one agreed order. Then the waiting cycle can never close.',
              'Now, the third plant. The un-synchronised shared mutable data is the EJ item 78 bug: synchronize access to shared mutable data. Its symptom is the visibility failure. The looping desk may read the stale value forever. No exception. No warning.',
              'Hence its repair. Any of the unit’s doors. The lock for mutual exclusion. The CAS class for the compound. Or volatile, where a single write or read is all that crosses the desks.',
            ],
            answer: 'The this-escape → register outside the constructor; the opposite lock orders → one agreed order, all-or-nothing; the un-synchronised shared field → EJ 78’s sentence, with the lock, the CAS door, or volatile as the door fits.',
          },
          {
            q: 'Stand on the doorstep and audit the handover. Recite chapter 8’s census. And match each item to the ch. 7 root it grows from.',
            solution: [
              'Take the census as pinned at the door. Chapter 8 “The Effective Craft” — the creation idioms (static factories, builders), the equals and hashCode craft deepened, the immutability playbook with 7.3 cashed, the common pitfalls census, and the ecosystem tour naming the build tools and the test discipline.',
              'So, the creation idioms grow from the birth 3.1 priced and the record 3.3 cashed. A static factory returning an immutable carrier is 7.3’s design arriving at the constructor’s door.',
              'Now, the equals and hashCode craft grows from 3.2’s contract, deepened for the hashing containers of ch. 6. And the immutability playbook IS 7.3’s recipe — no setters and all fields final — arriving as a design habit rather than a concurrency answer.',
              'Check the pitfalls census. It gathers the traps the book has priced. And this chapter’s own traps lead it — the un-synchronised shared mutable data of EJ item 78, the this-escape, the opposite lock orders.',
              'Hence the ecosystem tour closes the census. The build tools Maven and Gradle. And the test discipline JUnit. The world the craft lives inside, named at the door. Five clauses, five roots — the audit closes the unit honestly.',
            ],
            answer: 'The creation idioms · equals and hashCode deepened · the immutability playbook · the pitfalls census · the ecosystem tour (Maven, Gradle, JUnit) — grown from 3.1’s births, 3.2’s contract, 7.3’s recipe, and this chapter’s own traps.',
          },
        ],
      },
    ],
  },
]

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 7.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson7R: Lesson = {
  id: 'jav-unit-7-completion-review',
  number: '7.R',
  title: 'Unit 7 Completion Review',
  concepts: [
    'the unit census — five lessons, one arc: the broken counter (the honest 2,000 against the broken fewer; the tiny walk 41 → 42/42 with one lost; the 3-step census; the lock door; the CAS door; the volatile verdict; the stop-flag), the memory contract (the JMM, the reordering honesty, the FIVE happens-before rules, the piggy-back transitivity, the data race defined, the half-built publication, the final-field guarantee), the immutable answer (the 4-rule recipe, the four publication doors, the this-escape, the record cash, the three treatments confine/guard/remove), the executor craft (the pool of 2, the Futures carrying 6,000 and 7,000 to the 13,000 merge, the shutdown discipline, the deadlock warning, the concurrent census)',
    'the concept map walked edge by edge: the shared counter → the interleave → the atomicity break → the visibility break → the lock → the memory model → the happens-before rules → the immutable escape → the safe publication → the executor → the concurrent collections; the map redrawn as a table: seat | the law it taught | the pinned witness',
    'the exam craft: the predict-the-output (the interleaved counter walk — which interleavings lose the update; the happens-before rule recognition; the volatile counter verdict), the find-the-bug (the this-escape; the opposite lock orders; the un-synchronised shared mutable data — EJ 78), the recognition trivia (the five rules; putIfAbsent; the three concurrent collections) — the OCA/OCP registers named',
    'the week plan: one seat per day (4 days), the map redrawn, the doorstep on day 5',
    'the doorstep: ch.8 The Effective Craft — the creation idioms (static factories, builders), the equals/hashCode craft deepened, the immutability playbook (7.3 cashed), the common pitfalls census, the ecosystem tour (the build tools and the test discipline named)',
  ],
  objectives: [
    'recite the unit census seat by seat, holding every pinned number (2,000; 41 → 42/42; 6,000 + 7,000 = 13,000)',
    'walk the concept map edge by edge and name each edge’s law',
    'solve the three exam question shapes cold (predict-the-output, find-the-bug, recognition)',
    'state the volatile verdict and the final-field guarantee in one breath',
    'say what chapter 8 adds to the craft (the idioms and the pitfalls)',
  ],
  prerequisites: [
    'jav-atomicity-visibility',
    'jav-happens-before',
    'jav-immutability-safe-publication',
    'jav-executors-concurrent-census',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-jcip',
    'cs-jav-ej3e',
  ],
  blocks: [...blocks7Ra, ...blocks7Rb, ...blocks7Rc],
}

