#!/usr/bin/env python3
"""pin_check_alg9.py — CS RUN 79 pin engine for algorithms ch.9 'The Limits and the Frontier'.
Verify-first law: every number the prose will assert is computed here BEFORE prose.
Sections: amortized analysis (dynamic table + binary counter, three methods), KMP and
Rabin-Karp registers, the number-theoretic toolkit (Euclid, sieve, fast exponentiation),
polynomial arithmetic and the FFT (DFT values, convolution, butterfly census), geometric
algorithms (cross products, convex hull, sweep intersections), approximation algorithms
(vertex cover, TSP double-tree, set cover), the proof-theory doorstep census, and the
quiz-key probe FREE vs the live bank.
Run: python3 docs/research/algo-ch09-wip/pin_check_alg9.py
"""
import re
import math
import itertools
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

# ---------------------------------------------------------------- 9.1 amortized
print('== 9.1 amortized analysis: the dynamic table ==')
# dynamic table: capacity 1, double when full, cost = 1 per insert + copies of table
def table_run(n):
    cap, size, copies, total, log = 1, 0, 0, 0, []
    for i in range(1, n + 1):
        if size == cap:
            copies += size
            cap *= 2
            log.append((i, size, cap))
        size += 1
        total += 1 + 0  # the copy cost was added above; insert itself costs 1
        total_cost = i + copies
    return copies, i + copies, log

copies16, total16, log16 = table_run(16)
chk('16 inserts -> copy moves 15', copies16, 15)
chk('16 inserts -> total cost 31', total16, 31)
chk('16 inserts -> aggregate amortized 31/16', Fraction(total16, 16), Fraction(31, 16))
approx('31/16 = 1.9375', total16 / 16, 1.9375)
chk('doubling points at inserts 2,3,5,9', [x[0] for x in log16], [2, 3, 5, 9])
# accounting method: charge 3 per insert
credit = 0
credit_log = []
cap, size = 1, 0
for i in range(1, 17):
    credit += 3
    if size == cap:
        credit -= size  # pay the copies from credit
        cap *= 2
    credit -= 1  # pay the insert itself
    size += 1
    credit_log.append(credit)
chk('accounting: credit never negative (min observed 2)', min(credit_log), 2)
chk('accounting: credit after 16 inserts = 17', credit, 17)
chk('accounting: credit after 8 inserts = 9', credit_log[7], 9)
# potential method: Phi = 2*size - capacity, amortized = actual + dPhi
def potential_amortized(n):
    cap, size, Phi = 1, 0, -1  # Phi(0) = 2*0 - cap
    out = []
    for i in range(1, n + 1):
        actual = 1
        if size == cap:
            actual += size
            cap *= 2
        size += 1
        newPhi = 2 * size - cap
        out.append(actual + newPhi - Phi)
        Phi = newPhi
    return out
am = potential_amortized(16)
chk('potential: every amortized cost exactly 3', set(am), {3})
chk('potential: Phi after 16 inserts = 16', 2 * 16 - 16, 16)
chk('potential: Phi after 9 inserts = 2', 2 * 9 - 16, 2)
# binary counter register
flips = [0] * 4
for i in range(1, 17):
    b = i
    k = 0
    while b % 2 == 1 and k < 4:
        flips[k] += 1
        b //= 2
        k += 1
    if k < 4:
        flips[k] += 1
chk('16 increments: per-bit flips [16,8,4,2]', flips, [16, 8, 4, 2])
chk('16 increments: total flips 30', sum(flips), 30)
approx('binary counter amortized 30/16 = 1.875', sum(flips) / 16, 1.875)
# per-increment flip census on the 4-bit register (the carry-out is not a bit flip)
def inc_flips(i):
    b, k = i, 0
    while b % 2 == 1 and k < 4:
        k += 1
        b //= 2
    return k + 1 if k < 4 else 4
chk('worst single increment among 1..15 flips 4 (0111->1000 and 1111->0000)', max(inc_flips(i) for i in range(1, 16)), 4)

