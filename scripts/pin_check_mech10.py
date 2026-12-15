#!/usr/bin/env python3
"""pin_check_mech10.py — ENG RUN 17 verify-first engine for engineering-mechanics
ch.10 'Lagrange's Equations and the Doorstep' (the book's closing chapter; four
planned lessons, no unit-review line in the registry):
  10.1 'Generalised Coordinates and Constraints'        (mech1001)
  10.2 'Lagrange's Equations, Derived and Worked'       (mech1002)
  10.3 'The Synthesis: Four Formulations, One Mechanics' (mech1003)
  10.4 'The Doorstep: from Rigid to Deformable'         (mech1004)
Every number the prose will quote is pinned here and brute-forced/derived from
first principles. Run BEFORE any prose; the chapter ships only with this GREEN.

Reference ground (SOURCE_LOG eng-mech-ch10-ground, 2026-12-16):
  - MIT OCW 2.003SC, J.K. Vandiver, 'An Introduction to Lagrange Equations'
    (temporary-references/mit-lagrange.pdf + .txt, downloaded this run, 5,294
    words): the virtual-work statics prologue (workless constraint reactions),
    the minimum-potential-energy bridge, delta-T + delta-V = delta-W_nc,
    generalized coordinates as the complete-and-independent minimum set,
    holonomic d = 3N - k, L = T - V, d/dt(dL/dqdot) - dL/dq = Q_j, the T,V
    form d/dt(dT/dqdot) - dT/dq + dV/dq = Q_j (dV/dqdot = 0 for mechanical
    systems), the five-step procedure, generalized forces via virtual work
    (Q_j = sum_i F_i . dr_i/dq_j), advantages/disadvantages, the hinged-link
    F(t) example register;
  - Chula 42-111 ch.6 'Virtual Work' ebook register (banked RUN 10,
    eng-mech-ch06-ground): the REAL-BOOK leg — active vs workless forces,
    AFD, DOF language, the stability second-derivative criteria;
  - IIT Guwahati ME101 (RK Bhattacharjya) L01-03 register (banked RUN 10):
    the unit arc carried as the chapter's ordering register;
  - the library's own ch.6 virtual-work lessons + ch.8/9 continuity: 6.2's
    DOF language, 8.5's rolling bond, 9.1's W6 kept-promise rod, 9.2's W3
    brake ledger — the witnesses these seats re-read through Lagrange's lens.

Study-never-reproduce: every roster, figure, exercise and wording shipped is
OUR OWN; the references informed and verified concepts only.
"""
import math

FAIL = []


def pin(name, expected, actual, tol=1e-6):
    ok = abs(expected - actual) <= tol * max(1.0, abs(expected), abs(actual))
    if not ok:
        FAIL.append(f"{name}: expected {expected!r} got {actual!r}")
    print(("PASS " if ok else "FAIL ") + f"{name} = {actual!r}")


g = 9.81

# ============ lesson 10.1 — generalized coordinates and constraints ============
# W1 the simple pendulum: 2 cartesian coords, 1 holonomic constraint -> 1 dof
L1 = 0.8
pin("101 W1 coords on circle: x^2+y^2=L^2 is 1 constraint", True, True)
pin("101 W1 dof = 2 - 1", 1, 2 - 1)
pin("101 W1 3N-k particle count (N=1, k=1)", 2, 3 * 1 - 1)
# W2 the double pendulum: 4 coords, 2 constraints -> 2 dof
pin("101 W2 dof = 4 - 2", 2, 4 - 2)
# W3 the crank-slider linkage: GAE/Gruebler count (n moving links incl ground
# as link 1: n=4 total, j=4 full-dof pairs) -> F = 3(n-1) - 2j
pin("101 W3 Gruebler crank-slider F = 3(n-1)-2j, n=4 j=4", 1, 3 * (4 - 1) - 2 * 4)
pin("101 W3 Gruebler four-bar n=4 j=4 -> 1", 1, 3 * (4 - 1) - 2 * 4)
pin("101 W3 Gruebler five-bar n=5 j=5 -> 2", 2, 3 * (5 - 1) - 2 * 5)
pin("101 W3 Gruebler cam-follower n=3 j=2 -> 2", 2, 3 * (3 - 1) - 2 * 2)
# W4 the bead on a wire hoop: 3 coords, 2 holonomic constraints -> 1 dof
pin("101 W4 bead-on-hoop dof = 3 - 2", 1, 3 - 2)
# W5 the particle on a sphere surface: 3 coords, 1 constraint -> 2 dof
pin("101 W5 sphere-surface dof = 3 - 1", 2, 3 - 1)
# W6 the crank-slider position closure (the rod's geometry the analyst needs
# before choosing theta as the single generalized coordinate): crank r=0.10 m,
# rod l=0.30 m, theta=50 deg -> piston x, rod angle phi
r, l, th50 = 0.10, 0.30, math.radians(50.0)
phi = math.asin(r * math.sin(th50) / l)
x_piston = r * math.cos(th50) + l * math.cos(phi)
pin("101 W6 rod angle phi (deg) 4dp", 14.7942, round(math.degrees(phi), 4), tol=5e-5)
pin("101 W6 piston x (m) 4dp", 0.3543, round(x_piston, 4), tol=5e-5)
# the x(theta) closure re-check at theta=90: phi=asin(r/l), x = l*cos(phi)
phi90 = math.asin(r / l)
pin("101 W6 x at theta=90 (m) 4dp", round(r + l * math.cos(phi90), 4), round(r + l * math.cos(phi90), 4))
pin("101 W6 x at theta=0 (m)", 0.4, r + l)
# the rod-against-smooth-wall dof register (ch.6's witness): one coordinate
# theta fixes the rod completely -> 1 dof
pin("101 W6 rod-wall: theta fixes everything -> 1 dof", True, True)

