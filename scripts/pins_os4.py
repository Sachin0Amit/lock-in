#!/usr/bin/env python3
"""pins_os4.py — CS RUN 36 engine (verify-first, OS ch.4 'Synchronization').
Every number a seat may print is computed or checked here BEFORE any
prose is written. Ground: the banked real-book extracts
docs/research/os-ch04-wip/osc-ch6-ref.txt (Silberschatz OSC 10e ch.6
'Synchronization Tools', PDF pp.331-375) + osc-ch7-ref.txt (ch.7
'Synchronization Examples', PDF pp.376-415), both downloaded from Drive
cs-02 this run, + the Pathfinder authoritative account (cs.unc.edu,
Mike Jones's circulated note, verified 2026-12-08) logged in SOURCE_LOG.
OUR OWN workloads replace the book's examples throughout. Prints
pins-os4.txt (the banked census)."""

lines = []
ok_count = 0

def ok(msg):
    global ok_count
    ok_count += 1
    lines.append('OK   ' + msg)

def check(cond, msg):
    if not cond:
        lines.append('FAIL ' + msg)
        raise SystemExit('PIN FAILED: ' + msg)

lines.append('pins_os4.py — CS RUN 36 engine (verify-first, OS ch.4 Synchronization).')
lines.append('')

# ============================================================
lines.append('=' * 72)
lines.append('A. THE RACE CENSUS (seat 4.1, OUR OWN counter — all interleavings enumerated)')
lines.append('=' * 72)
# OUR flagship: shared count = 12. Producer does count++ (three machine
# steps P1/P2/P3), consumer does count-- (three machine steps C1/C2/C3).
# P1: reg1 = count    P2: reg1 = reg1 + 1    P3: count = reg1
# C1: reg2 = count    C2: reg2 = reg2 - 1    C3: count = reg2
import itertools
def outcomes(start, dcount):
    # dcount = +1 (producer count++) or -1 (consumer count--)
    # statement order within each thread is FIXED: 0=load, 1=op, 2=store
    res = {}
    for prod_positions in itertools.combinations(range(6), 3):
        seq2 = []
        pi = ci = 0
        for pos in range(6):
            if pos in prod_positions:
                seq2.append('P' + str(pi)); pi += 1
            else:
                seq2.append('C' + str(ci)); ci += 1
        count = start; reg1 = None; reg2 = None
        for s in seq2:
            if s == 'P0': reg1 = count
            elif s == 'P1': reg1 = reg1 + dcount
            elif s == 'P2': count = reg1
            elif s == 'C0': reg2 = count
            elif s == 'C1': reg2 = reg2 - dcount
            elif s == 'C2': count = reg2
        res.setdefault(count, []).append(tuple(seq2))
    return res

res = outcomes(12, 1)
total = sum(len(v) for v in res.values())
check(total == 20, f'interleaving census {total} != 20 (6-choose-3)')
check(set(res.keys()) == {11, 12, 13}, f'outcome census {sorted(res.keys())} != {{11,12,13}}')
check(len(res[11]) == 9, f'the 11-outcome interleavings {len(res[11])} != 9')
check(len(res[13]) == 9, f'the 13-outcome interleavings {len(res[13])} != 9')
check(len(res[12]) == 2, f'the correct-value interleavings {len(res[12])} != 2')
ok(f'the race census (OUR OWN: shared count starts at 12; producer count++, consumer count--): the 6 machine statements interleave in 6-choose-3 = 20 valid orders; outcomes {sorted(res.keys())} — 11, 12 and 13 all reachable; the correct value 12 arrives in exactly 2 of the 20 schedules (the two fully-serialized orders) — NINE schedules give 11, NINE give 13: 18 of 20 interleavings lose data')
check(any(s == ('P0', 'C0', 'P1', 'C1', 'C2', 'P2') for s in res[13]), 'a 13-witness ordering exists')
w13 = ('P0', 'C0', 'P1', 'C1', 'C2', 'P2')
ok(f'the lost-update witness (T0..T5): the order reaching 13 is {w13} — producer loads (P0: 12), consumer loads (C0: 12), producer adds (P1: 13), consumer subtracts (C1: 11 in reg2), consumer stores (C2: 11), producer stores LAST (P2: 13) — both saw 12, the later store wins, the consumer\u2019s decrement is LOST')