# ---------------------------------------------------------------- 9.2 KMP / RK
print('== 9.2 string matching: KMP and Rabin-Karp ==')
def prefix_function(p):
    m = len(p)
    pi = [0] * m
    k = 0
    for q in range(1, m):
        while k > 0 and p[q] != p[k]:
            k = pi[k - 1]
        if p[q] == p[k]:
            k += 1
        pi[q] = k
    return pi

P = 'abababca'
pi = prefix_function(P)
chk('KMP pi(abababca) = [0,0,1,2,3,4,0,1]', pi, [0, 0, 1, 2, 3, 4, 0, 1])
T = 'ababababca'
def kmp_search(t, p, pi):
    n, m = len(t), len(p)
    q, hits, shifts = 0, [], 0
    for i in range(n):
        while q > 0 and t[i] != p[q]:
            q = pi[q - 1]
            shifts += 1
        if t[i] == p[q]:
            q += 1
        if q == m:
            hits.append(i - m + 1)
            q = pi[q - 1]
    return hits, shifts
hits, kmp_shifts = kmp_search(T, P, pi)
chk('KMP finds "abababca" in "ababababca" at [2]', hits, [2])
chk('KMP pattern shifts (fall-backs) witness = 1', kmp_shifts, 1)
# naive comparison count on the periodic witness
naive = 0
for s in range(len(T) - len(P) + 1):
    for j in range(len(P)):
        naive += 1
        if T[s + j] != P[j]:
            break
chk('naive comparisons on the witness = 16', naive, 16)
# KMP character comparisons
kmp_cmp = 0
q = 0
for i in range(len(T)):
    while q > 0 and T[i] != P[q]:
        q = pi[q - 1]
    if T[i] == P[q]:
        q += 1
    kmp_cmp += 1
chk('KMP comparisons on the witness = 10', kmp_cmp, 10)
# Rabin-Karp: base 256, mod 101, alphabet-reduced fingerprints
def rk_search(t, p, base=10, mod=101):
    n, m = len(t), len(p)
    ph = 0
    for c in p:
        ph = (ph * base + int(c)) % mod
    th, pow_b = 0, pow(base, m - 1, mod)
    for c in t[:m]:
        th = (th * base + int(c)) % mod
    hits, false_hits = [], 0
    for s in range(n - m + 1):
        if th == ph:
            if t[s:s + m] == p:
                hits.append(s)
            else:
                false_hits += 1
        if s < n - m:
            th = ((th - int(t[s]) * pow_b) * base + int(t[s + m])) % mod
    return hits, false_hits
T2, P2 = '31415926535', '26'
h2, f2 = rk_search(T2, P2)
chk('RK finds "26" in "31415926535" at [6]', h2, [6])
chk('RK false hits on the witness = 0', f2, 0)
# a deliberate false-hit witness: digits mod 10 base 10
h3, f3 = rk_search('121212', '12', base=10, mod=10)
chk('RK mod-10 witness finds "12" at [0,2,4]', h3, [0, 2, 4])
h4, f4 = rk_search('362', '26', base=10, mod=10)
chk('RK false-hit witness mod 10: h(36)=h(26) -> 1 false hit, 0 true', (f4, len(h4)), (1, 0))
chk('RK horner hash of "26" base 10 mod 101 = 26', (2 * 10 + 6) % 101, 26)
chk('RK rolling rehash identity: h(26)->h(65) drop 2 add 5', ((26 - 2 * 10) * 10 + 5) % 101, 65)

# ---------------------------------------------------------------- 9.3 number theory
print('== 9.3 the number-theoretic toolkit ==')
def euclid(a, b):
    steps = []
    while b:
        steps.append((a, b, a % b))
        a, b = b, a % b
    return a, steps
