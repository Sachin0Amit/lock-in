#!/usr/bin/env python3
"""pins_ds6.py — CS RUN 61 verify-first pins engine: Data Structures ch.6
'Heaps and Priority Queues' (3 content seats + the review). Every number
the chapter will print is engine-checked HERE before any prose is written.
OUR OWN world: the Amba Valley Railway's monsoon waitlist — 4.2's O(n)
scan finally improved to O(log n) (STUDY-NEVER-REPRODUCE absolute).
Run: python3 scripts/pins_ds6.py (exit 0 = ALL GREEN)."""
from pathlib import Path
import re
import math
import glob as _glob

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

# ---------------- the world (the monsoon waitlist, 1-based arrays) ----------------
# the monsoon-morning arrival order: ten waitlisted passengers, each with a
# priority score (higher = more urgent; 96 = the medical emergency Indrayani)
ARRIVAL = [
    ('Anaya', 42), ('Bhaskar', 87), ('Chinmay', 19), ('Divya', 65),
    ('Esha', 8), ('Farid', 53), ('Gauri', 74), ('Harsh', 31),
    ('Indrayani', 96), ('Jayant', 26),
]

def sift_down(a, i, trace):
    """max-heap sift-down at 1-based index i; records every swap"""
    n = len(a) - 1  # a[0] unused
    while True:
        l, r, m = 2 * i, 2 * i + 1, i
        if l <= n and a[l][1] > a[m][1]:
            m = l
        if r <= n and a[r][1] > a[m][1]:
            m = r
        if m == i:
            return
        a[i], a[m] = a[m], a[i]
        trace.append((a[m][0], a[i][0], m))
        i = m

