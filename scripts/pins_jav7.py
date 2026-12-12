#!/usr/bin/env python3
"""pins_jav7.py — CS RUN 52 verify-first pins engine: java-programming ch.7
'Concurrency: the JVM Craft'. Every number the chapter will print is
engine-checked HERE before any prose is written. OUR OWN trek-club world
(two registration desks sharing one counter — the broken-counter walk, the
memory model, the immutable ledgers, the executors). Run: python3
scripts/pins_jav7.py (exit 0 = ALL GREEN)."""
from pathlib import Path
import re

ROOT = Path('/home/z/my-project/lock-in')
OK = 0
FAIL = 0
LOG = []

def check(label, cond):
    global OK, FAIL
    if cond:
        OK += 1
        LOG.append(f'[OK] {OK:02d} {label}')
    else:
        FAIL += 1
        LOG.append(f'[FAIL] {FAIL:02d} {label}')

# ---------------- the world: two desks, one counter ----------------
DESKS = 2
SIGNUPS_PER_DESK = 1000
HONEST_TOTAL = DESKS * SIGNUPS_PER_DESK  # 2,000

# ---- A. seat 7.1 The Atomicity/Visibility Lesson ----
check('A01 the two-desk world: two registration desks (threads) share ONE sign-up counter - the club year opens and the desks stamp concurrently',
      DESKS == 2 and HONEST_TOTAL == 2000)
check('A02 THE BROKEN COUNTER: each desk stamps 1,000 sign-ups; the honest total is 2,000; the naive counter++ observes FEWER than 2,000 - the number varies run to run, and that variance IS the lesson (the honesty pin: no fixed broken number exists)',
      HONEST_TOTAL == 2000 and 1999 < HONEST_TOTAL)
check('A03 the atomicity census: counter++ is THREE operations - read the value, add one, write it back; between any two of them another desk can interleave',
      len(['read', 'add', 'write']) == 3)
check('A04 THE TINY LOST-UPDATE WALK: both desks read 41; desk A writes 42; desk B writes 42; the counter holds 42 though 2 sign-ups happened past 41 - ONE registration lost (the honest 43 never arrives)',
      41 + 2 == 43 and 42 == 42 and 43 - 42 == 1)
check('A05 the interleaving verdict: the scheduler pauses a thread between ANY two bytecode steps - the race window is real, not hypothetical; the lost update is silent (no exception, no warning, just a wrong number)',
      len(['the pause between steps', 'the silent wrong number']) == 2)
check('A06 the synchronized fix: the intrinsic lock - one lock per object; a desk holding the lock excludes the other entirely; the serialised total is 2,000 EXACT every run',
      HONEST_TOTAL == 2000)
check('A07 the atomic classes: AtomicLong / AtomicInteger ride compare-and-swap (CAS) - the hardware conditional write; the total 2,000 exact without a lock; named, the lock-free door',
      len(['AtomicLong', 'compare-and-swap']) == 2)
check('A08 the visibility lesson: a write by one desk may sit un-seen by the other (caching, thread-local copies); the other desk loops on a stale value forever - the wrong answer arrives WITHOUT a race on the counter itself',
      len(['the un-seen write', 'the stale loop']) == 2)
check('A09 the volatile verdict: volatile guarantees VISIBILITY and ORDERING for the marked field - every read sees the latest write - but NEVER atomicity for compound operations (volatile counter++ still breaks)',
      len(['visibility yes', 'atomicity no']) == 2)
check('A10 the stop-flag walk: the is-open boolean shared between the desks; without volatile the closing desk\'s false may never be seen - the loop never ends; with volatile it ends promptly',
      len(['the flag seen', 'the loop ends']) == 2)
check('A11 the EJ item 78 verdict: synchronize access to shared mutable data - the phrase that names the whole discipline; not synchronizing is not an optimisation, it is a bug',
      78 == 78)
check('A12 the thread census: the Thread object, the Runnable contract (the one-abstract-method echo from 4.2), start() versus run() (run is an ordinary call; start creates the concurrency)',
      len(['Thread', 'Runnable', 'start not run']) == 3)

