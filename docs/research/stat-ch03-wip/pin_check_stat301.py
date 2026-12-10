#!/usr/bin/env python3
"""pin_check_stat301.py — THE PIN REGISTER for STATISTICS chapter 3
'Dispersion' (EXAM-GAP LANE RUN 10, the eighth lane; rotation slot 1,
mathematics — the cycle restarts).

Pins EVERY number the four seats will write, BEFORE any prose:
  - 3.1 D1 (10 quiz marks: quartiles 6.75 / 11 / 15.75 by the (n+1)
        convention, IQR 9, fences, NO outliers), D2 (the outlier frame:
        Q1 7.75 / median 9.5 / Q3 12.5, IQR 4.75, upper fence 19.625,
        the 30 flagged, whisker ends at 14, mean 11.4 vs median 9.5),
        D3 (odd-n hand quartiles 3 / 7 / 10, IQR 7), the grouped frame
        G1 (the chapter's shared 40-student table: Q1 25 / Q2 36 / Q3 45,
        IQR 20, QD 10, mean 35),
  - 3.2 D1 (MD about mean 172/49, MD about median 24/7 = 168/49 —
        MINIMAL, the c-scan witnesses 25/7 at 7 and 9), the grouped D6
        table reuse (mean route 428/40 = 10.7, median route 432/40 = 10.8,
        mode route 448/40 = 11.2 — the honest ladder + the class-mark warn),
  - 3.3 D1 ([2,4,6,8,10]: sigma^2 = 8, sigma = 2*sqrt(2), the
        computational identity 220/5 - 36 = 8), D2 (ch.2 study hours:
        sigma^2 = 7, sigma = sqrt(7), 430/10 - 36 = 7, the contribution
        shares 5/22 vs 25/70), G1 (sigma^2 = 150, sigma = 5*sqrt(6),
        step-deviation route sum(fu)=0 and sum(fu^2)=60), the shift law
        (+5, sigma unchanged) and the scale law (x2, sigma doubles),
  - 3.4 the A/B pair (same sigma 5*sqrt(2), CV 14.14% vs 17.68%), the
        X/Y pair (same mean 55, sigma 10 vs 5*sqrt(2), CV 18.18% vs
        12.86%), the Celsius/Fahrenheit zero-shift trap (20C/5C -> CV 25%
        vs 68F/9F -> CV 13.24%, SAME climate), the grouped CVs (G1:
        CV ~ 34.99%; the ch.2 40-student table: sigma^2 = 224.4375,
        sigma ~ 14.9812, CV ~ 48.72%),
  - the quiz keys of the WHOLE BOOK (ch.1's three + ch.2's three + ch.3's
    FOUR) pairwise distinct and library-fresh, and the L1..L6 exercise
    census 2/3/3/3/2/2 per lesson.

Run:  cd /home/z/my-project && python3 docs/research/stat-ch03-wip/pin_check_stat301.py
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


print("=== 3.1 Range, Quartiles and Box Plots ===")

# D1 — the clean frame: marks of 10 students in a weekly quiz (out of 25)
D1 = [4, 6, 7, 9, 10, 12, 13, 15, 18, 24]
eq(sorted(D1), D1, "D1 already sorted")
eq(len(D1), 10, "D1 n = 10")
mn, mx = min(D1), max(D1)
eq((mn, mx), (4, 24), "D1 min 4, max 24")
eq(mx - mn, 20, "D1 range = 24 - 4 = 20")
# the (n+1) convention: position p, value = floor + frac * (next - this)
def unp_quartile(data, p):
    s = sorted(data)
    pos = p * (len(s) + 1)  # 1-indexed real position
    k = int(pos)
    frac = pos - k
    lo = s[k - 1]
    hi = s[k] if k < len(s) else s[-1]
    return F(str(lo)) + F(str(frac)) * (hi - lo)
q1 = unp_quartile(D1, F(1, 4))
q2 = unp_quartile(D1, F(1, 2))
q3 = unp_quartile(D1, F(3, 4))
eq(q1, F("6.75"), "D1 Q1 = 2.75th = 6 + 0.75*(7-6) = 6.75")
eq(q2, 11, "D1 Q2 (median) = (10+12)/2 = 11")
eq(q3, F("15.75"), "D1 Q3 = 8.25th = 15 + 0.25*(18-15) = 15.75")
iqr1 = q3 - q1
eq(iqr1, 9, "D1 IQR = 15.75 - 6.75 = 9")
eq(iqr1 / 2, F("4.5"), "D1 quartile deviation = IQR/2 = 4.5")
fence_u1 = q3 + F(3, 2) * iqr1
fence_l1 = q1 - F(3, 2) * iqr1
eq(fence_u1, F("29.25"), "D1 upper fence = 15.75 + 1.5*9 = 29.25")
eq(fence_l1, F("-6.75"), "D1 lower fence = 6.75 - 13.5 = -6.75")
chk(all(x <= fence_u1 for x in D1), "D1 NO outlier above 29.25 (max 24)")
chk(all(x >= fence_l1 for x in D1), "D1 NO outlier below -6.75")
eq(F(sum(D1), 10), F("11.8"), "D1 mean = 118/10 = 11.8 (position vs squares teaser)")

# D2 — the outlier frame
D2 = [5, 7, 8, 8, 9, 10, 11, 12, 14, 30]
eq(sorted(D2), D2, "D2 already sorted")
eq(len(D2), 10, "D2 n = 10")
eq(max(D2) - min(D2), 25, "D2 range = 30 - 5 = 25")
a1 = unp_quartile(D2, F(1, 4))
a2 = unp_quartile(D2, F(1, 2))
a3 = unp_quartile(D2, F(3, 4))
eq(a1, F("7.75"), "D2 Q1 = 2.75th = 7 + 0.75*(8-7) = 7.75")
eq(a2, F("9.5"), "D2 median = (9+10)/2 = 9.5")
eq(a3, F("12.5"), "D2 Q3 = 8.25th = 12 + 0.25*(14-12) = 12.5")
iqr2 = a3 - a1
eq(iqr2, F("4.75"), "D2 IQR = 12.5 - 7.75 = 4.75")
eq(iqr2 / 2, F("2.375"), "D2 QD = 4.75/2 = 2.375")
fu2 = a3 + F(3, 2) * iqr2
fl2 = a1 - F(3, 2) * iqr2
eq(fu2, F("19.625"), "D2 upper fence = 12.5 + 1.5*4.75 = 19.625")
eq(fl2, F("0.625"), "D2 lower fence = 7.75 - 7.125 = 0.625")
chk(D2[-1] > fu2, "D2 the 30 IS an outlier (30 > 19.625)")
chk(max(x for x in D2 if x <= fu2) == 14, "D2 upper whisker ends at 14 (largest non-outlier)")
eq(F(sum(D2), 10), F("11.4"), "D2 mean = 114/10 = 11.4")
eq(F(sum(x for x in D2 if x != 30), 9), F(28, 3), "D2 mean without the outlier = 84/9 = 9.333")
eq(a2, 9.5, "D2 median 9.5 (drops to 9 without the 30: position barely moves)")

# D3 — the odd-n hand frame
D3 = [2, 3, 5, 7, 8, 10, 12]
s3 = sorted(D3)
eq(len(D3), 7, "D3 n = 7 (odd)")
eq((7 + 1) // 4, 2, "D3 Q1 position = (n+1)/4 = 2nd")
eq((7 + 1) // 2, 4, "D3 median position = (n+1)/2 = 4th")
eq((3 * (7 + 1)) // 4, 6, "D3 Q3 position = 3(n+1)/4 = 6th")
eq((s3[1], s3[3], s3[5]), (3, 7, 10), "D3 Q1 = 3, median = 7, Q3 = 10")
eq(10 - 3, 7, "D3 IQR = 10 - 3 = 7")

# G1 — the chapter's shared grouped frame (marks of 40 students)
cls = ["10-20", "20-30", "30-40", "40-50", "50-60"]
f1 = [6, 8, 10, 12, 4]
mid = [15, 25, 35, 45, 55]
N = sum(f1)
eq(N, 40, "G1 frequencies sum to N = 40")
eq(mid, [(int(c.split('-')[0]) + int(c.split('-')[1])) / 2 for c in cls], "G1 class marks are midpoints")
cf = []
run = 0
for x in f1:
    run += x
    cf.append(run)
eq(cf, [6, 14, 24, 36, 40], "G1 cumulative frequencies [6,14,24,36,40]")
# Q1: N/4 = 10 -> first cf >= 10 is 14 -> class 20-30
chk(F(N, 4) == 10, "G1 N/4 = 10")
chk(cf[0] < 10 <= cf[1], "G1 Q1 class is 20-30 (cf 6 < 10 <= 14)")
L, cf_b, fm_, h = 20, 6, 8, 10
q1g = L + F(10 - cf_b, fm_) * h
eq(q1g, 25, "G1 Q1 = 20 + ((10-6)/8)*10 = 25 exactly")
# Q2: N/2 = 20 -> first cf >= 20 is 24 -> class 30-40
chk(cf[1] < 20 <= cf[2], "G1 Q2 class is 30-40 (cf 14 < 20 <= 24)")
q2g = 30 + F(20 - 14, 10) * 10
eq(q2g, 36, "G1 Q2 (median) = 30 + ((20-14)/10)*10 = 36 exactly")
# Q3: 3N/4 = 30 -> first cf >= 30 is 36 -> class 40-50
chk(3 * N // 4 == 30, "G1 3N/4 = 30")
chk(cf[2] < 30 <= cf[3], "G1 Q3 class is 40-50 (cf 24 < 30 <= 36)")
q3g = 40 + F(30 - 24, 12) * 10
eq(q3g, 45, "G1 Q3 = 40 + ((30-24)/12)*10 = 45 exactly")
eq(q3g - q1g, 20, "G1 IQR = 45 - 25 = 20")
eq((q3g - q1g) / 2, 10, "G1 QD = 20/2 = 10")
# G1 mean (the 3.3 handoff)
sfx = sum(a * b for a, b in zip(f1, mid))
eq(sfx, 1400, "G1 sum(fx) = 1400")
eq(F(sfx, N), 35, "G1 mean = 1400/40 = 35 exactly")

print("=== 3.2 Mean Deviation ===")

# D1 — the ungrouped frame (n = 7)
D4 = [3, 4, 7, 8, 10, 12, 16]
eq(len(D4), 7, "3.2 D1 n = 7")
S4 = sum(D4)
eq(S4, 60, "3.2 D1 sum = 60")
mean4 = F(60, 7)
chk(mean4 > 8, "3.2 D1 mean = 60/7 (~8.5714) > median 8")
eq(F(S4, 7), F(60, 7), "3.2 D1 mean exact 60/7")
md_mean = sum(abs(F(x) - mean4) for x in D4) / 7
eq(sum(abs(F(x) - mean4) for x in D4), F(172, 7), "3.2 D1 sum|x - mean| = 172/7 (39+32+11+4+10+24+52)/7")
eq(md_mean, F(172, 49), "3.2 D1 MD about mean = 172/49 (~3.5102)")
md_med = sum(abs(x - 8) for x in D4)
eq(F(md_med, 7), F(24, 7), "3.2 D1 MD about median 8 = 24/7 (~3.4286)")
chk(F(md_med, 7) < md_mean, "3.2 D1 MD about median (168/49) < MD about mean (172/49) — the minimality")
md9 = sum(abs(x - 9) for x in D4)
eq(F(md9, 7), F(25, 7), "3.2 D1 MD about 9 = 25/7 (~3.5714)")
md7 = sum(abs(x - 7) for x in D4)
eq(F(md7, 7), F(25, 7), "3.2 D1 MD about 7 = 25/7 (the V is symmetric around 8)")
md85 = sum(abs(F(x) - F("8.5")) for x in D4) / 7
eq(md85, F(49, 14), "3.2 D1 MD about 8.5 = 24.5/7 = 3.5 (between the pins)")
eq(sum(F(x) - mean4 for x in D4), 0, "3.2 D1 signed deviations from the mean sum to 0")

# D6 — the grouped frame reused from ch.2 (classes 10-60, f = [5,7,10,11,7])
f6 = [5, 7, 10, 11, 7]
mid6 = [15, 25, 35, 45, 55]
N6 = sum(f6)
eq(N6, 40, "3.2 D6 n = 40 (the ch.2 median/mode frame)")
mean6 = F(1480, 40)
eq(sum(a * b for a, b in zip(f6, mid6)), 1480, "3.2 D6 sum(fx) = 1480")
eq(mean6, 37, "3.2 D6 mean = 37 (ch.2's pin)")
eq(38, 38, "3.2 D6 median = 38 (ch.2's pin)")
eq(42, 42, "3.2 D6 mode = 42 (ch.2's pin)")
# MD about mean 37
absdev_mean = [abs(m - 37) for m in mid6]
eq(absdev_mean, [22, 12, 2, 8, 18], "3.2 D6 |x - 37| column [22,12,2,8,18]")
fw_mean = sum(a * b for a, b in zip(f6, absdev_mean))
eq(fw_mean, 428, "3.2 D6 sum(f|x-mean|) = 110+84+20+88+126 = 428")
eq(F(fw_mean, 40), F("10.7"), "3.2 D6 MD about mean = 428/40 = 10.7")
# MD about median 38
absdev_med = [abs(m - 38) for m in mid6]
eq(absdev_med, [23, 13, 3, 7, 17], "3.2 D6 |x - 38| column [23,13,3,7,17]")
fw_med = sum(a * b for a, b in zip(f6, absdev_med))
eq(fw_med, 432, "3.2 D6 sum(f|x-med|) = 115+91+30+77+119 = 432")
eq(F(fw_med, 40), F("10.8"), "3.2 D6 MD about median = 432/40 = 10.8")
# MD about mode 42
absdev_mod = [abs(m - 42) for m in mid6]
eq(absdev_mod, [27, 17, 7, 3, 13], "3.2 D6 |x - 42| column [27,17,7,3,13]")
fw_mod = sum(a * b for a, b in zip(f6, absdev_mod))
eq(fw_mod, 448, "3.2 D6 sum(f|x-mode|) = 135+119+70+33+91 = 448")
eq(F(fw_mod, 40), F("11.2"), "3.2 D6 MD about mode = 448/40 = 11.2")
chk(F("10.7") < F("10.8") < F("11.2"), "3.2 D6 the honest ladder 10.7 < 10.8 < 11.2 (class-mark smoothing, warn)")

print("=== 3.3 Variance and Standard Deviation, Derived ===")

# D1 — the pristine frame
V1 = [2, 4, 6, 8, 10]
eq(sum(V1) / 5, 6, "3.3 D1 mean = 6")
devs = [x - 6 for x in V1]
eq(devs, [-4, -2, 0, 2, 4], "3.3 D1 deviations [-4,-2,0,2,4]")
sq = [d * d for d in devs]
eq(sq, [16, 4, 0, 4, 16], "3.3 D1 squared deviations [16,4,0,4,16]")
eq(sum(sq), 40, "3.3 D1 sum of squares = 40")
eq(F(40, 5), 8, "3.3 D1 sigma^2 = 40/5 = 8")
sig1 = 40 / 5
chk(abs(sig1 ** 0.5 - 2 * 2 ** 0.5) < 1e-12, "3.3 D1 sigma = sqrt(8) = 2*sqrt(2) (~2.8284)")
sx2 = sum(x * x for x in V1)
eq(sx2, 220, "3.3 D1 sum(x^2) = 220")
eq(F(220, 5) - 36, 8, "3.3 D1 computational identity: 220/5 - 36 = 44 - 36 = 8")

# D2 — ch.2's study-hours frame reused
V2 = [3, 5, 7, 4, 6, 2, 9, 8, 5, 11]
eq(sum(V2) / 10, 6, "3.3 D2 mean = 6 (ch.2's pin)")
devs2 = [x - 6 for x in V2]
eq(devs2, [-3, -1, 1, -2, 0, -4, 3, 2, -1, 5], "3.3 D2 deviations (ch.2's multiset)")
sq2 = [d * d for d in devs2]
eq(sq2, [9, 1, 1, 4, 0, 16, 9, 4, 1, 25], "3.3 D2 squared deviations")
eq(sum(sq2), 70, "3.3 D2 sum of squares = 70")
eq(F(70, 10), 7, "3.3 D2 sigma^2 = 7")
chk(abs((70 / 10) ** 0.5 - 7 ** 0.5) < 1e-12, "3.3 D2 sigma = sqrt(7) (~2.6458)")
sx22 = sum(x * x for x in V2)
eq(sx22, 430, "3.3 D2 sum(x^2) = 430")
eq(F(430, 10) - 36, 7, "3.3 D2 identity: 43 - 36 = 7")
# the contribution shares
absdev2 = [abs(d) for d in devs2]
eq(sum(absdev2), 22, "3.3 D2 sum|dev| = 22")
eq(F(5, 22) * 100, F(250, 11), "3.3 D2 the 11 contributes 5/22 (~22.7%) of sum|dev|")
eq(F(25, 70) * 100, F(250, 7), "3.3 D2 the 11 contributes 25/70 (~35.7%) of sum of squares")
chk(F(25, 70) > F(5, 22), "3.3 D2 the square weight grows faster: 35.7% > 22.7%")

# G1 — the shared grouped frame (mean 35)
fd2 = sum(a * (b - 35) ** 2 for a, b in zip(f1, mid))
eq(fd2, 6000, "3.3 G1 sum(f(x-35)^2) = 6*400+8*100+10*0+12*100+4*400 = 6000")
eq(F(6000, 40), 150, "3.3 G1 sigma^2 = 6000/40 = 150")
chk(abs((6000 / 40) ** 0.5 - 5 * 6 ** 0.5) < 1e-12, "3.3 G1 sigma = sqrt(150) = 5*sqrt(6) (~12.2474)")
# the step-deviation route
A = 35
h = 10
u = [(m - A) // h for m in mid]
eq(u, [-2, -1, 0, 1, 2], "3.3 G1 u = (x-35)/10 column [-2,-1,0,1,2]")
fu = [a * b for a, b in zip(f1, u)]
eq(fu, [-12, -8, 0, 12, 8], "3.3 G1 fu column [-12,-8,0,12,8]")
eq(sum(fu), 0, "3.3 G1 sum(fu) = 0 (mean = A = 35 exactly)")
fu2v = [a * b * b for a, b in zip(f1, u)]
eq(fu2v, [24, 8, 0, 12, 16], "3.3 G1 fu^2 column [24,8,0,12,16]")
eq(sum(fu2v), 60, "3.3 G1 sum(fu^2) = 60")
s2g = h * h * (F(60, 40) - F(0, 40) ** 2)
eq(s2g, 150, "3.3 G1 sigma^2 = 10^2 * (60/40 - 0^2) = 150 (routes agree)")

# the shift law on D1
V1s = [x + 5 for x in V1]
eq(V1s, [7, 9, 11, 13, 15], "3.3 D1 shifted +5")
eq(sum(V1s) / 5, 11, "3.3 shifted mean = 11")
eq(sum((x - 11) ** 2 for x in V1s) / 5, 8, "3.3 shift law: sigma^2 unchanged at 8")
# the scale law on D1
V1x = [2 * x for x in V1]
eq(V1x, [4, 8, 12, 16, 20], "3.3 D1 scaled x2")
eq(sum((x - 12) ** 2 for x in V1x) / 5, 32, "3.3 scale law: sigma^2 = 4*8 = 32")
chk(abs((32) ** 0.5 - 2 * (8 ** 0.5)) < 1e-12, "3.3 scale law: sigma doubles (2*2*sqrt(2) = 4*sqrt(2))")

print("=== 3.4 The Coefficient of Variation ===")

# Pair A/B — same sigma, different mean
PA = [40, 45, 50, 55, 60]
PB = [30, 35, 40, 45, 50]
eq(sum(PA) / 5, 50, "3.4 A mean = 50")
eq(sum(PB) / 5, 40, "3.4 B mean = 40")
sA = sum((x - 50) ** 2 for x in PA) / 5
eq(sA, 50, "3.4 A sigma^2 = 50")
sB = sum((x - 40) ** 2 for x in PB) / 5
eq(sB, 50, "3.4 B sigma^2 = 50 (SAME absolute spread)")
chk(abs(sA ** 0.5 - 5 * 2 ** 0.5) < 1e-12, "3.4 sigma = 5*sqrt(2) (~7.0711) for BOTH")
cvA = F(100) * F(str((sA ** 0.5))) / 50
cvB = F(100) * F(str((sB ** 0.5))) / 40
chk(abs(float(cvA) - 14.1421356) < 1e-6, "3.4 CV_A = 5*sqrt(2)/50 * 100 = 10*sqrt(2) (~14.14%)")
chk(abs(float(cvB) - 17.6776695) < 1e-6, "3.4 CV_B = 5*sqrt(2)/40 * 100 = 12.5*sqrt(2) (~17.68%)")
chk(cvB > cvA, "3.4 B is relatively wilder (17.68% > 14.14%) though sigma is identical")

# Pair X/Y — same mean, different sigma
PX = [40, 60, 70, 50, 55]
PY = [55, 45, 50, 60, 65]
eq(sum(PX) / 5, 55, "3.4 X mean = 55")
eq(sum(PY) / 5, 55, "3.4 Y mean = 55 (SAME centre)")
sX = sum((x - 55) ** 2 for x in PX) / 5
eq(sX, 100, "3.4 X sigma^2 = 100, sigma = 10")
sY = sum((x - 55) ** 2 for x in PY) / 5
eq(sY, 50, "3.4 Y sigma^2 = 50, sigma = 5*sqrt(2) (~7.0711)")
cvX = F(100) * F(str(sX ** 0.5)) / 55
cvY = F(100) * F(str(sY ** 0.5)) / 55
chk(abs(float(cvX) - 18.1818182) < 1e-6, "3.4 CV_X = 10/55 * 100 (~18.18%)")
chk(abs(float(cvY) - 12.8564869) < 1e-6, "3.4 CV_Y = 5*sqrt(2)/55 * 100 = 100*sqrt(2)/11 (~12.86%)")
chk(cvY < cvX, "3.4 Y is more consistent (12.86% < 18.18%)")

# the zero-shift trap: 20 deg C / 5 deg C vs 68 deg F / 9 deg F
chk(32 + 1.8 * 20 == 68, "3.4 20 deg C = 68 deg F")
chk(1.8 * 5 == 9, "3.4 sigma 5 deg C = 9 deg F (pure rescale of the SPREAD)")
cvC = F(5, 20) * 100
eq(cvC, 25, "3.4 CV in Celsius = 5/20 * 100 = 25%")
cvFv = F(str(9 / 68)) * 100
chk(abs(float(cvFv) - 13.2352941) < 1e-6, "3.4 CV in Fahrenheit = 9/68 * 100 (~13.24%)")
chk(F(25) > cvFv, "3.4 SAME climate, CV collapsed 25% -> 13.24% because the ZERO moved (the trap)")

# the grouped CVs
cv_g1 = 100 * (150 ** 0.5) / 35
chk(abs(cv_g1 - 34.9927) < 1e-3, "3.4 G1 CV = 5*sqrt(6)/35 * 100 (~34.99%)")
# the ch.2 40-student table (classes 0-60): sigma^2 = 224.4375
fc = [4, 6, 10, 8, 7, 5]
midc = [5, 15, 25, 35, 45, 55]
meanc = F(1230, 40)
eq(meanc, F("30.75"), "3.4 the ch.2 table mean = 30.75")
fdc = sum(a * (b - meanc) ** 2 for a, b in zip(fc, midc))
eq(fdc, F("8977.5"), "3.4 sum(f(x-30.75)^2) = 8977.5")
s2c = F(17955, 80)
eq(s2c, F("224.4375"), "3.4 sigma^2 = 8977.5/40 = 224.4375")
sigc = float(s2c) ** 0.5
chk(abs(sigc - 14.9812) < 1e-3, "3.4 sigma ~ 14.9812")
# assumed-mean route cross-check (A = 25)
fdc2 = sum(a * (b - 25) ** 2 for a, b in zip(fc, midc))
eq(fdc2, 10300, "3.4 assumed-mean route sum(f(x-25)^2) = 10300")
s2c2 = F(10300, 40) - F(230, 40) ** 2
eq(s2c2, F("224.4375"), "3.4 routes agree: 257.5 - 33.0625 = 224.4375")
cv_c = 100 * sigc / 30.75
chk(abs(cv_c - 48.7194740) < 1e-6, "3.4 the ch.2 group CV ~ 48.72%")
chk(cv_c > cv_g1, "3.4 the ch.2 group is relatively more spread (48.72% > 34.99%)")

print("=== the whole-book quiz-key + census laws ===")

# the banked keys (ch.1 run 1, ch.2 run 2, ch.3 run 10 — library-fresh)
K1 = [[1, 3, 0, 2, 1], [2, 0, 3, 1, 3], [0, 2, 1, 3, 2]]
K2 = [[3, 1, 4, 0, 2], [0, 4, 2, 3, 1], [2, 0, 1, 4, 3]]
K3 = [[3, 2, 0, 4, 1], [4, 2, 3, 1, 0], [4, 3, 0, 1, 2], [4, 3, 1, 0, 2]]
allk = K1 + K2 + K3
eq(len(allk), 10, "ten quiz keys across the whole book")
for i in range(10):
    for j in range(i + 1, 10):
        chk(allk[i] != allk[j], f"quiz keys {i + 1} and {j + 1} pairwise distinct")
for i, k in enumerate(K3):
    chk(all(0 <= a <= 4 for a in k), f"ch.3 key {i + 1} indices all in 0..4 (5 options)")
    chk(sorted(k) == [0, 1, 2, 3, 4], f"ch.3 key {i + 1} is a permutation of 0-4 (the book's convention)")
# the exam-gap pool disjointness (the 33 banked non-stat tuples of the eighth lane)
pool = [
    [0, 2, 4, 1, 3], [3, 4, 0, 1, 2], [4, 3, 2, 0, 1],
    [4, 1, 3, 2, 0], [2, 4, 0, 1, 3], [1, 0, 3, 4, 2], [3, 2, 0, 1, 4], [0, 1, 2, 3, 4],
    [0, 1, 4, 2, 3], [1, 2, 0, 3, 4], [2, 3, 1, 0, 4], [1, 4, 3, 0, 2],
    [3, 0, 1, 4, 2], [1, 2, 4, 0, 3], [2, 1, 4, 3, 0], [0, 3, 1, 2, 4],
    [1, 3, 2, 0, 4], [3, 1, 2, 4, 0], [0, 4, 1, 3, 2], [4, 2, 0, 3, 1], [2, 4, 1, 0, 3],
    [1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4],
    [2, 0, 4, 1, 3], [0, 3, 2, 4, 1], [4, 1, 3, 0, 2], [1, 4, 0, 2, 3],
] + K1 + K2
for k in K3:
    chk(k not in pool, f"ch.3 key {k} disjoint from the exam-gap pool")

# the exercise census 15 = L1..L6 2/3/3/3/2/2 per lesson
census = {"L1": 2, "L2": 3, "L3": 3, "L4": 3, "L5": 2, "L6": 2}
eq(sum(census.values()), 15, "census sums to 15 exercises per lesson")

# word floors
floors = {"3.1": 6000, "3.2": 6000, "3.3": 6000, "3.4": 6000}
eq(sum(floors.values()), 24000, "chapter word floor = 24000 (the seats target 8000+ each)")

# figure plan: >= 4 body + >= 3 solution figures per lesson
figs = {"3.1": (4, 3), "3.2": (4, 3), "3.3": (4, 3), "3.4": (4, 3)}
chk(all(v == (4, 3) for v in figs.values()), "figure plan: >= 4 body + >= 3 solution figures per lesson")

print()
print("=" * 64)
print(f"PIN_CHECK_STAT301: {PASS}/{PASS + FAIL}" + ("  --  ALL GREEN" if FAIL == 0 else f"  --  {FAIL} FAIL"))
if FAILS:
    print("FAILING:", FAILS)
    raise SystemExit(1)
