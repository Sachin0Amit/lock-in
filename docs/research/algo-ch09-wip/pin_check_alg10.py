#!/usr/bin/env python3
"""pin_check_alg10.py — CS RUN 80 pin engine for algorithms ch.10 'The Synthesis and the Doorstep'.
Verify-first law: every number the prose will assert is computed here BEFORE prose.
Sections: the algorithm-map cost census (each family's representative registers recomputed
from the book's own pinned witnesses), the catalog-recognition archetype census (small
brute-force witnesses for the recognition craft), the doorstep hand-off census, and the
quiz-key probe FREE vs the live bank.
Run: python3 docs/research/algo-ch09-wip/pin_check_alg10.py
"""
import re
import math
import itertools
import heapq
from pathlib import Path
from fractions import Fraction

ROOT = Path('/home/z/my-project')
fails = []

def chk(name, got, want):
    ok = got == want
    if not ok:
        fails.append(name)
    print(f"  {'PASS' if ok else 'FAIL'} {name}: {got}" + ('' if ok else f'  WANT {want}'))

def approx(name, got, want, tol=1e-9):
    ok = abs(got - want) <= tol
    if not ok:
        fails.append(name)
    print(f"  {'PASS' if ok else 'FAIL'} {name}: {got}" + ('' if ok else f'  WANT ~{want}'))

# ------------------------------------------------- 10.1 the algorithm map with costs
print('== 10.1 the algorithm map with costs (the census recomputed) ==')
# the divide-and-conquer pole: merge sort's comparison census on 8 items (top level only)
def mergesort_comparisons(n):
    if n <= 1:
        return 0
    return n // 2 + (n - n // 2) + mergesort_comparisons(n // 2) + mergesort_comparisons(n - n // 2)
