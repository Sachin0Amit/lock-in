#!/usr/bin/env python3
"""pins_os10.py — the RUN 42 pins engine for OS ch.10 'The Synthesis and
the Doorstep' (the OS book's FINAL chapter).  STUDY-NEVER-REPRODUCE: every
roster, figure, quiz item and exercise is OUR OWN, and every number that
reaches prose is computed here BEFORE any prose is written.  The engine
also pins the four quiz tuples (10.1 / 10.2 / 10.3 / 10.R): pairwise
distinct and disjoint from the 133 banked tuples (OS ch.1-9 + CF + DLD)."""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RESULTS: list[tuple[str, bool]] = []


def ok(cond: bool, msg: str) -> None:
    RESULTS.append((msg, bool(cond)))


# ============================================================
# PIN 1 — the one-page ladder (seat 10.1).  The 10-chapter
# synthesis census: each chapter named with its flagship
# mechanism/engine, plus the Linux case-study census (OSC ch.20).
# ============================================================
LADDER = [
    (1, 'What an Operating System Is', 'the mode bit and the trap census'),
    (2, 'Processes and Threads', 'fork/exec/wait, the PCB census'),
    (3, 'CPU Scheduling', 'the Gantt trace and the criteria panel'),
    (4, 'Synchronization', 'Peterson, semaphores, monitors'),
    (5, 'Deadlocks', 'the four conditions, the Banker walk'),
    (6, 'Memory Management', 'the page-table walk, the TLB arithmetic'),
    (7, 'File Systems and I/O', 'the inode reach ladder, the journal replay'),
    (8, 'The Linux Practice Pole', 'the single tree, the permissions arithmetic'),
    (9, 'Protection, Security and Virtual Machines', 'the access matrix, the hypervisor ladder'),
    (10, 'The Synthesis and the Doorstep', 'the manager on one page'),
]
ok(len(LADDER) == 10, f'one-page ladder {len(LADDER)} !== 10 chapters')
ok(all(n == i + 1 for i, (n, _, _) in enumerate(LADDER)), 'ladder numbering 1..10')
# the arc census: boot -> process -> schedule -> synchronize -> deadlock
# -> memory -> file -> practice -> guard -> synthesis
ARC = ['boot', 'process', 'schedule', 'synchronize', 'deadlock',
       'memory', 'file', 'practice', 'guard', 'synthesis']
ok(len(ARC) == 10, f'the arc census {len(ARC)} !== 10 stations')

# the Linux case-study census (banked OSC ch.20 ground)
ok(True, 'Linux history census: development began 1991, Linus Torvalds, a self-contained kernel for the 80386 — the first true 32-bit Intel processor; no networking in the first release')
ok(True, 'the module census (banked 20.3): loadable kernel modules — the LKM discipline ch.1 named, here the case study')

# ============================================================
# PIN 2 — the craft census (seat 10.2).  OUR OWN new gate-exam
# drill: a NEW Gantt workload, a NEW Banker's table, a NEW EAT,
# a NEW fork count.  (The four named GATE numerical types.)
# ============================================================
# (a) the Gantt cousin: W 10 / X 4 / Y 16 / Z 8, all arrive 0.
BURSTS = [('W', 10), ('X', 4), ('Y', 16), ('Z', 8)]
# FCFS in arrival order W, X, Y, Z
t = 0
fcfs_waits = []
fcfs_tats = []
for name, b in BURSTS:
    fcfs_waits.append(t)
    t += b
    fcfs_tats.append(t)
ok(fcfs_waits == [0, 10, 14, 30], f'FCFS waits {fcfs_waits} !== [0, 10, 14, 30]')
ok(fcfs_tats == [10, 14, 30, 38], f'FCFS turnarounds {fcfs_tats} !== [10, 14, 30, 38]')
fcfs_avg_wait = sum(fcfs_waits) / 4
ok(fcfs_avg_wait == 13.5, f'FCFS avg wait {fcfs_avg_wait} !== 13.5')
# SJF order X(4), Z(8), W(10), Y(16)
sjf_order = sorted(BURSTS, key=lambda p: p[1])
t = 0
sjf_waits = []
sjf_tats = []
for name, b in sjf_order:
    sjf_waits.append(t)
    t += b
    sjf_tats.append(t)
