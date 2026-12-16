#!/usr/bin/env python3
"""pin_check_mech4.py — PHYSICS RUN 20 pin register for MECHANICS ch.4
'Circular Motion and Non-Inertial Frames' (the pin_check_mech3.py pattern):
recomputes every pinned number for the six seats (4.1, 4.2, 4.3, 4.4, 4.5, 4.R)
in exact/float arithmetic; GREEN before any prose goes out.
Run: python3 docs/research/pmech-ch04-wip/pin_check_mech4.py
"""
import math

FAILS = []
N = 0

def chk(name, got, want, tol=1e-6):
    global N
    N += 1
    ok = abs(got - want) <= tol * max(1.0, abs(want))
    if not ok:
        FAILS.append(f"{name}: got {got!r}, want {want!r}")
    print(f"[{'PASS' if ok else 'FAIL'}] {name}: {got!r}")

g = 10.0
pi2 = 2 * math.pi

# ---------------- 4.1 the ledger ----------------
# World A1: the pinned puck
ac = 4**2 / 0.8
chk("A1 a_c = v^2/r", ac, 20.0)
chk("A1 T = m a_c", 0.5 * ac, 10.0)
w = 4 / 0.8
chk("A1 omega = v/r", w, 5.0)
Tp = pi2 / w
chk("A1 period", Tp, pi2 / 5.0)
chk("A1 freq", 1 / Tp, 0.795775, 1e-4)
chk("A1 a_c = omega^2 r", w**2 * 0.8, 20.0)
chk("A1 a_c = 4 pi^2 r / T^2", 4 * math.pi**2 * 0.8 / Tp**2, 20.0)
chk("A1 v = 2 pi r / T", pi2 * 0.8 / Tp, 4.0)

# World A2: the level-road turn
chk("A2 v_max = sqrt(mu g r)", math.sqrt(0.5 * g * 80), 20.0)
chk("A2 F_c at 12", 1000 * 144 / 80, 1800.0)
chk("A2 mu_min", 1800.0 / 10000, 0.18)

# World A3: the conical pendulum
L, th, m = 2.5, math.radians(30), 1.0
r = L * math.sin(th)
h = L * math.cos(th)
om = math.sqrt(g / (L * math.cos(th)))
v = om * r
chk("A3 r = L sin30", r, 1.25)
chk("A3 h = L cos30", h, 2.165064, 1e-5)
chk("A3 omega", om, 2.149137, 1e-5)
chk("A3 v = omega r", v, 2.686421, 1e-5)
chk("A3 v^2 = r g tan30", r * g * math.tan(th), 7.216878, 1e-5)
chk("A3 v^2 = omega^2 r^2", om**2 * r**2, 7.216878, 1e-5)
chk("A3 period", pi2 / om, 2.923581, 1e-5)
chk("A3 period = 2 pi sqrt(h/g)", pi2 * math.sqrt(h / g), 2.923581, 1e-5)
Ts = m * g / math.cos(th)
chk("A3 tension = mg/cos30", Ts, 11.547005, 1e-5)
chk("A3 ledger radial: T sin30 = m v^2/r", Ts * math.sin(th), v**2 / r)
chk("A3 ledger vertical: T cos30 = mg", Ts * math.cos(th), 10.0)

# World A4: the Moon ledger (REAL constants)
rM, TM = 3.84e8, 27.3 * 86400
omM = pi2 / TM
acM = omM**2 * rM
chk("A4 omega_Moon", omM, 2.66167e-6, 1e-5)
chk("A4 a_c Moon", acM, 2.72042e-3, 1e-4)
chk("A4 ratio to real g", acM / 9.8, 2.776e-4, 1e-3)

# ---------------- 4.2 tangential/radial ----------------
# World B1
ar = 12**2 / 60
at = 3.0
chk("B1 a_r", ar, 2.4)
chk("B1 |a|", math.sqrt(at**2 + ar**2), 3.841873, 1e-5)
chk("B1 tan phi", at / ar, 1.25)
chk("B1 phi from radius", math.degrees(math.atan(1.25)), 51.340197, 1e-4)
chk("B1 phi from velocity", 90 - math.degrees(math.atan(1.25)), 38.659803, 1e-4)

# World B2
chk("B2 a_r", 15**2 / 45, 5.0)
chk("B2 |a|", math.sqrt(2.5**2 + 5.0**2), 5.590170, 1e-5)

# World B3
chk("B3 a_t", (6 - 2) / 2, 2.0)
chk("B3 a_r at v=2", 4 / 0.6, 6.666667, 1e-5)
chk("B3 a_r at v=6", 36 / 0.6, 60.0)
chk("B3 dominance ratio", (36 / 0.6) / 2, 30.0)

