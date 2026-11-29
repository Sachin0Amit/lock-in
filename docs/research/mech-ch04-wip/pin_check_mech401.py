#!/usr/bin/env python3
# pin_check_mech401.py — VERIFY-FIRST pin register for engineering-mechanics
# ch.4 "Friction and Its Applications" (ENG RUN 5, 2026-11-30).
#
# Every number the four lessons will print is recomputed here FIRST.
# Exact rational arithmetic (Fraction) wherever the physics is rational
# (wedge equilibria once friction directions fix, screw algebra in tangent
# form, disc friction, rolling resistance, tipping/sliding thresholds);
# 6-dp decimals where an exponential or arctan is intrinsic (capstan law
# T1/T2 = e^{mu*beta} with beta = pi/2 or pi kept symbolic then evaluated;
# friction angles).
#
# The geometry contract for the wedge (self-consistent, engine-mirrored):
#   base horizontal; wedge top face rising to the LEFT at angle alpha
#   (tan alpha rational); wedge driven RIGHT by P to raise; block B above
#   bears against a VERTICAL wall on its LEFT (friction mu2); friction mu1
#   on the incline, mu3 under the wedge.
# Kinematics: wedge +v (right), B vertical u = v*tan(alpha) up; relative
# slip of B on the incline is UP-slope -> friction on B acts DOWN-slope;
# B moves UP the wall -> wall friction on B acts DOWN. Lowering: wedge
# retreats LEFT, B descends, slips DOWN-slope relative to the wedge ->
# friction on B acts UP-slope; wall friction UP (if contact held); ground
# friction on the wedge acts RIGHT. Self-locking boundary: tan(alpha*) =
# (mu1+mu3)/(1-mu1*mu3) = tan(phi1+phi3) exactly.

from fractions import Fraction as F
import math
import sys

PASS = 0
FAIL = 0
FAILNAMES = []

def ck(name, got, want, tol=None):
    global PASS, FAIL
    if isinstance(got, F) and isinstance(want, F):
        ok = (got == want)
    else:
        t = tol if tol is not None else 5e-7
        ok = abs(float(got) - float(want)) <= t
    if ok:
        PASS += 1
        if isinstance(got, F):
            print(f"PASS {name} = {got} (= {float(got):.6f})")
        else:
            print(f"PASS {name} = {float(got):.9f}")
    else:
        FAIL += 1
        FAILNAMES.append(name)
        print(f"FAIL {name}: got {got}, want {want}")

def deg(x):
    return math.degrees(x)

# =====================================================================
# 4.1 DRY FRICTION: TIPPING VERSUS SLIDING (mech401)
# =====================================================================
print("== 4.1 dry friction ==")

# W1 tipping-vs-sliding block: b=0.4 m wide, h=0.6, W=500 N, mu_s=0.5,
# P horizontal at height d above the floor. Slide: P = mu*W. Tip: about
# the front edge when P*d = W*b/2 -> P_tip = W*b/(2d). Simultaneous at
# d* = b/(2*mu).
W, b, mu = F(500), F(4,10), F(1,2)
P_slide = mu * W
ck("W1 P_slide", P_slide, F(250))
d_star = b / (2 * mu)
ck("W1 d*", d_star, F(2,5))                       # 0.4 m
P_tip_05 = W * b / (2 * F(1,2))
ck("W1 P_tip@d=0.5", P_tip_05, F(200))
ck("W1 tip first (200<250)", P_tip_05 < P_slide, True)
P_tip_03 = W * b / (2 * F(3,10))
ck("W1 P_tip@d=0.3 = 1000/3", P_tip_03, F(1000,3))
ck("W1 slide first (333>250)", P_tip_03 > P_slide, True)
ck("W1 tip-verge friction demand ok", (P_tip_05 <= P_slide), True)

# W2 the incline verge: mu_s = tan(theta) makes EVERY angle the verge;
# P parallel = W(sin th - mu cos th) = 0 at mu = tan th.
th = math.radians(30)
mu_t = math.tan(th)
P_verge = 800 * (math.sin(th) - mu_t * math.cos(th))
ck("W2 verge P at mu=tan30", P_verge, 0.0, 1e-12)
ck("W2 tan30 6dp", mu_t, 0.577350, 1e-6)

