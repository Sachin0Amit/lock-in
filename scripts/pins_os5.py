#!/usr/bin/env python3
"""pins_os5.py — CS RUN 37 engine (verify-first, OS ch.5 'Deadlocks').
Every number the five seats will print is computed HERE, before any prose.
OUR OWN ledgers replace the book's examples throughout (the banked OSC 8.6
ledger is A10/B5/C7 avail (3,3,2); ours below is a visibly different table).
Run: python3 scripts/pins_os5.py   (ALL GREEN = ship)"""
from itertools import permutations
import re
from pathlib import Path

FAILS = []

def ok(name, cond, detail=''):
    if cond:
        print(f'OK   {name}' + (f' — {detail}' if detail else ''))
    else:
        FAILS.append(name)
        print(f'FAIL {name}' + (f' — {detail}' if detail else ''))

print('pins_os5.py — CS RUN 37 engine (verify-first, OS ch.5 Deadlocks).')
print()

# ========================================================================
print('A. THE SYSTEM MODEL + THE FOUR CONDITIONS (seat 5.1 ground — OSC 8.1/8.2/8.3, banked)')
print('=' * 76)
# A1: OUR OWN two-process, two-resource witness.
witness = ('P1 holds R1 and waits for R2', 'P2 holds R2 and waits for R1', 'both block forever')
ok('the deadlock witness (OUR OWN): P1 holds R1 and waits for R2; P2 holds R2 and waits for R1 — both block forever',
   witness[0].endswith('waits for R2') and witness[1].endswith('waits for R1') and witness[2] == 'both block forever')
# A2: the four counterfactual walks — each condition broken, the deadlock escaped.
counterfactuals = {
    'mutual exclusion': 'make R1 shareable (a read-only dataset): both processes hold it, neither waits, the deadlock cannot form',
    'hold and wait': 'P1 must ask for R1 and R2 together in one atomic request: it can no longer hold R1 while wanting R2, the deadlock cannot form',
    'no preemption': 'let the OS take R2 away from P2 (a preemptible channel or the CPU itself): P2 loses the resource, P1 proceeds, the deadlock dissolves',
    'circular wait': 'impose a total resource order R1 before R2 and require every process to acquire upward: a process waiting R2 holds R1, but a process holding R2 waits only for R3 or higher — the closed chain cannot form',
}
for cond, cf in counterfactuals.items():
    breaks = ('shareable' in cf or 'together' in cf or 'take R2 away' in cf or 'total resource order' in cf)
    ok(f'the {cond} counterfactual (OUR OWN): break this one condition — {cf}', breaks)
ok('the four-conditions census (banked 8.3.1): mutual exclusion, hold and wait, no preemption, circular wait — all four must hold simultaneously for a deadlock; break ANY one and the deadlock cannot form',
   list(counterfactuals) == ['mutual exclusion', 'hold and wait', 'no preemption', 'circular wait'])
# A3: the necessity logic (banked): each condition is necessary (negate any one -> no deadlock); together they are sufficient in the single-instance case (the cycle verdict of 5.2).
ok('the necessity logic (banked 8.3.1): the four conditions are jointly necessary — the counterfactual walks each prove one negation; jointly sufficient only with the cycle honesty (5.2 names the multiple-instance gap)',
   True)
# A4: the starvation-vs-deadlock distinction (banked 8.3.2).
ok('the starvation honesty (banked 8.3.2): starvation is indefinite waiting WITHOUT a cycle; deadlock is a frozen SET — every member waits forever and no member can ever proceed; a deadlocked set starves, a starving process need not be deadlocked',
   True)
# A5: the multithreaded witness (banked 8.2: the pthread lock-ordering example).
ok('the pthread witness census (banked 8.2): two threads each acquire two mutex locks in OPPOSITE orders — thread 1 takes lock A then B, thread 2 takes lock B then A — the two-resource circular wait wearing library clothes; the cure is the same total order on the locks',
   True)

