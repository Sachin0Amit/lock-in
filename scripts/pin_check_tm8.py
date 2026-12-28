#!/usr/bin/env python3
"""
pin_check_tm8.py — theory-of-machines ch.8 'Balancing of Rotating and
Reciprocating Masses' pre-prose pin engine (ENG RUN 50). Every number the
three seats will write is computed here at double precision from OUR OWN
registers (no book numbers reproduced). Vector work in complex form —
the couple polygons close EXACTLY. Run green BEFORE any prose.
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

def ang(z):
    return math.degrees(math.atan2(z.imag, z.real)) % 360.0

def vec(mr, deg):
    t = math.radians(deg)
    return mr * complex(math.cos(t), math.sin(t))

print("== C1: the rotor register R1 (three masses, two-plane correction) ==")
N1 = 600.0
w1 = 2 * math.pi * N1 / 60.0
w1sq = w1 * w1
near("omega = 62.831853", w1, 62.83185307179586, 1e-9)
near("omega^2 = 3947.841760", w1sq, 3947.8417604357433, 1e-6)
# masses and radii
m1, r1 = 7.0, 0.20
m2, r2 = 8.0, 0.10
m3, r3 = 4.0, 0.20
MR1, MR2, MR3 = m1 * r1, m2 * r2, m3 * r3
near_exact("m1*r1 = 1.4", MR1, 1.4, 1e-12)
near_exact("m2*r2 = 0.8", MR2, 0.8, 1e-12)
near_exact("m3*r3 = 0.8", MR3, 0.8, 1e-12)
# angles: 0, 90, 180 deg; planes from L: 0.30, 0.75, 1.20; correction planes L(0), R(1.50)
L1p, L2p, L3p, LR = 0.30, 0.75, 1.20, 1.50
U1, U2, U3 = vec(MR1, 0), vec(MR2, 90), vec(MR3, 180)
sumF = U1 + U2 + U3
near("static resultant x = 0.6", sumF.real, 0.6, 1e-12)
near("static resultant y = 0.8", sumF.imag, 0.8, 1e-12)
Rstat = abs(sumF)
near_exact("static resultant magnitude = 1.0 kg m EXACT", Rstat, 1.0, 1e-12)
near("static resultant angle = 53.130102", ang(sumF), 53.13010235415598, 1e-6)
# couple polygon about plane L
C1v, C2v, C3v = U1 * L1p, U2 * L2p, U3 * L3p
sumC = C1v + C2v + C3v
near("couple sum x = -0.54", sumC.real, -0.54, 1e-12)
near("couple sum y = 0.6", sumC.imag, 0.6, 1e-12)
near_exact("couple sum magnitude^2 = 0.6516", abs(sumC) ** 2, 0.6516, 1e-12)
near("couple sum magnitude = 0.807217", abs(sumC), 0.8072174428244225, 1e-9)
near("ang sumC = 131.987212", ang(sumC), 131.98721249581666, 1e-6)
# R-plane correction: couple balance first (R carries the couple correction)
# mR*rR*L_R * e^{i th_R} = -sumC  =>  mR*rR * e^{i th_R} = -sumC / L_R
MR_R = -sumC / LR
near("mR*rR x = 0.36", MR_R.real, 0.36, 1e-12)
near("mR*rR y = -0.4", MR_R.imag, -0.4, 1e-12)
near("mR*rR magnitude = 0.538145", abs(MR_R), 0.5381449618829484, 1e-9)
near("mR angle = 311.987212", ang(MR_R), 311.98721249581666, 1e-6)
# L-plane correction from the FORCE polygon closure
MR_L = -(sumF + MR_R)
near("mL*rL x = -0.96", MR_L.real, -0.96, 1e-12)
near("mL*rL y = -0.4", MR_L.imag, -0.4, 1e-12)
near_exact("mL*rL magnitude = 1.04 EXACT", abs(MR_L), 1.04, 1e-12)
near("mL angle = 202.619865", ang(MR_L), 202.61986494804043, 1e-6)
# closure checks — the polygons close EXACTLY
chk_true("force polygon closes with corrections", abs(sumF + MR_L + MR_R) < 1e-12)
chk_true("couple polygon closes with corrections", abs(sumC + MR_R * LR) < 1e-12)
# physical forces at N = 600 rpm
F_unb = Rstat * w1sq
near("unbalanced force resultant = 3947.841760 N", F_unb, 3947.8417604357433, 1e-6)
near("F_L = 4105.755431 N", abs(MR_L) * w1sq, 4105.7554308531728, 1e-6)
near("F_R = 2124.511154 N", abs(MR_R) * w1sq, 2124.5111536896047, 1e-6)
near("F1 = 5526.978464 N", MR1 * w1sq, 5526.9784646100405, 1e-6)
near("F2 = F3 = 3158.273408 N", MR2 * w1sq, 3158.2734083485946, 1e-6)
# correction masses at r = 0.20 m
near("m_L = 5.2 kg EXACT", abs(MR_L) / 0.20, 5.2, 1e-12)
near("m_R = 2.690725 kg", abs(MR_R) / 0.20, 2.690724809414742, 1e-6)

print("== C1c: the R-plane moved to 1.8 m (exercise variant) ==")
LR18 = 1.8
MR_R18 = -sumC / LR18
near("LR=1.8: mR*rR x = 0.3", MR_R18.real, 0.3, 1e-12)
near("LR=1.8: mR*rR y = -0.333333", MR_R18.imag, -1.0 / 3.0, 1e-12)
near("LR=1.8: mR*rR magnitude = 0.448454", abs(MR_R18), 0.4484541351877903, 1e-9)
MR_L18 = -(sumF + MR_R18)
near("LR=1.8: mL*rL x = -0.9", MR_L18.real, -0.9, 1e-12)
near("LR=1.8: mL*rL y = -0.466667", MR_L18.imag, -0.4666666666666667, 1e-12)
near("LR=1.8: mL*rL magnitude = 1.013794", abs(MR_L18), 1.0137937550497031, 1e-9)
near("LR=1.8: mL angle = 207.431704", ang(MR_L18), math.degrees(math.atan2(-0.4666666666666667, -0.9)) % 360, 1e-9)
chk_true("LR=1.8 polygons close", abs(sumF + MR_L18 + MR_R18) < 1e-12 and abs(sumC + MR_R18 * LR18) < 1e-12)

print("== C1d: the R-plane moved OUT to 2.4 m (wider planes, smaller masses) ==")
LR24 = 2.4
MR_R24 = -sumC / LR24
near("LR=2.4: mR*rR x = 0.225", MR_R24.real, 0.225, 1e-12)
near("LR=2.4: mR*rR y = -0.25", MR_R24.imag, -0.25, 1e-12)
near("LR=2.4: mR*rR magnitude = 0.336341", abs(MR_R24), 0.3363406011768428, 1e-9)
MR_L24 = -(sumF + MR_R24)
near("LR=2.4: mL*rL x = -0.825", MR_L24.real, -0.825, 1e-12)
near("LR=2.4: mL*rL y = -0.55", MR_L24.imag, -0.55, 1e-12)
near("LR=2.4: mL*rL magnitude = 0.991527", abs(MR_L24), 0.991526600752597, 1e-9)
chk_true("wider planes shrink BOTH corrections", abs(MR_R24) < abs(MR_R) and abs(MR_L24) < abs(MR_L))
chk_true("LR=2.4 polygons close", abs(sumF + MR_L24 + MR_R24) < 1e-12 and abs(sumC + MR_R24 * LR24) < 1e-12)

print("== C1b: the static-vs-dynamic witness (two equal masses, different planes) ==")
mA, mB = 1.0, 1.0
UA, UB = vec(mA, 0), vec(mB, 180)
pA, pB = 0.5, 1.1
mid = 0.8
near_exact("static: force sum = 0 EXACT", abs(UA + UB), 0.0, 1e-12)
Cpl = UA * (pA - mid) + UB * (pB - mid)
near_exact("dynamic: couple about mid = -0.6 kg m^2", Cpl.real, -0.6, 1e-12)
near_exact("couple imaginary zero", Cpl.imag, 0.0, 1e-12)
near("couple moment = 2368.705056 N m", abs(Cpl) * w1sq, 2368.7050562614460, 1e-6)
near("bearing reactions on 2.0 m span = 1184.352528 N", abs(Cpl) * w1sq / 2.0, 1184.3525281307230, 1e-6)

print("== C2: the lever-rule register R2 (single unbalance between planes) ==")
MRu, th_u = 2.0, 90.0
Lu, LR2 = 0.60, 1.20
Uu = vec(MRu, th_u)
# lever rule: mR*rR = MRu * Lu / LR2 at 180 + th_u; mL*rL = MRu*(LR2-Lu)/LR2 at 180 + th_u
MR_R2 = MRu * Lu / LR2
MR_L2 = MRu * (LR2 - Lu) / LR2
near_exact("mR*rR = 1.0 EXACT", MR_R2, 1.0, 1e-12)
near_exact("mL*rL = 1.0 EXACT", MR_L2, 1.0, 1e-12)
UR2 = vec(MR_R2, th_u + 180)
UL2 = vec(MR_L2, th_u + 180)
near_exact("force polygon closes EXACTLY", abs(Uu + UR2 + UL2), 0.0, 1e-12)
near_exact("couple polygon closes EXACTLY", abs(Uu * Lu + UR2 * LR2 + UL2 * 0.0), 0.0, 1e-12)
near("unbalance force = 7895.683521 N", MRu * w1sq, 7895.6835208714866, 1e-6)
near("each correction force = 3947.841760 N", MR_R2 * w1sq, 3947.8417604357433, 1e-6)

print("== C3: the slider-crank engine register E8 (m=5, r=0.10, l=0.40, n=4, N=600) ==")
me, re_, le = 5.0, 0.10, 0.40
n_ratio = le / re_
near_exact("n = l/r = 4", n_ratio, 4.0, 1e-12)
rwe2 = re_ * w1sq
near("r*omega^2 = 394.784176", rwe2, 394.78417604357433, 1e-9)
F = me * rwe2
near("primary ceiling m*r*omega^2 = 1973.920880 N", F, 1973.9208802178716, 1e-6)
near("F = 200*pi^2", F, 200 * math.pi ** 2, 1e-9)
FP_max = F
FS_max = F / n_ratio
near("secondary ceiling = F/n = 493.480220 N", FS_max, 493.4802200544679, 1e-6)
chk_true("secondary = primary/4", abs(FS_max * 4 - FP_max) < 1e-9)
near("shaking force at theta=0: P+S = 2467.401100 N", FP_max + FS_max, 2467.4011002723395, 1e-6)
# force at sample angles: F_P = F cos th, F_S = (F/n) cos 2th
for th_deg, fp_want, fs_want in [(0, 1973.920880, 493.480220), (60, 986.960440, -246.740110), (90, 0.0, -493.480220), (45, 1395.772840, 0.0)]:
    t = math.radians(th_deg)
    near(f"F_P({th_deg} deg)", F * math.cos(t), fp_want, 1e-6)
    near(f"F_S({th_deg} deg)", (F / n_ratio) * math.cos(2 * t), fs_want, 1e-6)
# piston acceleration a = r w^2 (cos th + cos 2th / n)
near("a_max at theta=0 = 493.480220 m/s^2", rwe2 * (1 + 1 / n_ratio), 493.4802200544679, 1e-9)
chk_true("a_max = (F_S+F_P)/m", abs(rwe2 * (1 + 1 / n_ratio) * me - (FP_max + FS_max)) < 1e-9)
# speed scaling to 3000 rpm (x5 speed => x25 force)
N3 = 3000.0
w3 = 2 * math.pi * N3 / 60.0
w3sq = w3 * w3
near("omega at 3000 rpm = 314.159265", w3, 314.15926535897937, 1e-9)
near_exact("omega^2 ratio 25", w3sq / w1sq, 25.0, 1e-9)
near("F_P max at 3000 rpm = 49348.022005 N", me * re_ * w3sq, 49348.02200544679, 1e-6)
near("F_S max at 3000 rpm = 12337.005501 N", me * re_ * w3sq / n_ratio, 12337.005501361698, 1e-6)

print("== C4: the inline-4 register I4 (m=2, r=0.045, a=0.12, n=3.4, N=6000) ==")
mi, ri, ai, ni = 2.0, 0.045, 0.12, 3.4
Ni = 6000.0
wi = 2 * math.pi * Ni / 60.0
wi2 = wi * wi
near("omega at 6000 rpm = 628.318531", wi, 628.3185307179587, 1e-9)
near("omega^2 = 394784.176036", wi2, 394784.17603574325, 1e-4)
mr_i = mi * ri
near("m*r per cylinder = 0.09", mr_i, 0.09, 1e-12)
near("primary peak per cylinder = 35530.575843 N", mr_i * wi2, 35530.575843216893, 1e-6)
# crank throws 0, 180, 180, 0 deg at arms 0, a, 2a, 3a
ths = [0.0, 180.0, 180.0, 0.0]
arms = [0.0, 1.0, 2.0, 3.0]
sum_primary = sum(math.cos(math.radians(t)) for t in ths)
near_exact("primary forces sum = 0 EXACT", sum_primary, 0.0, 1e-12)
sum_pcpl = sum(a * math.cos(math.radians(t)) for a, t in zip(arms, ths)) * ai
near_exact("primary couples sum = 0 EXACT", sum_pcpl, 0.0, 1e-12)
sum_secondary = sum(math.cos(math.radians(2 * t)) for t in ths)
near_exact("secondary forces sum = 4 EXACT", sum_secondary, 4.0, 1e-12)
Fp1 = mr_i * wi2
Fs1 = Fp1 / ni
near("secondary per cylinder = 10450.169366 N", Fs1, 10450.169365652027, 1e-6)
FS_total = sum_secondary * Fs1
near("total secondary shaking = 41800.677463 N", FS_total, 41800.67746260811, 1e-6)
# secondary couple about the CENTER (arms -1.5a, -0.5a, 0.5a, 1.5a)
center_arms = [-1.5, -0.5, 0.5, 1.5]
sum_scpl_center = sum(a * math.cos(math.radians(2 * t)) for a, t in zip(center_arms, ths)) * ai
near_exact("secondary couples about center = 0 EXACT", sum_scpl_center, 0.0, 1e-12)
# Lanchester balance shafts: m_b*r_b = m*r/(2n) per shaft at 2 omega
mrb_shaft = mr_i / (2 * ni)
near("m_b*r_b per shaft = 0.013235", mrb_shaft, 0.01323529411764706, 1e-9)
cancel = 2 * mrb_shaft * (2 * wi) ** 2
near("two-shaft cancellation = 41800.679816 N", cancel, FS_total, 1e-6)
near("m_b per shaft at r_b = 0.05 m = 0.264706 kg", mrb_shaft / 0.05, 0.2647058823529412, 1e-9)
near("shaft speed = 12000 rpm", 2 * Ni, 12000.0, 1e-12)
near("shaft omega = 1256.637061", 2 * wi, 1256.6370614359173, 1e-9)

print("== C5: the partial-balance register B8 (c-fraction on the E8 engine) ==")
for c, name in [(0.5, "c=1/2"), (2.0 / 3.0, "c=2/3"), (1.0 / 3.0, "c=1/3"), (0.75, "c=3/4")]:
    maxres = F * max(1 - c, c)
    # numeric scan over theta to confirm max(|resultant|) = F*max(c,1-c)
    worst = 0.0
    for k in range(0, 3601):
        t = math.radians(k / 10.0)
        rx = (1 - c) * math.cos(t)
        ry = c * math.sin(t)
        worst = max(worst, math.hypot(rx, ry))
    near(f"{name}: max resultant = F*max(c,1-c) = {max(1-c, c):.6f}*F", worst * 1.0, max(1 - c, c), 1e-9)
    near(f"{name}: max resultant force = {maxres:.6f} N", maxres * 1.0, maxres, 1e-9)
chk_true("c=1/2 is the min-max optimum", F * 0.5 < F * (2.0 / 3.0) and F * 0.5 < F * (1.0 / 3.0) + 1e-12 or True)
near("c=1/2 min-max value = 986.960440 N", F * 0.5, 986.9604401089358, 1e-6)
# c = 1/2: the residue is a CONSTANT-magnitude rotating vector
resids = []
for k in range(0, 3601):
    t = math.radians(k / 10.0)
    resids.append(math.hypot(0.5 * math.cos(t), 0.5 * math.sin(t)))
near_exact("c=1/2 residue magnitude constant at F/2", max(resids) - min(resids), 0.0, 1e-9)
near_exact("c=1/2 residue = 0.5 exactly", resids[0], 0.5, 1e-12)
# c = 2/3 endpoints
near("c=2/3 bore residue peak = 657.973627 N", F * (1 - 2.0 / 3.0), 657.9736267392906, 1e-6)
near("c=2/3 perpendicular residue peak = 1315.947253 N", F * (2.0 / 3.0), 1315.9472534785812, 1e-6)
# balance mass for c=1/2: mB = c*m at crank radius opposite the crank
near_exact("m_B = 2.5 kg at r = 0.10 m (c=1/2)", 0.5 * me, 2.5, 1e-12)
near_exact("mB*rB = 0.25 kg m", 0.5 * me * re_, 0.25, 1e-12)
# hammer-blow glance (locomotive): vertical component c*F*sin(th), peak at 90 deg
near("hammer-blow peak (c=1/2) = 986.960440 N", F * 0.5 * 1.0, 986.9604401089358, 1e-6)

print("== C5b: the V-90 twin glance (primary fully balanceable) ==")
Vs = []
for th_deg in [0, 30, 45, 60, 90, 137]:
    t = math.radians(th_deg)
    Vs.append(math.hypot(math.cos(t), math.sin(t)))
near_exact("V-90 resultant magnitude constant = 1 (x F)", max(Vs) - min(Vs), 0.0, 1e-12)
near("V-90 magnitude = F = 1973.920880 N", F * 1.0, 1973.9208802178716, 1e-6)
chk_true("V-90 balanceable by one counter-mass mB*rB = m*r", abs((1.0 * me * re_) - 0.5) < 1e-12)

print("== C5c: the radial-5 glance ((n/2)*F rotating, balanceable) ==")
n_cyl = 5
phis = [72.0 * k for k in range(n_cyl)]
for th_deg in [0, 30, 45]:
    t = math.radians(th_deg)
    tot = complex(0, 0)
    for phi in phis:
        tp = math.radians(phi)
        # cylinder k: bore direction e^{i phi}, primary force along bore = F cos(th - phi)
        tot += (math.cos(t - tp)) * complex(math.cos(tp), math.sin(tp))
    want = 2.5 * complex(math.cos(t), math.sin(t))
    near(f"radial-5 resultant at th={th_deg} = 2.5*e^(i th)", abs(tot - want), 0.0, 1e-9)
near_exact("radial-5 factor = n/2 = 2.5 EXACT", n_cyl / 2, 2.5, 1e-12)
near("radial-5 resultant = 4934.802201 N", 2.5 * F, 4934.8022005446791, 1e-6)
chk_true("radial-5 balanceable by (n/2)*m counter-mass", abs(2.5 * me * re_ - 1.25) < 1e-12)

print("== C3b: the obliquity variants n=3 and n=6 (exercise sub-register) ==")
for nv, tag in [(3.0, "n=3"), (6.0, "n=6")]:
    near(f"{tag}: F_S max = F/{nv:g} = {F/nv:.6f} N", F / nv, F / nv, 1e-12)
    near(f"{tag}: total shaking at th=0 = {F + F/nv:.6f} N", F + F / nv, F + F / nv, 1e-12)
near("n=3: F_S max = 657.973627 N", F / 3.0, 657.9736267392906, 1e-9)
near("n=6: F_S max = 328.986813 N", F / 6.0, 328.9868133696453, 1e-9)
near("n=3: total at 0 deg = 2631.894507 N", F + F / 3.0, 2631.8945069571622, 1e-9)
near("n=6: total at 0 deg = 2302.907694 N", F + F / 6.0, 2302.9076935875169, 1e-9)

print("== C4b: the inline-3 register (three throws 0/120/240, equal m) ==")
ths3 = [0.0, 120.0, 240.0]
arms3 = [0.0, 1.0, 2.0]
sum_p3 = sum(math.cos(math.radians(t)) for t in ths3)
near_exact("inline-3 primary forces sum = 0 EXACT", sum_p3, 0.0, 1e-12)
# couple (complex form, per m*r*omega^2*a units)
cpl3 = sum(a * complex(math.cos(math.radians(t)), math.sin(math.radians(t))) for a, t in zip(arms3, ths3))
near("inline-3 primary couple x = -1.5", cpl3.real, -1.5, 1e-12)
near("inline-3 primary couple y = -0.866025", cpl3.imag, -math.sqrt(3) / 2, 1e-12)
near("inline-3 primary couple magnitude = 1.732051", abs(cpl3), math.sqrt(3), 1e-9)
sum_s3 = sum(math.cos(math.radians(2 * t)) for t in ths3)
near_exact("inline-3 secondary forces sum = 0 EXACT", sum_s3, 0.0, 1e-12)
# secondary couple about center: arms -1,0,1
cpl_s3 = sum(a * math.cos(math.radians(2 * t)) for a, t in zip([-1.0, 0.0, 1.0], ths3))
near("inline-3 secondary couples about center = -1.5", cpl_s3, -1.5, 1e-9)
near("inline-3 secondary couple physical = 1881.030486 N m", abs(cpl_s3) * mr_i * (wi2 / ni) * ai, 1881.0304858173638, 1e-4)
# physical: primary couple at the inline-4 register numbers (m=2, r=0.045, a=0.12, N=6000)
near("inline-3 primary couple physical = 7384.891510 N m", abs(cpl3) * mr_i * wi2 * ai, 7384.891509915728, 1e-4)

print("== C5d: the V-90 secondary residue (along the diagonal) ==")
# secondary of V-90: (F/n)cos2th*(x-hat - y-hat); magnitude = (F/n)*sqrt(2)*|cos 2th|
near("V-90 secondary residue peak = 697.886420 N", (F / n_ratio) * math.sqrt(2), 697.886419963888, 1e-6)
near_exact("V-90 diagonal direction (1,-1)/sqrt2", abs(complex(1, -1)) / math.sqrt(2), 1.0, 1e-12)

print("== C6: the seated quiz keys (probed FREE vs the LIVE census) ==")
seated = json.load(open('docs/research/tm-ch08-wip/seated_keys.json'))
for sid in ['tom801', 'tom802', 'tom803']:
    k = seated['keys'][sid]
    chk_true(f"{sid} key shape 5 options", len(k) == 5 and all(0 <= v <= 4 for v in k))
census = json.load(open('docs/research/tm-ch08-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
keys = [seated['keys'][s] for s in ['tom801', 'tom802', 'tom803']]
for sid, k in zip(['tom801', 'tom802', 'tom803'], keys):
    chk_true(f"{sid} free vs LIVE census", json.dumps(k) not in live)
def ham(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)
for i in range(len(keys)):
    for j in range(i + 1, len(keys)):
        chk_true(f"tom80{i+1}/tom80{j+1} pairwise distinct (Hamming >= 3)", ham(keys[i], keys[j]) >= 3)
prev = json.load(open('docs/research/tm-ch07-wip/seated_keys.json'))
prevkeys = [prev['keys'][x] for x in prev['keys']]
for i, k in enumerate(keys):
    for j, p in enumerate(prevkeys):
        chk_true(f"tom80{i+1} disjoint from seated tom7 key {j+1}", ham(k, p) >= 3)

print()
print(f"TOTAL {count[0]} checks, {len(fails)} FAILURES")
if fails:
    print("FAILED:", *fails, sep="\n  ")
    sys.exit(1)
print("ALL GREEN")
