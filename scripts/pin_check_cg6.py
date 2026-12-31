#!/usr/bin/env python3
"""pin_check_cg6.py — MATHS RUN 162 verify-first engine for coordinate
geometry ch.6 'The Ellipse'. Pins EVERY number the prose/spec will carry,
brute-forcing the small cases. Run green BEFORE any seat spec is written.

Workhorses (all derived in-script, never hard-coded blindly):
  E1  x^2/25 + y^2/9  = 1  (a=5, b=3, c=4, e=4/5)  horizontal major
  E2  x^2/9  + y^2/25 = 1  (a=5 vertical, b=3, c=4, e=4/5)
  E3  (x-2)^2/25 + (y+1)^2/9 = 1  (E1 shifted: center (2,-1))
"""
import math
from fractions import Fraction as F

FAIL = []
OKN = 0


def check(name, got, want, tol=1e-9):
    global OKN
    if isinstance(want, (int, float)):
        good = abs(got - want) <= tol
    else:
        good = got == want
    if good:
        OKN += 1
    else:
        FAIL.append(f"{name}: got {got!r} want {want!r}")


def on_ellipse(x, y, A=25, B=9):
    return abs(x * x / A + y * y / B - 1) < 1e-9


# ---------------- E1 anatomy: a=5, b=3 ----------------
a, b = 5.0, 3.0
c = math.sqrt(a * a - b * b)
check("E1 c^2=a^2-b^2 -> c", c, 4.0)
check("E1 e=c/a", c / a, 0.8)
check("E1 directrix a/e", a / (c / a), 6.25)          # 25/4
check("E1 directrix a^2/c", a * a / c, 6.25)
check("E1 latus rectum 2b^2/a", 2 * b * b / a, 3.6)   # 18/5
check("E1 semi-latus b^2/a", b * b / a, 1.8)          # 9/5
check("E1 LR endpoint y at x=c", math.sqrt(1 - 16 / 25) * b, 1.8)  # 9/5
check("E1 focal sum 2a", 2 * a, 10.0)

# witness P(3, 12/5) on E1; focal distances clean
P = (3.0, 12.0 / 5.0)
check("E1 P on ellipse", 1 if on_ellipse(*P) else 0, 1)
d1 = math.hypot(P[0] - 4, P[1])   # to right focus
d2 = math.hypot(P[0] + 4, P[1])   # to left focus
check("E1 SP-right at P", d1, 13 / 5)
check("E1 SP-left at P", d2, 37 / 5)
check("E1 SP sum at P", d1 + d2, 10.0)
# eccentricity law: SP-right = e * (distance to RIGHT directrix x=25/4)
check("E1 directrix dist at P", 25 / 4 - P[0], 13 / 4)
check("E1 e*(dir dist) = SP-right", 0.8 * (25 / 4 - P[0]), 13 / 5)

# ---------------- E2 vertical major ----------------
check("E2 c", math.sqrt(25 - 9), 4.0)
check("E2 LR horizontal len", 2 * 9 / 5, 3.6)
check("E2 LR endpoint x at y=4", math.sqrt(1 - 16 / 25) * 3, 1.8)  # 9/5

# ---------------- E3 shifted: center (2,-1) ----------------
Q = (5.0, 7.0 / 5.0)  # center + P offset
check("E3 witness on shifted", 1 if abs((Q[0] - 2) ** 2 / 25 + (Q[1] + 1) ** 2 / 9 - 1) < 1e-9 else 0, 1)
check("E3 foci x-offset c", 2 + 4.0, 6.0)

# ---------------- 6.2: parametric + t = tan(phi/2) ----------------
# t = 1/2 -> cos=3/5, sin=4/5 -> P(3, 12/5) exactly
t = 0.5
cph, sph = (1 - t * t) / (1 + t * t), 2 * t / (1 + t * t)
check("t=1/2 -> cos", cph, 3 / 5)
check("t=1/2 -> sin", sph, 4 / 5)
check("t=1/2 -> point x", a * cph, 3.0, tol=1e-9)
check("t=1/2 -> point y", b * sph, 2.4, tol=1e-9)
# SP = a - e*x0  (right-focus distance formula)
check("SP = a - e*x0", a - 0.8 * 3.0, 13 / 5)

# focal chord through (4,0): given t1 = 1/2, solve t2 by bisection on the
# determinant condition c*(y1-y2) = x1*y2 - x2*y1


def pt(t):
    den = 1 + t * t
    return (a * (1 - t * t) / den, 2 * b * t / den)


def focal_det(t1, t2):
    x1, y1 = pt(t1)
    x2, y2 = pt(t2)
    return c * (y1 - y2) + (x1 * y2 - x2 * y1)


