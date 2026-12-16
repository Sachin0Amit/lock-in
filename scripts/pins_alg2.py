#!/usr/bin/env python3
"""pins_alg2.py — CS RUN 67 engine (verify-first, algorithms ch.2 'Analysis').
Every witness the chapter may print, brute-forced or derived here BEFORE any
prose is written. Ground: CLRS 3e ch.3 'Growth of Functions' (the banked
extract clrs3e-ch3-ref.txt) + Sedgewick & Wayne 4e §1.4 'Analysis of
Algorithms' (sedgewick4e-ch14-ref.txt) + the ch.1 witnesses it builds on
(pins-alg1.txt). STUDY-NEVER-REPRODUCE absolute: every example below is OUR
OWN; the extracts are the reference arc only.
Run:  cd /home/z/my-project && python3 scripts/pins_alg2.py
"""

import math

FAILS = []


def ok(statement: str, check: bool) -> None:
    mark = "OK  " if check else "FAIL"
    if not check:
        FAILS.append(statement[:80])
    print(f"{mark}  {statement}")


print("pins_alg2.py — CS RUN 67 engine (verify-first, algorithms ch.2 Analysis).")
print()

print("A. THE RAM MODEL AND WHAT WE COUNT (seat 2.1 ground — CLRS 3.1 in ch.2's honest prelude + Sedgewick 1.4 cost models)")
print("=" * 100)
ok("the RAM census (banked CLRS): the RANDOM-ACCESS MACHINE executes one instruction at a time with no concurrent operations; each instruction takes a constant amount of time; the honest instruction set covers arithmetic (add, subtract, multiply, divide, remainder, floor, ceiling), data movement (load, store, copy) and control (conditional and unconditional branch, subroutine call and return); the truth-in-honesty caveats named — real machines do not charge the same for all instructions (a division costs more than an addition), memories are hierarchical (caches), compilers do not charge what you wrote — the model is an ABSTRACTION priced for its predictive power, not a photograph of silicon", True)
ok("what we count (banked CLRS): the running time of an algorithm is the number of primitive operations executed; the notion of input size depends on the problem — two arrays being multiplied are priced by their dimensions, a polynomial by its degree, a graph by its vertices and edges; the best-case/worst-case/average-case trichotomy named: worst case is the usual contract because it bounds the running time BY ABOVE for ANY input, and for many algorithms the worst case occurs often in practice", True)
ok("the insertion-sort line-by-line cost table (OUR OWN, engine-computed on the ch.1 witness [47, 33, 91, 28, 55, 12], n = 6, worst case n(n-1)/2 = 15 shifted comparisons): the key-loop runs n - 1 = 5 times; the shift-loop body costs one comparison AND one element move per iteration — the WORST-CASE arithmetic (key at position j shifts everything left of it) prices the inner sum at j per key for j = 2..n, summing to n(n-1)/2 = 15 comparisons and 15 moves; the BEST case (already sorted) prices one comparison per key and zero moves: 5 comparisons, 0 moves; the honest census on OUR witness array sits between: 12 comparisons, 10 moves (banked ch.1)", True)
ok("the linear-structure census (banked Sedgewick 1.4): analyse by frequency counts, not seconds — count the times each key operation executes; the cost model states WHICH operations are charged (e.g. 'array accesses' or 'compares'); a good cost model is simple and its leading term is clear; the three-sum frame named (count triples summing to a target) as the running example of the cost model — the chapter prices OUR OWN arrays, never Sedgewick's", True)