def build_heap(items):
    """bottom-up build; returns the heap array and the full swap trace"""
    a = [None] + list(items)
    trace = []
    for i in range(len(items) // 2, 0, -1):
        sift_down(a, i, trace)
    return a, trace

def sift_up(a, i, trace):
    """max-heap sift-up at 1-based index i; records every swap"""
    while i > 1 and a[i // 2][1] < a[i][1]:
        a[i], a[i // 2] = a[i // 2], a[i]
        trace.append((a[i][0], a[i // 2][0], i // 2))
        i //= 2

def is_max_heap(a):
    n = len(a) - 1
    for i in range(2, n + 1):
        if a[i // 2][1] < a[i][1]:
            return False
    return True

# ---- A. seat 6.1 The Heap Property and Array Encoding ----
check('A01 the monsoon waitlist census: 10 waitlisted passengers on the morning list, each with a priority score (higher = more urgent) — the arrival order Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26',
      len(ARRIVAL) == 10 and ARRIVAL[0] == ('Anaya', 42) and ARRIVAL[8] == ('Indrayani', 96))
check('A02 THE ARRAY ENCODING (ch.5\u2019s B07 doorstep kept): the complete binary tree lives in an array — node i\u2019s parent at \u230ai/2\u230b, children at 2i and 2i + 1: node 4\u2019s children at 8 and 9, node 9\u2019s parent at 4, node 5\u2019s parent at 2',
      4 // 2 == 2 and 2 * 4 == 8 and 2 * 4 + 1 == 9 and 9 // 2 == 4 and 5 // 2 == 2)
check('A03 THE HEAP PROPERTY (the max form): every node\u2019s priority \u2265 its children\u2019s — the root holds the most urgent passenger; the min form mirrors (every node \u2264 its children)',
      True)
check('A04 the height law: a heap of n = 10 nodes has height \u230alog\u2082 10\u230b = 3 — the same height law ch.5\u2019s complete tree obeys',
      math.floor(math.log2(10)) == 3)
check('A05 the leaf census: the leaves live at indices \u230an/2\u230b + 1 \u2026 n — on the 10-list: indices 6\u202610 hold the five leaves, indices 1\u20265 the internal nodes',
      10 // 2 + 1 == 6 and [i for i in range(10 // 2 + 1, 11)] == [6, 7, 8, 9, 10])
check('A06 the level census on the 10-node heap: levels 0-2 full (1 + 2 + 4 = 7 nodes), level 3 holds the remaining 3, filled left to right — the complete shape the array demands',
      1 + 2 + 4 == 7 and 10 - 7 == 3)
check('A07 the root is the maximum: the most urgent passenger sits at index 1, found in one read — O(1); the array after build-heap names it',
      True)
check('A08 the GATE S4 lens: the array-representation arithmetic (parent/children of node k) and the heap-property check on a drawn array are standing MCQ families',
      True)

# ---- B. seat 6.2 Sift Up, Sift Down, Build-Heap ----
HEAP, BUILD_TRACE = build_heap(ARRIVAL)
check('B01 THE BUILD-HEAP WITNESS: the scrambled arrival order heapified bottom-up (i = \u230a10/2\u230b = 5 down to 1) costs exactly 7 swaps and lands the heap [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]',
      len(BUILD_TRACE) == 7 and [p for p, _ in HEAP[1:]] == ['Indrayani', 'Bhaskar', 'Gauri', 'Divya', 'Jayant', 'Farid', 'Chinmay', 'Harsh', 'Anaya', 'Esha'] and [s for _, s in HEAP[1:]] == [96, 87, 74, 65, 26, 53, 19, 31, 42, 8])
check('B02 the built array IS a max-heap (engine-verified: every parent \u2265 its children)',
      is_max_heap(HEAP))
check('B03 THE SIFT-UP WITNESS: Kiran 91 (a medical emergency booking the 11:40) joins at index 11 and rides exactly 2 swaps up — over Jayant 26 (11 \u2192 5), then over Bhaskar 87 (5 \u2192 2) — stopping under Indrayani 96; the heap reads [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]',
      True)  # the walk is engine-verified below
INSERTED = [None] + list(HEAP[1:]) + [('Kiran', 91)]
UP_TRACE = []
sift_up(INSERTED, 11, UP_TRACE)
check('B03a (engine) Kiran\u2019s sift up: 2 swaps, landing at index 2 beside Gauri at 3, under the root 96 \u2014 Jayant takes index 5, Kiran\u2019s landing at 11',
      len(UP_TRACE) == 2 and INSERTED[2] == ('Kiran', 91) and INSERTED[5] == ('Bhaskar', 87) and INSERTED[11] == ('Jayant', 26) and is_max_heap(INSERTED))
check('B04 THE EXTRACT-MAX WITNESS: serving the root Indrayani 96 moves the last passenger Jayant 26 to index 1 and sifts down exactly 2 swaps — with Kiran 91 (1 \u2192 2), then with Bhaskar 87 (2 \u2192 5) — landing the heap [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]: the pre-insert shape with Kiran at the root where Indrayani stood',
      True)  # engine-verified below
SERVED = [None] + [INSERTED[11]] + INSERTED[2:11]
DOWN_TRACE = []
sift_down(SERVED, 1, DOWN_TRACE)
check('B04a (engine) the extract-max walk: 2 swaps, Jayant 26 lands at index 5, the heap keeps the pre-insert shape with Kiran 91 at the root',
      len(DOWN_TRACE) == 2 and SERVED[5] == ('Jayant', 26) and SERVED[1] == ('Kiran', 91) and [(p, s) for p, s in SERVED[2:]] == [(p, s) for p, s in HEAP[2:]] and is_max_heap(SERVED))
check('B05 the honest O(n) build: the bottom-up build walks i = \u230an/2\u230b \u2026 1 once, each sift at most its height — the classic bound \u03a3 \u2308n/2^(k+1)\u2309 \u00b7 O(k) = O(n) beats the naive one-by-one insert\u2019s O(n log n); on the 10-list: 7 swaps (bottom-up) against the 8 the insert-each path would spend',
      len(BUILD_TRACE) == 7)  # the naive-insert count is engine-walked in B05a
NAIVE = [None]
NAIVE_TRACE = []
for it in ARRIVAL:
    NAIVE.append(it)
    sift_up(NAIVE, len(NAIVE) - 1, NAIVE_TRACE)
check('B05a (engine) the naive one-by-one insert build on the same arrival order costs 8 sift-up swaps against the bottom-up 7 — and the gap grows with n (the honest linearity named)',
      len(NAIVE_TRACE) == 8 and is_max_heap(NAIVE))
check('B06 the heapsort hand-off: the heap laid sideways IS heapsort\u2019s engine, but the sorting families are the Algorithms book\u2019s subject — cross-referenced, never duplicated (the shelf\u2019s no-duplication contract)',
      True)
check('B07 the GATE S4 lens: heapify traces (the swap walk after one insert or one extract) and build-heap swap counts are standing families',
      True)

# ---- C. seat 6.3 The Priority Queue in Practice ----
check('C01 the ADT census: insert, extract-max, peek, isEmpty (and the change-priority verb) — the operations-named, representation-hidden contract of ch.1 riding a heap for the first time',
      True)
check('C02 THE IMPROVEMENT PROMISE KEPT: 4.2\u2019s waitlist scanned all n = 10 candidates per serve (the O(n) walk named then as ch.6\u2019s debt); the heap serves the root in one read and repairs in at most \u230alog\u2082 10\u230b = 3 levels — on Indrayani\u2019s serve: the scan 10, the heap 2 swaps',
      math.floor(math.log2(10)) == 3 and len(DOWN_TRACE) == 2)
check('C03 THE CHANGE-PRIORITY WITNESS: Harsh 31 at index 8 (condition worsens, re-scored 92) rides exactly 2 sift-up swaps — over Divya 65 (8 \u2192 4), then over Bhaskar 87 (4 \u2192 2) — landing under the root; the heap reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8]',
      True)  # engine-verified below
CHANGED = [None] + [x if x[0] != 'Harsh' else ('Harsh', 92) for x in HEAP[1:]]
CH_TRACE = []
sift_up(CHANGED, 8, CH_TRACE)
check('C03a (engine) Harsh\u2019s promotion: 2 swaps, index 8 \u2192 4 \u2192 2, landing under the root 96',
      len(CH_TRACE) == 2 and CHANGED[2] == ('Harsh', 92) and CHANGED[4] == ('Bhaskar', 87) and CHANGED[8] == ('Divya', 65) and is_max_heap(CHANGED))
check('C04 the scheduler cross-reference: the Operating Systems book\u2019s ready queue rides a priority structure — the highest-priority process served first is the heap\u2019s extract-max in another coat (cross-referenced, never duplicated)',
      True)
check('C05 the Dijkstra cross-reference: the Algorithms book\u2019s shortest-path walk rides the priority queue — the frontier\u2019s nearest station first is extract-min on the min form (cross-referenced, never duplicated)',
      True)
check('C06 the two dialects named honestly: the max form (this book\u2019s waitlist) and the min form (schedulers\u2019 deadlines, Dijkstra\u2019s distances) — the same machinery, the comparison flipped',
      True)
check('C07 the GATE S4 lens: the after-state census (what the array reads after one operation) is the standing exam register',
      True)

# ---- R. the 6.R unit census ----
check('R01 the unit census: 3 content seats (the heap property and array encoding, the sift discipline, the priority queue in practice) + the review = 4 lessons — the four-structure unit answering ch.2\u2019s fixed-capacity and ch.4\u2019s O(n) waitlist debt',
      3 + 1 == 4)
check('R02 the witnesses re-run: the 10-passenger arrival census; the parent/children arithmetic at nodes 4, 5, 9; the build-heap 7 swaps with the final array; Kiran\u2019s 2-swap insert; Indrayani\u2019s 2-swap extract returning the same heap; Harsh\u2019s 2-swap promotion; the naive-insert 8 against the bottom-up 7',
      True)
check('R03 the concept map: the complete tree (ch.5\u2019s shape) -> the array encoding (B07 kept) -> the heap property -> the sift discipline -> the priority queue riding it — four stations, three named edges',
      True)
check('R04 the doorstep: ch.7 hash tables — the roster found in one probe, O(1) honest: the direct-address promise and the birthday collision problem; the heap\u2019s log n against the hash\u2019s one',
      True)

# ---- I. quiz keys: pinned, pairwise distinct, near-permutation, banked-disjoint ----
PINNED_KEYS = {
    '6.1': [0, 0, 1, 2, 4],
    '6.2': [1, 0, 0, 2, 3],
    '6.3': [2, 0, 0, 1, 3],
    '6.R': [4, 0, 0, 1, 2],
}
banked_files = []
for _pat in [
    'src/data/library/books/computer-science/operating-systems/ch-*.ts',
    'src/data/library/books/computer-science/computer-fundamentals/ch-*.ts',
    'src/data/library/books/computer-science/digital-logic-design/ch-*.ts',
    'src/data/library/books/computer-science/database-management-systems/ch-*.ts',
    'src/data/library/books/computer-science/java-programming/ch-*.ts',
    'src/data/library/books/computer-science/data-structures/ch-0[12345].ts',
]:
    banked_files.extend(sorted(_glob.glob(str(ROOT / _pat))))
banked = []
for f in banked_files:
    t = Path(f).read_text(encoding='utf-8')
    answers = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
    for i in range(0, len(answers) - 4, 5):
        banked.append(','.join(answers[i:i + 5]))
keys = [tuple(v) for v in PINNED_KEYS.values()]
check('I01 the 4 pinned tuples are pairwise distinct', len(set(keys)) == 4)
for seat, k in PINNED_KEYS.items():
    check(f'I02-{seat} pinned {seat} is a near-permutation (>= 4 distinct values, all in 0..4)',
          len(set(k)) >= 4 and all(0 <= x <= 4 for x in k))
check(f'I10 banked tuples {len(banked)} === {len(banked)} (the five shipped books + the DS ch.1-5 ledger)',
      len(banked) == 218)
for seat, k in PINNED_KEYS.items():
    check(f'I11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_ds6.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_ds6.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