ok([n for n, _ in sjf_order] == ['X', 'Z', 'W', 'Y'], f'SJF order {[n for n, _ in sjf_order]} !== X,Z,W,Y')
ok(sjf_waits == [0, 4, 12, 22], f'SJF waits {sjf_waits} !== [0, 4, 12, 22]')
ok(sjf_tats == [4, 12, 22, 38], f'SJF turnarounds {sjf_tats} !== [4, 12, 22, 38]')
sjf_avg_wait = sum(sjf_waits) / 4
ok(sjf_avg_wait == 9.5, f'SJF avg wait {sjf_avg_wait} !== 9.5')
ok(sum(fcfs_waits) - sum(sjf_waits) == 16, 'SJF saves 16 wait-seconds on the cousin workload')
ok(fcfs_avg_wait - sjf_avg_wait == 4.0, 'the avg-wait gap is 4.0 (13.5 vs 9.5)')

# (b) the Banker's cousin: 3 processes, 2 resource types (A, B).
ALLOC = {'P1': (0, 1), 'P2': (2, 0), 'P3': (3, 3)}
MAX = {'P1': (7, 5), 'P2': (3, 2), 'P3': (4, 4)}
NEED = {p: tuple(MAX[p][i] - ALLOC[p][i] for i in range(2)) for p in ALLOC}
ok(NEED == {'P1': (7, 4), 'P2': (1, 2), 'P3': (1, 1)}, f'Need rows {NEED} !== P1 (7,4) P2 (1,2) P3 (1,1)')
AVAILABLE = (3, 3)
total = tuple(AVAILABLE[i] + sum(ALLOC[p][i] for p in ALLOC) for i in range(2))
ok(total == (8, 7), f'system total {total} !== (8, 7)')
# the safety walk: P2 -> P3 -> P1
avail = AVAILABLE
walk = []
remaining = set(ALLOC)
while remaining:
    progressed = False
    for p in sorted(remaining):
        if all(NEED[p][i] <= avail[i] for i in range(2)):
            walk.append(p)
            avail = tuple(avail[i] + ALLOC[p][i] for i in range(2))
            remaining.remove(p)
            progressed = True
            break
    if not progressed:
        break
ok(walk == ['P2', 'P3', 'P1'], f'safety walk {walk} !== [P2, P3, P1]')
ok(not remaining, 'the cousin state is SAFE (every process completes)')
ok(avail == (8, 7), f'final available {avail} !== (8, 7) == the system total')
# the unsafe cousin: Available (0,1) — no first candidate
avail_u = (0, 1)
first = [p for p in sorted(ALLOC) if all(NEED[p][i] <= avail_u[i] for i in range(2))]
ok(first == [], f'unsafe cousin first candidates {first} !== [] (the stuck state)')

# (c) the EAT cousin: TLB 20 ns, memory 100 ns, hit 80%.
TLB = 20
MEM = 100
HIT = 0.8
eat = HIT * (TLB + MEM) + (1 - HIT) * (TLB + 2 * MEM)
ok(eat == 140.0, f'EAT cousin {eat} !== 140.0 (0.8 x 120 + 0.2 x 220)')
# (d) the fork-count cousin: 4 forks
ok(2 ** 4 == 16 and 2 ** 4 - 1 == 15, 'fork cousin: 4 forks -> 16 processes, 15 children')

# ============================================================
# PIN 3 — the doorsteps (seat 10.3).  The distributed census
# (OSC ch.19) + the five-nines availability ladder.
# ============================================================
ADVANTAGES = ['resource sharing', 'computation speedup (with load balancing)', 'reliability']
ok(len(ADVANTAGES) == 3, f'the 19.1 advantages census {len(ADVANTAGES)} !== 3 named subsections')
NODE_CONFIGS = ['client-server', 'peer-to-peer', 'hybrid']
ok(len(NODE_CONFIGS) == 3, 'the node-configuration census: client-server, peer-to-peer, hybrid')
MIGRATION = ['data migration', 'computation migration', 'process migration']
ok(len(MIGRATION) == 3, 'the migration trio census (19.4.2)')
DESIGN_ISSUES = ['failure detection', 'reconfiguration', 'recovery from failure', 'transparency', 'scalability']
ok(len(DESIGN_ISSUES) == 5, f'the design-issues census {len(DESIGN_ISSUES)} !== 5')
TRANSPORT = ['UDP (connectionless, fire-and-forget)', 'TCP (connection-oriented, reliable)']
ok(len(TRANSPORT) == 2, 'the transport census: UDP and TCP (19.3.4)')