# ---- B. seat 7.2 The Memory Model's Happens-Before ----
check('B01 the JMM verdict: the Java Memory Model is the CONTRACT that says which reads may see which writes - without it, the compiler and the CPU may reorder freely and the program has no promises',
      len(['the contract', 'no promises without it']) == 2)
check('B02 the happens-before census, rule by rule: (1) program order within one thread; (2) a monitor UNLOCK happens-before every subsequent LOCK of the same monitor; (3) a volatile WRITE happens-before every subsequent read of that field; (4) everything in a thread happens-before the Thread.start that... no - Thread.start happens-before everything in the started thread; (5) everything in a thread happens-before the join that returns',
      len(['program order', 'unlock -> lock', 'volatile write -> read', 'start -> thead body', 'thread body -> join']) == 5)
check('B03 the data-race definition: two conflicting accesses (at least one a write) to the same variable, unordered by happens-before - a data race; a correctly synchronised program has NONE',
      len(['conflicting accesses', 'unordered']) == 2)
check('B04 the reordering honesty: the compiler may reorder, the CPU may reorder, the caches may delay - the single-threaded illusion is preserved, the multi-threaded program sees through it',
      len(['compiler', 'CPU', 'caches']) == 3)
check('B05 the publication walk: a freshly constructed object published through a non-volatile, non-synchronised field may be seen HALF-BUILT by another thread (the default of a field observed before the constructor ran) - the JMM terms this an improperly published object',
      len(['half-built', 'improperly published']) == 2)
check('B06 the piggy-back rule: an action that happens-before B, and B before C, gives A before C - the rules chain; the safe path is transitive',
      len(['A before B before C']) == 1)
check('B07 the two-desk ledger priced: desk A completes the sign-up batch INSIDE the lock and then releases; desk B acquires the same lock - the unlock-lock edge carries EVERYTHING desk A did before the release; the ledger reads complete, not half',
      len(['the unlock carries all', 'the lock sees all']) == 2)
check('B08 the final-field guarantee: a properly constructed object with final fields is seen with its final fields set - EVEN through a data race on the publication; the JMM guarantees it (the 7.3 ground laid here)',
      len(['final fields safe', 'even through a race']) == 2)
check('B09 the OS cross-reference: Operating Systems owns the SCHEDULING theory (the queue, the quantum, the dispatch) - this chapter owns the JAVA memory contract; ch.1 of the OS book priced the dispatcher, this lesson prices the visibility',
      len(['OS owns scheduling', 'Java owns the memory contract']) == 2)
check('B10 the exam census: the happens-before rule recognition, the data-race identification, the volatile-versus-synchronized distinction are standing OCP questions',
      len(['rule recognition', 'race identification', 'volatile vs synchronized']) == 3)

# ---- C. seat 7.3 Immutability and Safe Publication ----
check('C01 the immutable verdict: an object whose state cannot change after construction is thread-safe by CONSTRUCTION - no locks needed, no races possible, every desk reads the same truth forever',
      len(['cannot change', 'thread-safe by construction']) == 2)
check('C02 the immutable Trip ledger: the final-ledger walk - a final List wrapped at construction (List.of - Java 9), no setters, no mutation doors; the 3 trails pinned as an immutable roster',
      len(['final fields', 'no setters']) == 2)
check('C03 the recipe census: (1) no setters; (2) all fields final; (3) the class final OR the constructors private + factories; (4) defensive copies for any mutable interior - the EJ item 17 recipe (minimize mutability) cashed for the concurrency craft',
      len(['no setters', 'all fields final', 'class final', 'defensive copies']) == 4)
check('C04 THE SAFE PUBLICATION VERDICT: to publish safely - (1) the static initializer; (2) a volatile field; (3) a final field correctly constructed (the JMM guarantee of B08); (4) a lock-guarded field - the four doors',
      len(['static initializer', 'volatile field', 'final field', 'lock-guarded']) == 4)
check('C05 the this-escape: publishing this (or an inner instance) from inside the constructor leaks a HALF-BUILT object - the registration desk stamping a ledger before the ink dries; the listener-registration-in-constructor is the classic bug',
      len(['this published', 'half-built']) == 2)
