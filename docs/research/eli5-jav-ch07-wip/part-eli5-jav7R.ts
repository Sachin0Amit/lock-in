import type { Block, Lesson } from '../../src/data/library/types'
export const blocks7Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The Unit Census — Five Lessons, One Arc',
  },
  {
    kind: 'para',
    text: 'Chapter seven closes here. Four content lessons plus this review make five, and together they answer the one question a growing program cannot dodge: what may happen when two hands touch the same state at once? Lesson 7.1 priced the question on a broken counter and found two distinct failures — an update lost in flight, and a write never seen. Lesson 7.2 named the contract underneath: the Java Memory Model, whose happens-before rules say which reads may see which writes. Lesson 7.3 found the design escape: state that cannot change cannot race, and the unit learned to publish it safely. Lesson 7.4 built the machinery: the executor that owns the thread lifecycle, the Futures that carry results home, and the concurrent collections that make the census thread-safe.',
  },
  {
    kind: 'para',
    text: 'The unit’s numbers all belong to one world, recited once more before they are spent. The Sahyadri Trek Club — Pune, founded 2016, club year 2026 — carries five members: Asha, Bala, Chetan, Divya and Esha. The season walks three trails at three day fees: Kalsubai at 500 rupees, Harishchandragad at 450, and Rajgad at 400. And the club year opens with the unit’s founding image: two registration desks — two threads — sharing ONE sign-up counter, each desk stamping its own sign-ups while the other stamps beside it. Every census below — the broken counter, the happens-before rules, the immutable merge, the pooled trips — is these desks and these trails, priced again in the unit’s vocabulary.',
  },
  {
    kind: 'table',
    caption: 'The season’s three trails — the fee census the unit’s arithmetic rides, pinned at the door.',
    head: ['Trail', 'Day fee (rupees)', 'The unit’s pinned walk'],
    rows: [
      ['Kalsubai', '500', 'the DayTrip — 500 × 12 = 6,000, carried home by a Future'],
      ['Harishchandragad', '450', 'the Expedition — 450 × 10 + 2,500 = 7,000, the second Future'],
      ['Rajgad', '400', 'the short trail — the fee pinned for the ledger’s census'],
    ],
  },
  {
    kind: 'para',
    text: 'Lesson 7.1 owned the break itself. Each desk stamps 1,000 sign-ups, so the honest total is 2,000 — and the naive counter++ reports FEWER than 2,000, with no fixed broken number existing: the count varies from run to run, and that variance is the lesson, because it proves the failure rides the scheduler rather than the code. The atomicity census explains why: counter++ is THREE operations — read the value, add one, write it back — and between any two of them the other desk may interleave. The tiny lost-update walk pinned the mechanism: both desks read 41; desk A writes 42; desk B writes 42; the counter holds 42 though two sign-ups happened past 41 — one registration lost, the honest 43 never arriving. And the loss is SILENT: no exception, no warning, just a wrong number — the 5.1 exceptions at least announced themselves; this failure does not.',
  },
  {
    kind: 'para',
    text: 'The same lesson priced the repairs and the near-miss. The thread census came first: the Thread object, the Runnable contract — the one-abstract-method echo from 4.2 — and the start() versus run() verdict, where run is an ordinary call and start alone creates the concurrency. The lock door: synchronized, the intrinsic lock, one lock per object — a desk holding the lock excludes the other entirely, and the serialised total is 2,000 EXACT every run. The CAS door: AtomicLong riding compare-and-swap, the hardware conditional write, landing the same 2,000 exact without any lock. The visibility lesson then darkened the picture: a write by one desk may sit un-seen by the other — caching, thread-local copies — so the volatile verdict had to be learned precisely: volatile guarantees visibility and ordering for the marked field, every read seeing the latest write, but NEVER atomicity for compound operations; volatile counter++ still breaks. The stop-flag walk priced it: without volatile, the closing desk’s false may never be seen and the loop never ends. Effective Java item 78 named the whole discipline in one sentence: synchronize access to shared mutable data — not synchronizing is not an optimisation, it is a bug.',
  },
  {
    kind: 'table',
    caption: 'The counter bench — four doors on one shared field, each with its verdict.',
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
    text: 'Lesson 7.2 owned the contract. The Java Memory Model is the rulebook that says which reads may see which writes; without it the compiler and the CPU may reorder freely and the program has no promises — the single-threaded illusion is preserved while the multi-threaded program sees through it. The happens-before census counted five rules, and the piggy-back rule chains them — A before B and B before C gives A before C — so the safe path is transitive. On those rules the data race was defined: two conflicting accesses, at least one a write, unordered by happens-before — a correctly synchronised program has none. The publication walk darkened it again: an object published through a non-volatile, non-synchronised field may be seen HALF-BUILT — the default of a field observed before the constructor ran — which the JMM terms an improperly published object. The final-field guarantee answered for the immutable future: a properly constructed object with final fields is seen with its final fields set, even through a data race on the publication — the ground 7.3 stood on. The unlock-carries-all ledger priced the craft: desk A completes the batch inside the lock and releases, desk B acquires the same lock, and the unlock-lock edge carries EVERYTHING desk A did before the release.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Program order — within one thread, each action happens-before every action that follows it in that thread’s code.',
      'Monitor unlock → lock — an unlock of a monitor happens-before every subsequent lock of the same monitor.',
      'Volatile write → read — a write of a volatile field happens-before every subsequent read of that field.',
      'Thread start — Thread.start happens-before every action in the started thread.',
      'Join — every action in a thread happens-before the join that returns.',
    ],
  },
  {
    kind: 'para',
    text: 'Lesson 7.3 owned the escape. The immutable verdict: an object whose state cannot change after construction is thread-safe by construction — no locks needed, no races possible, every desk reading the same truth forever. The recipe census gave the four rules: no setters; all fields final; the class final or the constructors private with factories; defensive copies for any mutable interior. The ledger walk used a final List wrapped at construction — List.of, since Java 9 — with the three trails pinned as an immutable roster; the record cash from 3.3 made the same point by design, all components final and no setters even expressible. The local-variable verdict freed the desk’s own notepad: locals and parameters are never shared, so no visibility problem and no race can touch them. The safe-publication census counted the four doors — the static initializer, the volatile field, the final field correctly constructed, and the lock-guarded field. The this-escape warned the other way: publishing this from inside the constructor leaks a half-built object — the desk stamping the ledger before the ink dries, the listener-registration-in-constructor the classic bug. The three treatments closed the seat: confine the state, guard it, or remove it — the best is the third — and the snapshot walk proved it: each desk builds its own 1,000-row immutable batch, publishes once, and the merge is a fresh immutable of 2,000 rows, no lock anywhere.',
  },
  {
    kind: 'para',
    text: 'Lesson 7.4 owned the machinery. The executor verdict: tasks, not threads — the Executor owns the lifecycle, the club submits registrations, and the task census splits Runnable the fire-and-forget from Callable the value-returning. The pool census pinned newFixedThreadPool(2) — two desks, two workers — with submit and invokeAll the doors, and the lifecycle discipline behind them: submit while open, shutdown refusing new work, awaitTermination the honest close, isTerminated the all-done verdict. The Future census: submit returns a Future, the receipt for an in-flight result, and get() blocks until the answer exists — the two-callable walk priced it, with the Kalsubai DayTrip at 500 × 12 = 6,000 and the Harishchandragad Expedition at 450 × 10 + 2,500 = 7,000 arriving as two Futures and the merged census 13,000. The deadlock warning priced the one catastrophe: two locks taken in opposite orders — each desk holds one, each waits for the other, neither moves; the rule is all-or-nothing lock ordering. The concurrent census counted three collections: ConcurrentHashMap, the lock-striped map whose get is lock-free, whose putIfAbsent is the atomic compound a plain HashMap cannot promise, and whose size is an ESTIMATE under concurrency; CopyOnWriteArrayList, the subscriber list where mutations copy and readers never lock; and BlockingQueue, the registration queue handing work from desk to desk through offer, poll and take. The fail-fast echo returned from 6.1 — the plain HashMap iterated while written throws ConcurrentModificationException, while the ConcurrentHashMap iterates without throwing — the legacy door Collections.synchronizedMap was named and set aside, CompletableFuture was named with its thenApply and thenCombine, and the virtual doorstep stood at the end: Java 21, the LTS release, Thread.ofVirtual and the millions-of-light-threads direction of the platform.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The unit in one sentence',
    text: 'Ask what may happen when two hands touch one counter — the whole unit is the answer. The atomicity census says an update can be lost in flight; the memory model says a write can go un-seen; the lock and the CAS door make the update whole; the five rules restore the order; immutability removes the question; the executor runs it all without the club hiring threads. Every exam question in this unit is one of those clauses wearing a costume.',
  },
  {
    kind: 'equation',
    latex: '500 \\times 12 + 450 \\times 10 + 2500 = 6000 + 7000 = 13000',
    note: 'The unit’s arithmetic emblem: two callables on the pool of 2, two receipts carried home — the Kalsubai DayTrip 6,000 and the Harishchandragad Expedition 7,000 — merged into the 13,000 census.',
  },
  {
    kind: 'algorithm',
    title: 'The unit in one program — the break, the doors, the merge',
    lines: [
      { code: 'class SeasonCounter {', note: '7.1 — one shared field, every door priced on it.' },
      { code: '  private long broken = 0;', note: 'The broken counter: two desks, 1,000 sign-ups each, the honest 2,000.' },
      { code: '  void signBroken() { broken++; }', note: 'THREE operations — read, add, write — and the other desk may interleave between any two: the total lands under 2,000, varying run to run.' },
      { code: '  private long guarded = 0;', note: 'The lock door’s field.' },
      { code: '  synchronized void signGuarded() { guarded++; }', note: 'The intrinsic lock, one per object — mutual exclusion, the serialised total 2,000 exact.' },
      { code: '  private final AtomicLong atomic = new AtomicLong(0);', note: 'The CAS door — AtomicLong riding compare-and-swap, the hardware conditional write.' },
      { code: '  void signAtomic() { atomic.incrementAndGet(); }', note: 'The same 2,000 exact, with no lock held — the lock-free door.' },
      { code: '  private volatile boolean open = true;', note: 'The visibility door — the stop-flag, where a single write must be seen.' },
      { code: '  void close() { open = false; }', note: 'With volatile, the closing desk’s false is seen and the loop ends promptly; without it, the loop may run forever on the stale true.' },
      { code: '}', note: '7.2 stands underneath: the unlock happens-before the next lock, the volatile write before the read — the five rules legitimise every promise above.' },
      { code: 'record Trail(String name, int fee) { }', note: '7.3 — the record from 3.3: all components final, no setters by design, the immutable carrier published safely anywhere.' },
      { code: 'Trail kalsubai = new Trail("Kalsubai", 500);', note: 'The trail roster as records — Kalsubai 500, Harishchandragad 450, Rajgad 400 — no mutation doors anywhere.' },
      { code: 'ExecutorService pool = Executors.newFixedThreadPool(2);', note: '7.4 — the pool of 2: tasks, not threads; the Executor owns the lifecycle.' },
      { code: 'Future<Integer> dayTrip = pool.submit(() -> 500 * 12);', note: 'The Kalsubai DayTrip — a Callable, and the Future is its receipt: get() blocks until 6,000 exists.' },
      { code: 'Future<Integer> expedition = pool.submit(() -> 450 * 10 + 2500);', note: 'The Harishchandragad Expedition — 450 × 10 + 2,500, and the second receipt carries 7,000.' },
      { code: 'System.out.println(dayTrip.get() + expedition.get());', note: 'The merged census — both Futures honoured, the one printed line of the unit’s arithmetic.' },
      { code: 'pool.shutdown();', note: 'The discipline: shutdown refuses new work, then the honest close follows.' },
      { code: 'pool.awaitTermination(1, TimeUnit.MINUTES);', note: 'awaitTermination waits it out; isTerminated is the all-done verdict — the pool drains in order of completion, not submission.' },
    ],
    note: 'Four seats in one walk: the field and its doors, the contract underneath them, the immutable record that needs none of it, and the pool of 2 that runs the season’s arithmetic to the 13,000 merge. Every number is pinned — the honest 2,000, the volatile verdict, the fees 500 and 450, the merge 13,000.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The review’s three temptations',
    text: 'Reciting the census is not owning it. The first temptation: believing volatile makes the counter thread-safe — volatile buys visibility and ordering, never atomicity, and volatile counter++ loses updates exactly as the plain one does. The second: believing the broken counter prints one fixed wrong number — the honesty pin says no fixed broken number exists; the count varies run to run, and the variance itself is the evidence that the scheduler, not the code, chooses the interleaving. The third: believing an immutable object is automatically safe in every handoff — the object is safe, but the publication may still be racy, which is exactly why the four doors exist; the final-field guarantee is the one comfort, and it covers only the final fields. Each temptation collapses an active law into a slogan, and the exam tests the law, not the slogan.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'unit census', def: 'The recital of a unit’s lessons as one counted list — here 4 content seats plus this review, on the arc the broken counter → the memory contract → the immutable answer → the executor craft.' },
      { term: 'atomicity census', def: 'The three-step verdict: counter++ is read, add, write — three operations, between any two of which another thread may interleave.' },
      { term: 'happens-before', def: 'The memory model’s ordering relation, counted in five rules — program order, unlock-lock, volatile write-read, start, join — and chained transitively by the piggy-back rule.' },
      { term: 'data race', def: 'Two conflicting accesses, at least one a write, to the same variable, unordered by happens-before; a correctly synchronised program has none.' },
      { term: 'safe publication', def: 'The guaranteed handoff of an object from one thread to another, through one of the four doors: the static initializer, a volatile field, a final field correctly constructed, a lock-guarded field.' },
      { term: 'executor service', def: 'The machinery that owns the thread lifecycle — tasks, not threads: the pool of 2 runs the submitted callables and hands back Futures.' },
      { term: 'concurrent census', def: 'The three collections built for many hands — ConcurrentHashMap the striped map, CopyOnWriteArrayList the copying list, BlockingQueue the handing queue.' },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Retell the concurrency journey station by station',
    steps: [
      'Take the journey as the desks open the season — out loud, without reopening the lessons — and hold every number to the pins.',
      'So, station one is the break (7.1): two desks sharing one counter, each stamping 1,000 of the honest 2,000 — and counter++ is three operations, so the tiny walk had both desks read 41 and both write 42, the honest 43 never arriving, the wrong number silent. The lock door and the CAS door each landed 2,000 exact, and the volatile verdict separated visibility from atomicity while the stop-flag warned what un-seen means.',
      'Now, station two is the contract (7.2): the JMM says which reads may see which writes; the five happens-before rules — program order, unlock-lock, volatile write-read, start, join — chain by the piggy-back; the data race is two conflicting accesses unordered by the relation; and the improperly published object may be seen half-built, though final fields keep their guarantee.',
      'Now, station three is the escape (7.3): the recipe — no setters, all fields final, the class final, defensive copies; the four publication doors; the this-escape named; and the 2,000-row snapshot merge proving that two 1,000-row immutables need no lock to become one truth.',
      'Check station four, the machinery (7.4): the pool of 2 ran two callables — 500 × 12 = 6,000 and 450 × 10 + 2,500 = 7,000 — the two Futures merging to 13,000; the shutdown discipline closed the pool; and the concurrent census made the ledger, the list and the queue safe under many hands, with the Java 21 doorstep standing at the end.',
      'Hence the retell holds: four stations, one census — and any number that would not come back from memory names the lesson to reopen.',
    ],
    answer: 'One arc: the break priced on 41 → 42 against the honest 43, the contract in five rules, the escape in a 2,000-row lock-free merge, the machinery in a 13,000 merge of two Futures — witnessed end to end by the pins.',
  },
  {
    kind: 'figure',
    caption: 'The Unit 7 concept map: the four content seats as stations on one trail — the broken counter, the memory contract, the immutable answer, the executor craft — each with its one-line law and its pinned witnesses. Beneath, the unit’s two emblems: the lost-update walk (both desks reading 41, both writing 42, the honest 43 struck out — one sign-up lost, the wrong number silent) and the two Futures (the pool of 2 carrying 6,000 and 7,000 to the 13,000 merge). The trail continues to chapter 8.',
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
    text: 'The map’s first edge is the shared counter: a field born to be touched by two hands, which is the whole reason the unit exists. The second edge is the interleave — the scheduler’s freedom: a thread may be paused between ANY two steps, and that freedom is real, not hypothetical; the race window opens between the read and the write of even one increment. The borders of the map deserve naming here, because the unit does not own everything it walks through: Operating Systems owns the SCHEDULING theory — the queue, the quantum, the dispatch — and that book’s ch. 1 priced the dispatcher; this chapter owns the JAVA memory contract, so the census here never re-derives the scheduler, it only honours its freedom. Ch. 1’s platform bets are cashed at the same edge — the threads exist at all because the JVM is a platform, one runtime many programs share.',
  },
  {
    kind: 'para',
    text: 'The third edge is the atomicity break: counter++ is read, add, write — three operations — and the interleaving can land both desks on 42 past 41 with the honest 43 never arriving. The fourth edge is the visibility break, and it is a DIFFERENT failure: a write by one desk may sit un-seen by the other, through caching and thread-local copies, so the other desk loops on a stale value forever — the wrong answer arrives without a race on the counter itself. The two breaks confuse the novice because they share a symptom, a wrong number, but they need different medicine: the lock cures the interleave, and only a visibility discipline cures the un-seen write. The stop-flag walk is the visibility edge’s own emblem — the un-seen false that loops forever — and the volatile verdict is its precise cure: visible and ordered, never atomic.',
  },
  {
    kind: 'para',
    text: 'The fifth edge is the lock: synchronized, the intrinsic lock, one per object — mutual exclusion, the serialised 2,000 exact, and the unlock-lock edge that carries everything the first desk did before the release. The sixth edge is the memory model — the contract that legitimises the break: without the JMM, the compiler and the CPU may reorder freely and the caches may delay, all while the single-threaded illusion is preserved and only the multi-threaded program sees through it. The lock is the craft answer; the model is the theory that says why the craft answer is allowed to work at all. This is the honesty the exam probes: the machine is ALLOWED to do what it did to the counter, and only the contract’s rules draw the lines the craft can stand on.',
  },
  {
    kind: 'para',
    text: 'The seventh edge is the happens-before rules — the order restored: program order within a thread; unlock before the next lock of the same monitor; a volatile write before the read of that field; start before the started thread’s every action; everything in a thread before the join that returns. The eighth edge is the immutable escape, and it is the deepest one: remove the shared mutable state and there is nothing left to order — no contract needed, no locks, no races, every desk reading the same truth forever. The three treatments of shared mutable state name the whole design space — confine it, guard it, or remove it — and the best is the third, which the 2,000-row snapshot merge proved: two immutable 1,000-row batches becoming one fresh immutable truth with no lock anywhere.',
  },
  {
    kind: 'para',
    text: 'The ninth edge is safe publication, because even an immutable object must be handed over: the four doors are the static initializer, the volatile field, the final field correctly constructed, and the lock-guarded field. Beneath the third door stands the final-field guarantee from 7.2 — a properly constructed object is seen with its final fields set, even through a data race on the publication. And the this-escape guards the door’s other side: publishing this from inside the constructor leaks a half-built object — the desk stamping the ledger before the ink dries, the listener registration in the constructor the classic bug. The record cash from 3.3 rides this edge too: an immutable carrier with all components final is the object the doors were built to hand over.',
  },
  {
    kind: 'para',
    text: 'The tenth edge is the executor: tasks, not threads — the pool owns the lifecycle, the club submits registrations, and the Futures carry the results home. The eleventh edge is the concurrent collections — the census made thread-safe: the fee ledger in a ConcurrentHashMap with its lock-free get and its atomic putIfAbsent, the subscriber list in a CopyOnWriteArrayList where readers never lock, and the registration queue in a BlockingQueue handing work from desk to desk. Together the last two edges are the machinery the first nine edges earned: the hazard priced, the contract named, the escape designed — then handed to a pool of 2 that runs it without the club ever hiring a thread.',
  },
  {
    kind: 'table',
    caption: 'The map redrawn as a table — the law each seat taught, with its pinned witness.',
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
    text: 'Shared mutable state must be ordered — by a lock, by a contract, or by removal. The lock answers one at a time; the memory model answers with the five rules that say what a read may see; immutability answers by leaving nothing to order. When an exam question looks unfamiliar, find the shared mutable state and ask which of the three answers is being priced — the question then becomes a census you already own.',
  },
  {
    kind: 'heading',
    text: 'The Exam Craft — the Unit’s Question Shapes',
  },
  {
    kind: 'para',
    text: 'This unit’s exams ask in three shapes. The predict-the-output question prints a walk and demands its verdict — the interleaved counter walk and which interleavings lose the update, the happens-before rule recognition, the volatile counter verdict. The find-the-bug question plants one broken law — the this-escape, the opposite lock orders, the un-synchronised shared mutable data — and asks for the name and the repair. The recognition trivia question asks the census cold — the five rules, putIfAbsent, the three concurrent collections. The OCA and OCP registers ask exactly these shapes — the happens-before rule recognition, the data-race identification and the volatile-versus-synchronized distinction are standing OCP questions, and the executor lifecycle questions ride with them — and the three worked chains below drill one of each, cold.',
  },
  {
    kind: 'para',
    text: 'Walk the predict-the-output method first, because it is the unit’s signature. Read the shared state; read the compound operation; split it into its three steps; then enumerate the interleavings the scheduler allows and price each one — which keep the honest total and which lose the update. The bench is the tiny walk from 41: two desks, one increment each, six steps in flight. The algorithm below prints the walk’s three candidate interleavings, and the worked chain walks them cold.',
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
    note: 'The two questions the register asks of this snippet: first, which interleavings keep the honest 43 and which lose the update to 42; second, whether volatile changes the verdict — and the pinned answer is that it does not, because visibility is not atomicity.',
  },
  {
    kind: 'table',
    caption: 'The three interleavings of the tiny walk — two increments from 41, with the verdict each earns.',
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
      'Take the snippet the exam way: read the shared state first — counter at 41, two desks signing once each — and read the compound operation second: each sign is three steps, read, add, write, and the scheduler may pause between any two of them.',
      'So, price interleaving I first: desk A runs all three steps, then desk B does — A reads 41, A writes 42, B reads 42, B writes 43 — and the counter holds the honest 43; nothing is lost, because the second read lands after the first write in the serial world.',
      'Now, price interleaving II: both desks read before either writes — A reads 41, B reads 41, A writes 42, B writes 42 — so both additions started from the same 41, both wrote 42, and the counter holds 42: one sign-up lost, the honest 43 never arriving.',
      'Check interleaving III: the same crossed read with the writes swapped — B reads 41, A reads 41, B writes 42, A writes 42 — the verdict is the same 42, only the victim changes; the loss is symmetric because the failure is the shared stale read, not which desk runs second.',
      'Hence the cold answer: the walk lands on 43 or 42 according to the interleaving — two of the three lose the update — and the variant changes nothing: volatile orders and makes visible, but the ++ is still three steps, so the crossed read loses the update under volatile exactly as without it.',
    ],
    answer: 'Interleaving I keeps the honest 43; interleavings II and III both land the counter on 42, one sign-up lost — and volatile would not save them, because visibility is not atomicity.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Why the OCP loves the crossed read',
    text: 'The predict-the-output register’s favourite plant is the volatile counter — the question asks which fix makes counter++ safe, and the standing trap is the answer “volatile”. The verdict is pinned: volatile guarantees visibility and ordering for the marked field, every read seeing the latest write, but NEVER atomicity for compound operations — volatile counter++ still breaks, because the three-step census is untouched by visibility alone. The two safe doors are the lock (mutual exclusion, the serialised 2,000 exact) and the CAS class (the hardware conditional write, 2,000 exact without a lock). The volatile-versus-synchronized distinction is a standing OCP question precisely because the trap works so well.',
  },
  {
    kind: 'para',
    text: 'The find-the-bug shape is won by naming laws, not by staring at characters. This unit plants three bugs worth knowing cold: the this-escape — a constructor publishing this before the ink dries; the opposite lock orders — two desks each holding one lock and waiting for the other; and the un-synchronised shared mutable data — the plain field read and written by two desks with no discipline at all, the bug Effective Java item 78 names in one sentence: synchronize access to shared mutable data. The exam asks for both halves — the name of the law and the repair — and the audit below walks all three.',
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
    note: 'Three plants, three broken laws: the publication law, the lock-ordering law, the synchronisation law. Three repairs, each one line: register outside the constructor, take the locks in one agreed order, and put the shared field behind a door — the lock, the CAS class, or volatile where a single write is all that crosses.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Find the bug — three audits, one chain',
    steps: [
      'Take the three plants one at a time, and name the law each breaks before touching the repair — the order is the method.',
      'So, audit one: the constructor’s bus.register(this) is the this-escape — the object is published before construction finishes, so a reader may see the half-built panel, its fields at defaults; the repair is to register outside the constructor, from a factory or a start method, so only a fully built object ever leaves the room.',
      'Now, audit two: the two nested synchronized blocks in opposite orders are the deadlock diamond — desk A holds fees and waits for signUps while desk B holds signUps and waits for fees, and neither ever moves; the repair is the all-or-nothing lock ordering rule, both desks taking the locks in one agreed order.',
      'Check audit three: the plain shared field written by one desk and read by the other with no discipline is the EJ item 78 bug — synchronize access to shared mutable data — and the repair is any one of the unit’s doors: the lock, the CAS class, or the volatile flag when a single write or read, rather than a compound, is all that crosses the desks.',
      'Hence the pattern across all three: each bug is a broken LAW named at a glance — the publication law, the lock-ordering law, the synchronisation law — and find-the-bug questions are won by naming the law first and writing the repair second.',
    ],
    answer: 'The this-escape → register outside the constructor; the opposite lock orders → one agreed order, all-or-nothing; the un-synchronised shared field → EJ 78’s sentence, with the lock, the CAS door, or volatile as the door fits.',
  },
  {
    kind: 'para',
    text: 'The recognition trivia shape asks the census cold, and the census is short enough to own completely. The five happens-before rules in order: program order within one thread; monitor unlock before the subsequent lock of the same monitor; volatile write before the subsequent read of that field; Thread.start before everything in the started thread; everything in a thread before the join that returns. The atomic compound: putIfAbsent is the check-and-put that a plain HashMap cannot promise — one indivisible step where the hand-rolled version has a race window between its read and its write. The three concurrent collections: ConcurrentHashMap the striped map with lock-free get and size an estimate, CopyOnWriteArrayList the copying list whose readers never lock, BlockingQueue the handing queue of offer, poll and take. The OCA and OCP registers ask these as one-point recognition questions, and the worked chain below drills all three benches cold.',
  },
  {
    kind: 'list',
    items: [
      'Take the five rules first, in their census order — program order, unlock-lock, volatile write-read, start, join — because every ordering question on the exam is one of these five wearing club clothes.',
      'So, the rule behind the ledger: desk A’s batch completes inside the lock and releases, desk B acquires the same lock — that is the unlock-lock edge, and it carries EVERYTHING desk A did before the release, the piggy-back chaining the rest.',
      'Now, putIfAbsent: the fee ledger needs the check-and-put as ONE step, because two desks both seeing the key absent would both put — the tiny walk again, at map scale.',
      'Now, the three collections matched to their jobs: the fee ledger to ConcurrentHashMap, the subscriber list to CopyOnWriteArrayList, the registration queue to BlockingQueue.',
      'Check the honesty clauses as they arrive: size is an ESTIMATE under concurrency, and iteration is weakly consistent — no ConcurrentModificationException where 6.1’s plain HashMap threw it.',
      'Hence the trivia owned: five rules, one atomic compound, three collections — the recognition shape answered before it is asked.',
    ],
  },
  {
    kind: 'list',
    items: [
      'The prediction: split the compound operation into its steps, enumerate the interleavings, price each — which lose the update.',
      'The volatile verdict: visibility and ordering, never atomicity — the ++ still breaks under the crossed read.',
      'The bug hunt: name the law — the publication law, the lock-ordering law, the synchronisation law — then write the repair.',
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
    text: 'The unit closes better than it opens if the closing is scheduled. Day 1 rewalks the break (7.1): the two desks, the three-step census, the tiny walk 41 → 42 against the honest 43, the lock and CAS doors each landing 2,000 exact, the volatile verdict and the stop-flag. Day 2 recites the contract (7.2): the JMM, the reordering honesty, the five rules with the piggy-back, the data race defined, the half-built publication, the final-field guarantee. Day 3 rebuilds the escape (7.3): the four-rule recipe, the four publication doors, the this-escape, the three treatments, and the 2,000-row snapshot merge. Day 4 runs the machinery (7.4): the pool of 2, the two Futures carrying 6,000 and 7,000 to the 13,000 merge, the shutdown discipline, the deadlock warning, the concurrent census, and the Java 21 doorstep. Day 5 is the review’s one real examination: redraw the concept map from memory, eleven edges with their witnesses, and check it against the redrawn table — the edge that will not come back names the lesson to reopen. Day 6 stands on the doorstep and reads chapter 8’s census before crossing.',
  },
  {
    kind: 'figure',
    caption: 'The week plan: one content seat per day for four days — the broken counter, the memory contract, the immutable answer, the executor craft — then day 5 redraws the concept map from memory (eleven edges, the table checked) and day 6 stands at the doorstep. The banner marks chapter 8 “The Effective Craft” with its census: the creation idioms — static factories and builders — the equals and hashCode craft deepened, the immutability playbook with 7.3 cashed, the common pitfalls census, and the ecosystem tour.',
    svg: jav7RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'The redraw is not decoration; it is the review’s one real examination. A census recited from the page feels like knowledge and tests like a slogan; a map redrawn from memory shows exactly which edge is weak — and the weak edge, not the strong one, is what the exam will find. Retrieval practice — pulling the knowledge out rather than pushing it in again — is what turns a unit from visited to owned, and the redraw is its cheapest honest form. When all eleven edges come back with their witnesses — the tiny walk 41 → 42 / 42, the five rules, the four doors, the 13,000 merge — the unit is done, and the doorstep is the next trailhead.',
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
    text: 'The doorstep of the last day opens onto chapter 8 — “The Effective Craft” — and the census at its door is five clauses deep. The creation idioms come first: static factories and builders, the doors that replace raw constructors with named, readable births. The equals and hashCode craft is deepened — the 3.2 contract returning with the full discipline of the hashing containers riding on it. The immutability playbook cashes 7.3 directly: the recipe, the four doors and the record all arrive as design habits rather than concurrency answers. The common pitfalls census gathers the traps the book has priced — and this chapter’s own lead it: the un-synchronised shared mutable data of EJ item 78, the this-escape, the opposite lock orders. And the ecosystem tour names the world the craft lives inside: the build tools Maven and Gradle, and the test discipline JUnit.',
  },
  {
    kind: 'para',
    text: 'The handover is not a new trail but a ridge walk. The immutable carrier 7.3 built — the record with all components final — is exactly the object a static factory should return, so the creation idioms are 7.3’s design arriving at the birth 3.1 priced. Safe publication is the recipe’s delivery: the four doors remain the rule even after the concurrency chapter closes, because a half-built handoff is a bug in any chapter. The executor’s discipline — shutdown then awaitTermination, tasks that end — is what makes the craft testable, which is where the ecosystem tour picks it up: a pool that never ends cannot be tested honestly. Chapter 8 receives, in short, a program whose state is ordered by contract and by design — and teaches it to be written well.',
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
    note: 'The doorstep census in one snippet: the creation idiom (the static factory), the immutability playbook (all four recipe rules cashed), and the safe publication (the final field) — 7.3’s whole seat arriving as ch. 8’s opening habit. The equals and hashCode craft deepened and the pitfalls census wait one door further in.',
  },
  {
    kind: 'para',
    text: 'The unit is now one census, one map, one craft and one plan. The census said what each seat taught; the map walked the eleven edges from the shared counter to the thread-safe census; the craft drilled the three exam shapes; the plan scheduled the week and marked the door. The quiz below checks the spine; the exercises walk every seat one more time, from the tiny walk to the doorstep audit; and the doorstep itself stands open. Take the quiz cold, grade yourself honestly, and let the misses name the station of the map to revisit before the trail continues.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'concept map', def: 'The unit drawn as stations and edges — here four stations and eleven edges, from the shared counter to the concurrent census, redrawn from memory on day 5.' },
      { term: 'predict-the-output', def: 'The exam shape that prints a walk and demands its verdict — this unit’s signature is the interleaved counter: split the steps, enumerate the interleavings, price each.' },
      { term: 'find-the-bug', def: 'The exam shape that plants one broken law — the this-escape, the opposite lock orders, the un-synchronised shared mutable data — and asks for the name and the repair.' },
      { term: 'recognition trivia', def: 'The exam shape that asks the census cold — the five happens-before rules, putIfAbsent the atomic compound, the three concurrent collections.' },
      { term: 'the redraw', def: 'The review’s one real examination — the concept map rebuilt from memory, edge by edge with witnesses, the weak edge naming the lesson to reopen.' },
      { term: 'doorstep', def: 'The first threshold of the next chapter — chapter 8 “The Effective Craft”: the creation idioms, the equals and hashCode craft deepened, the immutability playbook, the pitfalls census, the ecosystem tour.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club year opens two registration desks sharing one sign-up counter, and each desk stamps 1,000 sign-ups. What does the naive counter++ report at the close?',
        options: [
          'Exactly 2,000 — the counter is one field, and the JVM never lets two writes to one field land out of order.',
          'Some number above 2,000 — two desks stamping concurrently double-count a few of the sign-ups.',
          'Exactly 1,000 — whichever desk finishes last overwrites everything the first desk wrote.',
          'Fewer than 2,000 by a fixed, predictable margin — the same shortfall every run, so the total can be corrected with a simple constant.',
          'Fewer than 2,000 — and the exact number varies from run to run, because which interleavings lose the update depends on the scheduler.',
        ],
        answer: 4,
        explain: 'The atomicity census is the reason: counter++ is THREE operations — read, add, write — and between any two of them the other desk may interleave, so crossed reads lose updates and the naive counter lands somewhere under the honest 2,000, with the exact figure decided by the scheduler each run — that variance IS the lesson, and no fixed broken number exists: option 4. Option 0 invents a guarantee the platform never makes — the field is one, but the operation is three. Option 1 reverses the failure — lost updates under-count, never over-count, because both desks write back values computed from the same stale read. Option 2 describes total overwrite — both desks’ writes land, the total climbs well past 1,000, it is just short of the honest figure. Option 3 invents a fixed margin — the honesty pin refuses any fixed broken number; run to run, the count varies.',
      },
      {
        q: 'Desk A completes its sign-up batch inside the lock and releases it; desk B then acquires the same lock and reads the ledger. Which happens-before rule guarantees that desk B sees everything desk A wrote before the release?',
        options: [
          'Program order — each action in a thread happens-before every action that follows it in that thread’s code.',
          'The volatile rule — a write of a volatile field happens-before every subsequent read of that field.',
          'The monitor rule — an unlock happens-before every subsequent lock of the same monitor, and the edge carries everything done before the release.',
          'The start rule — Thread.start happens-before every action in the started thread.',
          'The join rule — every action in a thread happens-before the join that returns.',
        ],
        answer: 2,
        explain: 'The unlock-lock edge is rule two of the five: a monitor unlock happens-before every subsequent lock of the same monitor — and by the piggy-back transitivity, everything desk A did before the release is visible to desk B after the acquire, so the ledger reads complete, not half: option 2. Option 0 is rule one, but program order orders only the actions within ONE thread — it says nothing about what another thread may see. Option 1 is rule three, and no volatile field is in this walk — the monitor is doing the ordering. Option 3 is rule four, which orders a caller’s actions before a STARTED thread’s — no thread starts here. Option 4 is rule five, which orders a FINISHED thread’s actions before the join’s return — no join is awaited here.',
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
        explain: 'The recipe census is four rules, and option 3 is all four: no setters — the mutation doors removed; all fields final — the state fixed at construction; the class final or the constructors private with factories — no subclass can reopen a door; defensive copies for any mutable interior — the ArrayList can no longer be reached from outside. Option 0 is the guard treatment, not removal — locks tax every reader and the state stays mutable. Option 1 is the visibility fix — a volatile mutable object is still mutable, and volatile never buys atomicity for compound operations anyway. Option 2 keeps a setter, and a setter is a mutation door — the recipe’s first rule refuses it, whatever its access level. Option 4 is a safe-publication door, not an immutability rule — it makes the handoff safe but leaves the object as mutable as it was.',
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
        explain: 'The arithmetic is pinned: 500 × 12 = 6,000 for the DayTrip, and 450 × 10 + 2,500 = 4,500 + 2,500 = 7,000 for the Expedition; each Future is the receipt for its OWN in-flight result — get() blocks until that answer exists — and the merge is the club’s addition, 6,000 + 7,000 = 13,000: option 0. Option 1 forgets the guide cost — 4,500 is the trekkers’ fees alone. Option 2 confuses the receipt with the ledger — a Future carries one callable’s answer, never the merged total. Option 3 invents a scheduling overhead that appears nowhere in the pins. Option 4 mistakes concurrency for corruption — the two callables share no state, so running them in parallel loses nothing; the pool of 2 exists precisely to run them side by side.',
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
        explain: 'The hand-rolled version — look up the key, find it absent, put — is two operations with a race window between them: two desks can both see the key absent and both put, the tiny lost-update walk again at map scale. putIfAbsent is the atomic compound, the check-and-put as one indivisible step — exactly the promise a plain HashMap cannot make: option 3. Option 0 invents a speed claim — the pin is atomicity, not performance. Option 1 invokes the wrong exception — the ConcurrentModificationException of the 6.1 fail-fast echo belongs to a plain HashMap iterated while written, and put on a ConcurrentHashMap throws nothing. Option 2 inverts the census — the concurrent map never takes the whole-table lock; get is lock-free and the striping is fine-grained. Option 4 inverts the honesty — size is an ESTIMATE under concurrency, precisely because the map refuses to stop the world to count.',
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
            q: 'The club year opens two registration desks sharing one sign-up counter, and each desk stamps 1,000 sign-ups. Recite the broken counter: why the naive counter++ cannot report the honest 2,000, what the tiny walk shows, and what the two safe doors each promise.',
            solution: [
              'Take the census first: counter++ is THREE operations — read the value, add one, write it back — and the scheduler may pause the desk between any two of them.',
              'So, the honest total is 2,000 — 1,000 sign-ups from each desk — but the naive counter reports FEWER, and the exact number varies from run to run: that variance is the lesson, and no fixed broken number exists.',
              'Now, the tiny walk pins the mechanism: both desks read 41; desk A writes 42; desk B writes 42; the counter holds 42 though two sign-ups happened past 41 — one registration lost, the honest 43 never arriving, and the loss silent: no exception, no warning, just a wrong number.',
              'Check the lock door: synchronized, the intrinsic lock, one lock per object — a desk holding the lock excludes the other entirely, and the serialised total is 2,000 EXACT every run.',
              'Hence the CAS door: AtomicLong riding compare-and-swap, the hardware conditional write — the same 2,000 exact, with no lock held at all.',
            ],
            answer: 'counter++ is read · add · write; the naive total lands under the honest 2,000, varying run to run; the tiny walk 41 → 42 / 42 with the honest 43 never arriving; the lock and the CAS door each land 2,000 exact.',
          },
          {
            q: 'Recite the five happens-before rules in census order, name the relation that chains them, and define the data race in terms of it.',
            solution: [
              'Take the census in order, one rule per clause.',
              'So, rules one and two: program order — each action in a thread happens-before every later action of that same thread; and the monitor rule — an unlock happens-before every subsequent lock of the same monitor.',
              'Now, rules three and four: a volatile write happens-before every subsequent read of that field; and Thread.start happens-before every action in the started thread.',
              'Check rule five: everything in a thread happens-before the join that returns — the finished thread’s whole work is visible once the wait ends.',
              'Now, the chaining: the piggy-back rule — A before B and B before C gives A before C — the relation is transitive, so the safe path composes.',
              'Hence the data race defined: two conflicting accesses, at least one a write, to the same variable, unordered by happens-before — a correctly synchronised program has none.',
            ],
            answer: 'Program order · unlock-lock · volatile write-read · start · join — chained transitively by the piggy-back; the data race is two conflicting accesses unordered by the relation.',
          },
          {
            q: 'Recite the four-rule immutability recipe and the four safe-publication doors, and say why the this-escape breaks the very doors the recipe opens.',
            solution: [
              'Take the recipe as four doors closed in order: no setters; all fields final; the class final or the constructors private with factories; and defensive copies for any mutable interior.',
              'So, the four publication doors: the static initializer, a volatile field, a final field correctly constructed, and a lock-guarded field — the guaranteed handoffs from one thread to another.',
              'Now, the this-escape: publishing this — or an inner instance — from inside the constructor leaks a half-built object, the desk stamping the ledger before the ink dries; the listener-registration-in-constructor is the classic bug.',
              'Check why it breaks the doors: the publication happens before the construction finishes, so a reader may see fields at their defaults — the improperly published object made by hand, and no final-field guarantee can cover a constructor still running.',
              'Hence the repair sits outside the constructor: register from a factory or a start method, so only a fully built object is ever published.',
            ],
            answer: 'No setters · all fields final · class final · defensive copies; published through the static initializer, a volatile field, a final field or a lock-guarded field — and this never leaves a running constructor.',
          },
          {
            q: 'The pool of 2 runs the two-callable walk. Price both callables, name the receipts and what get() does, and recite the shutdown discipline that closes the pool.',
            solution: [
              'Take the pool first: newFixedThreadPool(2) — two workers, tasks not threads, the Executor owning the lifecycle.',
              'So, the Kalsubai DayTrip callable prices 500 × 12 = 6,000, and submit hands back a Future — the receipt for the in-flight result.',
              'Now, the Harishchandragad Expedition prices 450 × 10 + 2,500 = 4,500 + 2,500 = 7,000, arriving as the second Future.',
              'Check the merge: each get() blocks until its own answer exists, and the merged census is 6,000 + 7,000 = 13,000.',
              'Hence the discipline: shutdown refuses new work, awaitTermination waits out what remains, and isTerminated reports the all-done verdict — the pool drains in order of completion, not submission.',
            ],
            answer: '6,000 and 7,000 as two Futures — get() blocking until each exists — merged to 13,000; then shutdown, awaitTermination, isTerminated.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The club’s stop-flag: one desk sets the shared is-open boolean to false while the other loops on it. Explain the failure without volatile, the fix volatile buys, and the verdict when the same field is replaced by a shared counter++ — with the pin that separates the two halves.',
            solution: [
              'Take the failure first: without volatile, the closing desk’s write of false may sit un-seen — caching, thread-local copies — so the looping desk reads the stale true forever and never stops.',
              'So, the fix: marking the field volatile guarantees visibility and ordering — every read of the flag sees the latest write, and the loop ends promptly.',
              'Now, the counter variant: a volatile counter++ still breaks — the verdict is pinned — because the increment is a compound of three steps, and visibility cannot make a compound atomic.',
              'Check the pin that separates the two halves: volatile is the visibility-and-ordering door, and atomicity for compound operations is NEVER on its list — the stop-flag is a single write, which is why volatile suffices there and only there.',
              'Hence the two failures named: the un-seen write is the visibility break, fixed by volatile; the crossed read is the atomicity break, fixed by the lock or the CAS door.',
            ],
            answer: 'The un-seen false loops forever; volatile makes every read see the latest write and the loop ends; volatile counter++ still breaks — visibility is not atomicity, so the compound needs the lock or the CAS door.',
          },
          {
            q: 'A two-desk walk is printed: desk A builds a ledger and drops it into a plain shared field; desk B reads the field and calls a method on it. Name the race, what desk B may see, the guarantee that rescues the final fields, and the two rules that would remove the race outright.',
            solution: [
              'Take the publication first: a fresh object dropped into a non-volatile, non-synchronised field is an unsafe publication — the JMM’s improperly published object.',
              'So, what desk B may see: the half-built object — a field observed at its default before the constructor’s assignment has been seen, because the compiler, the CPU and the caches may reorder and delay.',
              'Now, the data race named: desk A’s write and desk B’s read of the field are two conflicting accesses unordered by happens-before — a textbook data race.',
              'Check the rescue: the final-field guarantee — a properly constructed object is seen with its final fields set, even through the race on the publication — but it covers the final fields, not the publication itself.',
              'Hence the two rules that remove the race outright: the volatile rule — the write happens-before the subsequent read of that field — or the monitor rule — the unlock before the next lock of the same monitor, carrying everything done before the release.',
            ],
            answer: 'An unsafe publication — desk B may see the half-built object; the final fields keep their guarantee; the race is removed by the volatile rule or the unlock-lock rule.',
          },
          {
            q: 'Choose the treatment for three club states — the desk’s own notepad, the shared sign-up counter, and the trail roster every desk reads and none changes — and justify each against the census of confine, guard and remove.',
            solution: [
              'Take the three treatments as the census states them: confine the state to one thread, guard it with a lock, or remove it by immutability — the best is the third.',
              'So, the notepad: locals and parameters are never shared — no visibility problem, no race — so confinement is not even a choice but a fact; the desk’s own notepad is safe by construction, and ThreadLocal extends the same idea where a per-thread copy is wanted.',
              'Now, the sign-up counter: mutable, shared, and it MUST change — it cannot be confined or removed, so it is guarded: synchronized for mutual exclusion, or the CAS door of AtomicLong for the lock-free version; either lands the serialised 2,000 exact.',
              'Check the trail roster: read by every desk and never changing — the removable case; the record with all components final, or the final List wrapped at construction, is thread-safe by construction, no lock anywhere.',
              'Hence the bench: confine the notepad, guard the counter, remove the roster — three states, three treatments, and the third the best, drawn below.',
            ],
            answer: 'Confinement for the notepad — never shared; the lock or CAS guard for the counter — 2,000 exact; removal for the roster — the immutable record, no lock anywhere.',
            figures: [
              {
                caption: 'The treatment bench: three club states matched to their treatments — the desk’s own notepad confined (never shared, safe by construction, ThreadLocal the named door), the shared sign-up counter guarded (the lock or the CAS door, mutual exclusion, 2,000 exact), and the trail roster removed (the immutable record — no shared mutable state, no contract needed). The strip beneath names the census: confine · guard · remove, and the best is the third.',
                svg: jav7RCraftSvg(),
              },
            ],
          },
          {
            q: 'Match the three concurrent collections to three club jobs — the fee ledger both desks write, the subscriber list read at every desk while one editor changes it, and the registration queue handing work from the desks to the trip desk — and price the honesty clauses: putIfAbsent, size, and the fail-fast echo.',
            solution: [
              'Take the ledger first: written by both desks, keyed by trail — the ConcurrentHashMap, the lock-striped map whose get is lock-free; the fee ledger holds Kalsubai 500, Harishchandragad 450 and Rajgad 400, and the atomic compound it needs is putIfAbsent — the check-and-put in one step that a plain HashMap cannot promise.',
              'So, the subscriber list: read constantly by every desk while one editor changes it — the CopyOnWriteArrayList, where mutations copy and readers never lock, and where iteration is weakly consistent.',
              'Now, the registration queue: work handed from desk to desk — the BlockingQueue, with offer, poll and take the doors; the desks submit, the trip desk takes.',
              'Check the honesty clauses: size on the concurrent map is an ESTIMATE under concurrency — the map refuses to stop the world to count — and the fail-fast echo stands: a plain HashMap iterated while written throws ConcurrentModificationException, while the ConcurrentHashMap iterates without throwing.',
              'Hence the census matched: the striped map for the ledger, the copying list for the subscribers, the blocking queue for the hand-offs — three jobs, three collections, each honest about what it does not promise.',
            ],
            answer: 'The fee ledger — ConcurrentHashMap with putIfAbsent; the subscriber list — CopyOnWriteArrayList; the registration queue — BlockingQueue — with size an estimate and iteration weakly consistent.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Walk the predict-the-output cold: the shared counter holds 41, and two desks each run one counter++ — first serially, then with both reads crossed, then with the writes swapped. Give each interleaving’s steps and verdict, say which lose the update, and state what changes if the field is volatile.',
            solution: [
              'Take the method first: read the shared state, split each increment into its three steps — read, add, write — then enumerate the interleavings and price each.',
              'So, interleaving I, the serial walk: A reads 41, A writes 42, B reads 42, B writes 43 — the counter holds the honest 43, nothing lost.',
              'Now, interleaving II, the crossed read: A reads 41, B reads 41, A writes 42, B writes 42 — the counter holds 42, one sign-up lost, desk A the victim; the honest 43 never arrives.',
              'Check interleaving III, the crossed read with the writes swapped: B reads 41, A reads 41, B writes 42, A writes 42 — the same 42, the victim merely exchanged; the failure is the shared stale read, so the loss is symmetric.',
              'Now, the volatile variant: volatile buys visibility and ordering for the marked field, never atomicity for a compound — the crossed read loses the update under volatile exactly as without it.',
              'Hence the verdicts: 43, 42, 42 — two of the three interleavings lose the update, and no visibility promise saves them; only the lock or the CAS door does. The three walks are drawn below.',
            ],
            answer: 'I: A reads 41, A writes 42, B reads 42, B writes 43 — the honest 43; II and III: both read 41, both write 42 — the counter 42, one lost either way; volatile changes nothing.',
            figures: [
              {
                caption: 'The interleaving trace: three walks of two increments from 41. Interleaving I runs serially — A reads 41, A writes 42, B reads 42, B writes 43 — and keeps the honest 43. Interleavings II and III cross the reads — both desks read 41, the amber pair, then both write 42 — and each loses one sign-up, only the victim differing; both verdict boxes read the counter 42. The strip states the law: the scheduler may pause between any two steps, and the lost update is silent.',
                svg: jav7RTraceSvg(),
              },
            ],
          },
          {
            q: 'The find-the-bug triple audit: a constructor calls bus.register(this); two desks take the fees and signUps locks in opposite orders; a plain shared int is written by one desk and looped on by another with no discipline. Name each bug, its symptom, and its repair.',
            solution: [
              'Take the first plant: bus.register(this) inside the constructor is the this-escape — the object is published before construction finishes, the desk stamping the ledger before the ink dries.',
              'So, the symptom: a reader on the bus may see the half-built object — a field still at its default — the improperly published object made by hand; the repair is to register from a factory or a start method, never from the constructor.',
              'Now, the second plant: the opposite lock orders are the deadlock diamond — desk A holds fees and waits for signUps while desk B holds signUps and waits for fees, and neither ever moves.',
              'Check its repair: the all-or-nothing lock ordering rule — both desks take the locks in one agreed order, so the waiting cycle can never close.',
              'Now, the third plant: the un-synchronised shared mutable data is the EJ item 78 bug — synchronize access to shared mutable data — and its symptom is the visibility failure: the looping desk may read the stale value forever, no exception, no warning.',
              'Hence its repair: any of the unit’s doors — the lock for mutual exclusion, the CAS class for the compound, or volatile where a single write or read is all that crosses the desks.',
            ],
            answer: 'The this-escape → register outside the constructor; the opposite lock orders → one agreed order, all-or-nothing; the un-synchronised shared field → EJ 78’s sentence, with the lock, the CAS door, or volatile as the door fits.',
          },
          {
            q: 'Stand on the doorstep and audit the handover: recite chapter 8’s census, and match each item to the ch. 7 root it grows from.',
            solution: [
              'Take the census as pinned at the door: chapter 8 “The Effective Craft” — the creation idioms (static factories, builders), the equals and hashCode craft deepened, the immutability playbook with 7.3 cashed, the common pitfalls census, and the ecosystem tour naming the build tools and the test discipline.',
              'So, the creation idioms grow from the birth 3.1 priced and the record 3.3 cashed: a static factory returning an immutable carrier is 7.3’s design arriving at the constructor’s door.',
              'Now, the equals and hashCode craft grows from 3.2’s contract, deepened for the hashing containers of ch. 6 — and the immutability playbook IS 7.3’s recipe, no setters and all fields final, arriving as a design habit rather than a concurrency answer.',
              'Check the pitfalls census: it gathers the traps the book has priced, and this chapter’s own lead it — the un-synchronised shared mutable data of EJ item 78, the this-escape, the opposite lock orders.',
              'Hence the ecosystem tour closes the census: the build tools Maven and Gradle, and the test discipline JUnit — the world the craft lives inside, named at the door.',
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
    'recite the unit census seat by seat with every pinned number (2,000; 41 → 42/42; 6,000 + 7,000 = 13,000)',
    'walk the concept map and name each edge’s law',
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

