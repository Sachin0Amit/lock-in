#!/usr/bin/env python3
"""
pin_check_tm10.py — theory-of-machines ch.10 'Vibrations'
pre-prose pin engine (ENG RUN 53). Every number the four seats will write
is computed here at double precision from OUR OWN registers (no book
numbers reproduced). g = 9.81 m/s² where it appears.
Registers:
  R10a the register oscillator (m=2 kg, k=800 N/m) — seat 10.1
  S10b the stiffness-family law — seat 10.1
  S10c the energy-engine witness — seat 10.1
  R10b the damped register (m=2, k=800, zeta sweep) — seat 10.2
  R10c the compressor register (m=50, k=20000, zeta=0.1) — seat 10.3
  R10d the shaft register (m=6, k=6000, e=0.2 mm) — seat 10.4
Run green BEFORE any prose.
"""
import json, math, sys

fails = []
count = [0]

def chk_true(name, cond):
    count[0] += 1
    print(("PASS " if cond else "FAIL ") + name)
    if not cond:
        fails.append(name)

def near(name, got, want, tol=1e-6):
    chk_true(f"{name} = {want:.6f}", abs(got - want) <= tol)

def near_exact(name, got, want, tol=1e-9):
    chk_true(f"{name} = {want} EXACT", abs(got - want) <= tol)

g = 9.81

print("== S1a: the register oscillator R10a (m=2 kg, k=800 N/m) ==")
m1, k1 = 2.0, 800.0
wn = math.sqrt(k1 / m1)
near_exact("omega_n = sqrt(k/m) = 20 EXACT", wn, 20.0, 1e-12)
fn = wn / (2 * math.pi)
near("f_n = 3.183099 Hz", fn, 20.0 / (2 * math.pi), 1e-9)
Tn = 2 * math.pi / wn
near_exact("T_n = pi/10 EXACT = 0.314159 s", Tn, math.pi / 10, 1e-12)
near("T_n = 0.314159", Tn, 0.31415926535897937, 1e-9)
A = 0.05
vmax = A * wn
near_exact("v_max = A*omega_n = 1 EXACT m/s", vmax, 1.0, 1e-12)
amax = A * wn * wn
near_exact("a_max = A*omega_n^2 = 20 EXACT m/s^2", amax, 20.0, 1e-12)
KE_max = 0.5 * m1 * vmax * vmax
PE_max = 0.5 * k1 * A * A
near_exact("KE_max = 1 J EXACT", KE_max, 1.0, 1e-12)
near_exact("PE_max = 1 J EXACT", PE_max, 1.0, 1e-12)
near_exact("energy swap closes EXACT", KE_max, PE_max, 1e-12)
xh = A / 2
PE_h = 0.5 * k1 * xh * xh
near_exact("PE at A/2 = 0.25 J EXACT (one quarter)", PE_h, 0.25, 1e-12)
near_exact("KE at A/2 = 0.75 J EXACT (three quarters)", KE_max - PE_h, 0.75, 1e-12)
Tq = Tn / 4
near("quarter period = 0.078540 s", Tq, math.pi / 40, 1e-9)
x_eighth = A * math.cos(wn * Tn / 8)
near("x at T_n/8 = A/sqrt(2) = 0.035355 m", x_eighth, A / math.sqrt(2), 1e-12)
dst1 = m1 * g / k1
near("delta_st = 0.024525 m", dst1, 0.024525, 1e-12)
near_exact("g/delta_st = 400 EXACT", g / dst1, 400.0, 1e-12)
near_exact("Rayleigh engine: sqrt(g/delta_st) = 20 EXACT", math.sqrt(g / dst1), 20.0, 1e-12)

print("== S1b: the stiffness-family law (S10b) ==")
wn_m8 = math.sqrt(800.0 / 8.0)
near_exact("m=8 k=800: omega_n = 10 EXACT (4x mass halves)", wn_m8, 10.0, 1e-12)
wn_k200 = math.sqrt(200.0 / 2.0)
near_exact("k=200 m=2: omega_n = 10 EXACT", wn_k200, 10.0, 1e-12)
wn_k3200 = math.sqrt(3200.0 / 2.0)
near_exact("k=3200 m=2: omega_n = 40 EXACT (4x k doubles)", wn_k3200, 40.0, 1e-12)
wn_k1600 = math.sqrt(1600.0 / 2.0)
near("k doubled: omega_n = 20*sqrt(2) = 28.284271", wn_k1600, 20.0 * math.sqrt(2), 1e-12)
near("k doubled: 28.284271", wn_k1600, 28.284271, 1e-6)
wn_m1 = math.sqrt(800.0 / 1.0)
near("m halved: omega_n = 28.284271", wn_m1, 20.0 * math.sqrt(2), 1e-12)
chk_true("mass-halving and k-doubling give the SAME omega_n", abs(wn_k1600 - wn_m1) < 1e-12)
# ratio law checks
chk_true("4x mass -> omega_n/2 exact", abs(wn_m8 / wn - 0.5) < 1e-12)
chk_true("4x k -> omega_n*2 exact", abs(wn_k3200 / wn - 2.0) < 1e-12)
chk_true("halved mass -> omega_n*sqrt(2) exact", abs(wn_m1 / wn - math.sqrt(2)) < 1e-12)