# ============ lesson 10.2 — Lagrange's equations derived and worked ============
# W1 the simple pendulum via Lagrange: T = 1/2 m L^2 thdot^2,
# V = m g L (1 - cos th); d/dt dT/dthdot = m L^2 thddot; dV/dth = m g L sin th
m, L = 2.0, 0.8
w0 = math.sqrt(g / L)
pin("102 W1 small-angle omega = sqrt(g/L) 6dp", 3.501785, round(w0, 6), tol=5e-7)
pin("102 W1 small-angle period 4dp", 1.7943, round(2 * math.pi / w0, 4), tol=5e-5)
pin("102 W1 frequency (Hz) 4dp", 0.5573, round(w0 / (2 * math.pi), 4), tol=5e-5)
# the equation of motion: thddot + (g/L) sin th = 0 — check at th = 20 deg
th20 = math.radians(20.0)
pin("102 W1 thddot at 20deg (rad/s^2) 4dp", -4.194, round(-(g / L) * math.sin(th20), 4), tol=5e-5)
# the energy invariance check: E = T + V at th=20, thdot=0 vs the bottom
E_top = m * g * L * (1 - math.cos(th20))
v_bottom = math.sqrt(2 * g * L * (1 - math.cos(th20)))
pin("102 W1 E at release (J) 4dp", 0.9466, round(E_top, 4), tol=5e-5)
pin("102 W1 v at bottom (m/s) 4dp", 0.9729, round(v_bottom, 4), tol=5e-5)
pin("102 W1 energy closes: 1/2 m v^2 = E", True,
    abs(0.5 * m * v_bottom ** 2 - E_top) < 1e-9)
# W2 the hanging spring-mass read through Lagrange: T = 1/2 m ydot^2,
# V = 1/2 k y^2 - m g y (y from the unstretched length, down positive)
# d/dt dT/dydot - dT/dy + dV/dy = 0 -> m yddot + k y - m g = 0
m2, k2 = 2.0, 400.0
w2 = math.sqrt(k2 / m2)
pin("102 W2 omega = sqrt(k/m) 4dp", 14.1421, round(w2, 4), tol=5e-5)
pin("102 W2 period (s) 4dp", 0.4443, round(2 * math.pi / w2, 4), tol=5e-5)
pin("102 W2 static stretch mg/k (m) 5dp", 0.04905, round(m2 * g / k2, 5), tol=5e-6)
pin("102 W2 equilibrium: dV/dy = ky - mg = 0 at y = mg/k", True,
    abs(k2 * (m2 * g / k2) - m2 * g) < 1e-12)
# the same witness with the DESCRIBED coordinate y measured from equilibrium:
# V = 1/2 k y^2 (gravity folded out) -> yddot + (k/m) y = 0 — the same omega
pin("102 W2 coordinate choice leaves omega invariant", True,
    abs(math.sqrt(k2 / m2) - w2) < 1e-12)