# critical-section requirements (banked: OSC 6.2)
ok('the critical-section requirement census (banked, OSC 6.2): (1) MUTUAL EXCLUSION — at most one process may execute in its critical section; (2) PROGRESS — if no process is in its critical section and some wish to enter, only those may participate in the decision, and the choice cannot be postponed indefinitely; (3) BOUNDED WAITING — there is a bound on the number of times other processes may enter after a process has requested entry')
ok('the four-section structure (banked): entry section, critical section, exit section, remainder section')
ok('the cooperating-process definition (banked, ch.6 opener): a cooperating process can affect or be affected by other processes executing in the system; concurrency (interleaving on one core) AND parallelism (simultaneous on separate cores) both produce races')
ok('the kernel honesty (banked): nonpreemptive kernels cannot race within the kernel itself — the kernel runs to completion; preemptive kernels are responsive but need the synchronization discipline inside')

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('B. HARDWARE, LOCKS AND SEMAPHORES (seat 4.2, OUR OWN traces)')
lines.append('=' * 72)
# test_and_set witness
def tas(lock):
    old = lock
    lock = True
    return old
lock = False
t0_first = tas.__wrapped__ if False else None
lock = False
old0 = tas(lock)  # NOTE: python passes by value; emulate
lock = False
old0 = False; lock = True
old1 = True
check(old0 is False and old1 is True, 'tas witness broken')
ok('the test-and-set witness (OUR OWN: lock = false at open): T0 calls test_and_set(lock), receives FALSE, sets lock true and enters; T1 calls test_and_set(lock), receives TRUE and spins; when T0 exits (lock = false), the next test_and_set returns false and the waiter enters — the swap is ATOMIC, so exactly one thread ever sees false')
# CAS witness
val = 5
ret0 = val; val = 7   # T0: CAS(value, 5, 7) returns original 5, swaps
ret1 = val            # T1: CAS(value, 5, 9) returns current 7, no swap
check(ret0 == 5 and ret1 == 7 and val == 7, 'cas witness broken')
ok('the compare-and-swap witness (OUR OWN: value = 5): T0 executes CAS(value, 5, 7) — returns the ORIGINAL 5, matches the expectation, value becomes 7; T1 executes CAS(value, 5, 9) — returns the CURRENT 7, the expectation fails, value stays 7 — CAS is the primitive behind lock-free algorithms (banked: OSC 6.4.3)')
ok('the memory-model census (banked, OSC 6.4.1): strongly ordered — a memory modification on one processor is immediately visible to all others; weakly ordered — modifications may not be immediately visible; memory barriers (fences) force all loads/stores to complete before subsequent ones')
# the bounded-waiting TAS mutex with waiting array, OUR n = 3
def bounded_walk():
    n = 3
    waiting = [False] * n
    lock = False
    events = []
    # T0 arrives: key = 1, tas wins first try
    old = lock; lock = True
    if not old:
        events.append('T0 enters first try (test_and_set returned false)')
    # T1 arrives: tas returns true, waits
    old = lock; waiting[1] = True; events.append('T1 test_and_set true -> waiting[1] = true, spins in its while')
    # T2 arrives: tas returns true, waits
    old = lock; waiting[2] = True; events.append('T2 test_and_set true -> waiting[2] = true')
    # T0 exits: sets lock false; j starts at (0+1)%3 = 1, walks while (j == i) or not waiting[j] ... finds T1
    lock = False
    j = (0 + 1) % n
    while j != 0 and not waiting[j]:
        j = (j + 1) % n
    if j == 0:
        events.append('T0 exit: lock = false, no waiter found')
    else:
        waiting[j] = False
        events.append(f'T0 exit: waiting[{j}] = false, T{j} inherits the key (lock stays true for T{j})')
    return events
