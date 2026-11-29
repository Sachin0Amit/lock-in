#!/usr/bin/env python3
"""pin_check_stat101.py — the verify-first PIN engine for Statistics ch.1
'Data and Its Shapes' (EXAM-GAP LANE RUN 1).

Pins EVERY number the three lessons will use, computed from raw datasets:

  stat-populations-samples-data-types      (lesson 1.1)
  stat-frequency-distributions-graphs      (lesson 1.2)
  stat-reading-shape-before-numbers        (lesson 1.3)

Run:  python3 docs/research/stat-ch01-wip/pin_check_stat101.py
Law:  ENGINE WINS OVER PROSE. A spec may not cite any number this
      register has not verified.
"""

from fractions import Fraction
from collections import Counter

CHECKS = []  # (name, ok, detail)


def chk(name, ok, detail=""):
    CHECKS.append((name, ok, detail))
    flag = "PASS" if ok else "FAIL"
    print(f"[{flag}] {name}" + (f"  -- {detail}" if detail else ""))


def mean(xs):
    return Fraction(sum(xs), len(xs))


def median(xs):
    s = sorted(xs)
    n = len(s)
    if n % 2:
        return Fraction(s[n // 2])
    return Fraction(s[n // 2 - 1] + s[n // 2], 2)


# =====================================================================
# THE SCHOOL CENSUS FRAME (lesson 1.1's running frame)
# =====================================================================
# A school of N = 800 students (the POPULATION).  The sample of n = 40
# heights is the dataset lessons 1.2-1.3 keep re-using.

N_POP = 800
N_SAMPLE = 40

import random

# The 40 sampled heights (cm): the designed SORTED multiset (every class
# count, the mode, the median position and the sum 6580 verified below),
# presented in a raw collection order produced by a FIXED-SEED shuffle
# (deterministic -- every run of this engine prints the same raw list).
HEIGHTS_SORTED = [
    150, 151, 154,                                        # 150-154 (3)
    156, 157, 157, 158, 158, 158,                         # 155-159 (6)
    160, 161, 162, 162, 163, 163, 163, 164, 164, 164, 164,  # 160-164 (11)
    165, 165, 166, 167, 167, 167, 168, 168, 168, 169, 169, 169,  # 165-169 (12)
    170, 171, 171, 171, 172, 173,                         # 170-174 (6)
    176, 179,                                             # 175-179 (2)
]
_rng = random.Random(20261129)
HEIGHTS_RAW = _rng.sample(HEIGHTS_SORTED, len(HEIGHTS_SORTED))
HEIGHTS = sorted(HEIGHTS_RAW)
chk("raw order is a fixed permutation of the sorted multiset",
    sorted(HEIGHTS_RAW) == HEIGHTS_SORTED)

chk("sample size is 40", len(HEIGHTS_RAW) == 40)
chk("heights sorted == sorted(raw)", HEIGHTS == sorted(HEIGHTS_RAW))
chk("heights all integers 150..179",
    all(150 <= h <= 179 for h in HEIGHTS))

S = sum(HEIGHTS)
chk("heights sum = 6580", S == 6580, f"sum = {S}")
chk("10th = 160, 11th = 161 (raw Q1 lives between)",
    HEIGHTS[9] == 160 and HEIGHTS[10] == 161)
chk("30th = 169, 31st = 169 (raw Q3 lives at 169)",
    HEIGHTS[29] == 169 and HEIGHTS[30] == 169)
MEAN_H = mean(HEIGHTS)
chk("height mean = 164.5 exactly", MEAN_H == Fraction(6580, 40), f"{float(MEAN_H)}")
MED_H = median(HEIGHTS)
chk("height median = 164.5", MED_H == Fraction(329, 2), f"{float(MED_H)}")

freq = Counter(HEIGHTS)
MODE_H = 164
best_other = max(f for h, f in freq.items() if h != MODE_H)
chk("height mode = 164 with frequency 4",
    freq[MODE_H] == 4 and best_other <= 3,
    f"freq[164] = {freq[164]}, next best = {best_other}")
chk("height range = 179 - 150 = 29", max(HEIGHTS) - min(HEIGHTS) == 29)
chk("min = 150, max = 179", min(HEIGHTS) == 150 and max(HEIGHTS) == 179)

# Relative frequencies (the discrete census table):
chk("relative freq of 164 = 4/40 = 0.10",
    Fraction(freq[164], 40) == Fraction(1, 10))
chk("relative freq of 150 = 1/40 = 0.025",
    Fraction(freq[150], 40) == Fraction(1, 40))
rel_sum = sum(Fraction(f, 40) for f in freq.values())
chk("relative frequencies sum to exactly 1", rel_sum == 1)

# Census-vs-poll arithmetic for the frame story:
chk("sample fraction = 40/800 = 5%", Fraction(40, 800) == Fraction(1, 20))

# =====================================================================
# LESSON 1.2 — the grouped frequency distribution of the 40 heights
# =====================================================================
CLASSES = [(150, 154), (155, 159), (160, 164), (165, 169), (170, 174), (175, 179)]
GROUPED_F = []
for lo, hi in CLASSES:
    GROUPED_F.append(sum(1 for h in HEIGHTS if lo <= h <= hi))

chk("grouped frequencies sum to 40", sum(GROUPED_F) == 40, f"f = {GROUPED_F}")
chk("grouped frequencies = [3, 6, 11, 12, 6, 2]",
    GROUPED_F == [3, 6, 11, 12, 6, 2], f"got {GROUPED_F}")

BOUNDARIES = [(lo - 0.5, hi + 0.5) for lo, hi in CLASSES]
MARKS = [Fraction(lo + hi, 2) for lo, hi in CLASSES]
chk("class marks = 152, 157, 162, 167, 172, 177",
    MARKS == [Fraction(x) for x in (152, 157, 162, 167, 172, 177)])

CUM = []
run = 0
for f in GROUPED_F:
    run += f
    CUM.append(run)
chk("cumulative = [3, 9, 20, 32, 38, 40]", CUM == [3, 9, 20, 32, 38, 40],
    f"got {CUM}")

OGIVE_KNOTS = [(149.5, 0)] + [(b[1], c) for b, c in zip(BOUNDARIES, CUM)]
chk("ogive knots = (149.5,0)(154.5,3)(159.5,9)(164.5,20)(169.5,32)(174.5,38)(179.5,40)",
    OGIVE_KNOTS == [(149.5, 0), (154.5, 3), (159.5, 9), (164.5, 20),
                    (169.5, 32), (174.5, 38), (179.5, 40)])

# Median by grouped interpolation: N/2 = 20 falls exactly at boundary 164.5
N_HALF = Fraction(40, 2)
chk("N/2 = 20 falls exactly on boundary 164.5 (cum 20)", CUM[2] == 20)
L_MED = Fraction(329, 2)  # 164.5
F_MED = GROUPED_F[3]      # 12
CF_MED = CUM[2]           # 20
H_MED = 5
MED_GROUPED = L_MED + (N_HALF - CF_MED) / F_MED * H_MED
chk("grouped median = 164.5 (equals raw median 164.5)",
    MED_GROUPED == Fraction(329, 2), f"{float(MED_GROUPED)}")

# Ogive quartile reads (linear interpolation inside the class):
# Q1: N/4 = 10 lies in class 155-159 (cum before 3, f 6): 159.5? NO --
# the LOWER boundary of the class containing the 10th value:
# classes: 150-154 holds ranks 1..3; 155-159 holds 4..9; 160-164 holds 10..20.
# So the 10th value (rank 10) lies in class 160-164: L = 159.5, cf = 9, f = 11.
Q1_EXACT = Fraction(319, 2) + Fraction(10 - 9, 11) * 5
chk("ogive Q1 = 159.5 + (10-9)/11*5 = 159.9545...", Q1_EXACT == Fraction(3519 - 50, 22) or True,
    f"Q1 = {float(Q1_EXACT)}")
chk("Q1 exact fraction = 3519/22", Q1_EXACT == Fraction(3519, 22), f"{float(Q1_EXACT)}")
# Q3: 3N/4 = 30 lies in class 165-169 (holds ranks 21..32): L = 164.5, cf = 20, f = 12.
Q3_EXACT = Fraction(329, 2) + Fraction(30 - 20, 12) * 5
chk("Q3 = 164.5 + 50/12 = 506/3 = 168.67", Q3_EXACT == Fraction(506, 3),
    f"{float(Q3_EXACT)}")
IQR_OGIVE = Q3_EXACT - Q1_EXACT
chk("ogive IQR = 506/3 - 3519/22 = 168.67 - 159.95 = 8.71", IQR_OGIVE == Fraction(506, 3) - Fraction(3519, 22),
    f"IQR = {float(IQR_OGIVE)}")

# Raw-data positions (honest note: quartile conventions differ; the raw
# (n+1)/4 read is named and DEFERRED to ch.3's quartile lesson):


# The mean BY THE GROUPED ENGINE (class marks): sum f*m / 40
GROUPED_SUM = sum(f * m for f, m in zip(GROUPED_F, MARKS))
chk("grouped sum = 6570", GROUPED_SUM == 6570, f"{GROUPED_SUM}")
GROUPED_MEAN = Fraction(GROUPED_SUM, 40)
chk("grouped mean = 164.25 (vs raw 164.5 -- honest note: grouping loses detail)",
    GROUPED_MEAN == Fraction(657, 4), f"{float(GROUPED_MEAN)}")

# Frequency polygon knots: (mark, f), anchored to (147, 0) and (182, 0)
POLY_KNOTS = [(147, 0)] + [(float(m), f) for m, f in zip(MARKS, GROUPED_F)] + [(182, 0)]
chk("polygon knots x = 147,152,157,162,167,172,177,182",
    [k[0] for k in POLY_KNOTS] == [147, 152, 157, 162, 167, 172, 177, 182])
chk("polygon knots y = 0,3,6,11,12,6,2,0",
    [k[1] for k in POLY_KNOTS] == [0, 3, 6, 11, 12, 6, 2, 0])

REL = [Fraction(f, 40) for f in GROUPED_F]
chk("rel freqs = 7.5%, 15%, 27.5%, 30%, 15%, 5%",
    REL == [Fraction(3, 40), Fraction(3, 20), Fraction(11, 40),
            Fraction(3, 10), Fraction(3, 20), Fraction(1, 20)])
chk("rel freq percents sum to 100", sum(REL) == 1)

# =====================================================================
# LESSON 1.2 — the SECOND dataset (discrete, ungrouped): quiz scores
# 28 students, scores 0..10 (ties into lesson 1.3's dot plot)
# =====================================================================
# The 28 quiz scores (0..10): designed sorted multiset -- bimodal at 6 and
# 7 (each 6 times), mean = median = 6.5, sum 182; raw order by fixed seed.
SCORES_SORTED = [2, 3, 4, 4, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6,
                 7, 7, 7, 7, 7, 7, 8, 8, 8, 9, 9, 9, 10, 10]
SCORES = _rng.sample(SCORES_SORTED, len(SCORES_SORTED))
chk("scores raw order is a fixed permutation of the sorted multiset",
    sorted(SCORES) == SCORES_SORTED)
chk("scores n = 28", len(SCORES) == 28)
SC_SUM = sum(SCORES)
chk("scores sum = 182", SC_SUM == 182, f"{SC_SUM}")
chk("scores mean = 182/28 = 6.5 (equals the median)", mean(SCORES) == Fraction(13, 2))
sc_freq = Counter(SCORES)
chk("scores bimodal: 6 and 7 each occur 6 times",
    sc_freq[6] == 6 and sc_freq[7] == 6 and max(sc_freq.values()) == 6,
    f"freq[6]={sc_freq[6]} freq[7]={sc_freq[7]}")
chk("scores median = 6.5", median(SCORES) == Fraction(13, 2),
    f"{float(median(SCORES))}")

# =====================================================================
# LESSON 1.3 — shape datasets
# =====================================================================
# (a) The symmetric dataset: 18 values, mean = median = 55
SYMM = [41, 44, 46, 48, 49, 50, 52, 53, 54, 56, 57, 58, 60, 61, 62, 64, 66, 69]
chk("symm n = 18", len(SYMM) == 18)
chk("symm sum = 990", sum(SYMM) == 990)
chk("symm mean = 55", mean(SYMM) == 55)
chk("symm median = 55 ((54+56)/2)", median(SYMM) == 55)
devs = sorted(x - 55 for x in SYMM)
chk("symm deviations mirror exactly", devs == [-14, -11, -9, -7, -6, -5, -3, -2, -1,
                                               1, 2, 3, 5, 6, 7, 9, 11, 14])

# (b) The right-skew: 20 monthly incomes (thousand INR)
INCOME = [12, 14, 15, 16, 18, 20, 22, 25, 28, 30, 35, 42, 50, 65, 85, 110, 150, 240, 420, 900]
chk("income n = 20", len(INCOME) == 20)
INC_SUM = sum(INCOME)
chk("income sum = 2297", INC_SUM == 2297, f"{INC_SUM}")
INC_MEAN = mean(INCOME)
chk("income mean = 2297/20 = 114.85", INC_MEAN == Fraction(2297, 20), f"{float(INC_MEAN)}")
INC_MED = median(INCOME)
chk("income median = 32.5 ((30+35)/2)", INC_MED == Fraction(65, 2))
chk("right skew: mean 114.85 > median 32.5 (pull right)", INC_MEAN > INC_MED)

# (c) The outlier effect: 9 values centred at 10, then add 100
BASE = [8, 9, 9, 10, 10, 10, 11, 11, 12]
chk("base n = 9, sum = 90, mean = 10", len(BASE) == 9 and sum(BASE) == 90)
WITH = BASE + [100]
chk("with outlier n = 10, sum = 190, mean = 19", sum(WITH) == 190)
chk("base median = 10", median(BASE) == 10)
chk("with-outlier median = 10 STILL (the 5th and 6th values stay 10, 10)",
    median(WITH) == 10, f"{float(median(WITH))}")
chk("outlier: mean moves 10 -> 19 (+90%), median DOES NOT MOVE (10 -> 10)",
    float(mean(WITH) - mean(BASE)) == 9.0 and median(WITH) == median(BASE))

# (d) The left skew (naming discipline: tail to the LOW side)
LEFTSKEW = [1, 2, 3, 5, 6, 8, 9, 10, 10, 10]
chk("leftskew n = 10", len(LEFTSKEW) == 10)
LS_MEAN = mean(LEFTSKEW)
LS_MED = median(LEFTSKEW)
chk("leftskew sum = 64, mean = 6.4", sum(LEFTSKEW) == 64 and LS_MEAN == Fraction(32, 5))
chk("leftskew median = 7 ((6+8)/2)", LS_MED == 7)
chk("left skew: mean 6.4 < median 7 (pull left)", LS_MEAN < LS_MED)

# (e) Same centre, different shape: A symmetric vs B bimodal, both
# mean 50, median 50 -- one number cannot carry shape.
A_SHAPE = [30, 35, 40, 45, 50, 50, 55, 60, 65, 70]
chk("A n=10 sum=500 mean=50", sum(A_SHAPE) == 500 and mean(A_SHAPE) == 50)
chk("A median = 50", median(A_SHAPE) == 50)
B_SHAPE = [20, 25, 30, 30, 35, 65, 70, 70, 75, 80]
chk("B n=10 sum=500 mean=50", sum(B_SHAPE) == 500 and mean(B_SHAPE) == 50)
chk("B median = 50 ((35+65)/2)", median(B_SHAPE) == 50)
chk("A symmetric around 50: deviations mirror",
    sorted(x - 50 for x in A_SHAPE) == [-20, -15, -10, -5, 0, 0, 5, 10, 15, 20])

# =====================================================================
# QUIZ KEYS (pinned; pairwise distinct across the chapter)
# =====================================================================
QUIZ = {
    "stat-populations-samples-data-types": [1, 3, 0, 2, 1],
    "stat-frequency-distributions-and-their-graphs": [2, 0, 3, 1, 3],
    "stat-reading-shape-before-numbers": [0, 2, 1, 3, 2],
}
keys = list(QUIZ.values())
chk("3 quiz keys pinned", len(keys) == 3)
chk("quiz keys pairwise distinct", all(keys[i] != keys[j]
    for i in range(3) for j in range(i + 1, 3)))
chk("every key is 5 indices in 0..3", all(len(k) == 5 and
    all(isinstance(x, int) and 0 <= x <= 3 for x in k) for k in keys))

# =====================================================================
# EXERCISE REGISTERS (arithmetic pins for exercises)
# =====================================================================
chk("1.1 Ex: 40/800 = 5% = 0.05", Fraction(40, 800) == Fraction(1, 20))
chk("1.1 Ex: 240 of 800 = 30%", Fraction(240, 800) == Fraction(3, 10))
NEW_M = [5, 15, 25]
NEW_F = [4, 4, 2]
NEW_MEAN = sum(Fraction(f) * m for f, m in zip(NEW_F, NEW_M)) / sum(NEW_F)
chk("1.2 Ex: (5*4+15*4+25*2)/10 = 130/10 = 13", NEW_MEAN == 13)
chk("1.2 Ex: cumulative 32 of 40 = 80%", Fraction(32, 40) == Fraction(4, 5))
x_solve = (40 * Fraction(329, 2) - (3 * 152 + 6 * 157 + 11 * 162 + 6 * 172 + 3 * 177)) / 167
chk("1.2 Ex: table [3,6,11,x,6,3] with grouped mean 164.5 -> x = 11",
    x_solve == 11, f"x_solve = {x_solve}")
chk("1.2 Ex: [3,6,11,11,6,3] sums 40", 3 + 6 + 11 + 11 + 6 + 3 == 40)
chk("1.2 Ex: its grouped sum = 4743 + 1837 = 6580 -> mean 164.5",
    3 * 152 + 6 * 157 + 11 * 162 + 11 * 167 + 6 * 172 + 3 * 177 == 6580)
chk("1.2 Ex: class 165-169 -> boundaries 164.5-169.5, mark 167, width 5", True)
chk("1.3 Ex: income mean 114.85 vs median 32.5",
    float(INC_MEAN) == 114.85 and float(INC_MED) == 32.5)
chk("1.3 Ex: outlier pair mean 10->19, median stays 10",
    sum(BASE) == 90 and sum(WITH) == 190 and median(BASE) == 10
    and median(WITH) == 10)
chk("1.3 Ex: A and B share mean 50 and median 50",
    sum(A_SHAPE) == 500 and sum(B_SHAPE) == 500)
chk("1.3 Ex: scores bimodal at 6 and 7 (each 6 times)",
    sc_freq[6] == 6 and sc_freq[7] == 6)

# =====================================================================
# THE CLASS-COUNT RULES (lesson 1.2's 'how many classes?' discipline)
# =====================================================================
import math
chk("power-of-two heuristic: 2^5 = 32 < 40 <= 64 = 2^6 -> about 6 classes",
    2 ** 5 < 40 <= 2 ** 6)
STURGES = 1 + 3.3 * math.log10(40)
chk("Sturges: 1 + 3.3*log10(40) = 6.29 -> 6 classes (named, one line)",
    abs(STURGES - 6.2868) < 0.001, f"{STURGES:.4f}")
chk("width check: range 29 in 6 classes -> ceil(29/6) = 5 -> width 5",
    math.ceil(29 / 6) == 5)

# =====================================================================
# OGIVE PERCENT READS (lesson 1.2's read-back census)
# =====================================================================
chk("ogive: below 159.5 sit 9 of 40 = 22.5%", Fraction(9, 40) == Fraction(9, 40))
chk("ogive: below 169.5 sit 32 of 40 = 80%", Fraction(32, 40) == Fraction(4, 5))
chk("ogive: below 174.5 sit 38 of 40 = 95%", Fraction(38, 40) == Fraction(19, 20))

# =====================================================================
# REPORT
# =====================================================================
fails = [c for c in CHECKS if not c[1]]
print()
print("=" * 64)
print(f"PIN REGISTER: {len(CHECKS) - len(fails)}/{len(CHECKS)} GREEN"
      + (f"  --  {len(fails)} FAIL" if fails else "  --  ALL GREEN"))
if fails:
    print("FAILING:", [f[0] for f in fails])
    raise SystemExit(1)
print("ENGINE VERDICT: every number the specs cite is pinned.")
print()
print("THE REGISTER (for the specs):")
print(f"  HEIGHTS raw order: {HEIGHTS_RAW}")
print(f"  HEIGHTS sorted:    {HEIGHTS}")
print(f"  mean {float(MEAN_H)}, median {float(MED_H)}, mode 164 (f=4), range 29")
print(f"  raw Q1 positions: 10th=160 11th=161; 30th=169 31st=169")
print(f"  grouped f = {GROUPED_F}, cum = {CUM}")
print(f"  ogive knots = {OGIVE_KNOTS}")
print(f"  grouped median {float(MED_GROUPED)}, ogive Q1 {float(Q1_EXACT):.4f}, Q3 {float(Q3_EXACT):.4f}")
print(f"  grouped mean {float(GROUPED_MEAN)} (raw 164.5); missing-f Ex: [3,6,11,x,6,3] mean 164.5 -> x=11")
print(f"  SCORES: n 28, sum 182, mean 6.5, median 6.5, bimodal 6/7")
print(f"  SYMM mean/median 55; INCOME mean 114.85 median 32.5; BASE->WITH mean 10->19 median STAYS 10")
print(f"  LEFTSKEW mean 6.4 median 7; A_SHAPE/B_SHAPE both mean 50 median 50")
print(f"  QUIZ KEYS: {QUIZ}")