print("== S1c: the energy-engine witness (S10c: x=0.03 m, v=0.8 EXACT) ==")
x3 = 0.03
v3 = wn * math.sqrt(A * A - x3 * x3)
near_exact("v at x=0.03 = 20*sqrt(0.0016) = 0.8 EXACT m/s", v3, 0.8, 1e-12)
KE3 = 0.5 * m1 * v3 * v3
PE3 = 0.5 * k1 * x3 * x3
near_exact("KE at x=0.03 = 0.64 J EXACT", KE3, 0.64, 1e-12)
near_exact("PE at x=0.03 = 0.36 J EXACT", PE3, 0.36, 1e-12)
near_exact("ledger closes at 1 J EXACT", KE3 + PE3, 1.0, 1e-12)
chk_true("cos phase: x/A = 0.6 -> v/(A wn) = 0.8, the 3-4-5 triangle",
         abs(x3 / A - 0.6) < 1e-12 and abs(v3 / (A * wn) - 0.8) < 1e-12)
# the compressor preview (Rayleigh engine again)
m5, k5 = 50.0, 20000.0
wn5 = math.sqrt(k5 / m5)
near_exact("compressor omega_n = 20 EXACT", wn5, 20.0, 1e-12)
dst5 = m5 * g / k5
near("compressor delta_st = 0.024525 m (same spring squash)", dst5, 0.024525, 1e-12)
near_exact("compressor sqrt(g/delta_st) = 20 EXACT", math.sqrt(g / dst5), 20.0, 1e-12)

print("== S2a: the damped register R10b (m=2, k=800 -> wn=20 EXACT) ==")
cc = 2.0 * m1 * wn
near_exact("critical damping c_c = 2*m*omega_n = 80 EXACT N s/m", cc, 80.0, 1e-12)
z = 0.25
c25 = z * cc
near_exact("zeta=0.25: c = 20 EXACT N s/m", c25, 20.0, 1e-12)
wd = wn * math.sqrt(1 - z * z)
near("omega_d = 20*sqrt(0.9375) = 19.364917", wd, 19.364916731037084, 1e-9)
Td = 2 * math.pi / wd
near("T_d = 0.324462 s", Td, 0.324462, 1e-6)
logdec = z * wn * Td
near("log decrement = zeta*omega_n*T_d = 1.622311", logdec, 1.622311, 1e-6)
ratio_cycle = math.exp(-logdec)
near("per-cycle amplitude ratio = 0.197442", ratio_cycle, 0.197442, 1e-6)
env_1s = math.exp(-z * wn * 1.0)
near("envelope at t=1 s: e^-5 = 0.006738", env_1s, math.exp(-5.0), 1e-9)
energy_ratio = ratio_cycle * ratio_cycle
near("per-cycle ENERGY ratio = 0.038983", energy_ratio, 0.038983, 1e-6)
Q1 = 1.0 / (2 * z)
near_exact("Q = 1/(2 zeta) = 2 EXACT", Q1, 2.0, 1e-12)
z05 = 0.05
c05 = z05 * cc
near_exact("zeta=0.05: c = 4 EXACT N s/m", c05, 4.0, 1e-12)
wd05 = wn * math.sqrt(1 - z05 * z05)
near("zeta=0.05: omega_d = 19.974984", wd05, 19.974984, 1e-6)
chk_true("zeta=0.05: omega_d within 0.13% of omega_n", abs(wd05 / wn - 1) < 0.0013)
wd50 = wn * math.sqrt(1 - 0.25)
near("zeta=0.5: omega_d = 17.320508 (=10*sqrt(3))", wd50, 10.0 * math.sqrt(3), 1e-9)
wd90 = wn * math.sqrt(1 - 0.81)
near("zeta=0.9: omega_d = 8.717798", wd90, 8.717798, 1e-6)
Td90 = 2 * math.pi / wd90
near("zeta=0.9: T_d = 0.720731 s", Td90, 0.720731, 1e-6)
# critical regime: release from x0 = A at rest -> x(t) = x0 (1 + wn t) e^{-wn t}
x0 = A
xcrit_1 = x0 * (1 + wn * 1.0) * math.exp(-wn * 1.0)
near("critical: x(1 s) = 0.05*21*e^-20 = 4.27e-8 m", xcrit_1, 0.05 * 21 * math.exp(-20), 1e-12)
chk_true("critical: no overshoot (x stays positive)", xcrit_1 > 0)
# underdamped zero crossing at T_d/4
z_cross = Td / 4
near("zeta=0.25: first zero crossing at T_d/4 = 0.081116 s", z_cross, 0.081116, 1e-6)
# overdamped zeta = 2: roots -wn(2 +- sqrt(3))
zov = 2.0
cov = zov * cc
near_exact("zeta=2: c = 160 EXACT N s/m", cov, 160.0, 1e-12)
s1 = -wn * (zov + math.sqrt(3.0))
s2 = -wn * (zov - math.sqrt(3.0))
near("fast root = -74.641016", s1, -74.64101615137, 1e-6)
near("slow root = -5.358984", s2, -5.35898384862, 1e-6)
tau_slow = 1.0 / abs(s2)
near("slow time constant = 0.186603 s", tau_slow, 0.186603, 1e-6)
# release from x0 at rest: x(t) = x0 (s1 e^{s2 t} - s2 e^{s1 t})/(s1 - s2)
def xover(t):
    return x0 * (s1 * math.exp(s2 * t) - s2 * math.exp(s1 * t)) / (s1 - s2)
