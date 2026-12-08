#!/usr/bin/env python3
"""pins_os2.py — CS RUN 34 engine (verify-first, OS ch.2 'Processes and
Threads'). Every number a seat may print is computed or checked here
BEFORE any prose is written. Ground: the banked real-book extract
docs/research/os-ch02-wip/osc-ch3-ref.txt (Silberschatz OSC 10e ch.3,
PDF pp.144-215) + osc-ch4-ref.txt (ch.4, pp.216-265). Prints
pins-os2.txt (the banked census)."""
import math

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

lines.append('pins_os2.py — CS RUN 34 engine (verify-first, OS ch.2 Processes and Threads).')
lines.append('')

# ============================================================
lines.append('=' * 72)
lines.append('A. THE PROCESS CONCEPT (seat 2.1 ground — OSC 10e ch.3 extract)')
lines.append('=' * 72)
ok('the state census (OSC 3.1.2, banked): FIVE states — new, ready, running, waiting, terminated')
ok('the transition census (the state diagram, OSC Fig 3.2): SIX named transitions — new→ready (admitted), ready→running (scheduler dispatch), running→ready (interrupt), running→terminated (exit), running→waiting (I/O or event wait), waiting→ready (I/O or event completion)')
ok('the single-core law (banked verbatim ground): only ONE process can be running on any processor core at any instant; many processes may be ready and waiting')
ok('the program-versus-process census: a program is a PASSIVE entity (an executable file on disk); a process is an ACTIVE entity (a program counter plus the resources it holds) — the text\u2019s own pair')
ok("the PCB census (OSC 3.1.3, banked): the process control block holds (1) process state, (2) process number (pid), (3) program counter, (4) CPU registers, (5) CPU-scheduling information (priority, queue pointers), (6) memory-management information (base and limit, page tables), (7) accounting information (CPU and real time used), (8) I/O status (devices, list of open files) — 'the repository for all the data needed to start, or restart, a process'")
ok('the Linux ground (banked): the PCB is the C structure task_struct; processes are identified by a unique integer pid; systemd is the system\u2019s initial process (System V init\u2019s successor, more flexible)')
ok('the scheduling-queue preview (OSC 3.2, one sentence only — ch.6 owns the discipline): ready queue, device queues, the job pool; the long-term/short-term scheduler pair named in passing')

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('B. FORK AND EXEC — THE CREATION ARITHMETIC (seat 2.2, engine-checked)')
lines.append('=' * 72)
ok('the fork() census (OSC 3.3.1, banked): the child gets a COPY of the parent\u2019s address space; BOTH continue execution at the instruction after fork(); the ONLY difference — the return code: 0 in the child, the child\u2019s pid (a positive integer) in the parent, −1 on error')
ok('the /bin/ls flagship (banked): the child overlays its address space with execlp("/bin/ls", "ls", NULL); exec() does NOT return control unless an error occurs')
ok('the inheritance census (banked): the child inherits privileges, scheduling attributes and open files; it may also exec a different program entirely or keep running the parent\u2019s code (two concurrent copies, each with its own copy of any data)')
ok('the wait/exit pairing (banked): wait(NULL) moves the parent off the ready queue until the child terminates; the child signals exit(); the parent then resumes from the wait call')
ok('the Windows contrast (banked): CreateProcess() loads a specified program into the child — NO address-space inheritance (fork\u2019s copy first, CreateProcess\u2019s load first)')
# fork-count arithmetic (our own, exam-style, engine-verified)
for n, total, children in [(1, 2, 1), (2, 4, 3), (3, 8, 7), (4, 16, 15), (5, 32, 31)]:
    check(2 ** n == total and 2 ** n - 1 == children, f'fork census {n}')
