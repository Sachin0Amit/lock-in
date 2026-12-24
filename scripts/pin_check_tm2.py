#!/usr/bin/env python3
"""pin_check_tm2.py — ENG RUN 38 pin engine for theory-of-machines ch.2
'Velocity Analysis' (3 seats, tom201..tom203). Every witness number the
chapter will carry is computed HERE at double precision and printed at the
7-decimal rounding; the lessons quote the engine, never hand arithmetic
(the bank-first law; the pin_check_tm1.py pattern). Census families:
C1 the instantaneous-centre census on the CARRIED workshop four-bar
   (ch.1's 150/60/120/100 register reused at the theta=60 velocity station,
   crank 120 rpm) + the carried engine slider-crank (r 50 / l 200 at
   theta=60, omega 20 rad/s — I14 at infinity, the straight-slider case);
C2 the relative-velocity polygon + velocity-image reads on the SAME
   registers (two methods, one answer — the chapter's internal-consistency
   witnesses) + the midpoint image ratios;
C3 the turbo-machinery velocity capstone on OUR NEW registers: the Pelton
   wheel (H 120 m, Cv 0.98, u/V1 = 0.46, k 0.85, outlet deviation 15 deg,
   N 600 rpm, Q 0.15 m3/s x 2 jets), the Kaplan (N 120 rpm, P 10,000 kW,
   H 12 m, eta_o 0.90, Vf 5 m/s, boss ratio 0.4, guide-vane alpha 30 deg),
   and the reciprocating-pump register (bore 100 mm = the ch.1 stroke,
   stroke 100 mm, N 40 rpm, Cd 0.97, rod 10 mm; the gear pump 16 cm3/rev
   at 1450 rpm, eta_vol 0.95).
Run: python3 scripts/pin_check_tm2.py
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


def pin_exact(name, got, want):
    pin(name, got, want, tol=5e-7)


print("== C1a the IC census (seat 2.1) ==")
for n_links, w in [(3, 3), (4, 6), (6, 15)]:
    pin_exact(f"C1a N({n_links} links) = n(n-1)/2", n_links * (n_links - 1) // 2, w)
pin_exact("C1a four-bar primary centres (2 fixed + 2 permanent)", 2 + 2, 4)
pin_exact("C1a four-bar secondary centres (I13 + I24)", 6 - 4, 2)

print("== C1b the carried four-bar at the theta=60 velocity station ==")
# the ch.1 workshop register: ground AD 150, crank AB 60, coupler BC 120,
# rocker CD 100 (mm); crank angle 60 deg from AD; crank speed 120 rpm.
d_g, a_c, b_c, c_c = 150.0, 60.0, 120.0, 100.0
theta = math.radians(60.0)
N2 = 120.0
omega2 = 2 * math.pi * N2 / 60.0
pin("C1b omega2 = 2*pi*120/60 rad/s", omega2, 12.5663706)
A = (0.0, 0.0)
D = (d_g, 0.0)
B = (a_c * math.cos(theta), a_c * math.sin(theta))
pin("C1b Bx = 60*cos60", B[0], 30.0)
pin("C1b By = 60*sin60", B[1], 51.9615242)

# locate C: |BC| = 120, |DC| = 100 (upper branch of the two assemblies)
r0, r1 = b_c, c_c
bd = math.hypot(D[0] - B[0], D[1] - B[1])
pin("C1b BD (the configuration diagonal)", bd, 130.7669683)
a_ = (r0 * r0 - r1 * r1 + bd * bd) / (2 * bd)
h_ = math.sqrt(max(0.0, r0 * r0 - a_ * a_))
ux, uy = (D[0] - B[0]) / bd, (D[1] - B[1]) / bd
mx, my = B[0] + a_ * ux, B[1] + a_ * uy
C_up = (mx + h_ * (-uy), my + h_ * (ux))
C_dn = (mx - h_ * (-uy), my - h_ * (ux))
C = C_up if C_up[1] > C_dn[1] else C_dn
pin("C1b Cx", C[0], 140.1751063)
pin("C1b Cy", C[1], 99.5161869)
# re-verify the two closure lengths
pin("C1b |BC| closure = 120", math.hypot(C[0] - B[0], C[1] - B[1]), 120.0)
pin("C1b |DC| closure = 100", math.hypot(C[0] - D[0], C[1] - D[1]), 100.0)


def line_x(p1, p2, p3, p4):
    """intersection of line p1-p2 with line p3-p4 (double precision)."""
    x1, y1 = p1; x2, y2 = p2; x3, y3 = p3; x4, y4 = p4
    den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
    px = ((x1 * y2 - y1 * x2) * (x3 - x4) - (x1 - x2) * (x3 * y4 - y3 * x4)) / den
    py = ((x1 * y2 - y1 * x2) * (y3 - y4) - (y1 - y2) * (x3 * y4 - y3 * x4)) / den
    return (px, py)


I13 = line_x(A, B, D, C)          # Kennedy: line I12-I23 (A-B) x line I14-I34 (D-C)
I24 = line_x(B, C, A, D)          # Kennedy: line I23-I34 (B-C) x line I12-I14 (A-D)
pin("C1b I13x", I13[0], 128.0957029)
pin("C1b I13y", I13[1], 221.8682657)
pin("C1b I24 on the ground line (y=0)", I24[1], 0.0)
pin("C1b I24x (behind A — the centre is OUTSIDE the drawing)", I24[0], -90.3849660)


def dist(p, q):
    return math.hypot(p[0] - q[0], p[1] - q[1])


I13B = dist(I13, B)
I13C = dist(I13, C)
pin("C1b I13B", I13B, 196.1914059)
pin("C1b I13C", I13C, 122.9469120)
I24A = dist(I24, A)
I24D = dist(I24, D)
pin("C1b I24A (radius of I24 about the crank centre)", I24A, 90.3849660)
pin("C1b I24D (radius of I24 about the rocker pivot)", I24D, 240.3849660)

# the velocity reads on the IC road
vB = omega2 * a_c / 1000.0  # m/s (mm -> m)
pin("C1b vB = omega2*AB (m/s)", vB, 0.7539822)
omega3 = vB / (I13B / 1000.0)   # coupler rotates about I13
pin("C1b omega3 = vB/I13B (rad/s)", omega3, 3.8430951)
vC_ic = omega3 * (I13C / 1000.0)
pin("C1b vC via I13 (m/s)", vC_ic, 0.4724967)
omega4_rocker = vC_ic / (c_c / 1000.0)
pin("C1b omega4 = vC/CD (rad/s)", omega4_rocker, 4.7249668)

# the angular-velocity-ratio cross road: v(I24) read on link 2 vs link 4
# (the point I24 rides the crank at radius I24-A about I12, and the rocker
# at radius I24-D about I14; zero relative velocity there joins the reads)
v_I24_l2 = omega2 * (I24A / 1000.0)
v_I24_l4 = omega4_rocker * (I24D / 1000.0)
pin("C1b v(I24) on the crank road (m/s)", v_I24_l2, 1.1358110)
pin("C1b v(I24) on the rocker road (m/s)", v_I24_l4, 1.1358110)
pin("C1b the two roads AGREE (machine precision)",
    v_I24_l2 - v_I24_l4, 0.0, tol=1e-9)
omega4_ratio_road = omega2 * I24A / I24D
pin("C1b omega4 via the I24 ratio road", omega4_ratio_road, 4.7249668)
pin("C1b ratio road == rocker road (machine precision)",
    omega4_ratio_road - omega4_rocker, 0.0, tol=1e-9)

print("== C1c the carried engine slider-crank at theta=60, omega=20 ==")
r_s, L_s = 50.0, 200.0
lam = r_s / L_s
omega_s = 20.0
pin_exact("C1c lambda = 0.25", lam, 0.25)
th = math.radians(60.0)
Bp = (r_s * math.cos(th), r_s * math.sin(th))   # crank pin
pin("C1c Bx", Bp[0], 25.0)
pin("C1c By", Bp[1], 43.3012702)
phi = math.asin(lam * math.sin(th))
pin("C1c rod angle phi deg", math.degrees(phi), 12.5039166)
xA = r_s * math.cos(th) + L_s * math.cos(phi)
pin("C1c xA (piston from crank centre, mm)", xA, 220.2562419)
# I13 on the crank line at the vertical through A (I14 at infinity, vertical:
# the straight-slider case of the location rules)
I13s = (xA, xA * math.tan(th))
pin("C1c I13x (the vertical through A)", I13s[0], 220.2562419)
pin("C1c I13y = xA*tan60", I13s[1], 381.4950017)
I13Bs = dist(I13s, Bp)          # = (xA - Bx)/cos60
pin("C1c I13B", I13Bs, 390.5124838)
I13As = dist(I13s, (xA, 0.0))
pin("C1c I13A (the vertical leg)", I13As, 381.4950017)
vBs = omega_s * r_s / 1000.0
pin("C1c vB = 20*0.05 (m/s)", vBs, 1.0)
vA_ic = vBs * I13As / I13Bs
pin("C1c vA via I13 (m/s)", vA_ic, 0.9769086)
omega_rod_ic = vBs / (I13Bs / 1000.0)
pin("C1c omega_rod = vB/I13B (rad/s)", omega_rod_ic, 2.5607376)
# the analytic road: dx/dtheta of the exact piston law from IDC, times omega
dx_dtheta = r_s * math.sin(th) + L_s * (lam ** 2 * math.sin(th) * math.cos(th)
                                        / math.sqrt(1 - lam ** 2 * math.sin(th) ** 2))
vA_an = dx_dtheta / 1000.0 * omega_s
pin("C1c vA analytic road (m/s)", vA_an, 0.9769086)
pin("C1c the two slider-crank roads AGREE (machine precision)",
    vA_ic - vA_an, 0.0, tol=1e-9)

print("== C2a the four-bar velocity polygon + image (seat 2.2) ==")
# solve the polygon algebraically: vB + w3*perp(C-B) = w4*perp(C-D)
# with the ccw cross w x p = w * (-p.y, p.x); lengths mm/1000 -> m.
def perp(v):
    return (-v[1], v[0])


vb_vec = (omega2 * -B[1] / 1000.0, omega2 * B[0] / 1000.0)   # vB = omega2 x (B-A)
pin("C2a vBx (m/s)", vb_vec[0], -0.6529678)
pin("C2a vBy (m/s)", vb_vec[1], 0.3769911)
cb = ((C[0] - B[0]) / 1000.0, (C[1] - B[1]) / 1000.0)
cd = ((C[0] - D[0]) / 1000.0, (C[1] - D[1]) / 1000.0)
pcb, pcd = perp(cb), perp(cd)
# w3*pcb - w4*pcd = -vb_vec
m11, m12 = pcb[0], -pcd[0]
m21, m22 = pcb[1], -pcd[1]
det = m11 * m22 - m12 * m21
rhs1, rhs2 = -vb_vec[0], -vb_vec[1]
w3_poly = (rhs1 * m22 - m12 * rhs2) / det
w4_poly = (m11 * rhs2 - rhs1 * m21) / det
pin("C2a omega3 polygon road (rad/s)", w3_poly, -3.8430951)
pin("C2a omega4 polygon road (rad/s)", w4_poly, 4.7249668)
pin("C2a omega3: polygon == IC road in magnitude (machine precision)",
    abs(w3_poly) - omega3, 0.0, tol=1e-9)
pin("C2a omega4: polygon == rocker road (machine precision)",
    w4_poly - omega4_rocker, 0.0, tol=1e-9)
vC_vec = (w4_poly * pcd[0], w4_poly * pcd[1])
vC_poly = math.hypot(*vC_vec)
pin("C2a vC polygon (m/s)", vC_poly, 0.4724967)
vCB = abs(w3_poly) * b_c / 1000.0
pin("C2a |vC/B| = |omega3|*BC (m/s)", vCB, 0.4611714)
# the Mehmke velocity-image witness: triangle (b, c, o) ~ (B, C, I13) at
# scale |omega3| — the three ratio reads land on ONE number
pin("C2a image: |bc|/|BC| = omega3", vCB / (b_c / 1000.0), 3.8430951)
pin("C2a image: |bo|/|BI13| = omega3", vB / (I13B / 1000.0), 3.8430951)
pin("C2a image: |co|/|CI13| = omega3", vC_poly / (I13C / 1000.0), 3.8430951)
# the coupler midpoint image read (E = midpoint of BC): the vector law
vEx = vb_vec[0] + 0.5 * (vC_vec[0] - vb_vec[0])
vEy = vb_vec[1] + 0.5 * (vC_vec[1] - vb_vec[1])
vE = math.hypot(vEx, vEy)
pin("C2a vE (coupler midpoint, m/s)", vE, 0.5854070)
pin("C2a image ratio |vE-vB|/|vC-vB| = 0.5 EXACT (the vector law)",
    math.hypot(vEx - vb_vec[0], vEy - vb_vec[1]) / vCB, 0.5)

print("== C2b the slider-crank polygon + rod image (seat 2.2) ==")
ap = (xA, 0.0)
abv = (ap[0] - Bp[0], ap[1] - Bp[1])   # A - B (mm)
vBs_vec = (-omega_s * Bp[1] / 1000.0, omega_s * Bp[0] / 1000.0)  # ccw crank
pin("C2b vBx (m/s)", vBs_vec[0], -0.8660254)
pin("C2b vBy (m/s)", vBs_vec[1], 0.5)
# (vAx, 0) = vB_vec + w*perp(A-B)/1000:
#   y: 0 = vBy + w*abv.x/1000        -> w = -vBy*1000/abv.x
#   x: vAx = vBx + w*(-abv.y)/1000
w_rod = -vBs_vec[1] * 1000.0 / abv[0]
vAx = vBs_vec[0] + w_rod * (-abv[1]) / 1000.0
pin("C2b omega_rod polygon road (rad/s)", w_rod, -2.5607376)
pin("C2b |omega_rod| polygon == IC road (machine precision)",
    abs(w_rod) - omega_rod_ic, 0.0, tol=1e-9)
pin("C2b vA polygon road (m/s, toward IDC)", vAx, -0.9769086)
pin("C2b |vA| polygon == IC road (machine precision)",
    abs(vAx) - vA_ic, 0.0, tol=1e-9)
# the rod image: E = midpoint of the rod
vExs = vBs_vec[0] + 0.5 * (vAx - vBs_vec[0])
vEys = vBs_vec[1] + 0.5 * (0.0 - vBs_vec[1])
pin("C2b vE rod-midpoint x (m/s)", vExs, -0.9214670)
pin("C2b vE rod-midpoint y (m/s)", vEys, 0.25)
vEs = math.hypot(vExs, vEys)
pin("C2b |vE| (m/s)", vEs, 0.9547782)
pin("C2b rod image ratio 0.5 EXACT (the vector law)",
    math.hypot(vExs - vBs_vec[0], vEys - vBs_vec[1]) /
    math.hypot(vAx - vBs_vec[0], -vBs_vec[1]), 0.5)

print("== C3a the Pelton register (seat 2.3) ==")
H, Cv = 120.0, 0.98
V1 = Cv * math.sqrt(2 * 9.81 * H)
pin("C3a sqrt(2gH) (m/s)", math.sqrt(2 * 9.81 * H), 48.5221599)
pin("C3a V1 = Cv*sqrt(2gH) (m/s)", V1, 47.5517167)
u_ratio = 0.46
u = u_ratio * V1
pin("C3a u = 0.46*V1 (m/s)", u, 21.8737897)
pin("C3a Vr1 = V1 - u (m/s)", V1 - u, 25.6779270)
k = 0.85
Vr2 = k * (V1 - u)
pin("C3a Vr2 = 0.85*Vr1 (m/s)", Vr2, 21.8262380)
beta_dev = math.radians(15.0)   # outlet deviation from the straight reversal
Vw2 = u - Vr2 * math.cos(beta_dev)
pin("C3a Vw2 = u - Vr2*cos15 (m/s)", Vw2, 0.7912627)
eta_h = 2 * u * (V1 - Vw2) / (V1 ** 2)
pin("C3a eta_h = 2u(V1-Vw2)/V1^2", eta_h, 0.9046912)
eta_ideal = 4 * u * (V1 - u) / V1 ** 2
pin("C3a eta_ideal (frictionless u-turn) = 4u(V1-u)/V1^2", eta_ideal, 0.9936)
pin_exact("C3a the u/V1 register (0.46 vs the 0.50 optimum)", u_ratio, 0.46)
N_p = 600.0
D_p = 60 * u / (math.pi * N_p)
pin("C3a D = 60u/(pi*N) (m)", D_p, 0.6962644)
Q_jet = 0.15
d_jet = math.sqrt(4 * Q_jet / (math.pi * V1))
pin("C3a d_jet = sqrt(4Q/(pi*V1)) (m)", d_jet, 0.0633749)
m_ratio = D_p / d_jet
pin("C3a jet ratio m = D/d", m_ratio, 10.9864294)
P_jet = 1000 * 9.81 * Q_jet * H  # water power per jet (W)
pin("C3a water power per jet (kW)", P_jet / 1000.0, 176.58)
P_shaft = eta_h * 2 * P_jet
pin("C3a shaft power both jets (kW)", P_shaft / 1000.0, 319.5007293)
pin("C3a hydraulic-power share = eta_h of the available", P_shaft / (2 * P_jet),
    0.9046912)

print("== C3b the Kaplan register (seat 2.3) ==")
N_k, P_k, H_k = 120.0, 10000.0, 12.0
Ns = N_k * math.sqrt(P_k) / (H_k ** 1.25)
pin("C3b H^1.25 = 12^1.25", H_k ** 1.25, 22.3345166)
pin("C3b Ns = N*sqrt(P)/H^1.25 (metric, kW)", Ns, 537.2849659)
pin_exact("C3b Ns sits in the Kaplan/propeller band (300..1200)",
          1 if 300 < Ns < 1200 else 0, 1)
eta_o = 0.90
Q_k = P_k * 1000 / (1000 * 9.81 * H_k * eta_o)
pin("C3b Q = P/(rho g H eta_o) (m3/s)", Q_k, 94.3859252)
Vf, boss = 5.0, 0.4
D_k = math.sqrt(Q_k / ((math.pi / 4) * (1 - boss ** 2) * Vf))
pin("C3b D = sqrt(Q/((pi/4)(1-boss^2)Vf)) (m)", D_k, 5.3491408)
u_tip = math.pi * D_k * N_k / 60.0
pin("C3b u_tip = piDN/60 (m/s)", u_tip, 33.6096431)
alpha = math.radians(30.0)
Vw1 = Vf / math.tan(alpha)
pin("C3b Vw1 = Vf/tan30 (m/s)", Vw1, 8.6602540)
Vr1_w = u_tip - Vw1
pin("C3b Vr1 whirl = u - Vw1 (m/s)", Vr1_w, 24.9493891)
Vr1 = math.hypot(Vr1_w, Vf)
pin("C3b Vr1 = hypot(Vr1w, Vf) (m/s)", Vr1, 25.4454714)
beta1 = math.degrees(math.asin(Vf / Vr1))
pin("C3b blade inlet angle beta1 deg (from the tangential)", beta1, 11.3322821)
pin("C3b Euler work u*Vw1 (J/kg)", u_tip * Vw1, 291.0680476)

print("== C3c the reciprocating-pump register (seat 2.3) ==")
# bore 100 mm -> stroke 100 mm = the ch.1 stroke identity 2r EXACT (r = 50)
d_bore = 0.1
A_bore = math.pi / 4 * d_bore ** 2
pin("C3c A = (pi/4)d^2 (m2)", A_bore, 0.0078540)
L_stroke = 0.1
pin_exact("C3c stroke = 2r = 100 mm (the ch.1 identity)", L_stroke * 1000, 100.0)
N_pu = 40.0
Q_th = A_bore * L_stroke * N_pu / 60.0
pin("C3c Q_th single-acting = ALN/60 (m3/s)", Q_th, 0.0005236)
pin("C3c Q_th (L/s)", Q_th * 1000, 0.5235988)
Cd = 0.97
Q_act = Cd * Q_th
pin("C3c Q_act = Cd*Q_th (L/s)", Q_act * 1000, 0.5078908)
pin_exact("C3c slip = 1 - Cd = 3 percent", (1 - Cd) * 100, 3.0)
a_rod = math.pi / 4 * 0.01 ** 2
pin("C3c rod area (m2)", a_rod, 0.0000785)
Q_th2 = (2 * A_bore - a_rod) * L_stroke * N_pu / 60.0
pin("C3c Q_th double-acting = (2A - a)LN/60 (L/s)", Q_th2 * 1000, 1.0419616)
pin("C3c double-acting / single-acting = 2 - a/A = 1.99 EXACT (the identity)",
    Q_th2 / Q_th, 1.99)
omega_pu = 2 * math.pi * N_pu / 60.0
pin("C3c omega pump crank (rad/s)", omega_pu, 4.1887902)
v_p_peak = omega_pu * (r_s / 1000.0)  # at theta=90 the rod term vanishes
pin("C3c v_piston(90 deg) = omega*r (m/s)", v_p_peak, 0.2094395)
v_mean = 2 * L_stroke * N_pu / 60.0
pin("C3c mean piston speed = 2LN/60 (m/s)", v_mean, 0.1333333)
pin("C3c peak/mean = pi/2 EXACT (the SHM identity)", v_p_peak / v_mean,
    math.pi / 2)
dx90 = (r_s * math.sin(math.radians(90)) +
        L_s * (lam ** 2 * math.sin(math.radians(90)) * math.cos(math.radians(90)) /
               math.sqrt(1 - lam ** 2 * math.sin(math.radians(90)) ** 2)))
pin("C3c exact-law check: dx/dtheta at 90 deg = r (the rod term is zero)",
    dx90, 50.0)
# the gear pump register
Vd, N_g, eta_vol = 16.0, 1450.0, 0.95  # cm3/rev, rpm
Q_g_th = Vd * N_g / 60.0  # cm3/s
pin("C3c gear pump Q_th = Vd*N/60 (L/min)", Q_g_th * 60 / 1000.0, 23.2)
Q_g_act = eta_vol * Q_g_th
pin("C3c gear pump Q_act at eta_vol 0.95 (L/min)", Q_g_act * 60 / 1000.0, 22.04)
pin_exact("C3c gear-pump volumetric loss = 5 percent", (1 - eta_vol) * 100, 5.0)

print(f"\npin_check_tm2: {n_checks - len(fails)}/{n_checks} checks, {len(fails)} FAIL")
if fails:
    for f in fails:
        print("  FAIL", f)
    raise SystemExit(1)
print("ALL GREEN")
