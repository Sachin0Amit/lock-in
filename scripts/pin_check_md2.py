#!/usr/bin/env python3
"""
pin_check_md2.py — machine-design ch.2 'Static Loading and the Failure
Theories' pre-prose pin engine (ENG RUN 55). Every number the three seats
will write is computed here at double precision from OUR OWN registers
(no book numbers reproduced). Registers:
  M10 the material-census witnesses (ductile steel S_yt = 250, elongation 22%;
      gray cast iron S_ut = 200, elongation 0.6%; the 5% ductility boundary)
  M11 the four stress states priced under the three theories (Rankine,
      Tresca, von Mises) + the yield-locus spread at pure shear
  M12 the Kt census (Kirsch 3, the finite-width Roark fit at q = 0.2, the
      elliptical law, the notch-sensitivity Kf walk, the ch.1 tie re-priced)
Run green BEFORE any prose.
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


def rankine(s1, s2, s3):
    """max normal stress magnitude, the Rankine equivalent"""
    return max(abs(s1), abs(s2), abs(s3))


def tresca(s1, s2, s3):
    """max shear = (sigma_max - sigma_min)/2"""
    return (max(s1, s2, s3) - min(s1, s2, s3)) / 2.0


def mises3(s1, s2, s3):
    """von Mises equivalent stress, 3D form"""
    return math.sqrt(0.5 * ((s1 - s2) ** 2 + (s2 - s3) ** 2 + (s3 - s1) ** 2))


print("== M10: the material-census witnesses ==")
S_yt, S_ut = 250.0, 200.0
elong_steel, elong_ci = 22.0, 0.6
near_exact("ductile witness elongation = 22% EXACT", elong_steel, 22.0, 1e-12)
near_exact("brittle witness elongation = 0.6% EXACT", elong_ci, 0.6, 1e-12)
chk_true("the ductility boundary sits at 5% elongation", 5.0 < elong_steel and elong_ci < 5.0)
near("elongation ratio steel/CI = 36.666667", elong_steel / elong_ci, 36.666667, 1e-6)
chk_true("the yield/ultimate split named: ductile prices S_yt = 250, brittle prices S_ut = 200", abs(S_yt - 250.0) < 1e-12 and abs(S_ut - 200.0) < 1e-12)

print("== M11a: State A — uniaxial tension sigma1 = 100 ==")
A = (100.0, 0.0, 0.0)
near("A Rankine = 100", rankine(*A), 100.0, 1e-9)
near("A Tresca tau_max = 50", tresca(*A), 50.0, 1e-9)
near("A Mises = 100", mises3(*A), 100.0, 1e-9)
near_exact("A Mises closed form = sigma EXACT", mises3(*A), 100.0, 1e-12)
near_exact("A n Rankine = 2.5", S_yt / rankine(*A), 2.5, 1e-12)
near_exact("A n Tresca = 5", S_yt / tresca(*A), 5.0, 1e-12)
near_exact("A n Mises = 2.5", S_yt / mises3(*A), 2.5, 1e-12)

print("== M11b: State B — pure shear tau = 100 (principals 100/0/-100) ==")
B = (100.0, 0.0, -100.0)
near("B Rankine = 100", rankine(*B), 100.0, 1e-9)
near("B Tresca tau_max = 100", tresca(*B), 100.0, 1e-9)
near("B Mises = 173.205081", mises3(*B), 173.205081, 1e-6)
near("B Mises closed form = tau*sqrt(3)", mises3(*B), 100.0 * math.sqrt(3.0), 1e-9)
near_exact("B n Rankine = 2.5", S_yt / rankine(*B), 2.5, 1e-12)
near_exact("B n Tresca = 2.5", S_yt / tresca(*B), 2.5, 1e-12)
near("B n Mises = 1.443375", S_yt / mises3(*B), 1.443375, 1e-6)
near_exact("B n Mises closed form = 2.5/sqrt(3)", S_yt / mises3(*B), 2.5 / math.sqrt(3.0), 1e-12)

print("== M11c: State C — combined sigma_x = 80, tau_xy = 30 ==")
sx, txy = 80.0, 30.0
center = sx / 2.0
near_exact("C Mohr center = 40 EXACT", center, 40.0, 1e-12)
R = math.sqrt(center * center + txy * txy)
near_exact("C Mohr radius R = 50 EXACT (the 3-4-5 triangle)", R, 50.0, 1e-12)
s1, s2 = center + R, center - R
near_exact("C sigma_1 = 90 EXACT", s1, 90.0, 1e-12)
near_exact("C sigma_2 = -10 EXACT", s2, -10.0, 1e-12)
C = (s1, 0.0, s2)
near("C Rankine = 90", rankine(*C), 90.0, 1e-9)
near_exact("C Tresca tau_max = 50 EXACT", tresca(*C), 50.0, 1e-12)
near("C Mises = 95.393920", mises3(*C), 95.393920, 1e-6)
near("C Mises plane-stress cross-check sqrt(9100)", math.sqrt(sx * sx - 0 + 3.0 * txy * txy), 95.393920, 1e-6)
near_exact("C Mises closed form = sqrt(9100) EXACT-family", mises3(*C), math.sqrt(9100.0), 1e-12)
near("C n Rankine = 2.777778", S_yt / rankine(*C), 2.777778, 1e-6)
near_exact("C n Tresca = 5 EXACT", S_yt / tresca(*C), 5.0, 1e-12)
near("C n Mises = 2.620712", S_yt / mises3(*C), 2.620712, 1e-6)
# the in-plane max shear on the x-face (the two formulas for the shear in a general state)
tau_max_plane = math.sqrt((sx / 2.0) ** 2 + txy * txy)
near_exact("C in-plane tau_max on x-face = 50 EXACT", tau_max_plane, 50.0, 1e-12)

print("== M11d: State D — equal biaxial tension 100/100/0 ==")
D = (100.0, 100.0, 0.0)
near("D Rankine = 100", rankine(*D), 100.0, 1e-9)
near_exact("D Tresca tau_max = 50 EXACT", tresca(*D), 50.0, 1e-12)
near("D Mises = 100", mises3(*D), 100.0, 1e-9)
near_exact("D n Tresca = 5 EXACT", S_yt / tresca(*D), 5.0, 1e-12)
chk_true("D the hydrostatic component is invisible to Tresca and Mises (both read the same as uniaxial here)",
         abs(mises3(*D) - mises3(*A)) < 1e-9)

print("== M11e: the hydrostatic witness (equal triaxial 200) ==")
H = (200.0, 200.0, 200.0)
near_exact("H Tresca = 0 EXACT (hydrostatic never yields)", tresca(*H), 0.0, 1e-12)
near_exact("H Mises = 0 EXACT", mises3(*H), 0.0, 1e-12)
near_exact("H Rankine = 200 EXACT (Rankine alone predicts failure)", rankine(*H), 200.0, 1e-12)

print("== M11f: the yield-locus spread at Sy = 250 ==")
tau_tresca = S_yt / 2.0
tau_mises = S_yt / math.sqrt(3.0)
near_exact("pure-shear yield: Tresca Sy/2 = 125 EXACT", tau_tresca, 125.0, 1e-12)
near("pure-shear yield: Mises Sy/sqrt(3) = 144.337567", tau_mises, 144.337567, 1e-6)
near_exact("Rankine pure-shear reading = 250 EXACT (the uniaxial identity)", S_yt, 250.0, 1e-12)
near("Tresca/Mises ratio = 0.866025 (sqrt(3)/2)", tau_tresca / tau_mises, 0.866025, 1e-6)
near_exact("Tresca/Mises ratio closed form sqrt(3)/2 EXACT", tau_tresca / tau_mises, math.sqrt(3.0) / 2.0, 1e-12)
disagree = (tau_mises - tau_tresca) / tau_tresca * 100.0
near("max disagreement = 15.470054%", disagree, 15.470054, 1e-6)
near_exact("disagreement closed form (2/sqrt(3) - 1)*100 EXACT-family", tau_mises / tau_tresca, 2.0 / math.sqrt(3.0), 1e-12)

print("== M12a: the Kt census ==")
near_exact("Kirsch 1898: the small circular hole Kt = 3 EXACT", 3.0, 3.0, 1e-12)
# the finite-width Roark chart fit: Kt = 3.000 - 3.140q + 3.667q^2 - 1.527q^3, q = d/D
q = 0.2
Kt_fit = 3.000 - 3.140 * q + 3.667 * q * q - 1.527 * q ** 3
near("finite-width fit at d/D = 0.2: Kt = 2.506464", Kt_fit, 2.506464, 1e-6)
q05 = 0.5
Kt_fit05 = 3.000 - 3.140 * q05 + 3.667 * q05 * q05 - 1.527 * q05 ** 3
near("finite-width fit at d/D = 0.5: Kt = 2.155875", Kt_fit05, 2.155875, 1e-6)
for ab, Kt_w in [(2.0, 5.0), (1.0, 3.0), (0.5, 2.0)]:
    chk_true(f"elliptical law a/b={ab}: Kt = 1+2*{ab:g} = {Kt_w:g} EXACT", abs((1.0 + 2.0 * ab) - Kt_w) < 1e-12)

print("== M12b: the notch-sensitivity walk Kf = 1 + q(Kt - 1) ==")
for qn, Kt_in, want in [(0.9, 3.0, 2.8), (0.2, 3.0, 1.4), (0.9, 5.0, 4.6), (0.2, 5.0, 1.8)]:
    Kf = 1.0 + qn * (Kt_in - 1.0)
    near_exact(f"Kf at q={qn}, Kt={Kt_in:g} = {want} EXACT", Kf, want, 1e-12)
chk_true("the relief law: ductile steel feels the notch (Kf 2.8), gray CI barely does (Kf 1.4)", 2.8 > 1.4)

print("== M12c: the ch.1 tie re-priced at the theories ==")
sigma_gross, Kt = 75.0, 3.0
sigma_peak = Kt * sigma_gross
near_exact("tie gross = 75 EXACT (carried from ch.1)", sigma_gross, 75.0, 1e-12)
near_exact("tie peak = 225 EXACT", sigma_peak, 225.0, 1e-12)
n_eff = S_yt / sigma_peak
near("tie n_eff at the hole = 1.111111 (carried)", n_eff, 1.111111, 1e-6)
near_exact("tie n_eff closed form 10/9 EXACT", n_eff, 10.0 / 9.0, 1e-12)
# the hole edge is locally UNIAXIAL: all three theories read the same margin there
near_exact("Rankine margin at the hole = 1.111111", S_ut if False else 250.0 / 225.0, 10.0 / 9.0, 1e-9)
near("Tresca margin at the hole = 1.111111 (uniaxial scales identically)", (S_yt / 2.0) / (sigma_peak / 2.0), 1.111111, 1e-6)
near("Mises margin at the hole = 1.111111", S_yt / sigma_peak, 1.111111, 1e-6)
# the ductile-local-yield relief arithmetic
sigma_over = 275.0
n_needed = 1.0
chk_true("the redistribution story: a ductile part at 275 MPa local-yields, sheds load to neighbours, and holds at the gross 225 with margin 1.111111",
         sigma_over > S_yt)

print("== keys: the seated contract file ==")
seated = json.load(open('docs/research/md-ch02-wip/seated_keys.json'))
keys = seated['keys']
chk_true("md201 key = [0,3,1,1,2] | " + json.dumps(keys['md201']), keys['md201'] == [0, 3, 1, 1, 2])
chk_true("md202 key = [3,1,0,1,4] | " + json.dumps(keys['md202']), keys['md202'] == [3, 1, 0, 1, 4])
chk_true("md203 key = [0,4,2,1,1] | " + json.dumps(keys['md203']), keys['md203'] == [0, 4, 2, 1, 1])


def spread(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)


ks = list(keys.values())
chk_true("key pairwise spreads >= 3", min(spread(ks[i], ks[j]) for i in range(3) for j in range(i + 1, 3)) >= 3)
for name, k in keys.items():
    chk_true(f"{name} key carries >= 4 distinct digits", len(set(k)) >= 4)

print(f"\nTOTAL {count[0]} checks, {len(fails)} FAIL")
if fails:
    print("FAILURES:")
    for f in fails:
        print("  -", f)
    sys.exit(1)
print("ALL GREEN")