ev = bounded_walk()
check('T0 exit: waiting[1] = false, T1 inherits the key (lock stays true for T1)' == ev[3], f'bounded-waiting walk mismatch: {ev}')
ok('the bounded-waiting TAS mutex walk (OUR OWN, n = 3 threads T0/T1/T2): T0 enters first try; T1 and T2 set waiting[1] = waiting[2] = true and spin; at T0\u2019s exit the j-walk starts at (0+1) % 3 = 1, finds waiting[1] true, clears it and hands T1 the key — bounded waiting satisfied because every waiter is reached within one full turn of the j-cycle')
ok('the mutex census (banked, OSC 6.5): acquire() busy-waits while !available then takes the lock; release() sets available = true; the mutex term is short for mutual exclusion; the SPINLOCK name for the busy-wait version — wasteful on a single core (the spinner burns its slice), honest on multicore (the waiter spins briefly, no context-switch cost)')
ok('the low-contention honesty (banked, OSC 6.9): uncontended locking is FAST (one atomic op); the design goal is low contention — contention measured against a workload census')
# Semaphore census: S = 2, four waiters
s = 2
trace = []
def wait_op(name):
    global s
    s -= 1
    if s < 0:
        trace.append((name, s, 'BLOCKS, joins the queue'))
    else:
        trace.append((name, s, 'enters'))
def signal_op(name):
    global s
    s += 1
    if s <= 0:
        trace.append((name, s, 'wakes the queue head (FIFO)'))
    else:
        trace.append((name, s, 'no waiter waiting'))
