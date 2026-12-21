#!/usr/bin/env python3
"""scratch_design_stat5.py — the RUN 41 register designer for statistics ch.5.
Computes every candidate number BEFORE the pin engine is frozen; the outputs
here become the pins. Stdlib only for the distribution integrals (Simpson),
with a scipy cross-check when available."""

import math

PASS = 0


def p(name, val):
    global PASS
    PASS += 1
    print(f"{name} = {val}")


R = lambda v, nd: round(v + 1e-12, nd)

# ---------- integrators (stdlib only) ----------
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
    if nu == 1:  # Cauchy closed form
        return 0.5 - math.atan(t0) / math.pi
    if nu == 2:  # closed form
        return 0.5 * (1 - t0 / math.sqrt(2 + t0 * t0))
    cap = max(t0 + 40, 60)
    return _simpson(lambda x: t_pdf(x, nu), t0, cap, 40000)


def t_crit(two_tail_alpha, nu):
    a = two_tail_alpha / 2
    lo, hi = 0.0, 500.0
    for _ in range(80):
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
    if k == 1:  # chi2(1) = Z^2
        return 2 * norm_tail(math.sqrt(c))
    if k == 2:  # exponential(1/2)
        return math.exp(-c / 2)
    return 1.0 - _simpson(lambda x: chi2_pdf(x, k), 0.0, c, 60000)


def chi2_crit(alpha, k):
    lo, hi = 0.0, 200.0
    for _ in range(80):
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
    if d1 == 1:  # F(1,d2) tail = P(|T|>sqrt(c)) = 2 t_tail(sqrt(c))
        return 2 * t_tail(math.sqrt(c), d2)
    def g(u):
        x = u * u
        return f_pdf(x, d1, d2) * 2 * u
    return 1.0 - _simpson(g, 0.0, math.sqrt(c), 60000)


def f_crit(alpha, d1, d2):
    lo, hi = 0.0, 500.0
    for _ in range(80):
        mid = (lo + hi) / 2
        if f_tail(mid, d1, d2) > alpha:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


print("=== 5.1 registers ===")
p("die mu", 3.5)
p("die var = 35/12", R(35 / 12, 4))
p("die sigma", R(math.sqrt(35 / 12), 4))
for n in (1, 4, 9, 25, 36, 64, 100):
    p(f"SD(xbar) n={n}", R(math.sqrt(35 / 12 / n), 4))
p("Chebyshev |xbar-3.5|>0.4 n=64 bound", R(35 / 12 / 64 / 0.16, 4))
p("normal approx same", R(2 * norm_tail(0.4 / math.sqrt(35 / 12 / 64)), 4))
p("z for 0.4 n=64", R(0.4 / math.sqrt(35 / 12 / 64), 4))
# enumeration n=2 from {1,2,3} with replacement
means_wr = [(a + b) / 2 for a in (1, 2, 3) for b in (1, 2, 3)]
dist = {v: means_wr.count(v) / 9 for v in sorted(set(means_wr))}
p("enumerated dist", dist)
p("E[xbar] enum", R(sum(v * w for v, w in dist.items()), 6))
m2 = sum(v * v * w for v, w in dist.items())
p("Var(xbar) enum = 1/3", R(m2 - 4, 6))
pop123_var = ((1 - 2) ** 2 + 0 + (3 - 2) ** 2) / 3
p("pop var {1,2,3} = 2/3", R(pop123_var, 6))
p("sigma^2/n = 1/3", R(pop123_var / 2, 6))
# without replacement n=2 from {1,2,3}
means_nr = [(a + b) / 2 for a, b in [(1, 2), (1, 3), (2, 3)]]
p("nr means", means_nr)
var_nr = sum((m - 2) ** 2 for m in means_nr) / 3
p("Var(xbar) nr = 1/6", R(var_nr, 6))
p("fpc (N-n)/(N-1) = 1/2", 1 / 2)
p("fpc sqrt = 0.7071", R(math.sqrt(0.5), 4))
# the N=6 crew register
crew = [1, 2, 4, 4, 7, 12]
mu_c = sum(crew) / 6
var_c = sum((x - mu_c) ** 2 for x in crew) / 6
sd_c = math.sqrt(var_c)
p("crew mu", mu_c)
p("crew var = 80/6", R(var_c, 4))
p("crew sigma", R(sd_c, 4))
p("crew var xbar n=2 wr", R(var_c / 2, 4))
p("crew SD xbar n=2 wr", R(math.sqrt(var_c / 2), 4))
p("crew var xbar n=2 nr", R(var_c / 2 * 4 / 5, 4))
p("crew SD xbar n=2 nr", R(math.sqrt(var_c / 2 * 4 / 5), 4))
p("fpc N=6 n=2 sqrt(4/5)", R(math.sqrt(4 / 5), 4))
p("crew var xbar n=3 nr", R(var_c / 3 * 3 / 5, 4))
p("crew SD xbar n=3 nr", R(math.sqrt(var_c / 3 * 3 / 5), 4))
p("fpc n=3 sqrt(3/5)", R(math.sqrt(3 / 5), 4))

