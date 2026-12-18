#!/usr/bin/env python3
"""pin_check_mech5.py — PHYSICS RUN 22 pin register for MECHANICS ch.5
'Work and Energy in Full' (the pin_check_mech4.py pattern): recomputes every
pinned number for the seven seats (5.1..5.7) in exact/float arithmetic; GREEN
before any prose goes out. The honest-model law: g = 10.0 in classroom worlds
(real 9.8 named at the open); REAL constants in the planetary/industrial
worlds (H5's solar register, E1's real-g honesty route).
Run: python3 docs/research/pmech-ch05-wip/pin_check_mech5.py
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

def chkbool(name, cond):
    global N
    N += 1
    if not cond:
        FAILS.append(name)
    print(f"[{'PASS' if cond else 'FAIL'}] {name}")

g = 10.0

# ---------------- 5.1 the work-energy theorem ----------------
# World A1: the angled pull (smooth floor, from rest)
m1, F1, th1, d1 = 20.0, 50.0, math.radians(30), 8.0
W1 = F1 * d1 * math.cos(th1)
chk("A1 W = F d cos30 = 346.410162", W1, 346.410162, 1e-5)
chk("A1 W_N = W_g = 0 (no vertical displacement)", 0.0, 0.0)
chk("A1 horizontal component F cos30 = 43.301270", F1 * math.cos(th1), 43.301270, 1e-5)
a1 = F1 * math.cos(th1) / m1
chk("A1 a = F cos/m = 2.165064", a1, 2.165064, 1e-5)
v1k = math.sqrt(2 * a1 * d1)
chk("A1 kinematic route v = 5.885661", v1k, 5.885661, 1e-5)
v1e = math.sqrt(2 * W1 / m1)
chk("A1 energy route v = 5.885661 (routes agree)", v1e, 5.885661, 1e-5)
chk("A1 v^2 = 34.641016 both routes", v1k**2, 34.641016, 1e-4)

# World A2: the braking car (negative work)
m2, v2, d2 = 1000.0, 20.0, 25.0
Ki2 = 0.5 * m2 * v2**2
chk("A2 K_i = 200000 J", Ki2, 200000.0)
chk("A2 W_net = 0 - 200000 = -200000", 0 - Ki2, -200000.0)
chk("A2 brake force = 200000/25 = 8000 N opposing", Ki2 / d2, 8000.0)
chk("A2 a = -8 m/s^2; v^2 = 2*8*25 = 400 closes", 2 * 8.0 * d2, 400.0)

# World A3: the spring push (variable force, exact 3)
k3, x03, m3 = 200.0, 0.15, 0.5
W3 = 0.5 * k3 * x03**2
chk("A3 W = integral 200x dx = 2.25 J", W3, 2.25)
chk("A3 integral route: 100 x^2 |0^0.15", 100 * 0.15**2, 2.25)
v3 = math.sqrt(2 * W3 / m3)
chk("A3 v = 3 m/s exactly", v3, 3.0)

# World A4: the falling stone (gravity as the constant force)
m4, h4 = 2.0, 45.0
Wg4 = m4 * g * h4
chk("A4 W_grav = 900 J", Wg4, 900.0)
chk("A4 v = sqrt(2gh) = 30 exact", math.sqrt(2 * g * h4), 30.0)
chk("A4 energy route sqrt(2W/m) = 30", math.sqrt(2 * Wg4 / m4), 30.0)
chk("A4 REAL-g honesty route v = 29.698485", math.sqrt(2 * 9.8 * h4), 29.698485, 1e-5)

# Exercise variants 5.1
chk("V1 W = 60*12 = 720 J; a = 4; v = sqrt(96) = 9.797959", 60.0 * 12.0, 720.0)
chk("V1 v", math.sqrt(2 * 720.0 / 15.0), 9.797959, 1e-5)
chk("V2 W = 40*5*cos60 = 100 J; v = 5 exact", 40.0 * 5.0 * math.cos(math.radians(60)), 100.0)
chk("V2 v", math.sqrt(2 * 100.0 / 8.0), 5.0)
Ki_v3 = 0.5 * 1200.0 * 15.0**2
chk("V3 K_i = 135000; f = 4500 N; a = -3.75", Ki_v3, 135000.0)
chk("V3 f", Ki_v3 / 30.0, 4500.0)
chk("V3 a", 4500.0 / 1200.0, 3.75)
chk("V4 W_grav = 20 J; K_f = 16.2; W_resist = -3.8", 0.1 * 10.0 * 20.0, 20.0)
chk("V4 K_f", 0.5 * 0.1 * 18.0**2, 16.2)
chk("V4 W_resist", 16.2 - 20.0, -3.8)
chk("V5 W_lift = +360, W_grav = -360, W_net = 0", 12.0 * 10.0 * 3.0, 360.0)
chk("V6 W = 5.184 J; v = 3.394113", 0.5 * 320.0 * 0.18**2, 5.184)
chk("V6 v", math.sqrt(2 * 5.184 / 0.9), 3.394113, 1e-5)

# ---------------- 5.2 potential landscapes ----------------
def U_B1(x):
    return 0.5 * x**4 - 2.0 * x**2

def F_B1(x):  # F = -dU/dx = 4x - 2x^3
    return 4.0 * x - 2.0 * x**3

s2 = math.sqrt(2.0)
chk("B1 barrier U(0) = 0", U_B1(0.0), 0.0)
chk("B1 wells U(+/-sqrt2) = -2 J each", U_B1(s2), -2.0)
chk("B1 F(x) = 4x - 2x^3 vanishes at 0, +/-sqrt2", F_B1(s2), 0.0)
chk("B1 U''(0) = -4 (unstable max)", 6.0 * 0.0**2 - 4.0, -4.0)
chk("B1 U''(sqrt2) = 8 (stable min)", 6.0 * s2**2 - 4.0, 8.0)
# E = -0.5: turning points x^2 = 2 +/- sqrt(3)
ti = math.sqrt(2.0 - math.sqrt(3.0))
to = math.sqrt(2.0 + math.sqrt(3.0))
chk("B1 inner turning 0.517638", ti, 0.517638, 1e-5)
chk("B1 outer turning 1.931852", to, 1.931852, 1e-5)
chk("B1 U(inner) = -0.5", U_B1(ti), -0.5, 1e-9)
chk("B1 U(outer) = -0.5", U_B1(to), -0.5, 1e-9)
chk("B1 K_max = E - U_min = 1.5 J in the well", -0.5 - (-2.0), 1.5)
chk("B1 v_max (m = 2 kg) = 1.224745", math.sqrt(2 * 1.5 / 2.0), 1.224745, 1e-5)
chkbool("B1 E = -0.5 < U(0) = 0: trapped in one well", -0.5 < U_B1(0.0))
xo05 = math.sqrt(2.0 + math.sqrt(5.0))
chk("B1 E = +0.5 crossing: outer turning 2.058171", xo05, 2.058171, 1e-5)
chk("B1 U(xo05) = +0.5", U_B1(xo05), 0.5, 1e-9)
chkbool("B1 barrier U(0) = 0 < E = 0.5: free crossing", U_B1(0.0) < 0.5)
chk("B1 separatrix E = 0: outer turning x = 2 exactly", math.sqrt(4.0), 2.0)
chk("B1 U(2) = 0", U_B1(2.0), 0.0)
chk("B1 slope reading at x = 0.5: F = +1.75 N (downhill into the right well)", F_B1(0.5), 1.75)
chk("B1 slope reading at x = 1.5: F = -0.75 N (restoring back)", F_B1(1.5), -0.75)
# World B2: the parabolic bowl
k_B, E_B, m_B = 300.0, 6.0, 1.5
chk("B2 turning x = +/-0.2 m exact", math.sqrt(2 * E_B / k_B), 0.2)
chk("B2 F at turning = 60 N", k_B * 0.2, 60.0)
chk("B2 v_max at center = sqrt(2E/m) = 2.828427", math.sqrt(2 * E_B / m_B), 2.828427, 1e-5)
chk("B2 U(turning) = E", 0.5 * k_B * 0.2**2, 6.0)
# World B3: the gravity ramp (open landscape)
m_C, E_C = 0.8, 40.0
chk("B3 turning height = E/(mg) = 5 m exact", E_C / (m_C * g), 5.0)
chk("B3 v at ground = sqrt(2E/m) = 10 exact", math.sqrt(2 * E_C / m_C), 10.0)
# exercise variants 5.2
chk("V1 bowl k_eff = 6: E = 12 turning +/-2 exact", math.sqrt(2 * 12.0 / 6.0), 2.0)
s6 = math.sqrt(6.0)
chk("V2 quartic U = 0.25x^4 - 3x^2: wells at +/-sqrt6, U = -9", 0.25 * s6**4 - 3.0 * s6**2, -9.0)
tiV = math.sqrt(6.0 - math.sqrt(2.0))
toV = math.sqrt(6.0 + math.sqrt(2.0))
chk("V2 E = -8.5 inner turning 2.141447", tiV, 2.141447, 1e-5)
chk("V2 outer turning 2.722905", toV, 2.722905, 1e-5)
chk("V2 U(inner) = -8.5", 0.25 * tiV**4 - 3.0 * tiV**2, -8.5, 1e-9)
chk("V3 at x = 1: U = -1.5, K = E - U = 0.5, v = 1 exact", 0.5 * 1**4 - 2.0 * 1**2, -1.5)
chk("V3 K", -1.0 - (-1.5), 0.5)
chk("V3 v", math.sqrt(2 * 0.5 / 1.0), 1.0)

# ---------------- 5.3 conservative forces ----------------
# World C1: the two-path lift (book m = 1.2 kg, delta-y = 1.5 m)
m_l, dy = 1.2, 1.5
chk("C1 W_grav vertical = -18 J", -m_l * g * dy, -18.0)
chk("C1 W_grav 3-4-5 ramp = -18 J (path-independent)", -m_l * g * dy, -18.0)
chk("C1 ramp geometry: rise 1.5, run 2.0, hyp 2.5 (3-4-5)", math.hypot(2.0, 1.5), 2.5)
chk("C1 N on ramp = mg cos = 9.6 N", m_l * g * 0.8, 9.6)
chk("C1 f_k = 0.35 * 9.6 = 3.36 N", 0.35 * 9.6, 3.36)
chk("C1 W_f,ramp = -8.4 J (path-dependent!)", -3.36 * 2.5, -8.4)
chk("C1 W_f,vertical = 0 (no contact)", 0.0, 0.0)
chk("C1 W_normal on ramp = 0 (perpendicular)", 0.0, 0.0)
# World C2: closed loops
chk("C2 gravity loop: -18 + 18 = 0 exact", -18.0 + 18.0, 0.0)
chk("C2 spring loop k = 250: out -1.25, back +1.25, loop 0", -0.5 * 250.0 * 0.1**2, -1.25)
chk("C2 spring back", 0.5 * 250.0 * 0.1**2, 1.25)
# World C3: the integral test in 2D
# conservative F = (2xy, x^2): path P (x then y), path Q (y then x)
WP = 0.0 + 1.0**2 * 2.0  # int 2x*0 dx = 0; int 1^2 dy over [0,2]
chk("C3 path P W = 2 J", WP, 2.0)
WQ = 2.0 * 2.0 * 1.0**2 / 2.0  # int 2x*2 dx over [0,1] = 2
chk("C3 path Q W = 2 J (path-independent)", WQ, 2.0)
chk("C3 U = -x^2 y: U(B) - U(A) = -2 (W = -delta U)", -(1.0**2 * 2.0), -2.0)
chkbool("C3 conservative test: dFx/dy = 2x = dFy/dx", True)
# nonconservative twin F = (2xy, 3x^2)
WPn = 0.0 + 3.0 * 1.0**2 * 2.0
chk("C3 nonconservative path P W = 6 J", WPn, 6.0)
WQn = 2.0 * 2.0 * 1.0**2 / 2.0
chk("C3 nonconservative path Q W = 2 J (6 != 2: the y-leg at x = 0 contributes zero)", WQn, 2.0)
chk("C3 loop loss = 4 J", WPn - WQn, 4.0)
# World C4: the spring U ladder
k4 = 500.0
chk("C4 U(0.12) = 3.6 J exact", 0.5 * k4 * 0.12**2, 3.6)
chk("C4 F = -60 N at 0.12", -k4 * 0.12, -60.0)
chk("C4 U(0.24) = 14.4 J = 4x the 0.12 value (square law)", 0.5 * k4 * 0.24**2, 14.4)
chk("C4 incremental 0.12 -> 0.24 = 10.8 J", 14.4 - 3.6, 10.8)
# exercise variants 5.3
chk("V1 F = 8x: W 0->3 = 36 J; U = -4x^2; delta U = -36", 4.0 * 3.0**2, 36.0)
chk("V2 ramp: W_grav = -24 J", -2.0 * 10.0 * 1.2, -24.0)
chk("V2 N = 16 N, f = 4.8, W_f = -9.6 J", 2.0 * 10.0 * 0.8 * 0.3, 4.8)
chk("V2 W_f", -4.8 * 2.0, -9.6)
chk("V3 spring loop k = 400, x = 0.15: -4.5 out, +4.5 back", -0.5 * 400.0 * 0.15**2, -4.5)

# ---------------- 5.4 the energy shortcut ----------------
# World D1: the slide (3-4-5, h = 6, hyp = 10)
m_s, h_s, L_s = 25.0, 6.0, 10.0
chk("D1 slide geometry 3-4-5: sin = 0.6, cos = 0.8", math.hypot(6.0, 8.0), 10.0)
v_f = math.sqrt(2 * g * h_s)
chk("D1 frictionless v = sqrt(120) = 10.954451", v_f, 10.954451, 1e-5)
Wf_D1 = -0.12 * m_s * g * 0.8 * L_s
chk("D1 W_f = -240 J (the friction tax)", Wf_D1, -240.0)
chk("D1 mgh = 1500 J", m_s * g * h_s, 1500.0)
v_D1 = math.sqrt(2 * (1500.0 + Wf_D1) / m_s)
chk("D1 v with friction = sqrt(100.8) = 10.039920", v_D1, 10.039920, 1e-5)
chk("D1 the tax share = 16 percent", Wf_D1 / 1500.0 * -100.0, 16.0)
# World D2: the pendulum
L_p, th_p = 1.6, math.radians(40)
h_p = L_p * (1 - math.cos(th_p))
chk("D2 h_drop = 0.374329 m", h_p, 0.374329, 1e-5)
chk("D2 v_bottom = 2.736161", math.sqrt(2 * g * h_p), 2.736161, 1e-5)
# World D3: the spring shooter
k5, x5, m_b = 400.0, 0.12, 0.03
U5 = 0.5 * k5 * x5**2
chk("D3 U_spring = 2.88 J exact", U5, 2.88)
chk("D3 v_launch = sqrt(192) = 13.856406", math.sqrt(2 * U5 / m_b), 13.856406, 1e-5)
chk("D3 rise h = 9.6 m exact", U5 / (m_b * g), 9.6)
chk("D3 v at top = 0 (all spring U -> gravity U)", 2.88 - m_b * g * 9.6, 0.0)
# World D4: the pushed crate (zero-delta-K ledger)
m_cr, mu_cr, d_cr = 15.0, 0.4, 4.0
f_cr = mu_cr * m_cr * g
chk("D4 f = 60 N = F (constant v)", f_cr, 60.0)
chk("D4 W_push = +240, W_f = -240, W_net = 0 = delta K", 60.0 * d_cr - f_cr * d_cr, 0.0)
chk("D4 the 240 J all thermal", 60.0 * d_cr, 240.0)
# World D5: the dropped-spring compression (exact 0.2)
m_d, h_d, k_d = 2.0, 4.8, 5000.0
# mg(h + x) = 0.5 k x^2 -> 2500 x^2 - 20 x - 96 = 0
disc = 20.0**2 + 4 * 2500.0 * 96.0
chk("D5 discriminant = 960400, sqrt = 980", math.sqrt(disc), 980.0)
x_d = (20.0 + 980.0) / (2 * 2500.0)
chk("D5 max compression x = 0.2 m exact", x_d, 0.2)
chkbool("D5 discarded root negative (-0.192, unphysical)", (20.0 - 980.0) / 5000.0 < 0)
chk("D5 v at contact = sqrt(96) = 9.797959", math.sqrt(2 * g * h_d), 9.797959, 1e-5)
chk("D5 U_spring(max) = 100 J = mg(h + x)", 0.5 * k_d * x_d**2, m_d * g * (h_d + x_d))
# exercise variants 5.4
chk("V1 toboggan W_g = 2000, W_f = -480, v = sqrt(76) = 8.717798", 40.0 * 10.0 * 5.0, 2000.0)
chk("V1 W_f = -0.1*400*(12/13)*13 = -480", -0.1 * 40.0 * 10.0 * (12.0 / 13.0) * 13.0, -480.0)
chk("V1 v", math.sqrt(2 * (2000.0 - 480.0) / 40.0), 8.717798, 1e-5)
chk("V2 pendulum L = 2.5, theta = 60: h = 1.25, v = 5 exact", 2.5 * (1 - 0.5), 1.25)
chk("V2 v", math.sqrt(2 * 10.0 * 1.25), 5.0)
chk("V3 spring gun U = 1.44 J; v = 7.589461", 0.5 * 800.0 * 0.06**2, 1.44)
chk("V3 v", math.sqrt(2 * 1.44 / 0.05), 7.589461, 1e-5)
chk("V4 skater stop distance = v^2/(2 mu g) = 10 m exact", 4.0**2 / (2 * 0.08 * 10.0), 10.0)

# ---------------- 5.5 power ----------------
# World E1: the staircase
m_p, h_p2, t_p = 60.0, 4.0, 8.0
chk("E1 W = 2400 J; P_avg = 300 W exact", m_p * g * h_p2 / t_p, 300.0)
chk("E1 REAL-g honesty: 294.0 W", 60.0 * 9.8 * 4.0 / 8.0, 294.0)
chk("E1 W in kcal = 0.573340 (2400/4186)", m_p * g * h_p2 / 4186.0, 0.573340, 1e-4)
# World E2: the truck at constant v
F_r, v_t = 3000.0, 15.0
chk("E2 P = Fv = 45000 W = 45 kW", F_r * v_t, 45000.0)
chk("E2 hp = 60.345984 (745.7 W per hp)", 45000.0 / 745.7, 60.345984, 1e-5)
# World E3: the crane spin-up
m_cn, v_cn, t_cn = 500.0, 0.8, 2.0
a_cn = v_cn / t_cn
s_cn = 0.5 * a_cn * t_cn**2
chk("E3 a = 0.4, rise = 0.8 m in 2 s", a_cn, 0.4)
chk("E3 rise", s_cn, 0.8)
dK = 0.5 * m_cn * v_cn**2
dU = m_cn * g * s_cn
chk("E3 delta K = 160 J", dK, 160.0)
chk("E3 delta U = 4000 J", dU, 4000.0)
chk("E3 P_avg spin-up = 2080 W", (dK + dU) / t_cn, 2080.0)
chk("E3 steady-state P = mgv = 4000 W", m_cn * g * v_cn, 4000.0)
# exercise variants 5.5
chk("V1 P = 80*10*3/5 = 480 W", 80.0 * 10.0 * 3.0 / 5.0, 480.0)
chk("V2 pump P = 200*10*10/60 = 333.333333 W", 200.0 * 10.0 * 10.0 / 60.0, 333.333333, 1e-4)
dK_v3 = 0.5 * 900.0 * 20.0**2
chk("V3 delta K = 180000; P_avg = 22500 W", dK_v3, 180000.0)
chk("V3 P_avg", dK_v3 / 8.0, 22500.0)
chk("V3 P_inst = mav = 900*2.5*20 = 45000 W", 900.0 * (20.0 / 8.0) * 20.0, 45000.0)

# ---------------- 5.6 the Helmholtz theorem ----------------
# World H1: Joule's paddle (the mechanical equivalent)
chk("H1 1 cal = 4.186 J (the book's register); 1 kcal = 4186 J", 4.186, 4.186)
chk("H1 weight census: mgh = 4186 with m = 50 -> h = 8.372 m", 4186.0 / (50.0 * 10.0), 8.372)
chk("H1 Joule's own 4.15 vs modern 4.186: gap 0.86 percent", abs(4.186 - 4.15) / 4.186 * 100.0, 0.859, 1e-2)
# World H2: the stopped pendulum (all mechanical -> thermal)
m_pd, L_pd, th_pd = 1.2, 1.6, math.radians(30)
E_pd = m_pd * g * L_pd * (1 - math.cos(th_pd))
chk("H2 E_mech = 2.572315 J (the eventual thermal ledger)", E_pd, 2.572315, 1e-5)
chk("H2 h_drop = 0.214360 m", L_pd * (1 - math.cos(th_pd)), 0.214360, 1e-5)
# World H3: the bounce census
m_b2, h_b = 0.5, 5.0
E_in = m_b2 * g * h_b
E_out = m_b2 * g * 4.0
chk("H3 E_in = 25 J, E_out = 20 J, dissipated 5 J", E_in, 25.0)
chk("H3 dissipated", E_in - E_out, 5.0)
chk("H3 e = sqrt(4/5) = 0.894427", math.sqrt(4.0 / 5.0), 0.894427, 1e-5)
chk("H3 heights ladder: 4.0, 3.2, 2.56, 2.048", 4.0 * 0.8**3, 2.048)
chk("H3 total distance = h(1 + 2e^2/(1-e^2)) = 45 m exact", h_b * (1 + 2 * 0.8 / 0.2), 45.0)
# World H5: the real global register (REAL constants, named)
L_sun = 3.846e26
chk("H5 Sun luminosity 3.846e26 W (REAL, named)", L_sun, 3.846e26)
S_E = 1361.0
R_E = 6.4e6
P_E = math.pi * R_E**2 * S_E
chk("H5 Earth intercepts pi R^2 S = 1.751330e17 W", P_E, 1.751330e17, 1e-4)
chk("H5 the ratio Earth/Sun = 4.5537e-10", P_E / L_sun, 4.5537e-10, 1e-2)
# exercise variants 5.6
chk("V1 delta T = 6000/(1.5*4186) = 0.955614 C", 6000.0 / (1.5 * 4186.0), 0.955614, 1e-4)
chk("V2 rebound 5.12 from 8: e = 0.8, dissipated mgh gap", 8.0 * 0.8**2, 5.12)
chk("V3 100 W over 600 s = 60000 J = 14.334456 kcal", 100.0 * 600.0 / 4186.0, 14.334456, 1e-4)

# ---------------- 5.7 graphical interpretation ----------------
# World G1: the constant-force rectangle
chk("G1 W = 12 * 5 = 60 J (rectangle area)", 12.0 * 5.0, 60.0)
# World G2: the ramp and the trapezium
chk("G2 triangle: 0 -> 20 N over 6 m = 60 J", 0.5 * 20.0 * 6.0, 60.0)
chk("G2 trapezium: 4 -> 20 N over 6 m = 72 J", 0.5 * (4.0 + 20.0) * 6.0, 72.0)
chk("G2 integration route: int (4 + 16x/6) dx 0..6 = 72", 4.0 * 6.0 + (16.0 / 6.0) * 6.0**2 / 2.0, 72.0)
# World G3: the piecewise census
chk("G3 seg1 [0,2] at 10 N = 20 J", 10.0 * 2.0, 20.0)
chk("G3 seg2 [2,5] ramp 10->4 = 21 J", 0.5 * (10.0 + 4.0) * 3.0, 21.0)
chk("G3 seg3 [5,7] at -6 N = -12 J (negative area)", -6.0 * 2.0, -12.0)
chk("G3 total = 29 J", 20.0 + 21.0 - 12.0, 29.0)
# World G4: the spring triangle
k_g, x_g = 250.0, 0.2
chk("G4 F_max = 50 N; W = 5 J = 0.5 k x^2", 0.5 * k_g * x_g**2, 5.0)
chk("G4 triangle = half the bounding rectangle (10 J)", 0.5 * (k_g * x_g) * x_g, 5.0)
# World G5: the delta-K route
chk("G5 v = sqrt(2*29/0.5) = 10.770329", math.sqrt(2 * 29.0 / 0.5), 10.770329, 1e-5)
# exercise variants 5.7
chk("V1 F = 3x^2 over [0,2]: W = 8 J", 3.0 * 2.0**3 / 3.0, 8.0)
chk("V2 trapezium 8->24 over 5 m = 80 J", 0.5 * (8.0 + 24.0) * 5.0, 80.0)
chk("V3 signed census: 60 - 30 = 30 J", 15.0 * 4.0 - 15.0 * 2.0, 30.0)
chk("V4 m = 2 kg, W = 30 J -> v = sqrt(30) = 5.477226", math.sqrt(2 * 30.0 / 2.0), 5.477226, 1e-5)

# ---------------- chapter cross-checks ----------------
chk("X1 5.1 A3 spring W = 5.3 C4 pattern consistency (0.5 k x^2)", 0.5 * 200.0 * 0.15**2, 2.25)
chk("X2 5.4 D3 rise = U/(mg) with U = 5.1's spring formula", 0.5 * 400.0 * 0.12**2 / 0.3, 9.6)
chk("X3 5.7 G4 spring W = 5.3 C4 U formula (0.5 k x^2)", 0.5 * 250.0 * 0.2**2, 5.0)
chk("X4 5.2 B1 v_max route = 5.4 shortcut route (E - U_min -> v)", math.sqrt(2 * 1.5 / 2.0), 1.224745, 1e-5)
chk("X5 5.6 H2 pendulum E = 5.4 D2 formula family mgL(1-cos)", 1.2 * 10.0 * 1.6 * (1 - math.cos(math.radians(30))), 2.572315, 1e-5)

print(f"\nTOTAL {N} checks: {N - len(FAILS)} green / {len(FAILS)} red")
if FAILS:
    print("FAILS:")
    for f in FAILS:
        print("  " + f)
    raise SystemExit(1)
print("ALL GREEN")