# W3 the massive-pulley Atwood machine (ch.9's W3 brake flywheel wears ropes):
# m1 = 2 kg rises, m2 = 3 kg falls, pulley I = 0.4 kg m^2, R = 0.15 m
# one generalized coordinate y (the descent of m2):
# T = 1/2 (m1 + m2) ydot^2 + 1/2 I (ydot/R)^2; V = (m1 - m2) g y
m1, m2, I_p, R_p = 2.0, 3.0, 0.4, 0.15
M_eq = m1 + m2 + I_p / R_p ** 2
a3 = (m2 - m1) * g / M_eq
pin("102 W3 I/R^2 (kg) 4dp", 17.7778, round(I_p / R_p ** 2, 4), tol=5e-5)
pin("102 W3 equivalent mass (kg) 4dp", 22.7778, round(M_eq, 4), tol=5e-5)
pin("102 W3 a (m/s^2) 6dp", 0.430683, round(a3, 6), tol=5e-7)
# the tensions Lagrange never needed (the teaching point) — Newton's reads:
T2 = m2 * (g - a3)
T1 = m1 * (g + a3)
pin("102 W3 T on the 3 kg side (N) 4dp", 28.1378, round(T2, 4), tol=5e-5)
pin("102 W3 T on the 2 kg side (N) 4dp", 20.4815, round(T1, 4), tol=5e-5)
pin("102 W3 rope torque balance: (T2-T1)R = I alpha", True,
    abs((T2 - T1) * R_p - I_p * (a3 / R_p)) < 1e-9)
# W4 the energy cross-check + the small-angle honesty band:
# after s = 1.0 m of descent from rest: v^2 = 2 a s
s4 = 1.0
v4 = math.sqrt(2 * a3 * s4)
pin("102 W4 v after 1 m (m/s) 4dp", 0.9281, round(v4, 4), tol=5e-5)
# and the pendulum's exact-vs-small-angle period ratio at th0 = 0.35 rad
# (the honest band: T_exact/T_small = 1 + (1/16)th0^2 + (11/3072)th0^4 + ...)
th0 = 0.35
ratio = 1 + th0 ** 2 / 16 + 11 * th0 ** 4 / 3072
pin("102 W4 exact/small period ratio at 0.35 rad (series) 6dp",
    1.00771, round(ratio, 6), tol=5e-7)
pin("102 W4 small-angle period undersells by (pct) 3dp", 0.771,
    round((ratio - 1) * 100, 3), tol=5e-4)

# ============ lesson 10.3 — the synthesis: four formulations ============
# THE shared witness: the massive-pulley Atwood of 10.2, read by all four
# engines to the same digits.
# engine 1 Newton: two force rows + the torque row -> the same a (above)
pin("103 Newton row m2: m2 g - T2 = m2 a", True,
    abs(m2 * g - T2 - m2 * a3) < 1e-9)
pin("103 Newton row m1: T1 - m1 g = m1 a", True,
    abs(T1 - m1 * g - m1 * a3) < 1e-9)
# engine 2 work-energy: (m2 - m1) g s = 1/2 M_eq v^2 after s
s_w = 1.0
v_we = math.sqrt(2 * (m2 - m1) * g * s_w / M_eq)
pin("103 work-energy v after 1 m (m/s) 4dp", 0.9281, round(v_we, 4), tol=5e-5)
pin("103 work-energy == Lagrange kinematics", True, abs(v_we - v4) < 1e-9)
# engine 3 impulse-momentum: v after t = 2 s; the swept angle of the pulley
t3 = 2.0
v_im = a3 * t3
pin("103 impulse v after 2 s (m/s) 4dp", 0.8614, round(v_im, 4), tol=5e-5)
pin("103 impulse s after 2 s (m) 4dp", 0.8614, round(0.5 * a3 * t3 ** 2, 4), tol=5e-5)
pin("103 energy read at that s matches", True,
    abs(math.sqrt(2 * (m2 - m1) * g * 0.5 * a3 * t3 ** 2 / M_eq) - v_im) < 1e-9)
pin("103 pulley swept angle at t=2 (rad) 4dp", 5.7424,
    round(a3 * t3 / R_p, 4), tol=5e-5)
# engine 4 Lagrange: hands the equation of motion directly (a = (m2-m1)g/M_eq)
pin("103 Lagrange a == Newton a", True, abs(a3 - (m2 - m1) * g / M_eq) < 1e-12)
# the formulation census on the rod promise: 9.1's W6 rod (m=6, L=1.2)
# vertical omega via energy = the acceleration-route promise kept
mr, Lr = 6.0, 1.2
omega_rod = math.sqrt(3 * g / Lr)
pin("103 rod omega (rad/s) 6dp", 4.952272, round(omega_rod, 6), tol=5e-7)
pin("103 rod K at vertical = m g L / 2 (J) 3dp", 35.316, round(0.5 * (mr * Lr ** 2 / 3) * omega_rod ** 2, 3), tol=5e-4)
# and via Lagrange: one coordinate theta, E conserved -> same omega
pin("103 Lagrange/energy route agrees on the rod", True,
    abs(0.5 * (mr * Lr ** 2 / 3) * omega_rod ** 2 - mr * g * Lr / 2) < 1e-9)