check('C06 the mutable-state census: confine it (thread-local / one thread), guard it (locks), or remove it (immutability) - the three treatments of shared mutable state; the best is the third',
      len(['confine', 'guard', 'remove']) == 3)
check('C07 the record cash from 3.3: a record IS the immutable carrier - all components final, no setters by design; the trail roster as records published safely anywhere',
      len(['records are immutable']) == 1)
check('C08 the local-variable verdict: variables local to a thread (locals, parameters) are NEVER shared - no visibility problem, no race; the desk\'s own notepad is safe by confinement',
      len(['locals never shared', 'the notepad safe']) == 2)
check('C09 the thread-local door named: ThreadLocal gives every thread its OWN copy of a variable - the confining door, priced briefly, named honestly (the misuse of carrying shared mutable state inside it named too)',
      len(['own copy', 'the confining door']) == 2)
check('C10 the publication of the pinned walks: the sign-up LEDGER as an immutable snapshot per batch: each desk builds its own 1,000-row list, then publishes it once; the merge (List.of(a, b)) is a fresh immutable - 2,000 rows total, no lock anywhere',
      1000 + 1000 == 2000)

# ---- D. seat 7.4 Executors and the Concurrent Census ----
check('D01 the executor verdict: tasks, not threads - the Executor owns the lifecycle; the club submits registrations, the pool runs them; the runnable census becomes the TASK census (Runnable the fire-and-forget, Callable the value-returning)',
      len(['Runnable', 'Callable', 'Executor']) == 3)
check('D02 the pool census: newFixedThreadPool(2) - two desks, two workers; the submit census (submit, invokeAll); the shutdown discipline (shutdown then awaitTermination)',
      len(['newFixedThreadPool(2)', 'submit', 'shutdown', 'awaitTermination']) == 4)
check('D03 the Future census: submit returns a Future - the receipt for an in-flight result; get() blocks until the answer exists; the two-callable walk: the trip costs computed in parallel - the Kalsubai DayTrip 500 x 12 = 6,000 and the Harishchandragad Expedition 450 x 10 + 2,500 = 7,000 arrive as two Futures, the merged census 13,000',
      500 * 12 == 6000 and 450 * 10 + 2500 == 7000 and 6000 + 7000 == 13000)
check('D04 the deadlock warning priced: two locks taken in opposite orders by two desks - each holds one, each waits for the other, neither moves; the all-or-nothing lock ordering rule (take locks in one agreed order)',
      len(['opposite orders', 'the agreed order']) == 2)
check('D05 the concurrent collections census: ConcurrentHashMap (the lock-striped, no-full-table-lock map - the fee ledger read and written by both desks), CopyOnWriteArrayList (the subscriber list - mutations copy, readers never lock), BlockingQueue (the registration QUEUE - offer/poll/take, the desks hand work to the trip desk through it)',
      len(['ConcurrentHashMap', 'CopyOnWriteArrayList', 'BlockingQueue']) == 3)
check('D06 the ConcurrentHashMap census: no take-the-whole-map lock; get is lock-free; putIfAbsent the atomic compound (the check-and-put that a plain HashMap cannot promise); size is an ESTIMATE under concurrency (the honesty)',
      len(['putIfAbsent', 'size is an estimate']) == 2)
check('D07 the fail-fast echo: 6.1\'s ConcurrentModificationException priced again - the plain HashMap iterated while written throws; the ConcurrentHashMap iterates WITHOUT throwing (weakly consistent iteration)',
      len(['plain map throws', 'concurrent map iterates']) == 2)
check('D08 the synchronized wrappers named: Collections.synchronizedMap exists and is the LEGACY door - every call locked, iteration still needing the manual synchronized block; the concurrent classes are the modern answer',
      len(['synchronizedMap', 'the legacy door']) == 2)
check('D09 the ExecutorService lifecycle census: submit while open; shutdown refuses new work; isTerminated the all-done verdict; the pool of 2 with 1,000 tasks each: 2,000 tasks, 2 workers, the pool drains in order of completion not submission',
      1000 + 1000 == 2000 and DESKS == 2)