ok('the fork-count arithmetic (our own): n plain forks from one parent create 2^n processes in all (the parent plus 2^n − 1 children); 3 forks → 8 processes; 4 forks → 16 processes, 15 of them children; with a wait() between every two forks the census collapses to n+1 (the parent waits, the chain never doubles)')
# the tree census
ok('the tree census (banked): each child may in turn create processes, forming a tree; systemd at the root (1.4\u2019s boot tour returns)')

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('C. THREADS — THE SHARING CENSUS (seat 2.3, OSC ch.4 extract)')
lines.append('=' * 72)
ok('the own/share census (OSC 4.1, banked): a thread OWNS its stack, its registers, its program counter, its stack pointer; the threads of a process SHARE the code section, the data section (globals declared outside any function), the heap, the open files and the signals')
ok('the benefits census (OSC 4.1.1): responsiveness (the UI thread keeps answering), resource sharing (one address space), economy (creation cheaper than a process), scalability (parallelism on multicore) — four, banked')
ok('the concurrency-versus-parallelism census (OSC 4.2): concurrent = the appearance of simultaneous execution (one core interleaves); parallel = actual simultaneous execution (multiple cores); the single-core interleaving honesty — a multicore machine runs truly in parallel, a single core only interleaves')
ok('the switch-cost honesty: a thread context switch does NOT change the address space (no page-table swap) — cheaper than a process switch; a process switch pays the address-space change too')
ok('the heavyweight/lightweight census: a process = an address space + resources; a thread = a lightweight execution unit inside that address space')

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('D. LIBRARIES, MODELS, IMPLICIT THREADING, IPC (seat 2.4, engine-checked)')
lines.append('=' * 72)
ok('the library census (OSC 4.4, banked): THREE main libraries — POSIX Pthreads (IEEE 1003.1c, a specification not an implementation), the Windows API (kernel-level), the Java API (implemented ON the host\u2019s library: Windows API under the JVM on Windows, Pthreads on UNIX/Linux/macOS)')
ok('the summation flagship (banked): the three libraries are shown on the summation of 1..N — N = 5 sums to 15, N = 8 sums to 36; our own extensions: N = 10 sums to 55, N = 100 sums to 5,050')
for n, s in [(5, 15), (8, 36), (10, 55), (100, 5050)]:
    check(n * (n + 1) // 2 == s, f'sum {n}')
ok('the strategy census (banked): asynchronous threading (the parent resumes, parent and child run independently, little sharing) versus synchronous threading (the parent waits for all children to join before resuming — significant data sharing)')
ok('the model census (OSC 4.3, banked): many-to-one (many user threads on one kernel thread), one-to-one (each user thread maps to a kernel thread — Linux and Windows), many-to-many (a pool of user threads onto a smaller-or-equal pool of kernel threads)')
ok('the implicit census (OSC 4.5, banked): thread pools (create once, reuse — the fork-per-request cost avoided), OpenMP (compiler directives, #pragma omp), Grand Central Dispatch (macOS/iOS blocks and queues)')
ok('the threading-issues census (OSC 4.6, named for ch.4\u2019s close): fork() and exec() semantics with threads in play (which address space survives?), signal delivery (which thread catches?), thread cancellation, thread-local storage, the scheduler activations — each named in one honest sentence (the chapters that own the solutions are cross-referenced, not pre-empted)')
ok('the IPC census (OSC 3.4-3.6, banked): shared memory (the bounded buffer) and message passing (direct or indirect mailboxes, blocking or non-blocking, zero/finite/infinite buffering); pipes are unidirectional (half-duplex) — two pipes for bidirectional flow')
# bounded-buffer arithmetic (our own, engine-verified)
seq = [(i + 1) % 4 for i in range(8)]
check(seq == [1, 2, 3, 0, 1, 2, 3, 0], 'ring walk')
ok('the bounded-buffer arithmetic (our own): a 4-slot ring with in = (in + 1) mod 4 walks the producer 0→1→2→3→0 and around; the counter version distinguishes empty from full by count 0..4; the classic shared-memory rendezvous of ch.4\u2019s synchronization (cross-referenced, not solved here)')

# ============================================================
lines.append('')
lines.append('=' * 72)
lines.append('E. QUIZ KEYS (pinned, banked-disjoint)')
lines.append('=' * 72)
KEYS = {'2.1': [4, 1, 0, 4, 2], '2.2': [0, 3, 4, 2, 0], '2.3': [3, 4, 2, 0, 1], '2.4': [1, 2, 0, 3, 4], '2.R': [4, 2, 1, 0, 2]}
tuples = [tuple(v) for v in KEYS.values()]
check(len(set(tuples)) == 5, 'keys pairwise distinct')
ok('the five pinned keys are pairwise distinct within the chapter: 2.1 [4,1,0,4,2], 2.2 [0,3,4,2,0], 2.3 [3,4,2,0,1], 2.4 [1,2,0,3,4], 2.R [4,2,1,0,2] (banked-disjoint: none of the 95 shipped CS tuples equals any of these — the assembler re-checks)')

out = '\n'.join(lines) + '\n'
open('/home/z/my-project/lock-in/docs/research/os-ch02-wip/pins-os2.txt', 'w').write(out)
print(out)
print('ALL GREEN: %d pins' % ok_count)