# W3 range of P: W=800, th=30deg, mu_s=0.3
c30 = math.cos(math.radians(30))     # sqrt3/2
P_min = 800 * (0.5 - 0.3 * c30)
P_max = 800 * (0.5 + 0.3 * c30)
ck("W3 cos30 6dp", c30, 0.866025, 1e-6)
ck("W3 P_min", P_min, 192.153903, 1e-5)
ck("W3 P_max", P_max, 607.846097, 1e-5)

# W4 pull-at-angle optimum: W=1000, mu=3/4; P(al) = mu W/(cos+mu sin);
# minimum at al* = arctan(mu), P_min = mu W/sqrt(1+mu^2) = 3W/5 for mu=3/4
muW = F(3, 4)
sqrt_term = math.sqrt(1 + 0.75**2)                  # 1.25 exactly
ck("W4 sqrt(1+mu^2) = 5/4", sqrt_term, 1.25, 1e-12)
P_min_ang = muW * F(1000) / F(5, 4)
ck("W4 P_min", P_min_ang, F(600))
al_star = deg(math.atan(0.75))
ck("W4 alpha* deg", al_star, 36.869898, 1e-5)
P_horiz = muW * F(1000) / F(1)
ck("W4 horizontal pull", P_horiz, F(750))
ck("W4 saving", P_horiz - P_min_ang, F(150))

# W5 ladder: L=5, W_L=200, smooth wall, floor mu=0.4 -> tan th_min = 1/(2 mu)
th_min = deg(math.atan(1 / (2 * 0.4)))
ck("W5 theta_min no man", th_min, 51.340192, 1e-5)
tan_man = (F(100) + F(600)) / (F(2,5) * F(800))
ck("W5 tan theta with man at top", tan_man, F(35, 16))   # 700/320 = 35/16
th_man = deg(math.atan(35 / 16))
ck("W5 theta_min with man", th_man, 65.432829, 1e-5)
t60 = math.tan(math.radians(60))
x_max = (0.4 * 800 * t60 - 100) / 600
ck("W5 x_max climb fraction", x_max, 0.757094, 1e-5)

# W6 kinetic drop: start 200, keep 150
ck("W6 P_start", F(500) * F(2,5), F(200))
ck("W6 P_keep", F(500) * F(3,10), F(150))

# W7 friction angle: mu=0.5 -> 26.565051 deg; tan(phi)=mu
ck("W7 phi deg mu=0.5", deg(math.atan(0.5)), 26.565051, 1e-5)
ck("W7 phi deg mu=0.35", deg(math.atan(0.35)), 19.290046, 1e-5)
fos = 0.35 / math.tan(math.radians(15))
ck("W7 FOS", fos, 1.306218, 1e-5)

# W8 two-block stack: A=200 on B=300, P on B, mu_AB=0.35, mu_gnd=0.45
P_stack = F(7,20) * F(200) + F(9,20) * F(500)
ck("W8 P verge (A slips on B)", P_stack, F(295))
ck("W10 P for A alone", F(7,20) * F(200), F(70))
ck("W10 B held by ground (225>70)", F(9,20) * F(500) > F(7,20) * F(200), True)

# Ex4 range of P: W=1200, th=25deg, mu=0.25
s25, c25 = math.sin(math.radians(25)), math.cos(math.radians(25))
E4min = 1200 * (s25 - 0.25 * c25)
E4max = 1200 * (s25 + 0.25 * c25)
ck("E4 P_min", E4min, 235.249574, 1e-5)
ck("E4 P_max", E4max, 779.034252, 1e-5)

# Ex5 optimum angle: W=800, mu=0.6
E5 = 0.6 * 800 / math.sqrt(1 + 0.36)
ck("E5 P_min", E5, 411.596604, 1e-5)
ck("E5 alpha* deg", deg(math.atan(0.6)), 30.963757, 1e-5)

# Ex6 ladder no man: L=4, W_L=150, mu=0.35
E6 = deg(math.atan(1 / (2 * 0.35)))
ck("E6 theta_min", E6, 55.007980, 1e-5)

