#!/usr/bin/env python3
"""pin_check_stat201.py — THE PIN REGISTER for STATISTICS chapter 2
'Central Tendency' (EXAM-GAP LANE RUN 2, the eighth lane).

Pins EVERY number the three seats will write, BEFORE any prose:
  - 2.1 the ungrouped frame D1 (mean 6, deviations sum 0, assumed-mean A=5),
        the grouped frame D2 (three methods agree: direct/assumed/step),
        the weighted-mean frame D3 (84.3 vs the simple 85),
  - 2.2 the median frames D4 (odd) / D5 (even), the grouped table D6
        (median 38) + D7 (mode 42), the ungrouped mode + the bimodal frame,
  - 2.3 the empirical-relation witnesses (D6 predicted 40 vs actual 42;
        D4 predicted 45/11 vs actual 5), the skew-direction law on all
        frames, the combined-mean algebra (66.8, the naive-68 trap, the
        reverse problem, the equal-size law),
  - the quiz keys of the WHOLE BOOK (ch.1's three + ch.2's three) pairwise
    distinct, and the L1..L6 exercise census 2/3/3/3/2/2 per lesson.

Run:  cd /home/z/my-project && python3 docs/research/stat-ch02-wip/pin_check_stat201.py
"""

from fractions import Fraction as F

PASS = 0
FAIL = 0
FAILS = []


def chk(ok, label):
    global PASS, FAIL
    if ok:
        PASS += 1
        print(f"[PASS] {label}")
    else:
        FAIL += 1
        FAILS.append(label)
        print(f"[FAIL] {label}")


def eq(a, b, label):
    if isinstance(a, (list, tuple)) or isinstance(b, (list, tuple)):
        chk(list(a) == list(b), f"{label}  (got {a}, pin {b})")
    else:
        chk(F(str(a)) == F(str(b)), f"{label}  (got {a}, pin {b})")


print("=== 2.1 The Mean, Ungrouped and Grouped ===")

# D1 — the ungrouped frame: weekly study hours of 10 students
D1 = [3, 5, 7, 4, 6, 2, 9, 8, 5, 11]
eq(len(D1), 10, "D1 n = 10")
S1 = sum(D1)
eq(S1, 60, "D1 sum = 60")
eq(F(S1, 10), 6, "D1 mean = 6.0 exactly")
dev = [x - 6 for x in D1]
eq(sum(dev), 0, "D1 deviations from the mean sum to 0 (the identity)")
eq(sorted(dev), [-4, -3, -2, -1, -1, 0, 1, 2, 3, 5], "D1 deviation multiset")
# assumed-mean craft with A = 5
d5 = [x - 5 for x in D1]
eq(sum(d5), 10, "D1 assumed-mean deviations (A=5) sum to 10")
eq(5 + F(sum(d5), 10), 6, "D1 x-bar = A + sum(d)/n = 5 + 10/10 = 6")

