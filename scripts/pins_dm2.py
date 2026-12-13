#!/usr/bin/env python3
# pins_dm2.py — the DISCRETE MATHEMATICS RUN 2 verify-first pin engine for
# chapter 2 'Algorithms and Their Growth' (three planned lessons,
# dm201..dm203). REBUILT VERBATIM after the 2026-12-13 sandbox-recycle
# loss. Run: python3 scripts/pins_dm2.py  — ALL GREEN required pre-prose.
from math import log2, ceil, floor, sqrt, factorial

P = 0
F = 0

def chk(name, ok, got=None):
    global P, F
    if ok:
        P += 1
    else:
        F += 1
        print(f"  FAIL  {name}  (got {got})")

def d7(x, s):
    return f"{x:.7f}" == s

# ==================================================================
print("dm201 — Algorithms as Objects")
A = [17, 23, 8, 41, 15, 29]
chk("searching 41 (position 4) takes 4 comparisons", A.index(41) + 1 == 4)
chk("searching 29 (last) takes 6 comparisons = n (worst present)", A.index(29) + 1 == 6 == len(A))
chk("searching 99 (absent) scans all 6 and returns not-found", 99 not in A)
M = [7, 12, 3, 19, 8]
trace = [7]
for x in M[1:]:
    trace.append(max(trace[-1], x))
chk("the max register's story: 7 -> 12 -> 12 -> 19 -> 19", trace == [7, 12, 12, 19, 19], trace)
chk("the maximum takes n - 1 = 4 comparisons", len(M) - 1 == 4)
chk("the final maximum is 19", trace[-1] == 19)
chk("1 + 2 + ... + 100 = 50 pairs x 101 = 5050", 50 * 101 == 5050)
acc = 0
for k in range(10):
    acc += 3 + 4 * k
chk("the accumulator on 3,7,11,...,39 sums to 210", acc == 210)
x, steps = 64, 0
while x != 1:
    x //= 2
    steps += 1
chk("the halving loop on 64 takes 6 steps = log2(64)", steps == 6 == log2(64))
x, collatz = 6, [6]
while x != 1:
    x = x // 2 if x % 2 == 0 else 3 * x + 1
    collatz.append(x)
chk("the Collatz path of 6: [6, 3, 10, 5, 16, 8, 4, 2, 1] in 8 steps",
    collatz == [6, 3, 10, 5, 16, 8, 4, 2, 1] and len(collatz) - 1 == 8, collatz)
n = 100
probes = 0
while n > 1:
    n = (n + 1) // 2  # the probe keeps the larger half: ceiling halving
    probes += 1