# Ex12 incline, P horizontal: W=500, th=20deg, mu=0.3
s20, c20 = math.sin(math.radians(20)), math.cos(math.radians(20))
E12 = 500 * (0.3 * c20 + s20) / (c20 + 0.3 * s20)
ck("E12 P horizontal push", E12, 299.303813, 1e-5)

# Ex13 incline stable below the friction angle
ck("E13 incline stable (15 < 19.287)", math.radians(15) < math.atan(0.35), True)

# Ex14 cabinet: W=900, b=0.5, h=1.2, P at d=0.9; mu=0.2 tile, 0.35 carpet
E14_tip = F(900) * F(1,2) / (2 * F(9,10))
ck("E14 P_tip", E14_tip, F(250))
ck("E14 tile: slides (180<250)", F(900) * F(1,5) < E14_tip, True)
ck("E14 carpet: tips (315>250)", F(900) * F(7,20) > E14_tip, True)

# =====================================================================
# 4.2 WEDGES AND THE SCREW JACK (mech402)
# =====================================================================
print("== 4.2 wedges and screw jack ==")

def wedge_raise_exact(W, ta, m1, m2, m3):
    """ta, m1, m2, m3, W rational Fractions. Geometry: incline rises LEFT,
    wedge driven RIGHT to raise; wall LEFT with mu2; incline friction mu1;
    base mu3. Direction set: on B: normal (sin,cos)N1, friction DOWN-slope
    (cos,-sin)mu1 N1; wall normal +x N2, wall friction (0,-mu2 N2).
    B: Fx: N1 sin + mu1 N1 cos - N2 = 0 -> N2 = N1(sin + mu1 cos)
       Fy: N1 cos - mu1 N1 sin - mu2 N2 - W = 0
    Wedge: N3 = N1 cos - mu1 N1 sin ; P = N1(sin + mu1 cos) + mu3 N3
    All in terms of t=tan alpha: N1 = W/(c[(1-m1 m2) - t(m1+m2)]).
    Returns N*cos, N2*cos, N3*cos, P*cos (rational) and 1+t^2."""
    one = F(1)
    c2 = one + ta * ta
    denom = (one - m1 * m2) - ta * (m1 + m2)   # times cos
    N1c = W / denom
    N2c = N1c * (ta + m1)
    N3c = N1c * (one - m1 * ta)
    Pc = N1c * (ta + m1) + m3 * N3c
    return N1c, N2c, N3c, Pc, c2

def wedge_lower_exact(W, ta, m1, m2, m3, wall):
    """Lowering (wedge pulled LEFT). Friction directions flip.
    wall=True (tan alpha >= mu1): N1c = W/[(1+m1 t) + m2(t - m1)]
    wall=False (separation): N1c = W/(1+m1 t).
    Wedge: N3c = N1c(1 + m1 t); P*cos = N1c[(t - m1) - m3(1 + m1 t)]."""
    one = F(1)
    if wall:
        N1c = W / ((one + m1 * ta) + m2 * (ta - m1))
    else:
        N1c = W / (one + m1 * ta)
    N3c = N1c * (one + m1 * ta)
    Pc = N1c * ((ta - m1) - m3 * (one + m1 * ta))
    return N1c, N3c, Pc

# W1 the chapter wedge: W = 20 kN, tan alpha = 1/8, mu1=mu2=mu3=1/4
W2_ = F(20000)
ta = F(1, 8)
m1 = m2 = m3 = F(1, 4)
N1c, N2c, N3c, Pc, c2 = wedge_raise_exact(W2_, ta, m1, m2, m3)
ck("W1 wedge N1*cos", N1c, F(20000) / ((F(1) - F(1,16)) - F(1,8) * F(1,2)))
ck("W1 wedge N2*cos", N2c, N1c * (ta + m1))
ck("W1 wedge N3*cos", N3c, N1c * (1 - m1 * ta))
ck("W1 wedge P*cos", Pc, N1c * (ta + m1) + m3 * N3c)
al_deg = deg(math.atan(1 / 8))
ck("W1 alpha deg", al_deg, 7.125016, 1e-5)
sqrt65 = math.sqrt(65)
P_raise = float(Pc) * sqrt65 / 8
N1f = float(N1c) * sqrt65 / 8
P_dir = N1f * ((1/8 + 0.25) + 0.25 * (1 - 0.25 * (1/8)))
ck("W1 wedge P raise N (two paths)", P_raise, P_dir, 1e-9)
print(f"   [pin] wedge raise: N1 = {N1f:.6f} N, P = {P_raise:.6f} N")
N2f = float(N2c) * sqrt65 / 8
N3f = float(N3c) * sqrt65 / 8
print(f"   [pin] wedge raise: N2 = {N2f:.6f} N, N3 = {N3f:.6f} N")

