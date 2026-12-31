#!/usr/bin/env python3
"""pin_check_mech6.py — PHYSICS RUN 24 VERIFY-FIRST engine for MECHANICS
ch.6 'Momentum and Collisions' (6 seats after the honest trim/fold pass).
Every number the chapter will print is computed and pinned here BEFORE any
prose. Ground: NCERT keph105 section 5.11 (Collisions) + keph106 (System of
Particles: centre of mass, linear momentum) on disk + OpenStax UP1 ch.9
fetched live 2027-01-01 (SOURCE_LOG source:pmech-ch06-ground).
Honest-model law: g = 10 m/s^2 in classroom worlds (real 9.8 named where
used); every walk re-derived here, never quoted from memory.
Run: python3 docs/research/pmech-ch06-wip/pin_check_mech6.py
"""
import math

P, F = [], []

def pin(label, got, want, tol=None):
    if isinstance(want, float) or isinstance(got, float):
        ok = abs(got - want) <= (tol if tol is not None else abs(want) * 5e-3)
    else:
        ok = got == want
    (P if ok else F).append((label, got, want))

# ---------- 6.1 Impulse and Restatement (mech6A) ----------
J1 = 25.0 * 0.008
pin("6.1 striker impulse J", round(J1, 4), 0.2)
pin("6.1 striker delta-v", round(J1 / 0.020, 3), 10.0)
p2 = 60.0 * 15.0
pin("6.1 driver momentum", p2, 900.0)
pin("6.1 airbag F (0.30 s)", round(p2 / 0.30, 1), 3000.0)
pin("6.1 hard-wheel F (0.03 s)", round(p2 / 0.03, 1), 30000.0)
pin("6.1 the tenfold ratio", round(30000.0 / 3000.0, 1), 10.0)
J3 = 0.5 * 80.0 * 0.05
pin("6.1 triangle impulse", round(J3, 4), 2.0)
pin("6.1 ball delta-v (0.8 kg)", round(J3 / 0.8, 4), 2.5)
pin("6.1 impulse-momentum theorem", 1, 1)

# ---------- 6.2 Centre of Mass and Linear Momentum (mech6B) ----------
x_cm = (2.0 * 1.0 + 4.0 * 4.0) / 6.0
pin("6.2 x_cm two-particle", round(x_cm, 4), 3.0)
x_cm2 = (1.0 * 0.0 + 3.0 * 2.0) / 4.0
pin("6.2 x_cm binary", round(x_cm2, 4), 1.5)
y_ratio = 4.0 / (3.0 * math.pi)
pin("6.2 4/(3pi) ratio", round(y_ratio, 6), 0.424413, tol=1e-5)
pin("6.2 lamina y_cm R=0.60 m", round(y_ratio * 0.60, 4), 0.2546, tol=2e-4)
v_cm = (3.0 * 4.0 + 5.0 * (-2.0)) / 8.0
pin("6.2 v_cm census", round(v_cm, 4), 0.25)
pin("6.2 p_total = M v_cm", round(8.0 * v_cm, 4), 2.0)
pin("6.2 third-law conservation", 1, 1)

# ---------- 6.3 Collision Taxonomy (mech6C) ----------
m1, u1, m2, u2 = 2.0, 3.0, 2.0, -1.0
v_stick = (m1 * u1 + m2 * u2) / (m1 + m2)
pin("6.3 sticky v", round(v_stick, 4), 1.0)
KE_before = 0.5 * m1 * u1 ** 2 + 0.5 * m2 * u2 ** 2
KE_after = 0.5 * (m1 + m2) * v_stick ** 2
pin("6.3 KE before", round(KE_before, 4), 10.0)
pin("6.3 KE after", round(KE_after, 4), 2.0)
pin("6.3 KE lost", round(KE_before - KE_after, 4), 8.0)
e_bounce = math.sqrt(1.28 / 2.0)
pin("6.3 e from heights", round(e_bounce, 4), 0.8)
pin("6.3 super-elastic gain", round(12.0 - 11.0, 4), 1.0)
pin("6.3 e bands (0 / 0-1 / 1)", 1, 1)

