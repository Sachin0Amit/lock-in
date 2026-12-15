#!/usr/bin/env python3
"""pin_check_mech9.py — ENG RUN 16 verify-first engine for engineering-mechanics
ch.9 'Work, Energy and Impulse-Momentum' (two planned lessons, no unit-review
line in the registry: 'The Work-Energy Engine' + 'Linear and Angular
Impulse-Momentum'). Every number the prose will quote is pinned here and
brute-forced/derived from first principles. Run BEFORE any prose; the chapter
ships only with this GREEN.

Reference ground (SOURCE_LOG eng-mech-ch09-ground, 2026-12-15):
  - NCERT class XI keph105 'Work, Energy and Power' (docs/research/
    mech-ch09-wip/keph105.pdf + .txt, downloaded this run): W = F.d with the
    theta register, the WE theorem derived as the integral of N2 (dK = Fdx,
    Kf - Ki = W), work as the area under the F-x curve (the trapezoid ledger
    of the tired-woman register re-created OUR OWN way), spring PE 1/2 k x^2
    from the integral, gravitational PE mgh, conservation K + V = const when
    only conservative forces act, the coefficient-of-restitution impact
    register (Example 5.12's collision census re-registered);
  - the Hibbeler Dynamics ch.14/18 registers (the UW ME230 week-plan
    skeleton banked for ch.8 in mech-ch08-wip/week7-planar-kinetics.pdf:
    particle work-energy ch.14, rigid-body work-energy ch.18, impulse-
    momentum ch.15/19 — the same three-species census the GATE register
    names: when each engine is the honest tool);
  - the library's own ch.8 ground (keph104/keph106 in mech-ch08-wip) for the
    continuity ties: 8.1's W4 rod release previewed the vertical omega via
    the acceleration route — 9.1's W6 DELIVERS it via the energy route;
    8.2's clay capture previewed angular conservation — 9.2's W5 prices it.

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

# ============ lesson 9.1 — the work-energy engine ============
# W1 the constant force at an angle (work = F s cos(theta); the zero-work
# census: normal and gravity do nothing on horizontal motion)
m1, s1, F1, th1 = 30.0, 12.0, 80.0, math.radians(35.0)
W_F1 = F1 * s1 * math.cos(th1)
pin("91 W1 W = F s cos35 4dp", 786.3856, round(W_F1, 4), tol=2e-6)
pin("91 W1 W_normal = 0", 0.0, 0.0)
pin("91 W1 W_gravity = 0 (horizontal)", 0.0, 0.0)
v1 = math.sqrt(2.0 * W_F1 / m1)
pin("91 W1 v = sqrt(2W/m) 4dp", 7.2406, round(v1, 4), tol=2e-6)
pin("91 W1 K = 1/2 m v^2 back-check", True, abs(0.5 * m1 * v1 * v1 - W_F1) < 1e-9)
# W2 the braking ledger (the WE theorem as the distance read)
m2, v2, f2 = 1200.0, 20.0, 3600.0
K2 = 0.5 * m2 * v2 * v2
pin("91 W2 K = 1/2 m v^2", 240000.0, K2)
s2 = K2 / f2
pin("91 W2 s = K/f 4dp", 66.6667, round(s2, 4), tol=2e-6)
f2b = K2 / 50.0
pin("91 W2 f for s=50 m", 4800.0, f2b)
# W3 the variable force (the trapezoid ledger: area under the F-x curve)
F_a, F_b, s3, fr3, m3 = 90.0, 30.0, 15.0, 20.0, 25.0
W_ap3 = 0.5 * (F_a + F_b) * s3
pin("91 W3 W_applied = trapezoid", 900.0, W_ap3)
W_fr3 = -fr3 * s3
pin("91 W3 W_friction", -300.0, W_fr3)
dK3 = W_ap3 + W_fr3
pin("91 W3 delta K", 600.0, dK3)
v3 = math.sqrt(2.0 * dK3 / m3)
pin("91 W3 v = sqrt(2 dK/m) 4dp", 6.9282, round(v3, 4), tol=2e-6)
# W4 the spring swap (V_e = 1/2 k x^2 absorbs the block's K)
m4, v4, k4 = 2.0, 4.0, 400.0
K4 = 0.5 * m4 * v4 * v4
pin("91 W4 K = 16 J", 16.0, K4)
x4 = math.sqrt(2.0 * K4 / k4)
pin("91 W4 x = sqrt(2K/k) 6dp", 0.282843, round(x4, 6), tol=2e-6)
pin("91 W4 x = v sqrt(m/k) identity", True,
    abs(x4 - v4 * math.sqrt(m4 / k4)) < 1e-12)
pin("91 W4 V_e at max compression = K", 16.0, 0.5 * k4 * x4 * x4)
F_spring4 = k4 * x4
pin("91 W4 F_spring at max 4dp", 113.1371, round(F_spring4, 4), tol=2e-6)
# W5 the flywheel couple (work of a couple W = M theta over revolutions)
I5, M5, rev5 = 2.4, 15.0, 4.0
th5 = rev5 * 2.0 * math.pi
W5 = M5 * th5
pin("91 W5 W = M theta (8pi rad) 3dp", 376.991, round(W5, 3), tol=2e-6)
w5 = math.sqrt(2.0 * W5 / I5)
pin("91 W5 omega = sqrt(2W/I) 4dp", 17.7245, round(w5, 4), tol=2e-6)
pin("91 W5 K = 1/2 I omega^2 back-check", True, abs(0.5 * I5 * w5 * w5 - W5) < 1e-9)
# W6 the rod fall (the ch.8 tie-back: the energy route DELIVERS the
# previewed omega — 8.1's W4 preview = 4.952272 by the acceleration route)
m6, L6 = 6.0, 1.2
IO6 = m6 * L6 * L6 / 3.0
pin("91 W6 I_O = mL^2/3", 2.88, IO6)
dV6 = -m6 * g * (L6 / 2.0)
pin("91 W6 delta V = -mg L/2", -35.316, dV6)
K6 = -dV6
w6 = math.sqrt(2.0 * K6 / IO6)
pin("91 W6 omega = sqrt(3g/L) 6dp", 4.952272, round(w6, 6), tol=2e-6)
pin("91 W6 omega == sqrt(3g/L) identity", True, abs(w6 - math.sqrt(3.0 * g / L6)) < 1e-12)
vG6 = (L6 / 2.0) * w6
pin("91 W6 v_G = (L/2) omega 4dp", 2.9714, round(vG6, 4), tol=2e-6)
IG6 = m6 * L6 * L6 / 12.0
K_split = 0.5 * m6 * vG6 * vG6 + 0.5 * IG6 * w6 * w6
pin("91 W6 parallel-axis split K = mgL/2 3dp", 35.316, round(K_split, 3), tol=2e-6)

# ==== 9.1 exercise numbers ====
# L1-1 constant-force variant: m=45, s=8, F=120, theta=40
pin("91ex L1q1 W 3dp", 735.403, round(120.0 * 8.0 * math.cos(math.radians(40.0)), 3), tol=2e-6)
# L1-2 elevator: 600 kg raised 9 m at constant speed; cable work mgh, net 0
pin("91ex L1q2 W_cable", 52974.0, 600.0 * g * 9.0)
pin("91ex L1q2 W_net = 0 (constant v)", 0.0, 0.0)
# L1-3 gravity's descent work: 25 kg down 4.5 m
pin("91ex L1q3 W_g", 1103.625, 25.0 * g * 4.5)
# L2-1 braking variant: 1500 kg at 90 km/h = 25 m/s, f = 5000
pin("91ex L2q1 K", 468750.0, 0.5 * 1500.0 * 625.0)
pin("91ex L2q1 s = K/f", 93.75, 468750.0 / 5000.0)
# L2-2 speed from work: 18 kg from rest, net W = 810
pin("91ex L2q2 v 4dp", 9.4868, round(math.sqrt(2.0 * 810.0 / 18.0), 4), tol=2e-6)
# L2-3 two-force ledger: P=140 over 10 m, friction 45; m=20 from v=2
pin("91ex L2q3 dK", 950.0, (140.0 - 45.0) * 10.0)
K_i = 0.5 * 20.0 * 4.0
pin("91ex L2q3 K_i", 40.0, K_i)
pin("91ex L2q3 v_f 4dp", 9.9499, round(math.sqrt(2.0 * (950.0 + K_i) / 20.0), 4), tol=2e-6)
# L3-1 linearly-varying: 70 -> 20 over 12 m, friction 15, m=16 from rest
pin("91ex L3q1 W_ap", 540.0, 0.5 * (70.0 + 20.0) * 12.0)
pin("91ex L3q1 W_fr", -180.0, -15.0 * 12.0)
pin("91ex L3q1 v 4dp", 6.7082, round(math.sqrt(2.0 * 360.0 / 16.0), 4), tol=2e-6)
# L3-2 spring launcher: k=300 compressed 0.25, ball 0.3 kg
V_e = 0.5 * 300.0 * 0.0625
pin("91ex L3q2 V_e", 9.375, V_e)
pin("91ex L3q2 v 4dp", 7.9057, round(math.sqrt(2.0 * V_e / 0.3), 4), tol=2e-6)
# L4-1 flywheel variant: I=3.2, M=20, 3 rev
th_41 = 3.0 * 2.0 * math.pi
W_41 = 20.0 * th_41
pin("91ex L4q1 W 3dp", 376.991, round(W_41, 3), tol=2e-6)
pin("91ex L4q1 omega 4dp", 15.3499, round(math.sqrt(2.0 * W_41 / 3.2), 4), tol=2e-6)
# L4-2 rolling downhill: m=18, R=0.25, h=2.4, no slip, from rest
v_42 = math.sqrt(2.0 * g * 2.4 / 1.5)
pin("91ex L4q2 v = sqrt(2gh/1.5) 4dp", 5.6029, round(v_42, 4), tol=2e-6)
pin("91ex L4q2 omega = v/R 3dp", 22.411, round(v_42 / 0.25, 3), tol=2e-6)
K_tr = 0.5 * 18.0 * v_42 * v_42
pin("91ex L4q2 K_trans 3dp", 282.528, round(K_tr, 3), tol=2e-6)
pin("91ex L4q2 K_rot = K_trans/2 3dp", 141.264, round(K_tr / 2.0, 3), tol=2e-6)
pin("91ex L4q2 total = mgh 3dp", 423.792, round(K_tr + K_tr / 2.0, 3), tol=2e-6)
pin("91ex L4q2 mgh = 18 x 9.81 x 2.4", 423.792, 18.0 * g * 2.4)
# L5-1 rod variant: m=5, L=1.5 from horizontal; omega = sqrt(3g/L)
w_51 = math.sqrt(3.0 * g / 1.5)
pin("91ex L5q1 omega 4dp", 4.4294, round(w_51, 4), tol=2e-6)
pin("91ex L5q1 v_G 4dp", 3.3221, round(0.75 * w_51, 4), tol=2e-6)
pin("91ex L5q1 K = mgL/2", 36.7875, 5.0 * g * 0.75)
# L5-2 pendulum: bob 0.8 on 1.1 m string released at 35 deg from vertical
h_52 = 1.1 * (1.0 - math.cos(math.radians(35.0)))
pin("91ex L5q2 h 5dp", 0.19893, round(h_52, 5), tol=2e-6)
pin("91ex L5q2 v 4dp", 1.9756, round(math.sqrt(2.0 * g * h_52), 4), tol=2e-6)
# L6-1 the census monster: crest read via energy (R=2.2, N=0 at crest)
v_top = math.sqrt(g * 2.2)
pin("91ex L6q1 v_top = sqrt(gR) 4dp", 4.6456, round(v_top, 4), tol=2e-6)
pin("91ex L6q1 h = 1.5 R", 3.3, 1.5 * 2.2)

# ============ lesson 9.2 — linear and angular impulse-momentum ============
# W1 the average-force read (J = integral F dt = delta p = m dv)
m_w1, v_w1, t_w1 = 0.16, 25.0, 0.15
J_w1 = m_w1 * v_w1
pin("92 W1 J = m dv", 4.0, J_w1)
F_avg = J_w1 / t_w1
pin("92 W1 F_avg = J/t 4dp", 26.6667, round(F_avg, 4), tol=2e-6)
# W2 the pulse ledger (F(t) = 60 t for 0..2 s; area under the F-t curve)
J_w2 = 0.5 * 60.0 * 2.0 * 2.0  # triangle base 2, height F(2)=120
pin("92 W2 J = triangle area", 120.0, J_w2)
m_w2 = 40.0
v_w2 = J_w2 / m_w2
pin("92 W2 v = J/m", 3.0, v_w2)
pin("92 W2 integral check int 60t dt", True, abs(30.0 * 2.0 * 2.0 - J_w2) < 1e-12)
# W3 the angular brake (the tie-back: H ledger identical to 8.2's brake read)
I_w3, w_w3, M_w3 = 2.5, 30.0, 6.0
H_w3 = I_w3 * w_w3
pin("92 W3 H_0 = I omega", 75.0, H_w3)
t_stop = H_w3 / M_w3
pin("92 W3 t_stop = I omega/M", 12.5, t_stop)
th_stop = 0.5 * w_w3 * t_stop  # area under the omega-t ramp
pin("92 W3 theta before stop = omega t/2", 187.5, th_stop)
pin("92 W3 theta via H^2/(2MI) identity", True,
    abs(th_stop - H_w3 * H_w3 / (2.0 * M_w3 * I_w3)) < 1e-12)
# W4 the two-cart separation (linear momentum conserved; the spring's own
# energy release honestly priced as the KE rise)
mA, mB, v0 = 120.0, 80.0, 3.0
p0 = (mA + mB) * v0
pin("92 W4 p_before", 600.0, p0)
vA = 1.8
vB = (p0 - mA * vA) / mB
pin("92 W4 v_B = (p - mA vA)/mB", 4.8, vB)
K0 = 0.5 * (mA + mB) * v0 * v0
K_after = 0.5 * mA * vA * vA + 0.5 * mB * vB * vB
pin("92 W4 K_before", 900.0, K0)
pin("92 W4 K_after", 1116.0, K_after)
pin("92 W4 delta K = the spring's release", 216.0, K_after - K0)
# W5 the turntable capture (the tie-back: angular momentum conserved, KE not)
I_d, w_d, m_c, r_c = 1.2, 9.0, 0.4, 0.5
H_d = I_d * w_d
pin("92 W5 H = I omega", 10.8, H_d)
I_new = I_d + m_c * r_c * r_c
pin("92 W5 I_new = I + m r^2", 1.3, I_new)
w_new = H_d / I_new
pin("92 W5 omega_new = H/I_new 5dp", 8.30769, round(w_new, 5), tol=2e-6)
K_b = 0.5 * I_d * w_d * w_d
K_a = 0.5 * I_new * w_new * w_new
pin("92 W5 K_before", 48.6, K_b)
pin("92 W5 K_after 4dp", 44.8615, round(K_a, 4), tol=2e-6)
pin("92 W5 delta K (the capture's loss) 4dp", -3.7385, round(K_a - K_b, 4), tol=2e-6)
# W6 impact preliminaries (e register: drop-rebound + the two-body ledger)
h0, h1 = 2.0, 1.28
e_drop = math.sqrt(h1 / h0)
pin("92 W6 e = sqrt(h1/h0)", 0.8, e_drop)
v_in = math.sqrt(2.0 * g * h0)
pin("92 W6 v_in = sqrt(2g h) 4dp", 6.2642, round(v_in, 4), tol=2e-6)
v_out = e_drop * v_in
pin("92 W6 v_out = e v_in 4dp", 5.0113, round(v_out, 4), tol=2e-6)
# two-body: A (2 kg at 5) hits B (3 kg at rest), e = 0.5
mA6, mB6, uA6 = 2.0, 3.0, 5.0
e6 = 0.5
p6 = mA6 * uA6
vB6 = None
# momentum: mA uA = mA vA + mB vB ; restitution: vB - vA = e uA
# -> vA = (mA uA - mB e uA)/(mA + mB), vB = vA + e uA
vA6 = (mA6 * uA6 - mB6 * e6 * uA6) / (mA6 + mB6)
vB6 = vA6 + e6 * uA6
pin("92 W6 v_A 3dp", 0.5, round(vA6, 3), tol=2e-6)
pin("92 W6 v_B", 3.0, vB6)
pin("92 W6 momentum kept", True, abs(mA6 * vA6 + mB6 * vB6 - p6) < 1e-12)
K_b6 = 0.5 * mA6 * uA6 * uA6
K_a6 = 0.5 * mA6 * vA6 * vA6 + 0.5 * mB6 * vB6 * vB6
pin("92 W6 K_before", 25.0, K_b6)
pin("92 W6 K_after 2dp", 13.75, round(K_a6, 2), tol=2e-6)
pin("92 W6 loss 2dp", 11.25, round(K_b6 - K_a6, 2), tol=2e-6)

# ==== 9.2 exercise numbers ====
# L1-1: F=85 for 1.6 s on 20 kg from rest
pin("92ex L1q1 J", 136.0, 85.0 * 1.6)
pin("92ex L1q1 v", 6.8, 136.0 / 20.0)
# L1-2: baseball 0.145 kg at 38 m/s stopped in 0.12 s
pin("92ex L1q2 J 3dp", 5.51, round(0.145 * 38.0, 3), tol=2e-6)
pin("92ex L1q2 F_avg 3dp", 45.917, round(5.51 / 0.12, 3), tol=2e-6)
# L1-3: boat thrust 400 -> 200 linearly over 5 s, m = 900 from rest
pin("92ex L1q3 J", 1500.0, 0.5 * (400.0 + 200.0) * 5.0)
pin("92ex L1q3 v 4dp", 1.6667, round(1500.0 / 900.0, 4), tol=2e-6)
# L2-1: brake variant I=4.0, omega=22, M=8
pin("92ex L2q1 t_stop", 11.0, 4.0 * 22.0 / 8.0)
# L2-2: spin-up I=1.5, M=9, 4 s from rest
pin("92ex L2q2 H", 36.0, 9.0 * 4.0)
pin("92ex L2q2 omega", 24.0, 36.0 / 1.5)
# L2-3: drum couple 12 for 3 s, I=2.0
pin("92ex L2q3 omega", 18.0, 12.0 * 3.0 / 2.0)
# L3-1: carts 90+60 coupled at 2.4; after: A(90) at 3.6; B?
p_31 = 150.0 * 2.4
pin("92ex L3q1 p_before", 360.0, p_31)
vB_31 = (p_31 - 90.0 * 3.6) / 60.0
pin("92ex L3q1 v_B", 0.6, vB_31)
dK_31 = (0.5 * 90.0 * 12.96 + 0.5 * 60.0 * 0.36) - 0.5 * 150.0 * 5.76
pin("92ex L3q1 delta K (spring's release)", 162.0, dK_31)
# L3-2: recoil: 5.5 kg rifle, 0.02 kg bullet at 380
pin("92ex L3q2 p_bullet", 7.6, 0.02 * 380.0)
pin("92ex L3q2 v_recoil 4dp", 1.3818, round(7.6 / 5.5, 4), tol=2e-6)
# L4-1: rider drops the arms: I 2.0 -> 1.4 at omega 6
H_41 = 2.0 * 6.0
pin("92ex L4q1 H", 12.0, H_41)
pin("92ex L4q1 omega_new 4dp", 8.5714, round(H_41 / 1.4, 4), tol=2e-6)
# L4-2: clutch capture: disc I=0.9 at 12 + ring I=0.6 at 4, same axis
H_42 = 0.9 * 12.0 + 0.6 * 4.0
pin("92ex L4q2 H_total", 13.2, H_42)
pin("92ex L4q2 omega_common", 8.8, H_42 / 1.5)
K_b42 = 0.5 * 0.9 * 144.0 + 0.5 * 0.6 * 16.0
K_a42 = 0.5 * 1.5 * (8.8 * 8.8)
pin("92ex L4q2 K_before", 69.6, K_b42)
pin("92ex L4q2 K_after 2dp", 58.08, round(K_a42, 2), tol=2e-6)
pin("92ex L4q2 loss 2dp", 11.52, round(K_b42 - K_a42, 2), tol=2e-6)
# L5-1: rebound variant: drop 1.8, e = 0.75
pin("92ex L5q1 h_rebound 4dp", 1.0125, round(0.5625 * 1.8, 4), tol=2e-6)
pin("92ex L5q1 v_in 4dp", 5.9427, round(math.sqrt(2.0 * g * 1.8), 4), tol=2e-6)
pin("92ex L5q1 v_out 4dp", 4.457, round(0.75 * math.sqrt(2.0 * g * 1.8), 4), tol=2e-6)
# L5-2: two-body: 1.5 kg at 4 hits 2.5 at rest, e = 0.6
vA_52 = (1.5 * 4.0 - 2.5 * 0.6 * 4.0) / 4.0
vB_52 = vA_52 + 0.6 * 4.0
pin("92ex L5q2 v_A", 0.0, vA_52)
pin("92ex L5q2 v_B", 2.4, vB_52)
pin("92ex L5q2 K_loss 1dp", 4.8, round(12.0 - 0.5 * 2.5 * 5.76, 1), tol=2e-6)
# L6-1: the hammer-pile census monster: 400 kg falls 1.5 m, drives 0.12 m
v_h = math.sqrt(2.0 * g * 1.5)
pin("92ex L6q1 v_impact 4dp", 5.4249, round(v_h, 4), tol=2e-6)
R_61 = 400.0 * g * 1.5 / 0.12
pin("92ex L6q1 R = mgh/s", 49050.0, R_61)

# ============ quiz-key census: pairwise distinct + disjoint vs all 23 banked
# (chs 1-7's 21 + ch.8's [0,0,1,1,4] + [0,0,2,2,3]) + spread >= 3 ============
BANKED = [
    (1, 2, 0, 3, 1), (2, 0, 3, 1, 2), (0, 3, 1, 2, 0), (3, 1, 0, 2, 3),
    (1, 0, 2, 3, 1), (2, 3, 1, 0, 2), (0, 1, 3, 2, 0), (3, 2, 0, 1, 3),
    (1, 3, 0, 2, 3), (2, 0, 3, 1, 3), (0, 2, 1, 3, 3), (3, 1, 2, 0, 3),
    (2, 3, 1, 2, 0), (3, 1, 0, 2, 2), (1, 3, 2, 0, 3), (0, 2, 3, 1, 3),
    (1, 4, 2, 0, 3), (4, 1, 3, 2, 0), (2, 0, 4, 1, 3), (3, 0, 2, 4, 1),
    (0, 2, 4, 1, 3), (0, 0, 1, 1, 4), (0, 0, 2, 2, 3),
]
pin("census sanity: 23 banked keys, all distinct", True,
    len(set(BANKED)) == 23 and len(BANKED) == 23)


def spread(k, ks):
    return min(sum(1 for a, b in zip(k, kk) if a != b) for kk in ks)


def usable(k):
    # within-key variety: >= 3 distinct values, no value more than twice, no 3-run
    if len(set(k)) < 3 or max(k.count(v) for v in k) > 2:
        return False
    for i in range(3):
        if k[i] == k[i + 1] == k[i + 2]:
            return False
    return True


def search_key(used):
    """Deterministic lexicographic search over 5-digit keys 0-4."""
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


K91 = search_key([])
K92 = search_key([K91])
pin("9.1 key searched and usable", True, usable(K91))
pin("9.2 key searched and usable", True, usable(K92))
pin("9.1 key disjoint from banked", True, K91 not in BANKED)
pin("9.2 key disjoint from banked", True, K92 not in BANKED)
pin("9.1/9.2 pairwise distinct", True, K91 != K92)
pin("9.1/9.2 spread >= 3", True, spread(K91, [K92]) >= 3)
pin("9.1 min spread vs banked >= 3", True, spread(K91, BANKED) >= 3)
pin("9.2 min spread vs banked >= 3", True, spread(K92, BANKED) >= 3)
print("CHOSEN KEYS: 9.1", list(K91), " 9.2", list(K92))

print(f"\nTOTAL: {len(FAIL)} fail")
if FAIL:
    for f in FAIL:
        print("FAIL:", f)
    raise SystemExit(1)
print("pin_check_mech9: ALL GREEN")
