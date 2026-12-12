import type { Block } from '../../../src/data/library/types'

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
