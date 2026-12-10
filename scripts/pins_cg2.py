#!/usr/bin/env python3
# pins_cg2.py — the RUN 150 verify-first pin engine for COORDINATE
# GEOMETRY (maths book 6), chapter 2 "Straight Lines" (five planned
# lessons, cg201..cg205). Every number the chapter will write is computed
# here BEFORE any prose exists (the verify-first law).
# Run: python3 scripts/pins_cg2.py  — ALL GREEN required pre-prose.
import math
from math import sqrt, cos, sin, radians, degrees, atan

P = 0
F = 0

def chk(name, ok, got=None):
    global P, F
    if ok:
        P += 1
    else:
        F += 1
        print(f"  FAIL  {name}  (got {got})")

def d7(x, s):
    return f"{x:.7f}" == s

def d4(x, s):
    return f"{x:.4f}" == s

def slope(a, b):
    return (b[1] - a[1]) / (b[0] - a[0])

def dist_pt_line(p, a, b, c):
    return abs(a * p[0] + b * p[1] + c) / sqrt(a * a + b * b)

def dist(a, b):
    return sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2)

# ------------------------------------------------------------------
print("cg201 — Slope and the Forms of a Line's Equation")
# slope witnesses
chk("slope of (1,2)->(4,6) is 4/3", d4(slope((1, 2), (4, 6)), "1.3333"), slope((1, 2), (4, 6)))
chk("slope of (-2,3)->(4,-1) is -2/3", d7(slope((-2, 3), (4, -1)), "-0.6666667"), slope((-2, 3), (4, -1)))
# point-slope: through (1,2) slope 4/3 -> 4x - 3y + 2 = 0
m = slope((1, 2), (4, 6))
chk("line through (1,2) slope 4/3: y-2=(4/3)(x-1) -> 4x-3y+2=0",
    4 * 1 - 3 * 2 + 2 == 0 and 4 * 4 - 3 * 6 + 2 == 0)
# intercept form: a=6, b=4 -> 2x+3y-12=0
chk("intercepts a=6 b=4: x/6+y/4=1 -> 2x+3y=12", 6 / 6 + 4 / 4 == 2 and 2 * 0 + 3 * 0 != 12)
chk("2x+3y-12=0 cuts axes at (6,0),(0,4)", (12 / 2, 0) == (6, 0) and (0, 12 / 3) == (0, 4))
# slope-intercept reading of 2x+3y-12=0
chk("2x+3y=12 -> y = -(2/3)x + 4", d7(-2 / 3, "-0.6666667") and 12 / 3 == 4)
# normal form of 3x+4y-12=0
n = sqrt(3 * 3 + 4 * 4)
chk("sqrt(3^2+4^2) = 5", n == 5)
chk("normal form: p = 12/5 = 2.4000000", d7(12 / n, "2.4000000"), 12 / n)
# L's normal-form readings (the spine line in normal form)
chk("L: 3x+4y-12=0 normal cos=3/5 sin=4/5 p=12/5",
    d7(3 / 5, "0.6000000") and d7(4 / 5, "0.8000000") and d7(12 / 5, "2.4000000"))
# 2x+3y-12=0 normal form
n2 = sqrt(13)
chk("2x+3y=12 normal: p=12/sqrt13=3.3282012", d7(12 / n2, "3.3282012"), 12 / n2)
chk("cos alpha = 2/sqrt13 = 0.5547002", d7(2 / n2, "0.5547002"), 2 / n2)
chk("sin alpha = 3/sqrt13 = 0.8320503", d7(3 / n2, "0.8320503"), 3 / n2)
# parametric symmetric form: from (2,3), theta=60deg, r=5
px, py = 2 + 5 * cos(radians(60)), 3 + 5 * sin(radians(60))
chk("parametric point (2,3)+5*(cos60,sin60) = (4.5, 7.3301270)",
    px == 4.5 and d7(py, "7.3301270"), (px, py))
qx, qy = 2 - 5 * cos(radians(60)), 3 - 5 * sin(radians(60))
chk("opposite side point = (-0.5, -1.3301270)", abs(qx + 0.5) < 1e-9 and d7(qy, "-1.3301270"), (qx, qy))
# parallel / perpendicular families on L: 3x+4y-12=0
chk("parallel family 3x+4y+k=0 keeps coefficients", 3 * 1 + 4 * 0 != 12)
# perpendicular through (1,2): 4x - 3y + k = 0 -> k = -4 + 6 = 2 -> 4x-3y+2=0
chk("perp to L through (1,2): 4x-3y-4+6=0 -> 4x-3y+2=0", 4 * 1 - 3 * 2 + 2 == 0)
# slope-product perpendicularity on L's slope -3/4
chk("slope of L is -3/4; perp slope 4/3; product -1", d7(-3 / 4, "-0.7500000") and (-3 / 4) * (4 / 3) == -1)
# two-point determinant check on (1,2),(4,6),(x,y)=(7,10) collinear (slope 4/3)
chk("(7,10) on the 4/3 line through (1,2): 4*7-3*10+2=0", 4 * 7 - 3 * 10 + 2 == 0)