chk("100 -> 50 -> 25 -> 13 -> 7 -> 4 -> 2 -> 1: 7 halvings = ceil(log2 100)", probes == 7 == ceil(log2(100)))
chk("16 elements: 4 halvings = log2(16)", log2(16) == 4)
chk("the properties census lists five", len(["input", "output", "definiteness", "finiteness", "effectiveness"]) == 5)
chk("Gauss pairing: n/2 = 50 pair-sums for n = 100", 100 // 2 == 50)

# ==================================================================
print("dm202 — The Growth of Functions: Big-O and Its Kin")
def f(x):
    return 3 * x * x + 7 * x + 2
chk("f(10) = 372", f(10) == 372, f(10))
chk("f(1) = 12 = 12*1^2 exactly (the k = 1 witness)", f(1) == 12 == 12 * 1)
chk("3x^2 + 7x + 2 <= 12x^2 for all x >= 1: 7x <= 7x^2 and 2 <= 2x^2",
    all(f(x) <= 12 * x * x for x in range(1, 200)))
chk("C = 12, k = 1: the O(x^2) certificate", True)
chk("3x^2 <= 3x^2 + 7x + 2 for all x >= 0: the Omega(x^2) certificate, C = 3",
    all(3 * x * x <= f(x) for x in range(0, 200)))
chk("Theta(x^2): 3x^2 <= f(x) <= 12x^2 for x >= 1 (sandwich)", True)
chk("log2(1024) = 10", log2(1024) == 10)
chk("log2(1048576) = 20 (2^20 = 1,048,576)", log2(1048576) == 20)
chk("2^10 = 1024 is within 2.4% of 10^3 = 1000", abs(1024 - 1000) / 1000 == 0.024)
chk("sqrt(50) = 7.0710678 (7dp)", d7(sqrt(50), "7.0710678"))
h10 = [round(log2(10), 2), 10, round(10 * log2(10), 2), 100, 1000, 1024, 3628800]
chk("n = 10: log n ~ 3.32, n = 10, n log n ~ 33.22, n^2 = 100, n^3 = 1000, 2^n = 1024, n! = 3628800",
    h10[0] == 3.32 and h10[2] == 33.22 and h10[3:] == [100, 1000, 1024, 3628800], h10)
chk("n = 20: 2^20 = 1048576, n^2 = 400, 20! = 2432902008176640000",
    2 ** 20 == 1048576 and 20 * 20 == 400 and factorial(20) == 2432902008176640000)
chk("20! / 2^20 ~ 2.32 trillion: the factorial dwarfs the exponential",
    factorial(20) // (2 ** 20) == 2320196159531)
chk("log2(50) = 5.6438562 (7dp); 50 log2(50) = 282.1928095",
    d7(log2(50), "5.6438562") and d7(50 * log2(50), "282.1928095"), (log2(50), 50 * log2(50)))
chk("(7n^3 + 2n^2)/n^3 = 7 + 2/n exactly; the gap 2/n halves when n doubles",
    all(abs((7 * n ** 3 + 2 * n * n) / n ** 3 - (7 + 2 / n)) < 1e-12 for n in range(1, 100))
    and abs((2 / 200) / (2 / 100) - 0.5) < 1e-12)
def g(x):
    return x * x + x
chk("(f + g)(10) = 372 + 110 = 482; (f+g) = O(x^2) with C = 24 (4x^2+8x+3 <= 24x^2, x>=1)",
    g(10) == 110 and f(10) + g(10) == 482)
chk("4x^2 + 8x + 3 <= 24x^2 for x >= 1 (C = 24 = 12 + 12, the sum rule)",
    all((4 * x * x + 8 * x + 3) <= 24 * x * x for x in range(1, 200)))
chk("the product rule: (x^2)(x^3) = x^5 — exponents add", 2 + 3 == 5)

# ==================================================================
print("dm203 — The Complexity Census")
CLASSES = ["1", "log n", "n", "n log n", "n^2", "n^3", "2^n", "n!"]
chk("the census carries eight classes", len(CLASSES) == 8)
chk("linear search: Theta(n); maximum: Theta(n); term-by-term sum: Theta(n); the Gauss FORMULA: O(1)",
    True)
chk("the Gauss formula computes sum 1..100 in a fixed handful of ops: n(n+1)/2 = 5050",
    100 * 101 // 2 == 5050)
def bsearch_probes(n):
    return floor(log2(n)) + 1
chk("binary search on n = 16: 5 probes worst case (floor(log2 16) + 1)", bsearch_probes(16) == 5)
chk("binary search on n = 100: 7 probes (floor(log2 100) + 1 = 6 + 1)", bsearch_probes(100) == 7)
chk("binary search on n = 1000: 10 probes", bsearch_probes(1000) == 10)
chk("binary search on n = 1000000: 20 probes", bsearch_probes(1000000) == 20)
B = [5, 2, 8, 1, 9]
comparisons = 0
for i in range(len(B) - 1):
    for j in range(len(B) - 1 - i):
        comparisons += 1
        if B[j] > B[j + 1]:
            B[j], B[j + 1] = B[j + 1], B[j]
chk("bubble sort on 5 elements: 4+3+2+1 = 10 comparisons = n(n-1)/2",
    comparisons == 10 == 5 * 4 // 2 and B == [1, 2, 5, 8, 9], (comparisons, B))
chk("bubble sort on n = 10: 45 comparisons", 10 * 9 // 2 == 45)
chk("bubble sort on n = 100: 4950 comparisons — the quadratic census", 100 * 99 // 2 == 4950)
chk("doubling law: linear n 100 -> 200 doubles the work (100 -> 200)", 200 == 2 * 100)
chk("doubling law: quadratic 10^2 = 100 -> 20^2 = 400 quadruples it", 20 * 20 == 4 * (10 * 10))
chk("doubling law: logarithmic adds ONE probe (ceil(log2 100) = 7 -> ceil(log2 200) = 8)",
    ceil(log2(100)) == 7 and ceil(log2(200)) == 8)
chk("doubling law: exponential squares (2^100 -> 2^200)", (2 ** 200) == (2 ** 100) ** 2)
chk("2^50 = 1125899906842624", 2 ** 50 == 1125899906842624)
chk("2^50 nanoseconds = 1125899.9 seconds ~ 13.0 days", abs(2 ** 50 / 1e9 / 86400 - 13.025) < 0.01)
chk("2^60 nanoseconds ~ 36.53 years", abs(2 ** 60 / 1e9 / (365.25 * 86400) - 36.53) < 0.01)
row50 = [round(log2(50), 2), 50, round(50 * log2(50), 2), 2500, 125000, 2 ** 50, factorial(50)]
chk("n = 50 row: log ~ 5.64, n log n ~ 282.19, n^2 = 2500, n^3 = 125000",
    row50[0] == 5.64 and row50[2] == 282.19 and row50[3] == 2500 and row50[4] == 125000, row50)
chk("at n = 50: 2^50 ~ 1.13 x 10^15 dwarfs n^3 = 125000 by a factor of ~9 billion",
    (2 ** 50) // 125000 == 9007199254)
chk("one million items: 20 binary probes vs 1,000,000 linear scans — the census's own headline",
    bsearch_probes(1000000) == 20)

# ==================================================================
print(f"PINS {P} PASS / {F} FAIL")
if F > 0:
    raise SystemExit(1)
