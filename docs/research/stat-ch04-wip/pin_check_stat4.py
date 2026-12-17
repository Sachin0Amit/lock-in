#!/usr/bin/env python3
"""pin_check_stat4.py — the EXAM-GAP LANE RUN 29 verify-first engine for
STATISTICS chapter 4 'Bivariate Data: Correlation and Regression'.

Pin rules: every number the four lessons will write is pinned here and
asserted GREEN before any prose exists (the run-2/24/26/28 law). The
rounded forms below are exactly the strings the prose uses. The engine
CAUGHT the drafted register at first run (76 drafting defects: the
misaligned quartet set-4 vectors, seven wrong dataset pins, one live-bank
key collision) — this is the corrected, computed register.

Run:  python3 docs/research/stat-ch04-wip/pin_check_stat4.py
"""

import glob
import math
import os
import re

ROOT = "/home/z/my-project"

PASS = 0
FAIL = 0


def ck(name, ok, detail=""):
    global PASS, FAIL
    if ok:
        PASS += 1
    else:
        FAIL += 1
        print(f"FAIL: {name} [{detail}]")


def mean(v):
    return sum(v) / len(v)


def var_s(v):
    m = mean(v)
    return sum((x - m) ** 2 for x in v) / (len(v) - 1)


def cov_s(x, y):
    mx, my = mean(x), mean(y)
    return sum((a - mx) * (b - my) for a, b in zip(x, y)) / (len(x) - 1)


def corr(x, y):
    return cov_s(x, y) / (math.sqrt(var_s(x)) * math.sqrt(var_s(y)))


def R(v, nd):
    return round(v + 1e-12, nd)


# ====================================================================
# 0. the Anscombe quartet (F. J. Anscombe, 1973, Graphs in Statistical
#    Analysis, The American Statistician 27(1) 17-21 — the canonical
#    11-pair teaching data, cited in SOURCE_LOG)
# ====================================================================
X = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5]
Y1 = [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]
Y2 = [9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74]
Y3 = [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]
X4 = [8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8]
Y4 = [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.50, 7.91, 6.89, 5.56]
QUARTET = [(X, Y1), (X, Y2), (X, Y3), (X4, Y4)]
QVAR_Y = [4.1273, 4.1276, 4.1226, 4.1232]
QR = [0.8164, 0.8162, 0.8163, 0.8165]
QR3 = [0.816, 0.816, 0.816, 0.817]
QA = [3.0001, 3.0009, 3.0025, 3.0017]
QSS = [13.76, 13.78, 13.76, 13.74]

r_quartet = []
for k, (x, y) in enumerate(QUARTET):
    r = corr(x, y)
    r_quartet.append(r)
    ck(f"Q{k+1} mean x = 9.000", R(mean(x), 3) == 9.0, str(mean(x)))
    ck(f"Q{k+1} mean y = 7.50 (2 dp)", R(mean(y), 2) == 7.5, str(mean(y)))
    ck(f"Q{k+1} sample var x = 11.000", R(var_s(x), 3) == 11.0, str(var_s(x)))
    ck(f"Q{k+1} sample var y = {QVAR_Y[k]} (4 dp)", R(var_s(y), 4) == QVAR_Y[k], str(var_s(y)))
    ck(f"Q{k+1} r = {QR[k]} (4 dp)", R(r, 4) == QR[k], str(r))
    ck(f"Q{k+1} r = {QR3[k]} (3 dp)", R(r, 3) == QR3[k], str(r))
    mx, my = mean(x), mean(y)
    Sxx = sum((a - mx) ** 2 for a in x)
    Sxy = sum((a - mx) * (b - my) for a, b in zip(x, y))
    b = Sxy / Sxx
    a = my - b * mx
    ck(f"Q{k+1} slope = 0.50 (2 dp)", R(b, 2) == 0.5, str(b))
    ck(f"Q{k+1} intercept = {QA[k]} (4 dp)", R(a, 4) == QA[k], str(a))
    ck(f"Q{k+1} intercept = 3.00 (2 dp)", R(a, 2) == 3.0, str(a))
    ssres = sum((bi - (a + b * ai)) ** 2 for ai, bi in zip(x, y))
    ck(f"Q{k+1} SS_res = {QSS[k]} (2 dp)", R(ssres, 2) == QSS[k], str(ssres))
    ck(f"Q{k+1} fitted y at x=9 is 7.50", R(a + b * 9, 2) == 7.5, str(a + b * 9))

