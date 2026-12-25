#!/usr/bin/env python3
"""pin_check_tm3.py — ENG RUN 41 pin engine for theory-of-machines ch.3
'Acceleration Analysis' (4 seats, tom301..tom304). Every witness number the
chapter will carry is computed HERE from the raw registers (no rounded
intermediates) at double precision and checked against the banked plan
ledger (7-decimal rounding); the lessons quote the engine, never hand
arithmetic (the bank-first law; the pin_check_tm2.py pattern). Census
families:
C1 the acceleration polygon on the CARRIED workshop four-bar (ch.1's
   150/60/120/100 register at the theta=60 station, crank 120 rpm) — the
   velocity field recomputed from primitives, then the three-component
   reads (aB, radial a^r, tangential a^t), the tangential magnitudes, the
   angular accelerations alpha3/alpha4 with their honest speed-up /
   slow-down senses, the total |aC| and the coupler-midpoint image |aE|;
C2 the acceleration polygon on the CARRIED engine slider-crank (r 50 /
   l 200 at theta=60, omega 20 rad/s) — aB = omega^2 r EXACT, the rod's
   radial/tangential split, alpha_rod, the piston acceleration |aA|, the
   analytic TWO-law comparison (approximate aP = omega^2 r (cos t +
   cos 2t/n) vs the exact differentiated law, miss 0.0022314) and the
   two zero-crossing poses;
C3 the Coriolis register on the NEW crank-and-slotted-lever quick-return
   (crank 50 mm at 120 rpm, lever pivot 100 mm below the crank centre,
   theta=60): the slide/perpendicular velocity split, omega_lever, the
   Coriolis component 2*omega*v EXACT-read, the full inverted-slider
   polygon (METU's equation made numeric), alpha_lever, |aQ|;
C4 Klein's construction on the SAME engine register — the velocity
   triangle OCM (OM/CM by pure line intersection) and the acceleration
   quadrilateral CQNO (two circles, radical-axis chord KL, N and Q) with
   EVERY length machine-checked against the C2 polygon road (three roads,
   one answer) and the D-midpoint images checked against the polygon
   image road;
C5 the D'Alembert ledger — piston inertia forces (exact + approximate +
   the IDC/ODC extremes + the zero-crossing poses), the turning-moment
   identity T = F_p x OM by two roads, the four-bar coupler inertia
   (FI3, TI3, offset h) and the engine-rod inertia (FI_rod, TI_rod,
   h_rod).
Run: python3 scripts/pin_check_tm3.py
"""
import math

fails = []
n_checks = 0


def pin(name, got, want, tol=5e-7):
    """want carries the master-plan value (7-dec rounding); got is the
    engine's fresh double-precision read."""
    global n_checks
    n_checks += 1
    g = round(got, 7)
    ok = abs(got - want) <= tol
    if not ok:
        fails.append(f"{name}: engine {g} vs plan {round(want, 7)}")
    print(f"{'PASS' if ok else 'FAIL'} {name}: {g}")


def pin_close(name, a, b, tol=2e-6):
    """two engine roads must agree at machine precision."""
    global n_checks
    n_checks += 1
    ok = abs(a - b) <= tol
    if not ok:
        fails.append(f"{name}: roads differ {round(a, 9)} vs {round(b, 9)}")
    print(f"{'PASS' if ok else 'FAIL'} {name}: {round(a, 7)} == {round(b, 7)}")


# ---------------- shared helpers (the RUN 40 engine's exact toolkit) ----
def unit(p, q):
    dx, dy = q[0] - p[0], q[1] - p[1]
    d = math.hypot(dx, dy)
    return (dx / d, dy / d)


def perp(u):
    return (-u[1], u[0])


def line_x(p1, p2, p3, p4):
    x1, y1 = p1; x2, y2 = p2; x3, y3 = p3; x4, y4 = p4
    den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
    px = ((x1 * y2 - y1 * x2) * (x3 - x4) - (x1 - x2) * (x3 * y4 - y3 * x4)) / den
    py = ((x1 * y2 - y1 * x2) * (y3 - y4) - (y1 - y2) * (x3 * y4 - y3 * x4)) / den
    return (px, py)


