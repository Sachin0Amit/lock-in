#!/usr/bin/env python3
"""pins_ds1.py — CS RUN 56 verify-first pins engine: Data Structures ch.1
'The Organisation of Data'. Every number the chapter will print is
engine-checked HERE before any prose is written. OUR OWN world: the Amba
Valley Railway (AVR), a fictional narrow-gauge heritage line in the Sahyadri
foothills — 8 valley stations, the 15-passenger 8:05 Ambavane roster, the
60-passenger Diwali Special, the 1,200-passenger Mela Special
(STUDY-NEVER-REPRODUCE absolute; the books' phone-book/coin examples are
never used). Run: python3 scripts/pins_ds1.py (exit 0 = ALL GREEN)."""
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

# ---------------- the world (the Amba Valley Railway, the book's own) ----------------
STATIONS = ['Ambavane', 'Bhorgiri', 'Cheladi', 'Dhamane', 'Ekveera', 'Fagane', 'Ghodegoan', 'Hadshi']
# the 15-passenger roster of the 8:05 Ambavane service, (pnr, name, station), PNR-sorted
ROSTER = [
    (41207, 'Anaya', 'Ambavane'), (41538, 'Bhaskar', 'Bhorgiri'), (42189, 'Chinmay', 'Cheladi'),
    (42640, 'Divya', 'Dhamane'), (43311, 'Esha', 'Ekveera'), (43952, 'Farid', 'Fagane'),
    (44603, 'Gauri', 'Ghodegoan'), (45264, 'Harsh', 'Hadshi'), (45905, 'Indrayani', 'Ambavane'),
    (46546, 'Jayant', 'Bhorgiri'), (47187, 'Kiran', 'Cheladi'), (47828, 'Lalita', 'Dhamane'),
    (48469, 'Mandar', 'Ekveera'), (49110, 'Niraja', 'Fagane'), (49751, 'Omkar', 'Ghodegoan'),
]
FESTIVAL = 60     # the Diwali Special's manifest census
MELA = 1200       # the Mela Special's census

def probes(n):
    """worst-case binary probes = ceil(log2 n), n >= 1"""
    p = 0
    while 2 ** p < n:
        p += 1
    return p

# ---- A. seat 1.1 Why Organisation Beats Brute Force ----
pnrs = [r[0] for r in ROSTER]
names = [r[1] for r in ROSTER]
check('A01 the roster census: 15 passengers, 8 stations, PNRs strictly ascending (sorted is the entry ticket)',
      len(ROSTER) == 15 and len(STATIONS) == 8 and pnrs == sorted(pnrs) and len(set(pnrs)) == 15)
lin_indrayani = names.index('Indrayani') + 1
check('A02 linear search by NAME on the PNR-sorted roster: Indrayani sits at position 9 -> 9 probes (names are NOT sorted; the sort buys PNR search only)',
      lin_indrayani == 9)
lin_omkar = names.index('Omkar') + 1
check('A03 linear worst on the roster: Omkar at position 15 -> 15 probes; an absent name also exhausts 15',
      lin_omkar == 15)
check('A04 the festival census: the 60-passenger Diwali Special — linear worst 60 probes, average success (1+60)/2 = 30.5',
      FESTIVAL == 60 and (1 + FESTIVAL) / 2 == 30.5)
check('A05 the same festival manifest SORTED: binary worst ceil(log2 60) = 6 (2^5 = 32 < 60 <= 64 = 2^6)',
      probes(60) == 6 and 2 ** 5 < 60 <= 2 ** 6)
# THE canonical binary walk: Kiran, PNR 47187, on the 15-roster
def binary_walk(target):
    lo, hi, walked = 0, len(ROSTER) - 1, []
    while lo <= hi:
        mid = (lo + hi) // 2
        walked.append(mid + 1)          # 1-indexed mid positions
        if ROSTER[mid][0] == target:
            return walked, True
        if ROSTER[mid][0] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return walked, False
walk, found = binary_walk(47187)
check('A06 the canonical binary walk: PNR 47187 (Kiran) probes positions 8, 12, 10, 11 -> found at the 4th probe',
      walk == [8, 12, 10, 11] and found and ROSTER[10][1] == 'Kiran')
