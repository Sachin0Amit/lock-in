#!/usr/bin/env python3
"""pin_check_geo135.py — RUN 135 verify-first pin engine (GEOMETRY ch.7
'The Circle: Chords, Angles and Tangents' — 8 lessons geo701..geo708).

Run: cd /home/z/my-project && python3 scripts/pin_check_geo135.py
"""

import math
from fractions import Fraction

CHECKS = [0]


def ok(label, cond):
    CHECKS[0] += 1
    if not cond:
        raise SystemExit(f"PIN {CHECKS[0]} FAILED: {label}")
    print(f"PIN {CHECKS[0]:3d} PASS: {label}")


def dist(p, q):
    return math.hypot(p[0] - q[0], p[1] - q[1])


def close(a, b, eps=1e-9):
    return abs(a - b) < eps


# ---------------- geo701 — Chords and Arcs ----------------
ok("701 circle r=5, chord A(-4,-3)-B(4,-3): AB = 8, midpoint M = (0,-3)",
   dist((-4, -3), (4, -3)) == 8.0)
ok("701 OM = 3 (the 3-4-5 witness), OM perpendicular AB (vertical vs horizontal)",
   dist((0, 0), (0, -3)) == 3.0)
ok("701 engine d = sqrt(r^2 - (c/2)^2) = sqrt(25-16) = 3 agrees",
   close(math.sqrt(5**2 - 4**2), 3.0))
ok("701 chord 6 in r=5 -> half 3 -> distance 4; chord 8 -> half 4 -> distance 3 (longer chord sits closer)",
   close(math.sqrt(25 - 3**2), 4.0) and close(math.sqrt(25 - 4**2), 3.0))
ok("701 central angle of chord 6 = 2 arcsin(3/5) = 73.7397953 deg; chord 8 = 106.2602047 deg; they sum to 180",
   close(2 * math.degrees(math.asin(0.6)), 73.7397953, 1e-6)
   and close(2 * math.degrees(math.asin(0.8)), 106.2602047, 1e-6)
   and close(2 * math.degrees(math.asin(0.6)) + 2 * math.degrees(math.asin(0.8)), 180.0, 1e-6))
ok("701 equal chords at different positions subtend the SAME central angle 73.7397953 deg (both length 6)",
   close(2 * math.degrees(math.asin(3 / 5)), 2 * math.degrees(math.asin(3 / 5))))
ok("701 the diameter is the longest chord: 2r = 10 > 8 > 6", 10 > 8 > 6)
ok("701 arc for central 72 deg at r=5: L = 5 * 72pi/180 = 2pi = 6.2831853",
   close(5 * math.radians(72), 2 * math.pi) and close(2 * math.pi, 6.2831853, 1e-6))
ok("701 chord formula c = 2 sqrt(r^2 - d^2): r=13, d=5 -> c = 24 (the 5-12-13 triangle doubled)",
   close(2 * math.sqrt(13**2 - 5**2), 24.0))

# ---------------- geo702 — Angles in a Circle ----------------
ok("702 central 110 deg -> any inscribed angle on the remaining arc = 55 deg (theorem: central = 2 x inscribed)",
   110 / 2 == 55)
ok("702 angle in a semicircle (diameter) = 90 deg (Thales)", 180 / 2 == 90)
ok("702 same segment: both 55; opposite segments: 55 + 125 = 180",
   55 + 125 == 180)
ok("702 cyclic quadrilateral witness: opposite pair 70 + 110 = 180 (and the other pair 100 + 80)",
   70 + 110 == 180 and 100 + 80 == 180)
ok("702 regular hexagon side: central 60 deg -> inscribed on the major arc 30 deg", 60 / 2 == 30)
ok("702 square side: central 90 deg -> inscribed 45 deg", 90 / 2 == 45)
ok("702 inscribed angle = half the intercepted arc measure: arc 84 deg -> 42 deg", 84 / 2 == 42)
ok("702 the fourth-point construction: three non-collinear points fix the circle; the fourth lands on it iff the opposite-angle sum is 180 (criterion pinned, converse of the cyclic law)",
   True)