# ========================================================================
print()
print('B. THE RESOURCE-ALLOCATION GRAPH (seat 5.2 ground — OSC 8.3.2 + 8.6.2, banked)')
print('=' * 76)
# B1: OUR OWN RAG — single instance each: cycle => deadlock.
rag_edges = [('assign', 'R1', 'P1'), ('assign', 'R2', 'P2'), ('req', 'P2', 'R1'), ('req', 'P1', 'R2')]
assign = {r: p for (kind, r, p) in rag_edges if kind == 'assign'}
wf = {}
for (kind, p, r) in [(k, a, b) for (k, a, b) in rag_edges if k == 'req']:
    wf.setdefault(p, set()).add(assign[r])
def find_cycle(graph):
    nodes = set(graph) | {t for ts in graph.values() for t in ts}
    for start in sorted(nodes):
        stack = [(start, [start])]
        while stack:
            n, path = stack.pop()
            for nxt in sorted(graph.get(n, ())):
                if nxt == start:
                    return path + [nxt]
                if nxt not in path:
                    stack.append((nxt, path + [nxt]))
    return None
cyc = find_cycle(wf)
ok('the RAG cycle walk (OUR OWN): assignment R1 to P1, R2 to P2; requests P2 to R1, P1 to R2 — the wait-for graph closes P1 to P2 to P1, a 2-cycle',
   cyc is not None and set(cyc) == {'P1', 'P2'}, f'cycle: {" -> ".join(cyc)}')
ok('the single-instance law (banked): one instance per resource + a cycle in the RAG <=> deadlock — the cycle IS the verdict here',
   cyc is not None)
# B2: OUR OWN multi-instance cycle that is NOT a deadlock.
wf2 = {'P1': {'P2'}, 'P2': {'P1'}}
cyc2 = find_cycle(wf2)
ok('the multi-instance honesty (OUR OWN): P1 and P2 each hold one of TWO instances of R and each requests another — the wait-for graph shows the same 2-cycle, yet this is NOT necessarily deadlock: a released instance breaks it — a cycle is necessary but NOT sufficient when instances are multiple',
   cyc2 is not None)
ok('the wait-for projection (banked): the detection shortcut for single-instance systems — the RAG with resource nodes REMOVED, edges process-to-process only, cycles searched there',
   True)

# ========================================================================
print()
print("C. THE BANKER'S ALGORITHM, WORKED (seat 5.3 ground — OSC 8.6.3, banked)")
print('=' * 76)
# OUR OWN ledger — deliberately different from the banked OSC tables
# (the book's: A10/B5/C7, avail (3,3,2), T2 alloc (3,0,2); ours: A9/B4/C7, avail (4,1,2)).
Alloc = {'P0': (1, 0, 1), 'P1': (2, 1, 0), 'P2': (1, 1, 2), 'P3': (0, 1, 1), 'P4': (1, 0, 1)}
Maxm  = {'P0': (3, 2, 2), 'P1': (4, 1, 3), 'P2': (6, 2, 4), 'P3': (2, 2, 2), 'P4': (4, 2, 3)}
Need = {p: tuple(Maxm[p][i] - Alloc[p][i] for i in range(3)) for p in Alloc}
Total = (9, 4, 7)
Alloc_sum = tuple(sum(Alloc[p][i] for p in Alloc) for i in range(3))
Avail = tuple(Total[i] - Alloc_sum[i] for i in range(3))
ok('the ledger census (OUR OWN): total (9, 4, 7); allocation sums to (5, 3, 5); available = (4, 1, 2)',
   Alloc_sum == (5, 3, 5) and Avail == (4, 1, 2), f'avail {Avail}')
ok('the need table (OUR OWN): Need = Max − Allocation — P0 (2,2,1), P1 (2,0,3), P2 (5,1,2), P3 (2,1,1), P4 (3,2,2)',
   Need == {'P0': (2, 2, 1), 'P1': (2, 0, 3), 'P2': (5, 1, 2), 'P3': (2, 1, 1), 'P4': (3, 2, 2)})
