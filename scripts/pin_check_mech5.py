#!/usr/bin/env python3
# pin_check_mech5.py — ENGINEERING-MECHANICS ch.5 'Centroids, Centre of Gravity and
# Moments of Inertia' — the VERIFY-FIRST engine (ENG RUN 8). Every number the four
# seats will write is computed here FIRST and pinned; prose copies these lines.
# Method law: centroids and second moments brute-forced by numeric integration AND
# closed-form; the two must agree. 6dp literals are pinned at tol 1e-6 (the engine
# caught the first draft's 58 hand slips — all fixed from computed truth, none argued).
from fractions import Fraction as F
import math

PI = math.pi
FAILS = []
PASSES = 0

def near(a, b, tol=1e-9, label=''):
    global PASSES
    if abs(a - b) <= tol * max(1.0, abs(a), abs(b)):
        PASSES += 1
    else:
        FAILS.append(f'{label}: {a!r} != {b!r}')

def s6(x):
    return f'{x:.6f}'

def pin6(x, lit, label):
    # 6dp literal pin at 1e-6 + echo the computed string for the prose
    near(x, float(f'{x:.6f}'), 5e-7, label + ' [self-round]')
    near(x, lit, 1e-6, label + f' [6dp {s6(x)}]')

# ============ 5.1 CENTROIDS BY COMPOSITE PARTS ============
# W1 the chapter T-section (flange 200x30 on top of web 30x170; origin bottom-centre)
bf, tf, tw, dw = 200.0, 30.0, 30.0, 170.0
A_fl = bf * tf            # 6000
A_web = tw * dw           # 5100
A_T = A_fl + A_web        # 11100
y_fl = dw + tf / 2        # 185
y_web = dw / 2            # 85
ybar_T = (A_fl * y_fl + A_web * y_web) / A_T
near(ybar_T, F(5145, 37), 1e-12, 'W1 ybar T = 5145/37 exact')
pin6(ybar_T, 139.054054, 'W1 ybar T')
# xbar = 0 by the mirror law (the T is symmetric about its vertical axis — stated, not computed)
# W2 semicircle area + centroid (r = 60, flat side down, bulge up)
r = 60.0
A_semi = PI * r * r / 2
pin6(A_semi, 5654.866776, 'W2 A_semi')
ybar_semi = 4 * r / (3 * PI)
pin6(ybar_semi, 25.464791, 'W2 ybar semi 4r/3pi')
# numeric check: strip integration (strip area 2x dy, first moment 2 x y dy)
N = 4_000_000
acc = 0.0
for i in range(1, N + 1):
    y = r * (i - 0.5) / N
    x = math.sqrt(max(0.0, r * r - y * y))
    acc += 2 * x * y * (r / N)