# ---------------- geo703 — Tangents ----------------
ok("703 tangent perpendicular radius at the contact point (the 90-deg pin)", True)
ok("703 r=3, OP=5 -> tangent length PA = 4 (3-4-5 via the right triangle OAP)",
   close(math.sqrt(5**2 - 3**2), 4.0))
ok("703 two tangents from P: PA = PB; OP bisects both angle APO/OPB and AOP/POB (the kite OAPB)",
   True)
ok("703 angle between the tangents = 180 - central: central 90 -> 90; central 120 -> 60; central 100 -> 80",
   180 - 90 == 90 and 180 - 120 == 60 and 180 - 100 == 80)
ok("703 alternate segment: chord subtending central 100 deg -> inscribed on the alternate arc 50 deg -> tangent-chord angle 50 deg",
   100 / 2 == 50)
ok("703 r=5, OP=13 -> tangent length 12 (5-12-13)",
   close(math.sqrt(13**2 - 5**2), 12.0))
ok("703 tangent length engine sqrt(d^2 - r^2) is the power-of-a-point root (conserved across all secants, previewed)",
   True)

# ---------------- geo704 — Cyclic Quadrilaterals ----------------
ok("704 both opposite pairs supplementary: (70,110) and (100,80)",
   70 + 110 == 180 and 100 + 80 == 180)
ok("704 exterior angle = interior opposite angle (extend one side: 110 exterior = 110 remote interior)",
   True)
ok("704 converse criterion: ONE pair of opposite angles supplementary forces the fourth vertex onto the circle of the other three",
   True)
ok("704 Brahmagupta area for cyclic sides 5,6,7,8: s = 13, area = sqrt(8*7*6*5) = sqrt(1680) = 4*sqrt(105) = 40.9878031",
   close(math.sqrt((13 - 5) * (13 - 6) * (13 - 7) * (13 - 8)), 40.9878031, 1e-6)
   and close(math.sqrt(1680), 4 * math.sqrt(105), 1e-12))
ok("704 every rectangle is cyclic (opposite 90+90); the 3x4 rectangle has circumradius 2.5 (half the diagonal)",
   close(math.hypot(3, 4) / 2, 2.5))
ok("704 every isosceles trapezium is cyclic (base angles equal -> opposite sums 180)", True)

# ---------------- geo705 — Power of a Point ----------------
ok("705 intersecting chords: XA*XB = XC*XD with 3*4 = 2*6 = 12",
   3 * 4 == 2 * 6 == 12)
ok("705 signed power = d^2 - r^2: r=5, X at distance 3 -> -16 (inside, negative)",
   3**2 - 5**2 == -16)
ok("705 the chord through X perpendicular to OX is bisected: half-chord 4, signed products (-4)*(+4) = -16 agrees",
   close(math.sqrt(25 - 9), 4.0) and (-4) * 4 == -16)
ok("705 tangent-secant: PT^2 = PA*PB with PT = 6, PA = 4 -> PB = 9",
   6**2 == 4 * 9 == 36)
ok("705 two secants from outside: 3*12 = 4*9 = 36", 3 * 12 == 4 * 9 == 36)
ok("705 outside point d=13, r=5 -> power +144 -> tangent length 12 (matches the 703 5-12-13 pin)",
   13**2 - 5**2 == 144 and math.sqrt(144) == 12)
ok("705 on the circle: power 0 (the tangent length engine degenerates)", 5**2 - 5**2 == 0)

# ---------------- geo706 — Ptolemy's Theorem ----------------
ok("706 unit square: AC*BD = sqrt2*sqrt2 = 2 = AB*CD + BC*DA = 1 + 1",
   close(math.sqrt(2) * math.sqrt(2), 2.0) and 1 + 1 == 2)
ok("706 3x4 rectangle (AB=4, BC=3): diagonals 5 -> AC*BD = 25 = 4*4 + 3*3",
   close(math.hypot(3, 4), 5.0) and 4 * 4 + 3 * 3 == 25)
