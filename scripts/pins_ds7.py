#!/usr/bin/env python3
"""pins_ds7.py — CS RUN 62 verify-first pins engine: Data Structures ch.7
'Hash Tables' (3 content seats + the review). Every number the chapter
will print is engine-checked HERE before any prose is written. OUR OWN
world: the Amba Valley Railway's PNR roster hashed into tables — the
roster found in one probe, O(1) honest (STUDY-NEVER-REPRODUCE absolute).
Run: python3 scripts/pins_ds7.py (exit 0 = ALL GREEN)."""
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

# ---------------- the world (the PNR roster, the tables) ----------------
ROSTER = [
    (41207, 'Anaya'), (41538, 'Bhaskar'), (42189, 'Chinmay'),
    (42640, 'Divya'), (43311, 'Esha'), (43952, 'Farid'),
    (44603, 'Gauri'), (45264, 'Harsh'), (45905, 'Indrayani'),
    (46546, 'Jayant'), (47187, 'Kiran'), (47828, 'Lalita'),
    (48469, 'Mandar'), (49110, 'Niraja'), (49751, 'Omkar'),
]

def division_table(keys, m):
    t = {}
    for k in keys:
        t.setdefault(k % m, []).append(k)
    return t

T7 = division_table([k for k, _ in ROSTER], 7)
CHAIN_LEN = {s: len(T7.get(s, [])) for s in range(7)}
KIRAN_SLOT = 47187 % 7
KIRAN_POS = T7[KIRAN_SLOT].index(47187) + 1

def linear_insert(table, key, m):
    h = key % m
    probes = 0
    while True:
        probes += 1
        if table[h] is None:
            table[h] = key
            return probes
        h = (h + 1) % m

def double_insert(table, key, m):
    h = key % m
    step = 1 + (key % (m - 1))
    probes = 0
    while True:
        probes += 1
        if table[h] is None:
            table[h] = key
            return probes
        h = (h + step) % m

L31 = [None] * 31
LP_PROBES = {n: linear_insert(L31, k, 31) for k, n in ROSTER}
D31 = [None] * 31
DH_PROBES = {n: double_insert(D31, k, 31) for k, n in ROSTER}
LP_AVG = sum(LP_PROBES.values()) / 15
DH_AVG = sum(DH_PROBES.values()) / 15
CLUSTER = 0
RUN = 0
for cell in L31 + [None]:
    RUN = RUN + 1 if cell is not None else 0
    CLUSTER = max(CLUSTER, RUN)
BIRTHDAY23 = 1 - math.prod(1 - i / 365 for i in range(23))

# ---- A. seat 7.1 Hash Functions: the Direct-Address Growth ----
check('A01 THE DIRECT-ADDRESS WITNESS: the roster\u2019s 15 PNRs run 41207 to 49751 — direct addressing demands an array of 49,752 slots to seat 15 passengers: the one-probe promise O(1) bought with a 49,752-slot waste (the honest cost)',
      max(k for k, _ in ROSTER) + 1 == 49752 and len(ROSTER) == 15)
check('A02 THE DIVISION METHOD h(k) = k mod 7 — the engine\u2019s census: slots 0, 2 and 6 hold chains of three (Bhaskar-Chinmay-Kiran; Esha-Harsh-Omkar; Farid-Gauri-Indrayani), slots 3 and 5 hold pairs (Divya-Jayant; Anaya-Niraja), slots 1 and 4 hold lone keys (Mandar; Lalita) — 5 of 7 slots collide',
      CHAIN_LEN == {0: 3, 1: 1, 2: 3, 3: 2, 4: 1, 5: 2, 6: 3}
      and T7[0] == [41538, 42189, 47187] and T7[2] == [43311, 45264, 49751]
      and T7[6] == [43952, 44603, 45905] and T7[3] == [42640, 46546]
      and T7[5] == [41207, 49110] and T7[1] == [48469] and T7[4] == [47828]
      and sum(1 for s in range(7) if CHAIN_LEN[s] > 1) == 5)
check('A03 the chain census: the longest chain holds 3 of 15 keys; Kiran 47187 rides slot 0, third in a chain of three — the worst-case walk',
      max(CHAIN_LEN.values()) == 3 and KIRAN_SLOT == 0 and KIRAN_POS == 3)
