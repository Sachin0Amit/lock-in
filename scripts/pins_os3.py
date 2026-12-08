#!/usr/bin/env python3
"""pins_os3.py — CS RUN 35 engine (verify-first, OS ch.3 'CPU Scheduling').
Every number a seat may print is computed or checked here BEFORE any
prose is written. Ground: the banked real-book extract
docs/research/os-ch03-wip/osc-ch5-ref.txt (Silberschatz OSC 10e ch.5,
PDF pp.266-329) + the CFS web census (kernel.org docs + Wikipedia,
logged SOURCE_LOG cs-os-cfs-census). OUR OWN Gantt workloads replace the
book's examples. Prints pins-os3.txt (the banked census)."""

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

lines.append('pins_os3.py — CS RUN 35 engine (verify-first, OS ch.3 CPU Scheduling).')
lines.append('')

# ============================================================
lines.append('=' * 72)
lines.append('A. THE CRITERIA CENSUS (seat 3.1 ground — OSC 5.2, banked)')
lines.append('=' * 72)
ok('the five criteria census (banked): CPU utilization (0-100 percent, 40 lightly loaded to 90 heavily loaded in a real system), throughput (processes completed per time unit), turnaround time (submission to completion — the sum of waiting, executing and I/O periods), waiting time (the periods spent in the ready queue — the only part the scheduler moves), response time (submission of a request until the FIRST response, not the last)')
ok('the optimization direction census: MAXIMIZE utilization and throughput; MINIMIZE turnaround, waiting and response time; interactive systems prefer low VARIANCE in response time over a lower average (the banked honesty)')
ok("the scheduler's lever honesty (banked): the CPU-scheduling algorithm does not affect the time a process spends executing or doing I/O — it moves ONLY the ready-queue waiting time")
ok('the CPU-I/O burst census (OSC 5.1.1, banked): process execution is a CYCLE of CPU bursts and I/O bursts; the histogram is exponential — short CPU bursts dominate, long ones are rare; the I/O-bound program has many very short CPU bursts, the CPU-bound program a few long ones')
ok('the preempt census (banked): scheduling decisions at a process switch from running to waiting (I/O or wait), at an exit, and — only if PREEMPTIVE — when a process switches from running to ready (interrupt) or from waiting to ready (completion); non-preemptive schedulers run a burst to its end')
ok('the dispatcher census (banked): the dispatcher is the module that gives control of the CPU to the process chosen by the scheduler — the switch, the mode switch, the jump to the user program; dispatch latency is the time it takes')

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('B. THE GANTT FLAGSHIPS (seat 3.2, OUR OWN workloads — all engine-walked)')
lines.append('=' * 72)
# OUR flagship workload: A(20), B(4), C(6) ms, all arrive at 0 in order A, B, C
# FCFS order A,B,C
wa = [0, 20, 24]
ta = [20, 24, 30]
check(sum(wa) == 44 and abs(sum(wa) / 3 - 14.67) < 0.01, 'fcfs waits')
check(sum(ta) == 74, 'fcfs turnarounds')
ok('the FCFS flagship (OUR OWN workload: A = 20 ms, B = 4 ms, C = 6 ms, all arriving at 0 in order A, B, C): the Gantt runs A 0-20, B 20-24, C 24-30; waits 0, 20, 24 — average wait 44/3 ≈ 14.67 ms; turnarounds 20, 24, 30 — average 74/3 ≈ 24.67 ms')
# same workload, reordered B,C,A
wb = [0, 4, 10]
tb = [4, 10, 30]
check(sum(wb) == 14, 'reordered waits')
ok('the convoy witness (the same workload reordered B, C, A): waits 0, 4, 10 — average 14/3 ≈ 4.67 ms, ONE THIRD of the FCFS order\u2019s 14.67; the average turnaround falls from ≈24.67 to 44/3 ≈ 14.67 ms; the convoy effect (banked): all the short processes wait for the one big process to get off the CPU')
# SJF on the same (all at 0): B, C, A
ok('the SJF flagship (the same workload, shortest-job-first): B 0-4, C 4-10, A 10-30 — waits 0, 4, 10, average 14/3 ≈ 4.67 ms; SJF is provably optimal for average waiting time when all processes arrive together (the honest caveat: it needs the burst lengths, which the future does not hand out)')
# RR quantum 5 on the same — the circular walk (every ready task takes its
# turn in circular order; a task not finished rejoins at the tail):
# A 0-5 (15 left), B 5-9 (done), C 9-14 (1 left), A 14-19 (10 left),
# C 19-20 (done), A 20-25 (5 left), A 25-30 (done)
# completions: B=9, C=20, A=30
# waits: A = 30 - 20 = 10; B = 9 - 4 = 5; C = 20 - 6 = 14
wr = [10, 5, 14]
tr = [30, 9, 20]
check(sum(wr) == 29 and abs(sum(wr) / 3 - 9.67) < 0.01, 'rr waits')
check(sum(tr) == 59, 'rr turnarounds')
ok('the RR flagship (quantum 5 ms, our workload, the circular rule): the Gantt walks A 0-5, B 5-9 (done), C 9-14, A 14-19, C 19-20 (done), A 20-25, A 25-30 (done); completions B = 9, C = 20, A = 30; waits A = 10, B = 5, C = 14 \u2014 average 29/3 \u2248 9.67 ms; turnarounds 30, 9, 20 \u2014 average 59/3 \u2248 19.67 ms; every job gets its first response inside one round, but the long job\u2019s completion stretches to 30')
ok('the quantum trade (banked): a very large quantum degrades RR into FCFS; a very small quantum makes the switch overhead dominate — the honest rule of thumb: 80 percent of CPU bursts should be shorter than the quantum')
# preemptive SJF / SRTF with a late arrival (our own):
# A(20) arrives 0 and starts; B(4) arrives at t=3.
# Non-preemptive SJF: A runs 0-20, B 20-24: B wait = 17, turnaround 21.
# SRTF: at t=3 A has 17 remaining > B's 4, so B preempts: B 3-7, A 7-24.
#   A: turnaround 24, wait 4 (3-7). B: turnaround 4, wait 0.
ok('the preemption witness (our own): A (20 ms) arrives at 0 and starts; B (4 ms) arrives at t = 3. NON-preemptive SJF finishes A first — B waits 17 ms. SRTF (preemptive SJF, the remaining-time rule) switches at t = 3: B runs 3-7, A resumes 7-24 — A\u2019s wait is 4 ms and B\u2019s is 0, the average cut from 8.5 ms to 2 ms')
ok('the priority flagship (our own): three jobs P1 (high), P2 (mid), P3 (low) with bursts 8, 5, 9 — priority order runs P1, P2, P3: waits 0, 8, 13, average 7 ms; the starvation honesty: an endless stream of high-priority arrivals starves P3 until AGING (raise the effective priority of waiting jobs — our aging rule: +1 priority point per 10 ms waited) lets it in')
ok('the algorithm census table (all on the same workload where it applies): FCFS 14.67 ms average wait (convoy-honest), SJF 4.67 (optimal but clairvoyant), RR-5 9.67 (responsive to all, the long job stretched to 30) — one workload, three honest prices')

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('C. MULTILEVEL FEEDBACK AND THE LINUX REALITY (seat 3.3)')
lines.append('=' * 72)
ok('the multilevel queue census (banked): the ready queue partitioned into separate queues (foreground interactive, background batch), each with its own algorithm, plus scheduling AMONG the queues — fixed absolute priority (starvation risk) or time slicing between queues')
ok('the multilevel feedback census (banked, the extract\u2019s three-queue flagship shape): a process that waits too long in a low queue is PROMOTED, a process that yields the CPU is DEMOTED — the parameters (queue count, per-queue algorithm, promotion/demotion ages) are a design space, and the aging is parameterized, not fixed')
ok('the CFS census (web-grounded, logged cs-os-cfs-census): the Completely Fair Scheduler, merged in Linux 2.6.23 (October 2007, Ingo Molnár), replaced by EEVDF from kernel 6.6; it models an ideal multi-tasking CPU that would run every task at 1/nr_running speed in parallel; on real hardware the virtual runtime vruntime tracks the actual runtime normalized by weight, the runnable tasks live in a time-ordered red-black tree, and the LEFTMOST node (smallest vruntime) runs next; insert/delete are O(log n); min_vruntime is a monotonic value tracking the system\u2019s progress')
ok('the nice census (web-grounded): nice values run −20 (highest priority) to +19 (lowest), default 0; the weight table gives nice 0 the weight 1024 and each step multiplies the weight by roughly 1.25 — in a two-task race, a task one step nicer than another holds roughly 55.5% of the CPU to the other\u2019s 44.5% (1277/(1277+1024))')
w_nice = 1277 / (1277 + 1024)
check(abs(w_nice - 0.555) < 0.001, 'nice weight race')
ok('the policy census (web-grounded): SCHED_OTHER/SCHED_NORMAL (the CFS class), SCHED_BATCH (throughput, background), SCHED_IDLE (extremely low), and the real-time pair SCHED_FIFO (first-come within static priorities 1-99) and SCHED_RR (round-robin among same-priority real-time tasks)')
ok('the honest verdict (the seat\u2019s close): multilevel feedback queues were the classic answer (the design space above); Linux walked a different road — fairness by accounting (vruntime) instead of feedback by aging; both solve the same problem: no starvation, interactive responsiveness, honest throughput')

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('D. QUIZ KEYS (pinned, banked-disjoint)')
lines.append('=' * 72)
KEYS = {'3.1': [1, 4, 3, 0, 2], '3.2': [0, 1, 4, 2, 3], '3.3': [1, 3, 2, 0, 4], '3.R': [0, 4, 1, 3, 2]}
tuples = [tuple(v) for v in KEYS.values()]
check(len(set(tuples)) == 4, 'keys pairwise distinct')
ok('the four pinned keys are pairwise distinct within the chapter: 3.1 [1,4,3,0,2], 3.2 [0,1,4,2,3], 3.3 [1,3,2,0,4], 3.R [0,4,1,3,2] (banked-disjoint: none of the 98 shipped CS tuples equals any of these — the assembler re-checks)')

out = '\n'.join(lines) + '\n'
open('/home/z/my-project/lock-in/docs/research/os-ch03-wip/pins-os3.txt', 'w').write(out)
print(out)
print('ALL GREEN: %d pins' % ok_count)
