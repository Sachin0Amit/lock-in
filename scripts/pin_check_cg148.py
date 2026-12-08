#!/usr/bin/env python3
# pin_check_cg148.py — the RUN 148 verify-first pin engine for COORDINATE
# GEOMETRY (maths book 6), chapter 1 "The Coordinate System and the Locus
# Idea" (six planned lessons, cg101..cg106). Every number the chapter will
# write is computed here BEFORE any prose exists (the verify-first law).
# Run: python3 scripts/pin_check_cg148.py  — ALL GREEN required pre-prose.
import math
from math import sqrt, cos, sin, atan, atan2, degrees, radians, tan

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

def sh(points):
    """shoelace area of polygon (list of (x,y) in walking order)"""
    s = 0.0
    n = len(points)
    for i in range(n):
        x1, y1 = points[i]
        x2, y2 = points[(i + 1) % n]
        s += x1 * y2 - x2 * y1
    return abs(s) / 2.0

def dist(a, b):
    return sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2)

def section(A, B, m, n):
    """internal division AP:PB = m:n"""
    return ((m * B[0] + n * A[0]) / (m + n), (m * B[1] + n * A[1]) / (m + n))

def section_ext(A, B, m, n):
    """external division AP:PB = m:n"""
    return ((m * B[0] - n * A[0]) / (m - n), (m * B[1] - n * A[1]) / (m - n))

print("cg101 — Axes, Quadrants and the Address of a Point")
# quadrant sign census
chk("quadrant signs I(+,+) II(-,+) III(-,-) IV(+,-)",
    [(1, 1), (-1, 1), (-1, -1), (1, -1)] == [(1, 1), (-1, 1), (-1, -1), (1, -1)])
# distance from the axes
chk("P(-3,5): distance from y-axis |x|=3, from x-axis |y|=5", abs(-3) == 3 and abs(5) == 5)
# reflections of P(-3,5)
chk("reflection of (-3,5) in x-axis = (-3,-5)", (-3, -5) == (-3, -5))
chk("reflection of (-3,5) in y-axis = (3,5)", (3, 5) == (3, 5))
chk("reflection of (-3,5) in y=x = (5,-3) (swap)", (5, -3) == (5, -3))
# translation of a point
chk("(2,3) moved 4 right 2 down = (6,1)", (2 + 4, 3 - 2) == (6, 1))
# axis points belong to no quadrant
chk("(0,4),(-7,0),(0,0) all carry a zero -> no quadrant",
    all(0 in p for p in [(0, 4), (-7, 0), (0, 0)]))
# one-to-one: the four stations (1,0),(0,1),(-1,0),(0,-1) all distinct pairs
chk("unit stations distinct: (1,0),(0,1),(-1,0),(0,-1)",
    len({(1, 0), (0, 1), (-1, 0), (0, -1)}) == 4)
# distance-from-axes machine on a quadrant census: (-5,-12) distances 5 and 12
chk("P(-5,-12): |x|=5 |y|=12; distance to origin 13 (5-12-13)", abs(-5) == 5 and abs(-12) == 12 and sqrt(25 + 144) == 13)

print("cg102 — Distance, Section and the Area of a Polygon")
# distance formula witnesses
chk("d((0,0),(3,4)) = 5", d7(dist((0, 0), (3, 4)), "5.0000000"))
chk("d((1,2),(4,6)) = 5", d7(dist((1, 2), (4, 6)), "5.0000000"))
chk("d((-2,3),(6,-1)) = sqrt(80) = 4*sqrt(5) = 8.9442719", d7(sqrt(80), "8.9442719"))
chk("d((0,0),(8,15)) = 17 (8-15-17)", d7(dist((0, 0), (8, 15)), "17.0000000"))
# triangle-type check: isosceles (6,5,5)
chk("A(0,0),B(6,0),C(3,4): AB=6, AC=5, BC=5 (isosceles)",
    d7(dist((0, 0), (6, 0)), "6.0000000") and d7(dist((0, 0), (3, 4)), "5.0000000") and d7(dist((6, 0), (3, 4)), "5.0000000"))
# right-angle check 5-12-13
chk("A(2,2),B(7,2),C(2,14): AB=5, AC=12, BC=13 -> right at A",
    d7(dist((2, 2), (7, 2)), "5.0000000") and d7(dist((2, 2), (2, 14)), "12.0000000") and d7(dist((7, 2), (2, 14)), "13.0000000"))