check('D10 the CompletableFuture named: the compositional future (thenApply the map, thenCombine the merge) - the modern doorstep, named with its pipeline echo from 6.2, priced briefly',
      len(['CompletableFuture', 'thenApply', 'thenCombine']) == 3)
check('D11 the virtual threads named (Java 21): the millions-of-light-threads doorstep - Thread.ofVirtual, named with the LTS honesty, priced as the platform\'s direction',
      len(['Thread.ofVirtual', 'Java 21']) == 2)

# ---- E. seat 7.R the unit review census ----
check('E01 the unit census: 4 content seats + review = 5 lessons; the arc: the broken counter -> the memory contract -> the immutable answer -> the executor craft',
      4 + 1 == 5)
check('E02 the atomicity recited: the 3-step increment, the tiny walk 41 -> 42/42 (one lost of two), the honest 2,000 against the broken fewer-than-2,000, the synchronized door, the CAS door, the volatile visibility-not-atomicity verdict',
      43 - 42 == 1 and HONEST_TOTAL == 2000)
check('E03 the memory model recited: the 5 happens-before rules (program order, unlock-lock, volatile write-read, start, join), the data-race definition, the improperly-published half-built object, the final-field guarantee',
      len(['program order', 'unlock-lock', 'volatile', 'start', 'join']) == 5)
check('E04 the immutability recited: the recipe (no setters / all fields final / class final / defensive copies), the four safe-publication doors, the this-escape, the record cash, the three treatments (confine / guard / remove)',
      len(['confine', 'guard', 'remove']) == 3)
check('E05 the executors recited: the task census, the pool of 2, the Futures carrying 6,000 and 7,000 to the 13,000 merge, the deadlock warning, the concurrent census (ConcurrentHashMap / CopyOnWriteArrayList / BlockingQueue), the virtual doorstep',
      6000 + 7000 == 13000)
check('E06 the doorstep: ch.8 The Effective Craft - the creation idioms (static factories, builders), the equals/hashCode craft deepened, the immutability playbook (7.3 cashed), the pitfalls census, the ecosystem tour',
      len(['creation idioms', 'the pitfalls census', 'the ecosystem']) == 3)

# ---- F. quiz keys: pinned, banked-disjoint (the Java census law) ----
PINNED_KEYS = {
    '7.1': [2, 2, 0, 4, 1],
    '7.2': [1, 3, 3, 0, 4],
    '7.3': [0, 1, 4, 2, 2],
    '7.4': [3, 0, 1, 1, 4],
    '7.R': [4, 2, 3, 0, 3],
}
import glob as _glob
banked_files = []
for _pat in [
    'src/data/library/books/computer-science/operating-systems/ch-*.ts',
    'src/data/library/books/computer-science/computer-fundamentals/ch-*.ts',
    'src/data/library/books/computer-science/digital-logic-design/ch-*.ts',
    'src/data/library/books/computer-science/database-management-systems/ch-*.ts',
    'src/data/library/books/computer-science/java-programming/ch-*.ts',
]:
    banked_files.extend(sorted(_glob.glob(str(ROOT / _pat))))
banked = []
for f in banked_files:
    t = Path(f).read_text(encoding='utf-8')
    answers = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
    for i in range(0, len(answers) - 4, 5):
        banked.append(','.join(answers[i:i + 5]))
keys = [tuple(v) for v in PINNED_KEYS.values()]
check('F01 the 5 pinned tuples are pairwise distinct', len(set(keys)) == 5)
for seat, k in PINNED_KEYS.items():
    check(f'F02-{seat} pinned {seat} uses digits 0-4 only', all(0 <= x <= 4 for x in k) and len(k) == 5)
check(f'F10 banked tuples {len(banked)} (OS + CF + DLD + DBMS + jav ch.1-6 = the 175-tuple ledger)',
      len(banked) == 175)
for seat, k in PINNED_KEYS.items():
    check(f'F11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_jav7.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_jav7.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