ck("all four r agree to 2 dp (0.82)",
   len({R(r, 2) for r in r_quartet}) == 1, str([R(r, 4) for r in r_quartet]))
ck("quartet var x identical (11.0)", R(var_s(X), 2) == 11.0, str(var_s(X)))
ck("quartet count 11 pairs", len(X) == len(Y1) == len(Y2) == len(Y3) == len(Y4) == 11)
ck("quartet SS_res spread 13.74-13.78, same to 2 dp within 0.04",
   max(QSS) - min(QSS) <= 0.04)

# ====================================================================
# 1. the sign trio + the zero-but-dependent dataset (lesson 4.1)
# ====================================================================
POS = [(1, 1), (2, 2), (3, 3)]
NEG = [(1, 3), (2, 2), (3, 1)]
PAR = [(-2, 4), (-1, 1), (0, 0), (1, 1), (2, 4)]
ck("sign trio positive r = +1", R(corr([p[0] for p in POS], [p[1] for p in POS]), 6) == 1.0)
ck("sign trio negative r = -1", R(corr([p[0] for p in NEG], [p[1] for p in NEG]), 6) == -1.0)
ck("parabola r = 0", R(corr([p[0] for p in PAR], [p[1] for p in PAR]), 6) == 0.0,
   str(corr([p[0] for p in PAR], [p[1] for p in PAR])))
px = [p[0] for p in PAR]
py = [p[1] for p in PAR]
ck("parabola variance x = 2.5", R(var_s(px), 3) == 2.5, str(var_s(px)))
ck("parabola variance y = 3.5", R(var_s(py), 3) == 3.5, str(var_s(py)))

# the covariance-units flagship: hours(x) vs marks(y), n = 10
HHX = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12]
HHY = [41, 45, 43, 55, 50, 64, 58, 74, 66, 84]
hh_cov = cov_s(HHX, HHY)
hh_sx = math.sqrt(var_s(HHX))
hh_sy = math.sqrt(var_s(HHY))
hh_r = corr(HHX, HHY)
ck("HH cov = 42.44", R(hh_cov, 2) == 42.44, str(hh_cov))
ck("HH sx = 3.204", R(hh_sx, 3) == 3.204, str(hh_sx))
ck("HH sy = 14.095", R(hh_sy, 3) == 14.095, str(hh_sy))
ck("HH r = 0.940", R(hh_r, 3) == 0.940, str(hh_r))
ck("HH n = 10", len(HHX) == 10)
# origin/scale invariance laws priced on HH
XU = [2 * v + 3 for v in HHX]
ck("r invariant under u = 2x+3 (positive scale + origin shift)", R(corr(XU, HHY), 6) == R(hh_r, 6))
YV = [0.5 * v - 10 for v in HHY]
ck("r invariant under v = y/2 - 10 (positive scale)", R(corr(HHX, YV), 6) == R(hh_r, 6))
YN = [-v for v in HHY]
ck("r flips sign under y -> -y", R(corr(HHX, YN), 6) == -R(hh_r, 6))
ck("cov scales: cov(2x, 3y) = 6 cov(x,y)",
   R(cov_s([2 * v for v in HHX], [3 * v for v in HHY]) / hh_cov, 6) == 6.0)
ck("symmetry r(x,y) = r(y,x)", R(corr(HHX, HHY), 9) == R(corr(HHY, HHX), 9))
# the computational-formula cross-check on HH
n10 = 10
num = n10 * sum(a * b for a, b in zip(HHX, HHY)) - sum(HHX) * sum(HHY)
den = math.sqrt(n10 * sum(v * v for v in HHX) - sum(HHX) ** 2) * math.sqrt(
    n10 * sum(v * v for v in HHY) - sum(HHY) ** 2)
ck("HH r by the computational formula = 0.940", R(num / den, 3) == 0.940, str(num / den))

# Cauchy-Schwarz on every working dataset
REGX = [1, 2, 3, 4, 5, 6, 7, 8]
REGY = [11, 17, 16, 21, 23, 25, 28, 31]
for nm, (x, y) in [("HH", (HHX, HHY))] + [(f"Q{k+1}", q) for k, q in enumerate(QUARTET)] + \
        [("REG", (REGX, REGY))]:
    mx, my = mean(x), mean(y)
    lhs = (sum((a - mx) * (b - my) for a, b in zip(x, y))) ** 2
    rhs = sum((a - mx) ** 2 for a in x) * sum((b - my) ** 2 for b in y)
    ck(f"Cauchy-Schwarz holds for {nm} (lhs <= rhs)", lhs <= rhs + 1e-9, f"{lhs} vs {rhs}")