print("== C1 the workshop four-bar at the theta=60 acceleration station ==")
# the carried register: ground AD 150, crank AB 60, coupler BC 120, rocker
# CD 100 (mm); crank angle 60 deg from AD; crank speed 120 rpm.
d_g, a_c, b_c, c_c = 150.0, 60.0, 120.0, 100.0
theta = math.radians(60.0)
N2 = 120.0
omega2 = 2 * math.pi * N2 / 60.0
A = (0.0, 0.0)
Dp = (d_g, 0.0)
B = (a_c * math.cos(theta), a_c * math.sin(theta))
pin("C1 Bx = 60*cos60", B[0], 30.0)
pin("C1 By = 60*sin60", B[1], 51.9615242)
r0, r1 = b_c, c_c
bd = math.hypot(Dp[0] - B[0], Dp[1] - B[1])
pin("C1 BD (configuration diagonal)", bd, 130.7669683)
a_ = (r0 * r0 - r1 * r1 + bd * bd) / (2 * bd)
h_ = math.sqrt(max(0.0, r0 * r0 - a_ * a_))
ux, uy = (Dp[0] - B[0]) / bd, (Dp[1] - B[1]) / bd
mx, my = B[0] + a_ * ux, B[1] + a_ * uy
C_up = (mx + h_ * (-uy), my + h_ * (ux))
C_dn = (mx - h_ * (-uy), my - h_ * (ux))
C = C_up if C_up[1] > C_dn[1] else C_dn
pin("C1 Cx", C[0], 140.1751063)
pin("C1 Cy", C[1], 99.5161869)
# the velocity field FROM PRIMITIVES (no rounded ch.2 constants):
vB = omega2 * (a_c / 1000.0)
pin("C1 vB = omega2*AB (m/s)", vB, 0.7539822)
# velocity polygon: vC = vB + v_C/B (v_C/B ⟂ CB) and |v_C| ⟂ CD
CBh = unit(C, B)
DCh = unit(C, Dp)
pCB = perp(CBh)
pDC = perp(DCh)
OBh = unit(A, B)
vBv = tuple(omega2 * (a_c / 1000.0) * x for x in perp(OBh))
# solve (s, t): vBv + s*pCB = t*pDC   [v_C/B = s*pCB, v_C = t*pDC]
rx_ = -vBv[0]; ry_ = -vBv[1]
det_v = pCB[0] * (-pDC[1]) - pCB[1] * (-pDC[0])
s_v = (rx_ * (-pDC[1]) - (-pDC[0]) * ry_) / det_v
t_v = (pCB[0] * ry_ - pCB[1] * rx_) / det_v
vCB = abs(s_v)
vC = abs(t_v)
pin("C1 vCB = |v_C/B| (m/s)", vCB, 0.4611714)
pin("C1 vC (m/s)", vC, 0.4724967)
omega3 = vCB / (b_c / 1000.0)
omega4 = vC / (c_c / 1000.0)
pin("C1 omega3 (rad/s)", omega3, 3.8430951)
pin("C1 omega4 (rad/s)", omega4, 4.7249668)
# accelerations: aB (crank uniform) + the two radial seeds + 2 tangentials
aBm = omega2 ** 2 * (a_c / 1000.0)
pin("C1 aB = omega2^2*AB (m/s2)", aBm, 9.4748202)
aBv = tuple(aBm * x for x in unit(B, A))          # radial B->A
arCB = vCB ** 2 / (b_c / 1000.0)
pin("C1 a^r_C/B = vCB^2/BC", arCB, 1.7723256)
arCD = vC ** 2 / (c_c / 1000.0)
pin("C1 a^r_C/D = vC^2/CD", arCD, 2.2325311)
arCBv = tuple(arCB * x for x in CBh)              # C->B
arCDv = tuple(arCD * x for x in DCh)              # C->D
rhs = (
    arCDv[0] - aBv[0] - arCBv[0],
    arCDv[1] - aBv[1] - arCBv[1],
)
M11, M12 = pCB[0], -pDC[0]
M21, M22 = pCB[1], -pDC[1]
det = M11 * M22 - M12 * M21
t1 = (rhs[0] * M22 - M12 * rhs[1]) / det      # tangential along pCB
t2 = (M11 * rhs[1] - M21 * rhs[0]) / det      # tangential along pDC
pin("C1 a^t_C/B (m/s2)", t1, -6.3056089)
pin("C1 a^t_C/D (m/s2)", t2, -9.1269719)
alpha3 = t1 / (b_c / 1000.0)
alpha4 = t2 / (c_c / 1000.0)
pin("C1 alpha3 = a^t_C/B/BC (rad/s2)", alpha3, -52.5467408)
pin("C1 alpha4 = a^t_C/D/CD (rad/s2)", alpha4, -91.2697195)
aCv = (arCDv[0] + t2 * pDC[0], arCDv[1] + t2 * pDC[1])
pin("C1 |aC| (m/s2)", math.hypot(*aCv), 9.396053)
pin("C1 aCx", aCv[0], -8.8634707)
pin("C1 aCy", aCv[1], -3.1184451)
# the honest senses: dot(a^t, v) > 0 means speeding up
vCv = tuple(vC * x for x in perp(unit(Dp, C)))
dot4 = (t2 * pDC[0]) * vCv[0] + (t2 * pDC[1]) * vCv[1]
pin("C1 sense: a^t_CD dot vC (rocker SPEEDING up when +)", dot4, 4.3124639)
vBv_fb = tuple(vB * x for x in perp(OBh))
vCBv = (vCv[0] - vBv_fb[0], vCv[1] - vBv_fb[1])
pin("C1 |vCB vector| consistency", math.hypot(*vCBv), vCB, tol=2e-9)
dot3 = (t1 * pCB[0]) * vCBv[0] + (t1 * pCB[1]) * vCBv[1]
pin("C1 sense: a^t_CB dot vCB (coupler SLOWING when -)", dot3, -2.9079666)
aEv = (0.5 * (aBv[0] + aCv[0]), 0.5 * (aBv[1] + aCv[1]))
pin("C1 |aE| coupler midpoint (m/s2)", math.hypot(*aEv), 8.8489296)
pin("C1 aEx", aEv[0], -6.8004404)
pin("C1 aEy", aEv[1], -5.6619401)

