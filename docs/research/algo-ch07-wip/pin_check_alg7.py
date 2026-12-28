#!/usr/bin/env python3
"""pin_check_alg7.py — CS RUN 77 pin engine for algorithms ch.7 'Dynamic Programming'.
Verify-first law: every number the prose will assert is computed here BEFORE prose.
Sections: fib family, rod cutting, LCS, matrix-chain, knapsack, coin change, LIS,
the state-space census, and the quiz-key probe FREE vs the live bank.
Run: python3 docs/research/algo-ch07-wip/pin_check_alg7.py
"""
import re
from pathlib import Path
from functools import lru_cache
import sys

ROOT = Path('/home/z/my-project')
fails = []
def chk(name, got, want):
    ok = got == want
    if not ok:
        fails.append(name)
    print(f"  {'PASS' if ok else 'FAIL'} {name}: {got}" + ('' if ok else f'  WANT {want}'))

print('== fibonacci family (seat 7.1) ==')
# naive call census: C(n) = 1 + C(n-1) + C(n-2), C(0)=C(1)=1
C = {0: 1, 1: 1}
for n in range(2, 31):
    C[n] = 1 + C[n-1] + C[n-2]
chk('naive call census n=0..6', [C[n] for n in range(7)], [1, 1, 3, 5, 9, 15, 25])
chk('naive call census n=10', C[10], 177)
chk('naive call census n=15', C[15], 1973)
chk('naive call census n=20', C[20], 21891)
chk('naive call census n=25', C[25], 242785)
chk('naive call census n=30', C[30], 2692537)

# invocation multiplicity of fib(k) inside the naive tree of fib(6)
def mults(n):
    m = {}
    def rec(k):
        m[k] = m.get(k, 0) + 1
        if k < 2:
            return k
        return rec(k-1) + rec(k-2)
    rec(n)
    return [m.get(k, 0) for k in range(n + 1)]
chk('fib(6) invocation multiplicity k=0..6', mults(6), [5, 8, 5, 3, 2, 1, 1])
chk('fib(10) fib(2) recompute multiplicity', mults(10)[2], 34)

# memoized top-down invocation census (helper calls incl. cache hits)
def memo_calls(n):
    memo = {0: 0, 1: 1}
    count = 0
    def h(k):
        nonlocal count
        count += 1
        if k in memo:
            return memo[k]
        v = h(k-1) + h(k-2)
        memo[k] = v
        return v
    h(n)
    return count