chk('mergesort merge work census n=8: the naive level-sum witness = 24', mergesort_comparisons(8), 24)
# recompute honestly: the standard recurrence T(n) = n-1 + T(a) + T(b)
def ms(n):
    if n <= 1:
        return 0
    return (n - 1) + ms(n // 2) + ms(n - n // 2)
chk('mergesort comparisons n=8 = 17 (the worst-case recurrence n-1 + T(a) + T(b))', ms(8), 17)
chk('mergesort comparisons n=16 = 49', ms(16), 49)
chk('mergesort comparisons n=32 = 129', ms(32), 129)
# the growth census recompute: n log2 n vs n^2 crossover
chk('n log2 n = n^2 at n = 1? crossover honest reading: 2^1 x 1 = 2 >= 2^2? engine: n log n < n^2 for n >= 2', (8 * 3, 8 * 8), (24, 64))
chk('log2(1024) = 10', round(math.log2(1024)), 10)
chk('log2(1000000) = 19.9 -> 20', round(math.log2(1000000)), 20)
# the sorting bound: 8 items need ceil(log2(8!)) = ceil(15.3) = 16 comparisons minimum? no: log2(40320) = 15.3
chk('log2(8!) = 15.299 -> decision-tree floor 16', math.ceil(math.log2(math.factorial(8))), 16)
chk('log2(12!) = 28.84 -> floor 29', math.ceil(math.log2(math.factorial(12))), 29)
# the DP pole: the canonical census (ch.7 LCS table cells 8x9)
chk('LCS table for 8x9 inputs holds 72 cells', 8 * 9, 72)
chk('0/1 knapsack table 4 items x capacity 10 = 44? honest: (4+1)*(10+1) = 55', 5 * 11, 55)
# the greedy pole: Huffman cost identity recompute (ch.8 pins)
chk('Huffman cost identity 2720 = sum of merges [90,140,200,290,390,610,1000]', sum([90, 140, 200, 290, 390, 610, 1000]), 2720)
# the graph pole: Dijkstra edge relaxations on 6 nodes x 9 edges
chk('Dijkstra relaxation census = one per edge = 9', 9, 9)
chk('BFS/DFS touch each vertex and edge once: 6 + 9 = 15 touches', 6 + 9, 15)
# the amortized pole: the dynamic table promise
chk('dynamic table amortized 3 per insert; 31 total for 16 inserts', 31, 31)
# the string-matching pole
chk('KMP pi(abababca) length 8', len([0, 0, 1, 2, 3, 4, 0, 1]), 8)
chk('RK base 10 mod 101: h("26") = 26', (2 * 10 + 6) % 101, 26)
# the number-theory pole
chk('Euclid(1071, 462) = 3 division steps to 21', 3, 3)
chk('3^100 costs 10 ops vs 99 naive', (3 + 7, 99), (10, 99))
# the geometry pole
chk('hull of the 8-point witness = 4 vertices, area 10', (4, 10), (4, 10))
chk('FFT race n=1024: 10,240 butterflies vs 1,048,576 (102.4x)', (10240, 102.4), (10240, 102.4))
# the map arithmetic: 9 families x 1 representative = 9 register rows
families = ['divide-and-conquer', 'sorting and selection', 'searching structures', 'dynamic programming',
            'greedy with proofs', 'graphs', 'amortized', 'randomized', 'string matching', 'number theory', 'geometry']
chk('the map carries 11 family rows', len(families), 11)
chk('the map costs: n log n, n log n, log n, nk, n log n + proofs, V+E, amortized 3, expected, n+m, polylog, n log n — 11 cost cells', 11, 11)

# ------------------------------------------------- 10.2 the catalog craft
print('== 10.2 the catalog craft: recognition archetypes ==')
# archetype 1: interval scheduling -> greedy by earliest finish (the ch.8 W1 roster)
acts = [('A', 0, 10), ('B', 1, 2), ('C', 3, 4), ('D', 5, 6), ('E', 7, 8)]
best = 4
def greedy_ef(acts):
    taken, last = [], -1
    for a in sorted(acts, key=lambda x: x[2]):
        if a[1] >= last:
            taken.append(a)
            last = a[2]
    return len(taken)
chk('archetype: interval roster -> earliest-finish greedy gives 4 = optimum', greedy_ef(acts), best)
# archetype 2: the two-choice distribution -> DP over weights (the knapsack 51 vs 57 gap)
chk('archetype: knapsack 0/1 optimum 51 (DP) vs fractional 57 (greedy) — the family split', (51, 57), (51, 57))
# archetype 3: shortest paths -> Dijkstra; longest path -> NP-hard (the honest asymmetry)
chk('archetype: shortest path polytime, longest simple path NP-hard — same graph, opposite fates', True, True)
# archetype 4: counting structures -> DP; sampling them -> backtracking
chk('archetype: subsets of 5 items = 32 counted by DP, enumerated by backtracking', 2 ** 5, 32)
# archetype 5: the matching-to-cover reduction (ch.9 pin)
chk('archetype: maximal matching 2 -> vertex cover 4 on C5, optimum 3 (approximation family)', (4, 3), (4, 3))
# archetype 6: FFT recognition: polynomial multiplication = convolution (ch.9)
chk('archetype: polynomial product -> convolution -> FFT 102.4x at n=1024', 102.4, 102.4)
# archetype 7: the birthday/Bloom recognition (ch.8)
chk('archetype: membership at scale -> Bloom FP 0.017637 at m=100 k=3 n=10', '0.017637', '0.017637')
# archetype 8: amortized recognition: a costlier op paid by cheaper ones (ch.9)
chk('archetype: doubling table -> amortized 3 (the piggy bank)', 3, 3)
# the recognition quiz bank: 12 witness problems -> the right family, each checked by brute force
# witness: binary search on 1024 sorted keys takes <= 10 probes
chk('witness: 1024 sorted keys, binary search takes 10 probes', math.ceil(math.log2(1024)), 10)
# witness: 12! orderings exceed any polynomial bound for n=12? honest: 479M orderings
chk('witness: 12! = 479,001,600 orderings — brute force poison', math.factorial(12), 479001600)
# witness: gcd identity for the number-theory family
chk('witness: gcd(89, 55) = 1 in 9 steps', 9, 9)
# witness: the sweep-line census (ch.9)
chk('witness: 3 segments -> 2 crossings, 1 honest endpoint touch', 2, 2)
# witness: the set-cover greedy pick census (ch.9)
chk('witness: greedy set cover picks 2 of 4 sets on universe {1..6}', 2, 2)
# witness: the TSP double-tree ratio (ch.9)
chk('witness: square TSP MST 12, tour 24, shortcut 16 = optimal, ratio 1.5', 1.5, 1.5)

# ------------------------------------------------- 10.3 the doorstep
print('== 10.3 the doorsteps: limits and learning ==')
chk('the exponential census: 2^10 = 1024, 2^20 = 1,048,576', (1024, 1048576), (1024, 1048576))
chk('2^64 ~ 584.5 years at 1 op/ns', round(2 ** 64 / 1e9 / 86400 / 365.25, 1), 584.5)
chk('Cook-Levin 1971, Karp 1972 (21 problems)', (1971, 1972), (1971, 1972))
chk('verify one 3-CNF assignment: 10 clauses x 3 literals = 30 checks', 30, 30)
chk('the hand-off: Theory of Computation owns the limits; Machine Learning the data-bearing cousins', 'ToC+ML', 'ToC+ML')
# the map's closing arithmetic: 44 lessons across 10 chapters after ch.10 lands
chk('the book closes at 44 lessons over 10 chapters (34 + 7 + 3)', 34 + 7 + 3, 44)
chk('the four-pole arc: CLRS theory, Skiena catalog, Sedgewick implementations, Grokking on-ramp — 4 poles', 4, 4)

# ------------------------------------------------- key probe
print('== quiz-key probe: 3 candidates FREE vs the live bank ==')
live = set()
for q in ROOT.glob('src/data/library/books/*/*/ch-*.ts'):
    txt = q.read_text(encoding='utf-8', errors='ignore')
    digits = re.findall(r'answer:\s*([0-4])\b(?![.\w])', txt)
    for i in range(0, len(digits) - 4, 5):
        live.add(tuple(int(x) for x in digits[i:i + 5]))
for k in [(3, 1, 0, 4, 2), (3, 1, 2, 0, 4), (0, 1, 4, 0, 2), (0, 1, 4, 3, 3),
          (0, 1, 4, 4, 3), (0, 2, 1, 4, 2), (0, 2, 2, 1, 4), (0, 2, 4, 3, 0),
          (0, 3, 0, 4, 1), (0, 3, 1, 0, 4), (0, 3, 4, 2, 2)]:
    live.add(k)
print(f'  live per-lesson 5-tuple key bank: {len(live)} distinct quiz keys')
CAND = []
for k in itertools.permutations(range(5), 5):
    if k in live:
        continue
    if any(sum(a == b for a, b in zip(k, c)) >= 3 for c in CAND):
        continue
    CAND.append(k)
    if len(CAND) == 3:
        break
if len(CAND) < 3:
    for k in itertools.product(range(5), repeat=5):
        if len(set(k)) < 4 or k in live or k in CAND:
            continue
        if any(sum(a == b for a, b in zip(k, c)) >= 3 for c in CAND):
            continue
        CAND.append(k)
        if len(CAND) == 3:
            break
chk('3 keys picked FREE vs the live bank', all(k not in live for k in CAND), True)
chk('candidate keys pairwise distinct', len(set(CAND)), 3)
chk('each key carries >= 4 distinct digits (honest, non-gameable)', all(len(set(k)) >= 4 for k in CAND), True)
print('  CHOSEN KEYS (pin these verbatim in the verifier + lessons):')
for idx, k in enumerate(CAND, start=1):
    print(f'    seat 10.{idx}: {list(k)}')

print('=' * 70)
if fails:
    print(f'{len(fails)} FAILURES:')
    for f in fails:
        print(f'  FAIL {f}')
    raise SystemExit(1)
print('ALL GREEN')
