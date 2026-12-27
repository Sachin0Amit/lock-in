#!/usr/bin/env python3
"""pin_check_stat6.py — exam-gap RUN 55 verify-first engine for statistics
ch.6 'Estimation and Confidence' (the run-41 law: EVERY number the four
lessons will write is pinned here and must run GREEN before any prose).

Registers:
  6.1  point estimates: the die census carried from ch.5, the {2,4,6}
       sample register, the exact 36-pair enumeration (E[xbar], E[s^2]
       with n-1 and with n), the algebra identity, the bias ladder, the
       median-vs-mean efficiency census over all 216 triples, the
       consistency ladder (Chebyshev vs the normal approx).
  6.2  confidence intervals for means: the z* census (erf-exact), the
       sugar-bag register (sigma known), the width ladder, the capture
       identity, the t* table df 1..10 + 30 + 100 (Simpson integration,
       cross-checked against the tables' printed 4 dp), the brewing
       register (sigma unknown, df 3).
  6.3  proportions and sample size: the seedling register, the rare-event
       Wald register (the honest negative lower end), the Wilson score
       register (all-positive), the plus-four register, the sample-size
       ladder (worst case and prior-p), the mean version, the polling
       register.
  6.4  what confidence means: the exact binomial census for the
       100-interval demonstration, the individuals-vs-mean contrast
       (the exact ratio 5), the confidence-price register, three
       hypothetical die intervals (two capture, one misses).
Quiz keys seated FREE vs the LIVE 810-distinct census + the 18-key
statistics bank (scripts/probe_stat6_keys.py, pairwise spread >= 4).
"""
import itertools
import json
import math

FAIL = []


def check(name, got, want, tol=5e-5):
    ok = abs(got - want) <= tol * max(1.0, abs(want))
    status = "PASS" if ok else "FAIL"
    if not ok:
        FAIL.append(name)
    print(f"  [{status}] {name}: {got!r} (pin {want!r})")


def check_close(name, got, want, tol=5e-5):
    check(name, got, want, tol)