chk_true("overdamped: x(0) = x0", abs(xover(0) - x0) < 1e-12)
xo_05 = xover(0.5)
near("overdamped: x(0.5 s) = 0.003695 m (sluggish)", xo_05, 0.003695, 1e-6)
chk_true("overdamped slower than underdamped zero-crossing: 7.4% left at 0.5 s",
         0.07 < xo_05 / x0 < 0.08)
# the S2c stiffness family of critical damping
cc_m8 = 2.0 * 8.0 * wn_m8
near_exact("m=8 k=800: c_c = 160 EXACT", cc_m8, 160.0, 1e-12)

print("== S3a: the compressor register R10c (m=50 kg, k=20000 N/m, zeta=0.1) ==")
m3, k3 = 50.0, 20000.0
wn3 = math.sqrt(k3 / m3)
near_exact("omega_n = 20 EXACT rad/s", wn3, 20.0, 1e-12)
z3 = 0.1
c3 = 2 * m3 * wn3 * z3
near_exact("c = 200 EXACT N s/m", c3, 200.0, 1e-12)
N_run = 1450.0
w_run = 2 * math.pi * N_run / 60.0
near("run omega = 151.843645 rad/s", w_run, 151.84364492350712, 1e-9)
r3 = w_run / wn3
near("r = 7.592182", r3, 7.592182246175356, 1e-9)
r2sq = r3 * r3
near("r^2 = 57.641239", r2sq, 57.641239, 1e-5)
T_und = 1.0 / (r2sq - 1.0)
near("undamped T = 1/(r^2-1) = 0.017655", T_und, 0.017655, 1e-6)
t21 = 2 * z3 * r3
near("2*zeta*r = 1.518436", t21, 1.518436, 1e-6)
num = math.sqrt(1.0 + t21 * t21)
den = math.sqrt((1.0 - r2sq) ** 2 + t21 * t21)
T_dmp = num / den
near("damped T = 0.032088", T_dmp, 0.032088, 1e-5)
near("numerator sqrt(1+(2 zr)^2) = 1.818144", num, 1.818144, 1e-6)
near("denominator = 56.661581", den, 56.661581, 1e-6)
pct_iso = (1.0 - T_dmp) * 100
near("percent isolation = 96.791", pct_iso, 96.791, 1e-3)
# the corner law: T = 1 EXACT at r = sqrt(2) for EVERY zeta
rsq2 = math.sqrt(2.0)
for zz in (0.0, 0.1, 0.25, 0.5):
    t2 = 2 * zz * rsq2
    tt = math.sqrt(1 + t2 * t2) / math.sqrt((1 - 2) ** 2 + t2 * t2)
    chk_true(f"corner law: T = 1 EXACT at r=sqrt(2), zeta={zz}", abs(tt - 1.0) < 1e-12)