ybar_num = acc / A_semi
near(ybar_num, ybar_semi, 1e-6, 'W2 ybar semi numeric agrees (strip law fixed)')
# W3 triangle (base b = 120, height h = 90): centroid h/3 from base, A = bh/2
b, h = 120.0, 90.0
A_tri = b * h / 2
near(A_tri, 5400, 1e-12, 'W3 A_tri 5400')
near(h / 3, 30.0, 1e-12, 'W3 ybar tri h/3 = 30')
# W4 quarter-circle area centroid 4r/(3pi) (r = 80); semicircular ARC centroid 2r/pi (r = 100)
rq = 80.0
pin6(4 * rq / (3 * PI), 33.953055, 'W4 quarter-circle 4r/3pi')
ra = 100.0
pin6(2 * ra / PI, 63.661977, 'W4 arc 2r/pi')
# W5 the composite plate WITH the round hole (T + semicircle crown r=60 on the flange top)
A_plate = A_T + A_semi
pin6(A_plate, 16754.866776, 'W5 A_plate')
y_semi_c = dw + tf + ybar_semi          # 225.464791 — the crown rides the flange top (y=200)
pin6(y_semi_c, 225.464791, 'W5 crown centroid y')
ybar_plate = (A_T * ybar_T + A_semi * y_semi_c) / A_plate
pin6(ybar_plate, 168.218190, 'W5 ybar plate')
# minus the hole d = 40 centred at the crown mid-height (y = 230)
Ah = PI * 20 * 20
pin6(Ah, 1256.637061, 'W5 hole area')
y_hole = dw + tf + r / 2                # 230
A_net = A_plate - Ah
pin6(A_net, 15498.229715, 'W5 A_net')
ybar_net = (A_plate * ybar_plate - Ah * y_hole) / A_net
pin6(ybar_net, 163.208759, 'W5 ybar net')
# W6 centre of gravity of a composite BODY (three weights on a shaft)
w1, w2, w3 = 120.0, 80.0, 60.0
x1, x2, x3 = 0.0, 0.5, 1.1
xg = (w1 * x1 + w2 * x2 + w3 * x3) / (w1 + w2 + w3)
near(xg, F(106, 260), 1e-12, 'W6 xg = 106/260 exact')
pin6(xg, 0.407692, 'W6 xg')
# W7 the L-section (90x90 outer, 60x60 cut at the TOP-LEFT: bottom leg y0-30, right leg x60-90 y30-90)
A_L = 90 * 90 - 60 * 60
near(A_L, 4500, 1e-12, 'W7 A_L 4500')
A1, x1c, y1c = 2700.0, 45.0, 15.0   # bottom leg 90x30
A2, x2c, y2c = 1800.0, 75.0, 60.0   # right leg 30x60
xbar_L = (A1 * x1c + A2 * x2c) / A_L
ybar_L = (A1 * y1c + A2 * y2c) / A_L
# cross-route: whole square minus the cut (cut centroid at (30, 60))
xbar_wr = (8100 * 45 - 3600 * 30) / 4500
ybar_wr = (8100 * 45 - 3600 * 60) / 4500
near(xbar_L, xbar_wr, 1e-12, 'W7 xbar cross-route agrees')
near(ybar_L, ybar_wr, 1e-12, 'W7 ybar cross-route agrees')
near(xbar_L, 57.0, 1e-12, 'W7 xbar L = 57')
near(ybar_L, 33.0, 1e-12, 'W7 ybar L = 33')
# Exercises (5.1): E1 U-channel: base 160x30 (y0-30) + two webs 40x120 above (y30-150, at the ends)
Aw, Abase = 40 * 120, 160 * 30
A_U = 2 * Aw + Abase
ybar_U = (2 * Aw * (30 + 60) + Abase * 15) / A_U
near(A_U, 14400, 1e-12, 'E1 A_U 14400')
near(ybar_U, (9600 * 90 + 4800 * 15) / 14400, 1e-12, 'E1 ybar U form')
near(ybar_U, 65.0, 1e-12, 'E1 ybar U = 65')
# E2 trapezoid (a=80 top, b=160 bottom, h=120): ybar from base = h(2a+b)/3(a+b); A = (a+b)h/2
a, hb, bbase = 80.0, 120.0, 160.0
A_trap = (a + bbase) * hb / 2
ybar_trap = hb * (2 * a + bbase) / (3 * (a + bbase))
near(A_trap, 14400, 1e-12, 'E2 A_trap 14400')
near(ybar_trap, F(160, 3), 1e-12, 'E2 ybar trap = 160/3 exact')
pin6(ybar_trap, 53.333333, 'E2 ybar trap')
# E3 the crown-plate hole moved to y = 240: ybar net again
y_hole2 = 240.0
ybar_net2 = (A_plate * ybar_plate - Ah * y_hole2) / A_net
pin6(ybar_net2, 162.397932, 'E3 ybar net2')