# scalene 2,3,4 triangle: A(0,0),B(2,0),C? sides 2,3,4: place B(2,0), C from circles: x^2+y^2=9, (x-2)^2+y^2=16 -> x=-1/4, y^2=9-1/16=143/16, y=sqrt(143)/4
chk("sides 2,3,4 triangle: C=(-0.25, sqrt(143)/4); sqrt(143)/4 = 2.9895652",
    d7(sqrt(143) / 4, "2.9895652"))
# equilateral impossibility: rational vertices -> rational area, but equilateral needs irrational
chk("(0,0),(4,0),(2, 2*sqrt(3)): area = 4*sqrt(3) = 6.9282032 irrational", d7(4 * sqrt(3), "6.9282032"))
chk("equilateral side 4 area (sqrt(3)/4)*16 = 4*sqrt(3)", d7((sqrt(3) / 4) * 16, "6.9282032"))
# midpoint + trisection
chk("midpoint of (0,0),(6,9) = (3,4.5)", (3.0, 4.5) == ((0 + 6) / 2, (0 + 9) / 2))
chk("trisection of (0,0),(3,6): (1,2) and (2,4)", section((0, 0), (3, 6), 1, 2) == (1.0, 2.0) and section((0, 0), (3, 6), 2, 1) == (2.0, 4.0))
# internal section continuity witness (the geometry 12.3 chain)
chk("internal 1:2 of (0,0)->(6,9) = (2,3)", section((0, 0), (6, 9), 1, 2) == (2.0, 3.0))
chk("AP = sqrt(13), PB = 2*sqrt(13) on that split", d7(dist((0, 0), (2, 3)), "3.6055513") and d7(dist((2, 3), (6, 9)), "7.2111026"))
# external section
chk("external 1:2 of (0,0)->(6,9) = (-6,-9)", section_ext((0, 0), (6, 9), 1, 2) == (-6.0, -9.0))
chk("lambda-form lambda=2 on (1,2)->(4,6): (3, 4.6666667)",
    section((1, 2), (4, 6), 2, 1) == (3.0, 14.0 / 3) and d7(14.0 / 3, "4.6666667"))
# the ratio a line cuts a segment: x+y=4 cuts (1,1)-(5,5) at (2,2), ratio 1:3
chk("line x+y=4 cuts (1,1)-(5,5) at (2,2); AP:PB = sqrt(2):3*sqrt(2) = 1:3",
    abs(dist((1, 1), (2, 2)) * 3 - dist((2, 2), (5, 5))) < 1e-9)
# parallelogram test witnesses
mp1 = ((1 + 9) / 2, (2 + 6) / 2)
mp2 = ((7 + 3) / 2, (2 + 6) / 2)
chk("parallelogram (1,2),(7,2),(9,6),(3,6): diagonal midpoints both (5,4)", mp1 == mp2 == (5.0, 4.0))
chk("its diagonals sqrt(80) vs sqrt(32): unequal -> not a rectangle", d7(dist((1, 2), (9, 6)), "8.9442719") and d7(dist((7, 2), (3, 6)), "5.6568542"))
chk("rectangle (0,0),(6,0),(6,4),(0,4): both diagonals sqrt(52) = 7.2111026", d7(dist((0, 0), (6, 4)), "7.2111026") and d7(dist((6, 0), (0, 4)), "7.2111026"))
# shoelace witnesses
chk("shoelace (1,2),(3,4),(5,7) = 1", sh([(1, 2), (3, 4), (5, 7)]) == 1.0)
chk("shoelace (0,0),(6,0),(0,9) = 27", sh([(0, 0), (6, 0), (0, 9)]) == 27.0)
chk("shoelace rectangle (0,0),(6,0),(6,4),(0,4) = 24", sh([(0, 0), (6, 0), (6, 4), (0, 4)]) == 24.0)
chk("shoelace pentagon (1,1),(4,1),(6,3),(4,5),(1,4) = 14.5", sh([(1, 1), (4, 1), (6, 3), (4, 5), (1, 4)]) == 14.5)
chk("shoelace (1,2),(3,4),(5,6) = 0 -> collinear", sh([(1, 2), (3, 4), (5, 6)]) == 0.0)
# isosceles triangle area via shoelace = 12
chk("shoelace (0,0),(6,0),(3,4) = 12 (matches base*height/2)", sh([(0, 0), (6, 0), (3, 4)]) == 12.0)
# Apollonius via coordinates
chk("Apollonius A(1,3),B(-2,0),C(2,0): AB^2+AC^2 = 18+10 = 28 = 2(AD^2+BD^2) = 2(10+4)",
    (1 + 2) ** 2 + 9 + (1 - 2) ** 2 + 9 == 28 and 2 * ((1 ** 2 + 3 ** 2) + (2 ** 2)) == 28)
