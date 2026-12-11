import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 7.R — 'Unit 7 Completion Review' — part A (first third).
// Body Figure 1: THE UNIT CONCEPT MAP — the four content seats as
// stations (the broken counter → the memory contract → the immutable
// answer → the executor craft), with the unit’s two emblems beneath:
// the lost-update walk and the two Futures. Every number is the pinned
// census of pins-jav7.txt (PIN E + the PIN A/B/C/D rows).
// =====================================================================

function jav7RMapSvg(): string {
  const stations = [
    {
      chip: '7.1', title: 'The Broken Counter',
      law1: 'two desks · one shared counter',
      law2: 'counter++ — read · add · write',
      w1: 'the tiny walk 41 → 42 / 42',
      w2: 'lock 2,000 · CAS 2,000 · volatile',
    },
    {
      chip: '7.2', title: 'The Memory Contract',
      law1: 'the JMM — the reads/writes law',
      law2: 'five happens-before rules',
      w1: 'the half-built publication',
      w2: 'the final-field guarantee',
    },
    {
      chip: '7.3', title: 'The Immutable Answer',
      law1: 'state that cannot change',
      law2: 'cannot race — no locks needed',
      w1: 'the recipe · the four doors',
      w2: 'the 2,000-row lock-free merge',
    },
    {
      chip: '7.4', title: 'The Executor Craft',
      law1: 'tasks, not threads',
      law2: 'the pool of 2 · the Futures',
      w1: '6,000 + 7,000 = 13,000',
      w2: 'the concurrent census',
    },
  ]
  const xs = [36, 288, 540, 792]
  let s = '<svg viewBox="0 0 1092 392" role="img" aria-label="Unit 7 concept map: four stations on one trail. Station 7.1 The Broken Counter — two desks, one shared counter; counter++ is read, add, write; the tiny walk 41 → 42 / 42; the lock 2,000, the CAS 2,000, volatile visibility without atomicity. Station 7.2 The Memory Contract — the JMM, the law of reads and writes; five happens-before rules; the half-built publication; the final-field guarantee. Station 7.3 The Immutable Answer — state that cannot change cannot race, no locks needed; the recipe and the four doors; the 2,000-row lock-free merge. Station 7.4 The Executor Craft — tasks, not threads; the pool of 2 and the Futures; 6,000 + 7,000 = 13,000; the concurrent census. Below stand the unit’s two emblems: the lost-update walk — both desks read 41, desk A writes 42, desk B writes 42, the counter holds 42 with one sign-up lost and the honest 43 never arriving, the silent wrong number — and the two Futures — the pool of 2 with two callables, the Kalsubai DayTrip 500 × 12 carrying the Future 6,000, the Harishchandragad Expedition 450 × 10 + 2,500 carrying the Future 7,000, the merged census 13,000. The trail continues to chapter 8.">'
  s += '<defs><marker id="j7rMapArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="44" font-size="12" fill="#64748b">the unit spine — the hazard, the contract, the escape, the machinery</text>'
  s += '<text x="1052" y="120" font-size="12" fill="#64748b" text-anchor="middle">to ch.8</text>'
  s += '<line x1="16" y1="130" x2="30" y2="130" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<circle cx="24" cy="130" r="3" fill="#94a3b8"/>'
  s += '<line x1="1032" y1="130" x2="1072" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j7rMapArr)"/>'
  for (let i = 0; i < 3; i++) {
    s += `<line x1="${xs[i] + 240}" y1="130" x2="${xs[i] + 250}" y2="130" stroke="#64748b" stroke-width="1.5" marker-end="url(#j7rMapArr)"/>`
  }
  xs.forEach((x, i) => {
    const st = stations[i]
    s += `<rect x="${x}" y="64" width="236" height="118" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="72" width="44" height="18" rx="5" fill="#2563eb"/>`
    s += `<text x="${x + 32}" y="85" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${st.chip}</text>`
    s += `<text x="${x + 62}" y="86" font-size="13" fill="#1e293b" font-weight="700">${st.title}</text>`
    s += `<text x="${x + 10}" y="112" font-size="12" fill="#334155">${st.law1}</text>`
    s += `<text x="${x + 10}" y="129" font-size="12" fill="#334155">${st.law2}</text>`
    s += `<line x1="${x + 10}" y1="140" x2="${x + 226}" y2="140" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="${x + 10}" y="158" font-size="12" fill="#2563eb">${st.w1}</text>`
    s += `<text x="${x + 10}" y="173" font-size="12" fill="#059669">${st.w2}</text>`
  })
  // emblem 1 — the lost-update walk
  s += '<rect x="36" y="216" width="508" height="156" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<text x="52" y="240" font-size="13" fill="#1e293b" font-weight="700">emblem 1 — the lost-update walk, asked cold</text>'
  s += '<text x="52" y="264" font-size="12" fill="#334155">both desks read 41 — the same value, twice</text>'
  s += '<text x="52" y="286" font-size="12" fill="#334155">desk A writes 42 · desk B writes 42</text>'
  s += '<text x="52" y="308" font-size="12" fill="#334155">the counter holds 42 — one sign-up lost</text>'
  s += '<text x="52" y="332" font-size="12" fill="#334155">the honest</text>'
  s += '<text x="114" y="332" font-size="12" fill="#dc2626" font-weight="700">43</text>'
  s += '<line x1="112" y1="328" x2="130" y2="328" stroke="#dc2626" stroke-width="1.5"/>'
  s += '<text x="134" y="332" font-size="12" fill="#334155">— never arrives</text>'
  s += '<text x="52" y="354" font-size="12" fill="#64748b">the silent wrong number — no exception, no warning</text>'
  // emblem 2 — the two futures
  s += '<rect x="572" y="216" width="484" height="156" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<text x="588" y="240" font-size="13" fill="#1e293b" font-weight="700">emblem 2 — the two Futures, one merge</text>'
  s += '<text x="588" y="264" font-size="12" fill="#334155">the pool of 2 — two callables, submitted</text>'
  s += '<text x="588" y="286" font-size="12" fill="#334155">Kalsubai DayTrip — 500 × 12 → the Future 6,000</text>'
  s += '<text x="588" y="308" font-size="12" fill="#334155">Harishchandragad — 450 × 10 + 2,500 → 7,000</text>'
  s += '<rect x="588" y="322" width="452" height="36" rx="6" fill="#059669"/>'
  s += '<text x="814" y="345" font-size="13" fill="#ffffff" text-anchor="middle" font-weight="700">the merged census — 6,000 + 7,000 = 13,000</text>'
  s += '</g></svg>'
  return s
}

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