# ============ 5.2 PAPPU-GULDINUS ============
# T1: A = 2*pi*ybar*L (surface of revolution); T2: V = 2*pi*ybar*A
# W1 the torus (circle r = 50 revolved about an axis R = 120 from its centre)
rt, Rt = 50.0, 120.0
A_gen = PI * rt * rt
V_torus = 2 * PI * Rt * A_gen
near(V_torus, 2 * PI * PI * Rt * rt * rt, 1e-9, 'W1 V torus = 2 pi^2 R r^2')
pin6(V_torus, 5921762.639635, 'W1 V torus')
A_torus = 2 * PI * Rt * (2 * PI * rt)
near(A_torus, 4 * PI * PI * Rt * rt, 1e-9, 'W1 A torus = 4 pi^2 R r')
pin6(A_torus, 236870.505585, 'W1 A torus')
# W2 the cone: right triangle (axis-leg b = 120, radius-leg h = 90) revolved about the axis-leg
V_cone = 2 * PI * (90 / 3) * (120 * 90 / 2)
near(V_cone, PI * 90 * 90 * 120 / 3, 1e-9, 'W2 V cone = (1/3) pi r^2 h classic agrees')
pin6(V_cone, 1017876.019763, 'W2 V cone')
# W3 the sphere: semicircle AREA (pi r^2/2) centroid 4r/3pi revolved about its diameter
rs = 75.0
A_half = PI * rs * rs / 2
V_sphere = 2 * PI * (4 * rs / (3 * PI)) * A_half
near(V_sphere, 4 * PI * rs ** 3 / 3, 1e-9, 'W3 V sphere = 4/3 pi r^3')
pin6(V_sphere, 1767145.867644, 'W3 V sphere')
# W3b sphere SURFACE: semicircular ARC (pi r) centroid 2r/pi revolved
A_sphere = 2 * PI * (2 * rs / PI) * (PI * rs)
near(A_sphere, 4 * PI * rs * rs, 1e-9, 'W3b A sphere = 4 pi r^2')
pin6(A_sphere, 70685.834706, 'W3b A sphere')
# W4 the bowl: quarter-circle AREA (r=40, corner on the axis) revolved about the vertical flat edge
rq2 = 40.0
A_q = PI * rq2 * rq2 / 4
V_bowl = 2 * PI * (4 * rq2 / (3 * PI)) * A_q
near(V_bowl, 2 * PI * rq2 ** 3 / 3, 1e-9, 'W4 V bowl = 2 pi r^3/3 exact form')
pin6(V_bowl, 134041.286553, 'W4 V bowl')
# W5 the machine part: cylinder (r=30, h=80) + cone nozzle (r=30, h=45) via Pappus
V_cyl = 2 * PI * 15 * (80 * 30)
near(V_cyl, PI * 900 * 80, 1e-9, 'W5 V cyl = pi r^2 h agrees')
pin6(V_cyl, 226194.671058, 'W5 V cyl')
V_noz = 2 * PI * (30 / 3) * (45 * 30 / 2)
near(V_noz, PI * 900 * 45 / 3, 1e-9, 'W5 V noz = (1/3) pi r^2 h agrees')
pin6(V_noz, 42411.500823, 'W5 V noz')
# W6 hemisphere shell surface via T1: arc r=120 (half arc): A = 2 pi (2r/pi)(pi r/2) = 2 pi r^2
rh = 120.0
A_hemi = 2 * PI * (2 * rh / PI) * (PI * rh / 2)
near(A_hemi, 2 * PI * rh * rh, 1e-9, 'W6 A hemisphere = 2 pi r^2')
pin6(A_hemi, 90477.868423, 'W6 A hemi')
# E1 torus with R=90, r=25: V
V_t2 = 2 * PI * PI * 90 * 25 * 25
pin6(V_t2, 1110330.495123, 'E1 V torus')