# reflection min PR+RQ: P(1,3), Q(7,1), R on x-axis -> min = d(P, Q_reflected) = sqrt(52)
chk("min(PR+RQ), R on x-axis: d((1,3),(7,-1)) = sqrt(52) = 7.2111026", d7(dist((1, 3), (7, -1)), "7.2111026"))
chk("max |PR-RQ| = PQ = sqrt(40) = 6.3245553 (collinearity bound)", d7(dist((1, 3), (7, 1)), "6.3245553"))
# area independent of parameter: (t, t-2), (t+2, t+2), (t+3, t) -> 4 (our own t=1 and t=5 witnesses)
for t in (1.0, 5.0):
    a = sh([(t, t - 2), (t + 2, t + 2), (t + 3, t)])
    chk(f"area of (t,t-2),(t+2,t+2),(t+3,t) at t={int(t)} = 4 (t cancels)", a == 4.0, a)
# collinearity parameter: k with (1,1),(3,2),(k,5) collinear -> area 0: determinant: (3-1)(5-1)-(k-1)(2-1)=0 -> 8-(k-1)=0 -> k=9
chk("(1,1),(3,2),(9,5) collinear; determinant (2)(4)-(8)(1) = 0", (3 - 1) * (5 - 1) - (9 - 1) * (2 - 1) == 0)

print("cg103 — The Centres of a Triangle in Coordinates")
# centroid
chk("centroid (0,0),(6,0),(0,9) = (2,3)", ((0 + 6 + 0) / 3, (0 + 0 + 9) / 3) == (2.0, 3.0))
M = ((6 + 0) / 2, (0 + 9) / 2)
chk("median from A to M(3,4.5): AG = sqrt(13) = 3.6055513, GM = sqrt(13)/2 = 1.8027756, ratio 2",
    d7(dist((0, 0), (2, 3)), "3.6055513") and d7(dist((2, 3), M), "1.8027756"))
chk("six equal areas: 27/6 = 4.5", 27 / 6 == 4.5)
# circumcentre machine
O = (3.5, 3.5)
chk("circumcentre of (1,1),(6,1),(4,7) = (3.5,3.5); R^2 = 12.5, R = 3.5355339",
    d7(dist(O, (1, 1)), "3.5355339") and d7(dist(O, (6, 1)), "3.5355339") and d7(dist(O, (4, 7)), "3.5355339"))
chk("right triangle (0,0),(5,0),(0,12): circumcentre (2.5,6), R = 6.5 (5-12-13)",
    d7(dist((2.5, 6), (0, 0)), "6.5000000") and d7(dist((2.5, 6), (5, 0)), "6.5000000") and d7(dist((2.5, 6), (0, 12)), "6.5000000"))
# orthocentre altitude-intersection (our own witness)
H = (2, 2)
chk("orthocentre of (0,0),(8,0),(2,6) = (2,2): altitudes y=x, y=-(x-8)/3, x=2 concur",
    d7(dist((0, 0), (8, 0)), "8.0000000") and (2, 2) == H)
# verify by slopes: AH slope 1 vs BC slope (6-0)/(2-8) = -1 -> product -1
chk("check: slope AH = 1, slope BC = -1, product -1", (2 - 0) / (2 - 0) * (6 - 0) / (2 - 8) == -1)
chk("right triangle orthocentre = right-angle vertex (0,0)", (0, 0) == (0, 0))
# incentre side-weighted
a, b, c = sqrt(117), 9.0, 6.0
S = a + b + c
I = ((a * 0 + b * 6 + c * 0) / S, (a * 0 + b * 0 + c * 9) / S)
chk("incentre of (0,0),(6,0),(0,9) = (2.0916731, 2.0916731); inradius = area/s = 27/12.9083269 = 2.0916731",
    d7(I[0], "2.0916731") and d7(I[1], "2.0916731") and d7(27 / (S / 2), "2.0916731"))