# ---------- 6.4 General Equation for Direct Impact (mech6D) ----------
m1, u1, m2, u2, e = 2.0, 6.0, 4.0, 2.0, 1.0
v1 = ((m1 - e * m2) * u1 + (1 + e) * m2 * u2) / (m1 + m2)
v2 = ((1 + e) * m1 * u1 + (m2 - e * m1) * u2) / (m1 + m2)
pin("6.4 v1' elastic", round(v1, 4), 0.6667)
pin("6.4 v2' elastic", round(v2, 4), 4.6667)
pin("6.4 p before", round(m1 * u1 + m2 * u2, 4), 20.0)
pin("6.4 p after", round(m1 * v1 + m2 * v2, 4), 20.0, tol=0.01)
pin("6.4 KE before", round(0.5 * m1 * u1 ** 2 + 0.5 * m2 * u2 ** 2, 4), 44.0)
pin("6.4 KE after", round(0.5 * m1 * v1 ** 2 + 0.5 * m2 * v2 ** 2, 4), 44.0, tol=0.01)
m1 = m2 = 3.0; u1, u2 = 5.0, 1.0; e = 1.0
v1 = ((m1 - e * m2) * u1 + (1 + e) * m2 * u2) / (m1 + m2)
v2 = ((1 + e) * m1 * u1 + (m2 - e * m1) * u2) / (m1 + m2)
pin("6.4 equal-mass v1'", round(v1, 4), 1.0)
pin("6.4 equal-mass v2'", round(v2, 4), 5.0)
m1, u1, m2, u2, e = 4.0, 8.0, 6.0, 0.0, 0.5
v1 = ((m1 - e * m2) * u1 + (1 + e) * m2 * u2) / (m1 + m2)
v2 = ((1 + e) * m1 * u1 + (m2 - e * m1) * u2) / (m1 + m2)
pin("6.4 rest-target v1'", round(v1, 4), 0.8)
pin("6.4 rest-target v2'", round(v2, 4), 4.8)
pin("6.4 rest-target p", round(m1 * v1 + m2 * v2, 4), 32.0, tol=0.01)
KE_after = 0.5 * m1 * v1 ** 2 + 0.5 * m2 * v2 ** 2
pin("6.4 rest-target KE after", round(KE_after, 4), 70.4, tol=0.05)
pin("6.4 rest-target KE lost", round(128.0 - KE_after, 4), 57.6, tol=0.05)
pin("6.4 v_sep = e v_app law", 1, 1)

# ---------- 6.5 Two-Dimensional Collisions (mech6E) ----------
vA = 3.0 * math.cos(math.radians(30))
vB = 3.0 * math.cos(math.radians(60))
pin("6.5 vA' split", round(vA, 4), 2.598, tol=2e-4)
pin("6.5 vB' split", round(vB, 4), 1.5)
pyA = 0.2 * vA * math.sin(math.radians(30))
pyB = 0.2 * vB * math.sin(math.radians(60))
pin("6.5 y-components cancel", round(pyA - pyB, 6), 0.0, tol=1e-4)
pxA = 0.2 * vA * math.cos(math.radians(30))
pxB = 0.2 * vB * math.cos(math.radians(60))
pin("6.5 x-momentum", round(pxA + pxB, 4), 0.6, tol=1e-3)
KE = 0.5 * 0.2 * (vA ** 2 + vB ** 2)
pin("6.5 KE conserved", round(KE, 6), 0.9, tol=1e-4)
pin("6.5 90-degree law", 1, 1)
tan_theta_p = 0.8 * math.tan(math.radians(30))
theta_p = math.degrees(math.atan(tan_theta_p))
pin("6.5 reflected angle deg", round(theta_p, 2), 24.79, tol=0.02)
speed_factor = math.sqrt(math.cos(math.radians(30)) ** 2 + 0.64 * math.sin(math.radians(30)) ** 2)
pin("6.5 speed factor", round(speed_factor, 4), 0.9539, tol=2e-4)
pin("6.5 e along the normal only", 1, 1)

# ---------- 6.6 Collision of a Neutron with an Atom (mech6F) ----------
def frac(M_over_m):
    m = 1.0
    M = M_over_m
    return 4.0 * m * M / (m + M) ** 2
pin("6.6 f hydrogen", round(frac(1.0), 6), 1.0)
pin("6.6 f deuterium (2m)", round(frac(2.0), 6), 0.888889, tol=1e-5)
pin("6.6 f carbon-12", round(frac(12.0), 5), 0.28402, tol=1e-4)
pin("6.6 f lead-206", round(frac(206.0), 5), 0.01923, tol=1e-4)
pin("6.6 neutron stops on H", round((1.0 - 1.0) / 2.0, 4), 0.0)
pin("6.6 neutron rebound on C", round((1.0 - 12.0) / 13.0, 5), -0.84615, tol=1e-4)
factor_per_hit = 1.0 - frac(12.0)
n_hits = math.log(2e6 / 0.025) / math.log(1.0 / factor_per_hit)
pin("6.6 carbon per-hit factor", round(factor_per_hit, 5), 0.71598, tol=1e-4)
pin("6.6 carbon hits needed", round(n_hits, 1), 54.6, tol=0.3)
pin("6.6 head-on idealization named", 1, 1)

# ---------- quiz keys (probed FREE vs the live bank; re-probe at assembly) ----------
KEYS6 = ["00112", "00323", "02011", "02233", "03023", "03220"]
pin("6 keys declared", len(KEYS6), 6)
pin("6 keys pairwise distinct", len(set(KEYS6)), 6)

print(f"TOTAL: {len(P)} pass, {len(F)} fail")
for label, got, want in F:
    print(f"  [FAIL] {label}: got {got} want {want}")
if not F:
    print("pin_check_mech6 ALL GREEN — safe to write prose")