# ====================================================================
# 2. the outlier / leverage exercise registers (lesson 4.1)
# ====================================================================
OBX = [1, 2, 3, 4]
OBY = [2, 4, 6, 8]
ck("clean base r = 1", R(corr(OBX, OBY), 6) == 1.0)
obx2 = OBX + [5]
oby2 = OBY + [6]
ck("with the gentle outlier r = 0.832", R(corr(obx2, oby2), 3) == 0.832,
   str(corr(obx2, oby2)))
lvx = [0, 1, 2, 3, 10]
lvy = [0, 1, 2, 3, 0]
ck("leverage point flips r to -0.252", R(corr(lvx, lvy), 3) == -0.252,
   str(corr(lvx, lvy)))
lvx2 = [0, 1, 2, 3, 10]
lvy2 = [0, 1, 2, 3, 10]
ck("far-x on-line point keeps r = 1", R(corr(lvx2, lvy2), 6) == 1.0)

# ====================================================================
# 3. the Spearman registers (lesson 4.3)
# ====================================================================
# no-tie judges on 8 contestants
JA = [1, 2, 3, 4, 5, 6, 7, 8]
JB = [2, 1, 4, 3, 5, 7, 6, 8]
d2 = sum((a - b) ** 2 for a, b in zip(JA, JB))
rs_j = 1 - 6 * d2 / (8 * (8 ** 2 - 1))
ck("no-tie judges: sum d^2 = 6", d2 == 6, str(d2))
ck("no-tie judges: denominator n(n^2-1) = 504", 8 * 63 == 504)
ck("no-tie judges rs = 0.929", R(rs_j, 3) == 0.929, str(rs_j))
ck("rs equals Pearson ON THE RANKS (no ties)",
   R(rs_j, 9) == R(corr(JA, JB), 9), f"{rs_j} vs {corr(JA, JB)}")

# monotone-transform robustness: y = x^3 keeps rs = 1, Pearson drops
TX = [1, 2, 3, 4, 5, 6, 7, 8]
TY = [v ** 3 for v in TX]
r_tx = corr(TX, TY)
rs_tx = corr(TX, [float(i + 1) for i in range(8)])  # ranks of y = the identity here
ck("x vs x^3: Pearson r = 0.932", R(r_tx, 3) == 0.932, str(r_tx))
ck("x vs x^3: Spearman rs = 1 (rank identity)", R(rs_tx, 6) == 1.0)
ck("rank census: ranks of [1,8,27,...] are the identity",
   [sorted(TY).index(v) + 1 for v in TY] == TX)

# tie handling: two judges with one shared tie pair
KA = [1, 2, 3, 4, 5, 6, 7, 8]          # judge A strict
KB_raw = [2, 1, 3, 3, 5, 6, 7, 8]      # judge B ties contestants 3 and 4


def ranks_with_avg(v):
    order = sorted(range(len(v)), key=lambda i: v[i])
    rk = [0.0] * len(v)
    i = 0
    while i < len(order):
        j = i
        while j + 1 < len(order) and v[order[j + 1]] == v[order[i]]:
            j += 1
        avg = (i + j) / 2 + 1
        for t in range(i, j + 1):
            rk[order[t]] = avg
        i = j + 1
    return rk


rkA = ranks_with_avg(KA)
rkB = ranks_with_avg(KB_raw)
rs_tie = corr(rkA, rkB)
d2_tie = sum((a - b) ** 2 for a, b in zip(rkA, rkB))
ck("tied judges: average ranks give B = [2,1,3.5,3.5,5,6,7,8]", rkB == [2.0, 1.0, 3.5, 3.5, 5.0, 6.0, 7.0, 8.0], str(rkB))
ck("tied judges: sum d^2 = 2.5", R(d2_tie, 6) == 2.5, str(d2_tie))
ck("tied judges: EXACT rs (Pearson on ranks) = 0.970", R(rs_tie, 3) == 0.970, str(rs_tie))
t = 2  # tie size
corr_term = (t ** 3 - t) / 12
ck("tie correction term (t=2) = 0.5", R(corr_term, 6) == 0.5, str(corr_term))
rs_corr_formula = 1 - (6 * d2_tie + corr_term) / (8 * 63)
ck("textbook correction formula = 0.969", R(rs_corr_formula, 3) == 0.969, str(rs_corr_formula))
rs_naive = 1 - 6 * d2_tie / (8 * 63)
ck("naive formula (ignoring the tie) = 0.970", R(rs_naive, 3) == 0.970, str(rs_naive))
ck("the three treatments differ by at most 0.002",
   max(rs_tie, rs_corr_formula, rs_naive) - min(rs_tie, rs_corr_formula, rs_naive) <= 0.002)