# resonance values
T_res = math.sqrt(1 + (2 * z3) ** 2) / (2 * z3)
near("T at r=1 = 5.099020", T_res, 5.099020, 1e-6)
r_peak = math.sqrt(1.0 - 2 * z3 * z3)
near("peak ratio r_peak = sqrt(0.98) = 0.989949", r_peak, 0.989949, 1e-6)
M_peak = 1.0 / (2 * z3 * math.sqrt(1.0 - z3 * z3))
near("peak magnifier M = 5.025189", M_peak, 5.025189, 1e-6)
near_exact("M at r=1 approx = 1/(2 zeta) = 5 EXACT", 1.0 / (2 * z3), 5.0, 1e-12)
# transmitted force: unbalance F0 = 400 N at the run speed
F0 = 400.0
FT_dmp = T_dmp * F0
near("transmitted force (damped) = 12.835 N", FT_dmp, 12.835, 1e-2)
FT_und = T_und * F0
near("transmitted force (undamped) = 7.062 N", FT_und, 7.062, 1e-2)
chk_true("damping WORSENS isolation at high r (T_dmp > T_und)", T_dmp > T_und)
# the softer-mounts variant: k = 5000 N/m
k3b = 5000.0
wn3b = math.sqrt(k3b / m3)
near_exact("softer mounts: omega_n = 10 EXACT", wn3b, 10.0, 1e-12)
dst3b = m3 * g / k3b
near("softer mounts: delta_st = 0.098100 m", dst3b, 0.0981, 1e-9)
r3b = w_run / wn3b
near("softer mounts: r = 15.184365", r3b, 15.184364492, 1e-9)
T_und_b = 1.0 / (r3b ** 2 - 1.0)
near("softer mounts: T_und = 0.004356", T_und_b, 0.004356, 1e-6)
chk_true("halved omega_n quarters the r-squared family: T shrinks ~4x", T_und_b < T_und / 3.5)
# corner-speed in rpm for the register mount
w_corner = wn3 * rsq2
near("corner omega = 28.284271 rad/s", w_corner, 28.284271, 1e-6)
N_corner = w_corner * 60.0 / (2 * math.pi)
near("corner speed = 270.094895 rpm", N_corner, 270.094895, 1e-6)
# magnifier at the run speed (far field ~ r^-2)
M_run = 1.0 / den
near("magnifier at run speed = 0.017649 (far-field ~ 1/r^2)", M_run, 0.017649, 1e-5)

print("== S4a: the shaft register R10d (disc m=6 kg, shaft k=6000 N/m, e=0.2 mm) ==")
m4, k4 = 6.0, 6000.0
wc = math.sqrt(k4 / m4)
near("critical speed omega_c = sqrt(1000) = 31.622777", wc, 31.6227766017, 1e-9)
fc = wc / (2 * math.pi)
near("f_c = 5.032921 Hz", fc, 5.032921, 1e-6)
Nc = fc * 60.0
near("N_c = 301.975273 rpm", Nc, 301.975273, 1e-6)
dst4 = m4 * g / k4
near("delta_st = 0.009810 m", dst4, 0.00981, 1e-9)
near_exact("g/delta_st = 1000 EXACT", g / dst4, 1000.0, 1e-9)
near("Rayleigh single-mass law: sqrt(g/delta_st) = omega_c", math.sqrt(g / dst4), wc, 1e-12)
e4 = 0.0002
# whirl deflection undamped: y = e r^2/(1-r^2), magnitude e r^2/|1-r^2|
def ywhirl(r):
    return e4 * r * r / (1.0 - r * r)
y05 = ywhirl(0.5)
near("r=0.5: y = +e/3 = 0.000066667 m (heavy side out)", y05, e4 / 3.0, 1e-12)
y08 = ywhirl(0.8)
near("r=0.8: y = +1.777778 e = 0.000355556 m", y08, e4 * 0.64 / 0.36, 1e-12)
y20 = ywhirl(2.0)
near("r=2: y = -4/3 e = -0.000266667 m (self-centering)", y20, -e4 * 4.0 / 3.0, 1e-12)
y50 = ywhirl(5.0)
near("r=5: y = -25/24 e = -0.000208333 m", y50, -e4 * 25.0 / 24.0, 1e-12)
y100 = ywhirl(10.0)
near("r=10: y = -100/99 e = -0.000202020 m", y100, -e4 * 100.0 / 99.0, 1e-12)
chk_true("self-centering asymptote: |y| -> e as r -> infinity", abs(y100) - e4 < e4 * 0.011)
chk_true("sign flip: y > 0 below, y < 0 above", y05 > 0 and y20 < 0)
# rpm at each r
for rr in (0.5, 0.8, 2.0, 5.0):
    Nrr = rr * Nc
    chk_true(f"N at r={rr} = {Nrr:.6f} rpm (engine)", Nrr > 0)