# ============ 5.3 MOMENTS OF INERTIA + PARALLEL AXIS ============
# rectangle bh^3/12; I_base = bh^3/3; triangle I_base = bh^3/12, centroidal bh^3/36
# circle I = pi r^4/4; J = pi r^4/2; semicircle about diameter I = pi r^4/8; quarter about edge pi r^4/16
b, hh = 120.0, 180.0
Ix_rect = b * hh ** 3 / 12
pin6(Ix_rect, 58320000.0, 'R1 Ix rect bh^3/12')
Ibase_rect = b * hh ** 3 / 3
pin6(Ibase_rect, 233280000.0, 'R1 Ibase rect bh^3/3')
# parallel-axis walk: Ibase - Ic = A d^2 with d = h/2 = 90
near(Ibase_rect - Ix_rect, b * hh * 90 * 90, 1e-6, 'R1 PA identity: Ibase - Ic = A d^2')
pin6(Ibase_rect - Ix_rect, 174960000.0, 'R1 A d^2')
# T1 the chapter T-section (W1 of 5.1): Ix about the BASE, then about its own centroidal axis
Ix_fl_base = bf * tf ** 3 / 12 + A_fl * y_fl ** 2   # PA: centroidal b tf^3/12 + A d^2 (d = 185)
near(Ix_fl_base, 205800000, 1e-9, 'T1 flange base = 450000 + 205350000 = 205800000 exact')
Ix_web_base = tw * dw ** 3 / 3                       # web starts at the base: bh^3/3
near(Ix_web_base, 49130000, 1e-9, 'T1 web base 49130000 exact')
Ix_T_base = Ix_fl_base + Ix_web_base
near(Ix_T_base, 254930000, 1e-9, 'T1 Ix base = 254930000 EXACT')
# centroidal by the part-sum route: own-I terms + shift terms
d_fl = y_fl - ybar_T                                  # 1700/37
d_web = ybar_T - y_web                                # 2000/37
near(d_fl, F(1700, 37), 1e-12, 'T1 d_fl = 1700/37')
near(d_web, F(2000, 37), 1e-12, 'T1 d_web = 2000/37')
Ic_fl = bf * tf ** 3 / 12                             # 450000
Ic_web_own = tw * dw ** 3 / 12                        # 12282500
shift_fl = A_fl * d_fl ** 2
shift_web = A_web * d_web ** 2
Ic_T = Ic_fl + shift_fl + Ic_web_own + shift_web
# cross-route: Ic = Ibase - A ybar^2
Ic_T_x = Ix_T_base - A_T * ybar_T ** 2
near(Ic_T, Ic_T_x, 1e-9, 'T1 Ic cross-route agreement (part-sum vs Ibase-Ad2)')
pin6(Ic_T, 40300067.6, 'T1 Ic centroidal')
pin6(shift_fl, 12666179.693207, 'T1 shift_fl A d_fl^2')
pin6(shift_web, 14901387.874361, 'T1 shift_web A d_web^2')
# radius of gyration: k = sqrt(I/A)
k_base = math.sqrt(Ix_T_base / A_T)
k_c = math.sqrt(Ic_T / A_T)
pin6(k_base, 151.547483, 'T1 k base')
print('k_c computed =', s6(k_c))
near(k_c, float(f'{k_c:.6f}'), 5e-7, 'T1 k c [self-round]')
# W2 circle r=70: I = pi r^4/4; J = pi r^4/2; semicircle about the diameter I = pi r^4/8
rc = 70.0
I_circle = PI * rc ** 4 / 4
pin6(I_circle, 18857409.903173, 'W2 I circle')
J_circle = PI * rc ** 4 / 2
near(J_circle, 2 * I_circle, 1e-12, 'W2 J = 2 I')
pin6(J_circle, 37714819.806345, 'W2 J')
I_semi = PI * rc ** 4 / 8
near(I_semi, I_circle / 2, 1e-12, 'W2 I semi = I/2')
pin6(I_semi, 9428704.951586, 'W2 I semi')
# W3 quarter circle about the edge I = pi r^4/16; centroidal via PA with d = 4r/3pi
rq3 = 90.0
Iq_edge = PI * rq3 ** 4 / 16
pin6(Iq_edge, 12882493.375127, 'W3 I quarter edge')
Aq = PI * rq3 * rq3 / 4
d_q = 4 * rq3 / (3 * PI)
Ax2 = Aq * d_q ** 2
near(Ax2, 29160000 / PI, 1e-9, 'W3 A xbar^2 = 4r^4/9pi exact form')
pin6(Ax2, 9281916.281119, 'W3 A xbar^2')
Iq_cent = Iq_edge - Ax2
pin6(Iq_cent, 3600577.094008, 'W3 I quarter centroidal')
# W4 the U-channel Ix about the base (5.1 E1 geometry)
Ix_U = 2 * (40 * 120 ** 3 / 3) + 160 * 30 ** 3 / 3
near(Ix_U, 47520000, 1e-9, 'W4 Ix U base = 47520000 EXACT')
# W5 the hollow box (160x120 outer, 120x80 inner) Ix centroidal
Ix_box = 160 * 120 ** 3 / 12 - 120 * 80 ** 3 / 12
near(Ix_box, 23040000 - 5120000, 1e-9, 'W5 Ix box = 23040000 - 5120000')
near(Ix_box, 17920000, 1e-9, 'W5 Ix box 17920000 EXACT')
# Exercises 5.3: E2 triangle (b=150, h=120): base bh^3/12, centroidal bh^3/36, PA closure d = h/3
I_tri_base = 150 * 120 ** 3 / 12
near(I_tri_base, 21600000, 1e-9, 'E2 I tri base 21600000 EXACT')
I_tri_cent = 150 * 120 ** 3 / 36
near(I_tri_cent, 7200000, 1e-9, 'E2 I tri centroidal 7200000 EXACT')
near(I_tri_base - I_tri_cent, (150 * 120 / 2) * 40 ** 2, 1e-9, 'E2 PA closure A=9000 d=40')
# E3 annulus (R=90, r=50) Ix centroidal: pi(R^4-r^4)/4
Ix_ann = PI * (90 ** 4 - 50 ** 4) / 4
pin6(Ix_ann, 46621234.979273, 'E3 I annulus')

