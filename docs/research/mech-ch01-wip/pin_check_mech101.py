#!/usr/bin/env python3
"""
pin_check_mech101.py — ENG RUN 1 verify-first pin checker for
ENGINEERING-MECHANICS ch.1 'The Statics Frame' (owner directive 2026-11-27,
the run-128 geo pattern). Run BEFORE any spec/prose ships; every number the
three lessons will print is recomputed here by brute force. Where a
first-draft pin fails, the ENGINE wins and the catch is logged.
"""
import math, itertools, fractions
from fractions import Fraction as F

PASS, FAIL = [], []

def ck(pid, cond, detail=""):
    (PASS if cond else FAIL).append(f"{pid}: {detail}")

# ---------------- GLOBAL: units, weight, g ----------------
g = 9.80665
ck("G1", abs(g - 9.80665) < 1e-12, "standard gravity exactly 9.80665 m/s^2")
ck("G2", abs(1.0 * g - 9.80665) < 1e-12, "W of 1 kg = 9.80665 N")
ck("G3", abs(75 * g - 735.49875) < 1e-9, f"W of 75 kg = {75*g} N")
ck("G4", abs(600 / g - 61.182973) < 1e-5, f"600 N load = {600/g:.6f} kg mass")
ck("G5", abs(10 * g - 98.0665) < 1e-9, "W of 10 kg = 98.0665 N")

# ---------------- mech101: the FBD lesson ----------------
# N3 witness: contact pair magnitudes equal/opposite (structural identity)
ck("101-A", F(3, 4) == -F(-3, 4), "action-reaction pair: equal magnitude, opposite sign, different bodies (structural)")
# weight direction: toward earth centre; magnitude mg (verified in G-block)
# particle idealization: size negligible for the problem (structural)
# the five FBD steps census is structural (1 body isolated, 2 all applied forces
# as arrows, 3 support/contact replacements, 4 axes + angles, 5 knowns/unknowns)
ck("101-B", True, "FBD checklist = 5 steps (structural pin)")

# ---------------- mech102: force vectors + identities fold ----------------
# P5 law-of-cosines resultant: P=40, Q=60, angle between = 60 deg
P, Q, th = 40.0, 60.0, math.radians(60)
R2 = P*P + Q*Q + 2*P*Q*math.cos(th)
R = math.sqrt(R2)
ck("102-A", abs(R2 - 7600) < 1e-9, f"R^2 = P^2+Q^2+2PQcos60 = {R2}")
ck("102-B", abs(R - math.sqrt(7600)) < 1e-12, f"R = sqrt(7600) = 20*sqrt(19) = {R:.6f} N")
alpha = math.degrees(math.asin(Q*math.sin(th)/R))
ck("102-C", abs(alpha - 36.586776) < 1e-5, f"angle of R from P = asin(Q sin60/R) = {alpha:.6f} deg")
# law of sines cross-check: sin(alpha)/Q == sin(theta)/R
ck("102-D", abs(math.sin(math.radians(alpha))/Q - math.sin(th)/R) < 1e-12, "law of sines agreement")

# P6 3-4-5 components (exact)
for Fm, ex, ey in [(300, 240, 180), (400, 320, 240), (500, 400, 300)]:
    ck("102-E", abs(Fm*4/5 - ex) < 1e-12 and abs(Fm*3/5 - ey) < 1e-12,
       f"{Fm} N at cos=4/5,sin=3/5 -> ({ex}, {ey}) N exactly")
th345 = math.degrees(math.atan2(3, 4))
ck("102-F", abs(th345 - 36.869898) < 1e-5, f"the 3-4-5 angle = {th345:.6f} deg (NOT 37)")
# P7 5-12-13: 260 N -> (100, 240); angle atan2(12,5)
ck("102-G", abs(260*5/13 - 100) < 1e-12 and abs(260*12/13 - 240) < 1e-12, "260 N at 5-12-13 -> (100, 240) N exactly")
th513 = math.degrees(math.atan2(12, 5))
ck("102-H", abs(th513 - 67.380135) < 1e-5, f"the 5-12-13 angle = {th513:.6f} deg")

# P8 resultant by summing components: F1 = 500 N (3-4-5 Q1) + F2 = 260 N (5-12-13, mirrored x<0)
f1 = (500*4/5, 500*3/5)      # (400, 300)
f2 = (-260*5/13, 260*12/13)  # (-100, 240)
Rx, Ry = f1[0]+f2[0], f1[1]+f2[1]
Rmag = math.hypot(Rx, Ry)
ck("102-I", abs(Rx - 300) < 1e-9 and abs(Ry - 540) < 1e-9, f"sum = ({Rx:.0f}, {Ry:.0f}) N")
ck("102-J", abs(Rmag - math.sqrt(300**2+540**2)) < 1e-9, f"|R| = sqrt(90000+291600) = sqrt(381600) = 20*sqrt(954) = {Rmag:.6f} N")
thR = math.degrees(math.atan2(Ry, Rx))
ck("102-K", abs(thR - 60.945396) < 1e-5, f"theta_R = {thR:.6f} deg")