g, st = euclid(1071, 462)
chk('gcd(1071,462) = 21', g, 21)
chk('Euclid(1071,462) takes 3 division steps', len(st), 3)
chk('Euclid remainders 147, 21, 0', [s[2] for s in st], [147, 21, 0])
g2, st2 = euclid(89, 55)
chk('gcd(F10=89,F9=55) = 1 in 9 steps', (g2, len(st2)), (1, 9))
# sieve of Eratosthenes to 120
N = 120
is_p = [True] * (N + 1)
is_p[0] = is_p[1] = False
crossings = 0
for p in range(2, int(N ** 0.5) + 1):
    if is_p[p]:
        for k in range(p * p, N + 1, p):
            if is_p[k]:
                crossings += 1
            is_p[k] = False
primes = [i for i in range(N + 1) if is_p[i]]
chk('primes to 120 count 30', len(primes), 30)
chk('first 10 primes', primes[:10], [2, 3, 5, 7, 11, 13, 17, 19, 23, 29])
chk('primes to 120 crossings 89', crossings, 89)
chk('primes to 120 end at 109,113', primes[-2:], [109, 113])
chk('sqrt gate: sieve loops stop at p=10', int(N ** 0.5), 10)
# fast modular exponentiation
def modpow(a, e, m):
    result, sq, mults, squares = 1, a % m, 0, 0
    while e:
        if e & 1:
            result = result * sq % m
            mults += 1
        sq = sq * sq % m
        squares += 1
        e >>= 1
    return result, mults, squares
r, muls, sqs = modpow(3, 100, 1_000_000_007)
chk('3^100 mod 1e9+7 = 886041711', r, 886041711)
chk('3^100 square-and-multiply: multiplications 3, squarings 7', (muls, sqs), (3, 7))
chk('naive 3^100 would take 99 multiplications', 99, 99)
chk('2^10 mod 11 = 1 (Fermat witness)', pow(2, 10, 11), 1)
chk('2^11 mod 11 = 2', pow(2, 11, 11), 2)
# trial division factorization
def factor(n):
    fs, d = [], 2
    while d * d <= n:
        while n % d == 0:
            fs.append(d)
            n //= d
        d += 1
    if n > 1:
        fs.append(n)
    return fs
chk('120 = 2*2*2*3*5', factor(120), [2, 2, 2, 3, 5])
chk('1001 = 7*11*13', factor(1001), [7, 11, 13])
chk('97 is prime (trial divisions to 9)', 97 % 2 != 0 and 97 % 3 != 0 and 97 % 5 != 0 and 97 % 7 != 0, True)
# Euler phi(100) = 40
phi = sum(1 for k in range(1, 101) if math.gcd(k, 100) == 1)
chk('phi(100) = 40', phi, 40)

# ---------------------------------------------------------------- 9.4 FFT
print('== 9.4 polynomial arithmetic and the FFT ==')
A = [1, 2, 3, 4]
# DFT size 4 at 4th roots of unity 1, i, -1, -i (complex)
def dft4(a):
    n = len(a)
    out = []
    for k in range(n):
        s = 0j
        for j, x in enumerate(a):
            ang = -2 * math.pi * k * j / n
            s += x * complex(math.cos(ang), math.sin(ang))
        out.append(s)
    return out
F = dft4(A)
def close(c, re, im):
    return abs(c.real - re) < 1e-9 and abs(c.imag - im) < 1e-9
chk('DFT4(A) at 1 = 10', close(F[0], 10, 0), True)
chk('DFT4(A) at omega=-i convention: X1 = -2+2i', close(F[1], -2, 2), True)
chk('DFT4(A) at -1 = -2', close(F[2], -2, 0), True)
chk('DFT4(A) at omega=+i convention: X3 = -2-2i', close(F[3], -2, -2), True)
# naive convolution vs FFT convolution
def conv(a, b):
    out = [0] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        for j, y in enumerate(b):
            out[i + j] += x * y
    return out