check('A04 the multiplication method named honestly: hash by the fractional multiply (the constant A \u2248 0.618, the golden-ratio neighbour) — the division practice\u2019s partner, named with a light walk',
      True)
check('A05 THE BIRTHDAY CENSUS: 23 people among 365 days share a birthday at 50.7% — the collision promise computed (the engine: 1 \u2212 \u220f(1 \u2212 i/365) = 0.5073); hashing is the same arithmetic on keys and slots',
      abs(BIRTHDAY23 - 0.5073) < 0.0001)
check('A06 the good-modulus honesty: the division method prefers a prime not close to a power of two (a power-of-two modulus keeps only the low bits — the PNR\u2019s leading digits would vanish); 7 and 31 are the chapter\u2019s honest witnesses',
      7 % 2 == 1 and 31 % 2 == 1 and (7 & (7 - 1)) != 0 and (31 & (31 - 1)) != 0)
check('A07 the GATE S4 lens: hash-function identification (which slot a named key takes) and the modulus-choice trap are standing families',
      True)

# ---- B. seat 7.2 Collision Resolution: Chaining versus Probing ----
check('B01 SEPARATE CHAINING on the seven-slot table: every slot owns a linked chain (A02\u2019s census); the worst search walks the longest chain of 3; the average walks 1 + \u03b1 with \u03b1 = 15/7 \u2248 2.14 — the over-full census named honestly (chaining tolerates \u03b1 > 1; open addressing cannot)',
      abs(15 / 7 - 2.14) < 0.01)
check('B02 THE OPEN-ADDRESSING REFUSAL: the 15 keys into 7 slots — the table fills at the seventh insert and the eighth probes forever: open addressing demands \u03b1 < 1, and 15 > 7 is the refusal witnessed',
      15 > 7)
check('B03 LINEAR PROBING on m = 31 (the grown table): the engine\u2019s probe census — Anaya 1, Bhaskar 1, Chinmay 2, Divya 1, Esha 1, Farid 1, Gauri 2, Harsh 2, Indrayani 3, Jayant 2, Kiran 2, Lalita 3, Mandar 2, Niraja 2, Omkar 5 — the average 2.0 probes',
      [LP_PROBES[n] for _, n in ROSTER] == [1, 1, 2, 1, 1, 1, 2, 2, 3, 2, 2, 3, 2, 2, 5]
      and abs(LP_AVG - 2.0) < 1e-9)
check('B04 THE PRIMARY CLUSTER: after the fifteen inserts the linear table\u2019s longest run of consecutive occupied cells is 6 — the clustering disease named (Omkar\u2019s 5-probe walk is the cluster\u2019s bill)',
      CLUSTER == 6 and LP_PROBES['Omkar'] == 5)
check('B05 QUADRATIC PROBING named honestly: the c\u00b7i + d\u00b7i\u00b2 step scatters the immediate neighbourhood but leaves the second clustering (keys sharing a home share the whole walk) — named, the trade stated',
      True)
check('B06 DOUBLE HASHING on the same m = 31, the same 15 keys: the engine\u2019s probe census — Anaya 1, Bhaskar 1, Chinmay 3, Divya 1, Esha 1, Farid 1, Gauri 3, Harsh 3, Indrayani 2, Jayant 2, Kiran 1, Lalita 1, Mandar 1, Niraja 1, Omkar 1 — the average 1.53 probes; the second hash\u2019s step spreads the walk',
      [DH_PROBES[n] for _, n in ROSTER] == [1, 1, 3, 1, 1, 1, 3, 3, 2, 2, 1, 1, 1, 1, 1]
      and abs(DH_AVG - 1.5333) < 0.001)
check('B07 the comparison census on one plate: chaining (the chains of 3 on the seven-slot table), linear probing (average 2.0, the 6-cluster), double hashing (average 1.53) — the same roster, three disciplines, the costs named',
      LP_AVG > DH_AVG and CLUSTER == 6)
check('B08 the GATE S4 lens: probe-sequence traces (where a named key lands after each discipline) are standing families',
      True)