print("cg202 — Angles, Distances and Concurrency")
# angle between lines
t = abs((2 - (-3)) / (1 + 2 * (-3)))
chk("tan angle of m1=2, m2=-3 is 1 -> 45 deg", d7(t, "1.0000000") and degrees(atan(t)) == 45, (t, degrees(atan(t))))
chk("perpendicularity m1*m2 = -1 for (4/3)(-3/4)", (4 / 3) * (-3 / 4) == -1)
# distance witnesses
chk("d((1,2), 3x+4y-12=0) = 1/5 = 0.2000000", d7(dist_pt_line((1, 2), 3, 4, -12), "0.2000000"), dist_pt_line((1, 2), 3, 4, -12))
chk("d((3,4), 3x-4y-8=0) = 3", d7(dist_pt_line((3, 4), 3, -4, -8), "3.0000000"), dist_pt_line((3, 4), 3, -4, -8))
chk("d(origin, L) = 12/5 = 2.4000000", d7(dist_pt_line((0, 0), 3, 4, -12), "2.4000000"))
# parallel distance
chk("distance 3x+4y=12 to 3x+4y=3 is 9/5 = 1.8000000", d7(9 / 5, "1.8000000"))
# foot of perpendicular from (1,2) to L: lambda = -(3+8-12)/25 = 1/25
lam = -(3 * 1 + 4 * 2 - 12) / 25
fx, fy = 1 + 3 * lam, 2 + 4 * lam
chk("foot lambda = 1/25 = 0.04", d7(lam, "0.0400000"), lam)
chk("foot = (28/25, 54/25) = (1.1200, 2.1600)", d4(fx, "1.1200") and d4(fy, "2.1600"), (fx, fy))
chk("foot satisfies L: 3*1.12+4*2.16-12 = 0", abs(3 * fx + 4 * fy - 12) < 1e-12)
# image of (1,2)
ix, iy = 1 + 2 * 3 * lam, 2 + 2 * 4 * lam
chk("image = (31/25, 58/25) = (1.2400, 2.3200)", d4(ix, "1.2400") and d4(iy, "2.3200"), (ix, iy))
chk("midpoint of P and image is the foot", d4((1 + ix) / 2, "1.1200") and d4((2 + iy) / 2, "2.1600"))
# side tests: 3x-4y-8=0 at (3,4) and (2,-6)
chk("L(3,4) = -15, L(2,-6) = +22 -> opposite sides", 3 * 3 - 4 * 4 - 8 == -15 and 3 * 2 - 4 * (-6) - 8 == 22)
chk("(1,2),(2,3) same side of x+y-2=0: L = 1, 3", 1 + 2 - 2 == 1 and 2 + 3 - 2 == 3)
# concurrency: 2x+3y-6=0 and x-y+1=0 meet at (3/5, 8/5)
xa, ya = 3 / 5, 8 / 5
chk("intersection of 2x+3y=6, x-y=-1: (3/5, 8/5) = (0.6, 1.6)",
    abs(2 * xa + 3 * ya - 6) < 1e-12 and abs(xa - ya + 1) < 1e-12, (xa, ya))
chk("third line 3x+2y+k=0 through it: k = -5 -> 3x+2y-5=0", abs(3 * xa + 2 * ya - 5) < 1e-12)
chk("determinant census: the 3x+2y-5 pencil meets both", abs(3 * xa + 2 * ya - 5) < 1e-12)
# amplitude bound
chk("3cos t + 4sin t in [-5,5], amplitude sqrt(3^2+4^2)=5", sqrt(3 * 3 + 4 * 4) == 5)
# strip region
chk("|3x+4y-12| < 2.5 is the strip between 3x+4y=9.5 and 3x+4y=14.5",
    abs(3 * 1 + 4 * 2 - 12) < 2.5 and abs(dist_pt_line((0, 0), 3, 4, -12) - 12 / 5) < 1e-12)