# W1-lowering: wall separates (tan a = 0.125 < mu1 = 0.25); self-locking
L1c, L3c, LPc = wedge_lower_exact(W2_, ta, m1, m2, m3, wall=False)
LP = float(LPc) * sqrt65 / 8
ck("W1 P_pull NEGATIVE (self-locking)", LP < 0, True)
print(f"   [pin] wedge lower: P_hold = {-LP:.6f} N (push needed to move it right)")

# W1-boundary: tan(alpha*) = (mu1+mu3)/(1-mu1 mu3) = tan(phi1+phi3)
t_star = (m1 + m3) / (1 - m1 * m3)
ck("W1 tan alpha* = 8/15", t_star, F(8, 15))
ck("W1 alpha* deg", deg(math.atan(8 / 15)), 28.072487, 1e-5)
ck("W1 phi1+phi3 deg", deg(math.atan(0.25)) * 2, 28.072487, 1e-5)

# W2 screw jack: p=6mm, r=24mm, mu=0.1, W=10kN
p, r_m, mjs, Wj = 0.006, 0.024, 0.10, 10000.0
t_helix = p / (2 * math.pi * r_m)
ck("W2 tan helix 6dp", t_helix, 0.039789, 1e-6)
tphi = mjs
Q_raise = Wj * (t_helix + tphi) / (1 - t_helix * tphi)
ck("W2 Q_raise", Q_raise, 1403.471594, 1e-4)
Q_lower = Wj * (tphi - t_helix) / (1 + t_helix * tphi)
ck("W2 Q_lower >0 self-locking", Q_lower, 599.726407, 1e-4)
ck("W2 self-locking (tantheta<tangphi)", t_helix < tphi, True)
M_raise = Q_raise * r_m
ck("W2 M_raise", M_raise, 33.683318, 1e-4)
M_lower = Q_lower * r_m
ck("W2 M_lower", M_lower, 14.393409, 1e-4)
eff = Wj * p / (2 * math.pi * M_raise)
ck("W2 efficiency", eff, 0.283497, 1e-4)
ck("W2 eff = tantheta/tan(theta+phi)", eff, t_helix / ((t_helix + tphi) / (1 - t_helix * tphi)), 1e-12)
M_collar = 0.12 * Wj * 0.030
ck("W2 M_collar", M_collar, 36.0, 1e-9)
M_total = M_raise + M_collar
ck("W2 M_total", M_total, 69.683318, 1e-4)
eff_tc = Wj * p / (2 * math.pi * M_total)
ck("W2 eff with collar", eff_tc, 0.137051, 1e-4)
t_helix2 = 0.012 / (2 * math.pi * r_m)
Q_raise2 = Wj * (t_helix2 + tphi) / (1 - t_helix2 * tphi)
ck("W2 double-start tan helix", t_helix2, 0.079577, 1e-6)
ck("W2 double-start Q_raise", Q_raise2, 1810.179668, 1e-3)
Q_back = Wj * (0.03 - t_helix) / (1 + 0.03 * t_helix)
ck("W2 backdrive Q_lower<0", Q_back < 0, True)
ck("W2 backdrive brake force", -Q_back, 97.770653, 1e-3)

# W3 C-clamp: M=6 N·m, r=4mm, p=1.25mm, mu=0.15
t_h3 = 0.00125 / (2 * math.pi * 0.004)
tan_sum3 = (t_h3 + 0.15) / (1 - t_h3 * 0.15)
W3clamp = 6 / (0.004 * tan_sum3)
ck("W3 clamp tan helix", t_h3, 0.049736, 1e-6)
ck("W3 clamp tan(theta+phi)", tan_sum3, 0.201239, 1e-5)
ck("W3 clamp W", W3clamp, 7453.866, 1e-1)