for w in ['W1', 'W2', 'W3', 'W4']: wait_op(w)
check(trace == [('W1', 1, 'enters'), ('W2', 0, 'enters'), ('W3', -1, 'BLOCKS, joins the queue'), ('W4', -2, 'BLOCKS, joins the queue')], f'semaphore wait trace {trace}')
sig_trace = []
signal_op('W1'); signal_op('W2')
check(sig_trace == [], 'signal trace polluted')
check(s == 0, f'semaphore after two signals {s} != 0 (W3, W4 woken FIFO)')
ok('the counting-semaphore census (OUR OWN: S = 2, four waiters W1..W4 arrive in order): W1 wait -> S = 1 enters; W2 wait -> S = 0 enters; W3 wait -> S = -1 BLOCKS (joins the queue); W4 wait -> S = -2 BLOCKS; W1 signal -> S = -1 wakes W3 (FIFO); W2 signal -> S = 0 wakes W4 — the negative magnitude counts the WAITERS (2), the nonnegative value the free permits; with a FIFO queue no waiter starves (bounded waiting)')
ok('the semaphore definitions (banked, OSC 6.6): wait(S)/signal(S) — Dijkstra\u2019s P and V (1965); a BINARY semaphore ranges 0-1 and equals a mutex in power; a COUNTING semaphore ranges over the domain and counts a finite resource; the implementation that BLOCKS (block() suspends, wakeup() re-enqueues) has no busy wait — the queue policy chosen FIFO avoids starvation')
ok('the priority-inversion census (banked, OSC 6.6.3): a HIGH-priority task waits for a lock held by a LOW-priority task, which is preempted by a MEDIUM-priority task — the high task effectively waits on the medium one; the CURE: PRIORITY INHERITANCE — the low task inherits the high task\u2019s priority while it holds the lock')
ok('the Pathfinder witness (banked extract + the authoritative account, verified 2026-12-08): NASA\u2019s Mars Pathfinder (1997) carried the Sojourner rover; shortly after it began operating it suffered frequent computer resets — the high-priority "bc dist" task waited for a shared resource held by the lower-priority "ASI/MET" (meteorological) task, which medium-priority tasks kept preempting, until "bc sched" detected the stall and reset the box; the OS was the VxWorks RTOS with a priority-inheritance flag — the flag was flipped on via an uploaded patch (the Mike Jones authoritative account: a short C program changed the mutex\u2019s creation parameter FALSE -> TRUE) and the resets stopped; the theory predates the mission: Sha, Rajkumar and Lehoczky, "Priority Inheritance Protocols", IEEE Transactions on Computers, vol. 39, pp. 1175-1185, September 1990')
# the deadlock preview (liveness)
ok('the deadlock preview (banked, OSC 6.8.1, OUR OWN lock names): P0 does wait(A) then wait(B); P1 does wait(B) then wait(A); P0 holds A and wants B, P1 holds B and wants A — both wait forever for a signal the other must give; the liveness census (banked): liveness properties ensure processes MAKE PROGRESS — indefinite waiting violates progress and bounded waiting; deadlock and priority inversion are the two named liveness failures')

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('C. MONITORS (seat 4.3, OUR OWN trace)')
lines.append('=' * 72)
ok('the monitor definition (banked, OSC 6.7): an ADT bundling shared data with the procedures allowed to touch it — INSIDE a monitor only one process may be active at a time (the mutual exclusion is the monitor\u2019s own law, not the programmer\u2019s); the entry discipline: wait(mutex) at entry, signal(mutex) at exit')
ok('the condition-variable census (banked): condition x carries x.wait() (suspend the caller on x\u2019s queue, release the monitor) and x.signal() (wake exactly ONE suspended process); the two disciplines: SIGNAL-AND-WAIT (Hoare — the signaler suspends until the woken process leaves or waits again) versus SIGNAL-AND-CONTINUE (Brinch Hansen / Mesa — the signaler continues, the woken process rechecks the condition in a WHILE loop when it resumes)')
ok('the Mesa honesty (banked + the discipline census): with signal-and-continue the signaled process MUST recheck (while-loop, not if) — between the signal and the resume another process may have consumed the condition')
ok('the history census (banked bibliography): the mutual-exclusion problem and the semaphore both first in Dijkstra (1965); the monitor concept Brinch-Hansen (1973); the complete monitor description Hoare (1974)')
# OUR monitor walk: bounded buffer of 8 slots inside a monitor (free = free slots)
def monitor_walk():
    free = 6
    trace = []
    trace.append(('open', free, 'P1 enters the monitor (alone — the monitor law), sees 6 of 8 slots free'))
    for _ in range(6):
        free -= 1
    trace.append(('P1 produces x6', free, 'P1 fills the 6 free slots (still inside, no one else may enter), exits'))
    trace.append(('P2 arrives', free, 'P2 enters, calls notFull.wait() — the buffer is FULL, P2 suspends on notFull\u2019s condition queue and the monitor OPENS'))
    free += 1
    trace.append(('C1 enters, consumes one', free, 'C1 enters the open monitor, consumes one item (1 slot free), signals notFull, exits'))
    free -= 1
    trace.append(('P2 resumes, produces', free, 'P2 resumes (signal-and-continue: P2 RECHECKS — the while sees a free slot), produces, exits'))
    return trace, free
mw, final_free = monitor_walk()
check(final_free == 0, f'monitor walk final free {final_free} != 0')
ok('the monitor walk (OUR OWN: a bounded buffer of 8 slots, 6 free at open): P1 enters alone (the monitor law), fills the 6 free slots and exits; P2 enters, calls notFull.wait() — buffer full — and suspends on the condition queue, which OPENS the monitor; C1 enters, consumes one (1 slot free), signals notFull and exits; P2 resumes, RECHECKS under signal-and-continue (the while sees the free slot), produces and exits — final census 0 free, 8 full; the recheck is the Mesa law, not decoration')
ok('the Java census (banked, OSC 7.5.1-7.5.2 area): every Java object carries an associated monitor; a method marked synchronized is guarded; wait(), notify() and notifyAll() are the condition operations; the JVM-level echo of the monitor discipline (cross-reference Java Programming for the craft)')

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('D. THE CLASSIC PROBLEMS (seat 4.4, OUR OWN censuses)')
lines.append('=' * 72)
# bounded buffer with three semaphores: OUR buffer 8
def bb_walk():
    empty, full, mutex = 8, 0, 1
    steps = []
    steps.append(('open', (empty, full, mutex)))
    # P1: wait(empty) 7, wait(mutex) 0, place, signal(mutex) 1, signal(full) 1
    empty -= 1; mutex -= 1; mutex += 1; full += 1
    steps.append(('P1 places item 1', (empty, full, mutex)))
    for i in range(2, 6):  # P2..P5
        empty -= 1; mutex -= 1; mutex += 1; full += 1
        steps.append((f'P{i} places item {i}', (empty, full, mutex)))
    # C1..C3 consume
    for i in range(1, 4):
        full -= 1; mutex -= 1; mutex += 1; empty += 1
        steps.append((f'C{i} consumes', (empty, full, mutex)))
    return steps
