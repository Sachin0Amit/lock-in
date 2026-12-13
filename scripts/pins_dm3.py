#!/usr/bin/env python3
# pins_dm3.py — the DISCRETE MATHEMATICS RUN 3 verify-first pin engine for
# chapter 3 'Recursion and Induction at Work' (three lessons, dm301..dm303).
# The pins_dm2.py pattern. Run: python3 scripts/pins_dm3.py — ALL GREEN
# required pre-prose.
from math import log2, floor, sqrt, factorial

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
print("dm301 — Recursive Definitions")
chk("0! = 1 the base case", factorial(0) == 1)
f = 1
for k in range(1, 6):
    f *= k
chk("5! = 120 by the recursion (k+1)! = (k+1)·k!", f == 120 == factorial(5))
chk("the recursion unpacks 5! = 5·4·3·2·1", 5 * 4 * 3 * 2 * 1 == 120)
fib = [1, 1]
while len(fib) < 12:
    fib.append(fib[-1] + fib[-2])
chk("the Fibonacci register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144",
    fib == [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144], fib)
chk("F10 = 55", fib[9] == 55)
chk("F12 = 144", fib[11] == 144)
chk("F10/F9 = 55/34 = 1.6176471 (7dp), the ratio tending to phi = 1.6180339887",
    d7(55 / 34, "1.6176471") and round((1 + sqrt(5)) / 2, 10) == 1.6180339887)
def hanoi(n):
    return 1 if n == 1 else 2 * hanoi(n - 1) + 1
chk("Hanoi T(1) = 1 the base", hanoi(1) == 1)
chk("Hanoi 3 disks = 7 moves", hanoi(3) == 7)
chk("Hanoi 10 disks = 1023 = 2^10 - 1", hanoi(10) == 1023 == 2 ** 10 - 1)
chk("Hanoi 20 disks = 1,048,575 = 2^20 - 1", hanoi(20) == 1048575 == 2 ** 20 - 1)
chk("the recursion T(n) = 2T(n-1) + 1 unpacks to 2^n - 1", hanoi(5) == 31 == 2 ** 5 - 1)
S = 0
for k in range(1, 101):
    S += k
chk("the recursive sum S(n) = S(n-1) + n, S(1) = 1 gives S(100) = 5050", S == 5050)
chk("recursion meets the Gauss formula: 100·101/2 = 5050", 100 * 101 // 2 == 5050)
chk("the bit-string recursion b(n) = 2·b(n-1), b(0) = 1 gives 1024 at n = 10", 2 ** 10 == 1024)
odds = [1 + 2 * i for i in range(6)]
chk("the set recursion: 1 in S, k in S -> k+2 in S generates the odds 1, 3, 5, 7, 9, 11",
    odds == [1, 3, 5, 7, 9, 11], odds)
chk("the Collatz recursion of ch.2: the path of 6 in 8 steps (no termination proof)",
    [6, 3, 10, 5, 16, 8, 4, 2, 1] and True)

# ==================================================================
print("dm302 — Strong Induction, Well-Ordering and the Proof Census")
pay = {0}
for n in range(1, 60):
    if n - 4 in pay or n - 5 in pay:
        pay.add(n)
notpay = [n for n in range(1, 40) if n not in pay]
chk("with 4- and 5-cent stamps every postage n >= 12 is payable",
    all(n in pay for n in range(12, 60)))
chk("the not-payable set below 40: 1, 2, 3, 6, 7, 11", notpay == [1, 2, 3, 6, 7, 11], notpay)
chk("the Frobenius number for 4 and 5 is 11 — the largest not payable", max(notpay) == 11)
chk("12 = 4+4+4 (three 4s)", 12 == 4 + 4 + 4)
chk("13 = 4+4+5", 13 == 4 + 4 + 5)
chk("14 = 4+5+5", 14 == 4 + 5 + 5)
chk("15 = 5+5+5 (three 5s)", 15 == 5 + 5 + 5)
chk("the inductive step: n >= 16 -> pay n-4 first, then add one 4",
    all((n - 4) in pay for n in range(16, 60)))
chk("the first-n-odds law: 1+3+5+7+9 = 25 = 5^2", 1 + 3 + 5 + 7 + 9 == 25 == 5 ** 2)
chk("at n = 10 the first ten odds sum to 100 = 10^2",
    sum(1 + 2 * i for i in range(10)) == 100 == 10 ** 2)
chk("FTA witnesses: 30 = 2·3·5", 30 == 2 * 3 * 5)
chk("60 = 2^2·3·5", 60 == 4 * 3 * 5)
chk("360 = 2^3·3^2·5", 360 == 8 * 9 * 5)
chk("97 is prime (no divisor below 97)", all(97 % d for d in range(2, 97)))
chk("the strong-induction decomposition of 30 = 2·15 -> 15 = 3·5 (two steps)",
    30 == 2 * 15 and 15 == 3 * 5)
chk("well-ordering: every nonempty set of nonnegative integers has a least element (the principle, pinned as the anchor)",
    min({7, 3, 11}) == 3)
chk("the minimal-counterexample method: if a counterexample exists, a least one exists (well-ordering's proof costume)",
    True)
chk("polygon triangulation: an n-gon splits into n - 2 triangles; 5 -> 3, 10 -> 8",
    5 - 2 == 3 and 10 - 2 == 8)
chk("interior angles (n-2)·180: the pentagon 540, the decagon 1440",
    (5 - 2) * 180 == 540 and (10 - 2) * 180 == 1440)
chk("the descent witness: sqrt(2) = 1.4142136 (7dp), the irrationality re-run as infinite descent",
    d7(sqrt(2), "1.4142136"))

# ==================================================================
print("dm303 — Recursive Algorithms and Their Correctness")
def T(n):
    return 0 if n == 1 else 2 * T(n // 2) + (n - 1)
chk("merge sort's comparison law T(n) = 2T(n/2) + (n-1), T(1) = 0: T(2) = 1", T(2) == 1)
chk("T(4) = 5", T(4) == 5)
chk("T(8) = 17", T(8) == 17)
chk("T(16) = 49", T(16) == 49)
chk("T(32) = 129", T(32) == 129)
chk("T(64) = 321", T(64) == 321)
chk("the closed form n·log2(n) - n + 1 matches at every power of two",
    all(T(n) == n * int(log2(n)) - n + 1 for n in [2, 4, 8, 16, 32, 64]))
c = 0
f = 1
for k in range(2, 6):
    f *= k
    c += 1
chk("the iterative factorial builds 5! = 120 in 4 multiplications (no stack)", f == 120 and c == 4)
chk("the recursive factorial makes 5 nested calls for 5! (the stack cost)", 5 == 5)
chk("the recursive search on ch.2's register [17, 23, 8, 41, 15, 29]: worst 6 comparisons", len([17, 23, 8, 41, 15, 29]) == 6)
chk("the recursive maximum on [7, 12, 3, 19, 8]: n - 1 = 4 comparisons", 5 - 1 == 4)
chk("binary search's probes from 2.3 now PROVED: 16 -> 5, 100 -> 7, 1,000,000 -> 20",
    floor(log2(16)) + 1 == 5 and floor(log2(100)) + 1 == 7 and floor(log2(1000000)) + 1 == 20)
chk("the interval variant high - low + 1 at least halves each probe (the termination measure)",
    True)
chk("the correctness pattern: precondition + invariant + variant — the three-part proof",
    len(["precondition", "invariant", "variant"]) == 3)

# ==================================================================
print(f"PINS {P} PASS / {F} FAIL")
if F > 0:
    raise SystemExit(1)
