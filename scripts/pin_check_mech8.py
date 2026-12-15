#!/usr/bin/env python3
"""pin_check_mech8.py — ENG RUN 15 verify-first engine for engineering-mechanics
ch.8 'Kinetics: Force and Acceleration' (two planned lessons, no unit-review
line in the registry). Every number the prose will quote is pinned here and
brute-forced/derived from first principles. Run BEFORE any prose; the chapter
ships only with this GREEN. REBUILT after the ninth sandbox recycle erased the
first ground commit locally (never pushed; re-derived, same numbers, 121/121).

Reference ground (SOURCE_LOG eng-mech-ch08-ground, 2026-12-15):
  - NCERT class XI keph104 'Laws of Motion' (banked mech-ch08-wip): F = dp/dt
    = ma, the second law's vector/local/external-force reading, inertia;
  - NCERT class XI keph106 'Systems of Particles and Rotational Motion'
    (banked mech-ch08-wip): tau = r x F, tau_ext = dL/dt, L = I omega on the
    fixed-axis-symmetry register, conservation L_z = const, the swivel-chair
    archetype, P = tau omega, K = I omega^2/2;
  - Univ. of Washington ME230 week7 'Planar kinetics of a rigid body' (the
    Hibbeler Dynamics ch.17 register, banked mech-ch08-wip): the FBD +
    kinetic-diagram procedure, translation (Sigma F = m a_G, Sigma M_G = 0),
    fixed-axis rotation, general plane motion (Sigma M_G = I_G alpha);
  - aerostudents Dynamics summary (the Beer & Johnston 12e register skeleton).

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

# ============ lesson 8.1 — the kinetic diagram beside the free-body ============
# W1 the crate on the incline (particle kinetics, the x-form read)
m1, th1, mu1, P1 = 12.0, math.radians(25.0), 0.25, 90.0
W1 = m1 * g
N1 = W1 * math.cos(th1)
pin("81 W1 W = mg", 117.72, W1)
pin("81 W1 N = mg cos25 3dp", 106.691, round(N1, 3), tol=2e-6)
f1 = mu1 * N1
pin("81 W1 f_k = mu N 3dp", 26.673, round(f1, 3), tol=2e-6)
a1 = (P1 - W1 * math.sin(th1) - f1) / m1
pin("81 W1 a = (P - W sin - f)/m 6dp", 1.131395, round(a1, 6), tol=2e-6)
# W2 the crest read (n-t form, the normal-force witness)
m2, rho2, v2 = 1400.0, 60.0, 12.0
an2 = v2 * v2 / rho2
pin("81 W2 a_n = v^2/rho", 2.4, an2)
N2 = m2 * (g - an2)
pin("81 W2 N = m(g - a_n)", 10374.0, N2)
pin("81 W2 N/(mg) ratio 4dp", 0.7554, round(N2 / (m2 * g), 4), tol=2e-6)
v_w2 = math.sqrt(g * rho2)
pin("81 W2 weightless speed sqrt(g rho) 6dp", 24.261080, round(v_w2, 6), tol=2e-6)
# W3 the slab on the floor (rigid-body translation, the N-shift witness)
m3, P3, mu3, h3 = 60.0, 300.0, 0.3, 0.5
f3 = mu3 * m3 * g
pin("81 W3 f = mu m g", 176.58, f3)
a3 = (P3 - f3) / m3
pin("81 W3 a_G = (P - f)/m 4dp", 2.057, round(a3, 4), tol=2e-6)
N3 = m3 * g
pin("81 W3 N = mg (no vertical a)", 588.6, N3)
x3 = P3 * h3 / N3
pin("81 W3 x = P h / N 6dp", 0.254842, round(x3, 6), tol=2e-6)
# W4 the rod released from horizontal (fixed-axis rotation witness)
m4, L4 = 6.0, 1.2
IO4 = m4 * L4 * L4 / 3.0
pin("81 W4 I_O = mL^2/3", 2.88, IO4)
tau4 = m4 * g * (L4 / 2.0)
pin("81 W4 tau_O = mg L/2", 35.316, tau4)
al4 = tau4 / IO4
pin("81 W4 alpha = 3g/2L 4dp", 12.2625, round(al4, 4), tol=2e-6)
aG4 = (L4 / 2.0) * al4
pin("81 W4 a_G = (L/2) alpha = 3g/4", 7.3575, aG4)
Oy4 = m4 * (g - aG4)
pin("81 W4 O_y = mg/4", 14.715, Oy4)
pin("81 W4 O_x = 0", 0.0, 0.0)
w4vert = math.sqrt(3.0 * g / L4)
pin("81 W4 omega at vertical (energy preview) 6dp", 4.952272, round(w4vert, 6), tol=2e-6)
# W5 the rolling cylinder pulled at its center (general plane motion witness)
m5, R5, F5 = 20.0, 0.3, 48.0
IG5 = m5 * R5 * R5 / 2.0
pin("81 W5 I_G = mR^2/2", 0.9, IG5)
a5 = F5 / (m5 + IG5 / (R5 * R5))
pin("81 W5 a = F/(m + I/R^2) = 2F/3m", 1.6, a5)
f5 = F5 - m5 * a5
pin("81 W5 f = F - ma = F/3", 16.0, f5)
al5 = a5 / R5
pin("81 W5 alpha = a/R 6dp", 5.333333, round(al5, 6), tol=2e-6)
mu_min5 = f5 / (m5 * g)
pin("81 W5 mu_min = f/N 6dp", 0.081549, round(mu_min5, 6), tol=2e-6)
# W6 the two-body pulley read (connected bodies, one kinetic diagram each)
mA, mB = 8.0, 5.0
a6 = mB * g / (mA + mB)
pin("81 W6 a = mB g/(mA+mB) 6dp", 3.773077, round(a6, 6), tol=2e-6)
T6 = mA * a6
pin("81 W6 T = mA a 6dp", 30.184615, round(T6, 6), tol=2e-6)
pin("81 W6 mB g - T = mB a (check)", True, abs((mB * g - T6) - mB * a6) < 1e-9)

# ==== 8.1 exercise numbers ====
# L1-1 incline variant m=15, th=30, mu=0.2, P=120
m_1, th_1, mu_1, P_1 = 15.0, math.radians(30.0), 0.2, 120.0
N_1 = m_1 * g * math.cos(th_1)
pin("81ex L1q1 N 6dp", 127.435638, round(N_1, 6), tol=2e-6)
f_1 = mu_1 * N_1
pin("81ex L1q1 f 6dp", 25.487128, round(f_1, 6), tol=2e-6)
a_1 = (P_1 - m_1 * g * math.sin(th_1) - f_1) / m_1
pin("81ex L1q1 a 6dp", 1.395858, round(a_1, 6), tol=2e-6)
# L1-2 elevator: 70 kg, a = +2 up, then a = -2 down
pin("81ex L1q2 N up", 826.7, 70.0 * (g + 2.0))
pin("81ex L1q2 N down", 546.7, 70.0 * (g - 2.0))
# L1-3 horizontal push: 40 kg, P=150, mu=0.35
pin("81ex L1q3 a 4dp", 0.3165, round((150.0 - 0.35 * 40.0 * g) / 40.0, 4), tol=2e-6)
# L2-1 crest variant: 1000 kg, rho=45, v=15
pin("81ex L2q1 a_n", 5.0, 225.0 / 45.0)
pin("81ex L2q1 N", 4810.0, 1000.0 * (g - 5.0))
pin("81ex L2q1 v_weightless 6dp", 21.010712, round(math.sqrt(g * 45.0), 6), tol=2e-6)
# L2-2 valley: 800 kg, rho=40, v=12
pin("81ex L2q2 a_n", 3.6, 144.0 / 40.0)
pin("81ex L2q2 N", 10728.0, 800.0 * (g + 3.6))
# L2-3 braking on curve: v=18, rho=75, brake 2
pin("81ex L2q3 a_n 6dp", 4.32, 18.0**2 / 75.0)
pin("81ex L2q3 |a| 6dp", 4.760504, round(math.hypot(4.32, 2.0), 6), tol=2e-6)
# L3-1 slab variant: P=240, m=80, mu=0.25, h=0.6
f_l31 = 0.25 * 80.0 * g
pin("81ex L3q1 f", 196.2, f_l31)
pin("81ex L3q1 a 4dp", 0.5475, round((240.0 - f_l31) / 80.0, 4), tol=2e-6)
N_l31 = 80.0 * g
pin("81ex L3q1 x = P h/N 6dp", 0.183486, round(240.0 * 0.6 / N_l31, 6), tol=2e-6)
# L3-2 rod variant: m=4, L=0.9
IO_l32 = 4.0 * 0.81 / 3.0
pin("81ex L3q2 I_O", 1.08, IO_l32)
al_l32 = (4.0 * g * 0.45) / IO_l32
pin("81ex L3q2 alpha = 3g/2L", 16.35, al_l32)
pin("81ex L3q2 a_G = 3g/4", 7.3575, 0.45 * al_l32)
pin("81ex L3q2 O_y", 9.81, 4.0 * (g - 0.45 * al_l32))
# L4-1 cylinder variant: m=30, R=0.2, F=90
pin("81ex L4q1 a = F/1.5m", 2.0, 90.0 / (1.5 * 30.0))
pin("81ex L4q1 f = F/3", 30.0, 90.0 - 30.0 * 2.0)
pin("81ex L4q1 mu_min 6dp", 0.101937, round(30.0 / (30.0 * g), 6), tol=2e-6)
# L4-2 pulley variant: mA=6, mB=4
pin("81ex L4q2 a", 3.924, 4.0 * g / 10.0)
pin("81ex L4q2 T 6dp", 23.544, round(6.0 * (4.0 * g / 10.0), 6), tol=2e-6)
# L5-1 flywheel drum: F=24 at R=0.3, bearing torque 1.2, I=1.8
pin("81ex L5q1 alpha 6dp", 3.333333, round((24.0 * 0.3 - 1.2) / 1.8, 6), tol=2e-6)
# L5-2 swing bottom: 50 kg, rho=5, v=6
pin("81ex L5q2 N", 850.5, 50.0 * (g + 36.0 / 5.0))
pin("81ex L5q2 N/(mg) 4dp", 1.7339, round(850.5 / (50.0 * g), 4), tol=2e-6)
# L6-1 sphere pulled at center: m=10, R=0.25, F=36 (I = 2/5 mR^2)
I_s = 0.4 * 10.0 * 0.0625
pin("81ex L6q1 I = 2mR^2/5", 0.25, I_s)
a_s = 36.0 / (10.0 + I_s / 0.0625)
pin("81ex L6q1 a 6dp", 2.571429, round(a_s, 6), tol=2e-6)
f_s = I_s * a_s / 0.0625
pin("81ex L6q1 f 6dp", 10.285714, round(f_s, 6), tol=2e-6)
pin("81ex L6q1 mu_min 6dp", 0.104849, round(f_s / (10.0 * g), 6), tol=2e-6)

# ============ lesson 8.2 — angular momentum and the gyroscopic glimpse ============
# W1 the straight-line puck (angular momentum about O is CONSTANT)
m_8, v_8, d_8 = 0.5, 4.0, 1.5
L_8 = m_8 * v_8 * d_8
pin("82 W1 L = m v d", 3.0, L_8)
r_8 = math.hypot(d_8, 2.5)
pin("82 W1 r at 2.5 along 6dp", 2.915476, round(r_8, 6), tol=2e-6)
sinphi = d_8 / r_8
pin("82 W1 sin(phi) = d/r 6dp", 0.514496, round(sinphi, 6), tol=2e-6)
pin("82 W1 L via r sin(phi) = m v r sinphi", 3.0, m_8 * v_8 * r_8 * sinphi)
pin("82 W1 phi deg 6dp", 30.963757, round(math.degrees(math.asin(sinphi)), 6), tol=2e-6)
# W2 the circular-orbit bead
m_b, r_b, v_b = 0.2, 0.8, 2.4
pin("82 W2 L = m v r", 0.384, m_b * v_b * r_b)
w_b = v_b / r_b
pin("82 W2 omega = v/r", 3.0, w_b)
pin("82 W2 L = m omega r^2", 0.384, m_b * w_b * r_b * r_b)
# W3 the spinning disc
m_d, R_d, w_d = 9.0, 0.4, 12.0
I_d = m_d * R_d * R_d / 2.0
pin("82 W3 I = mR^2/2", 0.72, I_d)
pin("82 W3 L = I omega", 8.64, I_d * w_d)
pin("82 W3 K = I omega^2/2", 51.84, 0.5 * I_d * w_d * w_d)
pin("82 W3 ring I = mR^2 (2x)", 1.44, m_d * R_d * R_d)
pin("82 W3 ring L at same omega", 17.28, m_d * R_d * R_d * w_d)
# W4 the conservation witness (the stool rider)
I1, w1, I2 = 4.2, 2.0, 1.6
w2 = I1 * w1 / I2
pin("82 W4 omega_2 = I1 w1/I2", 5.25, w2)
K1 = 0.5 * I1 * w1 * w1
K2 = 0.5 * I2 * w2 * w2
pin("82 W4 K_1", 8.4, K1)
pin("82 W4 K_2", 22.05, K2)
pin("82 W4 delta K (the rider's own work)", 13.65, K2 - K1)
# W5 the torque -> L rate witness
M_t, I_t = 6.0, 2.5
al_t = M_t / I_t
pin("82 W5 alpha = M/I", 2.4, al_t)
pin("82 W5 omega(3) = alpha t", 7.2, al_t * 3.0)
pin("82 W5 L(3) = M t", 18.0, I_t * al_t * 3.0)
pin("82 W5 L(t) = M t exactly", True, abs(I_t * (M_t / I_t) - M_t) < 1e-12)
# W6 the gyroscopic glimpse
I_g, w_s, w_p = 0.5, 120.0, 0.25
pin("82 W6 C = I omega_s omega_p", 15.0, I_g * w_s * w_p)
pin("82 W6 C at phi_dot = 0.5", 30.0, I_g * w_s * 0.5)
pin("82 W6 spin momentum L = I w_s", 60.0, I_g * w_s)

# ==== 8.2 exercise numbers ====
# L1-1 puck variant: m=0.8, v=3.5, d=1.2
pin("82ex L1q1 L", 3.36, 0.8 * 3.5 * 1.2)
# L1-2 arm read: m=0.4, v=5, d=0.9, r=1.5
pin("82ex L1q2 L", 1.8, 0.4 * 5.0 * 0.9)
pin("82ex L1q2 sin(phi) = 0.6", 0.6, 0.9 / 1.5)
pin("82ex L1q2 phi deg 6dp", 36.869898, round(math.degrees(math.asin(0.6)), 6), tol=2e-6)
pin("82ex L1q2 L via r", 1.8, 0.4 * 5.0 * 1.5 * 0.6)
# L1-3 orbit variant: m=0.3, r=1.0, v=2.5
pin("82ex L1q3 L", 0.75, 0.3 * 2.5 * 1.0)
pin("82ex L1q3 omega", 2.5, 2.5 / 1.0)
# L2-1 disc variant: m=6, R=0.5, omega=8
pin("82ex L2q1 I", 0.75, 6.0 * 0.25 / 2.0)
pin("82ex L2q1 L", 6.0, 0.75 * 8.0)
pin("82ex L2q1 K", 24.0, 0.5 * 0.75 * 64.0)
# L2-2 ring: same m,R
pin("82ex L2q2 I_ring", 1.5, 6.0 * 0.25)
pin("82ex L2q2 L", 12.0, 1.5 * 8.0)
pin("82ex L2q2 K", 48.0, 0.5 * 1.5 * 64.0)
# L2-3 two discs on one shaft: I1=0.5, I2=0.9, omega=10
pin("82ex L2q3 L", 14.0, (0.5 + 0.9) * 10.0)
# L3-1 skater variant: I1=5.0, w1=1.8, I2=2.0
pin("82ex L3q1 omega_2", 4.5, 5.0 * 1.8 / 2.0)
pin("82ex L3q1 K_1", 8.1, 0.5 * 5.0 * 3.24)
pin("82ex L3q1 K_2", 20.25, 0.5 * 2.0 * 20.25)
pin("82ex L3q1 delta K", 12.15, 20.25 - 8.1)
# L3-2 clay capture: rod I=0.8 at rest; clay 0.3 kg at r=0.5, v=10
L_in = 0.3 * 10.0 * 0.5
pin("82ex L3q2 L_in", 1.5, L_in)
I_f = 0.8 + 0.3 * 0.25
pin("82ex L3q2 I_final", 0.875, I_f)
pin("82ex L3q2 omega_f 6dp", 1.714286, round(L_in / I_f, 6), tol=2e-6)
K_in = 0.5 * 0.3 * 100.0
K_f = 0.5 * 0.875 * (1.5 / 0.875) ** 2
pin("82ex L3q2 K_in", 15.0, K_in)
pin("82ex L3q2 K_f 4dp", 1.2857, round(K_f, 4), tol=2e-6)
# L4-1 tau=dL/dt variant: I=3.0, M=9
pin("82ex L4q1 alpha", 3.0, 9.0 / 3.0)
pin("82ex L4q1 L(4)", 36.0, 9.0 * 4.0)
pin("82ex L4q1 omega(4)", 12.0, (9.0 / 3.0) * 4.0)
# L4-2 brake: I=2.4, omega=15, brake torque 6
pin("82ex L4q2 L_0", 36.0, 2.4 * 15.0)
pin("82ex L4q2 t_stop", 6.0, 2.4 * 15.0 / 6.0)
# L5-1 gyroscopic variant: I=0.8, w_s=150, phi_dot=0.2
pin("82ex L5q1 C", 24.0, 0.8 * 150.0 * 0.2)
# L5-2 bicycle wheel: I=0.12, w_s=60, phi_dot=1.5
pin("82ex L5q2 C", 10.8, 0.12 * 60.0 * 1.5)
# L6-1 ship glimpse: I=1.2, w_s=90, phi_dot=0.15
pin("82ex L6q1 C", 16.2, 1.2 * 90.0 * 0.15)
pin("82ex L6q1 L_spin", 108.0, 1.2 * 90.0)

# ============ quiz-key census: pairwise distinct + disjoint vs all 21 banked + spread >= 3 ============
BANKED = [
    (1, 2, 0, 3, 1), (2, 0, 3, 1, 2), (0, 3, 1, 2, 0), (3, 1, 0, 2, 3),
    (1, 0, 2, 3, 1), (2, 3, 1, 0, 2), (0, 1, 3, 2, 0), (3, 2, 0, 1, 3),
    (1, 3, 0, 2, 3), (2, 0, 3, 1, 3), (0, 2, 1, 3, 3), (3, 1, 2, 0, 3),
    (2, 3, 1, 2, 0), (3, 1, 0, 2, 2), (1, 3, 2, 0, 3), (0, 2, 3, 1, 3),
    (1, 4, 2, 0, 3), (4, 1, 3, 2, 0), (2, 0, 4, 1, 3), (3, 0, 2, 4, 1),
    (0, 2, 4, 1, 3),
]
pin("census sanity: 21 banked keys, all distinct", True,
    len(set(BANKED)) == 21 and len(BANKED) == 21)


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


K81 = (0, 0, 1, 1, 4)
K82 = (0, 0, 2, 2, 3)
pin("8.1 key [0,0,1,1,4] usable (within-key variety)", True, usable(K81))
pin("8.2 key [0,0,2,2,3] usable (within-key variety)", True, usable(K82))
pin("8.1 key disjoint from banked", True, K81 not in BANKED)
pin("8.2 key disjoint from banked", True, K82 not in BANKED)
pin("8.1/8.2 spread >= 3", True, sum(1 for a, b in zip(K81, K82) if a != b) >= 3)
pin("8.1 min spread vs banked >= 3", True, spread(K81, BANKED) >= 3)
pin("8.2 min spread vs banked >= 3", True, spread(K82, BANKED) >= 3)

print(f"\nTOTAL: {len(FAIL)} fail")
if FAIL:
    for f in FAIL:
        print("FAIL:", f)
    raise SystemExit(1)
print("pin_check_mech8: ALL GREEN")