print("== C2 the engine slider-crank at the theta=60 acceleration station ==")
r_s, l_s, om = 0.050, 0.200, 20.0
lam = r_s / l_s
th = math.radians(60.0)
Bp = (r_s * math.cos(th), r_s * math.sin(th))
pin("C2 Bx (mm)", Bp[0] * 1000, 25.0)
pin("C2 By (mm)", Bp[1] * 1000, 43.3012702)
xA = r_s * math.cos(th) + math.sqrt(l_s ** 2 - (r_s * math.sin(th)) ** 2)
pin("C2 xA (mm)", xA * 1000, 220.2562419)
Ap = (xA, 0.0)
vB2 = om * r_s
pin("C2 vB (m/s)", vB2, 1.0)
rod_u = unit(Ap, Bp)
rod_p = perp(rod_u)
OBh2 = unit((0, 0), Bp)
vBv2 = tuple(om * r_s * x for x in perp(OBh2))
s_rod = -vBv2[1] / rod_p[1]
vA_x = vBv2[0] + s_rod * rod_p[0]
pin("C2 vA (m/s; - = toward IDC)", vA_x, -0.9769086)
pin("C2 vAB (m/s)", abs(s_rod), 0.5121475)
omega_rod = abs(s_rod) / l_s
pin("C2 omega_rod (rad/s)", omega_rod, 2.5607376)
arAB = s_rod ** 2 / l_s
pin("C2 a^r_A/B = vAB^2/l", arAB, 1.3114754)
aBm2 = om ** 2 * r_s
pin("C2 aB = omega^2*r (m/s2)", aBm2, 20.0)
aBv2 = tuple(aBm2 * x for x in unit(Bp, (0, 0)))
arv2 = tuple(arAB * x for x in rod_u)
tt = -(aBv2[1] + arv2[1]) / rod_p[1]
pin("C2 a^t_A/B (m/s2)", tt, -17.4504693)
pin("C2 alpha_rod = a^t/l (rad/s2)", tt / l_s, -87.2523467)
aAx = aBv2[0] + arv2[0] + tt * rod_p[0]
pin("C2 aA x-read (m/s2; - = toward IDC)", aAx, -7.5022314)
pin("C2 |aA| (m/s2)", abs(aAx), 7.5022314)
pin("C2 |a_A/B| = hypot(r, t)", math.hypot(arAB, tt), 17.4996814)
aDv = (0.5 * (aBv2[0] + aAx), 0.5 * (aBv2[1] + 0.0))
pin("C2 |aD| rod midpoint (m/s2)", math.hypot(*aDv), 12.3118652)
pin("C2 aDx", aDv[0], -8.7511157)
pin("C2 aDy", aDv[1], -8.660254)
pin("C2 piston a*v (speeding up when +)", vA_x * aAx, 7.3289943)
# the analytic companion laws (IDC convention, + = speeding up)
n_n = l_s / r_s
pin("C2 n = l/r", n_n, 4.0)
aP_approx = om ** 2 * r_s * (math.cos(th) + math.cos(2 * th) / n_n)
pin("C2 aP approximate law (m/s2)", aP_approx, 7.5)
s0 = math.sqrt(l_s ** 2 - (r_s * math.sin(th)) ** 2)
sd = -r_s ** 2 * math.sin(th) * math.cos(th) / s0