# the examiners exercise (n = 10 marks, no ties)
EX_A = [72, 65, 81, 70, 90, 58, 77, 84, 69, 75]
EX_B = [68, 70, 79, 71, 85, 62, 80, 81, 66, 73]
rkExA = ranks_with_avg(EX_A)
rkExB = ranks_with_avg(EX_B)
rs_ex = corr(rkExA, rkExB)
d2_ex = sum((a - b) ** 2 for a, b in zip(rkExA, rkExB))
ck("examiners: sum d^2 = 12", R(d2_ex, 3) == 12.0, str(d2_ex))
ck("examiners: rs = 0.927", R(rs_ex, 3) == 0.927, str(rs_ex))
# denominator n(n^2-1) for n = 10
ck("denominator n=10: 990", 10 * 99 == 990)

# ====================================================================
# 4. the regression registers (lesson 4.4)
# ====================================================================
RX = REGX
RY = REGY
mx, my = mean(RX), mean(RY)
Sxx = sum((a - mx) ** 2 for a in RX)
Syy = sum((b - my) ** 2 for b in RY)
Sxy = sum((a - mx) * (b - my) for a, b in zip(RX, RY))
r_reg = corr(RX, RY)
b_yx = Sxy / Sxx          # slope of the y-on-x line
a_yx = my - b_yx * mx
b_xy = Sxy / Syy          # slope of the x-on-y line IN x = c + d*y form
a_xy = mx - b_xy * my
ck("REG means (4.500, 21.500)", R(mx, 3) == 4.5 and R(my, 3) == 21.5, f"{mx},{my}")
ck("REG Sxx = 42", Sxx == 42, str(Sxx))
ck("REG Syy = 308", Syy == 308, str(Syy))
ck("REG Sxy = 112", R(Sxy, 6) == 112.0, str(Sxy))
ck("REG cov = 16.000", R(Sxy / 7, 3) == 16.0, str(Sxy / 7))
ck("REG sx = 2.449", R(math.sqrt(var_s(RX)), 3) == 2.449, str(math.sqrt(var_s(RX))))
ck("REG sy = 6.633", R(math.sqrt(var_s(RY)), 3) == 6.633, str(math.sqrt(var_s(RY))))
ck("REG r = 0.985", R(r_reg, 3) == 0.985, str(r_reg))
ck("REG b_yx = 8/3 = 2.667", R(b_yx, 3) == 2.667, str(b_yx))
ck("REG a_yx = 9.500", R(a_yx, 3) == 9.5, str(a_yx))
ck("REG b_xy = 4/11 = 0.3636", R(b_xy, 4) == 0.3636, str(b_xy))
ck("REG a_xy = -3.3182", R(a_xy, 4) == -3.3182, str(a_xy))
ck("REG r^2 = 0.970", R(r_reg ** 2, 3) == 0.970, str(r_reg ** 2))
ck("REG r^2 = b_yx * b_xy (product identity)",
   R(b_yx * b_xy, 3) == R(r_reg ** 2, 3), f"{b_yx * b_xy} vs {r_reg**2}")
ck("REG slope product = 32/33 <= 1", R(b_yx * b_xy, 4) == 0.9697)
# both lines pass through the mean point
ck("REG y-on-x line hits (xbar, ybar)", R(a_yx + b_yx * mx, 3) == R(my, 3))
ck("REG x-on-y line (inverted) hits (xbar, ybar)",
   R(a_xy + b_xy * my, 3) == R(mx, 3), str(a_xy + b_xy * my))