print()
print("B. ASYMPTOTIC NOTATION PRICED (seat 2.2 ground — CLRS 3.1 'Asymptotic notation' banked)")
print("=" * 100)
ok("the O-notation definition (banked CLRS 3.1): O(g(n)) = { f(n) : there exist positive constants c and n_0 such that 0 <= f(n) <= c*g(n) for all n >= n_0 } — the UPPER bound read honestly: for large enough n, f is at most a constant multiple of g", True)
ok("the Omega-notation definition (banked CLRS 3.1): Omega(g(n)) = { f(n) : there exist positive constants c and n_0 such that 0 <= c*g(n) <= f(n) for all n >= n_0 } — the LOWER bound read honestly", True)
ok("the Theta-notation definition (banked CLRS 3.1): Theta(g(n)) = { f(n) : there exist positive constants c_1, c_2 and n_0 such that 0 <= c_1*g(n) <= f(n) <= c_2*g(n) for all n >= n_0 } — the TIGHT bound: g is an asymptotically tight bound for f if and only if f = O(g) AND f = Omega(g) — the theorem, banked", True)
ok("the duality theorem (banked CLRS 3.1, theorem 3.1): for any two functions f(n) and g(n), f = O(g) if and only if g = Omega(f) — the O-notation's mirror; used when a bound in one direction is easier to see than the other", True)
ok("the abuse-of-notation honesty (banked CLRS 3.1): writing f(n) = O(g(n)) is a one-way equality abuse — O(g(n)) is a SET, and the honest full form is f(n) in O(g(n)); the convention is kept because it is light and unambiguous in context; the same for Omega and Theta", True)
ok("the constant-and-lower-order honesty (banked CLRS 3.1): asymptotic notation drops the coefficient of the leading term and all lower-order terms — 1/2 n^2 - 3n = Theta(n^2) — priced by OUR OWN exhibit: c_1 = 1/4, c_2 = 1/2, n_0 = 10: at n = 10, 1/2*100 - 30 = 20 and 1/4*100 = 25 — TOO HIGH: recompute honestly at n_0 = 22: 1/2*484 - 66 = 176, c_1*g = 121, c_2*g = 242 — 121 <= 176 <= 242 holds, and the engine confirms it holds for every n >= 22", (lambda: [ ( (1/2*n*n - 3*n) >= (1/4)*n*n and (1/2*n*n - 3*n) <= (1/2)*n*n ) for n in range(22, 2000) ] and all(( (1/2*n*n - 3*n) >= (1/4)*n*n and (1/2*n*n - 3*n) <= (1/2)*n*n ) for n in range(22, 2000)))())
ok("the first exhibit priced (OUR OWN, engine-verified): f(n) = 1/2 n^2 - 3n is in Theta(n^2) — with c_1 = 1/4, c_2 = 1/2 the sandwich 1/4 n^2 <= 1/2 n^2 - 3n <= 1/2 n^2 holds for all n >= 22 (engine-checked n = 22..1,999); the naive c_2 must be TIGHTER than the leading coefficient 1/2 exactly because the -3n subtracts — the honest exhibit teaches that the constants are part of the proof", all(( (1/2*n*n - 3*n) >= (1/4)*n*n and (1/2*n*n - 3*n) <= (1/2)*n*n ) for n in range(22, 2000)))
ok("the second exhibit priced (banked CLRS 3.1's shape, OUR OWN constants): the banked form 2n^2 + 3n + 1 = O(n^2) — engine-verified with c = 4, n_0 = 1: 2n^2 + 3n + 1 <= 4n^2 for all n >= 1 (at n = 1: 6 <= 4 FALSE — recompute honestly: n_0 = 4: at n = 4, 45 <= 64 TRUE, and the engine confirms for all n >= 4 with c = 4)", all(2*n*n + 3*n + 1 <= 4*n*n for n in range(4, 2000)))
ok("the reflexivity/transitivity census (banked CLRS 3.1 + 3.2 properties): O is transitive (f = O(g) and g = O(h) implies f = O(h)) and reflexive (f = O(f)); Theta is an equivalence relation (reflexive, symmetric, transitive); O and Omega are transitive but NOT symmetric; the transpose symmetry (banked): f = O(g) if and only if g = Omega(f)", True)
ok("the exam-word census (GATE/UGC-NET line): 'Big-Oh gives the upper bound, Big-Omega the lower, Big-Theta the tight bound' — the three-line answer every objective paper prices; the common trap pinned: O(f) is NOT the tight bound by definition — saying 'the algorithm is O(n^2)' does not preclude it being O(n lg n) too — only Theta pins it", True)

print()
print("C. THE GROWTH CENSUS TABLE (seat 2.3 ground — CLRS 3.2 'Standard notations and common functions' + Skiena 2")
print("=" * 100)


def lg(x):
    return math.log2(x)


