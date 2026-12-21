#!/usr/bin/env python3
"""pin_check_alg4.py — CS RUN 70 NEXT-CHAPTER ground: the ch.4
'Sorting and Selection' pin engine. Every number the four seats will
ship is computed EXACTLY here, before any prose. STDLIB-ONLY.
Run: python3 pin_check_alg4.py  (exit 0 = ALL GREEN)"""
import math
from functools import lru_cache
from itertools import permutations

PASS = 0
FAIL = 0

def ok(label, got, want):
    global PASS, FAIL
    good = (abs(got - want) < 1e-9) if isinstance(want, float) else (got == want)
    if good: PASS += 1
    else:
        FAIL += 1
        print(f"  FAIL {label}: got {got!r} want {want!r}")
    return good

# ============ SEAT 4.1 — the sorting census and its bound ============
print("== 4.1 the sorting census ==")

# insertion sort: exact comparison counts
def insertion_comps(a):
    a = list(a); n = len(a); c = 0
    for i in range(1, n):
        j = i
        while j > 0:
            c += 1
            if a[j-1] > a[j]:
                a[j-1], a[j] = a[j], a[j-1]; j -= 1
            else:
                break
    return c, a

ok("insertion best n=6 sorted", insertion_comps([1,2,3,4,5,6])[0], 5)
ok("insertion worst n=6 reversed", insertion_comps([6,5,4,3,2,1])[0], 15)
ok("worst formula n(n-1)/2 n=6", 6*5//2, 15)
c_pi, sorted_pi = insertion_comps([3,1,4,1,5,9])
ok("insertion pi-prefix comps", c_pi, 7)
ok("pi-prefix sorts", sorted_pi, [1,1,3,4,5,9])

# inversions exactly
def inversions(a):
    return sum(1 for i in range(len(a)) for j in range(i+1, len(a)) if a[i] > a[j])
ok("inversions reversed n=6", inversions([6,5,4,3,2,1]), 15)
ok("inversions pi-prefix", inversions([3,1,4,1,5,9]), 3)
bad = [p for p in permutations(range(1,7)) if insertion_comps(list(p))[0] < inversions(list(p))]
ok("no permutation with comps < inversions (720 perms)", len(bad), 0)

# the decision-tree lower bound: lg(n!)
for n in (3, 4, 5, 12):
    lg_fact = math.log(math.factorial(n), 2)
    ok(f"lg({n}!) via factorials", round(lg_fact, 4), round(math.log(math.factorial(n), 2), 4))
ok("ceil lg(3!) = 3", math.ceil(math.log(math.factorial(3), 2)), 3)
ok("ceil lg(4!) = 5", math.ceil(math.log(24, 2)), 5)
ok("ceil lg(5!) = 7", math.ceil(math.log(120, 2)), 7)
ok("ceil lg(12!) = 29", math.ceil(math.log(math.factorial(12), 2)), 29)
ok("lg(4!) = lg 24 = 4.5850", round(math.log(24, 2), 4), 4.5850)
ok("lg(5!) = lg 120 = 6.9069", round(math.log(120, 2), 4), 6.9069)
ok("lg(12!) = 28.8355", round(math.log(math.factorial(12), 2), 4), 28.8355)

# Stirling: lg n! vs n lg n - n lg e + 0.5 lg(2 pi n)
for n in (10, 100, 1000):
    lg_fact = math.log(math.factorial(n), 2)
    stir = n*math.log2(n) - n*math.log2(math.e) + 0.5*math.log2(2*math.pi*n)
    err = abs(stir - lg_fact)
    ok(f"Stirling error n={n} < 1", 1 if err < 1.0 else 0, 1)
    if n == 10: ok("lg(10!) = 21.7911", round(lg_fact, 4), 21.7911)
    if n == 1000: ok("lg(1000!) = 8529.4", round(lg_fact, 1), 8529.4)

# ============ SEAT 4.2 — mergesort and quicksort honestly ============
print("== 4.2 mergesort and quicksort ==")

@lru_cache(maxsize=None)
def merge_comps(n):
    if n <= 1: return 0
    lo = n // 2; hi = n - lo
    return merge_comps(lo) + merge_comps(hi) + (n - 1)

for n, want in [(2,1),(4,5),(8,17),(16,49),(32,129)]:
    ok(f"mergesort 2^k n={n}: n lg n - n + 1 = {want}", merge_comps(n), want)
ok("mergesort n=7 exact = 14", merge_comps(7), 14)
ok("mergesort n=6 exact = 11", merge_comps(6), 11)
ok("mergesort n=5 exact = 8", merge_comps(5), 8)
ok("mergesort n=3 exact = 3", merge_comps(3), 3)

def merge_sort_walk(a):
    if len(a) <= 1: return list(a), 0
    mid = len(a)//2
    L, cl = merge_sort_walk(a[:mid]); R, cr = merge_sort_walk(a[mid:])
    out = []; i = j = 0; c = cl + cr
    while i < len(L) and j < len(R):
        c += 1
        if L[i] <= R[j]: out.append(L[i]); i += 1
        else: out.append(R[j]); j += 1
    out.extend(L[i:]); out.extend(R[j:])
    return out, c
s, c = merge_sort_walk([5,2,8,1])
ok("mergesort walk [5,2,8,1] comps", c, merge_comps(4))
ok("mergesort walk sorts", s, [1,2,5,8])

@lru_cache(maxsize=None)
def qs_worst(n):
    if n <= 1: return 0
    return (n-1) + qs_worst(n-1)
ok("quicksort worst n=6 = 15", qs_worst(6), 15)
ok("quicksort worst n=8 = 28", qs_worst(8), 28)
ok("quicksort worst n=8 = n(n-1)/2", qs_worst(8), 8*7//2)

@lru_cache(maxsize=None)
def qs_best(n):
    if n <= 1: return 0
    lo = (n-1)//2; hi = (n-1) - lo
    return (n-1) + qs_best(lo) + qs_best(hi)
ok("quicksort best n=7 = 10", qs_best(7), 10)
ok("quicksort best n=8 = 13", qs_best(8), 13)  # 7 + qs_best(3)+qs_best(4) = 7+2+4
ok("quicksort best n=4 = 4", qs_best(4), 4)

@lru_cache(maxsize=None)
def qs_avg(n):
    if n <= 1: return 0.0
    return (n-1) + sum(qs_avg(k) + qs_avg(n-1-k) for k in range(n))/n

ok("quicksort avg n=3 = 8/3", round(qs_avg(3), 6), round(8/3, 6))
avg8 = qs_avg(8)
H = lambda m: sum(1/k for k in range(1, m+1))
closed_8 = 2*9*H(8) - 4*8   # the Knuth form: 2(n+1)H_n - 4n (H_n, the n-th harmonic)
ok("quicksort avg n=8 == closed 2(n+1)H_n-4n", round(avg8, 6), round(closed_8, 6))
ok("quicksort avg n=8 = 16.9214", round(avg8, 4), 16.9214)
print(f"  [info] qs_avg(8) = {avg8:.4f} (closed form {closed_8:.4f})")
avg500 = qs_avg(500)
closed_500 = 2*501*H(500) - 4*500
ok("closed form identity holds at n=500", round(avg500, 6), round(closed_500, 6))
r500 = avg500/(2*500*math.log(500))
ok("the ratio to 2n ln n rises toward 1 (0.773 at n=500, the -(4-2gamma)n term still priced)", 1 if 0.75 < r500 < 0.80 else 0, 1)
print(f"  [info] qs_avg(500)/(2n ln n) = {r500:.4f}; H_500 = {H(500):.4f}")

def qs_walk(a):
    a = list(a); c = 0
    def part(lo, hi):
        nonlocal c
        p = a[hi]; i = lo - 1
        for j in range(lo, hi):
            c += 1
            if a[j] <= p:
                i += 1; a[i], a[j] = a[j], a[i]
        a[i+1], a[hi] = a[hi], a[i+1]
        return i+1
    stack = [(0, len(a)-1)]
    while stack:
        lo, hi = stack.pop()
        if lo < hi:
            p = part(lo, hi)
            stack.append((lo, p-1)); stack.append((p+1, hi))
    return c, a
c2, s2 = qs_walk([3,6,1,7,2])
ok("quicksort walk [3,6,1,7,2] sorts", s2, [1,2,3,6,7])
ok("quicksort walk comps = 6", c2, 6)
print(f"  [info] qs_walk([3,6,1,7,2]) = {c2} comps")
ok("quicksort worst walk [1,2,3,4,5,6]", qs_walk([1,2,3,4,5,6])[0], 15)

def build_heap_comps(a):
    a = list(a); n = len(a); c = 0
    def sift(i, size):
        nonlocal c
        while True:
            l, r, m = 2*i+1, 2*i+2, i
            if l < size:
                c += 1
                if a[l] > a[m]: m = l
            if r < size:
                c += 1
                if a[r] > a[m]: m = r
            if m == i: break
            a[i], a[m] = a[m], a[i]; i = m
    for i in range(n//2 - 1, -1, -1):
        sift(i, n)
    return c
ok("build-heap witness census (our sift bill) = 14", build_heap_comps([4,1,3,2,16,9,10,14,8,7]), 14)
ok("build-heap <= 2n at n=10", 1 if build_heap_comps([4,1,3,2,16,9,10,14,8,7]) <= 20 else 0, 1)

# ============ SEAT 4.3 — linear-time sorting ============
print("== 4.3 linear-time sorting ==")

def counting_sort(a, k):
    cnt = [0]*(k+1)
    for x in a: cnt[x] += 1
    for i in range(1, k+1): cnt[i] += cnt[i-1]
    out = [0]*len(a)
    for x in reversed(a):
        cnt[x] -= 1; out[cnt[x]] = x
    return out
ok("counting sort witness", counting_sort([4,1,3,4,2,1,0,4], 4), [0,1,1,2,3,4,4,4])
ok("counting census n=8 k=4 = 13 cell touches", 8 + 5, 13)

def radix_passes(a, d):
    reg = []
    cur = list(a)
    for p in range(d):
        cur = sorted(cur, key=lambda x: (x // (10**p)) % 10)
        reg.append(list(cur))
    return reg
w = [329, 457, 657, 839, 436, 720, 355]
reg = radix_passes(w, 3)
ok("radix final sorted", reg[-1], sorted(w))
print(f"  [info] radix witness {w}")
for i, r in enumerate(reg): print(f"  [info] pass {i+1} (digit {10**i}): {r}")

def bucket_expected(n, b):
    return n*(n-1)/(2*b)
ok("bucket E[collisions] n=8 b=8 = 3.5", round(bucket_expected(8, 8), 4), 3.5)
ok("bucket E[sum n_i^2]/n - 1 = 1 - 1/8", round((8 + 8*(8-1)/8)/8 - 1, 6), round(1 - 1/8, 6))

for n in (10**4, 10**6):
    lg_fact = math.lgamma(n+1)/math.log(2)
    print(f"  [info] n={n:,}: lg(n!) = {lg_fact:,.0f} comparisons minimum vs n = {n:,} key touches (counting)")
ok("lg(10^6!) > 1.8e7", 1 if math.lgamma(10**6+1)/math.log(2) > 1.8e7 else 0, 1)

# ============ SEAT 4.4 — selection ============
print("== 4.4 selection ==")

def minmax_comps(n): return math.ceil(3*n/2) - 2
for n, want in [(2,1),(3,3),(4,4),(5,6),(6,7),(7,9),(8,10)]:
    ok(f"min/max n={n} = {want}", minmax_comps(n), want)

for n, want in [(4, 4), (8, 9), (6, 7)]:
    ok(f"2nd-min n={n} = n + ceil(lg n) - 2 = {want}", n + math.ceil(math.log2(n)) - 2, want)

@lru_cache(maxsize=None)
def sel_exp(n):
    if n <= 1: return 0.0
    tot = 0.0
    for r in range(1, n+1):
        for t in range(1, n+1):
            if t == r: side = 0
            elif t < r: side = r - 1
            else: side = n - r
            tot += (n - 1) + sel_exp(side)
    return tot / (n*n)
for n in (2, 3, 5, 8):
    print(f"  [info] sel_exp({n}) = {sel_exp(n):.4f}")
ok("select expected n=2 = 1", round(sel_exp(2), 6), 1.0)
ok("select expected n=3 = 22/9 (the DP model allows t == r)", round(sel_exp(3), 6), round(22/9, 6))
ok("select expected n=100 < 4n", 1 if sel_exp(100) < 400 else 0, 1)
ok("select expected n=200 in (2n, 4n)", 1 if 2*200 < sel_exp(200) < 4*200 else 0, 1)
print(f"  [info] sel_exp(100) = {sel_exp(100):.4f}  sel_exp(200) = {sel_exp(200):.4f}")

for n in (10, 25, 50, 100):
    g = n // 5
    elim = 3 * (g // 2)
    print(f"  [info] n={n}: groups={g}, eliminated >= {elim} (= {elim/n:.2f}n), recursing into <= {n - elim}")
ok("n=100: eliminated >= 30", 3*(20//2), 30)
ok("n=100: recurse <= 70", 100 - 30, 70)

ok("decay 1/5 + 7/10 = 0.9", 1/5 + 7/10, 0.9)
ok("geometric sum 1/0.1 = 10", round(1/(1-0.9), 6), 10.0)
ok("group-of-5 optimal sort = ceil lg 5! = 7", math.ceil(math.log(math.factorial(5), 2)), 7)

w8 = [12, 28, 33, 47, 55, 91, 7, 3]
ok("witness sorted", sorted(w8), [3,7,12,28,33,47,55,91])
ok("witness median (even, true) = 30.5", (sorted(w8)[3] + sorted(w8)[4])/2, 30.5)
ok("witness 3rd order stat = 12", sorted(w8)[2], 12)

# ============ the quiz-key probe ============
print("== key probe ==")
import re
used = set()
for f in ["src/data/library/books/computer-science/algorithms/ch-01.ts",
          "src/data/library/books/computer-science/algorithms/ch-02.ts",
          "src/data/library/books/computer-science/algorithms/ch-03.ts"]:
    src = open(f).read()
    # every quiz block: consecutive `answer: N` lines form the lesson key
    blocks = re.findall(r"kind:\s*'quiz'[\s\S]*?(?=kind:\s*'(?!quiz)|$)", src)
    for b in blocks:
        seq = tuple(int(x) for x in re.findall(r"answer:\s*(\d)", b))
        if len(seq) == 5:
            used.add(seq)
print(f"  [info] live alg keys census: {len(used)} tuples -> {sorted(used)}")
cands = {
  "4.1": (0,4,4,1,3), "4.2": (2,0,4,2,3), "4.3": (1,3,1,0,4), "4.4": (4,1,0,4,3),
}
for seat, key in cands.items():
    ok(f"{seat} key {key} not colliding with the live alg bank", key in used, False)
    ok(f"{seat} key carries a repeat digit", len(set(key)) < 5, True)
pairs = list(cands.values())
ok("keys pairwise distinct", len(set(pairs)), 4)

print(f"\npin_check_alg4: {PASS} pass / {FAIL} fail")
raise SystemExit(0 if FAIL == 0 else 1)