def sdd_of(t):
    s0_ = math.sqrt(l_s ** 2 - (r_s * math.sin(t)) ** 2)
    sd_ = -r_s ** 2 * math.sin(t) * math.cos(t) / s0_
    return -r_s ** 2 * ((math.cos(t) ** 2 - math.sin(t) ** 2) / s0_
                        - math.sin(t) * math.cos(t) * sd_ / s0_ ** 2)


xdd = -r_s * math.cos(th) + sdd_of(th)
aP_exact = -om ** 2 * xdd
pin("C2 aP exact law (m/s2)", aP_exact, 7.5022314)
pin("C2 approximate-law miss (m/s2)", aP_exact - aP_approx, 0.0022314)
pin_close("C2 polygon road == exact law", abs(aAx), aP_exact, tol=1e-8)
lo2, hi2 = 1.0, 1.5
for _ in range(80):
    mt = (lo2 + hi2) / 2
    if (-r_s * math.cos(lo2) + sdd_of(lo2)) * (-r_s * math.cos(mt) + sdd_of(mt)) <= 0:
        hi2 = mt
    else:
        lo2 = mt
pin("C2 exact zero-crossing pose (deg)", math.degrees(lo2), 76.7209779)

print("== C3 the slotted-lever quick-return: the Coriolis register ==")
O2 = (0.0, -100.0)
Pq = (50.0 * math.cos(theta), 50.0 * math.sin(theta))  # the QR crank 50 mm
pin("C3 Px (mm)", Pq[0], 25.0)
pin("C3 Py (mm)", Pq[1], 43.3012702)
d_O2P = math.hypot(Pq[0] - O2[0], Pq[1] - O2[1])
pin("C3 O2P (mm)", d_O2P, 145.4656456)
u = unit(O2, Pq)
up = perp(u)
vp = omega2 * 0.050
pin("C3 vP (m/s)", vp, 0.6283185)
OPh = unit((0, 0), Pq)
vPv = tuple(vp * x for x in perp(OPh))
vs = vPv[0] * u[0] + vPv[1] * u[1]
vperp = vPv[0] * up[0] + vPv[1] * up[1]
pin("C3 v_slide (m/s)", vs, 0.215968)
pin("C3 v_perp (m/s)", vperp, 0.5900356)
omL = vperp / (d_O2P / 1000.0)
pin("C3 omega_lever (rad/s)", omL, 4.0561851)
aCor = 2 * omL * abs(vs)
pin("C3 a_Cor = 2*omegaL*v_slide (m/s2)", aCor, 1.7520125)
aPm = omega2 ** 2 * 0.050
pin("C3 aP (m/s2)", aPm, 7.8956835)
aPv2 = tuple(aPm * x for x in unit(Pq, (0, 0)))
arQ = omL ** 2 * (d_O2P / 1000.0)
pin("C3 a^r_Q/O2 = omegaL^2*O2P", arQ, 2.3932936)
arQv = tuple(arQ * x for x in unit(Pq, O2))
w_z = omL
vrel = (abs(vs) * u[0], abs(vs) * u[1])
aCv2 = (2 * (-w_z * vrel[1]), 2 * (w_z * vrel[0]))
pin("C3 a_Cor x (m/s2)", aCv2[0], -1.7259444)
pin("C3 a_Cor y (m/s2)", aCv2[1], 0.3011042)
pin_close("C3 |a_Cor vector| == 2wv", math.hypot(*aCv2), aCor, tol=1e-9)
rx = arQv[0] - aPv2[0] - aCv2[0]
ry = arQv[1] - aPv2[1] - aCv2[1]
det2 = u[0] * (-up[1]) - u[1] * (-up[0])
t3 = (rx * (-up[1]) - (-up[0]) * ry) / det2
t4 = (u[0] * ry - u[1] * rx) / det2
pin("C3 a_slide_rel (m/s2)", t3, 5.0213123)
pin("C3 a^t_lever (m/s2)", t4, 4.4659466)
alphaL = t4 / (d_O2P / 1000.0)
pin("C3 alpha_lever (rad/s2)", alphaL, 30.7010399)
aQv = (arQv[0] + t4 * up[0], arQv[1] + t4 * up[1])
pin("C3 |aQ| (m/s2)", math.hypot(*aQv), 5.066807)
pin("C3 aQx", aQv[0], -4.810814)
pin("C3 aQy", aQv[1], -1.5901579)