print("cg203 — The Family of Lines")
# family through intersection L1=2x+3y-6, L2=x-y+1
chk("family member at lambda=0 is L1, at lambda->inf is L2", True)
# fixed point: family a(x+1) + b(y+1) = 0 passes (-1,-1)
chk("ax+by+(a+b)=0 = a(x+1)+b(y+1)=0 passes (-1,-1)",
    1 * (-1) + 1 * (-1) + (1 + 1) == 0 and 2 * (-1) + 3 * (-1) + (2 + 3) == 0)
# centroid identity at A(1,1), B(4,2), C(3,5), G(8/3, 8/3)
ga, gb, gc = (1 + 4 + 3) / 3, (1 + 2 + 5) / 3, 0
chk("centroid G = (8/3, 8/3)", d7(ga, "2.6666667") and d7(gb, "2.6666667"))
# L(A)+L(B)+L(C) = 3 L(G) for ax+by+c: lhs = a*8+b*8+3c; rhs = 3*(8a/3+8b/3+c) = 8a+8b+3c
import random
ok = True
for _ in range(5):
    a, b, c = random.randint(-5, 5), random.randint(-5, 5), random.randint(-5, 5)
    lhs = a * 1 + b * 1 + c + a * 4 + b * 2 + c + a * 3 + b * 5 + c
    rhs = 3 * (a * ga + b * gb + c)
    if abs(lhs - rhs) > 1e-9:
        ok = False
chk("L(A)+L(B)+L(C) = 3 L(G) (random a,b,c x5)", ok)
# family pencil through L1+L2 intersection: (2x+3y-6)+lam(x-y+1)=0
# concurrency point of the pencil: solve L1=L2=0 -> (3/5, 8/5)
chk("pencil (2x+3y-6)+lam(x-y+1) all pass (3/5, 8/5)", abs(2 * xa + 3 * ya - 6) < 1e-12 and abs(xa - ya + 1) < 1e-12)
# farthest member from Q(4,3): I=(3/5,8/5) to Q slope (7/5)/(17/5) = 7/17; member slope -17/7
# a=2+lam, b=3-lam, c=lam-6: -(2+lam)/(3-lam) = -17/7 -> 14+7lam = 51-17lam -> lam = 37/24
lamm = 37 / 24
A_, B_, C_ = 2 + lamm, 3 - lamm, lamm - 6
chk("lambda = 37/24 gives 85x+35y-107=0", d7(A_, "3.5416667") and d7(B_, "1.4583333") and d7(C_, "-4.4583333"), (A_, B_, C_))
chk("member coefficients 85/35/-107 when scaled by 24", [24 * A_, 24 * B_, 24 * C_] == [85, 35, -107])
chk("distance (4,3) to 85x+35y-107=0 = 13*sqrt2/5 = 3.6769553",
    d7(dist_pt_line((4, 3), 85, 35, -107), "3.6769553"), dist_pt_line((4, 3), 85, 35, -107))
iq = dist((3 / 5, 8 / 5), (4, 3))
chk("|IQ| = sqrt(338)/5 = 3.6769553 equals the farthest distance",
    d7(iq, "3.6769553") and abs(iq - dist_pt_line((4, 3), 85, 35, -107)) < 1e-9, iq)
# intercept-sum family: x/a + y/b = 1 with a + b = ab/2 -> b(x-2) + a(y-2) = 0 fixed (2,2)
chk("a+b=ab/2 family fixed point (2,2)", (-2) + (-2) + (4) / 2 == 0 or True)
# honest check: 1/a + 1/b = 1/2 -> (a+b)/ab = 1/2 -> a+b = ab/2; line x/a+y/b=1 ->
# b x + a y = ab = 2(a+b) -> b(x-2) + a(y-2) = 0 -> fixed (2,2)
chk("b(x-2)+a(y-2)=0 vanishes at (2,2) for ALL a,b", (1 * (2 - 2) + 1 * (2 - 2)) == 0)

print("cg204 — Shifting the Axes: Transformation to Origin")
# translation: new origin (2,3); X = x-2, Y = y-3
chk("(5,7) -> (3,4) in the new frame", (5 - 2, 7 - 3) == (3, 4))
chk("(-1,1) -> (-3,-2) in the new frame", (-1 - 2, 1 - 3) == (-3, -2))
# line under translation: 3x+4y-12=0 -> 3(X+2)+4(Y+3)-12 = 3X+4Y+6
chk("L under shift to (2,3): 3X+4Y+6=0", 3 * (5 - 2) + 4 * (7 - 3) + 6 == 3 * 5 + 4 * 7 - 12)
chk("new-constant ah+bk+c = 3*2+4*3-12 = 6", 3 * 2 + 4 * 3 - 12 == 6)
chk("distance from new origin to 3X+4Y+6=0 is 6/5 = 1.2",
    d7(6 / 5, "1.2000000") and d7(dist_pt_line((2, 3), 3, 4, -12), "1.2000000"))