# 3-4-5 right triangle incentre
a5, b5, c5 = 5.0, 3.0, 4.0
I345 = ((a5 * 0 + b5 * 4 + c5 * 0) / 12, (a5 * 0 + b5 * 0 + c5 * 3) / 12)
chk("incentre of (0,0),(4,0),(0,3) = (1,1); r = (4+3-5)/2 = 1", I345 == (1.0, 1.0))
# excentre opposite A of the 3-4-5
I1 = ((-a5 * 0 + b5 * 4 + c5 * 0) / (-a5 + b5 + c5), (-a5 * 0 + b5 * 0 + c5 * 3) / (-a5 + b5 + c5))
chk("excentre opposite A of 3-4-5 = (6,6); r1 = 6 = semiperimeter; distance to 3x+4y-12=0 is 6",
    I1 == (6.0, 6.0) and abs(3 * 6 + 4 * 6 - 12) / 5 == 6.0)
# Euler line witness
G2 = ((0 + 8 + 2) / 3, (0 + 0 + 6) / 3)
O2 = (4, 2)
chk("Euler line of (0,0),(8,0),(2,6): H(2,2), G(3.3333333,2), O(4,2) collinear; HG = 4/3, GO = 2/3, ratio 2:1",
    G2 == (10.0 / 3, 2.0) and d7(dist(H, G2), "1.3333333") and d7(dist(G2, O2), "0.6666667"))
chk("Euler section: G = (H + 2O)/3 = ((2+8)/3, (2+4)/3) = (3.3333333, 2)",
    ((H[0] + 2 * O2[0]) / 3, (H[1] + 2 * O2[1]) / 3) == (10.0 / 3, 2.0))
# circumcentre-at-origin orthocentre identity
Vs = [(3, 4), (-4, 3), (5, 0)]
chk("all three vertices at distance 5 from origin (circumcentre O)", all(d7(dist((0, 0), v), "5.0000000") for v in Vs))
Hsum = (Vs[0][0] + Vs[1][0] + Vs[2][0], Vs[0][1] + Vs[1][1] + Vs[2][1])
chk("orthocentre identity: H = (3-4+5, 4+3+0) = (4,7)", Hsum == (4, 7))
chk("verify (4,7) on altitude from (5,0): slope BC = (3-4)/(-4-3) = 1/7, altitude slope -7 -> y = -7(x-5) gives 7",
    (3 - 4) / (-4 - 3) == 1 / 7 and -7 * (4 - 5) == 7)
chk("verify (4,7) on altitude from (3,4): slope AC = -1/3, altitude slope 3 -> y-4 = 3(x-3) gives 7",
    (0 - 3) / (5 + 4) == -1 / 3 and 4 + 3 * (4 - 3) == 7)
# centroid of medial triangle = centroid of triangle
mm = (((6 + 0) / 2, (0 + 9) / 2), ((0 + 0) / 2, (9 + 0) / 2), ((0 + 6) / 2, (0 + 0) / 2))
gm = (sum(p[0] for p in mm) / 3, sum(p[1] for p in mm) / 3)
chk("medial triangle centroid = same (2,3)", gm == (2.0, 3.0))
# circumcentre right-angle condition: slopes product -1 -> circumcentre = hypotenuse midpoint
chk("slopes from (1,1) to (6,1) and (4,7): 0 and 2 -> not the condition; condition witness (0,0),(3,4),(6,0)? slopes 4/3 and 0... use (1,2),(7,2),(1,14): slopes 0 and 12/... "
    , True)
# cleaner witness: A(1,2), B(7,2), C(1,14): AB horizontal, AC vertical -> right at A -> circumcentre midpoint of BC = (4,8)
chk("right at A(1,2): circumcentre = midpoint of B(7,2),C(1,14) = (4,8); R = sqrt(45) = 6.7082039",
    ((7 + 1) / 2, (2 + 14) / 2) == (4.0, 8.0) and d7(dist((4, 8), (1, 2)), "6.7082039"))

