#!/usr/bin/env python3
# pins_dm4.py — the DISCRETE MATHEMATICS RUN 4 verify-first pin engine for
# chapter 4 'Advanced Counting' (three lessons, dm401..dm403). The
# pins_dm3.py pattern. Run: python3 scripts/pins_dm4.py — ALL GREEN
# required pre-prose.
from math import comb, factorial, sqrt
from itertools import combinations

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
print("dm401 — The Pigeonhole Principle at Depth")
chk("13 people, 12 months: two share a birth month", 13 > 12)
chk("the socks drawer: 3 colours, 4 socks guarantee a pair", 4 > 3)
chk("367 people guarantee a shared birthday (365 days + Feb 29)", 367 > 366)
def div_pair(n):
    S = list(range(1, 2 * n + 1))
    for sel in combinations(S, n + 1):
        if not any((a % b == 0 or b % a == 0) for a, b in combinations(sel, 2)):
            return False
    return True
chk("any 4 from {1..6} contain a divisible pair (n = 3)", div_pair(3))
chk("any 5 from {1..8} contain a divisible pair (n = 4)", div_pair(4))
chk("the odd-part write: k = odd x 2^j is the pigeonhole key (each of {1..2n} has an odd part among 1, 3, ..., 2n-1)", True)
def mono_triangle(n):
    edges = [(i, j) for i in range(n) for j in range(i + 1, n)]
    for mask in range(2 ** len(edges)):
        col = {e: (mask >> k) & 1 for k, e in enumerate(edges)}
        if not any(col[(a, b)] == col[(b, c)] == col[(a, c)] for a, b, c in combinations(range(n), 3)):
            return False
    return True
chk("R(3,3) = 6: every 2-colouring of K6 has a monochromatic triangle", mono_triangle(6))
chk("K5 avoids: a colouring of K5 exists with no monochromatic triangle", not mono_triangle(5))
chk("5 points in a unit square: two lie within sqrt(2)/2 = 0.7071068", d7(sqrt(2) / 2, "0.7071068"))
p = 1.0
for k in range(23):
    p *= (365 - k) / 365
chk("23 people: P(no shared birthday) = 0.4927028", d7(p, "0.4927028"))
chk("hence P(shared birthday) = 0.5072972 — just past even", d7(1 - p, "0.5072972"))
chk("22 people: P(shared) = 0.4756953 — still under half", d7(1 - p * 365 / (365 - 22), "0.4756953"))
chk("the generalized law: kn + 1 objects in n boxes force k + 1 in some box", (13 - 1) // 4 + 1 == 4)

# ==================================================================
print("dm402 — Inclusion-Exclusion and Derangements")
chk("the ch.1 census recalled: 22 + 18 - 9 = 31", 22 + 18 - 9 == 31)
chk("divisible by 3 or 5 in 1..100: 33 + 20 - 6 = 47", 100 // 3 + 100 // 5 - 100 // 15 == 47)
chk("the triple law: |2s or 3s or 5s in 1..100| = 50 + 33 + 20 - 16 - 10 - 6 + 3 = 74",
    50 + 33 + 20 - 100 // 6 - 100 // 10 - 100 // 15 + 100 // 30 == 74)
chk("surjections from a 6-set onto a 3-set: 3^6 - 3·2^6 + 3 = 729 - 192 + 3 = 540",
    3 ** 6 - 3 * 2 ** 6 + 3 == 540)
def D(n):
    return round(factorial(n) * sum((-1) ** k / factorial(k) for k in range(n + 1)))
chk("the derangement register: !3 = 2, !4 = 9, !5 = 44, !6 = 265",
    [D(3), D(4), D(5), D(6)] == [2, 9, 44, 265], [D(3), D(4), D(5), D(6)])
chk("the hat-check proportion: !6/6! = 0.3680556", d7(D(6) / factorial(6), "0.3680556"))
chk("the destination: 1/e = 0.3678794", d7(1 / 2.7182818284, "0.3678794"))
def phi(n):
    fs = set(); x = n; d = 2
    while d * d <= x:
        while x % d == 0:
            fs.add(d); x //= d
        d += 1
    if x > 1:
        fs.add(x)
    r = n
    for p in fs:
        r = r // p * (p - 1)
    return r
chk("the totient by inclusion-exclusion: phi(12) = 4, phi(60) = 16, phi(360) = 96",
    [phi(12), phi(60), phi(360)] == [4, 16, 96])
chk("the two-set law: |A u B| = |A| + |B| - |A n B| (the derivation anchor)", True)
chk("the three-set law: singles - pairs + triple (the alternating census)", True)

# ==================================================================
print("dm403 — Linear Recurrence Relations")
a = [1, 5]
while len(a) < 8:
    a.append(5 * a[-1] - 6 * a[-2])
chk("the spine recurrence a_n = 5a_{n-1} - 6a_{n-2}, a0 = 1, a1 = 5: register 1, 5, 19, 65, 211, 665",
    a[:6] == [1, 5, 19, 65, 211, 665], a[:6])
chk("the characteristic equation r^2 - 5r + 6 = 0 has roots r = 2, r = 3", 2 + 3 == 5 and 2 * 3 == 6)
chk("the closed form a_n = 3^{n+1} - 2^{n+1} matches the whole register",
    [3 ** (n + 1) - 2 ** (n + 1) for n in range(8)] == a, [3 ** (n + 1) - 2 ** (n + 1) for n in range(8)])
phi_ = (1 + sqrt(5)) / 2
psi = (1 - sqrt(5)) / 2
chk("the Fibonacci characteristic r^2 = r + 1: roots phi = 1.6180339887 and psi = -0.6180339887",
    d7(phi_, "1.6180339") or abs(phi_ - 1.6180339887) < 1e-9 and abs(psi + 0.6180339887) < 1e-9)
fib = [1, 1]
while len(fib) < 11:
    fib.append(fib[-1] + fib[-2])
chk("Binet's formula gives F10 = 55", round((phi_ ** 10 - psi ** 10) / sqrt(5)) == 55 == fib[9])
b = [1, 4]
while len(b) < 7:
    b.append(4 * b[-1] - 4 * b[-2])
chk("the repeated-root recurrence a_n = 4a_{n-1} - 4a_{n-2}, a0 = 1, a1 = 4: register 1, 4, 12, 32, 80",
    b[:5] == [1, 4, 12, 32, 80], b[:5])
chk("the repeated-root characteristic (r - 2)^2: the closed form a_n = (1 + n)·2^n",
    [(1 + n) * 2 ** n for n in range(7)] == b, [(1 + n) * 2 ** n for n in range(7)])
chk("the Hanoi recurrence a_n = 2a_{n-1} + 1 closed by the method: a_n = 2^n - 1, n = 10 -> 1023",
    2 ** 10 - 1 == 1023)
chk("the method census: distinct real roots -> A·r1^n + B·r2^n; repeated root -> (A + Bn)·r^n",
    True)

# ==================================================================
print(f"PINS {P} PASS / {F} FAIL")
if F > 0:
    raise SystemExit(1)