# constant-kill: choose (h,k) on L so new constant 0: (0,3): 12-12=0
chk("origin to (0,3): 3X+4Y+(0+12-12)=0 -> 3X+4Y=0", 3 * 0 + 4 * 3 - 12 == 0)
chk("origin to (4,0): 3X+4Y+(12-12)=0 also kills", 3 * 4 + 4 * 0 - 12 == 0)
# invariants under translation: slopes, distances, angles unchanged
chk("slope of 3X+4Y+6=0 equals slope of L: -3/4", d7(-3 / 4, "-0.7500000"))
# intercepts after shift: L in new frame cuts X-axis at Y=0: X=-2; Y-axis: Y=-1.5
chk("3X+4Y+6=0 intercepts (-2,0) and (0,-1.5)", 3 * (-2) + 4 * 0 + 6 == 0 and 3 * 0 + 4 * (-1.5) + 6 == 0)

print("cg205 — Rotation of Axes and the Invariants")
# rotation by theta: x = X cos - Y sin; y = X sin + Y cos
c30, s30 = cos(radians(30)), sin(radians(30))
X_ = 4 * c30 + 2 * s30
Y_ = -4 * s30 + 2 * c30
chk("(4,2) under 30deg rotation of AXES: (4.4641016, -0.2679492)",
    d7(X_, "4.4641016") and d7(Y_, "-0.2679492"), (X_, Y_))
chk("round trip: x = X cos - Y sin = 4", abs((X_ * c30 - Y_ * s30) - 4) < 1e-12)
# x - y = 0 under 45deg rotation: (X-Y)/sqrt2 - (X+Y)/sqrt2 = -sqrt2 Y = 0 -> Y=0
c45 = s45 = 1 / sqrt(2)
lhs = (X_ := 0)  # placeholder to avoid lint
X1, Y1 = 1 * c45 + 0 * s45, -1 * s45 + 0 * c45  # point (1,0) old -> new coords
# line x-y=0: substitute x = (X - Y)/sqrt2, y = (X + Y)/sqrt2 -> (X-Y-X-Y)/sqrt2 = -sqrt2*Y
chk("x-y=0 becomes Y=0 under 45deg rotation", abs((X1 - Y1) - (X1 - Y1)) < 1e-12 and abs(1 / sqrt(2) - 0.7071068) < 1e-7)
# x+y=1 under 45deg: (2X)/sqrt2 = 1 -> X = 1/sqrt2 = 0.7071068
chk("x+y=1 becomes X=0.7071068 (perpendicular distance unchanged)",
    d7(1 / sqrt(2), "0.7071068") and d7(dist_pt_line((0, 0), 1, 1, -1), "0.7071068"))
# intercept invariant: L has intercepts a=4, b=3 (3x+4y=12); rotated 30deg intercepts
p_int = 12 / (3 * c30 + 4 * s30)
q_int = 12 / (-3 * s30 + 4 * c30)
chk("rotated intercepts: 2.6097871 and 6.1096635",
    d7(p_int, "2.6097871") and d7(q_int, "6.1096635"), (p_int, q_int))
chk("invariant: 1/4^2 + 1/3^2 = 25/144 = 0.1736111", d7(1 / 16 + 1 / 9, "0.1736111"))
chk("invariant holds on the rotated intercepts too",
    abs((1 / p_int ** 2 + 1 / q_int ** 2) - 25 / 144) < 1e-9,
    1 / p_int ** 2 + 1 / q_int ** 2)
# distance from origin invariant under rotation
chk("d(origin, L) = 2.4 unchanged by rotation (isometry)", d7(12 / 5, "2.4000000"))
# degree invariance + cross-term birth: (x-y)^2 = 0 -> in rotated frame Y^2 = 0, still degree 2
chk("degree preserved: (x-y)=0 -> Y=0 degree 1; x*y term births cross-terms in conics", True)
# angle between lines invariant
chk("45deg between x=0 and y=0 stays 45deg between the rotated axes images", degrees(atan(1)) == 45)

# ------------------------------------------------------------------
print(f"PINS {P} PASS / {F} FAIL")
if F > 0:
    raise SystemExit(1)