print("== C4 Klein's construction on the same engine register ==")
O0 = (0.0, 0.0)
Cc = (Bp[0] * 1000, Bp[1] * 1000)
Pp = (xA * 1000, 0.0)
tM = -Cc[0] / (Pp[0] - Cc[0])
M = (0.0, Cc[1] + tM * (Pp[1] - Cc[1]))
pin("C4 OM (mm)", M[1], 48.8454297)
CM = math.hypot(M[0] - Cc[0], M[1] - Cc[1])
pin("C4 CM (mm)", CM, 25.607376)
pin("C4 vP = omega*OM (m/s)", om * (M[1] / 1000.0), 0.9769086)
pin_close("C4 Klein vP == ch.2 polygon vP", om * (M[1] / 1000.0), abs(vA_x), tol=1e-9)
pin("C4 vPC = omega*CM (m/s)", om * (CM / 1000.0), 0.5121475)
pin_close("C4 Klein vPC == polygon vAB", om * (CM / 1000.0), abs(s_rod), tol=1e-9)
CP = math.hypot(Pp[0] - Cc[0], Pp[1] - Cc[1])
pin("C4 CP (mm)", CP, 200.0)
mid = ((Cc[0] + Pp[0]) / 2, (Cc[1] + Pp[1]) / 2)
d0 = math.hypot(mid[0] - Cc[0], mid[1] - Cc[1])
pin("C4 circle-centre gap (mm)", d0, 100.0)
a_k = (d0 * d0 - CP ** 2 / 4 + CM ** 2) / (2 * d0)
h_k = math.sqrt(max(0.0, CM ** 2 - a_k * a_k))
ux2, uy2 = (mid[0] - Cc[0]) / d0, (mid[1] - Cc[1]) / d0
bx, by = Cc[0] + a_k * ux2, Cc[1] + a_k * uy2
Kk = (bx + h_k * (-uy2), by + h_k * ux2)
Ll = (bx - h_k * (-uy2), by - h_k * ux2)
pin("C4 Kx", Kk[0], 33.6994498)
pin("C4 Ky", Kk[1], 67.3856485)
pin("C4 Lx", Ll[0], 22.7023942)
pin("C4 Ly", Ll[1], 17.7971781)
Nn = line_x(Kk, Ll, (0.0, 0.0), (1000.0, 0.0))
Qq = line_x(Kk, Ll, Cc, Pp)
pin("C4 Nx", Nn[0], 18.7555784)
pin("C4 Qx", Qq[0], 28.200922)
pin("C4 Qy", Qq[1], 42.5914133)
CQ = math.hypot(Qq[0] - Cc[0], Qq[1] - Cc[1])
QN = math.hypot(Nn[0] - Qq[0], Nn[1] - Qq[1])
NO = math.hypot(Nn[0] - O0[0], Nn[1] - O0[1])
CN = math.hypot(Nn[0] - Cc[0], Nn[1] - Cc[1])
pin("C4 CQ (mm)", CQ, 3.2786885)
pin("C4 QN (mm)", QN, 43.6261734)
pin("C4 NO (mm)", NO, 18.7555784)
pin("C4 CN (mm)", CN, 43.7492034)
pin("C4 a^r_CO = w^2*OC (m/s2)", om2_c := om ** 2 * 0.050, 20.0)
pin("C4 a^r_PC = w^2*CQ (m/s2)", om ** 2 * (CQ / 1000.0), 1.3114754)
pin("C4 a^t_PC = w^2*QN (m/s2)", om ** 2 * (QN / 1000.0), 17.4504694)
pin("C4 aP = w^2*NO (m/s2)", om ** 2 * (NO / 1000.0), 7.5022314)
pin("C4 aPC = w^2*CN (m/s2)", om ** 2 * (CN / 1000.0), 17.4996814)
pin_close("C4 Klein a^r == polygon a^r", om ** 2 * (CQ / 1000.0), arAB, tol=1e-8)
pin_close("C4 Klein a^t == polygon a^t", om ** 2 * (QN / 1000.0), abs(tt), tol=1e-8)
pin_close("C4 Klein aP == polygon |aA|", om ** 2 * (NO / 1000.0), abs(aAx), tol=1e-8)
pin_close("C4 Klein aP == exact law", om ** 2 * (NO / 1000.0), aP_exact, tol=1e-8)
D1 = (Cc[0] + 0.5 * (M[0] - Cc[0]), Cc[1] + 0.5 * (M[1] - Cc[1]))
pin("C4 OD1 (mm)", math.hypot(D1[0], D1[1]), 47.7389105)
pin("C4 vD = omega*OD1 (m/s)", om * math.hypot(D1[0], D1[1]) / 1000.0, 0.9547782)
Dmid = (Cc[0] + 0.5 * (Pp[0] - Cc[0]), Cc[1] + 0.5 * (Pp[1] - Cc[1]))
D2 = line_x(Dmid, (Dmid[0] + 50, Dmid[1]), Cc, Nn)
pin("C4 OD2 (mm)", math.hypot(D2[0], D2[1]), 30.7796631)
pin("C4 aD = w^2*OD2 (m/s2)", om ** 2 * math.hypot(D2[0], D2[1]) / 1000.0, 12.3118652)
vDimg = (0.5 * (vBv2[0] + vA_x), 0.5 * (vBv2[1] + 0.0))
pin_close("C4 Klein vD == image road", om * math.hypot(D1[0], D1[1]) / 1000.0,
          math.hypot(*vDimg), tol=1e-8)