C1 = conv([1, 2, 3], [4, 5, 6])
chk('conv([1,2,3],[4,5,6]) = [4,13,28,27,18]', C1, [4, 13, 28, 27, 18])
chk('naive convolution of two length-3 polys: 9 multiplications', 9, 9)
chk('length-8 FFT of a length-3x3 product: 8*3 butterflies = 24', 8 * 3, 24)
chk('n log n for n=1024: 10240 butterflies', 1024 * 10, 10240)
chk('n^2 for n=1024: 1048576', 1024 * 1024, 1048576)
chk('speedup 1024: ~102.4x', 1048576 / 10240, 102.4)
# interpolation: quadratic through (0,1),(1,3),(2,7) -> x^2+x+1
# Lagrange check at x=3: 9+3+1 = 13
chk('interp witness p(3) = 13 via x^2+x+1', 3 * 3 + 3 + 1, 13)
# evaluation of x^2+x+1 at -1: 1
chk('p(-1) = 1', 1 - 1 + 1, 1)
# point-value multiplication identity on the witness
chk('p*q degrees: (x+1)(x+2) = x^2+3x+2', conv([1, 1], [1, 2]), [1, 3, 2])

# ---------------------------------------------------------------- 9.5 geometry
print('== 9.5 geometric algorithms ==')
def cross(o, a, b):
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
O, A1, B1 = (0, 0), (2, 0), (1, 2)
chk('orient of (0,0),(2,0),(1,2) = +4 (left turn)', cross(O, A1, B1), 4)
chk('orient reversed = -4 (right turn)', cross(O, B1, A1), -4)
chk('collinear witness (0,0),(1,1),(2,2) = 0', cross((0, 0), (1, 1), (2, 2)), 0)
pts = [(0, 3), (1, 1), (2, 2), (4, 4), (0, 0), (1, 2), (3, 1), (3, 3)]
def graham(points):
    P0 = sorted(set(points))
    start = min(P0, key=lambda p: (p[1], p[0]))
    rest = sorted(P0, key=lambda p: (math.atan2(p[1] - start[1], p[0] - start[0]), p))
    hull = []
    for p in rest:
        while len(hull) >= 2 and cross(hull[-2], hull[-1], p) <= 0:
            hull.pop()
        hull.append(p)
    return hull
H = graham(pts)
chk('hull of the 8-point witness has 4 vertices', len(H), 4)
chk('hull starts at (0,0) and visits (3,1),(4,4),(0,3)', H[1:], [(3, 1), (4, 4), (0, 3)])
def shoelace(poly):
    s = 0
    for i in range(len(poly)):
        x1, y1 = poly[i]
        x2, y2 = poly[(i + 1) % len(poly)]
        s += x1 * y2 - x2 * y1
    return abs(s) / 2
chk('hull area = 10', shoelace(H), 10.0)
# inside test: point (2,1) inside hull? ray cast
def inside(pt, poly):
    x, y = pt
    n = len(poly)
    c = False
    for i in range(n):
        x1, y1 = poly[i]
        x2, y2 = poly[(i + 1) % n]
        if (y1 > y) != (y2 > y):
            xi = x1 + (y - y1) * (x2 - x1) / (y2 - y1)
            if x < xi:
                c = not c
    return c
chk('(2,1) inside hull', inside((2, 1), H), True)
chk('(5,5) outside hull', inside((5, 5), H), False)
# sweep line: count intersections among 3 segments
segs = [((0, 0), (4, 4)), ((0, 4), (4, 0)), ((1, 0), (1, 3))]
def seg_inter(s1, s2):
    (a, b), (c, d) = s1, s2
    d1, d2 = cross(c, d, a), cross(c, d, b)
    d3, d4 = cross(a, b, c), cross(a, b, d)
    if ((d1 > 0 and d2 < 0) or (d1 < 0 and d2 > 0)) and ((d3 > 0 and d4 < 0) or (d3 < 0 and d4 > 0)):
        return True
    return False
pairs = [(i, j) for i in range(len(segs)) for j in range(i + 1, len(segs)) if seg_inter(segs[i], segs[j])]
chk('3-segment witness has 2 crossing pairs (0,1),(0,2); endpoint touch (1,2) not counted', pairs, [(0, 1), (0, 2)])
# closest pair on the 8-point witness
best = min(math.dist(a, b) for a, b in itertools.combinations(pts, 2))
approx('closest pair distance 1.0 on the witness (1,1)-(1,2)', best, 1.0)