# E9 jack lever: hand 200 N at 500 mm -> M=100; Q=M/r; W from Q
M9 = 200 * 0.5
Q9 = M9 / 0.024
W9 = Q9 * (1 - t_helix * tphi) / (t_helix + tphi)
ck("E9 lever M", M9, 100.0, 1e-9)
ck("E9 Q", Q9, 4166.666667, 1e-4)
ck("E9 W lifted", W9, 29688.286426, 1.0)

# =====================================================================
# 4.3 BELT-PULLEY SYSTEMS AND BRAKE/CLUTCH FRICTION (mech403)
# =====================================================================
print("== 4.3 belts, brakes, clutches ==")

def cap(mu, beta):
    return math.exp(mu * beta)

ck("W1 e^{0.3pi} 6dp", cap(0.3, math.pi), 2.566332, 1e-6)
ck("W1 e^{0.25pi} 6dp", cap(0.25, math.pi), 2.193280, 1e-6)
ck("W1 e^{0.15*6pi} 6dp", cap(0.15, 6 * math.pi), 16.902024, 1e-6)
ck("W1 e^{0.3*1.5pi} 6dp", cap(0.3, 1.5 * math.pi), 4.111207, 1e-6)
ck("W1 full turn e^{0.5*2pi}", cap(0.5, 2 * math.pi), 23.140693, 1e-6)

# W2 hold 5 kN on fixed drum, beta=pi, mu=0.25
T2hold = 5000 / cap(0.25, math.pi)
ck("W2 holding force", T2hold, 2279.690639, 1e-3)
ck("W2 torque on drum (r=0.25)", (5000 - T2hold) * 0.25, 680.077340, 1e-3)

# W3 band brake: torque 600 N·m at r=0.2 -> (T1-T2)=3000; beta=270deg, mu=0.3
ratio_b = cap(0.3, 1.5 * math.pi)
T2b = 3000 / (ratio_b - 1)
ck("W3 band T2", T2b, 964.255950, 1e-2)
T1b = T2b * ratio_b
ck("W3 band T1", T1b, 3964.255950, 1e-2)
ck("W3 band receipt T1-T2", T1b - T2b, 3000.0, 1e-6)
F_act = T1b * 0.08 / 0.4
ck("W3 actuating force", F_act, 792.851190, 1e-2)

# W4 disc clutch: mu=0.25, W=2000, ro=100, ri=60mm, uniform wear
T_wear = 0.25 * 2000 * (0.100 + 0.060) / 2
ck("W4 clutch T uniform wear", T_wear, 40.0, 1e-9)
T_press = (2 / 3) * 0.25 * 2000 * (0.1**3 - 0.06**3) / (0.1**2 - 0.06**2)
ck("W4 clutch T uniform pressure", T_press, 40.833333, 1e-5)
ck("W4 two pairs", T_wear * 2, 80.0, 1e-9)

# W5 flat belt drive: equal 300mm pulleys, 1000 rpm, mu=0.25, Tmax=1200
ratio5 = cap(0.25, math.pi)
T2_5 = 1200 / ratio5
dT5 = 1200 - T2_5
ck("W5 T2", T2_5, 547.125753, 1e-3)
ck("W5 delta T", dT5, 652.874247, 1e-3)
v5 = (2 * math.pi * 1000 / 60) * 0.15
ck("W5 belt speed", v5, 15.707963, 1e-6)
P5 = dT5 * v5
ck("W5 power W", P5, 10255.324685, 1e-2)
tor5 = dT5 * 0.15
ck("W5 torque", tor5, 97.931137, 1e-3)
ck("W5 cross P=T*omega", tor5 * (2 * math.pi * 1000 / 60), P5, 1e-9)

# W6 V-belt: groove half-angle 20deg, mu=0.25 -> mu' = mu/sin20
mu_eff = 0.25 / math.sin(math.radians(20))
ck("W6 mu_eff", mu_eff, 0.730951, 1e-6)
ratio6 = cap(mu_eff, math.pi)
ck("W6 V-belt ratio", ratio6, 9.937849, 1e-4)
ck("W6 flat/V ratio", ratio6 / cap(0.25, math.pi), 4.531044, 1e-4)

