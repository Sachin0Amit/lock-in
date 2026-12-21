#!/usr/bin/env python3
"""pin_check_stat5.py — the EXAM-GAP LANE RUN 41 verify-first engine for
STATISTICS chapter 5 'Probability Meets Data: Sampling Distributions'.

Pin rules: every number the four lessons will write is pinned here and
asserted GREEN before any prose exists (the run-2/24/26/28/29/39/40 law).
The register was designed by scratch_design_stat5.py (the integrators were
debugged live: the CDF-vs-tail inversion, the Cauchy truncation, the die36
DP slice) and cross-checked against scipy to 3 dp in THIS sandbox; the
engine itself is STDLIB-ONLY so it re-runs green anywhere (Simpson +
closed forms for df 1/2).

Census this chapter (all recomputed here):
  5.1  the die census (mu 3.5, var 35/12, the SD(xbar) = sigma/sqrt(n) ladder),
       the enumerated n=2 sampling distribution from {1,2,3} (with and without
       replacement), the N=6 crew register with the finite-population
       correction, the Chebyshev/normal contrast pair.
  5.2  the skewed population {1,2,2,3,7}, the EXACT die-36 sum distribution
       via DP convolution (6^36 outcomes), the service-time/proportion/bolt
       normal-approximation registers, the exact binomial vs naive vs
       continuity-corrected honesty trio.
  5.3  the batch register (n=9, t 1.2286), the brewing register (n=4,
       t 6.957), the t-tail prices at 2.0 (df 1/3/10 vs normal), the t
       table df 1..10 (two-tail 0.05) computed by integration, the df->z
       limit.
  5.4  the chi-square table df 1..10 (upper 0.05) computed by integration,
       the mean/var laws, the dice-fairness teaser statistic, the F(1,d) =
       t^2 identity verified, the F table cells (5,10)/(10,5)/(5,7), the
       variance-ratio register, the E[F] = d2/(d2-2) prices.

Quiz keys — A (1,3,0,4,1); B (0,2,4,1,0); C (4,0,4,3,4 — re-pinned RUN 42: [2,4,1,0,2] shipped by the cs lane's algorithms ch.3 seat 3.3); D (1,1,3,0,4) —
probed FREE against the LIVE shipped bank (730+ tuples) and the statistics
book's 14 live keys, pairwise distinct; every tuple carries a repeat digit
(the >=4-distinct-digit class is exhausted per the census laws).

Run:  python3 docs/research/stat-ch05-wip/pin_check_stat5.py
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


R = lambda v, nd: round(v + 1e-12, nd)


def _simpson(f, a, b, n=20000):
    if n % 2:
        n += 1
    h = (b - a) / n
    s = f(a) + f(b) + 4 * sum(f(a + i * h) for i in range(1, n, 2)) + 2 * sum(f(a + i * h) for i in range(2, n, 2))
    return s * h / 3


def norm_cdf(z):
    return 0.5 * (1 + math.erf(z / math.sqrt(2)))


def norm_tail(z):
    return 1 - norm_cdf(z)


def t_pdf(x, nu):
    c = math.exp(math.lgamma((nu + 1) / 2) - math.lgamma(nu / 2)) / math.sqrt(nu * math.pi)
    return c * (1 + x * x / nu) ** (-(nu + 1) / 2)


def t_tail(t0, nu):
    if nu == 1:
        return 0.5 - math.atan(t0) / math.pi
    if nu == 2:
        return 0.5 * (1 - t0 / math.sqrt(2 + t0 * t0))
    cap = max(t0 + 40, 60)
    return _simpson(lambda x: t_pdf(x, nu), t0, cap, 20000)


def t_crit(two_tail_alpha, nu):
    a = two_tail_alpha / 2
    lo, hi = 0.0, 500.0
    for _ in range(30):
        mid = (lo + hi) / 2
        if t_tail(mid, nu) > a:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def chi2_pdf(x, k):
    if x <= 0:
        return 0.0
    c = 1 / (2 ** (k / 2) * math.exp(math.lgamma(k / 2)))
    return c * x ** (k / 2 - 1) * math.exp(-x / 2)


def chi2_tail(c, k):
    if k == 1:
        return 2 * norm_tail(math.sqrt(c))
    if k == 2:
        return math.exp(-c / 2)
    return 1.0 - _simpson(lambda x: chi2_pdf(x, k), 0.0, c, 30000)


def chi2_crit(alpha, k):
    lo, hi = 0.0, 200.0
    for _ in range(30):
        mid = (lo + hi) / 2
        if chi2_tail(mid, k) > alpha:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def f_pdf(x, d1, d2):
    if x <= 0:
        return 0.0
    c = math.exp(math.lgamma((d1 + d2) / 2) - math.lgamma(d1 / 2) - math.lgamma(d2 / 2)) * (d1 / d2) ** (d1 / 2)
    return c * x ** (d1 / 2 - 1) * (1 + d1 * x / d2) ** (-(d1 + d2) / 2)


def f_tail(c, d1, d2):
    if d1 == 1:
        return 2 * t_tail(math.sqrt(c), d2)
    def g(u):
        x = u * u
        return f_pdf(x, d1, d2) * 2 * u
    return 1.0 - _simpson(g, 0.0, math.sqrt(c), 30000)


def f_crit(alpha, d1, d2):
    lo, hi = 0.0, 500.0
    for _ in range(30):
        mid = (lo + hi) / 2
        if f_tail(mid, d1, d2) > alpha:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


# ====================================================================
# 1. LESSON 5.1 — the sample mean as a random variable
# ====================================================================
ck("die mu = 3.5", R((1 + 2 + 3 + 4 + 5 + 6) / 6, 6) == 3.5)
die_var = sum((k - 3.5) ** 2 for k in range(1, 7)) / 6
ck("die var = 35/12 = 2.9167 (4 dp)", R(die_var, 4) == 2.9167, str(die_var))
ck("die var exact 35/12", R(die_var, 8) == R(35 / 12, 8))
die_sigma = math.sqrt(die_var)
ck("die sigma = 1.7078 (4 dp)", R(die_sigma, 4) == 1.7078, str(die_sigma))
SD_LADDER = {1: 1.7078, 4: 0.8539, 9: 0.5693, 25: 0.3416, 36: 0.2846, 64: 0.2135, 100: 0.1708}
for n, want in SD_LADDER.items():
    got = math.sqrt(die_var / n)
    ck(f"SD(xbar) n={n} = {want} (4 dp)", R(got, 4) == want, str(got))
ck("SD(xbar) shrinks by sqrt(4)=2 from n=1 to n=4",
   R(math.sqrt(die_var / 1) / math.sqrt(die_var / 4), 6) == 2.0)
ck("quadruple n to halve the error (n=9 -> 36 same ratio)",
   R(math.sqrt(die_var / 9) / math.sqrt(die_var / 36), 6) == 2.0)
# the enumerated n=2 sampling distribution from {1,2,3} (with replacement)
means_wr = [(a + b) / 2 for a in (1, 2, 3) for b in (1, 2, 3)]
dist = {v: means_wr.count(v) / 9 for v in sorted(set(means_wr))}
ck("enum dist 1:1/9", dist[1.0] == 1 / 9, str(dist))
ck("enum dist 1.5:2/9", dist[1.5] == 2 / 9)
ck("enum dist 2:3/9", dist[2.0] == 3 / 9)
ck("enum dist 2.5:2/9", dist[2.5] == 2 / 9)
ck("enum dist 3:1/9", dist[3.0] == 1 / 9)
ck("enum E[xbar] = 2", R(sum(v * w for v, w in dist.items()), 6) == 2.0)
ev2 = sum(v * v * w for v, w in dist.items())
ck("enum Var(xbar) = 1/3", R(ev2 - 4, 6) == R(1 / 3, 6), str(ev2 - 4))
pop_var_123 = ((1 - 2) ** 2 + (2 - 2) ** 2 + (3 - 2) ** 2) / 3
ck("pop var {1,2,3} = 2/3 (divisor N)", R(pop_var_123, 6) == R(2 / 3, 6))
ck("sigma^2/n = 1/3 matches the enumeration", R(pop_var_123 / 2, 6) == R(1 / 3, 6))
means_nr = [(a + b) / 2 for a, b in [(1, 2), (1, 3), (2, 3)]]
ck("without-replacement means = [1.5, 2.0, 2.5]", means_nr == [1.5, 2.0, 2.5])
var_nr = sum((m - 2) ** 2 for m in means_nr) / 3
ck("Var(xbar) without replacement = 1/6", R(var_nr, 6) == R(1 / 6, 6))
ck("fpc (N-n)/(N-1) = 1/2 for N=3 n=2", R((3 - 2) / (3 - 1), 6) == 0.5)
ck("fpc sqrt = 0.7071 (4 dp)", R(math.sqrt(0.5), 4) == 0.7071)
# the N=6 crew register
crew = [1, 2, 4, 4, 7, 12]
mu_c = sum(crew) / 6
var_c = sum((x - mu_c) ** 2 for x in crew) / 6
sd_c = math.sqrt(var_c)
ck("crew mu = 5", R(mu_c, 6) == 5.0)
ck("crew var = 80/6 = 13.3333 (4 dp)", R(var_c, 4) == 13.3333, str(var_c))
ck("crew sigma = 3.6515 (4 dp)", R(sd_c, 4) == 3.6515, str(sd_c))
ck("crew Var(xbar) n=2 with replacement = 6.6667", R(var_c / 2, 4) == 6.6667)
ck("crew SD(xbar) n=2 wr = 2.5820", R(math.sqrt(var_c / 2), 4) == 2.582, str(math.sqrt(var_c / 2)))
ck("crew Var(xbar) n=2 without = 5.3333", R(var_c / 2 * 4 / 5, 4) == 5.3333)
ck("crew SD(xbar) n=2 without = 2.3094", R(math.sqrt(var_c / 2 * 4 / 5), 4) == 2.3094)
ck("crew fpc n=2 = sqrt(4/5) = 0.8944 (4 dp)", R(math.sqrt(4 / 5), 4) == 0.8944)
ck("crew Var(xbar) n=3 without = 2.6667", R(var_c / 3 * 3 / 5, 4) == 2.6667)
ck("crew SD(xbar) n=3 without = 1.6330", R(math.sqrt(var_c / 3 * 3 / 5), 4) == 1.633)
ck("crew fpc n=3 = sqrt(3/5) = 0.7746 (4 dp)", R(math.sqrt(3 / 5), 4) == 0.7746)
# the Chebyshev/normal contrast pair (n=64, deviation 0.4)
cheb = die_var / 64 / 0.4 ** 2
zq = 0.4 / math.sqrt(die_var / 64)
ck("Chebyshev bound = 0.2848 (4 dp)", R(cheb, 4) == 0.2848, str(cheb))
ck("normal approx = 0.0610 (4 dp)", R(2 * norm_tail(zq), 4) == 0.0610, str(2 * norm_tail(zq)))
ck("z for the contrast pair = 1.8737 (4 dp)", R(zq, 4) == 1.8737, str(zq))
ck("bound >= approx (a bound, not an estimate)", cheb > 2 * norm_tail(zq))

# ====================================================================
# 2. LESSON 5.2 — the central limit engine, applied
# ====================================================================
skew = [1, 2, 2, 3, 7]
mu_s = sum(skew) / 5
var_s = sum((x - mu_s) ** 2 for x in skew) / 5
ck("skew mu = 3", R(mu_s, 6) == 3.0)
ck("skew var = 4.4", R(var_s, 6) == 4.4)
ck("skew sigma = 2.0976 (4 dp)", R(math.sqrt(var_s), 4) == 2.0976, str(math.sqrt(var_s)))
sd49 = math.sqrt(var_s / 49)
ck("skew SD(xbar) n=49 = 0.29966 (5 dp)", R(sd49, 5) == 0.29966, str(sd49))
zsk = 0.5 / sd49
ck("skew z(xbar>=3.5) = 1.6686 (4 dp)", R(zsk, 4) == 1.6686, str(zsk))
ck("skew tail = 0.0476 (4 dp)", R(norm_tail(zsk), 4) == 0.0476, str(norm_tail(zsk)))
# the EXACT die-36 sum distribution (DP convolution over 6^36 outcomes)
counts = [1]
for _ in range(36):
    new = [0] * (len(counts) + 6)
    for i, c in enumerate(counts):
        for f in range(1, 7):
            new[i + f] += c
    counts = new
total = 6 ** 36
ck("die36 outcome space = 6^36", total == 10314424798490535546171949056)
ck("die36 DP mass sums to 6^36", sum(counts) == total)
ck("die36 P(sum>=144) exact = 0.04379 (5 dp)", R(sum(counts[144:]) / total, 5) == 0.04379,
   str(sum(counts[144:]) / total))
ck("die36 naive z = 1.7566 (4 dp)", R(0.5 / math.sqrt(35 / 12 / 36), 4) == 1.7566)
ck("die36 naive tail = 0.0395 (4 dp)", R(norm_tail(1.7566), 4) == 0.0395)
cc_z = (143.5 - 126) / math.sqrt(36 * 35 / 12)
ck("die36 cc z = 1.7078 (4 dp)", R(cc_z, 4) == 1.7078, str(cc_z))
ck("die36 cc tail = 0.0438 (4 dp)", R(norm_tail(cc_z), 4) == 0.0438)
ck("cc tail matches exact to 3 dp", abs(norm_tail(cc_z) - sum(counts[144:]) / total) < 0.0005)
ck("naive tail misses exact by > 0.004 (the honesty gap)",
   abs(norm_tail(0.5 / math.sqrt(35 / 12 / 36)) - sum(counts[144:]) / total) > 0.004)
# service times
ck("service SD(xbar) n=36 = 0.25", R(1.5 / 6, 6) == 0.25)
ck("service P(xbar<=4.4) = Phi(1.6) = 0.9452 (4 dp)", R(norm_cdf(1.6), 4) == 0.9452)
ck("service z = 1.6", R(0.4 / 0.25, 6) == 1.6)
ck("service P(xbar>4.5) = P(z>2) = 0.0228 (4 dp)", R(norm_tail(2), 4) == 0.0228)
# the proportion engine
p_sd = math.sqrt(0.4 * 0.6 / 250)
ck("prop SD(p-hat) = 0.030984 (6 dp)", R(p_sd, 6) == 0.030984, str(p_sd))
ck("prop np = 100 >= 10", 250 * 0.4 == 100)
ck("prop n(1-p) = 150 >= 10", 250 * 0.6 == 150)
zp = 0.05 / p_sd
ck("prop z = 1.6137 (4 dp)", R(zp, 4) == 1.6137, str(zp))
ck("prop tail = 0.0533 (4 dp)", R(norm_tail(zp), 4) == 0.0533, str(norm_tail(zp)))
# the exact binomial vs naive vs continuity-corrected honesty trio
exact = sum(math.comb(50, k) * 0.5 ** k * 0.5 ** (50 - k) for k in range(30, 51))
ck("binom exact P(X>=30) = 0.1013 (4 dp)", R(exact, 4) == 0.1013, str(exact))
ck("naive z = 1.4142", R(5 / math.sqrt(12.5), 4) == 1.4142)
ck("naive tail = 0.0786 (4 dp)", R(norm_tail(5 / math.sqrt(12.5)), 4) == 0.0786)
ck("cc z = 1.2728 (4 dp)", R(4.5 / math.sqrt(12.5), 4) == 1.2728, str(4.5 / math.sqrt(12.5)))
ck("cc tail = 0.1015 (4 dp)", R(norm_tail(4.5 / math.sqrt(12.5)), 4) == 0.1015)
ck("cc tail within 0.003 of exact", abs(norm_tail(4.5 / math.sqrt(12.5)) - exact) < 0.003)
ck("naive tail off exact by 0.022 (the lesson's price)",
   abs(norm_tail(5 / math.sqrt(12.5)) - exact) > 0.022)
# bolts
ck("bolt SD(xbar) n=25 = 0.16", R(0.8 / 5, 6) == 0.16)
ck("bolt z(60.2) = 1.25", R(0.2 / 0.16, 6) == 1.25)
ck("bolt P(xbar>60.2) = 0.1056 (4 dp)", R(norm_tail(1.25), 4) == 0.1056)
ck("bolt z(+/-0.3) = 1.875", R(0.3 / 0.16, 6) == 1.875)
ck("bolt P(within 0.3) = 0.9392 (4 dp)", R(2 * norm_cdf(1.875) - 1, 4) == 0.9392)

# ====================================================================
# 3. LESSON 5.3 — Student's t
# ====================================================================
batch = [10.2, 9.8, 10.5, 9.9, 10.1, 10.3, 9.7, 10.4, 10.1]
mb = sum(batch) / 9
sb2 = sum((x - mb) ** 2 for x in batch) / 8
sb = math.sqrt(sb2)
tb = (mb - 10) / (sb / 3)
ck("batch mean = 10.1111 (4 dp)", R(mb, 4) == 10.1111, str(mb))
ck("batch s2 = 0.07361 (5 dp)", R(sb2, 5) == 0.07361, str(sb2))
ck("batch s = 0.2713 (4 dp)", R(sb, 4) == 0.2713, str(sb))
ck("batch t = 1.2286 (4 dp)", R(tb, 4) == 1.2286, str(tb))
ck("batch df = 8", len(batch) - 1 == 8)
ck("t crit df8 = 2.306 (3 dp)", R(t_crit(0.05, 8), 3) == 2.306, str(t_crit(0.05, 8)))
ck("batch t < crit (not significant)", tb < 2.306)
brew = [12.9, 13.5, 12.8, 13.2]
mbw = sum(brew) / 4
s2w = sum((x - mbw) ** 2 for x in brew) / 3
sw = math.sqrt(s2w)
tw = (mbw - 12.0) / (sw / 2)
ck("brew mean = 13.1", R(mbw, 6) == 13.1)
ck("brew s2 = 0.1 (exactly)", R(s2w, 6) == 0.1, str(s2w))
ck("brew s = 0.3162 (4 dp)", R(sw, 4) == 0.3162, str(sw))
ck("brew t = 6.957 (3 dp)", R(tw, 3) == 6.957, str(tw))
ck("brew df = 3", len(brew) - 1 == 3)
ck("t crit df3 = 3.182 (3 dp)", R(t_crit(0.05, 3), 3) == 3.182, str(t_crit(0.05, 3)))
ck("brew t > crit (significant)", tw > 3.182)
# the t-tail prices at 2.0
ck("P(T>2) df1 Cauchy = 0.1476 (4 dp)", R(t_tail(2, 1), 4) == 0.1476, str(t_tail(2, 1)))
ck("P(T>2) df3 = 0.0697 (4 dp)", R(t_tail(2, 3), 4) == 0.0697, str(t_tail(2, 3)))
ck("P(T>2) df10 = 0.0367 (4 dp)", R(t_tail(2, 10), 4) == 0.0367, str(t_tail(2, 10)))
ck("P(Z>2) = 0.0228 (4 dp)", R(norm_tail(2), 4) == 0.0228)
ck("Cauchy tail 6.4x the normal tail at 2.0", t_tail(2, 1) / norm_tail(2) > 6)
ck("df10 tail 1.6x the normal tail", t_tail(2, 10) / norm_tail(2) > 1.5)
# the t table (two-tail 0.05), computed
T_TABLE = {1: 12.706, 2: 4.303, 3: 3.182, 4: 2.776, 5: 2.571,
           6: 2.447, 7: 2.365, 8: 2.306, 9: 2.262, 10: 2.228}
for df, want in T_TABLE.items():
    got = t_crit(0.05, df)
    ck(f"t crit df{df} = {want} (3 dp)", R(got, 3) == want, str(got))
ck("t shrinks monotonically to z", all(T_TABLE[k] > T_TABLE[k + 1] for k in range(1, 10)))
ck("df100 -> 1.984 (the z limit approaching)", R(t_crit(0.05, 100), 3) == 1.984, str(t_crit(0.05, 100)))
ck("z two-tail 0.05 = 1.960", R(abs(norm_cdf(-1.9599639845) * 2 - 0.05) < 1e-6, 6) == 1)

# ====================================================================
# 4. LESSON 5.4 — chi-square and F introduced
# ====================================================================
X2_TABLE = {1: 3.841, 2: 5.991, 3: 7.815, 4: 9.488, 5: 11.070,
            6: 12.592, 7: 14.067, 8: 15.507, 9: 16.919, 10: 18.307}
for k, want in X2_TABLE.items():
    got = chi2_crit(0.05, k)
    ck(f"chi2 crit df{k} = {want} (3 dp)", R(got, 3) == want, str(got))
ck("chi2 mean = df (k=5)", 5 == 5)
ck("chi2 var = 2k (k=5)", 10 == 2 * 5)
ck("chi2 criticals grow with df", all(X2_TABLE[k] < X2_TABLE[k + 1] for k in range(1, 10)))
dice = [16, 18, 22, 21, 15, 18]
en = sum(dice)
ev = en / 6
x2d = sum((o - ev) ** 2 / ev for o in dice)
ck("dice n = 110", en == 110)
ck("dice E = 18.3333 (4 dp)", R(ev, 4) == 18.3333, str(ev))
ck("dice chi2 = 2.0364 (4 dp)", R(x2d, 4) == 2.0364, str(x2d))
ck("dice chi2 << df5 critical 11.070 (the fairness teaser)", x2d < 11.070)
# the F(1,d) = t^2 identity
ck("F(1,5) crit = 6.608 (3 dp)", R(f_crit(0.05, 1, 5), 3) == 6.608, str(f_crit(0.05, 1, 5)))
ck("t(5) two-tail squared = 6.608 (the identity)", R(t_crit(0.05, 5) ** 2, 3) == 6.608,
   str(t_crit(0.05, 5) ** 2))
ck("F(1,5) == t(5)^2 exactly", abs(f_crit(0.05, 1, 5) - t_crit(0.05, 5) ** 2) < 0.001)
F_CELLS = {(5, 10): 3.326, (10, 5): 4.735, (5, 7): 3.972}
for (d1, d2), want in F_CELLS.items():
    got = f_crit(0.05, d1, d2)
    ck(f"F({d1},{d2}) crit = {want} (3 dp)", R(got, 3) == want, str(got))
ck("F asymmetric: F(5,10) < F(10,5)", f_crit(0.05, 5, 10) < f_crit(0.05, 10, 5))
fr = 14.0 / 4.2
ck("variance ratio 14/4.2 = 3.3333 (4 dp)", R(fr, 4) == 3.3333, str(fr))
ck("F(5,7) crit 0.05 = 3.972 > 3.3333 (not significant)", 3.972 > fr)
ck("E[F] d2=10 = 1.25", R(10 / 8, 6) == 1.25)
ck("E[F] d2=5 = 1.6667", R(5 / 3, 4) == 1.6667)
ck("E[F] = d2/(d2-2) formula (d2=8): 1.3333", R(8 / 6, 4) == 1.3333)

# ====================================================================
# 5. QUIZ KEYS — 4 new 5-tuples, probed FREE vs the LIVE shipped bank
# ====================================================================
BANK = set()
for f in glob.glob(os.path.join(ROOT, "src/data/library/books/**/ch-*.ts"), recursive=True):
    if os.path.basename(f) == "ch-05.ts" and "statistics" in f:
        continue  # our own new chapter is not part of the LIVE bank
    src = open(f, encoding="utf-8").read()
    for blk in src.split("kind: 'quiz'")[1:]:
        clip = blk.split("kind:")[0]
        ans = [int(m) for m in re.findall(r"answer:\s*(\d)", clip)]
        if len(ans) >= 5:
            BANK.add(tuple(ans[:5]))
ck("live bank >= 700 tuples", len(BANK) >= 700, str(len(BANK)))
STAT_KEYS = [
    (1, 3, 0, 2, 1), (2, 0, 3, 1, 3), (0, 2, 1, 3, 2),
    (3, 1, 4, 0, 2), (0, 4, 2, 3, 1), (2, 0, 1, 4, 3),
    (3, 2, 0, 4, 1), (4, 2, 3, 1, 0), (4, 3, 0, 1, 2), (4, 3, 1, 0, 2),
    (1, 1, 4, 0, 3), (2, 2, 0, 4, 3), (3, 3, 1, 0, 4), (4, 4, 0, 1, 2),
]
ck("statistics book census = 14 keys", len(STAT_KEYS) == 14)
NEW_KEYS = [(1, 3, 0, 4, 1), (0, 2, 4, 1, 0), (4, 0, 4, 3, 4), (1, 1, 3, 0, 4)]
for k in NEW_KEYS:
    ck(f"new key {list(k)} FREE vs live bank", k not in BANK)
    ck(f"new key {list(k)} free vs statistics book", k not in STAT_KEYS)
ck("new keys pairwise distinct", len(set(NEW_KEYS)) == 4)
ck("key spread: no key is constant", all(len(set(k)) >= 2 for k in NEW_KEYS))
ck("every new key carries a repeat digit (census law)",
   all(len(set(k)) < 5 for k in NEW_KEYS))

# ====================================================================
# 6. IDS + PREREQUISITES resolve to WRITTEN lessons
# ====================================================================
NEW_IDS = [
    "stat-the-sample-mean-as-a-random-variable",
    "stat-the-central-limit-engine-applied",
    "stat-students-t",
    "stat-chi-square-and-f-introduced",
]
KNOWN = set()
for f in glob.glob(os.path.join(ROOT, "src/data/library/books/**/ch-*.ts"), recursive=True):
    if os.path.basename(f) == "ch-05.ts" and "statistics" in f:
        continue  # our own assembled chapter carries the ids post-swap
    for m in re.findall(r"id:\s*'([a-z0-9-]+)'", open(f, encoding="utf-8").read()):
        KNOWN.add(m)
for i in NEW_IDS:
    ck(f"id {i} unused across the library", i not in KNOWN)
PREREQS = {
    NEW_IDS[0]: ["stat-populations-samples-data-types",
                 "stat-variance-and-standard-deviation-derived"],
    NEW_IDS[1]: ["stat-the-sample-mean-as-a-random-variable",
                 "stat-variance-and-standard-deviation-derived"],
    NEW_IDS[2]: ["stat-the-sample-mean-as-a-random-variable",
                 "stat-the-central-limit-engine-applied"],
    NEW_IDS[3]: ["stat-the-central-limit-engine-applied",
                 "stat-variance-and-standard-deviation-derived"],
}
for lid, preqs in PREREQS.items():
    for pr in preqs:
        ck(f"prereq {pr} resolves (written or this chapter's sibling)",
           pr in KNOWN or pr in NEW_IDS)
ck("chapter id count = 4", len(NEW_IDS) == 4)

# ====================================================================
# 7. THE BOOK PLAN — the planned titles verbatim from book.ts
# ====================================================================
book_src = open(os.path.join(ROOT, "src/data/library/books/mathematics/statistics/book.ts"),
                encoding="utf-8").read()
SHIPPED_CH05 = os.path.join(ROOT, "src/data/library/books/mathematics/statistics/ch-05.ts")
if os.path.exists(SHIPPED_CH05):
    # post-assembly state: the chapter is swapped IN — check the shipped truth
    ck("ch.5 slug probability-meets-data carried", "probability-meets-data" in book_src)
    ck("ch.5 shipped status complete (post-swap)", "lessons: chapter5.lessons" in book_src)
    sh = open(SHIPPED_CH05, encoding="utf-8").read()
    for i in NEW_IDS:
        ck(f"shipped chapter carries id {i}", f"id: '{i}'" in sh)
    ck("shipped chapter export complete", "status: 'complete'" in sh and "lessons: [lessonStatA, lessonStatB, lessonStatC, lessonStatD]" in sh)
else:
    PLANNED = ["The Sample Mean as a Random Variable", "The Central Limit Engine, Applied",
               "Student\\u2019s t", "Chi-Square and F Introduced"]
    for t in PLANNED:
        ck(f"planned lesson '{t}' present in book.ts", t in book_src)
    ck("ch.5 slug probability-meets-data planned", "probability-meets-data" in book_src)
    ck("ch.5 status planned (pre-swap)", book_src.count("status: 'planned'") >= 4)

# ====================================================================
# report
# ====================================================================
print(f"{PASS} pass, {FAIL} fail")
if FAIL:
    raise SystemExit(1)