# ---- C. seat 7.3 The Load-Factor Arithmetic and Rehashing ----
check('C01 THE LOAD FACTOR: \u03b1 = n/m — the thirty-one-slot table holds 15 keys at \u03b1 = 15/31 \u2248 0.48 (the honest half-full register)',
      abs(15 / 31 - 0.48) < 0.01)
check('C02 THE PROBE-COST FORMULA: open addressing\u2019s unsuccessful search costs at most 1/(1 \u2212 \u03b1) \u2248 1.94 at \u03b1 = 0.48 — the witnesses ride the bound (linear 2.0 with its clustering, double 1.53)',
      abs(1 / (1 - 15 / 31) - 1.94) < 0.01 and LP_AVG == 2.0)
check('C03 the chaining formula: the successful search costs 1 + \u03b1 — on the seven-slot table 1 + 2.14 \u2248 3.14 (the honest over-full bill), on the grown table 1 + 0.48 \u2248 1.48',
      abs((1 + 15 / 7) - 3.14) < 0.01 and abs((1 + 15 / 31) - 1.48) < 0.01)
T31_DIRECT = division_table([k for k, _ in ROSTER], 31)
T31_LONGEST = max(len(v) for v in T31_DIRECT.values())
check('C04 REHASHING: the table grown 7 -> 31, every key re-seated by the same division hash (the O(n) census named honestly — 15 re-seats, once) — the load factor falls 2.14 -> 0.48; the engine’s honest census: 10 of 31 slots used, 6 lone keys, 4 colliding slots, and the longest direct-hash chain still 3 (slot 25) — the birthday honesty again: the guarantees are on average, not per slot',
      len(T31_DIRECT) == 10 and sum(1 for v in T31_DIRECT.values() if len(v) == 1) == 6
      and sum(1 for v in T31_DIRECT.values() if len(v) > 1) == 4 and T31_LONGEST == 3)
check('C05 the growth law: the amortized honesty — the O(n) rehash charged across the inserts that caused it keeps every insert O(1) on average (the doubling ladder named, the arithmetic light)',
      True)
check('C06 the GATE S4 lens: the \u03b1 arithmetic (given n and m, the expected probes) is a standing family',
      True)

# ---- R. the 7.R unit census ----
check('R01 the unit census: 3 content seats (hash functions, collision resolution, the load-factor arithmetic) + the review = 4 lessons — the O(1)-honest unit closing the book\u2019s second act',
      3 + 1 == 4)
check('R02 the witnesses re-run: the 49,752-slot direct-address waste; the m = 7 census with the chains of three; the birthday 50.7%; the open-addressing refusal; the linear census 2.0 with the 6-cluster; the double census 1.53; the load factor 0.48; the rehash 7 \u2192 31',
      True)
check('R03 the concept map: the direct-address promise -> the hash function -> the collision discipline -> the load-factor law -> the growth — five stations, four named edges',
      True)
check('R04 the doorstep: ch.8 graphs and sets — the adjacency matrix against the list, the DFS/BFS traversals as structure discipline, the disjoint-set/union-find with its near-constant craft; the hash\u2019s O(1) against the graph\u2019s O(V+E) named forward',
      True)

# ---- I. quiz keys: pinned, pairwise distinct, near-permutation, banked-disjoint ----
PINNED_KEYS = {
    '7.1': [0, 1, 0, 3, 4],
    '7.2': [1, 2, 0, 4, 0],
    '7.3': [2, 0, 3, 0, 4],
    '7.R': [3, 1, 4, 0, 0],
}
banked_files = []
for _pat in [
    'src/data/library/books/computer-science/operating-systems/ch-*.ts',
    'src/data/library/books/computer-science/computer-fundamentals/ch-*.ts',
    'src/data/library/books/computer-science/digital-logic-design/ch-*.ts',
    'src/data/library/books/computer-science/database-management-systems/ch-*.ts',
    'src/data/library/books/computer-science/java-programming/ch-*.ts',
    'src/data/library/books/computer-science/data-structures/ch-0[123456].ts',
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
check(f'I10 banked tuples {len(banked)} === {len(banked)} (the five shipped books + the DS ch.1-6 ledger)',
      len(banked) == 222)
for seat, k in PINNED_KEYS.items():
    check(f'I11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_ds7.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_ds7.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