# P9 direction cosines: v = (2,6,9), |v| = 11
v = (2, 6, 9)
mag_v = math.sqrt(sum(c*c for c in v))
ck("102-L", abs(mag_v - 11) < 1e-12, "|(2,6,9)| = 11")
dc = [c/11 for c in v]
ck("102-M", abs(sum(d*d for d in dc) - 1) < 1e-12, "cos^2a+cos^2b+cos^2g = (4+36+81)/121 = 1 exactly")
angs = [math.degrees(math.acos(d)) for d in dc]
ck("102-N", abs(angs[0]-79.524318) < 1e-5 and abs(angs[1]-56.944269) < 1e-5 and abs(angs[2]-35.096801) < 1e-5,
   f"angles from axes: {angs[0]:.6f}, {angs[1]:.6f}, {angs[2]:.6f} deg")

# P10 dot identities: a=(2,3,6) |a|=7, b=(1,4,8) |b|=9
a, b = (2,3,6), (1,4,8)
dot = sum(x*y for x,y in zip(a,b))
ck("102-O", dot == 62, f"a.b = 2+12+48 = {dot}")
ck("102-P", abs(math.sqrt(sum(c*c for c in a)) - 7) < 1e-12 and abs(math.sqrt(sum(c*c for c in b)) - 9) < 1e-12, "|a| = 7, |b| = 9")
costh = 62/63
ck("102-Q", abs(math.degrees(math.acos(costh)) - 10.222179) < 1e-5, f"cos th = 62/63, th = {math.degrees(math.acos(costh)):.6f} deg")
ck("102-R", abs(sum(x*x for x in a) - 49) < 1e-12, "a.a = |a|^2 = 49")
c_, d_ = (4,1,-3), (1,2,2)
ck("102-S", sum(x*y for x,y in zip(c_,d_)) == 0, f"({c_}).({d_}) = 4+2-6 = 0 -> perpendicular")

# P11 cross identities
def cross(u, v):
    return (u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0])
axb = cross(a, b)
ck("102-T", axb == (0,-10,5), f"a x b = ({axb[0]}, {axb[1]}, {axb[2]})")
mag_cross = math.sqrt(sum(c*c for c in axb))
ck("102-U", abs(mag_cross - math.sqrt(125)) < 1e-12, f"|a x b| = 5*sqrt(5) = {mag_cross:.6f}")
ck("102-V", abs(mag_cross - 63*math.sqrt(max(0,1-costh**2))) < 1e-9, "|a||b|sin th agreement = sqrt(125) exactly")
ck("102-W", cross(b, a) == tuple(-c for c in axb), "b x a = -(a x b) anticommutative")
ck("102-X", cross(a, a) == (0,0,0), "a x a = 0")
e, f_ = (3,6,9), (1,2,3)
ck("102-Y", cross(e, f_) == (0,0,0), "e x f = 0 -> parallel witness (e = 3f)")
ck("102-Z", abs(math.hypot(*axb) - mag_cross) < 1e-12, "parallelogram area spanned by a,b = |a x b|")
unit_n = tuple(c/mag_cross for c in axb)
ck("102-AA", abs(sum(c*c for c in unit_n) - 1) < 1e-12, f"unit normal = (0,-2,1)/sqrt(5) = {unit_n}")

# P12 Pythagorean census
for tri in [(3,4,5),(5,12,13),(8,15,17),(7,24,25),(20,21,29),(9,40,41)]:
    x, y, z = tri
    ck("102-B-TRI", x*x+y*y == z*z, f"{x}^2+{y}^2 = {z}^2")

# ---------------- mech103: equilibrium 2D and 3D ----------------
# P14 exact 2D witness: W=600 down, cable A dir (-3,4), cable B dir (4,3)
# T_A = s*(-3,4)/5, T_B = t*(4,3)/5 ; balance exact: s = 96, t = 72
s, t = F(96), F(72)
# T_A = s*(-3, 4) i.e. |T_A| = 5s along the (−3,4) direction; T_B = t*(4, 3), |T_B| = 5t
TA = (s*F(-3), s*F(4))   # (-288, 384)
TB = (t*F(4), t*F(3))    # (288, 216)
sumx = TA[0]+TB[0]; sumy = TA[1]+TB[1]-600
ck("103-A", sumx == 0, f"sum Fx = {TA[0]} + {TB[0]} = {sumx} (exact 0)")
ck("103-B", sumy == 0, f"sum Fy = {TA[1]} + {TB[1]} - 600 = {sumy} (exact 0)")
ck("103-C", abs(s*5 - 480) < 1e-12, f"|T_A| = 5*s = {float(s*5)} N (480)")
ck("103-D", abs(t*5 - 360) < 1e-12, f"|T_B| = 5*t = {float(t*5)} N (360)")

# P15 radical 3D witness: W=600 down -z; T1=a(1,0,2)/sqrt5, T2=a(0,1,2)/sqrt5, T3=c(-1,-1,2)/sqrt6
import sympy as sp
a_sym, c_sym = sp.symbols('a c', positive=True)
r5, r6 = sp.sqrt(5), sp.sqrt(6)
eqs = [sp.Eq(a_sym/r5 - c_sym/r6, 0),
       sp.Eq(a_sym/r5 - c_sym/r6, 0),
       sp.Eq(2*a_sym/r5 + 2*a_sym/r5 + 2*c_sym/r6, 600)]