# World B4
chk("B4 a_r = v^2/L", 9 / 0.9, 10.0)
chk("B4 a_r = g exactly", 9 / 0.9, g)
chk("B4 T = m(g + v^2/L)", 1.0 * (10 + 9 / 0.9), 20.0)
chk("B4 T = 2mg", 20.0, 2 * 1.0 * g)

# World B5
chk("B5 |a|", math.sqrt(5**2 + 10**2), 11.180340, 1e-5)
chk("B5 phi", math.degrees(math.atan(0.5)), 26.565051, 1e-4)

# ---------------- 4.3 vertical circles ----------------
# World C1: the bucket
rB = 0.5
chk("C1 v_top_min = sqrt(gr)", math.sqrt(g * rB), 2.236068, 1e-5)
vb2 = 5 * g * rB
chk("C1 v_b^2 = 5gr", vb2, 25.0)
chk("C1 v_b = 5 exact", math.sqrt(vb2), 5.0)
chk("C1 T_bottom = m(g + v^2/r)", 1.0 * (g + 25 / 0.5), 60.0)
chk("C1 T_bottom = 6mg", 60.0, 6 * 1.0 * g)
chk("C1 T_top at v_top=3", 1.0 * (9 / 0.5 - g), 8.0)

# World C2: the wall of death
chk("C2 v_min = sqrt(gr/mu)", math.sqrt(g * 4 / 0.4), 10.0)
chk("C2 omega at v_min", 10.0 / 4, 2.5)
chk("C2 period", pi2 / 2.5, 2.513274, 1e-5)
chk("C2 N at v=12 per kg", 144 / 4, 36.0)
chk("C2 friction ceiling at v=12", 0.4 * 36, 14.4)
chk("C2 holds: 14.4 >= 10", 14.4 >= 10.0, 1.0)

# World C3: the three-regime census (r = 0.9, gr = 9)
gr = 9.0
# oscillation witness
vb2_osc = 16.0
cos_stop = 1 - vb2_osc / (2 * gr)
chk("C3 osc cos(phi_stop) = 1 - v_b^2/2gr", cos_stop, 1.0 / 9.0)
chk("C3 osc phi_stop", math.degrees(math.acos(1 / 9)), 83.620630, 1e-4)
chk("C3 osc T at stop = mg cos", g * cos_stop, 1.111111, 1e-5)
chk("C3 osc v_b^2 < 2gr (regime test)", vb2_osc < 2 * gr, 1.0)
# leaving witness
vb2_leave = 36.0
cos_leave = (2 - vb2_leave / gr) / 3
chk("C3 leave cos(phi) = (2 - v_b^2/gr)/3", cos_leave, -2.0 / 3.0)
chk("C3 leave phi", math.degrees(math.acos(-2 / 3)), 131.810315, 1e-4)
v2_leave = -gr * cos_leave
chk("C3 leave v^2 = -gr cos", v2_leave, 6.0)
chk("C3 leave v", math.sqrt(6.0), 2.449490, 1e-5)
chk("C3 leave energy route", vb2_leave - 2 * gr * (1 - cos_leave), 6.0)
chk("C3 regime test 2gr < v_b^2 < 5gr", 18 < vb2_leave < 45, 1.0)
# looping witness
vb2_loop = 49.0
vtop2 = vb2_loop - 2 * 2 * gr
chk("C3 loop v_top^2 = v_b^2 - 4gr", vtop2, 13.0)
chk("C3 loop v_top^2 >= gr", vtop2 >= gr, 1.0)
chk("C3 loop T_top per kg", vtop2 / 0.9 - g, 4.444444, 1e-5)

# World C4: the rigid rod
chk("C4 rod threshold sqrt(4gr)", math.sqrt(4 * gr), 6.0)
chk("C4 rod v_top = 0 at threshold", vb2_leave - 2 * 2 * gr, 0.0)
chk("C4 rod T_top = -mg (push)", 0.0 / 0.9 - g, -10.0)

# World C5: the pilot
chk("C5 verge top sqrt(gr), r=200", math.sqrt(g * 200), 44.721360, 1e-5)
chk("C5 verge bottom sqrt(5gr)", math.sqrt(5 * g * 200), 100.0)
chk("C5 km/h", 44.721360 * 3.6, 161.0, 1e-2)
chk("C5 N_bottom = 6mg per kg", g + 10000 / 200, 60.0)

# ---------------- 4.4 rotating frames ----------------
# World D1
ac_d1 = 8**2 / 40
chk("D1 a_c", ac_d1, 1.6)
chk("D1 lean tan", ac_d1 / g, 0.16)
chk("D1 lean angle", math.degrees(math.atan(0.16)), 9.090277, 1e-4)
chk("D1 apparent g", math.sqrt(g**2 + ac_d1**2), 10.127191, 1e-5)