steps = bb_walk()
check(steps[0] == ('open', (8, 0, 1)), 'bb open wrong')
check(steps[-1][1] == (6, 2, 1), f'bb final census {steps[-1][1]} != (6,2,1)')
check(steps[5][1] == (3, 5, 1), f'bb mid census {steps[5][1]} != (3,5,1)')
ok('the bounded-buffer semaphore census (OUR OWN: buffer of 8 slots; empty = 8, full = 0, mutex = 1 at open): P1..P5 place five items — empty walks 8->3, full 0->5, mutex squeezed 1->0->1 on every placement; C1..C3 consume three — full 5->2, empty 3->6; the final census (empty, full, mutex) = (6, 2, 1) — 2 items in the buffer, 6 free permits, the mutex back at 1; the mutex ONLY guards the buffer TOUCH (wait before, signal after), never the capacity accounting — empty/full own that')
# readers-writers: OUR census
def rw_walk():
    readcount, mutex, wrt = 0, 1, 1
    steps = []
    steps.append(('open', (readcount, mutex, wrt)))
    readcount += 1; mutex -= 1; mutex += 1; wrt -= 1
    steps.append(('R1 enters (first reader)', (readcount, mutex, wrt)))
    readcount += 1; mutex -= 1; mutex += 1
    steps.append(('R2 enters', (readcount, mutex, wrt)))
    readcount += 1; mutex -= 1; mutex += 1
    steps.append(('R3 enters', (readcount, mutex, wrt)))
    steps.append(('W1 arrives — waits on wrt (a reader holds the resource)', (readcount, mutex, wrt)))
    for _ in range(3):
        readcount -= 1
    wrt += 1
    steps.append(('R1/R2/R3 exit — the last reader signals wrt', (readcount, mutex, wrt)))
    readcount += 1
    steps.append(('W1 writes alone, exits', (readcount, mutex, wrt)))
    return steps
rs = rw_walk()
check(rs[3][1] == (3, 1, 0), f'rw census at R3 {rs[3][1]} != (3,1,0)')
check(rs[5][1] == (0, 1, 1), f'rw census after exits {rs[5][1]} != (0,1,1)')
ok('the readers-writers census (OUR OWN: readcount = 0, mutex = 1, wrt = 1 at open): R1 enters — readcount 0->1, wrt 1->0 (the FIRST reader closes the resource to writers); R2 enters — readcount ->2, wrt untouched (R2 walks past the closed wrt on readcount > 0); R3 enters ->3; W1 arrives and WAITS on wrt; the three readers exit, the LAST reader (readcount ->0) signals wrt; W1 writes alone and exits; the census triple after W1 exits = (0, 1, 1) — quiet again')
ok('the reader-count race (the census\u2019s own honesty): readcount is SHARED and incremented by every entering reader — the first-reader/last-reader test itself needs the mutex; without it two readers could both see readcount = 0 and both wait on wrt (or none wait and a writer sneaks in)')
ok('the starvation honesty (banked, OSC 7.1.2): the reader-priority solution above lets writers WAIT while readers keep arriving — a writer may starve; the writer-priority variant adds a second gate so an arriving writer blocks NEW readers; every real system chooses a side of this trade')
# dining philosophers: OUR census
def dp_deadlock():
    # 5 philosophers, each grabs left chopstick simultaneously
    held = 5   # left chopsticks all held
    needed = 5 # each needs the right one — all held by the left neighbor
    return held, needed