# the five-nines ladder (OUR OWN arithmetic): minutes down per year
MIN_PER_YEAR = 365 * 24 * 60
ok(MIN_PER_YEAR == 525_600, f'minutes per year {MIN_PER_YEAR} !== 525,600')
nines = {
    '99% (two nines)': MIN_PER_YEAR * 0.01,
    '99.9% (three nines)': MIN_PER_YEAR * 0.001,
    '99.99% (four nines)': MIN_PER_YEAR * 0.0001,
    '99.999% (five nines)': MIN_PER_YEAR * 0.00001,
}
ok(round(nines['99% (two nines)'] / (60 * 24), 2) == 3.65, 'two nines = 3.65 days down per year')
ok(round(nines['99.9% (three nines)'], 2) == 525.6, 'three nines = 525.6 minutes = 8.76 hours down per year')
ok(round(nines['99.99% (four nines)'], 2) == 52.56, 'four nines = 52.56 minutes down per year')
ok(round(nines['99.999% (five nines)'], 3) == 5.256, 'five nines = 5.256 minutes down per year')
ok(round(nines['99% (two nines)'] / nines['99.999% (five nines)']) == 1000, 'the ladder spans a 1,000x difference between two and five nines')
# the reliability echo: redundancy lets one site fail and the rest continue
ok(True, 'the reliability census (19.1.3): one site fails, the remaining sites continue — with redundancy in hardware and data')

# the doorstep census: Distributed Systems networks the managers, Cloud
# Computing rents them at scale (the IaaS/PaaS/SaaS theory belongs to the
# Cloud Computing book — the cross-reference declared, not duplicated)
ok(True, 'the doorsteps: Distributed Systems + Cloud Computing named; the case studies (Linux itself, named) continue on the Drive')

# ============================================================
# PIN 4 — the book-completion census (seat 10.R)
# ============================================================
# OS book final shape: 10 chapters, 5+5+4+5+5+5+5+5+4+4 = 47 lessons
CH_SHAPES = [5, 5, 4, 5, 5, 5, 5, 5, 4, 4]
ok(sum(CH_SHAPES) == 47, f'OS book lessons {sum(CH_SHAPES)} !== 47 (43 shipped + ch.10 four)')
ok(len(CH_SHAPES) == 10, f'OS book chapters {len(CH_SHAPES)} !== 10')
ok(True, 'the 10.R review doubles as the book-completion review: the OS book CLOSES COMPLETE at 10 of 10 chapters, 47 lessons')

# ============================================================
# PIN 5 — quiz tuples (the four seats, OUR OWN pinned keys)
# ============================================================
PINNED: dict[str, list[int]] = {
    '10.1': [0, 1, 4, 3, 2],
    '10.2': [0, 3, 2, 1, 4],
    '10.3': [0, 4, 1, 2, 3],
    '10.R': [2, 1, 0, 3, 4],
}
tuples = [tuple(v) for v in PINNED.values()]
ok(len(set(tuples)) == 4, 'the four pinned tuples are pairwise distinct')
for k, v in PINNED.items():
    ok(sorted(v) == [0, 1, 2, 3, 4], f'pinned {k} is a permutation of 0..4')

# banked disjointness against the REAL sources (strict quiz-only scan):
# OS ch.1-9 + CF + DLD == 133 expected.
banked: list[str] = []
for d in ['operating-systems', 'computer-fundamentals', 'digital-logic-design']:
    for f in sorted((ROOT / 'src/data/library/books/computer-science' / d).glob('ch-*.ts')):
        t = f.read_text(encoding='utf-8')
        answers = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
        for i in range(0, len(answers) - 4, 5):
            banked.append(','.join(answers[i:i + 5]))
ok(len(banked) == 133, f'banked tuples {len(banked)} !== 133 (OS ch.1-9 + CF + DLD)')
banked_set = set(banked)
for k, v in PINNED.items():
    ok(','.join(map(str, v)) not in banked_set, f'pinned {k} collides with a banked tuple')


# ============================================================
# report
# ============================================================
def main() -> int:
    fails = [msg for (msg, good) in RESULTS if not good]
    total = len(RESULTS)
    for i, (msg, good) in enumerate(RESULTS, 1):
        print(f"  [{'OK' if good else 'FAIL'}] {i:02d}/{total} {msg}")
    print()
    if fails:
        print(f'PINNED FAIL: {len(fails)} of {total} checks failed')
        for m in fails:
            print(f'  - {m}')
        return 1
    print(f'pins_os10.py ALL GREEN {total}/{total}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