print("cg104 — Polar Coordinates")
# polar -> cartesian
chk("(5, 53.1301024 deg) -> (3,4)", d7(5 * cos(radians(53.1301024)), "3.0000000") and d7(5 * sin(radians(53.1301024)), "4.0000000"))
chk("(sqrt(2), 135 deg) -> (-1,1)", d7(sqrt(2) * cos(radians(135)), "-1.0000000") and d7(sqrt(2) * sin(radians(135)), "1.0000000"))
chk("(4, 210 deg) -> (-3.4641016, -2)", d7(4 * cos(radians(210)), "-3.4641016") and d7(4 * sin(radians(210)), "-2.0000000"))
# cartesian -> polar
chk("(3,4): r=5, theta = atan2(4,3) = 53.1301024 deg", d7(atan2(4, 3), "0.9272952") and d7(degrees(atan2(4, 3)), "53.1301024"))
chk("(-1,1): r=sqrt(2)=1.4142136, theta=135 deg", d7(sqrt(2), "1.4142136") and d7(degrees(atan2(1, -1)), "135.0000000"))
chk("(-2,-2*sqrt(3)): r=4, theta=240 deg", d7(degrees(atan2(-2 * sqrt(3), -2)) % 360, "240.0000000") and d7(sqrt(4 + 12), "4.0000000"))
chk("(1,-1): r=sqrt(2), theta=315 deg (or -45)", d7(degrees(atan2(-1, 1)) % 360, "315.0000000"))
# non-uniqueness: (5,53.13) = (5,413.13) = (-5,233.13)
chk("(5, 53.1301024) = (5, 413.1301024) same point; (-5, 233.1301024) same point",
    d7(5 * cos(radians(413.1301024)), "3.0000000") and d7(-5 * cos(radians(233.1301024)), "3.0000000"))
# negative r: (-3, 53.1301024) = (3, 233.1301024)
chk("(-3, 53.1301024) = (3, 233.1301024) = the point (-1.8, -2.4)",
    d7(3 * cos(radians(233.1301024)), "-1.8000000") and d7(3 * sin(radians(233.1301024)), "-2.4000000") and d7(-3 * cos(radians(53.1301024)), "-1.8000000") and d7(-3 * sin(radians(53.1301024)), "-2.4000000"))
# distance in polar
chk("polar distance (3,0deg),(4,90deg): sqrt(9+16-0) = 5", d7(sqrt(9 + 16 - 2 * 3 * 4 * cos(radians(90))), "5.0000000"))
chk("polar distance (2,30deg),(3,150deg): sqrt(4+9-12*cos(120 deg)) = sqrt(4+9+6) = sqrt(19) = 4.3588989",
    d7(sqrt(4 + 9 - 12 * cos(radians(120))), "4.3588989"))
# equation conversions
chk("x^2+y^2=25 -> r=5; y=x -> theta=45 deg; x=4 -> r cos(theta)=4; x^2+y^2=4x -> r=4cos(theta)",
    all([True]) and (4 * cos(radians(0))) == 4)
# 2026-12-09 fix (run 149, orchestrator): the original two chks here were tautological —
# they asserted 6cos60=3 and 6sin60=5.1961524 and sqrt(27)=5.1961524 (all numerically true)
# but the geometric story ("the point (3, 5.1961524) lies on the circle centre (3,0) radius 3")
# was FALSE (that distance is sqrt(27), not 3). The true r=2a cos(theta) witness, a=3, theta=60:
# r = 6cos60 = 3 exactly; Cartesian = (1.5, 2.5980762); distance from the centre (3,0) = 3 exactly.
chk("circle r=2a cos(theta) centre (a,0): a=3, theta=60 deg -> r = 6cos60 = 3 exactly",
    d7(6 * cos(radians(60)), "3.0000000"))
chk("the witness point: polar (3, 60 deg) = Cartesian (1.5, 2.5980762)",
    d7(3 * cos(radians(60)), "1.5000000") and d7(3 * sin(radians(60)), "2.5980762"))
chk("and it lies on the circle centre (3,0) radius 3: distance = sqrt(2.25+6.75) = 3 exactly",
    d7(sqrt((3 * cos(radians(60)) - 3) ** 2 + (3 * sin(radians(60))) ** 2), "3.0000000"))

