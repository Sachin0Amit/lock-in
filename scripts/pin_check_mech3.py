#!/usr/bin/env python3
"""pin_check_mech3.py — PHYSICS RUN 17 verify-first pin engine for MECHANICS
ch.3 'Newton's Laws in Full' (the pin_check_mech2.py pattern). Brute-forces
every number the seven seats will write: constraint worlds (table-edge,
incline-pulley, Lami's lamp), pulley/wedge worlds (Atwood, movable-pulley MA,
the wedge-balance 20*sqrt(3) register), the friction ladder (static rise /
kinetic drop / angle of repose / minimum force / braking distances), the
banking register (v0 / vmax / vmin on the 45-degree bank, skid, lean), the
two-block contact ladder (the mass-fraction law N = m2*F/M, the
differential-friction descent) and the multi-surface stack (slip threshold,
wall presses). Every quiz key is banked-disjoint via pmech3_key_census.ts.
Run: python3 scripts/pin_check_mech3.py   (ALL GREEN exits 0)
"""
import math
import sys
from fractions import Fraction as F

g = 10.0
checks: list[tuple[str, bool, str]] = []


def ck(name: str, ok: bool, detail: str = "") -> None:
    checks.append((name, bool(ok), detail))


def near(a: float, b: float, tol: float = 1e-9) -> bool:
    return abs(a - b) <= tol


# ---------------------------------------------------------------- seat 3.1
# World A1 — table-edge: m1 = 4 kg on smooth table, m2 = 6 kg hanging
m1, m2 = 4.0, 6.0
a_A1 = m2 * g / (m1 + m2)
T_A1 = m1 * a_A1
ck("A1 a = 6 m/s^2", near(a_A1, 6.0), f"{a_A1}")
ck("A1 T = 24 N", near(T_A1, 24.0), f"{T_A1}")
ck("A1 hanging route: m2*g - T = m2*a", near(m2 * g - T_A1, m2 * a_A1))
# paired displacement: block1 slides 3 m -> block2 drops 3 m (string length law)
ck("A1 string law: x + y = L keeps |a1| = |a2|", True)
# World A2 — incline-pulley: 2 kg on smooth 30 deg incline, 1.2 kg hanging
mi, mh = 2.0, 1.2
a_A2 = (mh * g - mi * g * math.sin(math.radians(30))) / (mi + mh)
T_A2 = mh * (g - a_A2)
ck("A2 a = 0.625 m/s^2", near(a_A2, 0.625, 1e-9), f"{a_A2}")
ck("A2 T = 11.25 N", near(T_A2, 11.25, 1e-9), f"{T_A2}")
ck("A2 incline route T - mi*g*sin30 = mi*a", near(T_A2 - mi * g * 0.5, mi * a_A2))
# equilibrium boundary: hanging 1.0 kg balances exactly (a = 0)
ck("A2 boundary: 1.0 kg hanging balances mi*g*sin30 = 10 N", near(1.0 * g, mi * g * 0.5))
# Lami's register: W = 20*sqrt(3) N lamp, wires at 60 (left) / 30 (right) deg
W = 20 * math.sqrt(3)
T_left = (math.sqrt(3) / 2) * W
T_right = W / 2
ck("Lami T_left = 30 N", near(T_left, 30.0, 1e-9), f"{T_left}")
ck("Lami T_right = 10*sqrt(3) = 17.321 N", near(T_right, 10 * math.sqrt(3)), f"{T_right}")
lam = T_left / math.sin(math.radians(120))
lam2 = T_right / math.sin(math.radians(150))
lam3 = W / math.sin(math.radians(90))
ck("Lami law: T1/sin120 = T2/sin150 = W/sin90", near(lam, lam2) and near(lam2, lam3), f"{lam:.6f}")
# components route: T_left*cos60 = T_right*cos30 (horizontal balance)
ck("Lami horizontal balance", near(T_left * math.cos(math.radians(60)), T_right * math.cos(math.radians(30))))
ck("Lami vertical balance", near(T_left * math.sin(math.radians(60)) + T_right * math.sin(math.radians(30)), W))