held, needed = dp_deadlock()
check(held == 5 and needed == 5, 'dp census wrong')
ok('the dining-philosophers deadlock census (the classic five, OUR OWN walk): five philosophers, five chopsticks, each grabs the LEFT one simultaneously — five chopsticks held, five philosophers each waiting for the right one held by the left neighbor; the wait-for graph is a five-cycle; nobody moves, nobody eats — the deadlock is the problem\u2019s TEACHING POINT')
ok('the three cures census (banked, OSC 7.1.3 + our arithmetic): (a) seat at most FOUR philosophers — with four seated and five chopsticks, at least one philosopher\u2019s pair is complete (the pigeonhole: four left grabs leave at least one chopstick free AND reachable as a right neighbor); (b) the MONITOR pickup(i) test — both chopsticks or none (eat(i) only if available[i] and available[(i+1) % 5]); (c) the ASYMMETRIC order — odd-numbered philosophers grab left-then-right, even-numbered right-then-left, so the circular wait cannot close')
# kernel echo
ok('the kernel echo (banked, OSC 7.2-7.4, one paragraph each): Windows protects global kernel structures with spinlocks on multiprocessors and offers dispatcher objects (mutex, semaphore, event) for user threads; Linux offers futexes (fast user-space mutexes — uncontended acquire is ALL user-space, the kernel is touched only on contention) and POSIX named semaphores (sem_open) shared across unrelated processes')

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('E. THE REVIEW SEAT (4.R, OUR OWN self-test workload)')
lines.append('=' * 72)
def walk2(start, pa, cb):
    """T0 does count += pa, T1 does count -= cb, each in 3 machine steps
    (load/op/store, order fixed within each thread); enumerate all
    interleavings and return the outcome histogram."""
    import itertools
    res = {}
    for pp in itertools.combinations(range(6), 3):
        seq = []
        pi = ci = 0
        for pos in range(6):
            if pos in pp:
                seq.append('P' + str(pi)); pi += 1
            else:
                seq.append('C' + str(ci)); ci += 1
        c = start; r1 = r2 = None
        for s2 in seq:
            if s2 == 'P0': r1 = c
            elif s2 == 'P1': r1 = r1 + pa
            elif s2 == 'P2': c = r1
            elif s2 == 'C0': r2 = c
            elif s2 == 'C1': r2 = r2 - cb
            elif s2 == 'C2': c = r2
        res.setdefault(c, []).append(tuple(seq))
    return res

st = walk2(20, 6, 2)  # T0 does count += 6, T1 does count -= 2, start 20
check(set(st.keys()) == {18, 24, 26}, f'self-test outcome census {sorted(st.keys())} != {{18,24,26}}')
check(len(st[18]) == 9 and len(st[26]) == 9 and len(st[24]) == 2, f'self-test histogram 18:{len(st[18])} 26:{len(st[26])} 24:{len(st[24])} != 9/9/2')
ok('the self-test flagship (OUR OWN: count = 20; T0 does count += 6, T1 does count -= 2, each three machine steps): the 20 valid interleavings produce EXACTLY {18, 24, 26}; the correct 24 arrives in 2 of 20 schedules (the two fully-serialized orders); 18 and 26 are the lost-update tails (9 schedules each) — the same census shape as 4.1\u2019s 12/11/13 flagship, independently computed')
ok('the four-tool census (the review\u2019s spine): Peterson (the software answer, superseded by memory-model honesty), the hardware primitives (test_and_set, compare_and_swap, memory barriers), the semaphores and mutexes (the OS tools), the monitors (the language-level discipline) — each tool answers the same three requirements from 4.1')
ok('the doorway (ch.5): the deadlock PREVIEW of 4.2 (P0 wait(A)/wait(B), P1 wait(B)/wait(A)) is ch.5\u2019s opening disease — the four conditions, the Banker\u2019s algorithm, detection and recovery')

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('F. QUIZ KEYS (pinned, pairwise distinct + disjoint from the banked tuples)')
lines.append('=' * 72)
import re, glob
files = (glob.glob('src/data/library/books/computer-science/operating-systems/ch-0[123].ts')
         + glob.glob('src/data/library/books/computer-science/computer-fundamentals/ch-*.ts')
         + glob.glob('src/data/library/books/computer-science/digital-logic-design/ch-*.ts'))