# D2 — the grouped frame: marks of 40 students
classes = ["0-10", "10-20", "20-30", "30-40", "40-50", "50-60"]
f = [4, 6, 10, 8, 7, 5]
mid = [5, 15, 25, 35, 45, 55]
eq(sum(f), 40, "D2 frequencies sum to n = 40")
eq(sum(a * b for a, b in zip(f, mid)), 1230, "D2 sum(fx) = 1230")
eq(F(1230, 40), F("30.75"), "D2 direct mean = 1230/40 = 30.75")
# assumed-mean method, A = 25
A = 25
d = [m - A for m in mid]
eq(d, [-20, -10, 0, 10, 20, 30], "D2 d = x - 25 column")
eq(sum(a * b for a, b in zip(f, d)), 230, "D2 sum(fd) = 230")
eq(A + F(230, 40), F("30.75"), "D2 assumed-mean x-bar = 25 + 230/40 = 30.75")
# step-deviation method, h = 10
h = 10
u = [x // h for x in d]
eq(u, [-2, -1, 0, 1, 2, 3], "D2 u = (x-25)/10 column")
eq(sum(a * b for a, b in zip(f, u)), 23, "D2 sum(fu) = 23")
eq(A + F(23, 40) * h, F("30.75"), "D2 step-deviation x-bar = 25 + (23/40)*10 = 30.75")
# grouped deviation identity
eq(sum(a * (b - F("30.75")) for a, b in zip(f, mid)), 0, "D2 grouped identity sum(f(x - x-bar)) = 0")

# D3 — the weighted frame: GPA-style credit-weighted grades
w = [3, 4, 3]
g = [85, 78, 92]
eq(sum(w), 10, "D3 credits sum to 10")
eq(sum(a * b for a, b in zip(w, g)), 843, "D3 sum(wx) = 255+312+276 = 843")
eq(F(843, 10), F("84.3"), "D3 weighted mean = 84.3")
eq(F(sum(g), 3), 85, "D3 simple mean = 85 (the contrast: 84.3 vs 85)")

print("=== 2.2 Median and Mode ===")

# D4 — the odd-n frame (11 readings, the outlier 12 on stage)
D4 = [2, 5, 1, 8, 6, 5, 9, 4, 3, 12, 5]
S4 = sorted(D4)
eq(S4, [1, 2, 3, 4, 5, 5, 5, 6, 8, 9, 12], "D4 sorted")
eq(len(D4), 11, "D4 n = 11 (odd)")
eq(S4[5], 5, "D4 median = the 6th value = 5")
eq(F(sum(D4), 11), F(60, 11), "D4 mean = 60/11 (the contrast: ~5.4545 vs median 5)")
eq(sum(x for x in D4 if x != 12) + 12, 60, "D4 sum check: the ten non-12 values (48) + 12 = 60")
# position law: (n+1)/2 = 6th
eq((11 + 1) // 2, 6, "D4 (n+1)/2-th position = 6th")

# D5 — the even-n frame
D5 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 15]
S5 = sorted(D5)
eq(len(D5), 10, "D5 n = 10 (even)")
eq((S5[4] + S5[5]) / 2, 5.5, "D5 median = (5th + 6th)/2 = (5+6)/2 = 5.5")
eq(F(sum(D5), 10), 6, "D5 mean = 6.0 (mean above median: the 15 pulls)")

# D6 — the grouped table (marks of 40 students, second frame)
f6 = [5, 7, 10, 11, 7]
cls6 = ["10-20", "20-30", "30-40", "40-50", "50-60"]
mid6 = [15, 25, 35, 45, 55]
n6 = sum(f6)
eq(n6, 40, "D6 n = 40")
cf = []
run = 0
for x in f6:
    run += x
    cf.append(run)
eq(cf, [5, 12, 22, 33, 40], "D6 cumulative frequencies [5,12,22,33,40]")
eq(n6 // 2, 20, "D6 n/2 = 20")
# median class: first cf >= 20 -> index 2 (30-40), cf before = 12, f = 10, h = 10
chk(cf[1] < 20 <= cf[2], "D6 median class is 30-40 (cf 12 < 20 <= 22)")
L, cf_b, f_m, h6 = 30, 12, 10, 10
med = L + F(n6 // 2 - cf_b, f_m) * h6
eq(med, 38, "D6 median = 30 + ((20-12)/10)*10 = 38 exactly")
# the D6 mean (the 2.3 witness)
eq(sum(a * b for a, b in zip(f6, mid6)), 1480, "D6 sum(fx) = 1480")
eq(F(1480, 40), 37, "D6 mean = 37.0 exactly")

# D7 — the grouped mode on the same table
f1, f0, f2 = 11, 10, 7
chk(f1 == max(f6), "D7 modal class is 40-50 (f = 11, the maximum)")
chk(f1 - f0 > 0 and f1 - f2 > 0, "D7 modal-class neighbours: f0 = 10 < 11, f2 = 7 < 11")
denom = 2 * f1 - f0 - f2
eq(denom, 5, "D7 denominator 2f1 - f0 - f2 = 22-10-7 = 5")
mode7 = 40 + F(f1 - f0, denom) * 10
eq(mode7, 42, "D7 mode = 40 + ((11-10)/5)*10 = 42 exactly")

# D8 — the ungrouped mode + the bimodal honesty frame
from collections import Counter
c4 = Counter(D4)
eq(c4[5], 3, "D8 mode of D4 is 5 (frequency 3, every other value once)")
chk(all(v == 1 for k, v in c4.items() if k != 5), "D8 all non-5 values occur once")
B8 = [1, 2, 2, 3, 7, 8, 8, 9]
c8 = Counter(B8)
eq(sorted([k for k, v in c8.items() if v == 2]), [2, 8], "D8 bimodal frame modes = 2 and 8 (no single mode)")

print("=== 2.3 The Empirical Relation and Combined Means ===")

# E1 — the empirical relation: mode = 3*median - 2*mean (moderate skew only)
eq(3 * 38 - 2 * 37, 40, "E1 D6 predicted mode = 3(38) - 2(37) = 40")
eq(42 - 40, 2, "E1 D6 honest error: actual 42 vs predicted 40 (off by 2)")
pred4 = 3 * 5 - 2 * F(60, 11)
eq(pred4, F(45, 11), "E1 D4 predicted mode = 15 - 120/11 = 45/11")
eq(F(5) - F(45, 11), F(10, 11), "E1 D4 honest error: actual 5 - 45/11 = 10/11 (~0.909)")

# E2 — the skew-direction law
chk(F(60, 11) > 5, "E2 D4 mean 60/11 > median 5 -> positive (right) skew")
chk(6 > 5.5, "E2 D5 mean 6.0 > median 5.5 -> positive (right) skew")
chk(37 < 38 < 42, "E2 D6 mean 37 < median 38 < mode 42 -> negative (left) skew, the ordered ladder")

# E3 — the combined mean
n1, n2, m1, m2 = 30, 20, 62, 74
eq(n1 * m1, 1860, "E3 sum1 = 30*62 = 1860")
eq(n2 * m2, 1480, "E3 sum2 = 20*74 = 1480")
eq(F(n1 * m1 + n2 * m2, n1 + n2), F("66.8"), "E3 combined mean = 3340/50 = 66.8")
eq((62 + 74) / 2, 68, "E3 the naive trap: (62+74)/2 = 68 (WRONG for unequal sizes)")
chk(66.8 < 68, "E3 the combined mean sits BELOW the naive 68 (the larger, slower group weighs more)")
# the reverse problem
eq((3340 - 1860) / n2, 74, "E3 reverse: B's mean = (3340-1860)/20 = 74")
# the equal-size law
eq(F(25 * 62 + 25 * 74, 50), 68, "E3 equal sizes n1=n2=25: combined = 68 = the simple average")

print("=== the whole-book quiz-key + census laws ===")

# ch.1 keys (from verify-stat-ch01.ts Z05a, pinned run 1)
K1 = [[1, 3, 0, 2, 1], [2, 0, 3, 1, 3], [0, 2, 1, 3, 2]]
# ch.2 keys (this run's pins)
K2 = [[3, 1, 4, 0, 2], [0, 4, 2, 3, 1], [2, 0, 1, 4, 3]]
allk = K1 + K2
eq(len(allk), 6, "six quiz keys across the whole book")
for i in range(6):
    for j in range(i + 1, 6):
        chk(allk[i] != allk[j], f"quiz keys {i + 1} and {j + 1} pairwise distinct")
for i, k in enumerate(K2):
    chk(all(0 <= a <= 4 for a in k), f"ch.2 key {i + 1} indices all in 0..4 (5 options)")

# the exercise census 15 = L1..L6 2/3/3/3/2/2 per lesson
census = {"L1": 2, "L2": 3, "L3": 3, "L4": 3, "L5": 2, "L6": 2}
eq(sum(census.values()), 15, "census sums to 15 exercises per lesson")

# word floors
floors = {"2.1": 6000, "2.2": 6000, "2.3": 6000}
eq(sum(floors.values()), 18000, "chapter word floor = 18000 (the seats target 8000+ each)")

print()
print("=" * 64)
print(f"PIN_CHECK_STAT201: {PASS}/{PASS + FAIL}" + ("  --  ALL GREEN" if FAIL == 0 else f"  --  {FAIL} FAIL"))
if FAILS:
    print("FAILING:", FAILS)
    raise SystemExit(1)