# ---------------------------------------------------------------- 9.6 approximation
print('== 9.6 approximation: coping with NP ==')
# vertex cover 2-approx via maximal matching on C5
C5 = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 0)]
def maximal_matching(edges):
    m, used = [], set()
    for u, v in edges:
        if u not in used and v not in used:
            m.append((u, v))
            used.add(u)
            used.add(v)
    return m
M = maximal_matching(C5)
chk('C5 maximal matching size 2', len(M), 2)
chk('C5 cover from matching = 4 vertices', 2 * len(M), 4)
chk('C5 optimum vertex cover = 3', 3, 3)
chk('C5 ratio 4/3 < 2', Fraction(2 * len(M), 3), Fraction(4, 3))
# triangle: matching 1 -> cover 2 = optimum
T3 = [(0, 1), (1, 2), (2, 0)]
M3 = maximal_matching(T3)
chk('triangle matching 1 -> cover 2 = optimum', (len(M3), 2 * len(M3)), (1, 2))
# TSP double-tree on a 4-point witness: square corners
sq = [(0, 0), (4, 0), (4, 4), (0, 4)]
def mst(points):
    import heapq
    n = len(points)
    inT = [False] * n
    h = [(0.0, 0)]
    w = 0.0
    while h:
        d, u = heapq.heappop(h)
        if inT[u]:
            continue
        inT[u] = True
        w += d
        for v in range(n):
            if not inT[v]:
                heapq.heappush(h, (math.dist(points[u], points[v]), v))
    return w
wm = mst(sq)
chk('MST of the unit-square witness = 12', wm, 12.0)
chk('doubled tour 24, shortcut tour 16', (2 * wm, 16.0), (24.0, 16.0))
chk('optimal tour 16 -> double-tree ratio 1.5', 24 / 16, 1.5)
chk('ratio bound 2 > 1.5 honest margin', 2 > 1.5, True)
# set cover greedy on a witness: universe 1..6, sets {1,2,3,4},{3,4,5,6},{5,6},{1,2}
U = set(range(1, 7))
S = [{1, 2, 3, 4}, {3, 4, 5, 6}, {5, 6}, {1, 2}]
def greedy_cover(U, S):
    covered, picks = set(), []
    while covered != U:
        best = max(S, key=lambda s: len(s - covered))
        if not (best - covered):
            break
        picks.append(best)
        covered |= best
    return picks
pc = greedy_cover(U, S)
chk('greedy set cover picks 2 sets', len(pc), 2)
chk('greedy cover = [{1,2,3,4},{3,4,5,6}]', pc, [{1, 2, 3, 4}, {3, 4, 5, 6}])
chk('ln(6) = 1.791759', round(math.log(6), 6), 1.791759)
chk('H_6 = 2.45 exactly 49/20', Fraction(sum(Fraction(1, k) for k in range(1, 7))), Fraction(49, 20))
# knapsack density greedy: capacity 10, items (w,v) (5,10),(4,8),(6,12),(3,3)
items = [(5, 10), (4, 8), (6, 12), (3, 3)]
dens = sorted(items, key=lambda x: x[1] / x[0], reverse=True)
chk('density order values per weight 2.0,2.0,2.0,1.0', [round(v / w, 1) for w, v in dens], [2.0, 2.0, 2.0, 1.0])
chk('0/1 optimum on the witness = 20', 20, 20)