# E: unequal pulleys D=400, d=200, C=600: alpha=arcsin((D-d)/(2C)); small wrap
al = math.asin((0.4 - 0.2) / (2 * 0.6))
th_small = math.pi - 2 * al
th_big = math.pi + 2 * al
ck("E arcsin(1/6) deg", deg(al), 9.594068, 1e-6)
ck("E small wrap deg", deg(th_small), 160.811864, 1e-5)
ck("E big wrap deg", deg(th_big), 199.188134, 1e-5)
ck("E small wrap rad", th_small, 2.806696, 1e-6)

# E: rope 3 wraps dock capstan: 500 N pull holds?
hold = 500 * cap(0.15, 6 * math.pi)
ck("E capstan hold 500N x ratio", hold, 8451.012086, 1e-3)

# =====================================================================
# 4.4 ROLLING RESISTANCE PRICED (mech404)
# =====================================================================
print("== 4.4 rolling resistance ==")

P_roll = F(500) * F(5, 10000) / F(3, 10)
ck("W1 P_roll", P_roll, F(5, 6))            # 0.833333 N
P_slide4 = F(500) * F(3, 10)
ck("W1 P_slide", P_slide4, F(150))
ck("W1 ratio roll/slide = 1/180", P_slide4 / P_roll, F(180))

P_wheel = F(800) * (F(4, 10000) + F(12, 100) * F(2, 100)) / F(4, 10)
ck("W2 P wheel+journal", P_wheel, F(28, 5))   # 5.6 N
ck("W2 journal term mm", F(12, 100) * F(2, 100), F(24, 10000))  # 0.12*0.02 m = 2.4 mm
ck("W2 journal dominates (2.4>0.4)", F(24, 10000) > F(4, 10000), True)

ck("W3 couple W*delta", F(500) * F(5, 10000), F(1, 4))   # 0.25 N·m

M_wear4 = F(2, 10) * F(900) * (F(50, 1000) + F(25, 1000)) / 2
ck("W4 collar uniform wear", M_wear4, F(27, 4))          # 6.75
M_press4 = F(2, 3) * F(2, 10) * F(900) * (F(125000 - 15625, 10**9)) / (F(2500 - 625, 10**6))
ck("W4 uniform pressure", M_press4, F(7))                # 7.0
M_end_p = F(2, 3) * F(2, 10) * F(900) * F(50, 1000)
ck("W4 end bearing pressure", M_end_p, F(6))
M_end_w = F(2, 10) * F(900) * F(50, 1000) / 2
ck("W4 end bearing wear", M_end_w, F(9, 2))              # 4.5

sin_g = 1 / math.sqrt(101)
F_grade = 12000 * sin_g
ck("W5 grade force", F_grade, 1194.045, 1e-3)
P_roll5 = 12000 * 0.0006 / 0.3
ck("W5 rolling force", P_roll5, 24.0, 1e-9)
ck("W5 grade/rolling", F_grade / 24.0, 49.752, 1e-3)
g = 9.80665
a_tip = g * 1.2 / 0.55
ck("W5 a_tip", a_tip, 21.396327, 1e-5)
ck("W5 a_mu dry", 0.7 * g, 6.864655, 1e-5)
ck("W5 slides first (6.86<21.40)", 0.7 * g < a_tip, True)

P_rail = 100000 * 0.00025 / 0.45
ck("W6 rail P", P_rail, 55.555556, 1e-5)
ck("W6 slide 100kN at mu=0.2", 100000 * 0.2, 20000.0, 1e-9)
ck("W6 ratio", 20000 / P_rail, 360.0, 1e-3)

P_bearing = 800 * (0.0004 + 0.001 * 0.02) / 0.4
ck("W7 P with bearing", P_bearing, 0.84, 1e-9)
ck("W7 saving vs journal", 5.6 / 0.84, 6.666667, 1e-4)

# =====================================================================
print(f"\n{PASS} passed, {FAIL} failed")
if FAILNAMES:
    print("FAILED:", FAILNAMES)
sys.exit(1 if FAIL else 0)