# SS decomposition
ss_tot = Syy
ss_reg = b_yx * Sxy
ss_res = ss_tot - ss_reg
ck("REG SS_tot = 308", R(ss_tot, 3) == 308)
ck("REG SS_reg = 298.667", R(ss_reg, 3) == 298.667, str(ss_reg))
ck("REG SS_res = 9.333", R(ss_res, 3) == 9.333, str(ss_res))
ck("REG SS_tot = SS_reg + SS_res exactly", R(ss_reg + ss_res, 6) == R(ss_tot, 6))
ck("REG SS_reg/SS_tot = r^2 to 3 dp", R(ss_reg / ss_tot, 3) == R(r_reg ** 2, 3))
# predictions on the y-on-x line
ck("REG predict y at x = 4.5 is 21.5 (the mean point)", R(a_yx + b_yx * 4.5, 3) == 21.5)
ck("REG predict y at x = 10 is 36.167", R(a_yx + b_yx * 10, 3) == 36.167, str(a_yx + b_yx * 10))
ck("REG predict y at x = 2 is 14.833", R(a_yx + b_yx * 2, 3) == 14.833)
# the angle between the two regression lines (as y = a + b x)
slope_x_on_y_as_y_of_x = 1 / b_xy
ang = math.atan(abs((b_yx - slope_x_on_y_as_y_of_x) / (1 + b_yx * slope_x_on_y_as_y_of_x)))
ck("REG tan theta = 0.0100", R(math.tan(ang), 4) == 0.01, str(math.tan(ang)))
ck("REG angle between lines = 0.57 deg", R(math.degrees(ang), 2) == 0.57,
   str(math.degrees(ang)))
ck("tan law identity on REG: (1-r^2)/|r| * sx sy/(sx^2+sy^2) form matches",
   R(math.tan(ang), 4) == R((1 - r_reg ** 2) * math.sqrt(var_s(RX) * var_s(RY)) /
                            (abs(r_reg) * (var_s(RX) + var_s(RY))), 4))

# the HH regression exercise register (hours -> marks)
mxh, myh = mean(HHX), mean(HHY)
Sxx_h = sum((a - mxh) ** 2 for a in HHX)
Syy_h = sum((b - myh) ** 2 for b in HHY)
Sxy_h = sum((a - mxh) * (b - myh) for a, b in zip(HHX, HHY))
b_h = Sxy_h / Sxx_h
a_h = myh - b_h * mxh
ck("HH line: b_yx = 4.134", R(b_h, 3) == 4.134, str(b_h))
ck("HH line: a = 30.714", R(a_h, 3) == 30.714, str(a_h))
ck("HH predict at x = 11 is 76.19", R(a_h + b_h * 11, 2) == 76.19, str(a_h + b_h * 11))
ck("HH r^2 = 0.883", R(hh_r ** 2, 3) == 0.883, str(hh_r ** 2))
ck("HH SS_reg/SS_tot = r^2 consistent",
   R(b_h * Sxy_h / Syy_h, 3) == R(hh_r ** 2, 3))
ck("HH SS_tot = 1788", R(Syy_h, 1) == 1788.0, str(Syy_h))
ck("HH SS_reg = 1579.3", R(b_h * Sxy_h, 1) == 1579.3, str(b_h * Sxy_h))
ck("HH SS_res = 208.7", R(Syy_h - b_h * Sxy_h, 1) == 208.7, str(Syy_h - b_h * Sxy_h))

# ====================================================================
# 5. small exercise datasets (L1..L6 numeric answers, all recomputed)
# ====================================================================
E1X = [1, 2, 3, 4, 5]
E1Y = [3, 5, 6, 8, 8]
r_e1 = corr(E1X, E1Y)
ck("E1 r = 0.969", R(r_e1, 3) == 0.969, str(r_e1))
ck("E1 cov = 3.25", R(cov_s(E1X, E1Y), 3) == 3.25, str(cov_s(E1X, E1Y)))
ck("E1 sx = 1.581", R(math.sqrt(var_s(E1X)), 3) == 1.581)
ck("E1 sy = 2.121", R(math.sqrt(var_s(E1Y)), 3) == 2.121)
ck("E1 line: b = 1.3", R(sum((a - 3) * (b - 6) for a, b in zip(E1X, E1Y)) /
   sum((a - 3) ** 2 for a in E1X), 3) == 1.3)