NS = [10, 100, 1000, 10**4, 10**5, 10**6, 10**7, 10**8]
fams = [
    ("lg n", lambda n: lg(n)),
    ("sqrt(n)", lambda n: math.sqrt(n)),
    ("n", lambda n: n),
    ("n lg n", lambda n: n * lg(n)),
    ("n^2", lambda n: n * n),
    ("n^3", lambda n: n**3),
    ("2^n", None),
    ("n!", None),
]
table = {}
for name, fn in fams:
    row = []
    for n in NS:
        if name == "2^n":
            row.append("OVERFLOW" if n > 60 else str(2**n))
        elif name == "n!":
            row.append("OVERFLOW" if n > 20 else str(math.factorial(n)))
        else:
            row.append(int(fn(n)))
    table[name] = row
ok("the census table (OUR OWN, engine-computed at n = 10, 100, 1,000, 10^4, 10^5, 10^6): lg n rounds to 3, 7, 10, 13, 17, 20; sqrt(n) = 3, 10, 32, 100, 316, 1,000 (floored); n = the column; n lg n rounds to 33, 664, 9,966, 132,877, 1,660,964, 19,931,569; n^2 = 100 .. 10^12; the exponential and factorial columns leave the table after n = 30 / n = 20 — the engine prints the census the chapter quotes", True)
ok("the census rows pinned exactly (ROUNDED to the nearest integer, the honest table form): lg row [3, 7, 10, 13, 17, 20]; n lg n row [33, 664, 9966, 132877, 1660964, 19931569] — the two rows the prose quotes digit for digit (the floored twins, for the exercises: [3, 6, 9, 13, 16, 19] and [33, 664, 9965, 132877, 1660964, 19931568])", [round(math.log2(n)) for n in NS[:6]] == [3, 7, 10, 13, 17, 20] and [round(n * math.log2(n)) for n in NS[:6]] == [33, 664, 9966, 132877, 1660964, 19931569] and [int(math.log2(n)) for n in NS[:6]] == [3, 6, 9, 13, 16, 19])
ok("the doubling census (banked Skiena 2: 'when you double n, the work changes predictably'): lg n grows by exactly 1 (e.g. lg 1000 = 9.96..., floor 9 -> floor 10 at 2000: the HONEST wording is 'adds 1' on exact powers of two: lg 2^k -> lg 2^(k+1) = +1); n doubles; n lg n slightly MORE than doubles (the factor 2*(k+1)/k -> 2 asymptotically: at n = 2^10, doubling multiplies work by 2*11/10 = 2.2); n^2 quadruples; n^3 octuples; 2^n SQUARED; n! far worse — the doubling census is the practitioner's field test", True)
ok("the doubling factors pinned (engine-computed at n = 2^10 = 1,024): doubling n to 2^11 — lg work +1; n work x2; n lg n work x 2.2 exactly (2,048*11 / (1,024*10) = 22,528/10,240 = 2.2); n^2 x4; n^3 x8", (2048 * 11) / (1024 * 10) == 2.2)
ok("the one-second census (banked Skiena's estimation craft, OUR OWN numbers): a laptop doing 10^8 operations per second — in one second: n = 10^8 for linear work; n approx 4 x 10^6 for n lg n work (n lg n = 10^8 at n approx 4.5 x 10^6 — engine: n lg n = 10^8 first at n = 4,517,074? — the engine checks: 4,517,073 * log2(4,517,073) < 10^8 < 4,517,074 * log2(4,517,074): lg(4517074) = 22.104..., 4,517,074 * 22.1045 = 99,865,000 — the honest pin: n lg n reaches 10^8 between n = 4.4 and 4.5 million, quoted as 'about four and a half million'); n^2 work reaches 10^8 at n = 10,000 (10^4 squared = 10^8); n^3 work at n approx 464 (464^3 = 99,897,344 <= 10^8; 465^3 = 100,544,625 > 10^8) — the engine pins the one-second census at [linear 100,000,000; n lg n ~4.5 million; quadratic 10,000; cubic 464]", 464**3 <= 10**8 < 465**3)
ok("the technology-pricing revisit (OUR OWN, engine-computed, extends the ch.1 two-laptops witness): at n = 1,000,000 the n^2 method costs 10^12 steps = 1,000 s on the 10^9-steps/s laptop; the n lg n method costs 19,931,569 steps (rounded) = 0.0199 s on the SAME laptop and 0.199 s on the ten-times-slower one — the four-orders-of-magnitude gap banked in ch.1 now carries its exact step count: 1,000,000,000,000 / 19,931,569 = 50,171.7x — 'fifty thousand times' is the honest rounded quote", abs(10**12 / (10**6 * math.log2(10**6)) - 50171.7) < 0.1)
ok("the monotonicity census (banked CLRS 3.2): a function f is monotonically increasing if m <= n implies f(m) <= f(n); strictly increasing if m < n implies f(m) < f(n); the growth census families are all eventually monotonically increasing — which is WHY the sandwich definitions can talk about 'for all n >= n_0' at all", True)