t1 = 0.5
lo, hi = -0.4, -0.05  # t2 NEGATIVE: the chord through (4,0) exits to the lower branch
f_lo, f_hi = focal_det(t1, lo), focal_det(t1, hi)
assert f_lo * f_hi < 0, f"bracket dead: {f_lo} {f_hi}"
for _ in range(200):
    mid = (lo + hi) / 2
    if focal_det(t1, lo) * focal_det(t1, mid) <= 0:
        hi = mid
    else:
        lo = mid
t2 = (lo + hi) / 2
x1, y1 = pt(t1)
x2, y2 = pt(t2)
# chord through focus: line P1-P2 must contain (4, 0)
cross = (x2 - x1) * (0 - y1) - (y2 - y1) * (4 - x1)
check("focal chord t1=1/2: passes focus", 1 if abs(cross) < 1e-6 else 0, 1)
check("other endpoint on lower branch", 1 if (x2 > 4 and y2 < 0) else 0, 1)
# closed form: t1*t2 = -(1-e)/(1+e) = -1/9  (opposite branches through the focus)
check("t1*t2 = -(1-e)/(1+e) = -1/9", t1 * t2, -1 / 9, tol=1e-6)

# chord bisected at (2,1): T = S1 -> 18x + 25y = 61 (x225)
lhs = F(2, 1) ** 2 / 25 + F(1, 1) ** 2 / 9
check("S1 at (2,1) = 61/225", lhs, F(61, 225))
# intersect 18x+25y=61 with the ellipse; midpoint must be (2,1)
import itertools
best = None
sols = []
# solve numerically: y = (61-18x)/25
import numpy as _np  # noqa


def fy(x):
    return (61 - 18 * x) / 25


xs = [x / 1000 for x in range(-8000, 8001)]
prev = None
roots = []
for x in xs:
    v = x * x / 25 + fy(x) ** 2 / 9 - 1
    if prev is not None and prev * v < 0:
        roots.append((x - 0.001, x))
    prev = v
pts = []
for lo2, hi2 in roots:
    lo2, hi2 = lo2, hi2
    for _ in range(80):
        m2 = (lo2 + hi2) / 2
        v = m2 * m2 / 25 + fy(m2) ** 2 / 9 - 1
        if (lo2 * lo2 / 25 + fy(lo2) ** 2 / 9 - 1) * v <= 0:
            hi2 = m2
        else:
            lo2 = m2
    pts.append(((lo2 + hi2) / 2, fy((lo2 + hi2) / 2)))
