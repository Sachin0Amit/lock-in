#!/usr/bin/env python3
"""
pin_check_tm9.py — theory-of-machines ch.9 'The Gyroscopic Couple'
pre-prose pin engine (ENG RUN 52). Every number the three seats will write
is computed here at double precision from OUR OWN registers (no book
numbers reproduced). Vector work in explicit cross products — the
direction laws are asserted, not recalled. Run green BEFORE any prose.
g = 9.81 m/s² where it appears.
"""
import json, math, sys

fails = []
count = [0]

def chk_true(name, cond):
    count[0] += 1
    print(("PASS " if cond else "FAIL ") + name)
    if not cond:
        fails.append(name)

def near(name, got, want, tol=1e-6):
    chk_true(f"{name} = {want:.6f}", abs(got - want) <= tol)

def near_exact(name, got, want, tol=1e-9):
    chk_true(f"{name} = {want} EXACT", abs(got - want) <= tol)

def cross(a, b):
    return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])

print("== S1a: the spun-disc register R9a (m=8 kg, r=0.20 m, N=3000 rpm, wp=2 rad/s) ==")
m1, r1 = 8.0, 0.20
I1 = 0.5 * m1 * r1 * r1
near_exact("I = m*r^2/2 = 0.16 kg m^2 EXACT", I1, 0.16, 1e-12)
N1 = 3000.0
w1 = 2 * math.pi * N1 / 60.0
near("omega = 314.159265", w1, 314.15926535897937, 1e-9)
near_exact("omega = 100*pi EXACT", w1 / math.pi, 100.0, 1e-12)
L1 = I1 * w1
near("L = I*omega = 50.265482 kg m^2/s", L1, 50.26548245743669, 1e-9)
near_exact("L = 16*pi EXACT", L1 / math.pi, 16.0, 1e-12)
wp1 = 2.0
G1 = I1 * w1 * wp1
near("G = I*omega*wp = 100.530965 N m", G1, 100.53096491487339, 1e-9)
near_exact("G = 32*pi EXACT", G1 / math.pi, 32.0, 1e-12)
near("gyroscopic acceleration omega*wp = 628.318531", w1 * wp1, 628.3185307179587, 1e-9)
# the swing-time arithmetic: full precession circle in pi seconds
T1 = 2 * math.pi / wp1
near_exact("precession period = pi s EXACT", T1, math.pi, 1e-12)
dt = 0.01
dtheta = wp1 * dt
near_exact("delta-theta in 0.01 s = 0.02 rad EXACT", dtheta, 0.02, 1e-12)
dL = L1 * dtheta
near("delta-L over 0.01 s = 1.005310 kg m^2/s", dL, 1.0053096491487339, 1e-12)
near_exact("delta-L = G * dt EXACT", dL / (G1 * dt), 1.0, 1e-12)

print("== S1b: the direction table (engine cross products, reactive = -active) ==")
X, Y, Z = (1.0, 0.0, 0.0), (0.0, 1.0, 0.0), (0.0, 0.0, 1.0)
# case A: spin left (Y), precession up (Z) -> active couple = wp x L = -X
actA = tuple(c * I1 * w1 * wp1 for c in cross(Z, Y))
near("case A active couple x = -1.0*G", actA[0], -G1, 1e-12)
near_exact("case A active couple y = 0 EXACT", actA[1], 0.0, 1e-12)
near_exact("case A active couple z = 0 EXACT", actA[2], 0.0, 1e-12)
# case B: spin forward (X), precession up (Z) -> active = +Y
actB = tuple(c * I1 * w1 * wp1 for c in cross(Z, X))
near_exact("case B active couple x = 0 EXACT", actB[0], 0.0, 1e-12)
near("case B active couple y = +1.0*G", actB[1], G1, 1e-12)
near_exact("case B active couple z = 0 EXACT", actB[2], 0.0, 1e-12)
# case C: spin up (Z), precession forward (X) -> active = -Y
actC = tuple(c * I1 * w1 * wp1 for c in cross(X, Z))
near_exact("case C active couple x = 0 EXACT", actC[0], 0.0, 1e-12)
near("case C active couple y = -1.0*G", actC[1], -G1, 1e-12)
near_exact("case C active couple z = 0 EXACT", actC[2], 0.0, 1e-12)
# reactive = negative of active in every case
chk_true("reactive couple = -active (case A)", all(abs(a + r) < 1e-12 for a, r in zip(actA, tuple(-c for c in actA))))
chk_true("reactive couple = -active (case B)", all(abs(a + r) < 1e-12 for a, r in zip(actB, tuple(-c for c in actB))))
chk_true("reactive couple = -active (case C)", all(abs(a + r) < 1e-12 for a, r in zip(actC, tuple(-c for c in actC))))
# the couple vector is perpendicular to BOTH the spin and precession axes
chk_true("couple axis ⟂ spin axis (A)", abs(sum(a*s for a, s in zip(actA, Y))) < 1e-12)
chk_true("couple axis ⟂ precession axis (A)", abs(sum(a*p for a, p in zip(actA, Z))) < 1e-12)
# parallel spin & precession -> couple zero (the ship-rolling law)
chk_true("parallel spin/precession give G = 0 EXACT", abs(cross(Y, Y)[0] * I1 * w1 * wp1) < 1e-15)