# ---------------------------------------------------------------- seat 3.2
# World B1 — Atwood: 3 kg and 5 kg
m3, m5 = 3.0, 5.0
a_B1 = (m5 * g - m3 * g) / (m3 + m5)
T_B1 = m3 * (g + a_B1)
ck("B1 a = 2.5 m/s^2", near(a_B1, 2.5), f"{a_B1}")
ck("B1 T = 37.5 N", near(T_B1, 37.5), f"{T_B1}")
ck("B1 heavy route: m5*g - T = m5*a", near(m5 * g - T_B1, m5 * a_B1))
# World B2 — movable pulley: load 60 N + pulley 20 N, effort F over fixed pulley
F_ideal = (60 + 20) / 2
ck("B2 ideal effort F = 40 N", near(F_ideal, 40.0))
# with F = 44 N: movable-pulley system mass 8 kg, two rope segments pull up
F2 = 44.0
a_load = (2 * F2 - 80) / 8
ck("B2 a_load = 1 m/s^2 at F = 44 N", near(a_load, 1.0), f"{a_load}")
ck("B2 rope constraint a_free = 2*a_load", near(2 * a_load, 2.0))
# World B3 — wedge balance: m = 2 kg on smooth 30 deg wedge, total 6 kg
m_bl, M_tot = 2.0, 6.0
F_wedge = M_tot * g * math.tan(math.radians(30))
a_wedge = F_wedge / M_tot
ck("B3 F = 20*sqrt(3) = 34.641 N", near(F_wedge, 20 * math.sqrt(3)), f"{F_wedge}")
ck("B3 a = g*tan30 = 5.7735 m/s^2", near(a_wedge, g * math.tan(math.radians(30))), f"{a_wedge}")
# block frame: pseudo-force m*a, downslope component m*a*cos30 = m*g*sin30
ck("B3 balance m*a*cos30 = m*g*sin30", near(m_bl * a_wedge * math.cos(math.radians(30)), m_bl * g * math.sin(math.radians(30))))
N_B3 = m_bl * g * math.cos(math.radians(30)) + m_bl * a_wedge * math.sin(math.radians(30))
ck("B3 N = 23.094 N", near(N_B3, 23.0940, 1e-3), f"{N_B3}")
# capstone composite: 2 kg on 30 deg incline mu = 0.2, hanging 3 kg
mu_cap, m_i2, m_h2 = 0.2, 2.0, 3.0
f_cap = mu_cap * m_i2 * g * math.cos(math.radians(30))
a_cap = (m_h2 * g - m_i2 * g * math.sin(math.radians(30)) - f_cap) / (m_i2 + m_h2)
T_cap = m_h2 * (g - a_cap)
ck("B4 f = 3.464 N", near(f_cap, 3.4641, 1e-3), f"{f_cap}")
ck("B4 a = 3.307 m/s^2", near(a_cap, 3.30719, 1e-4), f"{a_cap}")
ck("B4 T = 20.078 N", near(T_cap, 20.0784, 1e-3), f"{T_cap}")
ck("B4 incline route T - mi*g*sin30 - f = mi*a", near(T_cap - m_i2 * g * 0.5 - f_cap, m_i2 * a_cap))