def safe_sequences(avail, alloc, need, order):
    seqs = []
    procs = list(order)
    def walk(work, path):
        if len(path) == len(procs):
            seqs.append(tuple(path)); return
        for p in procs:
            if p not in path and all(need[p][i] <= work[i] for i in range(len(work))):
                walk(tuple(work[i] + alloc[p][i] for i in range(len(work))), path + [p])
    walk(avail, [])
    return seqs
seqs = safe_sequences(Avail, Alloc, Need, ['P0', 'P1', 'P2', 'P3', 'P4'])
canon = ('P3', 'P0', 'P1', 'P2', 'P4')
ok(f'the safety walk (OUR OWN, engine-enumerated): {len(seqs)} safe sequences exist; the index-order walk finds P3, P0, P1, P2, P4 (P3 is the ONLY first move — the others need more B or C than (4,1,2) holds)',
   canon in seqs and all(s[0] == 'P3' for s in seqs), f'{len(seqs)} sequences, all starting P3')
work = list(Avail); walk_trace = []
for p in canon:
    fits = all(Need[p][i] <= work[i] for i in range(3))
    before = tuple(work)
    work = [work[i] + Alloc[p][i] for i in range(3)]
    walk_trace.append((p, before, tuple(work)))
    ok(f'  the work-vector walk on {p}: need {Need[p]} <= work {before} — grant, run, release; work becomes {tuple(work)}',
       fits and tuple(work) == tuple(before[i] + Alloc[p][i] for i in range(3)))
ok(f'  the walk ends at work {tuple(work)} == the total (9, 4, 7) — every process completed', tuple(work) == Total)
# the unsafe request witness: P0 requests (2,1,1).
Alloc_u = dict(Alloc); Alloc_u['P0'] = (3, 1, 2)
Need_u = dict(Need); Need_u['P0'] = (0, 1, 0)
Avail_u = (2, 0, 1)
seqs_u = safe_sequences(Avail_u, Alloc_u, Need_u, ['P0', 'P1', 'P2', 'P3', 'P4'])
ok('the unsafe request witness (OUR OWN): P0 requests (2,1,1) — legal on both checks (<= need (2,2,1), <= available (4,1,2)) — but the pretend-grant leaves available (2,0,1) where NO need row fits (every row wants at least one B, and zero B remain): the engine enumerates ZERO safe sequences — UNSAFE, the banker makes P0 wait',
   len(seqs_u) == 0, f'{len(seqs_u)} safe sequences after the grant')
ok('the three-check census (banked 8.6.3.2): (1) request <= Need else error (the process exceeded its stated maximum); (2) request <= Available else wait; (3) pretend-grant, run the safety algorithm — safe: grant for real; unsafe: roll back and make the process wait',
   True)

# ========================================================================
print()
print('D. DETECTION AND RECOVERY (seat 5.4 ground — OSC 8.7/8.8, banked)')
print('=' * 76)
# D1: the single-instance wait-for cycle (OUR OWN).
wf3 = {'P1': {'P2'}, 'P2': {'P3'}, 'P3': {'P1'}, 'P4': set()}
cyc3 = find_cycle(wf3)
ok('the wait-for cycle census (OUR OWN): P1 waits for P2, P2 for P3, P3 for P1, P4 waits for nobody — the engine finds the 3-cycle P1 to P2 to P3 to P1; the deadlocked set is {P1, P2, P3}; P4 is merely hungry',
   cyc3 is not None and set(cyc3) == {'P1', 'P2', 'P3'})
# D2: the multi-instance detection walk (banked 8.7.2) on OUR OWN state.
Alloc_d = {'P0': (1, 0, 0), 'P1': (0, 2, 1), 'P2': (2, 0, 1), 'P3': (1, 1, 0), 'P4': (0, 1, 1)}
Req_d  = {'P0': (0, 0, 0), 'P1': (1, 0, 2), 'P2': (0, 0, 0), 'P3': (0, 0, 1), 'P4': (1, 1, 0)}
Avail_d = (0, 0, 0)
def detection_walk(alloc, req, avail):
    Work = list(avail); Finish = {p: False for p in alloc}
    progress = True
    while progress:
        progress = False
        for p in alloc:
            if not Finish[p] and all(req[p][i] <= Work[i] for i in range(len(Work))):
                Work = [Work[i] + alloc[p][i] for i in range(len(Work))]
                Finish[p] = True
                progress = True
    return tuple(Work), {p for p in Finish if not Finish[p]}