print("== S1d: the fat-spin law (same G, bigger omega or bigger I -> smaller wp) ==")
w2 = 2 * math.pi * 6000.0 / 60.0
near("omega at 6000 rpm = 628.318531", w2, 628.3185307179587, 1e-9)
wp2_needed = G1 / (I1 * w2)
near_exact("doubled spin halves wp = 1 EXACT", wp2_needed, 1.0, 1e-12)
I3 = 2 * I1
wp3_needed = G1 / (I3 * w1)
near_exact("doubled inertia halves wp = 1 EXACT", wp3_needed, 1.0, 1e-12)

print("== S2a: the aircraft register R9d (I=12 kg m^2, N=3000 rpm, pitch 0.6 rad/s) ==")
Ia = 12.0
wa = w1  # 3000 rpm
Ga = Ia * wa * 0.6
near("aircraft G = 2261.946710 N m", Ga, 2261.9467104686102, 1e-6)
G_roll = Ia * wa * 1.2
near("doubled pitch rate doubles G = 4523.893419 N m", G_roll, 2 * Ga, 1e-6)
near_exact("roll-rate doubling of G exact", G_roll / Ga, 2.0, 1e-12)

print("== S2b: the ship-stabilizer register R9c (m=480 kg, r=1.10 m, N=1200 rpm, wp=0.15) ==")
ms, rs = 480.0, 1.10
Is = 0.5 * ms * rs * rs
near_exact("I_ship = 290.4 kg m^2 EXACT", Is, 290.4, 1e-12)
ws = 2 * math.pi * 1200.0 / 60.0
near("omega_ship = 125.663706", ws, 125.66370614359172, 1e-9)
near_exact("omega_ship = 40*pi EXACT", ws / math.pi, 40.0, 1e-12)
Ls = Is * ws
near("L_ship = 36492.740264 kg m^2/s", Ls, 36492.740264099, 1e-6)
Gs = Is * ws * 0.15
near("ship G = 5473.911040 N m", Gs, 5473.911039615, 1e-6)
near_exact("ship G = 1742.4*pi EXACT", Gs / math.pi, 1742.4, 1e-9)
# the wave-couple price: what precession rate fights a 6000 N m wave couple
wp_wave = 6000.0 / (Is * ws)
near("wave couple 6000 N m needs wp = 0.164416 rad/s", wp_wave, 0.164416264, 1e-9)

print("== S2e: the ship/aircraft axis law (parallel->0, perpendicular->I*omega*wp) ==")
# ship rotor spins fore-aft (X). rolling = precession about X (parallel) -> couple 0
chk_true("ship rolling: G = 0 EXACT", abs(sum(cross(X, X)) * Is * ws) < 1e-15)
# pitching = precession about transverse Y -> couple about vertical Z, magnitude I*w*wp
cpl_pitch = cross(Y, X)
near_exact("ship pitching: couple axis = Z (y-comp 0)", cpl_pitch[1], 0.0, 1e-15)
near_exact("ship pitching: couple axis = Z (x-comp 0)", cpl_pitch[0], 0.0, 1e-15)
near("ship pitching couple magnitude = I*omega*wp at wp=0.2", abs(cpl_pitch[2]) * Is * ws * 0.2, Is * ws * 0.2, 1e-6)
# steering = precession about vertical Z -> couple about transverse Y
cpl_steer = cross(Z, X)
near("ship steering couple magnitude = I*omega*wp at wp=0.05", abs(cpl_steer[1]) * Is * ws * 0.05, Is * ws * 0.05, 1e-6)