check("bisected chord: 2 endpoints", len(pts), 2)
if len(pts) == 2:
    mx, my = (pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2
    check("bisected chord midpoint x", mx, 2.0, tol=1e-6)
    check("bisected chord midpoint y", my, 1.0, tol=1e-6)

# position of a point: S1 sign census
check("(6,0) outside S1", 36 / 25 - 1, 11 / 25)
check("(2,1) inside S1", 4 / 25 + 1 / 9 - 1, F(-164, 225).__float__(), tol=1e-12)
check("(5,3) outside S1", 1 + 1 - 1, 1.0)
check("(4,9/5) ON S1", 16 / 25 + (81 / 225), 1.0, tol=1e-12)

# common chord E1 & E3 (radical axis): -36x + 50y + 61 = 0  -> 50y = 36x - 61
check("radical axis at (2,1) LHS", -36 * 2 + 50 * 1 + 61, 39)  # NOT zero: line misses (2,1)
check("radical axis form", 1 if abs((36 * 3 - 61) / 50 - (math.sqrt(1 - 9 / 25) * 3)) > 0.01 else 0, 1)

# ---------------- 6.3: tangents, normals, reflection ----------------
# tangent at (3,12/5): 9x + 20y = 75 (x75 of 3x/25 + 4y/15 = 1)
check("tangent contains point", 9 * 3 + 20 * 12 / 5, 75.0)
# tangent at P: 9x+20y=75; on the tangent LINE every point is on-or-outside
mn = 1e9
for x in [x / 200 for x in range(-20000, 30001)]:
    y = (75 - 9 * x) / 20
    v = x * x / 25 + y * y / 9 - 1
    mn = min(mn, v)
check("tangent at P: line never crosses inside", 1 if mn >= -1e-9 else 0, 1)
# slope-form: y = m x +- sqrt(25m^2+9); m=1 -> +-sqrt(34); distance from origin
check("slope-form sqrt for m=1", math.sqrt(25 + 9), math.sqrt(34))
# tangents from (5,3): y=3 and x=5; chord of contact T=S1 through the two
# contact points (5,0) and (0,3): 3x + 5y = 15
check("chord of contact coeff", (5 * 1 / 25, 3 * 1 / 9), (0.2, 1 / 3))
check("chord of contact at (5,0)", 3 * 5 + 5 * 0, 15.0)
check("chord of contact at (0,3)", 3 * 0 + 5 * 3, 15.0)
# normal at P: slope a^2 y1/(b^2 x1) = 25*(12/5)/(9*3) = 20/9; line 100x-45y=192
check("normal slope", 25 * (12 / 5) / (9 * 3), 20 / 9)
check("normal line 100x-45y=192 at P", 100 * 3 - 45 * 12 / 5, 192.0)
check("normal point form a^2x/x1-b^2y/y1=16", 25 * 3 / 3 - 9 * (12 / 5) / (12 / 5), 16.0)
# perpendicularity tangent/normal at P: (-9/20)*(20/9) = -1
check("tangent slope at P", -9 / 20 * 1, -0.45)
check("tangent slope from line", -9 / 20, -(9 * 3) / (25 * 12 / 5))
check("tangent*normal = -1", (-9 / 20) * (20 / 9), -1.0)
# reflection property at P: angle to the TANGENT LINE equal on both sides
import math as _m
tx, ty = 20.0, -9.0  # tangent direction (from 9x+20y=75)
tn = _m.hypot(tx, ty)
u = (tx / tn, ty / tn)
v1 = ((4 - 3), (0 - 12 / 5))            # P -> right focus
v2 = ((-4 - 3), (0 - 12 / 5))           # P -> left focus


def line_angle(vv):
    th = abs(_m.atan2(vv[0] * u[1] - vv[1] * u[0], vv[0] * u[0] + vv[1] * u[1]))
    return min(th, _m.pi - th)


check("reflection angles equal", 1 if abs(line_angle(v1) - line_angle(v2)) < 1e-9 else 0, 1)
check("reflection angle ~ deg", _m.degrees(line_angle(v1)), 43.15238973400541, tol=1e-6)

# director circle x^2+y^2 = a^2+b^2 = 34; (5,3) on it
check("director circle", a * a + b * b, 34.0)
check("(5,3) on director", 25 + 9, 34.0)

# ---------------- 6.4: diameters, conjugates, auxiliary circle ----------------
# diameter of chords slope m: y = m_d x, m*m_d = -b^2/a^2 = -9/25
check("diameter slope m=1/3 -> m_d", (-(b * b) / (a * a)) / (1 / 3), -27 / 25)
check("conjugate product", (1 / 3) * (-27 / 25), -9 / 25)
# conjugate ends at phi: (a cos, b sin) & (-a sin, b cos) with cos=3/5, sin=4/5
E1p = (a * 3 / 5, b * 4 / 5)      # (3, 12/5)
E1q = (-a * 4 / 5, b * 3 / 5)     # (-4, 9/5)
s1 = E1p[1] / E1p[0]
s2 = E1q[1] / E1q[0]
check("conj diameter slope1", s1, 4 / 5)
check("conj diameter slope2", s2, -9 / 20)
check("conj product -9/25", s1 * s2, -9 / 25)
# semi-diameter lengths: |OD1|^2 + |OD2|^2 = a^2 + b^2 = 34
r1s = E1p[0] ** 2 + E1p[1] ** 2
r2s = E1q[0] ** 2 + E1q[1] ** 2
check("OD1^2", r1s, 369 / 25)
check("OD2^2", r2s, 481 / 25)
check("sum = a^2+b^2", r1s + r2s, 34.0)
# auxiliary circle x^2+y^2=25; circle point (3,4); ellipse ordinate ratio b/a
check("aux circle point", 3 * 3 + 4 * 4, 25.0)
check("ordinate ratio", (12 / 5) / 4, 3 / 5)
# area = pi a b
check("area piab", _m.pi * a * b, 47.12388980384689, tol=1e-9)
check("area = 15pi", _m.pi * a * b / _m.pi, 15.0)

# ---------------- exercise-answer bank (SPEC-pinned, brute-forced) ----------------
# 6.1 Ex3: a=5, LR=18/5 -> b^2 = 9
check("Ex613 b^2 from LR", (18 / 5) * a / 2, 9.0)
# 6.1 Ex4: foci (+-4,0) through (3,12/5): 2a = 10 -> b^2 = 9
check("Ex614 2a = 13/5+37/5", 13 / 5 + 37 / 5, 10.0)
# 6.2 Ex1: t=1/2 parametric point (already pinned)
# 6.3 Ex1: m=1 tangents y=x+-sqrt(34); distance from center sqrt(34)
# 6.4 Ex1/Ex2: diameter/conjugate slopes (already pinned)

print(f"OK {OKN} checks, {len(FAIL)} fails")
for f in FAIL:
    print("  FAIL:", f)
raise SystemExit(1 if FAIL else 0)