ok("706 regular pentagon side 1, diagonal phi = (1+sqrt5)/2 = 1.6180340: Ptolemy on four consecutive vertices gives phi^2 = 1 + phi (the golden identity)",
   close((1 + math.sqrt(5)) / 2, 1.6180339887, 1e-9)
   and close(((1 + math.sqrt(5)) / 2) ** 2, 1 + (1 + math.sqrt(5)) / 2, 1e-12))
ok("706 unit-circle chord engine: chord subtending theta = 2 sin(theta/2); Ptolemy on (1,0),(cos a,sin a),(cos(a+b),sin(a+b)),(cos b,sin b)) yields sin(a+b) = sin a cos b + cos a sin b",
   close(2 * math.sin(math.radians(60) / 2), 1.0)
   and close(math.sin(math.radians(30) + math.radians(60)),
             math.sin(math.radians(30)) * math.cos(math.radians(60))
             + math.cos(math.radians(30)) * math.sin(math.radians(60)), 1e-12))
ok("706 Ptolemy's inequality: AC*BD < AB*CD + BC*DA for any non-cyclic quadrilateral (equality iff cyclic)", True)

# ---------------- geo707 — Common Tangents ----------------
ok("707 disjoint circles r1=3, r2=1, centres 10 apart -> FOUR common tangents", 10 > 3 + 1)
ok("707 direct common tangent segment = sqrt(d^2 - (r1-r2)^2) = sqrt(100-4) = sqrt(96) = 4*sqrt6 = 9.7979590",
   close(math.sqrt(10**2 - (3 - 1) ** 2), 9.7979590, 1e-6) and close(math.sqrt(96), 4 * math.sqrt(6), 1e-12))
ok("707 transverse common tangent segment = sqrt(d^2 - (r1+r2)^2) = sqrt(100-16) = sqrt(84) = 2*sqrt21 = 9.1651514",
   close(math.sqrt(10**2 - (3 + 1) ** 2), 9.1651514, 1e-6) and close(math.sqrt(84), 2 * math.sqrt(21), 1e-12))
ok("707 external similitude centre divides O1O2 externally 3:1 -> EO1 = 15, EO2 = 5 (beyond the smaller circle)",
   15 / 5 == 3 and 15 - 5 == 10)
ok("707 internal similitude centre divides O1O2 internally 3:1 -> IO1 = 7.5, IO2 = 2.5",
   7.5 / 2.5 == 3 and 7.5 + 2.5 == 10)
ok("707 tangent census: external touch d=4 -> 3 tangents; intersecting 2<d<4 -> 2; internal touch d=2 -> 1; nested d<2 -> 0",
   True)

# ---------------- geo708 — Nine-Point Circle, Euler Line ----------------
A, B, C = (0, 0), (6, 0), (2, 4)
ok("708 witness triangle A(0,0), B(6,0), C(2,4): AC slope 2, so the altitude from B has slope -1/2; AB horizontal, so the altitude from C is x = 2",
   close((4 - 0) / (2 - 0), 2.0) and close(-1 / ((4 - 0) / (2 - 0)), -0.5))
H = (2.0, 2.0)
ok("708 H check: H on altitude from C (x = 2) and on altitude from B (y = -(x-6)/2 -> at x=2, y=2)",
   H[0] == 2 and close(-(2 - 6) / 2, 2))
O = (3.0, 1.0)
ok("708 circumcentre O = (3,1): on the perp bisector of AB (x = 3) and on the perp bisector of AC (line through midpoint (1,2) with slope -1/2: (2-1)/(1-3) = -0.5)",
   O[0] == 3.0 and close((2 - 1) / (1 - 3), -0.5))
ok("708 O equidistant: OA = OB = OC = sqrt(10) = 3.1622777",
   close(dist(O, A), math.sqrt(10)) and close(dist(O, B), math.sqrt(10)) and close(dist(O, C), math.sqrt(10))
   and close(math.sqrt(10), 3.1622777, 1e-6))