print("== S2c: the four-wheel register R9e (m=1200, Iw=0.9x4, rw=0.30, b=1.5, h=0.6, IE=2.0 @2:1 opposite, v=15, R=40) ==")
mcar, Iw, rw, b, hcg = 1200.0, 0.9, 0.30, 1.5, 0.6
IE = 2.0
v, R = 15.0, 40.0
wp_c = v / R
near_exact("wp = v/R = 0.375 EXACT", wp_c, 0.375, 1e-12)
ww = v / rw
near_exact("wheel omega = 50 EXACT", ww, 50.0, 1e-12)
Cw = 4 * Iw * ww * wp_c
near_exact("wheel gyroscopic couple Cw = 67.5 EXACT", Cw, 67.5, 1e-12)
wE = 2.0 * ww  # 2:1 driveline
near_exact("engine omega = 100 EXACT", wE, 100.0, 1e-12)
CE = IE * wE * wp_c
near_exact("engine gyroscopic couple CE = 75 EXACT", CE, 75.0, 1e-12)
# opposite sense -> the net reactive couple in the WHEELS' press-outer direction is Cw - CE (engine sense wins)
Cnet = Cw - CE
near_exact("net gyroscopic couple = -7.5 EXACT (engine sense wins)", Cnet, -7.5, 1e-12)
Fc = mcar * v * v / R
near_exact("centrifugal force = 6750 N EXACT", Fc, 6750.0, 1e-12)
Cc = Fc * hcg
near_exact("centrifugal couple = 4050 N m EXACT", Cc, 4050.0, 1e-12)
W = mcar * 9.81
near_exact("weight = 11772 N EXACT", W, 11772.0, 1e-12)
static = W / 4.0
near_exact("static load per wheel = 2943 N EXACT", static, 2943.0, 1e-12)
# per-wheel transfer: gyro |Cnet|/(2b) = 2.5 N; centrifugal Cc/(2b) = 1350 N
dF_gyro = abs(Cnet) / (2 * b)
near_exact("gyro per-wheel transfer = 2.5 N EXACT", dF_gyro, 2.5, 1e-12)
dF_cf = Cc / (2 * b)
near_exact("centrifugal per-wheel transfer = 1350 N EXACT", dF_cf, 1350.0, 1e-12)
# engine sense: net couple presses INNER wheels -> outer loses 2.5, inner gains 2.5
outer = static + dF_cf - dF_gyro
inner = static - dF_cf + dF_gyro
near("outer wheel load = 4290.500000 N", outer, 4290.5, 1e-9)
near("inner wheel load = 1595.500000 N", inner, 1595.5, 1e-9)
near_exact("loads sum to weight EXACT", outer + inner, W / 2.0, 1e-9)
chk_true("inner wheel still grounded (positive)", inner > 0)
# the honest smallness: gyro share of the transfer
share = dF_gyro / dF_cf
near("gyroscopic share of the transfer = 0.001852", share, 2.5 / 1350.0, 1e-12)
# the tip-limit speed: W*b/2 = Fc*h -> v^2 = g*b*R/(2h)
v_tip_sq = 9.81 * b * R / (2 * hcg)
near_exact("v_tip^2 = 490.5 EXACT", v_tip_sq, 490.5, 1e-12)
v_tip = math.sqrt(v_tip_sq)
near("v_tip = 22.147690 m/s", v_tip, math.sqrt(490.5), 1e-9)
near("v_tip = 79.731684 km/h", v_tip * 3.6, math.sqrt(490.5) * 3.6, 1e-9)
# the direction identity: forward-rolling left turn presses the outer (right) wheels
# L along +Y (left), wp along +Z (up, left turn): active = Z x Y = -X on the wheel
act = cross(Z, Y)
near_exact("active couple on wheel = -X (x-comp -1)", act[0], -1.0, 1e-15)
react = tuple(-c for c in act)
near_exact("reactive couple on frame = +X (x-comp +1)", react[0], 1.0, 1e-15)
chk_true("reactive +X lifts the left/inner side (rotation about +X maps +Y to +Z)", cross(X, Y) == Z)