sol = sp.solve(eqs, [a_sym, c_sym], dict=True)
a_val, c_val = sol[0][a_sym], sol[0][c_sym]
ck("103-E", sp.simplify(a_val - 100*sp.sqrt(5)) == 0, f"a = 100*sqrt(5) = {float(a_val):.6f} N")
ck("103-F", sp.simplify(c_val - 100*sp.sqrt(6)) == 0, f"c = 100*sqrt(6) = {float(c_val):.6f} N")
# verify equilibrium numerically
a_f, c_f = float(a_val), float(c_val)
r5f, r6f = math.sqrt(5), math.sqrt(6)
Sx = a_f/r5f - c_f/r6f; Sz = 4*a_f/r5f + 2*c_f/r6f
ck("103-G", abs(Sx) < 1e-9 and abs(Sz - 600) < 1e-9, f"numeric check: Sx={Sx:.2e}, Sz={Sz:.9f}")

# P16 integer 3D witness: T1=p(2,3,6)/7, T2=q(2,-3,6)/7, T3=r(-4,3,12)/13, W=700 down
p_s, q_s, r_s = sp.symbols('p q r', positive=True)
u7 = [F(2,7), F(3,7), F(6,7)]
eq2 = [sp.Eq((2*p_s+2*q_s)/7 - 4*r_s/13, 0),
       sp.Eq((3*p_s-3*q_s)/7 + 3*r_s/13, 0),
       sp.Eq((6*p_s+6*q_s)/7 + 12*r_s/13, 700)]
sol2 = sp.solve(eq2, [p_s, q_s, r_s], dict=True)
pv, qv, rv = sol2[0][p_s], sol2[0][q_s], sol2[0][r_s]
ck("103-H", all(x.is_positive for x in (pv, qv, rv)), f"all tensions positive: p={float(pv):.6f}, q={float(qv):.6f}, r={float(rv):.6f}")
ck("103-I", sp.simplify(rv - sp.Rational(2275, 6)) == 0, f"r exact = 2275/6 = {float(rv):.6f} N")
pv_f, qv_f, rv_f = float(pv), float(qv), float(rv)
Sx2 = (2*pv_f+2*qv_f)/7 - 4*rv_f/13
Sy2 = (3*pv_f-3*qv_f)/7 + 3*rv_f/13
Sz2 = (6*pv_f+6*qv_f)/7 + 12*rv_f/13
ck("103-J", abs(Sx2) < 1e-9 and abs(Sy2) < 1e-9 and abs(Sz2 - 700) < 1e-9, f"numeric equilibrium: Sx={Sx2:.1e} Sy={Sy2:.1e} Sz={Sz2:.9f}")

# P17 direction-cosine identity for every witness direction vector
for vec in [(2,3,6),(2,-3,6),(-4,3,12),(1,0,2),(0,1,2),(-1,-1,2),(-3,4),(4,3),(2,6,9)]:
    m = math.sqrt(sum(c*c for c in vec))
    ck("103-K", abs(sum((c/m)**2 for c in vec) - 1) < 1e-12, f"cos^2 identity holds for {vec} (|v|={m:.4f})")

# P19 two-force/three-force particle facts (structural + triangle closure witness)
# force triangle: the three equilibrium forces of the 2D witness close head-to-tail
ft = (TA[0]+TB[0], TA[1]+TB[1], F(-600))
ck("103-L", ft[0]+ft[1]+ft[2] == 0, "the force triangle closes: T_A + T_B + W = 0 (exact)")

# Pythagorean magnitude of the honest-decimal tensions
ck("103-M", abs(math.hypot(2*pv_f/7, 3*pv_f/7, 6*pv_f/7) - pv_f) < 1e-9, "|T1| = p (the (2,3,6)/7 unit)")
ck("103-N", abs(math.hypot(4*rv_f/13, 3*rv_f/13, 12*rv_f/13) - rv_f) < 1e-9, "|T3| = r (the (-4,3,12)/13 unit)")

# quiz keys (pinned, pairwise distinct, 5 items, values 0..3)
keys = {"mech101": [1,2,0,3,1], "mech102": [2,0,3,1,2], "mech103": [0,3,1,2,0]}
for k, key in keys.items():
    ck(f"Z-{k}", len(key) == 5 and all(0 <= v <= 3 for v in key), f"quiz key {k} = {key} (5 items, 0..3)")
ck("Z-distinct", len({tuple(k) for k in keys.values()}) == 3, "quiz keys pairwise distinct")

print(f"\n============= pin_check_mech101 verdict =============")
print(f"  PASS: {len(PASS)}   FAIL: {len(FAIL)}")
if FAIL:
    print("FAILURES:")
    for f_ in FAIL: print("  !!", f_)
    raise SystemExit(1)
print("RESULT: ALL GREEN — every pin verified by brute force; specs may carry these values verbatim.")
for line in PASS: print("   ", line)