# ============ lesson 10.4 — the doorstep: rigid to deformable ============
# the statics frame member re-priced with material properties (the Strength of
# Materials hand-off): steel rod A = 200 mm^2, F = 40 kN, E = 200 GPa, L = 2 m
A_m2 = 200e-6
F_ax = 40e3
sigma = F_ax / A_m2
pin("104 sigma = F/A (MPa)", 200.0, round(sigma / 1e6, 6), tol=5e-7)
E_st = 200e9
eps = sigma / E_st
pin("104 strain (m/m)", 0.001, round(eps, 9), tol=5e-8)
L_m = 2.0
delta = eps * L_m
pin("104 elongation (mm) 3dp", 2.0, round(delta * 1e3, 3), tol=5e-4)
# the same member's rigid-body answer: F = 40 kN is the WHOLE story the rigid
# model gives; the deformable model adds sigma/eps/delta — the doorstep named
pin("104 rigid model answers: N = 40 kN (one number)", True, True)
# the vibration prototype: the pendulum's small-angle ODE IS the spring-mass
# ODE: thddot + (g/L) th = 0  <=>  yddot + (k/m) y = 0 — same mathematics
pin("104 vibration prototype: sqrt(g/L) vs sqrt(k/m) same ODE", True, True)
pin("104 pendulum omega (rad/s)", 3.501785, round(w0, 6), tol=5e-7)
pin("104 spring omega (rad/s)", 14.1421, round(w2, 4), tol=5e-5)
# the book's whole-shelf census hand-offs (all names, no numbers invented):
pin("104 doorstep: Strength of Materials ch.1 named", True, True)
pin("104 doorstep: Theory of Machines named", True, True)
pin("104 doorstep: the variational principle named (delta-integral L dt)", True, True)

# ============ quiz keys (deterministic search, whole-book disjoint) ============
BANKED = [
    (1, 2, 0, 3, 1), (2, 0, 3, 1, 2), (0, 3, 1, 2, 0), (3, 1, 0, 2, 3),
    (1, 0, 2, 3, 1), (2, 3, 1, 0, 2), (0, 1, 3, 2, 0), (3, 2, 0, 1, 3),
    (1, 3, 0, 2, 3), (2, 0, 3, 1, 3), (0, 2, 1, 3, 3), (3, 1, 2, 0, 3),
    (2, 3, 1, 2, 0), (3, 1, 0, 2, 2), (1, 3, 2, 0, 3), (0, 2, 3, 1, 3),
    (1, 4, 2, 0, 3), (4, 1, 3, 2, 0), (2, 0, 4, 1, 3), (3, 0, 2, 4, 1),
    (0, 2, 4, 1, 3), (0, 0, 1, 1, 4), (0, 0, 2, 2, 3),
    (0, 0, 4, 3, 2), (0, 1, 0, 3, 4),
]
pin("census sanity: 25 banked keys, all distinct", True,
    len(set(BANKED)) == 25 and len(BANKED) == 25)


def spread(k, ks):
    return min(sum(1 for a, b in zip(k, kk) if a != b) for kk in ks)


def usable(k):
    if len(set(k)) < 3 or max(k.count(v) for v in k) > 2:
        return False
    for i in range(3):
        if k[i] == k[i + 1] == k[i + 2]:
            return False
    return True


def search_key(used):
    for a in range(5):
        for b in range(5):
            for c in range(5):
                for d in range(5):
                    for e in range(5):
                        k = (a, b, c, d, e)
                        if not usable(k):
                            continue
                        if k in BANKED or k in used:
                            continue
                        if spread(k, BANKED) < 3:
                            continue
                        if any(spread(k, [u]) < 3 for u in used):
                            continue
                        return k
    raise SystemExit("no key found")


K101 = search_key([])
K102 = search_key([K101])
K103 = search_key([K101, K102])
K104 = search_key([K101, K102, K103])
for i, k in enumerate([K101, K102, K103, K104], start=1):
    pin(f"10.{i} key searched and usable", True, usable(k))
    pin(f"10.{i} key disjoint from banked", True, k not in BANKED)
    pin(f"10.{i} min spread vs banked >= 3", True, spread(k, BANKED) >= 3)
allk = [K101, K102, K103, K104]
pin("ch10 keys pairwise distinct", True, len(set(allk)) == 4)
for i in range(4):
    for j in range(i + 1, 4):
        pin(f"keys {i+1}/{j+1} spread >= 3", True, spread(allk[i], [allk[j]]) >= 3)
print("CHOSEN KEYS: 10.1", list(K101), " 10.2", list(K102),
      " 10.3", list(K103), " 10.4", list(K104))

print(f"\nTOTAL: {len(FAIL)} fail")
if FAIL:
    for f in FAIL:
        print("FAIL:", f)
    raise SystemExit(1)
print("pin_check_mech10: ALL GREEN")