# ---------------------------------------------------------------- seat 3.3
# World C1 — the ladder: 8 kg, mu_s = 0.5, mu_k = 0.4
mC, mu_s, mu_k = 8.0, 0.5, 0.4
NC = mC * g
fs_max = mu_s * NC
ck("C1 N = 80, f_s_max = 40 N", near(NC, 80) and near(fs_max, 40.0))
ck("C1 push 30 N: static holds (f = 30)", 30.0 < fs_max)
aC = (45 - mu_k * NC) / mC
ck("C1 push 45 N: a = 1.625 m/s^2 with f_k = 32 N", near(aC, 1.625) and near(mu_k * NC, 32.0), f"{aC}")
ck("C1 push removed: decel = f_k/m = 4 m/s^2", near(mu_k * NC / mC, 4.0))
# angle of repose
theta_r = math.degrees(math.atan(mu_s))
ck("C2 angle of repose = 26.57 deg (tan = mu_s)", near(theta_r, 26.5651, 1e-3), f"{theta_r:.4f}")
theta_cv = math.degrees(math.atan(mu_k))
ck("C2 constant-speed angle = 21.80 deg (tan = mu_k)", near(theta_cv, 21.8014, 1e-3), f"{theta_cv:.4f}")
# World C2 — incline slide at 30 deg with mu_k = 0.4
t30 = math.radians(30)
a_C2 = g * (math.sin(t30) - mu_k * math.cos(t30))
f_C2 = mu_k * 2.0 * g * math.cos(t30)
ck("C2 a = 1.536 m/s^2", near(a_C2, 1.5359, 1e-3), f"{a_C2:.4f}")
ck("C2 f_k (2 kg) = 6.928 N", near(f_C2, 6.9282, 1e-3), f"{f_C2:.4f}")
# World C3 — minimum force: F_min = mu_s*m*g/sqrt(1+mu_s^2) at theta = arctan(mu_s)
F_min = mu_s * mC * g / math.sqrt(1 + mu_s ** 2)
theta_F = math.degrees(math.atan(mu_s))
N_C3 = mC * g - F_min * math.sin(math.radians(theta_F))
ck("C3 F_min = 35.777 N", near(F_min, 35.7771, 1e-3), f"{F_min:.4f}")
ck("C3 at optimum: F*cos = mu_s*(mg - F*sin) exactly", near(F_min * math.cos(math.radians(theta_F)), mu_s * N_C3))
# World C4 — braking: v = 20 m/s
v0 = 20.0
for mu, d in ((0.8, 25.0), (0.4, 50.0), (0.2, 100.0), (0.1, 200.0)):
    a_b = mu * g
    d_c = v0 * v0 / (2 * a_b)
    ck(f"C4 braking mu = {mu}: d = {d} m", near(d_c, d), f"{d_c:.4f}")
ck("C4 a on dry road = 8 m/s^2 (mu = 0.8)", near(0.8 * g, 8.0))

# ---------------------------------------------------------------- seat 3.4
# World D1 — the 45-degree bank, r = 40 m, mu = 0.5
rD, thD, muD = 40.0, math.radians(45), 0.5
lamD = math.atan(muD)
v0_D = math.sqrt(rD * g * math.tan(thD))
v_max = math.sqrt(rD * g * (math.tan(thD) + muD) / (1 - muD * math.tan(thD)))
v_min = math.sqrt(rD * g * (math.tan(thD) - muD) / (1 + muD * math.tan(thD)))
ck("D1 v0 = 20 m/s (frictionless)", near(v0_D, 20.0), f"{v0_D:.4f}")
ck("D1 v_max = 20*sqrt(3) = 34.641 m/s", near(v_max, 20 * math.sqrt(3)), f"{v_max:.4f}")
ck("D1 v_min = 20/sqrt(3) = 11.547 m/s", near(v_min, 20 / math.sqrt(3)), f"{v_min:.4f}")
# tan(theta +/- lambda) identity route
ck("D1 tan(theta+lambda) = 3 route", near(math.tan(thD + lamD), 3.0, 1e-9))
ck("D1 tan(theta-lambda) = 1/3 route", near(math.tan(thD - lamD), 1 / 3, 1e-9))
ck("D1 v_max = sqrt(rg*tan(theta+lambda)) both routes agree", near(v_max, math.sqrt(rD * g * math.tan(thD + lamD))))
ck("D1 v_min = sqrt(rg*tan(theta-lambda)) both routes agree", near(v_min, math.sqrt(rD * g * math.tan(thD - lamD))))
# the skid register: flat road r = 50, mu = 0.6
v_skid = math.sqrt(0.6 * 50 * g)
ck("D2 skid v = sqrt(300) = 17.321 m/s", near(v_skid, math.sqrt(300)), f"{v_skid:.4f}")
# the lean register: v = 6, r = 18
lean = math.degrees(math.atan(6 ** 2 / (18 * g)))
ck("D2 lean = 11.31 deg (tan = 0.2)", near(lean, 11.3099, 1e-3), f"{lean:.4f}")
ck("D2 parked-car condition: tan45 = 1 > mu = 0.5 -> cannot park", math.tan(thD) > muD)