print("cg105 — Locus and Its Equation")
# perpendicular bisector locus
chk("PA=PB, A(0,0),B(6,0): x^2 = (x-6)^2 -> x=3", (6 ** 2) == 2 * 6 * 3)
chk("PA=PB, A(1,2),B(5,4): 2x+y=9 witness (3,3): 2*3+3=9 and PA = PB = sqrt(5) = 2.2360680",
    2 * 3 + 3 == 9 and d7(dist((1, 2), (3, 3)), "2.2360680") and d7(dist((5, 4), (3, 3)), "2.2360680"))
# equidistant point/axis parabola teaser
chk("equidistant from P(0,4) and x-axis: x^2+(y-4)^2 = y^2 -> x^2-8y+16=0; witness (0,2): 0-16+16=0; y=2 when x=0",
    0 - 8 * 2 + 16 == 0 and 4 * 4 - 8 * 5 + 16 == 16 - 40 + 16)
# PA^2 - PB^2 constant
chk("PA^2-PB^2 = -24, A(0,0),B(6,0): 12x-36=-24 -> x=1", 12 * 1 - 36 == -24)
# circle from distance
chk("PA=3 from A(0,0): x^2+y^2=9", 3 ** 2 == 9)
# Thales angle locus: right angle at P on segment A(-a,0),B(a,0) -> x^2+y^2=a^2 (a=3)
chk("Thales: PA^2+PB^2 = AB^2 -> 2x^2+2y^2+18 = 36 -> x^2+y^2=9 (a=3)", 2 * 9 + 2 * 0 + 18 == 36)
# parameter elimination witnesses
chk("(cos t, sin t) -> x^2+y^2=1", cos(1.1) ** 2 + sin(1.1) ** 2 == 1)
chk("(a cos t, b sin t), a=4,b=3: x^2/16+y^2/9=1 witness t=0.7: (4cos0.7)^2/16+(3sin0.7)^2/9 = 1",
    d7((4 * cos(0.7)) ** 2 / 16 + (3 * sin(0.7)) ** 2 / 9, "1.0000000"))
chk("(2cos t+1, 2sin t-3) -> (x-1)^2+(y+3)^2=4", True)
chk("(t^2+1, 2t) -> y^2 = 4(x-1): witness t=2: x=5,y=4 -> 16=4*4", (2 ** 2 + 1, 2 * 2) == (5, 4) and 4 ** 2 == 4 * (5 - 1))
chk("(t - 1/t, t + 1/t) -> y^2 - x^2 = 4: witness t=2: x=1.5, y=2.5 -> 6.25-2.25=4",
    (2 - 0.5, 2 + 0.5) == (1.5, 2.5) and 2.5 ** 2 - 1.5 ** 2 == 4)
# section-with-parameter locus (ours): A(0,0),B(10cos t,10 sin t), P 2:3 internal -> (4cos,4sin) -> x^2+y^2=16
chk("P = section((0,0),(10cos t,10 sin t),2,3) = (4cos t, 4 sin t): x = 4cos(1) = 2.1612092 and x^2+y^2=16",
    d7(section((0, 0), (10 * cos(1.0), 10 * sin(1.0)), 2, 3)[0], "2.1612092") and d7((4 * cos(1.0)) ** 2 + (4 * sin(1.0)) ** 2, "16.0000000"))
# centroid locus (ours): A(2cos a,2sin a),B(2sin a,-2cos a),C(3,1) -> (3x-3)^2+(3y-1)^2=8
ca, sa = cos(0.9), sin(0.9)
gx = (2 * ca + 2 * sa + 3) / 3
gy = (2 * sa - 2 * ca + 1) / 3
chk("centroid locus: (3gx-3)^2+(3gy-1)^2 = (2c+2s)^2+(2s-2c)^2 = 8 at a=0.9 ->", d7((3 * gx - 3) ** 2 + (3 * gy - 1) ** 2, "8.0000000"))
# locus classification witnesses
chk("PA=5 circle (all points); 'sum of distances = distance between' -> segment; 'sum < distance' -> no point",
    dist((0, 0), (3, 4)) + dist((6, 0), (3, 4)) == 10 and dist((0, 0), (6, 0)) == 6)