print("=== 5.2 registers ===")
skew = [1, 2, 2, 3, 7]
mu_s = sum(skew) / 5
var_s = sum((x - mu_s) ** 2 for x in skew) / 5
p("skew mu", mu_s)
p("skew var", R(var_s, 4))
p("skew sigma", R(math.sqrt(var_s), 4))
p("skew SD xbar n=49", R(math.sqrt(var_s / 49), 5))
z = 0.5 / math.sqrt(var_s / 49)
p("skew z(xbar>=3.5) n=49", R(z, 4))
p("skew tail", R(norm_tail(z), 4))
# die n=36 CLT: exact sum distribution via DP
counts = [1]
for _ in range(36):
    new = [0] * (len(counts) + 6)
    for i, c in enumerate(counts):
        for f in range(1, 7):
            new[i + f] += c
    counts = new
total = 6 ** 36
p("die36 total outcomes", total)
p("die36 P(sum>=144) exact", R(sum(counts[144:]) / total, 5))
p("die36 naive z", R(0.5 / math.sqrt(35 / 12 / 36), 4))
p("die36 naive tail", R(norm_tail(0.5 / math.sqrt(35 / 12 / 36)), 4))
p("die36 cc z", R((143.5 - 126) / math.sqrt(36 * 35 / 12), 4))
p("die36 cc tail", R(norm_tail((143.5 - 126) / math.sqrt(36 * 35 / 12)), 4))
# service times
p("service SD xbar n=36", 0.25)
p("service P(xbar<=4.4) = Phi(1.6)", R(norm_cdf(1.6), 4))
p("service P(xbar>4.5) = P(z>2)", R(norm_tail(2), 4))
# proportion
p("prop SD p-hat n=250 p=.4", R(math.sqrt(0.4 * 0.6 / 250), 6))
zp = 0.05 / math.sqrt(0.4 * 0.6 / 250)
p("prop z", R(zp, 4))
p("prop tail", R(norm_tail(zp), 4))
# binomial exact vs normal
n, pp = 50, 0.5
exact = sum(math.comb(n, k) * pp ** k * (1 - pp) ** (n - k) for k in range(30, n + 1))
p("binom exact P(X>=30) n=50", R(exact, 4))
zn = (30 - 25) / math.sqrt(12.5)
p("naive z", R(zn, 4))
p("naive tail", R(norm_tail(zn), 4))
zc = (29.5 - 25) / math.sqrt(12.5)
p("cc z", R(zc, 4))
p("cc tail", R(norm_tail(zc), 4))
# bolts
p("bolt SD xbar n=25", 0.16)
p("bolt P(xbar>60.2) z=1.25", R(norm_tail(1.25), 4))
p("bolt z(+-0.3)", R(0.3 / 0.16, 4))
p("bolt P(within)", R(2 * norm_cdf(0.3 / 0.16) - 1, 4))

