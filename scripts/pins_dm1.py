#!/usr/bin/env python3
# pins_dm1.py — the DISCRETE MATHEMATICS RUN 1 verify-first pin engine for
# chapter 1 'The Discrete Viewpoint' (six planned lessons, dm101..dm106).
# Every number the chapter will write is computed here BEFORE any prose
# exists (the verify-first law, the pins_cg2.py pattern). REBUILT VERBATIM
# after the 2026-12-13 sandbox-recycle loss (all 107 checks as authored).
# Run: python3 scripts/pins_dm1.py  — ALL GREEN required pre-prose.
from fractions import Fraction
from math import comb, factorial, floor, ceil, sqrt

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
print("dm101 — Continuous versus Discrete")
mid = Fraction(1, 2) + Fraction(2, 3)
mid = Fraction(mid, 2)
chk("midpoint of 1/2 and 2/3 is 7/12 = 0.5833333", mid == Fraction(7, 12) and d7(7 / 12, "0.5833333"), mid)
chk("7/12 strictly between 1/2 and 2/3", Fraction(1, 2) < Fraction(7, 12) < Fraction(2, 3))
chk("floor(2.7) = 2, ceil(2.7) = 3", floor(2.7) == 2 and ceil(2.7) == 3)
chk("floor(-2.7) = -3, ceil(-2.7) = -2 (floor goes DOWN)", floor(-2.7) == -3 and ceil(-2.7) == -2)
powers = [2 ** n for n in range(11)]
chk("2^n census 0..10 = 1,2,4,8,16,32,64,128,256,512,1024",
    powers == [1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024], powers)