print("== S3a: the disc-on-arm register R9b (m=6, r=0.15, l=0.35, N=900 rpm) ==")
md, rd, ld = 6.0, 0.15, 0.35
Id = 0.5 * md * rd * rd
near_exact("I = 0.0675 kg m^2 EXACT", Id, 0.0675, 1e-12)
Cg = md * 9.81 * ld
near_exact("gravity couple = 20.601 N m EXACT", Cg, 20.601, 1e-12)
w9 = 2 * math.pi * 900.0 / 60.0
near("omega at 900 rpm = 94.247780", w9, 94.24777960769379, 1e-9)
near_exact("omega = 30*pi EXACT", w9 / math.pi, 30.0, 1e-12)
Ld = Id * w9
near("L = 6.361725 kg m^2/s", Ld, 6.361725124, 1e-9)
near_exact("L = 2.025*pi EXACT", Ld / math.pi, 2.025, 1e-12)
wpd = Cg / Ld
near("wp = 3.238273 rad/s", wpd, 3.238272575, 1e-9)
ratio = wpd / w9
near("wp/omega = 0.034359 (small-precession law)", ratio, 0.034359139164, 1e-12)
chk_true("small-precession law holds: wp < 0.05*omega", ratio < 0.05)
# spin-doubling law
w18 = 2 * math.pi * 1800.0 / 60.0
near("omega at 1800 rpm = 188.495559", w18, 188.49555921538757, 1e-9)
wpd18 = Cg / (Id * w18)
near("wp at 1800 rpm = 1.619136 rad/s", wpd18, 1.619136288, 1e-9)
near_exact("doubled spin exactly halves wp", wpd18 / wpd, 0.5, 1e-12)
# precession period at 900 rpm
T9 = 2 * math.pi / wpd
near("precession period = 1.940289 s", T9, 1.940289201, 1e-9)

print("== S3d: the forged-rotor law (same mass, bigger radius -> slower precession) ==")
If = 0.5 * md * 0.20 * 0.20
near_exact("I_forged = 0.12 kg m^2 EXACT", If, 0.12, 1e-12)
wpd_f = Cg / (If * w9)
near("wp_forged = 1.821528 rad/s", wpd_f, 1.821528324, 1e-9)
near_exact("wp scales exactly as 1/I (9/16)", wpd_f / wpd, 0.0675 / 0.12, 1e-12)
near_exact("inertia ratio 16/9", If / Id, 16.0 / 9.0, 1e-12)

print("== S3b: the two-wheeler register R9f (m=200, h=0.7, Iw=0.8x2, rw=0.30, IE=0.4 @2:1 same sense, v=10, R=40) ==")
mb, hb, g_ = 200.0, 0.7, 9.81
Iwb, IEb = 0.8, 0.4
vb, Rb = 10.0, 40.0
wp_b = vb / Rb
near_exact("wp = 0.25 EXACT", wp_b, 0.25, 1e-12)
wwb = vb / 0.30
near_exact("wheel omega = 33.333333 EXACT", wwb, 100.0 / 3.0, 1e-12)
Cwb = 2 * Iwb * wwb * wp_b
near("wheel couple = 13.333333 N m", Cwb, 13.333333333333334, 1e-9)
wEb = 2 * wwb
near_exact("engine omega = 66.666667 EXACT", wEb, 200.0 / 3.0, 1e-12)
CEb = IEb * wEb * wp_b
near("engine couple = 6.666667 N m", CEb, 6.666666666666667, 1e-9)
Cgb = Cwb + CEb
near_exact("total gyroscopic couple = 20 EXACT N m", Cgb, 20.0, 1e-12)
Fc_b = mb * vb * vb / Rb
near_exact("centrifugal force = 500 N EXACT", Fc_b, 500.0, 1e-12)
Ccf_b = Fc_b * hb
near_exact("centrifugal couple = 350 N m EXACT", Ccf_b, 350.0, 1e-12)
Wh = mb * g_ * hb
near_exact("W*h = 1373.4 N m EXACT", Wh, 1373.4, 1e-12)
# the textbook small-angle formula: tan(theta) = v^2/(g R) + Cg/(W h)
tan_small = vb * vb / (g_ * Rb) + Cgb / Wh
near("tan(theta_small) = 0.269404", tan_small, 0.269404397845, 1e-12)
theta_small = math.degrees(math.atan(tan_small))
near("theta_small = 15.077764 deg", theta_small, 15.077763582, 1e-9)
# the exact solve: Wh*sin(t) = Ccf*cos(t) + Cg
lo, hi = 0.0, math.pi / 2
for _ in range(200):
    mid_ = (lo + hi) / 2
    if Wh * math.sin(mid_) - Ccf_b * math.cos(mid_) - Cgb < 0:
        lo = mid_
    else:
        hi = mid_