# World D2: the Rotor
om_min = math.sqrt(g / (0.3 * 3))
chk("D2 omega_min = sqrt(g/(mu r))", om_min, 10.0 / 3.0)
chk("D2 f_min", (10 / 3) / pi2, 0.530516, 1e-5)
chk("D2 a_c at omega=6", 36 * 3, 108.0)
chk("D2 a_c in g units", 108.0 / 10, 10.8)
chk("D2 friction ceiling per kg at omega=6", 0.3 * 108, 32.4)
chk("D2 holds: 32.4 >= 10", 32.4 >= 10.0, 1.0)
chk("D2 period at omega=6", pi2 / 6, 1.047198, 1e-5)

# World D3
chk("D3 slip speed sqrt(mu g r)", math.sqrt(0.5 * g * 25), 11.180340, 1e-5)
chk("D3 pseudo a at v=8", 64 / 25, 2.56)
chk("D3 holds: 2.56 <= 5", 2.56 <= 0.5 * g, 1.0)

# World D4: Earth omega^2 R (REAL constants)
omE = pi2 / 86164
R = 6.4e6
w2R = omE**2 * R
chk("D4 omega_E", omE, 7.292124e-5, 1e-5)
chk("D4 omega^2 R", w2R, 0.034031, 1e-4)
chk("D4 g_eff equator", 9.8 - w2R, 9.765969, 1e-4)
chk("D4 g_eff 60 deg", 9.8 - w2R * 0.25, 9.791492, 1e-4)

# World D5
om5 = 3000 * pi2 / 60
chk("D5 omega", om5, 314.159265, 1e-4)
chk("D5 a_c", om5**2 * 0.1, 9869.604, 1e-4)
chk("D5 in g units", om5**2 * 0.1 / g, 986.96, 1e-3)

# ---------------- 4.5 Coriolis ----------------
# World E1
aC = 2 * omE * 10
chk("E1 a_Cor = 2 omega v", aC, 1.458425e-3, 1e-4)
chk("E1 as fraction of real g", aC / 9.8, 1.4881885e-4, 1e-6)
s1h = 0.5 * aC * 3600**2
chk("E1 drift in 1 h", s1h, 9450.6, 1e-4)

# World E2: exact transform
u, omD = 3.0, 2.0
t1 = 1.0
x1 = u * t1 * math.cos(omD * t1)
y1 = -u * t1 * math.sin(omD * t1)
chk("E2 x' exact at t=1", x1, -1.248445, 1e-5)
chk("E2 y' exact at t=1", y1, -2.727892, 1e-5)
t01 = 0.1
x01 = u * t01 * math.cos(omD * t01)
y01 = -u * t01 * math.sin(omD * t01)
chk("E2 x' at t=0.1", x01, 0.294020, 1e-5)
chk("E2 y' at t=0.1", y01, -0.059601, 1e-5)
chk("E2 small-omega law y' ~ -omega u t^2", -omD * u * t01**2, -0.06)
chk("E2 small-omega matches exact at t=0.1", abs(y01 - (-omD * u * t01**2)) < 1e-3, 1.0)

# World E3: Foucault
lam = math.radians(28.6)
chk("E3 sin(28.6 deg)", math.sin(lam), 0.478692, 1e-5)
chk("E3 Delhi rate", 15 * math.sin(lam), 7.180380, 1e-5)
chk("E3 full turn hours", 360 / (15 * math.sin(lam)), 50.136637, 1e-6)

# World E5
chk("E5 a_Cor train", 2 * omE * 30, 4.375274e-3, 1e-4)
chk("E5 fraction of real g", (2 * omE * 30) / 9.8, 4.4645654e-4, 1e-6)

# ---------------- 4.R re-witnesses ----------------
chk("R1 ledger a_c=20/T=10", 0.5 * 16 / 0.8, 10.0)
chk("R2 conical period", pi2 / math.sqrt(g / (2.5 * math.cos(math.radians(30)))), 2.923581, 1e-5)
chk("R3 B1 |a|", math.sqrt(9 + 5.76), 3.841873, 1e-5)
chk("R4 bucket v_b", math.sqrt(25.0), 5.0)
chk("R5a regime boundary 2gr", 2 * gr, 18.0)
chk("R5b regime boundary 5gr", 5 * gr, 45.0)
chk("R6 rod threshold", math.sqrt(36.0), 6.0)
chk("R7 rotor omega", math.sqrt(g / (0.3 * 3)), 10 / 3, 1e-9)
chk("R8 omega^2 R", omE**2 * 6.4e6, 0.034031, 1e-4)
chk("R9 Coriolis drift 1h", 0.5 * 2 * omE * 10 * 3600**2, 9450.6, 1e-4)
chk("R10 Foucault Delhi", 15 * math.sin(math.radians(28.6)), 7.180380, 1e-5)

print(f"\nTOTAL {N} checks: {N - len(FAILS)} green / {len(FAILS)} red")
if FAILS:
    print("FAILS:")
    for f in FAILS:
        print("  " + f)
    raise SystemExit(1)
print("ALL GREEN")