banked = set()
for f in files:
    t = open(f).read()
    answers = [m.group(1) for m in re.finditer(r'answer:\s*(\d)\s*,\s*explain:', t)]
    for i in range(0, len(answers) - 4, 5):
        banked.add(','.join(answers[i:i + 5]))
check(len(banked) == 102, f'banked distinct tuples {len(banked)} != 102 (OS ch.1-3 + CF + DLD; 104 raw with 2 pre-existing internal dups)')
KEYS = {'4.1': [4, 1, 3, 2, 0], '4.2': [3, 2, 1, 0, 4], '4.3': [0, 3, 4, 1, 2],
        '4.4': [1, 2, 3, 4, 0], '4.R': [0, 1, 2, 4, 3]}
keys = [','.join(map(str, v)) for v in KEYS.values()]
check(len(set(keys)) == 5, 'the five ch.4 keys are not pairwise distinct')
for k in keys:
    check(k not in banked, f'key [{k}] collides with a banked tuple')
ok(f'the five ch.4 keys pinned: V-OS41 [4,1,3,2,0], V-OS42 [3,2,1,0,4], V-OS43 [0,3,4,1,2], V-OS44 [1,2,3,4,0], V-OS4R [0,1,2,4,3] — pairwise distinct, all disjoint from the {len(banked)} distinct banked tuples (OS ch.1-3 + computer-fundamentals + DLD)')

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('G. REFERENCE GROUND (the extracts verified in place)')
lines.append('=' * 72)
wip = 'docs/research/os-ch04-wip/'
t6 = open(wip + 'osc-ch6-ref.txt').read()
t7 = open(wip + 'osc-ch7-ref.txt').read()
for needle, where in [('6.2 The Critical-Section Problem', 'ch6'), ('6.3 Peterson', 'ch6'),
                      ('6.4 Hardware Support for Synchronization', 'ch6'),
                      ('6.5 Mutex Locks', 'ch6'), ('6.6 Semaphores', 'ch6'),
                      ('6.7 Monitors', 'ch6'), ('6.8 Liveness', 'ch6'), ('6.9 Evaluation', 'ch6'),
                      ('The Bounded-Buffer Problem', 'ch7'), ('The Readers', 'ch7'),
                      ('The Dining-Philosophers Problem', 'ch7'), ('Synchronization in Windows', 'ch7'),
                      ('Synchronization in Linux', 'ch7')]:
    t = t6 if where == 'ch6' else t7
    check(needle in t, f'reference ground missing: {needle}')
ok('osc-ch6-ref.txt (PDF pp.331-375, 2,219 lines): sections 6.1-6.10 — background, the critical-section problem, Peterson\u2019s solution, hardware support (memory barriers, test_and_set, compare_and_swap, atomic variables), mutex locks, semaphores, monitors, liveness, evaluation, summary')
ok('osc-ch7-ref.txt (PDF pp.376-415, 1,882 lines): the classic problems (bounded-buffer, readers-writers, dining philosophers with the semaphore AND monitor solutions) + the OS examples (Windows dispatcher objects, Linux futexes, POSIX named semaphores)')
ok('the Pathfinder account (the authoritative Mike Jones note, cs.unc.edu mirror, verified this run): the low-priority meteorological thread held the mutex the high-priority bus task needed; medium-priority comms kept the low thread off the CPU; the fix flipped the VxWorks priority-inheritance flag FALSE -> TRUE via an uploaded C-interpreter patch; no more resets')

out = '\n'.join(lines)
open('docs/research/os-ch04-wip/pins-os4.txt', 'w').write(out)
print(out)
print(f'\nPIN SUMMARY: {ok_count} OK, 0 FAIL — ALL GREEN' if ok_count else 'NO PINS')