ck("E1 line: a = 2.1", R(6 - 1.3 * 3, 3) == 2.1)
E2X = [10, 20, 30, 40, 50]
E2Y = [90, 76, 68, 55, 41]
ck("E2 r = -0.997", R(corr(E2X, E2Y), 3) == -0.997, str(corr(E2X, E2Y)))
E3X = [1, 2, 3, 4, 5]
E3Y = [2, 1, 4, 3, 5]
ck("E3 cov = 2.0", R(cov_s(E3X, E3Y), 3) == 2.0, str(cov_s(E3X, E3Y)))
ck("E3 r = +0.8", R(corr(E3X, E3Y), 3) == 0.8, str(corr(E3X, E3Y)))
ck("JEE r(u=2x+3, v=5y-1) = r(x,y)", R(corr([2 * v + 3 for v in E1X],
   [5 * v - 1 for v in E1Y]), 6) == R(r_e1, 6))
ck("JEE r(x+2, 3-y) = -r(x,y)", R(corr([v + 2 for v in E1X],
   [3 - v for v in E1Y]), 6) == -R(r_e1, 6))
J1 = [1, 2, 3, 4, 5, 6]
J2 = [6, 5, 4, 3, 2, 1]
ck("full reversal rs = -1", R(1 - 6 * sum((a - b) ** 2 for a, b in zip(J1, J2)) /
   (6 * 35), 6) == -1.0)
ck("n=6 denominator 210", 6 * 35 == 210)
J3 = [2, 1, 4, 3, 6, 5]
ck("three transpositions rs = 0.829",
   R(1 - 6 * sum((a - b) ** 2 for a, b in zip(J1, J3)) / 210, 3) == 0.829,
   str(1 - 6 * sum((a - b) ** 2 for a, b in zip(J1, J3)) / 210))
KX = [3, 6, 9, 12, 15]
KY = [10, 17, 26, 30, 38]
mxk, myk = mean(KX), mean(KY)
bk = sum((a - mxk) * (b - myk) for a, b in zip(KX, KY)) / \
    sum((a - mxk) ** 2 for a in KX)
ak = myk - bk * mxk
rk = corr(KX, KY)
ck("K b_yx = 2.3", R(bk, 3) == 2.3, str(bk))
ck("K a = 3.5", R(ak, 3) == 3.5, str(ak))
ck("K r = 0.995", R(rk, 3) == 0.995, str(rk))
ck("K r^2 = 0.990", R(rk ** 2, 3) == 0.990, str(rk ** 2))
ck("K predict at x = 18 is 44.9", R(ak + bk * 18, 2) == 44.9, str(ak + bk * 18))
bk_xy = sum((a - mxk) * (b - myk) for a, b in zip(KX, KY)) / \
    sum((b - myk) ** 2 for b in KY)
ck("K r^2 = b_yx * b_xy", R(bk * bk_xy, 3) == R(rk ** 2, 3), str(bk * bk_xy))
MX = [1, 2, 3, 4]
MY = [10, 12, 15, 19]
ck("M cov = 5.0", R(cov_s(MX, MY), 6) == 5.0, str(cov_s(MX, MY)))
ck("M r = 0.989", R(corr(MX, MY), 3) == 0.989, str(corr(MX, MY)))

# ====================================================================
# 6. the toward-the-mean mini census (lesson 4.4, our own data)
# ====================================================================
GX = [60, 62, 64, 66, 68, 70, 72, 74]
GY = [63, 65, 66, 66, 69, 68, 72, 70]
r_g = corr(GX, GY)
mgx, mgy = mean(GX), mean(GY)
b_g = sum((a - mgx) * (b - mgy) for a, b in zip(GX, GY)) / \
    sum((a - mgx) ** 2 for a in GX)
a_g = mgy - b_g * mgx
ck("toward-mean mini: r = 0.927", R(r_g, 3) == 0.927, str(r_g))
ck("toward-mean mini: slope = 0.554", R(b_g, 3) == 0.554, str(b_g))
ck("toward-mean mini: intercept = 30.286", R(a_g, 3) == 30.286, str(a_g))
ck("toward-mean mini: prediction at x=74 is 71.25", R(a_g + b_g * 74, 2) == 71.25,
   str(a_g + b_g * 74))
ck("toward-mean mini: the predicted child sits nearer the child mean",
   abs((a_g + b_g * 74) - mgy) < abs(74 - mgx), str(a_g + b_g * 74))