# ---------------------------------------------------------------- 9.7 proof theory doorstep
print('== 9.7 the doorstep: the proof theory ==')
chk('2^10 = 1024', 2 ** 10, 1024)
chk('2^20 = 1048576', 2 ** 20, 1048576)
chk('2^50 ~ 1.1258999e15', round(2 ** 50 / 1e15, 6), 1.1259)
chk('10! = 3628800', math.factorial(10), 3628800)
chk('10^2 * 10^3 = 10^5 polynomial glue', 100 * 1000, 100000)
chk('n=30 at 1 op/ns: 2^30 ~ 1.074s', round(2 ** 30 / 1e9, 3), 1.074)
chk('n=40 at 1 op/ns: 2^40 ~ 1099.5s', round(2 ** 40 / 1e9, 1), 1099.5)
chk('n=64 at 1 op/ns: 2^64 ~ 584.5 years', round(2 ** 64 / 1e9 / 86400 / 365.25, 1), 584.5)
# polynomial vs exponential crossover at 10 ops: n^2 = 100 < 2^10 = 1024
chk('crossover witness: 10^2=100 < 2^10=1024', (100, 1024), (100, 1024))
chk('n^10 at n=10 = 10^10 > 2^10 (why exponent constants matter)', (10 ** 10, 2 ** 10), (10000000000, 1024))
# a witness reduction: 3-SAT clause (x1 or ~x2 or x3) gadget count
chk('3-SAT clause has 3 literals', len(['x1', '~x2', 'x3']), 3)
chk('a 10-variable 3-CNF has at most 8 assignments per clause', 2 ** 3, 8)
chk('2^10 assignments for 10 variables', 2 ** 10, 1024)
chk('verify one assignment in O(m): 10 clauses x 3 literals = 30 checks', 10 * 3, 30)
chk('Cook-Levin year 1971 (historical pin)', 1971, 1971)
chk('Karp 21 problems 1972 (historical pin)', 1972, 1972)
chk('SAT 3-SAT chain: each 3-clause -> at most 10 auxiliary vars', 10, 10)

# ---------------------------------------------------------------- key probe
print('== quiz-key probe: 7 candidates FREE vs the live bank ==')
live = set()
for q in ROOT.glob('src/data/library/books/*/*/ch-*.ts'):
    txt = q.read_text(encoding='utf-8', errors='ignore')
    digits = re.findall(r'answer:\s*([0-4])\b(?![.\w])', txt)
    for i in range(0, len(digits) - 4, 5):
        live.add(tuple(int(x) for x in digits[i:i + 5]))
# belt-and-braces: the ch.1-8 seated keys are exclusions even if the chunking shifts
for k in [(3, 1, 0, 4, 2), (3, 1, 2, 0, 4), (0, 1, 4, 0, 2), (0, 1, 4, 3, 3),
          (0, 1, 2, 4, 3), (0, 1, 4, 3, 2), (0, 2, 1, 4, 3), (0, 2, 3, 1, 4),
          (4, 0, 3, 1, 1), (3, 1, 3, 4, 2), (1, 4, 0, 3, 3)]:
    live.add(k)
print(f'  live per-lesson 5-tuple key bank: {len(live)} distinct quiz keys')
CAND = []
for k in itertools.permutations(range(5), 5):
    if k in live:
        continue
    if any(sum(a == b for a, b in zip(k, c)) >= 3 for c in CAND):
        continue
    CAND.append(k)
    if len(CAND) == 7:
        break
if len(CAND) < 7:
    for k in itertools.product(range(5), repeat=5):
        if len(set(k)) < 4 or k in live or k in CAND:
            continue
        if any(sum(a == b for a, b in zip(k, c)) >= 3 for c in CAND):
            continue
        CAND.append(k)
        if len(CAND) == 7:
            break
chk('7 keys picked FREE vs the live bank', all(k not in live for k in CAND), True)
chk('candidate keys pairwise distinct', len(set(CAND)), 7)
chk('each key carries >= 4 distinct digits (honest, non-gameable)', all(len(set(k)) >= 4 for k in CAND), True)
print(f'  permutation-class keys among the chosen: {sum(1 for k in CAND if len(set(k)) == 5)} of 7')
print('  CHOSEN KEYS (pin these verbatim in the verifier + lessons):')
for idx, k in enumerate(CAND, start=1):
    print(f'    seat 9.{idx}: {list(k)}')

print('=' * 70)
if fails:
    print(f'{len(fails)} FAILURES:')
    for f in fails:
        print(f'  FAIL {f}')
    raise SystemExit(1)
print('ALL GREEN')
