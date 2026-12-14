#!/usr/bin/env python3
"""pin_check_mech7.py — ENG RUN 13 verify-first engine for engineering-mechanics
ch.7 'Kinematics of Particles and Rigid Bodies' (two planned lessons, no
unit-review line in the registry). Every number the prose will quote is pinned
here and brute-forced/derived from first principles. Run BEFORE any prose; the
chapter ships only with this GREEN.

Reference ground (SOURCE_LOG eng-mech-ch07-ground, 2026-12-14):
  - NCERT class XI keph103 'Motion in a Plane' (banked mech-ch01-wip): the
    plane-motion composite, uniform circular motion v²/r, relative velocity;
  - NCERT class XI keph106 'Systems of Particles and Rotational Motion'
    (banked mech-ch07-wip): the rigid-body motion species, rolling contact,
    v = ω r;
  - Univ. of Stavanger DMS6021 rigid-body kinematics review (the Beer &
    Johnston 10e register): v = ω × r, a_t = α × r, a_n = v²/r, the IC of
    zero velocity;
  - Hibbeler Dynamics ch.12 (curvilinear n-t: a_t = dv/dt, a_n = v²/ρ) and
    ch.16 (relative-motion analysis: velocity) registers via the survey.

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


# ============ lesson 7.1 — curvilinear motion and its components ============
v1, rho1, at1 = 20.0, 50.0, -3.0
an1 = v1 * v1 / rho1
pin("71 W1 a_n = v^2/rho", 8.0, an1)
pin("71 W1 |a| = sqrt(at^2+an^2)", math.sqrt(73.0), math.sqrt(at1 * at1 + an1 * an1))
pin("71 W1 |a| 6dp", 8.544004, round(math.sqrt(73.0), 6))
pin("71 W1 angle 6dp", 20.556045, round(math.degrees(math.atan(3.0 / 8.0)), 6))
v2 = 14.0
an2 = v2 * v2 / rho1
pin("71 W2 a_n(14) = 3.92", 3.92, an2)
pin("71 W2 |a|(14)", math.sqrt(3.92**2 + 3.0**2), math.sqrt(15.3664 + 9.0))
pin("71 W2 |a| 6dp", 4.936234, round(math.sqrt(3.92**2 + 3.0**2), 6))
pin("71 W2 v(2s) = 20-3*2", 14.0, v1 + at1 * 2.0)
u, thd, g, t = 15.0, math.radians(40.0), 9.81, 0.8
v0x, v0y = u * math.cos(thd), u * math.sin(thd)
pin("71 W4 v0x", 11.490657, round(v0x, 6))
pin("71 W4 v0y", 9.641814, round(v0y, 6))
pin("71 W4 x(0.8) = v0x*0.8", 9.192526, round(v0x * t, 6))
pin("71 W4 y(0.8) = v0y*t - g t^2/2", 4.574252, round(v0y * t - 0.5 * g * t * t, 6))
vy4 = v0y - g * t
pin("71 W4 vy(0.8)", 1.793814, round(vy4, 6))
sp4 = math.hypot(v0x, vy4)
pin("71 W4 speed(0.8) 6dp", 11.62984, round(sp4, 6), tol=2e-6)
an4 = g * v0x / sp4
pin("71 W4 a_n = g*vx/speed 6dp", 9.692604, round(an4, 6), tol=2e-6)
pin("71 W4 rho = speed^2/a_n 4dp", 13.9543, round(sp4 * sp4 / an4, 4), tol=2e-6)
pin("71 W5 apex speed = v0x", 11.490657, round(v0x, 6))
pin("71 W5 apex rho = vx^2/g 6dp", 13.459268, round(v0x * v0x / g, 6), tol=2e-6)
pin("71 W6 a_n(8,25)", 2.56, 8.0**2 / 25.0)
rd, thw, r3 = 3.0, 4.0, 2.0
vr, vth = rd, r3 * thw
pin("71 W3 v_r", 3.0, vr)
pin("71 W3 v_theta = r*theta_dot", 8.0, vth)
pin("71 W3 speed", math.sqrt(73.0), math.hypot(vr, vth))
ar = 0.0 - r3 * thw * thw
ath = 0.0 + 2 * rd * thw
pin("71 W3 a_r = -r*theta_dot^2", -32.0, ar)
pin("71 W3 a_theta = 2*r_dot*theta_dot (Coriolis)", 24.0, ath)
pin("71 W3 |a| = 40", 40.0, math.hypot(ar, ath))
pin("71 W3 v direction from radial atan(vth/vr)", 69.443955, round(math.degrees(math.atan2(vth, vr)), 6))

# ============ lesson 7.2 — general plane motion: the velocity construction ============
r, l, om, th = 0.12, 0.36, 20.0, math.radians(60.0)
Ax, Ay = r * math.cos(th), r * math.sin(th)
pin("72 W2 A = (0.06, 0.103923)", 0.103923, round(Ay, 6))
vAx, vAy = -om * Ay, om * Ax
pin("72 W2 |v_A| = omega*r", 2.4, math.hypot(vAx, vAy))
pin("72 W2 v_A components", -2.078461, round(vAx, 6))
rope = math.sqrt(l * l - (r * math.sin(th)) ** 2)
Bx = Ax + rope
pin("72 W2 B_x = 0.404674", 0.404674, round(Bx, 6), tol=2e-6)
ABx, ABy = Bx - Ax, 0.0 - Ay
vb = vAx + vAy * ABy / ABx
pin("72 W2 v_B x-read 6dp", -2.440275, round(vb, 6), tol=2e-6)
vBr, vBt = vb - vAx, 0.0 - vAy
pin("72 W2 v_{B/A} = (-0.361814, -1.2)", -0.361814, round(vBr, 6), tol=2e-6)
pin("72 W2 v_{B/A} magnitude", 1.253359, round(math.hypot(vBr, vBt), 6), tol=2e-6)
wAB = math.hypot(vBr, vBt) / l
pin("72 W2 omega_AB magnitude 6dp", 3.481553, round(wAB, 6), tol=2e-6)
cross_dir = -ABy, ABx
pin("72 W2 omega_AB sign CW", True, (vBr * cross_dir[0] + vBt * cross_dir[1]) < 0)
dxdth = -r * math.sin(th) - (r * r * math.sin(th) * math.cos(th)) / rope
pin("72 W2 dx/dtheta 6dp", -0.122014, round(dxdth, 6), tol=2e-6)
pin("72 W2 analytic v_B = om*dxdth 6dp", -2.440275, round(om * dxdth, 6), tol=2e-6)
ICx, ICy = Bx, (Ay / Ax) * Bx
pin("72 W3 IC = (0.404674, 0.700916)", 0.700916, round(ICy, 6), tol=2e-6)
dIC_A = math.hypot(ICx - Ax, ICy - Ay)
pin("72 W3 dist(IC, A) 6dp", 0.689348, round(dIC_A, 6), tol=2e-6)
pin("72 W3 omega via IC = |v_A|/dist", 3.481553, round(2.4 / dIC_A, 6), tol=2e-6)
dIC_B = abs(ICx - Bx), abs(ICy - 0.0)
pin("72 W3 v_B via IC = om*dist(IC,B)", 2.440275, round(wAB * dIC_B[1], 6), tol=2e-6)
R, vc = 0.4, 6.0
om_w = vc / R
pin("72 W1 omega = v/R", 15.0, om_w)
pin("72 W1 v_top = 2*v_c", 12.0, 2 * vc)
pin("72 W5 superposition v_top = v_O + omega*R", 12.0, vc + om_w * R)
beta = math.radians(90.0)
chord = 2 * R * math.sin(beta / 2)
pin("72 W1 chord at beta=90 = 2R sin(beta/2)", 0.565685, round(chord, 6))
pin("72 W1 v_rim(90) = omega*chord", 8.485281, round(om_w * chord, 6), tol=2e-6)
l5 = 5.0
xA, yB = 3.0, 4.0
sin_t, cos_t = yB / l5, xA / l5
pin("72 W4 sin(theta) = 0.8", 0.8, sin_t)
pin("72 W4 cos(theta) = 0.6", 0.6, cos_t)
th_dot = -2.0 / (l5 * sin_t)
pin("72 W4 theta_dot", -0.5, th_dot)
vB4 = l5 * cos_t * th_dot
pin("72 W4 v_B = l cos*th_dot (downward 1.5)", -1.5, vB4)
om_l = abs(th_dot)
pin("72 W4 omega = 0.5", 0.5, om_l)
pin("72 W4 IC = (x_A, y_B)", 4.0, yB)
pin("72 W4 v_B via IC = om*x_A", 1.5, om_l * xA)
pin("72 W4 theta deg", 53.130102, round(math.degrees(math.asin(0.8)), 6))

# ==== 7.2 exercise numbers (extended honestly pre-prose, ENG RUN 14) ====
# L1-1 rolling wheel R=0.5, vc=4
pin("72ex L1q1 omega = v/R", 8.0, 4.0 / 0.5)
pin("72ex L1q1 v_top = 2 v_c", 8.0, 2 * 4.0)
# L1-2 fixed-axis disc omega=12
pin("72ex L1q2 v(0.25) at omega=12", 3.0, 12 * 0.25)
pin("72ex L1q2 v(0.4) at omega=12", 4.8, 12 * 0.4)
# L2-1 wheel R=0.25 vc=5, rim point at beta=60
pin("72ex L2q1 omega", 20.0, 5.0 / 0.25)
pin("72ex L2q1 v_top", 10.0, 2 * 5.0)
chord60 = 2 * 0.25 * math.sin(math.radians(30))
pin("72ex L2q1 chord(beta=60) = R", 0.25, chord60)
pin("72ex L2q1 v_rim(60) = v_c", 5.0, 20.0 * chord60, tol=2e-6)
# L2-2 flywheel omega=25
pin("72ex L2q2 v(0.16)", 4.0, 25 * 0.16)
pin("72ex L2q2 v(0.3)", 7.5, 25 * 0.3)
# L2-3 crank r=0.15 omega=10
pin("72ex L2q3 v_A = omega r", 1.5, 10 * 0.15)
# L3-1 the W2 world read via the IC only (exact chain, tol per the 2e-6 law)
pin("72ex L3q1 omega via IC", 3.481553, round(2.4 / dIC_A, 6), tol=2e-6)
pin("72ex L3q1 vB via IC", 2.440275, round(wAB * dIC_B[1], 6), tol=2e-6)
# L3-2 rolling superposition on the W1 world
pin("72ex L3q2 v_top = v_O + omega R", 12.0, 6.0 + 15.0 * 0.4)
pin("72ex L3q2 v_contact = v_O - omega R", 0.0, 6.0 - 15.0 * 0.4)
pin("72ex L3q2 rim(90) = 6 sqrt2", 8.485281, round(15 * 2 * 0.4 * math.sin(math.radians(45)), 6), tol=2e-6)
# L4-1 ladder angle read
pin("72ex L4q1 theta = 53.130102", 53.130102, round(math.degrees(math.asin(0.8)), 6))
# L4-2 rail wheel R=0.35
pin("72ex L4q2 v_c cap", 7.0, 14.0 / 2)
pin("72ex L4q2 omega cap", 20.0, 7.0 / 0.35)
# L5-1 chord method on the W1 world
pin("72ex L5q1 v_rim(90) = 6 sqrt2", 8.485281, round(6 * math.sqrt(2), 6), tol=2e-6)
pin("72ex L5q1 v_rim(180) = v_top", 12.0, 2 * 15 * 0.4 * math.sin(math.radians(90)))
pin("72ex L5q1 beta for v_rim = v_c", 60.0, round(2 * math.degrees(math.asin(0.5)), 6))
# L5-2 the ladder's IC both-ways
pin("72ex L5q2 v_A via IC = om*yB", 2.0, 0.5 * 4.0)
pin("72ex L5q2 v_B via IC = om*xA", 1.5, 0.5 * 3.0)
pin("72ex L5q2 dist(IC,A) = yB", 4.0, math.hypot(0.0, 4.0))
pin("72ex L5q2 ladder legs 3-4-5", 5.0, math.hypot(3.0, 4.0))
# L6-1 velocity-image midpoint of the W2 rod
pin("72ex L6q1 vMx", -2.259368, round((vAx + vb) / 2, 6), tol=2e-6)
pin("72ex L6q1 vMy", 0.6, vAy / 2)
pin("72ex L6q1 |vM|", 2.337679, round(math.hypot((vAx + vb) / 2, vAy / 2), 6), tol=2e-6)

# ============ quiz-key census: pairwise distinct + disjoint vs chs 1-6 + spread >= 3 ============
BANKED = [
    (1, 2, 0, 3, 1), (2, 0, 3, 1, 2), (0, 3, 1, 2, 0), (3, 1, 0, 2, 3),
    (1, 0, 2, 3, 1), (2, 3, 1, 0, 2), (0, 1, 3, 2, 0), (3, 2, 0, 1, 3),
    (1, 3, 0, 2, 3), (0, 2, 1, 3, 3), (2, 3, 1, 2, 0), (3, 1, 0, 2, 2),
    (1, 3, 2, 0, 3), (0, 2, 3, 1, 3), (1, 4, 2, 0, 3), (4, 1, 3, 2, 0),
    (2, 0, 4, 1, 3),
]
NEW = [(3, 0, 2, 4, 1), (0, 2, 4, 1, 3)]
allk = BANKED + NEW
pin("72 keys total 19, no dup", True, len(set(allk)) == len(allk))
for i, k in enumerate(NEW):
    worst = min(sum(1 for a, b in zip(k, b2) if a != b2) for b2 in BANKED)
    pin(f"71-72 key {k} min spread vs banked >= 3", True, worst >= 3)
pin("71/72 key spread between seats", True, sum(1 for a, b in zip(NEW[0], NEW[1]) if a != b) >= 3)

print(f"\nTOTAL: {len(FAIL)} fail")
if FAIL:
    for f in FAIL:
        print("FAIL:", f)
    raise SystemExit(1)
print("pin_check_mech7: ALL GREEN")