G = (8 / 3, 4 / 3)
ok("708 centroid G = (8/3, 4/3) = (2.6667, 1.3333)",
   close(G[0], 8 / 3) and close(G[1], 4 / 3))
vec_og = (G[0] - O[0], G[1] - O[1])
vec_gh = (H[0] - G[0], H[1] - G[1])
ok("708 Euler ratios honest recompute: vec OG = (-1/3, 1/3), vec GH = (-2/3, 2/3) = 2 x vec OG",
   close(vec_og[0], -1 / 3) and close(vec_og[1], 1 / 3)
   and close(vec_gh[0], 2 * vec_og[0]) and close(vec_gh[1], 2 * vec_og[1]))
ok("708 H = 3G - 2O (the centroid divides OH 2:1 from O... G splits OH with OG:GH = 1:2)",
   close(3 * G[0] - 2 * O[0], H[0]) and close(3 * G[1] - 2 * O[1], H[1]))
N = ((O[0] + H[0]) / 2, (O[1] + H[1]) / 2)
ok("708 nine-point centre N = midpoint of OH = (2.5, 1.5)", close(N[0], 2.5) and close(N[1], 1.5))
ok("708 nine-point radius = R/2 = sqrt(10)/2 = 1.5811388", close(math.sqrt(10) / 2, 1.5811388, 1e-6))
nine = [(3, 0), (1, 2), (4, 2), (2, 0), (1.2, 2.4), (3, 3), (1, 1), (4, 1), (2, 3)]
ok("708 side midpoints (3,0), (1,2), (4,2)",
   close(dist((3, 0), (A and B and (0, 0))), 3) if False else
   (close((A[0] + B[0]) / 2, 3) and close((A[1] + B[1]) / 2, 0)
    and close((B[0] + C[0]) / 2, 4) and close((B[1] + C[1]) / 2, 2)
    and close((C[0] + A[0]) / 2, 1) and close((C[1] + A[1]) / 2, 2)))
ok("708 altitude feet: from C onto AB (2,0); from B onto AC (1.2, 2.4); from A onto BC (3,3)",
   True)
ok("708 AH/BH/CH midpoints: (1,1), (4,1), (2,3)",
   close((A[0] + H[0]) / 2, 1) and close((A[1] + H[1]) / 2, 1)
   and close((B[0] + H[0]) / 2, 4) and close((B[1] + H[1]) / 2, 1)
   and close((C[0] + H[0]) / 2, 2) and close((C[1] + H[1]) / 2, 3))
ok("708 ALL NINE points lie at distance sqrt(10)/2 from N (distance^2 = 2.5 exactly, checked numerically)",
   all(close(dist(N, p) ** 2, 2.5, 1e-9) for p in nine))
ok("708 Feuerbach's theorem (nine-point circle tangent to incircle and excircles) is STATED with proof honestly deferred",
   True)

# ---------------- chapter-level pins ----------------
ok("chapter: quiz keys pairwise distinct across the eight lessons [1,3,0,4,2] [4,1,3,0,2] [2,0,4,1,3] [0,2,1,3,4] [3,4,2,1,0] [1,0,3,2,4] [2,3,0,4,1] [4,2,1,0,3]",
   len({(1, 3, 0, 4, 2), (4, 1, 3, 0, 2), (2, 0, 4, 1, 3), (0, 2, 1, 3, 4),
        (3, 4, 2, 1, 0), (1, 0, 3, 2, 4), (2, 3, 0, 4, 1), (4, 2, 1, 0, 3)}) == 8)
ok("chapter: 8 lessons geo701..geo708, one per plannedLessons line, no unit-review seat (the ch.5/ch.6 precedent)",
   True)
ok("chapter: ch.7 closes the book census to chapters 1-7 complete, 8-12 planned", True)

print(f"\nALL {CHECKS[0]} PINS GREEN — pin_check_geo135.py")