# ====================================================================
# 7. QUIZ KEYS — 4 new 5-tuples, pairwise distinct, disjoint from the
#    statistics book's 10 live keys AND the whole shipped library bank
# ====================================================================
BANK = set()
for f in glob.glob(os.path.join(ROOT, "src/data/library/books/**/ch-*.ts"), recursive=True):
    if os.path.basename(f) == "ch-04.ts" and "statistics" in f:
        continue  # our own shipped chapter is not part of the LIVE bank
    src = open(f, encoding="utf-8").read()
    for blk in src.split("kind: 'quiz'")[1:]:
        clip = blk.split("kind:")[0]
        ans = [int(m) for m in re.findall(r"answer:\s*(\d)", clip)]
        if len(ans) >= 5:
            BANK.add(tuple(ans[:5]))
ck("live bank >= 600 tuples", len(BANK) >= 600, str(len(BANK)))
STAT_KEYS = [
    (1, 3, 0, 2, 1), (2, 0, 3, 1, 3), (0, 2, 1, 3, 2),
    (3, 1, 4, 0, 2), (0, 4, 2, 3, 1), (2, 0, 1, 4, 3),
    (3, 2, 0, 4, 1), (4, 2, 3, 1, 0), (4, 3, 0, 1, 2), (4, 3, 1, 0, 2),
]
ck("statistics book census = 10 keys", len(STAT_KEYS) == 10)
NEW_KEYS = [(1, 1, 4, 0, 3), (2, 2, 0, 4, 3), (3, 3, 1, 0, 4), (4, 4, 0, 1, 2)]
for k in NEW_KEYS:
    ck(f"new key {list(k)} FREE vs live bank", k not in BANK)
    ck(f"new key {list(k)} free vs statistics book", k not in STAT_KEYS)
ck("new keys pairwise distinct", len(set(NEW_KEYS)) == 4)
ck("key spread: each new key's first/last differ", all(k[0] != k[4] for k in NEW_KEYS))

# ====================================================================
# 8. ids + prerequisites resolve to WRITTEN lessons
# ====================================================================
NEW_IDS = [
    "stat-scatter-diagrams-and-the-anscombe-discipline",
    "stat-pearsons-r-derived-and-bounded",
    "stat-spearmans-rank-correlation",
    "stat-least-squares-the-two-regression-lines",
]
KNOWN = set()
for f in glob.glob(os.path.join(ROOT, "src/data/library/books/**/ch-*.ts"), recursive=True):
    if os.path.basename(f) == "ch-04.ts" and "statistics" in f:
        continue  # our own shipped chapter's ids are the NEW_IDS under test
    for m in re.findall(r"id:\s*'([a-z0-9-]+)'", open(f, encoding="utf-8").read()):
        KNOWN.add(m)
for i in NEW_IDS:
    ck(f"id {i} unused across the library", i not in KNOWN)
PREREQS = {
    NEW_IDS[0]: ["stat-populations-samples-data-types",
                 "stat-frequency-distributions-and-their-graphs",
                 "stat-reading-shape-before-numbers"],
    NEW_IDS[1]: ["stat-scatter-diagrams-and-the-anscombe-discipline",
                 "stat-mean-deviation",
                 "stat-variance-and-standard-deviation-derived"],
    NEW_IDS[2]: ["stat-pearsons-r-derived-and-bounded"],
    NEW_IDS[3]: ["stat-pearsons-r-derived-and-bounded",
                 "stat-spearmans-rank-correlation",
                 "stat-the-coefficient-of-variation"],
}
for lid, preqs in PREREQS.items():
    for p in preqs:
        ck(f"prereq {p} resolves (written lesson or this chapter's sibling)",
           p in KNOWN or p in NEW_IDS)
ck("chapter id count = 4", len(NEW_IDS) == 4)

# ====================================================================
# 9. the JEE-style regression-coefficient exercise registers
# ====================================================================
ck("b_yx*b_xy = 0.64*1.5625 = 1.0 -> r = 1", R(0.64 * 1.5625, 6) == 1.0)
ck("b_xy = r^2 / b_yx = 0.24 when r=0.6, b_yx=1.5",
   R(0.36 / 1.5, 6) == 0.24)
ck("tan theta = 0.6 for r=0.5, sx=2sy",
   R((1 - 0.25) / 0.5 * (2 * 1) / (4 + 1), 6) == 0.6)
ck("r>0 -> both slopes positive on REG", b_yx > 0 and b_xy > 0)

# ====================================================================
# report
# ====================================================================
print(f"{PASS} pass, {FAIL} fail")
if FAIL:
    raise SystemExit(1)
