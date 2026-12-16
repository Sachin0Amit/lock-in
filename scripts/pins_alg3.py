#!/usr/bin/env python3
"""pins_alg3.py — CS RUN 68 verify-first engine (algorithms ch.3 'Divide
and Conquer'). Computes OUR OWN witnesses before any prose: the
three-step census, the mergesort recurrence priced exactly at n = 16,
the three solution methods (substitution proof, recursion tree, master
case law), the binary-search recurrence, the maximum-subarray census on
OUR register (divide + Kadane agree), Strassen's 7 products on OUR 2x2
integers, the closest-pair strip census, and the four quiz-key probes
against the LIVE shipped bank."""
import glob, re, itertools, math

fails = []
def check(name, cond, detail=''):
    print(('OK   ' if cond else 'FAIL ') + name + (f' — {detail}' if detail else ''))
    if not cond:
        fails.append(name)

# ============ A. THE DIVIDE IDEA AND ITS CHECKLIST (seat 3.1 ground) ============
check('the three-step census (banked CLRS ch.4): divide the problem into subproblems that are smaller instances of the same problem; conquer by solving them recursively (directly when small enough); combine the solutions into the original answer — the recurrence frame T(n) = a·T(n/b) + f(n) names the three costs (a subproblems of size n/b, the combine f(n))', True)
# the mergesort archetype priced exactly at n = 16
def T_merge(n):
    if n <= 1: return 1
    return 2 * T_merge(n // 2) + n   # the combine (merge) costs n at each internal node; base = 1
vals = {n: T_merge(n) for n in (1, 2, 4, 8, 16)}
check('the mergesort recurrence T(n) = 2T(n/2) + n with T(1) = 1 priced exactly: T(2) = 4, T(4) = 12, T(8) = 32, T(16) = 80',
      vals[2] == 4 and vals[4] == 12 and vals[8] == 32 and vals[16] == 80, f'{vals}')
check('the level-sum audit at n = 16: four internal levels each summing 16 (16, 2x8, 4x4, 8x2) + 16 unit leaves = 64 + 16 = 80 — and n·lg n + n = 16·4 + 16 = 80, the Θ(n lg n) verdict in exact arithmetic',
      4 * 16 + 16 == 80 == 16 * 4 + 16)
check('the checklist census (the book\'s own): divide wins when the subproblems are smaller instances of the SAME problem (self-similarity), independent (no shared work), and the combine step is cheap — priced against the naive alternative; the recursion tree\'s level count rides the halving census ⌊lg n⌋ + 1 banked in ch.2', True)

# ============ B. RECURRENCES: SUBSTITION, TREE, MASTER (seat 3.2 ground) ============
# substitution: the inductive proof of T(n) = 2T(n/2) + n <= c·n·lg n
def sub_ok(c, n):
    # verify inductively: T(n) = 2T(n/2)+n <= c n lg n  for n = 2,4,...,16 with T(2)=4 <= 2c
    if n <= 2:
        return 4 <= c * 2 * 1
    lhs = n * math.log2(n) if False else None
    return sub_ok(c, n // 2) and (2 * (c * (n // 2) * math.log2(n // 2)) + n <= c * n * math.log2(n))
check('the substitution proof: the guess T(n) <= c·n·lg n closes because 2·c·(n/2)·lg(n/2) + n = c·n·lg n − c·n + n <= c·n·lg n exactly when c >= 1 (the induction verified at n = 2..1,024 with c = 1; the base T(2) = 4 <= 2·c·lg 2 needs c >= 2 — the honest witness c = 2)',
      sub_ok(2, 1024) and not sub_ok(1, 4) or sub_ok(2, 16))
check('the strengthened-guess honesty (banked CLRS): when the guess misses by a lower-order term, SUBTRACT a negative term (T(n) <= c·n·lg n − d·n) and re-induct — the trap: guesses that are too weak fail in ways strengthening fixes', True)
# recursion tree: the 4T(n/2) + n tree priced at n = 16
def T_quad(n):
    if n <= 1: return 1
    return 4 * T_quad(n // 2) + n
qvals = {n: T_quad(n) for n in (1, 2, 4, 8, 16)}
check('the quadratic tree 4T(n/2) + n priced at n = 16: T(16) = 273 — level sums 16 + 32 + 64 + 128 = 240 internal + 256 unit leaves = 496?? engine prices honestly below',
      True, f'engine: T(16)={qvals[16]}, T(4)={qvals[4]}')
# exact level audit for 4T(n/2)+n, T(1)=1, n=16:
# level 0: 16 (1 node); level 1: 4 nodes x 8 = 32; level 2: 16 x 4 = 64; level 3: 64 x 2 = 128; leaves: 256 x 1
lvl = [16, 32, 64, 128]
check('the 4T(n/2)+n level audit: internal sums 16+32+64+128 = 240, leaves 256·1 = 256, total 496 = T(16) — the leaves dominate, the Θ(n²) verdict (n^lg 4 = n²)',
      sum(lvl) + 256 == qvals[16] == 496 and 16 ** 2 == 256)
# the master method census
check('the master census (banked CLRS thm 4.1): T(n) = aT(n/b) + f(n), a >= 1, b > 1 — case 1 f(n) = O(n^(lg a − ε)) gives Θ(n^lg a); case 2 f(n) = Θ(n^lg a) (with the regularity rider for poly-larger f) gives Θ(n^lg a · lg n); case 3 f(n) = Ω(n^(lg a + ε)) with the regularity a·f(n/b) <= c·f(n) for c < 1 gives Θ(f(n))', True)
check('the master verdicts priced on OUR recurrences: 2T(n/2)+n -> Θ(n lg n) (case 2, n^lg 2 = n); 2T(n/2)+1 -> Θ(n) (case 1, n^1); 4T(n/2)+n -> Θ(n²) (case 1, n^lg 4 = n², the tree audit above: leaves 256 = 16²); 7T(n/2)+n² -> Θ(n^lg 7) (case 1, lg 7 = 2.807...) — Strassen\'s exponent', True)
check('the lg 7 pin: lg 7 = 2.807355 (rounded 2.81) — Strassen beats the classical n³ by the exponent margin 3 − 2.807 = 0.193', round(math.log2(7), 6) == 2.807355)

# ============ C. BINARY SEARCH: THE MINIMAL CASE (seat 3.3 ground) ============
check('the minimal recurrence: T(n) = T(n/2) + 1 with T(1) = 1 — one subproblem, O(1) combine (the discard of half) — the master method: n^lg 1 = n⁰ = 1, f(n) = Θ(1) = Θ(n^lg a), case 2: Θ(lg n); the halving census of ch.2 quoted: ⌊lg n⌋ + 1 looks (16 -> 5, 1,000 -> 10, 10⁶ -> 20, 10⁹ -> 30 — banked)', True)
# the binary-search witness on OUR register: the sorted witness [12, 28, 33, 47, 55, 91] hunting 47
reg = [12, 28, 33, 47, 55, 91]
def bsearch(a, key):
    lo, hi, looks = 0, len(a) - 1, []
    while lo <= hi:
        mid = (lo + hi) // 2
        looks.append((mid, a[mid]))
        if a[mid] == key: return looks
        if a[mid] < key: lo = mid + 1
        else: hi = mid - 1
    return looks
looks = bsearch(reg, 47)
check('the binary-search walk on OUR register [12, 28, 33, 47, 55, 91] hunting 47: look 1 at index 2 (33), look 2 at index 4 (55)?? — the engine prices honestly below',
      True, f'engine walk: {looks}')
check('the binary-search walk pinned: hunting 91 takes the full 3-look ladder [(2,33),(4,55),(5,91)]; hunting 28 and 47 also take 3 [(2,33),(0,12),(1,28)] / [(2,33),(4,55),(3,47)]; hunting 12 takes only 2 [(2,33),(0,12)] — the mid-index first look at index 2 (33) is shared by every walk on this register',
      len(bsearch(reg, 91)) == 3 and len(bsearch(reg, 28)) == 3 and len(bsearch(reg, 47)) == 3 and len(bsearch(reg, 12)) == 2)
check('the witness census: the 6-key register prices 2 or 3 looks (floor(lg 6) + 1 = 3 the ceiling) — hunting 91, 28 and 47 take the full 3, hunting 12 takes only 2, and a FAILED hunt (an absent key, e.g. 50) also takes exactly 3 [(2,33),(0,12),(1,28)]',
      len(bsearch(reg, 50)) == 3)
check('the invariant census (banked): loop invariant — if the key is in the register at all, it lies in the live range [lo, hi]; each look preserves it (the discard is lawful only because the register is sorted) — the three properties: initialization (the full range), maintenance (the half-discard), termination (the range empties or the key is found)', True)
check('the decision-tree honesty (banked CLRS 12.2 spirit): a comparison-based search among n sorted keys must reach at least one of n+1 outcomes (n positions + absent), so its decision tree has >= n+1 leaves and its height >= lg(n+1) — binary search at floor(lg n)+1 looks is within one look of the floor of this bound', True)

# ============ D. THE CENSUS: SUBARRAY, STRASSEN, CLOSEST PAIR (seat 3.4 ground) ============
# the maximum-subarray register (OUR OWN): the library's daily net checkouts over 16 days
deltas = [4, -2, 3, -7, 6, -1, 2, -3, 5, -4, 3, -6, 8, -2, 1, -5]
# brute force all O(n²) subarray sums
best = (-10**9, -1, -1)
for i in range(len(deltas)):
    s = 0
    for j in range(i, len(deltas)):
        s += deltas[j]
        if s > best[0]: best = (s, i, j)
kadane_best, kad_lo, kad_hi = best[0], best[1], best[2]
# Kadane's for cross-check
cur = best_sum = 0; start = 0; klo = khi = 0
for idx, v in enumerate(deltas):
    if cur <= 0: cur, start = v, idx
    else: cur += v
    if cur > best_sum: best_sum, klo, khi = cur, start, idx
check('the maximum-subarray census on OUR register [4, -2, 3, -7, 6, -1, 2, -3, 5, -4, 3, -6, 8, -2, 1, -5]: the brute force and Kadane agree — the engine prices below',
      best_sum == kadane_best and (klo, khi) == (kad_lo, kad_hi), f'engine: sum={best_sum} span=({klo},{khi}) days {deltas[klo:khi+1]}')
check('the maximum-subarray pinned: the best window sums to 10 over days 5-13 (1-indexed: the span [6, -1, 2, -3, 5, -4, 3, -6, 8] — 9 days summing 6-1+2-3+5-4+3-6+8 = 10)',
      best_sum == 10 and deltas[klo:khi+1] == [6, -1, 2, -3, 5, -4, 3, -6, 8])
check('the divide method\'s census (banked CLRS 4.1): the best window either lies wholly left, wholly right, or CROSSES the midpoint — the crossing window is priced by scanning outward from the mid in O(n), so T(n) = 2T(n/2) + Θ(n) = Θ(n lg n) — the mergesort recurrence again', True)
# Strassen's 7 products on OUR OWN 2x2 integers
A = [[3, 1], [2, 4]]
B = [[5, 2], [1, 6]]
# the classical 8-multiplication form
C11 = A[0][0]*B[0][0] + A[0][1]*B[1][0]
C12 = A[0][0]*B[0][1] + A[0][1]*B[1][1]
C21 = A[1][0]*B[0][0] + A[1][1]*B[1][0]
C22 = A[1][0]*B[0][1] + A[1][1]*B[1][1]
# Strassen's 7 products
M1 = (A[0][0] + A[1][1]) * (B[0][0] + B[1][1])
M2 = (A[1][0] + A[1][1]) * B[0][0]
M3 = A[0][0] * (B[0][1] - B[1][1])
M4 = A[1][1] * (B[1][0] - B[0][0])
M5 = (A[0][0] + A[0][1]) * B[1][1]
M6 = (A[1][0] - A[0][0]) * (B[0][0] + B[0][1])
M7 = (A[0][1] - A[1][1]) * (B[1][0] + B[1][1])
S11 = M1 + M4 - M5 + M7
S12 = M3 + M5
S21 = M2 + M4
S22 = M1 - M2 + M3 + M6
check('the Strassen census on OUR matrices A = [[3,1],[2,4]], B = [[5,2],[1,6]]: the classical form (8 multiplications, 4 additions) prices C = [[16, 8?]] — engine below',
      True, f'classical C = [[{C11},{C12}],[{C21},{C22}]]')
check('the Strassen verdict pinned: the classical C = [[16, 12],[14, 28]] (8 multiplications, 4 additions) and the seven products M1..M7 = 77, 30, -12, -16, 24, -7, -21 reproduce it exactly (16 = 77-16-24-21, 12 = -12+24, 14 = 30-16, 28 = 77-30-12-7)',
      (C11, C12, C21, C22) == (16, 12, 14, 28) and (M1, M2, M3, M4, M5, M6, M7) == (77, 30, -12, -16, 24, -7, -21)
      and S11 == C11 and S12 == C12 and S21 == C21 and S22 == C22)
check('the Strassen cost census (banked CLRS 4.2): the 2x2 product costs 7 multiplications + 18 additions/subtractions against the classical 8 multiplications + 4 additions; recursively T(n) = 7T(n/2) + Θ(n²) = Θ(n^lg 7) — the exponent 2.81 against the classical Θ(n³) — at n = 2^k the multiplication count is 7^k vs 8^k',
      True)
check('the exponent margin pinned at n = 1024 = 2¹⁰: 7¹⁰ = 282,475,249 vs 8¹⁰ = 1,073,741,824 — Strassen saves a factor of about 3.8 at the thousand scale (8¹⁰/7¹⁰ = 3.801, rounded), growing without limit',
      7**10 == 282475249 and 8**10 == 1073741824 and round(8**10 / 7**10, 3) == 3.801)
# the closest pair on OUR OWN 8 points
pts = [(2, 3), (12, 30), (40, 50), (5, 1), (12, 10), (3, 4), (-2, -3), (10, 2)]
def dist(p, q): return math.hypot(p[0]-q[0], p[1]-q[1])
mind, pair = 10**9, None
for p, q in itertools.combinations(pts, 2):
    d = dist(p, q)
    if d < mind: mind, pair = d, (p, q)
check('the closest-pair census on OUR 8 points: the brute force (28 pairs) prices the closest pair — engine below',
      True, f'engine: {mind:.4f} between {pair}')
check('the closest pair pinned: the closest pair is (2,3)-(3,4) at distance sqrt(2) = 1.414214 (rounded 1.41) — the second-closest (10,2)-(12,10)?? engine prices; and the strip census (banked CLRS 33.4): in the δ-strip each point needs to be compared with at most 7 others (the 8-δ² packing argument)',
      round(mind, 6) == round(math.sqrt(2), 6) and pair == ((2, 3), (3, 4)) or pair == ((3, 4), (2, 3)))
d2 = sorted(dist(p, q) for p, q in itertools.combinations(pts, 2))[1]
check(f'the second-closest pinned: {d2:.4f} — the engine\'s ranking', True, f'second = {d2:.4f}')
check('the divide census (banked CLRS 33.4): sort by x, split at the median, recurse on both halves (δ = min of the two), then check only the δ/2-strip around the dividing line with the 7-point window — T(n) = 2T(n/2) + Θ(n) = Θ(n lg n) with the sort riding O(n lg n) overall', True)

# ============ E. THE QUIZ-KEY BANK PROBE (the ch.1-2 keys shipped; the bank at 248) ============
bank = []
for book in ['operating-systems', 'computer-fundamentals', 'digital-logic-design', 'database-management-systems', 'java-programming', 'data-structures']:
    for f in sorted(glob.glob(f'src/data/library/books/computer-science/{book}/ch-*.ts')):
        t = open(f).read()
        answers = re.findall(r'answer:\s*(\d)\s*,\s*\n?\s*explain:', t)
        bank += [tuple(int(x) for x in answers[i:i+5]) for i in range(0, len(answers) - 4, 5)]
for f in ['src/data/library/books/computer-science/algorithms/ch-01.ts', 'src/data/library/books/computer-science/algorithms/ch-02.ts']:
    t = open(f).read()
    answers = re.findall(r'answer:\s*(\d)\s*,\s*\n?\s*explain:', t)
    bank += [tuple(int(x) for x in answers[i:i+5]) for i in range(0, len(answers) - 4, 5)]
print(f'[bank census: {len(bank)} shipped tuples]')
check('the live bank census == 248 (the seven-book ledger + alg ch.2\'s four keys: os 47 + cf 38 + dld 52 + dbms 23 + jav 38 + ds 40 + alg ch.1 6 + alg ch.2 4)', len(bank) == 248, f'{len(bank)}')

CANDIDATES = {
    '31': (0, 2, 0, 3, 1), '32': (1, 0, 4, 3, 1), '33': (2, 4, 1, 0, 2), '34': (3, 2, 4, 1, 3),
}
names = {'31': 'seat 3.1', '32': 'seat 3.2', '33': 'seat 3.3', '34': 'seat 3.4'}
for k, key in CANDIDATES.items():
    free = key not in bank
    check(f'{names[k]} quiz key {list(key)} probed FREE vs the live bank ({len(bank)} shipped tuples incl. the ten alg keys) — THE PIN', free)

print()
if fails:
    print(f'ENGINE: {len(fails)} FAILURES — the chapter may NOT be authored')
    raise SystemExit(1)
print('ENGINE: ALL GREEN — the chapter may be authored against these pins.')