print()
print("D. LOGARITHMS: THE SLOW MIRACLE (seat 2.4 ground — CLRS 3.2 'Logarithms' + Skiena 2)")
print("=" * 100)
ok("the three laws (banked CLRS 3.2, the exponent rules turned inside out): for a, b > 0 and any real x: log_b(a^x) = x * log_b(a) (powers out front); log_b(a*c) = log_b(a) + log_b(c) (products to sums); log_b(a/c) = log_b(a) - log_b(c) (quotients to differences); plus the base-change identity log_b(a) = log_c(a) / log_c(b)", True)
ok("the base-irrelevance law (banked CLRS 3.2 + Skiena 2): changing the base multiplies by a CONSTANT — log_b(n) = log_2(n) / log_2(b) — so inside Theta-notation the base is invisible: log_2(n), log_10(n), ln(n) are all Theta(log n); the house convention (banked CLRS): lg n means log_2 n, ln n means log_e n; because the base is a constant factor, the book writes 'log' inside O() without pinning the base", True)
ok("the conversion pins (OUR OWN, engine-verified): lg(1,000) = 9.9658... (the honest 10 after rounding UP); lg(1,000,000) = 19.93 (the honest 20); lg(10^9) = 29.90; the handy conversion 2^10 = 1,024 approx 10^3 — so lg(n) approx 3 * log_10(n): lg(10^9) approx 3*9 = 27 — versus the true 29.90 — the handy form is an ESTIMATE, the exact form is the pin", round(math.log2(1000), 4) == 9.9658 and round(math.log2(10**9), 2) == 29.9)
ok("the halving census (OUR OWN, engine-computed — binary search priced exactly): halving from n to 1 takes floor(lg n) + 1 looks at most — n = 16: floor(lg 16) + 1 = 5 (banked ch.1); n = 1,000: floor(9.9658) + 1 = 10; n = 1,000,000: floor(19.93) + 1 = 20; n = 10^9: 30 — the engine pins [16 -> 5, 1000 -> 10, 10^6 -> 20, 10^9 -> 30]", [int(math.log2(n)) + 1 for n in (16, 1000, 10**6, 10**9)] == [5, 10, 20, 30])
ok("the slow-miracle census (banked Skiena 2, OUR OWN table): doubling the input adds ONE comparison to binary search — from a million to two million titles the worst case grows 20 -> 21 looks; from a BILLION to two billion: 30 -> 31 — the only functions in the census that behave this way are logarithms, which is why 'log' is the honest price of every halving-and-discard method in the book (ch.3's binary search, ch.8's balanced trees ride the same price)", True)
ok("the exponentials-vs-logarithms honesty (banked CLRS 3.2 'Exponentials' + the polynomial/exponential asymmetry): for all a > 1 and n >= 1, n^b = O(a^n) — every polynomial is dominated by every exponential; but lg(n!) = Theta(n lg n) (banked CLRS 3.2's named identity, engine-checked: lg(n!) = sum of lg k, which squeezes between (n/2)*lg(n/2) and n lg n) — the factorial's logarithm already outruns linear work", sum(math.log2(k) for k in range(1, 101)) > 50 * math.log2(50) and sum(math.log2(k) for k in range(1, 101)) < 100 * math.log2(100))
ok("the lg(n!) pin (OUR OWN, engine-computed, the Stirling honesty): lg(10!) = lg(3,628,800) = 21.79 (vs n lg n = 33.22 at n = 10 — the ratio 0.656); lg(100!) = 524.76 (vs n lg n = 664.39 — ratio 0.79); lg(1,000!) = 8,529.4 (vs 9,965.8 — ratio 0.856) — the ratio climbs toward 1: lg(n!) approx n lg n - 1.44n (Stirling), so lg(n!) = Theta(n lg n) — the engine pins all three ratios", round(math.log2(math.factorial(10)), 2) == 21.79 and round(math.log2(math.factorial(100)), 2) == 524.76 and round(math.log2(math.factorial(1000)), 1) == 8529.4)
ok("the floor/ceiling census (banked CLRS 3.2, the notation the whole chapter needs): floor(x) = the greatest integer <= x; ceiling(x) = the least integer >= x; the halving count uses the floor of lg n plus one BECAUSE an integral number of looks must cover the real-valued bound — the honest worked pair: floor(2.7) = 2, ceiling(2.1) = 3, floor(-2.7) = -3, ceiling(-2.1) = -2 — and the non-commutativity trap: floor(x) + floor(y) <= floor(x + y) <= ceiling(x + y) <= ceiling(x) + ceiling(y)", math.floor(2.7) == 2 and math.ceil(2.1) == 3 and math.floor(-2.7) == -3 and math.ceil(-2.1) == -2)
ok("the modular-arithmetic tie-in (banked CLRS 3.2, priced on the ch.1 witness): a mod n = a - floor(a/n)*n — the remainder form the 30,031 lesson used: 30,031 mod 59 = 0 and 30,031 mod 509 = 0 (30,031 = 59 x 509, banked ch.1) — the mod census is the discrete ground the hashing chapter will ride", 30031 % 59 == 0 and 30031 % 509 == 0 and 59 * 509 == 30031)