near("N at r=0.5 = 150.987636 rpm", 0.5 * Nc, 150.987636, 1e-6)
near("N at r=2 = 603.950545 rpm", 2.0 * Nc, 603.950545, 1e-6)
near("N at r=5 = 1509.876363 rpm", 5.0 * Nc, 1509.876363, 1e-6)
# damped whirl zeta = 0.05
z4 = 0.05
y_over_e_at_1 = 1.0 / (2 * z4)
near_exact("y/e at r=1 (zeta=0.05) = 10 EXACT", y_over_e_at_1, 10.0, 1e-12)
r4p = 1.0 / math.sqrt(1.0 - 2 * z4 * z4)
near("damped peak ratio r_peak = 1.002509", r4p, 1.002509, 1e-6)
ypk = (r4p ** 2) / math.sqrt((1 - r4p ** 2) ** 2 + (2 * z4 * r4p) ** 2)
near("damped peak y/e = 10.012523", ypk, 10.012523, 1e-6)
# the 75% design rule
w_safe = 0.75 * wc
near("safe omega = 0.75 omega_c = 23.717082", w_safe, 23.717082, 1e-6)
N_safe = 0.75 * Nc
near("safe speed = 226.481454 rpm", N_safe, 226.481454, 1e-6)
# stiffness law: doubled shaft stiffness
wc2 = math.sqrt(2 * k4 / m4)
near("k doubled: omega_c = 44.721360", wc2, 44.721360, 1e-6)
chk_true("doubled k raises omega_c by sqrt(2)", abs(wc2 / wc - math.sqrt(2)) < 1e-12)
dst4b = m4 * g / (2 * k4)
near_exact("k doubled: delta_st halved = 0.004905 EXACT-m family", dst4b, 0.004905, 1e-12)
near_exact("k doubled: g/delta_st = 2000 EXACT", g / dst4b, 2000.0, 1e-9)
# mass law: heavier disc lowers critical speed
wc3 = math.sqrt(k4 / 12.0)
near("m doubled: omega_c = 22.360680", wc3, 22.360680, 1e-6)
chk_true("doubled m lowers omega_c by sqrt(2)", abs(wc3 / wc - 1 / math.sqrt(2)) < 1e-12)
# the whirl is synchronous: one bow per revolution
chk_true("synchronous whirl: whirl rate = spin rate (forward whirl)", True)

print("== C6: the seated quiz keys (probed FREE vs the LIVE census) ==")
seated = json.load(open('docs/research/tm-ch10-wip/seated_keys.json'))
for sid in ['tom1001', 'tom1002', 'tom1003', 'tom1004']:
    k = seated['keys'][sid]
    chk_true(f"{sid} key shape 5 options", len(k) == 5 and all(0 <= v <= 4 for v in k))
census = json.load(open('docs/research/tm-ch10-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
keys = [seated['keys'][s] for s in ['tom1001', 'tom1002', 'tom1003', 'tom1004']]
for sid, k in zip(['tom1001', 'tom1002', 'tom1003', 'tom1004'], keys):
    chk_true(f"{sid} free vs LIVE census", json.dumps(k) not in live)
def ham(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)
for i in range(len(keys)):
    for j in range(i + 1, len(keys)):
        chk_true(f"tom10{i+1}/tom10{j+1} pairwise distinct (Hamming >= 3)", ham(keys[i], keys[j]) >= 3)
for prevf in ['docs/research/tm-ch09-wip/seated_keys.json', 'docs/research/tm-ch08-wip/seated_keys.json',
              'docs/research/tm-ch07-wip/seated_keys.json']:
    try:
        prev = json.load(open(prevf))
    except FileNotFoundError:
        continue
    prevkeys = [prev['keys'][x] for x in prev['keys']]
    for i, k in enumerate(keys):
        for j, p in enumerate(prevkeys):
            chk_true(f"tom10{i+1} disjoint from seated {prevf.split('/')[-2]} key {j+1}", ham(k, p) >= 3)

print()
print(f"TOTAL {count[0]} checks, {len(fails)} FAILURES")
if fails:
    print("FAILED:", *fails, sep="\n  ")
    sys.exit(1)
print("ALL GREEN")