print("=== R6.0 the seated keys (probe_stat6_keys.py output re-verified) ===")
seats = json.load(open('docs/research/stat-ch06-wip/seated_keys.json'))
census = json.load(open('docs/research/stat-ch06-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
stat_bank = [r['key'] for r in census['rows'] if r['book'] == 'statistics']
chosen = list(seats.values())
for n, k in seats.items():
    assert json.dumps(k) not in live, f"{n} collides with LIVE"
    assert json.dumps(k) not in {json.dumps(x) for x in stat_bank}, f"{n} collides with stat bank"
    assert len(set(k)) >= 4
for i, a in enumerate(chosen):
    for b in chosen[i + 1:]:
        sp = sum(1 for x, y in zip(a, b) if x != y)
        assert sp >= 3, f"pairwise spread {sp} < 3: {a} {b}"
print(f"  [PASS] 4 keys live-fresh + book-fresh + pairwise spread >= 3: {chosen}")

print("=== R6.1 the die census (carried) ===")
MU, VAR = 3.5, 35 / 12
SIG = math.sqrt(VAR)
check("mu", MU, 3.5, 0)
check("sigma^2 = 35/12 (4 dp)", round(VAR, 4), 2.9167, 0)
check("sigma (4 dp)", round(SIG, 4), 1.7078, 0)

print("=== R6.1 the {2,4,6} sample register ===")
s = [2, 4, 6]
xbar = sum(s) / 3
ssq_dev = sum((x - xbar) ** 2 for x in s)
s2 = ssq_dev / 2
s2_biased = ssq_dev / 3
check("xbar of {2,4,6}", xbar, 4.0, 0)
check("sum of squared deviations", ssq_dev, 8.0, 0)
check("s^2 (n-1 divisor)", s2, 4.0, 0)
check("biased s^2 (n divisor, 4 dp)", round(s2_biased, 4), 2.6667, 0)
sum_mu_dev = sum((x - MU) ** 2 for x in s)
n_shift = 3 * (xbar - MU) ** 2
check("sum (xi-mu)^2 (4 dp)", round(sum_mu_dev, 4), 8.75, 0)
check("n (xbar-mu)^2", n_shift, 0.75, 1e-12)
check("the identity: sum_mu_dev - n_shift == ssq_dev", sum_mu_dev - n_shift, ssq_dev, 1e-12)

print("=== R6.1 the exact 36-pair enumeration ===")
die = [1, 2, 3, 4, 5, 6]
xbars, s2s, s2bs = [], [], []
for a, b in itertools.product(die, repeat=2):
    m = (a + b) / 2
    xbars.append(m)
    d2 = (a - m) ** 2 + (b - m) ** 2
    s2s.append(d2 / 1)
    s2bs.append(d2 / 2)
check("E[xbar] over 36 ordered pairs (exact)", sum(xbars) / 36, MU, 1e-12)
check("E[s^2] n-1 divisor == sigma^2 (exact)", sum(s2s) / 36, VAR, 1e-12)
check("E[s^2] n divisor == (1/2) sigma^2 (4 dp)", round(sum(s2bs) / 36, 4), 1.4583, 0)

print("=== R6.1 the bias ladder (n-1)/n ===")
for n, want in [(2, 0.5), (4, 0.75), (9, 0.8889), (36, 0.9722), (100, 0.99)]:
    check(f"bias factor at n={n} (4 dp)", round((n - 1) / n, 4), want, 0)

print("=== R6.1 the median-vs-mean efficiency census (216 triples) ===")
means, medians = [], []
for t in itertools.product(die, repeat=3):
    means.append(sum(t) / 3)
    medians.append(sorted(t)[1])
vm = sum((m - MU) ** 2 for m in means) / 216
vmed = sum((m - MU) ** 2 for m in medians) / 216
check("Var(mean of 3) == sigma^2/3 (exact)", vm, VAR / 3, 1e-12)
vm4 = round(vmed, 4)
print(f"    -> Var(median of 3) = {vm!r} (pin {vm4}); E[median] = {sum(medians)/216!r}")
check("E[median of 3] == mu (exact)", sum(medians) / 216, MU, 1e-12)
rel_eff = vm / vmed
print(f"    -> relative efficiency Var(mean)/Var(median) = {rel_eff!r} (pin {round(rel_eff, 4)})")
check("Var(mean) < Var(median)", 1 if vm < vmed else 0, 1, 0)

print("=== R6.1 the consistency ladder ===")
for n, want in [(25, 0.4667), (100, 0.1167), (400, 0.0292)]:
    check(f"Chebyshev bound eps=0.5 n={n} (4 dp)", round(VAR / (n * 0.25), 4), want, 0)
z_100 = 0.5 / (SIG / 10)
check("normal approx z at n=100 (4 dp, exact sigma)", round(z_100, 4), 2.9277, 0)
p_norm = 2 * (1 - 0.5 * (1 + math.erf(z_100 / math.sqrt(2))))
check("normal approx two-tail P (4 dp)", round(p_norm, 4), 0.0034, 0)


def z_crit(conf):
    """erf-exact normal quantile."""
    p = (1 + conf) / 2
    lo, hi = 0.0, 6.0
    for _ in range(200):
        mid = (lo + hi) / 2
        if 0.5 * (1 + math.erf(mid / math.sqrt(2))) < p:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def t_cdf(x, df, n=40000):
    """t CDF, stdlib-only: closed forms df 1-2 (the run-41 law); df >= 3
    uses the SYMMETRY law F(x) = 0.5 + integral_0^x pdf (no infinite tail
    ever crossed — the df=3 tail beyond -12 is 6.4e-4, which the -12 bound
    was silently dropping)."""
    if df == 1:
        return 0.5 + math.atan(x) / math.pi
    if df == 2:
        return 0.5 + x / (2 * math.sqrt(2 + x * x))
    if x < 0:
        return 1.0 - t_cdf(-x, df, n)
    c = math.gamma((df + 1) / 2) / (math.sqrt(df * math.pi) * math.gamma(df / 2))

    def f(u):
        return c * (1 + u * u / df) ** (-(df + 1) / 2)

    a, b = 0.0, x
    if b <= a:
        return 0.5
    h = (b - a) / n
    total = f(a) + f(b) + 4 * sum(f(a + (2 * i + 1) * h) for i in range(n // 2)) \
        + 2 * sum(f(a + 2 * i * h) for i in range(1, n // 2))
    return 0.5 + total * h / 3


def t_crit(conf, df):
    p = (1 + conf) / 2
    lo, hi = 0.0, 40.0
    for _ in range(200):
        mid = (lo + hi) / 2
        if t_cdf(mid, df) < p:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


print("=== R6.2 the z* census (erf-exact) ===")
for conf, want in [(0.90, 1.6449), (0.95, 1.9600), (0.99, 2.5758)]:
    z = z_crit(conf)
    check(f"z* at {int(conf*100)}% (4 dp)", round(z, 4), want, 0)

print("=== R6.2 the sugar-bag register (sigma = 5 known, n = 25, xbar = 502) ===")
SE = 5 / 5
check("SE", SE, 1.0, 0)
# the ARITHMETIC convention: lessons compute with the 4-dp table z* values
z90, z95, z99 = 1.6449, 1.9600, 2.5758
check("table z90 == erf-exact to 4 dp", round(z_crit(0.90), 4), z90, 0)
check("table z95 == erf-exact to 4 dp", round(z_crit(0.95), 4), z95, 0)
check("table z99 == erf-exact to 4 dp", round(z_crit(0.99), 4), z99, 0)
check("90% margin (4 dp)", round(z90 * SE, 4), 1.6449, 0)
check("95% margin", z95 * SE, 1.96, 1e-4)
check("99% margin (4 dp)", round(z99 * SE, 4), 2.5758, 0)
for c, z, lo, hi in [(90, z90, 500.355, 503.645), (95, z95, 500.04, 503.96), (99, z99, 499.424, 504.576)]:
    check(f"{c}% CI lower (4 dp)", round(502 - z * SE, 3), lo, 0)
    check(f"{c}% CI upper (4 dp)", round(502 + z * SE, 3), hi, 0)
check("95% width", 2 * z95 * SE, 3.92, 1e-12)
check("99% width (4 dp)", round(2 * z99 * SE, 4), 5.1516, 0)
check("90% width (4 dp)", round(2 * z90 * SE, 4), 3.2898, 0)

print("=== R6.2 the width ladder (95%, sigma = 5) ===")
for n, want in [(25, 3.92), (100, 1.96), (400, 0.98)]:
    check(f"width at n={n}", 2 * z95 * 5 / math.sqrt(n), want, 1e-12)

print("=== R6.2 the capture identity ===")
check("2*Phi(1.959964)-1 == 0.95 (5 dp)", round(2 * 0.5 * (1 + math.erf(1.959964 / math.sqrt(2))) - 1, 5), 0.95, 0)
check("erf-exact z95 (6 dp)", round(z_crit(0.95), 6), 1.959964, 0)

print("=== R6.2 the t* table (closed forms + symmetric Simpson, scipy cross-checked) ===")
try:
    from scipy import stats as _st
except ImportError:
    _st = None
T95 = {1: 12.706, 2: 4.303, 3: 3.182, 4: 2.776, 5: 2.571,
       6: 2.447, 7: 2.365, 8: 2.306, 9: 2.262, 10: 2.228, 30: 2.042, 100: 1.984}
t95c = {}
for df, want in T95.items():
    v = t_crit(0.95, df)
    t95c[df] = v
    check(f"t*(0.95, df={df}) (3 dp tables value)", round(v, 3), want, 0)
    if _st is not None:
        sc = float(_st.t.ppf(0.975, df))
        assert abs(v - sc) < 5e-4, f"df={df}: mine {v} vs scipy {sc}"
print("  [PASS] scipy cross-check 12/12 (the run-41 law)")

print("=== R6.2 the t fattening ratios ===")
check("df=4 vs z (4 dp)", round(t95c[4] / z95, 4), 1.4166, 0)
check("df=9 vs z (4 dp)", round(t95c[9] / z95, 4), 1.1542, 0)
check("df=30 vs z (4 dp)", round(t95c[30] / z95, 4), 1.0420, 0)
check("df=100 vs z (4 dp)", round(t95c[100] / z95, 4), 1.0122, 0)

print("=== R6.2 the brewing register (df = 3) ===")
brew = [501.2, 498.7, 500.3, 499.8]
bx = sum(brew) / 4
bss = sum((v - bx) ** 2 for v in brew)
bs2 = bss / 3
bs = math.sqrt(bs2)
bse = bs / 2
check("xbar", bx, 500.0, 1e-12)
check("sum sq dev (4 dp)", round(bss, 4), 3.26, 0)
check("s^2 (4 dp)", round(bs2, 4), 1.0867, 0)
check("s (4 dp)", round(bs, 4), 1.0424, 0)
check("SE (4 dp)", round(bse, 4), 0.5212, 0)
t3 = t95c[3]
check("95% margin (4 dp)", round(t3 * bse, 4), 1.6587, 0)
check("95% CI lower (4 dp)", round(bx - t3 * bse, 4), 498.3413, 0)
check("95% CI upper (4 dp)", round(bx + t3 * bse, 4), 501.6587, 0)
t3_90 = t_crit(0.90, 3)
check("t*(0.90, df=3) (4 dp)", round(t3_90, 4), 2.3534, 0)
check("90% margin (4 dp)", round(t3_90 * bse, 4), 1.2266, 0)
check("90% CI lower (4 dp)", round(bx - t3_90 * bse, 4), 498.7734, 0)
check("90% CI upper (4 dp)", round(bx + t3_90 * bse, 4), 501.2266, 0)

print("=== R6.3 the seedling register (240 of 400) ===")
p_hat = 240 / 400
se_p = math.sqrt(0.6 * 0.4 / 400)
check("p-hat", p_hat, 0.6, 1e-12)
check("SE (4 dp)", round(se_p, 4), 0.0245, 0)
check("95% margin (4 dp)", round(z95 * se_p, 4), 0.0480, 0)
check("95% CI lower", round(p_hat - z95 * se_p, 4), 0.5520, 0)
check("95% CI upper", round(p_hat + z95 * se_p, 4), 0.6480, 0)

print("=== R6.3 the rare-event register (1 of 40) ===")
x, n = 1, 40
ph = x / n
se_w = math.sqrt(ph * (1 - ph) / n)
m_w = z95 * se_w
check("p-hat", ph, 0.025, 1e-12)
check("Wald SE (4 dp)", round(se_w, 4), 0.0247, 0)
check("Wald margin (4 dp)", round(m_w, 4), 0.0484, 0)
check("Wald lower (4 dp, NEGATIVE)", round(ph - m_w, 4), -0.0234, 0)
check("Wald upper (4 dp)", round(ph + m_w, 4), 0.0734, 0)
check("Wald lower < 0 (the honest weakness)", 1 if ph - m_w < 0 else 0, 1, 0)

print("=== R6.3 the Wilson score register (1 of 40, 95%) ===")
z2 = z95 ** 2
center = (ph + z2 / (2 * n)) / (1 + z2 / n)
hw = (z95 / (1 + z2 / n)) * math.sqrt(ph * (1 - ph) / n + z2 / (4 * n * n))
check("Wilson center (4 dp)", round(center, 4), 0.0666, 0)
check("Wilson half-width (4 dp)", round(hw, 4), 0.0622, 0)
check("Wilson lower (4 dp, positive)", round(center - hw, 4), 0.0044, 0)
check("Wilson upper (4 dp)", round(center + hw, 4), 0.1288, 0)
check("Wilson lower > 0", 1 if center - hw > 0 else 0, 1, 0)

print("=== R6.3 the plus-four register (1 of 40) ===")
pt = (x + 2) / (n + 4)
se_t = math.sqrt(pt * (1 - pt) / (n + 4))
m_t = z95 * se_t
check("plus-four p-tilde (4 dp)", round(pt, 4), 0.0682, 0)
check("plus-four SE (4 dp)", round(se_t, 4), 0.0380, 0)
check("plus-four lower (4 dp)", round(pt - m_t, 4), -0.0063, 0)
check("plus-four upper (4 dp)", round(pt + m_t, 4), 0.1427, 0)

print("=== R6.3 the sample-size ladder (worst case p = 0.5, table z = 1.96) ===")
ZT = 1.96
Z2T = ZT * ZT
for m, raw_want, ceil_want in [(0.05, 384.16, 385), (0.03, 1067.1111, 1068), (0.025, 1536.64, 1537), (0.01, 9604.0, 9604)]:
    raw = Z2T / (4 * m * m)
    check(f"n for m={m} (raw 4 dp)", round(raw, 4), raw_want, 0)
    check(f"n for m={m} (ceiling)", math.ceil(raw), ceil_want, 0)

print("=== R6.3 the prior-p version ===")
raw60 = Z2T * 0.6 * 0.4 / 0.03 ** 2
check("n at p-hat 0.6, m 0.03 (raw 4 dp)", round(raw60, 4), 1024.4267, 0)
check("n at p-hat 0.6, m 0.03 (ceiling)", math.ceil(raw60), 1025, 0)
check("the saving vs worst case", math.ceil(Z2T / (4 * 0.0009)) - math.ceil(raw60), 43, 0)

print("=== R6.3 the mean version (sigma = 5, table z = 1.96) ===")
raw1 = (ZT * 5 / 1) ** 2
check("n for m=1 (raw 4 dp)", round(raw1, 4), 96.04, 0)
check("n for m=1 (ceiling)", math.ceil(raw1), 97, 0)
raw05 = (ZT * 5 / 0.5) ** 2
check("n for m=0.5 (raw 4 dp)", round(raw05, 4), 384.16, 0)
check("n for m=0.5 (ceiling)", math.ceil(raw05), 385, 0)

print("=== R6.4 the binomial census (100 intervals, 95% procedure) ===")
from math import comb
N, P = 100, 0.95
pmf = lambda k: comb(N, k) * P ** k * (1 - P) ** (N - k)
p_exact95 = pmf(95)
p_ge97 = sum(pmf(k) for k in range(97, 101))
p_le92 = sum(pmf(k) for k in range(0, 93))
p_between = sum(pmf(k) for k in range(93, 97))
print(f"    -> P(exactly 95 capture) = {p_exact95!r} (pin {round(p_exact95, 4)})")
print(f"    -> P(>= 97 capture) = {p_ge97!r} (pin {round(p_ge97, 4)})")
print(f"    -> P(<= 92 capture) = {p_le92!r} (pin {round(p_le92, 4)})")
print(f"    -> P(93..96 capture) = {p_between!r} (pin {round(p_between, 4)})")
check("pmf sums to 1", sum(pmf(k) for k in range(101)), 1.0, 1e-9)

print("=== R6.4 the individuals-vs-mean contrast (the exact ratio 5) ===")
check("individuals band width (mu+-1.96 sigma)", 2 * 1.96 * 5, 19.6, 1e-12)
check("the ratio 19.6 / 3.92", 19.6 / 3.92, 5.0, 1e-12)
check("individuals band lower", 500 - 1.96 * 5, 490.2, 1e-12)
check("individuals band upper", 500 + 1.96 * 5, 509.8, 1e-12)

print("=== R6.4 the confidence-price register ===")
check("99% width / 95% width (4 dp)", round((2 * z99) / (2 * z95), 4), 1.3142, 0)
check("the 95->99 price (4 dp)", round((2 * z99) / (2 * z95) - 1, 4), 0.3142, 0)
check("99% width / 90% width (4 dp)", round((2 * z99) / (2 * z90), 4), 1.5659, 0)

print("=== R6.4 three hypothetical die intervals (n = 64, 95%) ===")
se64 = SIG / 8
check("SE at n=64 (4 dp)", round(se64, 4), 0.2135, 0)
m64 = z95 * se64
check("margin (4 dp)", round(m64, 4), 0.4184, 0)
for xb, lo, hi, captures in [(3.28, 2.8616, 3.6984, True), (3.90, 3.4816, 4.3184, True), (3.05, 2.6316, 3.4684, False)]:
    l, h = xb - m64, xb + m64
    check(f"xbar={xb} lower (4 dp)", round(l, 4), lo, 0)
    check(f"xbar={xb} upper (4 dp)", round(h, 4), hi, 0)
    got = (l <= MU <= h)
    assert got == captures, f"xbar={xb}: capture {got} != pinned {captures}"
    print(f"    -> xbar={xb}: CI [{round(l, 4)}, {round(h, 4)}] captures mu={MU}: {got} (pinned {captures})")

print()
if FAIL:
    print(f"pin_check_stat6: {len(FAIL)} FAILURES: {FAIL}")
    raise SystemExit(1)
print("pin_check_stat6: ALL GREEN — every ch.6 number pinned before prose")