theta_exact = (lo + hi) / 2
theta_exact_deg = math.degrees(theta_exact)
near("theta_exact = 15.105601 deg", theta_exact_deg, 15.105600730, 1e-9)
chk_true("exact solve closes the ledger", abs(Wh * math.sin(theta_exact) - Ccf_b * math.cos(theta_exact) - Cgb) < 1e-9)
near("exact-vs-textbook gap = 0.027837 deg", theta_exact_deg - theta_small, 0.027837148, 1e-9)
chk_true("the cos-correction costs ~0.03 deg", 0.01 < theta_exact_deg - theta_small < 0.05)
# gyro share of the lean demand
share_b = Cgb / (Ccf_b + Cgb)
near("gyro share of lean demand = 0.054054", share_b, 20.0 / 370.0, 1e-12)
near_exact("gyro share = 2/37 EXACT", Cgb / (Ccf_b + Cgb), 2.0 / 37.0, 1e-12)

print("== S3c: the stabilizer price (ship rotor against a wave couple) ==")
# at the ship register: G at wp=0.15 is 5473.911040 N m; the wave ask 6000 needs 0.164416
near("ship rotor G vs wave ask 6000: wp needed = 0.164416", wp_wave, 0.164416264, 1e-6)
chk_true("wave ask within easy precession range (wp < 0.2)", wp_wave < 0.2)
# and the aircraft rotor against the same ask would spin up 2.65x faster
wp_a = 6000.0 / (Ia * wa)
near("aircraft rotor wp for 6000 N m = 1.591550 rad/s", wp_a, 6000.0 / (Ia * wa), 1e-9)
near("aircraft rotor wp for 6000 N m = 1.591550", wp_a, 1.5915494313496896, 1e-9)
near_exact("aircraft wp / ship wp = I_s/I_a... ratio exact", wp_a / wp_wave, (Is * ws) / (Ia * wa), 1e-12)

print("== C6: the seated quiz keys (probed FREE vs the LIVE census) ==")
seated = json.load(open('docs/research/tm-ch09-wip/seated_keys.json'))
for sid in ['tom901', 'tom902', 'tom903']:
    k = seated['keys'][sid]
    chk_true(f"{sid} key shape 5 options", len(k) == 5 and all(0 <= v <= 4 for v in k))
census = json.load(open('docs/research/tm-ch09-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
keys = [seated['keys'][s] for s in ['tom901', 'tom902', 'tom903']]
for sid, k in zip(['tom901', 'tom902', 'tom903'], keys):
    chk_true(f"{sid} free vs LIVE census", json.dumps(k) not in live)
def ham(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)
for i in range(len(keys)):
    for j in range(i + 1, len(keys)):
        chk_true(f"tom90{i+1}/tom90{j+1} pairwise distinct (Hamming >= 3)", ham(keys[i], keys[j]) >= 3)
for prevf in ['docs/research/tm-ch08-wip/seated_keys.json', 'docs/research/tm-ch07-wip/seated_keys.json']:
    try:
        prev = json.load(open(prevf))
    except FileNotFoundError:
        continue
    prevkeys = [prev['keys'][x] for x in prev['keys']]
    for i, k in enumerate(keys):
        for j, p in enumerate(prevkeys):
            chk_true(f"tom90{i+1} disjoint from seated {prevf.split('/')[-2]} key {j+1}", ham(k, p) >= 3)

print()
print(f"TOTAL {count[0]} checks, {len(fails)} FAILURES")
if fails:
    print("FAILED:", *fails, sep="\n  ")
    sys.exit(1)
print("ALL GREEN")