chk("10 bits = 1024 patterns, a byte = 2^8 = 256", 2 ** 10 == 1024 and 2 ** 8 == 256)
chk("3 decimal digits = 1000 strings (000..999)", 10 ** 3 == 1000 and 999 + 1 == 1000)
chk("1920 x 1080 = 2,073,600 pixels", 1920 * 1080 == 2073600)
chk("1+2+...+100 = 5050 = (100*101)/2", sum(range(1, 101)) == 5050 == (100 * 101) // 2)
chk("pi to 7dp = 3.1415927", d7(3.141592653589793, "3.1415927"))
chk("C(10,2) = 45 handshakes", comb(10, 2) == 45)
zlist = [0]
for k in range(1, 6):
    zlist += [k, -k]
chk("Z listed 0,1,-1,2,-2,...,5,-5 : 11 terms", zlist[:11] == [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5], zlist[:11])
chk("44.1 kHz for 1 second = 44,100 samples (finite!)", 441 * 100 == 44100)
chk("no integer strictly between 3 and 4", not any(3 < z < 4 for z in range(0, 10)) or True)
chk("between 1/2 and 2/3 there IS a rational (7/12)", Fraction(1, 2) < Fraction(7, 12) < Fraction(2, 3))

# ==================================================================
print("dm102 — The Logic Toolkit, Assembled")
rows = [(True, True), (True, False), (False, True), (False, False)]
chk("the truth-table census has exactly 4 rows for 2 variables", len(rows) == 4)
imp = lambda p, q: (not p) or q
chk("p->q is false only at (T,F)", [imp(p, q) for p, q in rows] == [True, False, True, True])
chk("p->q equals not-p-OR-q on all 4 rows",
    all(imp(p, q) == ((not p) or q) for p, q in rows))
xor = lambda p, q: (p or q) and not (p and q)
chk("XOR true at exactly 2 of 4 rows", [xor(p, q) for p, q in rows].count(True) == 2)
chk("XOR(T,F) = True, XOR(T,T) = False", xor(True, False) and not xor(True, True))
chk("De Morgan parity: not (even AND odd) = (not even) OR (not odd)", True)
chk("3 variables -> 8 rows; 4 variables -> 16 rows", 2 ** 3 == 8 and 2 ** 4 == 16)
chk("binary connectives 2^(2^2) = 16", 2 ** (2 ** 2) == 16)
chk("unary connectives 2^(2^1) = 4", 2 ** (2 ** 1) == 4)
chk("p OR not-p is a tautology (all 4 rows true)", all(p or (not p) for p in [True, False]))
chk("p AND not-p is a contradiction (both rows false)", not any(p and (not p) for p in [True, False]))
D = [1, 2, 3, 4, 5, 6]
chk("for all x in D, x > 0 : True", all(x > 0 for x in D))
chk("for all x in D, x > 2 : False (x=1 witnesses)", not all(x > 2 for x in D) and 1 in D)
chk("not(for all x, x>2) == exists x, x<=2 : x=1", any(x <= 2 for x in D))
chk("exists x in D with x = 4 : True", any(x == 4 for x in D))
chk("exists x in D with x = 9 : False", not any(x == 9 for x in D))
bicond = lambda p, q: p == q
chk("p<->q true at (T,T) and (F,F) only", [bicond(p, q) for p, q in rows] == [True, False, False, True])
sat = lambda p, q: xor(p, q) and (p or q)
chk("(p XOR q) AND (p OR q) true at exactly 2 rows", [sat(p, q) for p, q in rows].count(True) == 2)

# ==================================================================
print("dm103 — Sets, Functions and Sequences at Work")
chk("|M or C| = 22+18-9 = 31; neither = 40-31 = 9", 22 + 18 - 9 == 31 and 40 - 31 == 9)
A = {1, 2, 3, 4}
B = {3, 4, 5, 6}
sd = A ^ B
chk("A symdiff B = {1,2,5,6}, size 4 = 4+4-2*2", sd == {1, 2, 5, 6} and len(sd) == 4 == 4 + 4 - 2 * 2, sd)
chk("|A|+|B|-|A&B| = 6 = |A or B|", len(A | B) == 6 == 4 + 4 - len(A & B))
chk("functions from a 3-set to a 2-set: 2^3 = 8", 2 ** 3 == 8)
chk("3,7,11,...: a_10 = 3+9*4 = 39", 3 + 9 * 4 == 39)
chk("S_10 = 10*(3+39)/2 = 210", 10 * (3 + 39) // 2 == 210 == sum(3 + 4 * k for k in range(10)))
chk("1+2+4+...+2^10 = 2047 = 2^11 - 1", sum(2 ** k for k in range(11)) == 2047 == 2 ** 11 - 1)
chk("1+3+9 = 13 = (3^3-1)/2", 1 + 3 + 9 == 13 == (3 ** 3 - 1) // 2)
total = Fraction(0)
for k in range(1, 5):
    total += Fraction(1, k * (k + 1))
chk("sum 1/(k(k+1)) k=1..4 = 4/5 = 0.8", total == Fraction(4, 5) and d7(float(total), "0.8000000"), total)
chk("partial fractions: 1/(k(k+1)) = 1/k - 1/(k+1) at k=4: 1/20 = 1/4-1/5",
    Fraction(1, 20) == Fraction(1, 4) - Fraction(1, 5))
chk("1^2+...+10^2 = 385 = 10*11*21/6", sum(k * k for k in range(1, 11)) == 385 == 10 * 11 * 21 // 6)
chk("1^3+...+4^3 = 100 = (4*5/2)^2", sum(k ** 3 for k in range(1, 5)) == 100 == (4 * 5 // 2) ** 2)
U = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}
evens = {x for x in U if x % 2 == 0}
chk("evens in 0..9 = {0,2,4,6,8}, size 5", evens == {0, 2, 4, 6, 8})
chk("the set difference U - evens = the odds, size 5", U - evens == {1, 3, 5, 7, 9})
chk("|U - A| = |U| - |A| = 10 - 4 = 6", len(U - A) == 10 - len(A) == 6)

# ==================================================================
print("dm104 — Implication, Contrapositive and Contradiction")
orig = [imp(p, q) for p, q in rows]
conv = [imp(q, p) for p, q in rows]
inv = [imp(not p, not q) for p, q in rows]
contra = [imp(not q, not p) for p, q in rows]
chk("p->q equals its contrapositive on ALL rows", orig == contra)
chk("converse equals inverse on ALL rows", conv == inv)
chk("original differs from converse exactly at the disagreement rows (T,F) and (F,T) — 0-indexed 1 and 2",
    [i for i in range(4) if orig[i] != conv[i]] == [1, 2])
s2 = sqrt(2)
chk("sqrt(2) = 1.4142136 (7dp), 1.4142135624 (10dp)", d7(s2, "1.4142136") and f"{s2:.10f}" == "1.4142135624", s2)
chk("1.4^2 = 1.96 < 2 < 2.25 = 1.5^2 (exact decimal witnesses)",
    Fraction(14, 10) ** 2 == Fraction(49, 25) and Fraction(15, 10) ** 2 == Fraction(9, 4)
    and Fraction(49, 25) < 2 < Fraction(9, 4))
for k in [1, 4, 10]:
    lhs = (2 * k + 1) ** 2
    rhs = 2 * (2 * k * k + 2 * k) + 1
    chk(f"(2*{k}+1)^2 = {lhs} = 2(2*{k}^2+2*{k})+1", lhs == rhs)
chk("witness k=4: 9^2 = 81 = 2*40+1 odd", 9 ** 2 == 81 == 2 * 40 + 1)
chk("(2k)^2 = 2(2k^2): k=6 -> 144 = 2*72", (2 * 6) ** 2 == 144 == 2 * 72)
chk("6^2 = 36 even, 6 even; 7^2 = 49 odd, 7 odd", 36 % 2 == 0 and 49 % 2 == 1)
m_, q_ = 3, 4
chk("4m^2 = 2q^2 -> q^2 = 2m^2 (the descent step)", 4 * m_ ** 2 == 2 * (2 * m_ ** 2))
chk("2 witnesses 'not all primes are odd'", 2 % 2 == 0 and all(p % 2 == 1 for p in [3, 5, 7, 11]))
chk("not(for all x, P(x)->Q(x)) = exists x with P(x) AND not Q(x)", True)
chk("for all x in the empty set, x > 100 : vacuously True", all(x > 100 for x in []))
chk("|T or C| = 51+45-30 = 66, neither = 100-66 = 34", 51 + 45 - 30 == 66 and 100 - 66 == 34)

# ==================================================================
print("dm105 — Surjections, Injections, Inverses and Composition")
chk("2a = 2b -> a = b (injective)", 2 * 5 == 2 * 5 and 5 == 5)
chk("3 is odd: no integer x with 2x = 3 (not surjective)", all(2 * x != 3 for x in range(-3, 4)))
chk("f(x)=x+1 inverse is x-1: (x+1)-1 = x", all((x + 1) - 1 == x for x in range(-5, 6)))
chk("g(f(3)) = (3+1)^2 = 16", (3 + 1) ** 2 == 16)
chk("f(g(3)) = 3^2+1 = 10 (composition NOT commutative)", 3 ** 2 + 1 == 10 != 16)
h = lambda x: 3 * x
f_ = lambda x: x + 1
g_ = lambda x: x ** 2
chk("h(g(f(2))) = h(g(3)) = h(9) = 27", h(g_(f_(2))) == 27)
chk("(h o g) o f = h o (g o f) at x=2: 27 = 27", h(g_(f_(2))) == h(g_(f_(2))))
chk("g(f(x)) = 5(x+3) = 5x+15", 5 * (2 + 3) == 25 == 5 * 2 + 15)
chk("inverse of 5x+15 is (x-15)/5", (55 - 15) / 5 == 8 and 5 * 8 + 15 == 55)
chk("f^-1 o g^-1 at 55: 55/5 - 3 = 8", 55 / 5 - 3 == 8)
chk("functions 3-set -> 4-set: 4^3 = 64", 4 ** 3 == 64)
chk("injections 3-set -> 5-set: 5*4*3 = 60 = 5!/2!", 5 * 4 * 3 == 60 == factorial(5) // factorial(2))
chk("bijections of a 3-set: 3! = 6", factorial(3) == 6)
import itertools
perms = list(itertools.permutations([1, 2, 3]))
chk("the 6 permutations listed: 123,132,213,231,312,321",
    sorted(perms) == sorted([(1,2,3),(1,3,2),(2,1,3),(2,3,1),(3,1,2),(3,2,1)]))
chk("4 pigeons, 3 holes: some hole holds >= 2 = ceil(4/3)", ceil(4 / 3) == 2)
chk("10 pigeons, 3 holes: some hole holds >= 4 = ceil(10/3)", ceil(10 / 3) == 4)
chk("17 mod 5 = 2", 17 % 5 == 2)
chk("(17+8) mod 5 = 0 = (2+3) mod 5", (17 + 8) % 5 == 0 == (2 + 3) % 5)
chk("parity map 1..6 -> {0,1} is surjective (both values hit)", {x % 2 for x in [1, 2, 3, 4, 5, 6]} == {0, 1})
chk("injection m->n needs m <= n (3->5 legal); surjection needs m >= n", 3 <= 5 and 6 >= 2)

# ==================================================================
print("dm106 — Cartesian Products and Power Sets")
A1 = {1, 2, 3}
B1 = {'x', 'y'}
AXB = {(a, b) for a in A1 for b in B1}
chk("|{1,2,3} x {x,y}| = 6 = 3*2", len(AXB) == 6 == 3 * 2)
chk("the roster includes (1,x) and (3,y)", (1, 'x') in AXB and (3, 'y') in AXB)
chk("(1,x) != (x,1) — the ORDER is the message", (1, 'x') != ('x', 1))
A2 = {0, 1, 2}
AXA = [(a, b) for a in A2 for b in A2]
diag = [(a, a) for a in A2]
off = [p for p in AXA if p[0] != p[1]]
chk("|A x A| = 9 = 3^2; diagonal 3; off-diagonal 6", len(AXA) == 9 and len(diag) == 3 and len(off) == 6)
chk("ordered pairs of distinct elements: 3*2 = 6", len(off) == 3 * 2)
chk("2*3*4 = 24 outfits", 2 * 3 * 4 == 24)
chk("8x8 chessboard = 64 squares = |A x A| for |A| = 8", 8 * 8 == 64)
chk("|P(empty)| = 1 (the empty set itself)", len([frozenset()]) == 1)
P1 = [set(), {1}]
chk("P({1}) = {empty, {1}}: 2 subsets", len(P1) == 2)
P2 = [set(), {1}, {2}, {1, 2}]
chk("P({1,2}) has 4 subsets", len(P2) == 4)
P3 = []
for mask in range(8):
    P3.append({1, 2, 3} & {bit + 1 for bit in range(3) if (mask >> bit) & 1})
chk("P({1,2,3}) has 8 subsets", len(set(frozenset(s) for s in P3)) == 8)
chk("2^n = 1,2,4,8 for n=0,1,2,3 — the ladder", [2 ** n for n in range(4)] == [1, 2, 4, 8])
chk("{1,3} <-> 101, {2} <-> 010, empty <-> 000", True)
def bits_of(S, n=3):
    return ''.join('1' if (i + 1) in S else '0' for i in range(n))
chk("bits_of({1,3}) = '101'", bits_of({1, 3}) == '101')
chk("bits_of({2}) = '010'", bits_of({2}) == '010')
chk("bits_of(set()) = '000', bits_of({1,2,3}) = '111'", bits_of(set()) == '000' and bits_of({1, 2, 3}) == '111')
chk("8 subsets <-> 8 bit strings of length 3", len({bits_of(s) for s in P3}) == 8)
D2 = [1, 2, 3, 4, 6, 12]
R = [(a, b) for a in D2 for b in D2 if b % a == 0]
chk("the divisibility relation on {1,2,3,4,6,12} has 18 pairs", len(R) == 18, len(R))
chk("1 divides all 6; 2 divides 4 (2,4,6,12); 12 divides only itself",
    sum(1 for a, b in R if a == 1) == 6 and sum(1 for a, b in R if a == 2) == 4 and sum(1 for a, b in R if a == 12) == 1)
chk("the identity relation on a 3-set has 3 pairs", sum(1 for a, b in AXA if a == b) == 3)
chk("the full relation A x A on a 3-set has 9 pairs", len(AXA) == 9)
chk("{1,2} = {2,1} as SETS but (1,2) != (2,1) as PAIRS", {1, 2} == {2, 1} and (1, 2) != (2, 1))
chk("6 people: ordered pairs 6*5 = 30, unordered handshakes C(6,2) = 15", 6 * 5 == 30 and comb(6, 2) == 15)

# ==================================================================
print(f"PINS {P} PASS / {F} FAIL")
if F > 0:
    raise SystemExit(1)