print("=== 5.3 registers ===")
batch = [10.2, 9.8, 10.5, 9.9, 10.1, 10.3, 9.7, 10.4, 10.1]
mb = sum(batch) / 9
sb2 = sum((x - mb) ** 2 for x in batch) / 8
sb = math.sqrt(sb2)
t = (mb - 10) / (sb / 3)
p("batch mean", R(mb, 4))
p("batch s2", R(sb2, 5))
p("batch s", R(sb, 4))
p("batch t", R(t, 4))
p("t crit df8 two-tail .05", R(t_crit(0.05, 8), 3))
brew = [12.9, 13.5, 12.8, 13.2]
mbw = sum(brew) / 4
s2w = sum((x - mbw) ** 2 for x in brew) / 3
sw = math.sqrt(s2w)
tw = (mbw - 12.0) / (sw / 2)
p("brew mean", R(mbw, 4))
p("brew s2", R(s2w, 5))
p("brew s", R(sw, 5))
p("brew t", R(tw, 4))
p("t crit df3 two-tail .05", R(t_crit(0.05, 3), 3))
p("t crit df9 two-tail .05", R(t_crit(0.05, 9), 3))
p("P(T>2) df3", R(t_tail(2, 3), 4))
p("P(T>2) df1 (Cauchy)", R(t_tail(2, 1), 4))
p("P(T>2) df10", R(t_tail(2, 10), 4))
p("P(Z>2)", R(norm_tail(2), 5))
tvals = {k: R(t_crit(0.05, k), 3) for k in range(1, 11)}
p("t table df1..10 (2-tail .05)", tvals)
p("t -> z limit df100", R(t_crit(0.05, 100), 3))

print("=== 5.4 registers ===")
p("chi2 crit .05 df1..10", {k: R(chi2_crit(0.05, k), 3) for k in range(1, 11)})
p("chi2 mean=df law k=5", 5)
p("chi2 var=2k law k=5", 10)
dice = [16, 18, 22, 21, 15, 18]
en = sum(dice)
ev = en / 6
x2 = sum((o - ev) ** 2 / ev for o in dice)
p("dice n", en)
p("dice E", R(ev, 4))
p("dice chi2", R(x2, 4))
p("chi2 crit df5", R(chi2_crit(0.05, 5), 3))
p("F(1,5) crit .05", R(f_crit(0.05, 1, 5), 3))
p("t(5) squared", R(t_crit(0.05, 5) ** 2, 3))
p("F(5,10) crit .05", R(f_crit(0.05, 5, 10), 3))
p("F(10,5) crit .05", R(f_crit(0.05, 10, 5), 3))
p("F(5,7) crit .05", R(f_crit(0.05, 5, 7), 3))
p("F ratio 14/4.2", R(14 / 4.2, 4))
p("E[F] d2=10", R(10 / 8, 4))
p("E[F] d2=5", R(5 / 3, 4))
# cross-check with scipy when available
try:
    from scipy import stats as st

    print("--- scipy cross-check ---")
    for k in range(1, 11):
        a, b = t_crit(0.05, k), chi2_crit(0.05, k)
        print(f"df{k}: t {a} vs {st.t.ppf(0.975, k):.3f} | chi2 {b} vs {st.chi2.ppf(0.95, k):.3f}")
    print("F(1,5)", f_crit(0.05, 1, 5), st.f.ppf(0.95, 1, 5))
    print("F(5,10)", f_crit(0.05, 5, 10), st.f.ppf(0.95, 5, 10))
    print("F(5,7)", f_crit(0.05, 5, 7), st.f.ppf(0.95, 5, 7))
    print("P(T>2) df3", t_tail(2, 3), st.t.sf(2, 3))
except Exception as e:
    print("scipy cross-check skipped:", e)

print(f"\n{PASS} prints")