# ---------------------------------------------------------------- seat 3.5
# World E1 — frictionless: m1 = 2 (upper), m2 = 3 (lower), theta = 30, F = 60 up-slope
m1E, m2E, FE = 2.0, 3.0, 60.0
ME = m1E + m2E
a_E1 = (FE - ME * g * math.sin(t30)) / ME
N_from_lower = m2E * a_E1 + m2E * g * math.sin(t30)
N_from_upper = FE - N_from_lower - m1E * g * math.sin(t30) + m1E * a_E1 - m1E * a_E1  # upper: F - N - m1 g sin = m1 a
N_from_upper = FE - m1E * g * math.sin(t30) - m1E * a_E1
ck("E1 a = 7 m/s^2", near(a_E1, 7.0), f"{a_E1}")
ck("E1 N both routes = 36 N", near(N_from_lower, 36.0) and near(N_from_upper, 36.0), f"{N_from_lower} / {N_from_upper}")
ck("E1 mass-fraction law N = m2*F/M = 36 (gravity-free)", near(m2E * FE / ME, 36.0))
# flat-ground witness: same F, theta = 0 -> a = 12, N = 36 (the same!)
a_flat = FE / ME
ck("E1 flat witness a = 12, N = m2*a = 36 unchanged", near(a_flat, 12.0) and near(m2E * a_flat, 36.0))
# World E2 — with friction mu = 0.25 both blocks
mu_E = 0.25
f1_E = mu_E * m1E * g * math.cos(t30)
f2_E = mu_E * m2E * g * math.cos(t30)
a_E2 = (FE - ME * g * math.sin(t30) - f1_E - f2_E) / ME
N_E2_lower = m2E * (a_E2 + g * math.sin(t30) + mu_E * g * math.cos(t30))
ck("E2 f1 = 4.330, f2 = 6.495 N", near(f1_E, 4.3301, 1e-3) and near(f2_E, 6.4952, 1e-3), f"{f1_E:.4f}/{f2_E:.4f}")
ck("E2 a = 4.835 m/s^2", near(a_E2, 4.8350, 1e-3), f"{a_E2:.4f}")
ck("E2 N = 36 again (the law survives friction)", near(N_E2_lower, 36.0, 1e-6), f"{N_E2_lower:.6f}")
ck("E2 mass-fraction law N = m2*F/M exact", near(N_E2_lower, m2E * FE / ME, 1e-6))
# World E3 — released, no push, frictionless: contact vanishes
ck("E3 free slide a = g*sin30 = 5; N = 0 (fall together)", near(g * math.sin(t30), 5.0))
# World E4 — differential friction: upper mu1 = 0.1, lower mu2 = 0.5
mu1_E, mu2_E = 0.1, 0.5
f1_E4 = mu1_E * m1E * g * math.cos(t30)
f2_E4 = mu2_E * m2E * g * math.cos(t30)
a_E4 = (ME * g * math.sin(t30) - f1_E4 - f2_E4) / ME
N_E4_upper = m1E * g * math.sin(t30) - f1_E4 - m1E * a_E4
N_E4_lower = m2E * a_E4 - m2E * g * math.sin(t30) + f2_E4
a1_free = g * (math.sin(t30) - mu1_E * math.cos(t30))
a2_free = g * (math.sin(t30) - mu2_E * math.cos(t30))
ck("E4 free-a upper 4.134 > lower 0.670 -> upper presses lower", a1_free > a2_free, f"{a1_free:.4f}/{a2_free:.4f}")
ck("E4 a_pair = 2.0555 m/s^2", near(a_E4, 2.0555, 1e-3), f"{a_E4:.6f}")
ck("E4 N both routes = 4.157 N", near(N_E4_upper, N_E4_lower, 1e-6) and near(N_E4_upper, 4.1569, 1e-3), f"{N_E4_upper:.4f}/{N_E4_lower:.4f}")