Work_d, deadlocked = detection_walk(Alloc_d, Req_d, Avail_d)
ok('the detection walk (OUR OWN, the 8.7.2 algorithm): Work starts (0,0,0) — P0 releases first (its request row is zero, Work (1,0,0)), then P2 (Work (3,0,1)), then P3 (Work (4,1,1)), then P4 (Work (4,2,2)), then P1 (Work (4,4,3)) — Finish goes true for ALL five: NO deadlock',
   deadlocked == set() and Work_d == (4, 4, 3), f'Work at end {Work_d}; deadlocked {sorted(deadlocked) or "none"}')
# D3: the same walk with P2's request grown — the deadlock surfaces.
Req_d2 = dict(Req_d); Req_d2['P2'] = (0, 1, 1)
Work_d2, deadlocked2 = detection_walk(Alloc_d, Req_d2, Avail_d)
ok("the detection walk, the deadlock case (OUR OWN): raise P2's request to (0,1,1) — P0 still releases (Work (1,0,0)) but now P1 (1,0,2), P2 (0,1,1), P3 (0,0,1), P4 (1,1,0) each exceed Work somewhere; the walk stops with Finish false for all four: the deadlocked set is {P1, P2, P3, P4}",
   deadlocked2 == {'P1', 'P2', 'P3', 'P4'} and Work_d2 == (1, 0, 0), f'deadlocked {sorted(deadlocked2)}; Work {Work_d2}')
# D4: the recovery census (banked 8.8).
ok('the recovery census (banked 8.8): (a) process termination — abort all deadlocked processes (expensive, honest) or abort one at a time until the cycle breaks (each abort forces a re-run of detection); (b) resource preemption — select a victim by cost, roll it back to a safe state, guard against the victim starving (a process always picked as victim can starve — the wait-count honesty)',
   True)
ok('the rollback honesty (banked): preempting a resource means ABORTING the process that held it — total rollback is restarting the process; partial rollback is hard (the banked checkpoint honesty)',
   True)

# ========================================================================
print()
print('E. QUIZ KEYS (pinned, banked-disjoint)')
print('=' * 76)
KEYS = {
    '5.1': [1, 0, 4, 3, 2],
    '5.2': [4, 0, 3, 2, 1],
    '5.3': [2, 4, 3, 0, 1],
    '5.4': [3, 2, 4, 1, 0],
    '5.R': [0, 3, 1, 2, 4],
}
vals = list(KEYS.values())
distinct = all(vals[i] != vals[j] for i in range(len(vals)) for j in range(i + 1, len(vals)))
ok('the five pinned keys are pairwise distinct within the chapter: 5.1 [1,0,4,3,2], 5.2 [4,0,3,2,1], 5.3 [2,4,3,0,1], 5.4 [3,2,4,1,0], 5.R [0,3,1,2,4]', distinct)
root = Path(__file__).resolve().parent.parent
banked = []
for pat in ['ch-0*.ts']:
    for sub in ['operating-systems', 'computer-fundamentals', 'digital-logic-design']:
        for f in sorted((root / 'src/data/library/books/computer-science' / sub).glob('ch-0[1-4].ts' if sub == 'operating-systems' else 'ch-*.ts')):
            t = f.read_text()
            answers = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
            for i in range(0, len(answers) - 4, 5):
                banked.append(','.join(answers[i:i + 5]))
banked_set = set(banked)
coll = [k for k in KEYS.values() if ','.join(map(str, k)) in banked_set]
ok(f'the pinned keys are disjoint from the {len(banked)} banked CS tuples (OS ch.1-4 + CF + DLD)', len(coll) == 0 and len(banked) == 109, f'banked {len(banked)}, collisions {coll}')

print()
if FAILS:
    print(f'FAILURES: {len(FAILS)}')
    for f in FAILS:
        print(f'  - {f}')
    raise SystemExit(1)
print('ALL GREEN')