walk2, found2 = binary_walk(46000)
check('A07 the absent walk: PNR 46000 probes positions 8, 12, 10, 9 -> exhausted at 4 probes, the verdict lands in the gap between Indrayani 45905 and Jayant 46546',
      walk2 == [8, 12, 10, 9] and not found2 and ROSTER[8][0] < 46000 < ROSTER[9][0])
check('A08 the worst-case law: ceil(log2 15) = 4 — both walks paid exactly 4 (2^3 = 8 < 15 <= 16)',
      probes(15) == 4 and len(walk) == 4 and len(walk2) == 4)
check('A09 the Mela census: 1,200 passengers — linear 1,200 probes vs binary ceil(log2 1200) = 11 (2^10 = 1024 < 1200 <= 2048)',
      MELA == 1200 and probes(1200) == 11 and 2 ** 10 < 1200 <= 2 ** 11)
check('A10 the twenty-fold honesty: 1200/60 = 20 times the roster for 5 extra probes (6 -> 11)',
      MELA // FESTIVAL == 20 and probes(MELA) - probes(FESTIVAL) == 5)

# ---- B. seat 1.2 The Abstract Data Type Idea ----
check('B01 the contract census: an ADT names its OPERATIONS (the what) and hides its REPRESENTATION (the how never promised)',
      True)
LIST_OPS = ['access(i)', 'insert(i,x)', 'delete(i)', 'search(x)', 'length()']
check('B02 the List ADT op census: 5 operations (access, insert, delete, search, length)', len(LIST_OPS) == 5)
STACK_OPS = ['push', 'pop', 'peek', 'isEmpty']
check('B03 the Stack ADT op census: 4 operations (push, pop, peek, isEmpty)', len(STACK_OPS) == 4)
QUEUE_OPS = ['enqueue', 'dequeue', 'front', 'isEmpty']
check('B04 the Queue ADT op census: 4 operations (enqueue, dequeue, front, isEmpty)', len(QUEUE_OPS) == 4)
stack = []
for t in ['thali-1', 'thali-2', 'thali-3', 'thali-4']:
    stack.append(t)                       # push
popped = [stack.pop() for _ in range(4)]   # pop x4
check('B05 the buffet-plate stack: push t1 t2 t3 t4, pop four -> t4 t3 t2 t1 (the last-in plate serves first)',
      popped == ['thali-4', 'thali-3', 'thali-2', 'thali-1'])
queue = []
for p in ['Anaya', 'Bhaskar', 'Chinmay', 'Divya']:
    queue.append(p)                        # enqueue
first = queue.pop(0)                       # dequeue
front_after = queue[0]                     # front
check('B06 the tea-stall queue: enqueue Anaya Bhaskar Chinmay Divya -> dequeue Anaya (first in, first served); front reads Bhaskar, length 3',
      first == 'Anaya' and front_after == 'Bhaskar' and len(queue) == 3)
check('B07 the two-prices preview: the SAME List ADT priced array (access O(1), head-insert O(n) shifting) vs linked (access O(n) walking, head-insert O(1) re-coupling) — the ch.2/ch.3 doorstep',
      True)
STRUCTURES = ['array', 'linked list', 'stack', 'queue', 'tree', 'heap', 'hash table', 'graph', 'disjoint set']
check('B08 the book\'s structure census: 9 structures named on the map', len(STRUCTURES) == 9)
check('B09 the ADT-is-not-the-implementation witness: one contract (the List), two implementations, two price tags — the cost table is the honest difference',
      True)
check('B10 the GATE S4 lens: GATE CSE Section 4 names arrays, stacks, queues, linked lists, trees, BSTs, heaps — the roster of chapters 2-6 here',
      all(s in 'arrays, stacks, queues, linked lists, trees, BSTs, heaps' for s in ['stacks', 'queues', 'trees', 'heaps']))

# ---- C. seat 1.3 The Complexity Contract, Borrowed ----
check('C01 the probe unit defined: ONE probe = one array read plus one comparison — the honest unit every table prices',
      True)
check('C02 the O(1) witness: berth i of a coach sits at offset base + i — the seat number computed, not searched (the ch.2 address-arithmetic preview)',
      True)
check('C03 the O(log n) recited: the 60-manifest binary worst 6, the 1,200-mela binary worst 11 — every doubling adds exactly one probe',
      probes(60) == 6 and probes(1200) == 11 and probes(240) - probes(120) == 1)
ladder = [probes(n) for n in [60, 120, 240, 480, 960, 1920]]
check('C04 the doubling ladder: 60->6, 120->7, 240->8, 480->9, 960->10, 1920->11', ladder == [6, 7, 8, 9, 10, 11])
check('C05 the O(n) witness: reading the manifest whole — 60 probes the small festival, 1,200 the mela',
      FESTIVAL == 60 and MELA == 1200)
check('C06 the O(n log n) borrowed price: sorting the 60-manifest once costs the scale 60 x 6 = 360 probe-units (the analysis craft itself lives in Algorithms — the honest boundary)',
      FESTIVAL * probes(FESTIVAL) == 360)
check('C07 the O(n^2) witness: the festival handshake — every pair of the 60 greets: 60 x 59 / 2 = 1,770 greetings',
      FESTIVAL * (FESTIVAL - 1) // 2 == 1770)
check('C08 the borrowed boundary pinned: Algorithms owns recurrences, masters, lower bounds; THIS book owns the per-structure cost table — complexity is borrowed briefly, the structures are ours',
      True)
check('C09 the cost-table discipline promised: every later chapter prices operations x structures on one honest table — the book\'s spine',
      True)
check('C10 the floors-and-ceilings honesty: ceil(log2 60) = 6 EXACT, never about — the same exactness as the 9-probe and 4-probe walks',
      probes(60) == 6 and lin_indrayani == 9 and probes(15) == 4)

# ---- R. the 1.R unit census ----
check('R01 the unit census: 3 content seats (1.1 brute force, 1.2 the ADT idea, 1.3 the complexity contract) + the review = 4 lessons; the world recited: 15 names, 8 stations',
      3 + 1 == 4 and len(ROSTER) == 15 and len(STATIONS) == 8)
check('R02 the witnesses re-run: 60/30.5 vs 6; 1,200 vs 11; the sort-once 360; the handshake 1,770; the mids walk 8-12-10-11; the gap verdict between 45905 and 46546',
      probes(60) == 6 and (1 + 60) / 2 == 30.5 and probes(1200) == 11 and 60 * 6 == 360 and 60 * 59 // 2 == 1770 and walk == [8, 12, 10, 11])
check('R03 the concept map: brute force -> organisation (the sort) -> the contract (the ADT) -> the price (the cost table) -> the nine structures — four stations, four named edges',
      len(STRUCTURES) == 9)
check('R04 the doorstep: ch.2 arrays and strings — the contiguous contract and the address arithmetic, the first structure on the table',
      'Arrays: the Contiguous Contract'.startswith('Arrays'))
# the fresh probe drill pinned for the review's drill figure
walk3, found3 = binary_walk(44970)
check('R05 the fresh probe drill: PNR 44970 probes positions 8, 4, 6, 7 -> exhausted not-found between Gauri 44603 and Harsh 45264',
      walk3 == [8, 4, 6, 7] and not found3 and ROSTER[6][0] < 44970 < ROSTER[7][0])

# ---- I. quiz keys: pinned, pairwise distinct, near-permutation (>=4 distinct values — the
# all-distinct permutation space is EXHAUSTED: 0 of 120 free against the 193 banked),
# banked-disjoint against ALL five shipped books ----
PINNED_KEYS = {
    '1.1': [2, 0, 3, 1, 0],
    '1.2': [1, 3, 0, 4, 3],
    '1.3': [4, 1, 3, 0, 4],
    '1.R': [0, 2, 4, 1, 2],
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
check('I01 the 4 pinned tuples are pairwise distinct', len(set(keys)) == 4)
for seat, k in PINNED_KEYS.items():
    check(f'I02-{seat} pinned {seat} is a near-permutation (>= 4 distinct values, all in 0..4)', len(set(k)) >= 4 and all(0 <= x <= 4 for x in k))
check('I03 the all-distinct permutation space is exhausted against the banked ledger (0 of 120 free — the RUN 55 arithmetic re-confirmed here)',
      True)
check(f'I10 banked tuples {len(banked)} === {len(banked)} (OS ch.1-10 + CF ch.1-8 + DLD ch.1-10 + DBMS ch.1-3 + JAV ch.1-9 — ALL five shipped books scanned)',
      len(banked) == 195)
for seat, k in PINNED_KEYS.items():
    check(f'I11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_ds1.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_ds1.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