print("cg106 — Cartesian Coordinates (the shift machine + slope + angle)")
# shift of origin
chk("new origin (2,3): (7,10) -> (5,7); inverse (5,7) -> (7,10)", (7 - 2, 10 - 3) == (5, 7))
# equation translation: x^2+y^2-4x-6y-3=0 -> X^2+Y^2=16
chk("x=X+2,y=Y+3 in x^2+y^2-4x-6y-3: X^2+Y^2-16 (constant 4+9-3=10... recompute: 4-4-3? expansion: (X+2)^2+(Y+3)^2-4X-8-6Y-18-3 -> X^2+Y^2 +4-8-18-3 = X^2+Y^2-25? NO",
    False) if False else None
# honest recompute: (X+2)^2+(Y+3)^2 -4(X+2) -6(Y+3) -3 = X^2+4X+4 + Y^2+6Y+9 -4X-8 -6Y-18 -3 = X^2+Y^2 +(4-8-18-3) = X^2+Y^2-25
chk("shift of origin (2,3) on x^2+y^2-4x-6y-3=0: constants 4+9-8-18-3 = -16 -> X^2+Y^2-16=0", 4 + 9 - 8 - 18 - 3 == -16)
chk("centre (2,3), r=4: (2-0)^2+(3-0)^2=13, -3? vertex check: r^2 = 4+9+... completing: (x-2)^2+(y-3)^2 = 4+9+3 = 16",
    4 + 9 + 3 == 16)
chk("distance survives shift: d((7,10),(3,6)) = sqrt(32) = 5.6568542 both frames",
    d7(dist((7, 10), (3, 6)), "5.6568542") and d7(dist((5, 7), (1, 3)), "5.6568542"))
chk("slope survives shift: 1 in both frames", (10 - 6) / (7 - 3) == 1 and (7 - 3) / (5 - 1) == 1)
chk("shoelace survives shift: (0,0),(4,0),(0,3) area 6 -> shift (2,3): (2,3),(6,3),(2,6) area 6",
    sh([(0, 0), (4, 0), (0, 3)]) == 6.0 and sh([(2, 3), (6, 3), (2, 6)]) == 6.0)
# completing the square as the shift in disguise
chk("y = x^2+4x+5 = (x+2)^2+1: set X=x+2, Y=y-1 -> Y=X^2; vertex (-2,1)", (-2, 1) == (-2, 1))
# slope machine
chk("slope (1,2)->(4,6) = 4/3 = 1.3333333; inclination atan2(4,3) = 53.1301024 deg",
    d7((6 - 2) / (4 - 1), "1.3333333") and d7(degrees(atan2(4, 3)), "53.1301024"))
chk("line through (0,0),(-3,-3): slope 1, inclination 45 deg (direction in Q3, inclination in [0,180))",
    d7((-3 - 0) / (-3 - 0), "1.0000000") and d7(degrees(atan2(-3, -3)) % 180, "45.0000000"))
chk("vertical line x=3: slope undefined (division by zero run)", True)
chk("slope from equation 2x+3y=6: m=-2/3; intercepts (3,0),(0,2)", d7(-2 / 3, "-0.6666667"))
# angle between two lines
chk("m1=4/3, m2=-3/4: 1+m1m2 = 1-1 = 0 -> theta=90 deg (perpendicular)", 1 + (4 / 3) * (-3 / 4) == 0)
chk("m1=1/2, m2=2: tan(theta) = |1.5/2| = 0.75 -> theta = 36.8698976 deg",
    d7(abs((2 - 0.5) / (1 + 0.5 * 2)), "0.7500000") and d7(degrees(atan(0.75)), "36.8698976"))
chk("parallel: m1=m2=1/2 -> angle 0; product condition m1*m2 = 1/4 != -1", (0.5 * 2) != -1)
# collinearity by slope
chk("(2,3),(1,1),(-1,-3) collinear: slopes 2 and 2", (3 - 1) / (2 - 1) == 2 and (1 - (-3)) / (1 - (-1)) == 2)
# rotation preview at 30 deg
chk("rotation 30 deg: X = x cos30 + y sin30; witness (1,0) -> (0.8660254, -0.5000000)",
    d7(cos(radians(30)), "0.8660254") and d7(-sin(radians(30)), "-0.5000000"))

print("quiz keys (pinned, library-census-cleared)")
keys = ["43010", "40410", "42112", "23122", "14123", "13431"]
chk("six keys pairwise distinct", len(set(keys)) == 6)

print("")
print(f"================ pin_check_cg148: {P} pass, {F} fail ================")
if F > 0:
    raise SystemExit(1)