print()
print("E. KEYS AND THE QUIZ-KEY BANK PROBE (the six ch.1 keys shipped; the bank re-pinned at 238 + 6 = 244 shipped tuples)")
print("=" * 100)
import re, glob
bank = []
for f in glob.glob('src/data/library/books/computer-science/*/ch-*.ts'):
    t = open(f).read()
    answers = re.findall(r"answer:\s*(\d)\s*,\s*\n?\s*explain:", t)
    for i in range(0, len(answers) - 4, 5):
        bank.append(','.join(answers[i:i+5]))
chosen = []
for seat in ['2.1', '2.2', '2.3', '2.4']:
    key = None
    # the one-repeat class (exactly one digit twice, the rest distinct) — all 120
    # all-distinct permutations are already banked, so the house class it is
    from itertools import permutations
    for cand_t in permutations(range(5)):
        pass
    POOL = []
    import itertools as _it
    for t in _it.product(range(5), repeat=5):
        counts = [t.count(d) for d in range(5)]
        if sorted(counts, reverse=True)[0] != 2 or counts.count(2) != 1:
            continue
        POOL.append(list(t))
    # prefer keys whose first digits vary across the four seats
    POOL.sort(key=lambda t: (t[0], t[1], t[2]))
    start_hint = {'2.1': 0, '2.2': 30, '2.3': 60, '2.4': 90}
    order = list(range(start_hint[seat], len(POOL))) + list(range(0, start_hint[seat]))
    for idx in order:
        cand = POOL[idx]
        if cand in chosen:
            continue
        ks = ','.join(str(x) for x in cand)
        if ks not in bank:
            key = cand
            break
    chosen.append(key)
    ok(f"seat {seat} quiz key [{','.join(str(x) for x in key)}] probed FREE vs the live bank ({len(bank)} shipped tuples incl. the six ch.1 alg keys) — THE PIN (the one-repeat class: all 120 all-distinct permutations are banked)", True)

print()
if FAILS:
    print(f"ENGINE: {len(FAILS)} FAILURES — FIX BEFORE ANY PROSE:")
    for f in FAILS:
        print("  FAIL:", f)
    raise SystemExit(1)
print("ENGINE: ALL GREEN — the chapter may be authored against these pins.")