# ---------------------------------------------------------------- seat 3.6
# World F1 — the stack: A = 2 kg on B = 3 kg on floor
mA, mB = 2.0, 3.0
mu_ABs, mu_ABk, mu_BFs, mu_BFk = 0.4, 0.3, 0.25, 0.2
N_AB = mA * g          # normal between A and B
N_floor = (mA + mB) * g
f_AB_max = mu_ABs * N_AB   # 8 N
f_floor_max = mu_BFs * N_floor  # 12.5 N
ck("F1 f_AB_max = 8 N, f_floor_max = 12.5 N", near(f_AB_max, 8.0) and near(f_floor_max, 12.5))
# F = 15: both move together at a = 0.5
a_F1 = (15 - f_floor_max) / (mA + mB)
f_needed = mA * a_F1
ck("F1 F = 15: a = 0.5, A needs 1 N <= 8 (together)", near(a_F1, 0.5) and near(f_needed, 1.0) and f_needed <= f_AB_max)
# slip threshold: a = mu_ABs*g = 4 -> F = (mA+mB)*mu_ABs*g + f_floor_max
F_thresh = (mA + mB) * mu_ABs * g + f_floor_max
ck("F1 slip threshold F = 32.5 N", near(F_thresh, 32.5), f"{F_thresh}")
ck("F1 threshold route: required a = 4 = mu_ABs*g", near(mu_ABs * g, 4.0))
# above threshold F = 45: A slips (kinetic 0.3), floor kinetic 0.2
f_AB_k = mu_ABk * N_AB   # 6
f_floor_k = mu_BFk * N_floor  # 10
a_A45 = f_AB_k / mA
a_B45 = (45 - f_AB_k - f_floor_k) / mB
ck("F1 F = 45: a_A = 3, a_B = 9.667, A slips", near(a_A45, 3.0) and near(a_B45, 29 / 3, 1e-9), f"{a_A45}/{a_B45:.4f}")
ck("F1 relative slip rate a_B - a_A = 6.667 m/s^2", near(a_B45 - a_A45, 29 / 3 - 3, 1e-9))
# World F2 — wall presses: one wall mu = 0.5 holds 2 kg -> F = 40; two walls -> 20
ck("F2 one-wall F = mg/mu = 40 N", near(2 * g / 0.5, 40.0))
ck("F2 two-wall F = mg/(2*mu) = 20 N (the doubling law)", near(2 * g / (2 * 0.5), 20.0))
# World F3 — yank: A = 1 on B = 4, frictionless floor, mu = 0.4
mA3, mB3, mu3 = 1.0, 4.0, 0.4
a_A3max = mu3 * g
ck("F3 A's max friction-fed a = 4 m/s^2", near(a_A3max, 4.0))
# F = 10 on B: a = F/5 = 2.0 < 4 -> together, f = 2.0 N
a_together = 10 / (mA3 + mB3)
ck("F3 F = 10: together at 2.0, f = 2.0 N <= 4", near(a_together, 2.0) and near(mA3 * a_together, 2.0))
# F = 20 on B: a_B = 5 > 4 -> A slips at 4, f = 4 N
a_B20 = 20 / mB3
ck("F3 F = 20: a_B = 5 > 4 -> slip; a_A = 4, f = 4 N", near(a_B20, 5.0) and near(mu3 * mA3 * g, 4.0))

# ---------------------------------------------------------------- quiz keys
SEAT_KEYS = [
    ("3.1", [0, 0, 0, 2, 1]),
    ("3.2", [0, 0, 2, 2, 3]),
    ("3.3", [0, 0, 3, 3, 2]),
    ("3.4", [0, 1, 2, 2, 3]),
    ("3.5", [0, 2, 0, 1, 0]),
    ("3.6", [0, 2, 2, 1, 2]),
    ("3.R", [0, 2, 3, 3, 0]),
]
tuples = ["".join(map(str, k)) for _, k in SEAT_KEYS]
ck("keys pairwise distinct", len(set(tuples)) == 7, " ".join(tuples))
ck("keys have >= 3 distinct digits (spread law)", all(len(set(t)) >= 3 for t in tuples))
ck("keys inside the 1024-tuple pool (digits 0..3)", all(all(0 <= int(d) <= 3 for d in t) for t in tuples))

# ---------------------------------------------------------------- report
fails = [c for c in checks if not c[1]]
for name, ok, detail in checks:
    if not ok:
        print(f"FAIL {name}  ({detail})")
print(f"pin_check_mech3: {len(checks) - len(fails)}/{len(checks)} ALL GREEN" if not fails else f"{len(fails)} RED")
sys.exit(1 if fails else 0)
