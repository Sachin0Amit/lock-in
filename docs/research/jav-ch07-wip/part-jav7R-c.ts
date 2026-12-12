import type { Block } from '../../../src/data/library/types'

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