aDimg = (0.5 * (aBv2[0] + aAx), 0.5 * (aBv2[1] + 0.0))
pin_close("C4 Klein aD == image road",
          om ** 2 * math.hypot(D2[0], D2[1]) / 1000.0, math.hypot(*aDimg), tol=1e-8)

print("== C5 the D'Alembert ledger ==")
mR = 1.5
pin("C5 FI_piston at 60 deg, exact law (N)", mR * aP_exact, 11.253347)
pin("C5 FI_piston approximate law (N)", mR * aP_approx, 11.25)
pin("C5 a_IDC = w^2 r (1+1/n) (m/s2)", om ** 2 * r_s * (1 + 1 / n_n), 25.0)
pin("C5 FI_IDC (N)", mR * om ** 2 * r_s * (1 + 1 / n_n), 37.5)
pin("C5 a_ODC = w^2 r (-1+1/n) (m/s2)", om ** 2 * r_s * (-1 + 1 / n_n), -15.0)
pin("C5 FI_ODC (N; sign = direction reversed)", mR * om ** 2 * r_s * (-1 + 1 / n_n), -22.5)
lo, hi = 0.0, math.pi
f = lambda t: math.cos(t) + math.cos(2 * t) / n_n
for _ in range(80):
    midt = (lo + hi) / 2
    if f(lo) * f(midt) <= 0:
        hi = midt
    else:
        lo = midt
pin("C5 approximate zero-crossing pose (deg)", math.degrees(lo), 77.0121239)
Fp = mR * aP_exact
pin("C5 Fp piston effort (N)", Fp, 11.253347)
Tq = Fp * (M[1] / 1000.0)
pin("C5 T = Fp*OM (N*m)", Tq, 0.5496746)
pin_close("C5 T road 2 = Fp*vP/omega", Fp * abs(vA_x) / om, Tq, tol=1e-9)
m3, IG3 = 3.0, 0.012
pin("C5 FB FI3 = m3*|aE| (N)", m3 * math.hypot(*aEv), 26.5467888)
pin("C5 FB TI3 = IG3*|alpha3| (N*m)", IG3 * abs(alpha3), 0.6305609)
FI3 = m3 * math.hypot(*aEv)
TI3 = IG3 * abs(alpha3)
pin("C5 FB offset h = TI3/FI3 (mm)", TI3 / FI3 * 1000, 23.7528122)
mrod, IGrod = 2.5, 0.010
pin("C5 SC FI_rod = m*|aD| (N)", mrod * math.hypot(*aDimg), 30.7796631)
pin("C5 SC TI_rod = IG*|alpha_rod| (N*m)", IGrod * abs(tt / l_s), 0.8725235)
FIrod = mrod * math.hypot(*aDimg)
TIrod = IGrod * abs(tt / l_s)
pin("C5 SC h_rod (mm)", TIrod / FIrod * 1000, 28.3474015)

print(f"\npin_check_tm3: {n_checks - len(fails)}/{n_checks} checks, {len(fails)} FAIL")
if fails:
    for f_ in fails:
        print("  FAIL", f_)
    raise SystemExit(1)
print("ALL GREEN")