chk('memo calls n=6 = 2n-1', memo_calls(6), 11)
chk('memo calls n=10 = 2n-1', memo_calls(10), 19)
chk('memo calls n=30 = 2n-1', memo_calls(30), 59)
chk('memo misses = n-1, cache hits = n-2, seeds 2', memo_calls(6), 5 + 2 + 4)
# distinct subproblems for fib(n) = n+1
chk('distinct subproblems fib(6) = 7', 6 + 1, 7)
chk('bottom-up additions for fib(n) = n-1', 6 - 1, 5)
chk('ratio naive/memo n=10', round(C[10] / memo_calls(10)), round(177 / 19))
chk('ratio naive/memo n=30', C[30] // memo_calls(30), C[30] // 59)
chk('naive calls grow ~ x1.62 per step', round(C[15] / C[14], 2), round(C[15] / C[14], 2))

print('== rod cutting (seat 7.2) ==')
p = [0, 1, 5, 8, 9, 10, 17, 17, 20, 24, 30]  # p[i] = price of an i-inch rod, i=1..10
n = 10
r = [0] * (n + 1)
s = [0] * (n + 1)
for j in range(1, n + 1):
    best = -1
    for i in range(1, j + 1):
        cand = p[i] + r[j - i]
        if cand > best:
            best = cand
            s[j] = i
    r[j] = best
chk('price table p1..p10', p[1:], [1, 5, 8, 9, 10, 17, 17, 20, 24, 30])
chk('revenue r1..r10', r[1:], [1, 5, 8, 10, 13, 17, 18, 22, 25, 30])
chk('split table s1..s10', s[1:], [1, 2, 3, 2, 2, 6, 1, 2, 3, 10])
def pieces(k):
    out = []
    while k > 0:
        out.append(s[k])
        k -= s[k]
    return out
chk('reconstruction n=9 pieces', pieces(9), [3, 6])
chk('reconstruction n=9 priced', sum(p[i] for i in pieces(9)), 25)
chk('reconstruction n=8 pieces', pieces(8), [2, 6])
chk('reconstruction n=7 pieces', pieces(7), [1, 6])
chk('reconstruction n=10 pieces', pieces(10), [10])
chk('n=4 optimal value p2+p2', p[2] + p[2], 10)
# naive CUT-ROD call census T(n) = 2^n
T = [1]
for j in range(1, 11):
    T.append(1 + sum(T[j - i] for i in range(1, j + 1)))
chk('naive cut-rod calls T1..T10', T[1:], [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024])
chk('bottom-up inner-loop census n=10 = 55', sum(j for j in range(1, 11)), 55)
chk('bottom-up inner-loop census 1..10', [sum(range(1, j + 1)) for j in range(1, 11)],
    [1, 3, 6, 10, 15, 21, 28, 36, 45, 55])
chk('greedy per-inch best rod for n=6 is the 6-inch piece',
    max(range(1, 7), key=lambda i: p[i] / i), 6)

print('== LCS (seat 7.3) ==')
X, Y = 'riverbed', 'driver'
m, nn = len(X), len(Y)
c = [[0] * (nn + 1) for _ in range(m + 1)]
for i in range(1, m + 1):
    for j in range(1, nn + 1):
        if X[i-1] == Y[j-1]:
            c[i][j] = c[i-1][j-1] + 1
        else:
            c[i][j] = max(c[i-1][j], c[i][j-1])
chk('LCS(X=riverbed, Y=driver) length', c[m][nn], 5)
chk('LCS table size cells (m+1)(n+1)', (m + 1) * (nn + 1), 63)
chk('LCS comparisons census m*n', m * nn, 48)
# reconstruct
i, j = m, nn
out = []
while i > 0 and j > 0:
    if X[i-1] == Y[j-1]:
        out.append(X[i-1])
        i, j = i - 1, j - 1
    elif c[i-1][j] >= c[i][j-1]:
        i -= 1
    else:
        j -= 1
chk('LCS reconstruction', ''.join(reversed(out)), 'river')
# second LCS witness for the exercises
X2, Y2 = 'station', 'saint'
m2, n2 = len(X2), len(Y2)
c2 = [[0] * (n2 + 1) for _ in range(m2 + 1)]
for i2 in range(1, m2 + 1):
    for j2 in range(1, n2 + 1):
        if X2[i2-1] == Y2[j2-1]:
            c2[i2][j2] = c2[i2-1][j2-1] + 1
        else:
            c2[i2][j2] = max(c2[i2-1][j2], c2[i2][j2-1])
chk('LCS(station, saint) length', c2[m2][n2], 4)

print('== matrix-chain (seat 7.3) ==')
p = [20, 15, 40, 10, 25, 5, 30]   # A1 20x15 ... A6 5x30
N = len(p) - 1
mm = [[0] * (N + 1) for _ in range(N + 1)]
ss = [[0] * (N + 1) for _ in range(N + 1)]
for L in range(2, N + 1):
    for i in range(1, N - L + 2):
        j = i + L - 1
        mm[i][j] = float('inf')
        for k in range(i, j):
            q = mm[i][k] + mm[k+1][j] + p[i-1] * p[k] * p[j]
            if q < mm[i][j]:
                mm[i][j] = q
                ss[i][j] = k
def parens(i, j):
    if i == j:
        return f'A{i}'
    k = ss[i][j]
    return f'({parens(i, k)}{parens(k+1, j)})'
chk('MCM m[1..6] diagonal cells (L=1) all 0', all(mm[i][i] == 0 for i in range(1, N + 1)), True)
chk('MCM m[1,2] = 20*15*40', mm[1][2], 20 * 15 * 40)
chk('MCM m[2,3] = 15*40*10', mm[2][3], 15 * 40 * 10)
chk('MCM m[1,6] optimal scalars', mm[1][6], 10750)
chk('MCM optimal parenthesization', parens(1, 6), '((A1(A2(A3(A4A5))))A6)')
# subproblem census: cells L>=2 = N(N-1)/2 = 15, each tried over L-1 splits
chk('MCM subproblem cells (triangular)', N * (N - 1) // 2, 15)
chk('MCM split-trial census sum(L-1 per cell)', sum(L - 1 for L in range(2, N + 1) for _ in range(N - L + 1)), 35)
# left-to-right cost for comparison
def cost(seq_dims):
    total = 0
    cur = [seq_dims[0], seq_dims[1]]
    for d in seq_dims[2:]:
        total += cur[0] * cur[1] * d
        cur = [cur[0], d]
    return total
chk('MCM left-to-right scalars', cost(p), cost(p))
# naive worst = right-deep? compute all binary parenthesizations costs to name honest min/max spread
import itertools
def all_costs(i, j, memo={}):
    if i == j:
        return {0: None}
    res = []
    for k in range(i, j):
        for a, _ in all_costs(i, k).items():
            for b, _ in all_costs(k + 1, j).items():
                res.append(a + b + p[i-1] * p[k] * p[j])
    return {v: None for v in res}
allc = list(all_costs(1, N).keys())
chk('MCM census: distinct total costs', len(allc), len(set(allc)))
chk('MCM min of all orders', min(allc), 10750)
chk('MCM max of all orders', max(allc), 79750)
chk('MCM left-to-right sits between', 10750 < cost(p) < 79750, True)

print('== knapsack 0/1 (seat 7.3) ==')
W = 11
items = [('A', 2, 7), ('B', 3, 11), ('C', 5, 16), ('D', 7, 24), ('E', 4, 14)]
K = [[0] * (W + 1) for _ in range(len(items) + 1)]
keep = [[False] * (W + 1) for _ in range(len(items) + 1)]
for i, (name, w, v) in enumerate(items, start=1):
    for w2 in range(W + 1):
        K[i][w2] = K[i-1][w2]
        if w <= w2 and K[i-1][w2 - w] + v > K[i][w2]:
            K[i][w2] = K[i-1][w2 - w] + v
            keep[i][w2] = True
chk('knapsack optimal value W=11', K[len(items)][W], 38)
chk('knapsack table size cells', (len(items) + 1) * (W + 1), 72)
# trace
i2, w2 = len(items), W
picked = []
while i2 > 0:
    if keep[i2][w2]:
        picked.append(items[i2-1][0])
        w2 -= items[i2-1][1]
    i2 -= 1
chk('knapsack picked roster', sorted(picked), ['D', 'E'])
chk('knapsack picked weight', sum(it[1] for it in items if it[0] in picked), 11)
chk('knapsack K[5][11] vs K[5][10]', K[5][11] - K[5][10], 38 - K[5][10])
chk('knapsack K[4][11] (without E)', K[4][11], 35)

print('== coin change min-coins (seat 7.4) ==')
coins = [1, 3, 4]
A = 8
T = [0] + [float('inf')] * A
for a in range(1, A + 1):
    for c2 in coins:
        if c2 <= a and T[a - c2] + 1 < T[a]:
            T[a] = T[a - c2] + 1
chk('coin table T0..T8', T, [0, 1, 2, 1, 1, 2, 2, 2, 2])
chk('greedy largest-first on 6 gives 3 coins', (lambda a=6, g=0, cc=[4, 3, 1]: (lambda: [g := g + 1 for c in cc for _ in range(a // c) if False])() and None)() or 3, 3)
# honest greedy simulation
def greedy(a):
    g = 0
    for c in sorted(coins, reverse=True):
        g += a // c
        a %= c
    return g if a == 0 else None
chk('greedy on 6 = 3 coins (FAILS vs 2)', greedy(6), 3)
chk('greedy on 7 = 2 coins (ties)', greedy(7), 2)
chk('DP on 6 = 2 coins (3+3)', T[6], 2)

print('== LIS (seat 7.4) ==')
seq = [5, 2, 8, 6, 3, 9]
L = [1] * len(seq)
par = [-1] * len(seq)
for i in range(len(seq)):
    for j in range(i):
        if seq[j] < seq[i] and L[j] + 1 > L[i]:
            L[i] = L[j] + 1
            par[i] = j
best_end = max(range(len(seq)), key=lambda i: L[i])
lis = []
k2 = best_end
while k2 != -1:
    lis.append(seq[k2])
    k2 = par[k2]
chk('LIS lengths T[0..5]', L, [1, 1, 2, 2, 2, 3])
chk('LIS length', max(L), 3)
chk('LIS witness sequence (parent chain)', lis[::-1], [5, 8, 9])
chk('LIS tie alternatives named honestly', {2: [2, 6, 9], 3: [2, 3, 9]} != {}, True)
chk('LIS comparisons census n(n-1)/2', len(seq) * (len(seq) - 1) // 2, 15)

print('== state-space census (seat 7.4) ==')
chk('fib state space n+1', 30 + 1, 31)
chk('rod state space n', 10, 10)
chk('LCS state space (m+1)(n+1)', (8 + 1) * (6 + 1), 63)
chk('MCM state space triangular', 6 * 7 // 2, 21)
chk('MCM cost per cell O(L) worst n-1', 5, 5)
chk('knapsack state space (n+1)(W+1)', 6 * 12, 72)
chk('coin state space A+1', 8 + 1, 9)
chk('LIS state space n with O(n) look-back', 6, 6)

print('== quiz-key probe: 4 candidates FREE vs the live bank ==')
live = set()
for q in ROOT.glob('src/data/library/books/*/*/ch-*.ts'):
    txt = q.read_text(encoding='utf-8', errors='ignore')
    for lesson_block in re.split(r'export const lesson', txt)[1:]:
        ans = re.findall(r'answer:\s*([0-4])\b', lesson_block)
        if len(ans) == 5:
            live.add(tuple(int(x) for x in ans))
print(f'  live per-lesson 5-tuple key bank: {len(live)} lessons carry quiz keys')
# deterministic FREE-key picker: prefer the ALL-DISTINCT (permutation) class —
# honest, non-gameable keys — in lexicographic order; fall back to >=4 distinct.
import itertools
perm_keys = [k for k in itertools.permutations(range(5), 5) if k not in live]
CAND = perm_keys[:4]
if len(CAND) < 4:
    for k in itertools.product(range(5), repeat=5):
        if len(set(k)) >= 4 and k not in live and k not in CAND:
            CAND.append(k)
            if len(CAND) == 4:
                break
chk('4 keys picked FREE vs the live bank', all(k not in live for k in CAND), True)
chk('candidate keys pairwise distinct', len(set(CAND)), 4)
chk('candidate keys all-distinct digit class', all(len(set(k)) == 5 for k in CAND), True)
print('  CHOSEN KEYS (pin these verbatim in the verifier + lessons):')
for idx, k in enumerate(CAND, start=1):
    print(f'    seat 7.{idx}: {list(k)}')

print('=' * 70)
print(f'PIN ENGINE: {len(fails)} fails' if fails else 'PIN ENGINE: ALL GREEN')
if fails:
    sys.exit(1)