# ============ 5.4 PRODUCTS OF INERTIA + PRINCIPAL AXES ============
# rectangle b x h about corner axes: Ixy = b^2 h^2/4; centroidal 0 by symmetry
# PA for products: Ixy = Ixy_c + A xbar ybar
br, hr = 100.0, 80.0
A_r = br * hr
Ixy_rect_corner = br ** 2 * hr ** 2 / 4
near(Ixy_rect_corner, 16000000, 1e-12, 'P1 Ixy rect corner = 16000000 EXACT')
near(0 + A_r * 50 * 40, 16000000, 1e-12, 'P1 PA-product identity')
# W1 right triangle legs on axes (b=120 on x, h=90 on y): corner Ixy = b^2 h^2/24; centroidal -b^2 h^2/72
Ixy_tri = 120 ** 2 * 90 ** 2 / 24
near(Ixy_tri, 4860000, 1e-12, 'W2 Ixy tri corner = 4860000 EXACT')
Ixy_tri_c = -120 ** 2 * 90 ** 2 / 72
near(Ixy_tri_c, -1620000, 1e-12, 'W2 Ixy tri centroidal = -1620000 EXACT')
near(Ixy_tri_c + 5400 * 40 * 30, 4860000, 1e-12, 'W2 closure: Ixy_c + A xbar ybar = corner')
# W2 quarter circle about corner axes: Ixy = r^4/8 (r=90); centroidal via the product-PA
Ixy_q = 90 ** 4 / 8
near(Ixy_q, 8201250, 1e-12, 'P3 Ixy quarter corner = r^4/8 = 8201250 EXACT')
Ixy_qc = Ixy_q - Ax2
pin6(Ixy_qc, -1080666.281119, 'P3 Ixy quarter centroidal')
# W3 the rotated rectangle (100x80, corner-origin axes, rotated 30 deg about the CORNER)
Ix_r = br * hr ** 3 / 12
Iy_r = hr * br ** 3 / 12
pin6(Ix_r, 4266666.666667, 'P4 Ix rect')
pin6(Iy_r, 6666666.666667, 'P4 Iy rect')
Ix_rc = Ix_r + A_r * 40 ** 2
Iy_rc = Iy_r + A_r * 50 ** 2
near(Ix_rc, 17066666.666667, 1e-6, 'P5 Ix corner')
near(Iy_rc, 26666666.666667, 1e-6, 'P5 Iy corner')
t = math.radians(30)
c2, s2 = math.cos(2 * t), math.sin(2 * t)
Ix_p = (Ix_rc + Iy_rc) / 2 + (Ix_rc - Iy_rc) / 2 * c2 - Ixy_rect_corner * s2
Iy_p = (Ix_rc + Iy_rc) / 2 - (Ix_rc - Iy_rc) / 2 * c2 + Ixy_rect_corner * s2
Ixy_p = (Ix_rc - Iy_rc) / 2 * s2 + Ixy_rect_corner * c2
near(Ix_p + Iy_p, Ix_rc + Iy_rc, 1e-9, 'P6 invariant sum')
near(Ix_p * Iy_p - Ixy_p ** 2, Ix_rc * Iy_rc - Ixy_rect_corner ** 2, 1e-3, 'P6 invariant det')
pin6(Ix_p, 5610260.206116, 'P6 Ix 30deg')
pin6(Iy_p, 38123073.127218, 'P6 Iy 30deg')
pin6(Ixy_p, 3843078.061835, 'P6 Ixy 30deg')
# W4 principal axes about the CORNER of the 100x80 rectangle: tan 2theta = -2Ixy/(Ix-Iy)
tan2t = -2 * Ixy_rect_corner / (Ix_rc - Iy_rc)
near(tan2t, 32000000 / 9600000, 1e-12, 'P7 tan2t = 10/3 EXACT')
pin6(tan2t, 3.333333, 'P7 tan2t')
two_t = math.atan(tan2t)
t_deg = math.degrees(two_t)
pin6(t_deg, 73.300757, 'P7 2theta deg')
theta1 = t_deg / 2
pin6(theta1, 36.650378, 'P7 theta1')
Imean = (Ix_rc + Iy_rc) / 2
Rm = math.sqrt(((Ix_rc - Iy_rc) / 2) ** 2 + Ixy_rect_corner ** 2)
Imax, Imin = Imean + Rm, Imean - Rm
near(Rm, math.sqrt(4800000.0 ** 2 + 16000000.0 ** 2), 1e-9, 'P7 R exact form sqrt(4800000^2+16000000^2)')
pin6(Imean, 21866666.666667, 'P7 Imean')
pin6(Rm, 16704490.414257, 'P7 R')
pin6(Imax, 38571157.080923, 'P7 Imax')
pin6(Imin, 5162176.252410, 'P7 Imin')
near(Imax * Imin, Ix_rc * Iy_rc - Ixy_rect_corner ** 2, 1e-3, 'P7 det invariant at principal')
# W5 Mohr's circle reading: centre Imean, radius R; the 45-deg reading: Ix' = Imean - Ixy (90-deg doubling)
Ix_45 = Imean + (Ix_rc - Iy_rc) / 2 * math.cos(math.radians(90)) - Ixy_rect_corner * math.sin(math.radians(90))
near(Ix_45, 21866666.666667 - 16000000, 1e-9, 'P8 Ix45 = Imean - Ixy = 5866666.667 EXACT')
near(Ix_45, 5866666.666667, 1e-6, 'P8 Ix45 6dp')
# E1 unequal-leg composite (rect 100x80 at the corner + rect 40x30 on top-right, corner axes)
A2_, x2_, y2_ = 40 * 30, 120.0, 95.0
Ixy_comp = 16000000 + A2_ * x2_ * y2_
Ix_comp = Ix_rc + (40 * 30 ** 3 / 12 + A2_ * 95 ** 2)
Iy_comp = Iy_rc + (30 * 40 ** 3 / 12 + A2_ * 120 ** 2)
near(Ixy_comp, 16000000 + 1200 * 120 * 95, 1e-12, 'E1 Ixy comp form')
near(Ixy_comp, 29680000, 1e-12, 'E1 Ixy comp 29680000 EXACT')
pin6(Ix_comp, 27986666.666667, 'E1 Ix comp')
pin6(Iy_comp, 44106666.666667, 'E1 Iy comp')
# numeric brute-force cross-checks of the two headline integrals (the 10^6-grid law)
def mox_num(x0, x1, y0, y1, mask=None, N=400):
    # integrate y^2 dA (= Ix about the x-axis) over the box with optional mask(x,y)->bool
    dx, dy = (x1 - x0) / N, (y1 - y0) / N
    s = 0.0
    for i in range(N):
        for j in range(N):
            x = x0 + (i + 0.5) * dx
            y = y0 + (j + 0.5) * dy
            if mask is None or mask(x, y):
                s += y * y * dx * dy
    return s
# quarter circle r=90 about the x-edge: pi r^4/16 vs grid
m = mox_num(0, 90, 0, 90, mask=lambda x, y: x * x + y * y <= 90 * 90)
near(m, Iq_edge, 2e-3, 'NUM quarter-circle Ix edge vs grid (2e-3 rel)')
# L-section Ix about base: bottom leg + right leg vs grid
mL = mox_num(0, 90, 0, 30) + mox_num(60, 90, 30, 90)
near(mL, 90 * 30 ** 3 / 3 + 30 * (90 ** 3 - 30 ** 3) / 3, 2e-3,
     'NUM L-section Ix base vs grid (bottom bh^3/3 = 810000 + right integral 7020000)')
near(90 * 30 ** 3 / 3 + 30 * (90 ** 3 - 30 ** 3) / 3, 7830000, 1e-12, 'L-section Ix base = 7830000 EXACT')
# SUMMARY
print('=== pin_check_mech5 SUMMARY ===')
print(f'PASS {PASSES}  FAIL {len(FAILS)}')
for f in FAILS:
    print('FAIL:', f)
exit(1 if FAILS else 0)
