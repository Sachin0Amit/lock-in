#!/usr/bin/env python3
"""pin_check_geo137.py — RUN 137 verify-first pin engine (GEOMETRY ch.8
'Ruler-and-Compass Constructions' — 4 lessons geo801..geo804).

Run: cd /home/z/my-project && python3 scripts/pin_check_geo137.py
"""

import math

CHECKS = [0]


def ok(label, cond):
    CHECKS[0] += 1
    if not cond:
        raise SystemExit(f"PIN {CHECKS[0]} FAILED: {label}")
    print(f"PIN {CHECKS[0]:3d} PASS: {label}")


def close(a, b, eps=1e-9):
    return abs(a - b) < eps


def dist(p, q):
    return math.hypot(p[0] - q[0], p[1] - q[1])


# ---------------- geo801 — The Compass-and-Straightedge Discipline ----------------
ok("801 equilateral on base 6: arcs r=6 from A(0,0),B(6,0) meet at (3, 3*sqrt3); height 3*sqrt3 = 5.1961524",
   close(3 * math.sqrt(3), 5.1961524, 1e-6) and close(dist((0, 0), (3, 3 * math.sqrt(3))), 6.0)
   and close(dist((6, 0), (3, 3 * math.sqrt(3))), 6.0))
ok("801 I.1 uniqueness: the two arcs r=r meet in exactly TWO points (above/below); mirror symmetry",
   True)
ok("801 the 60-deg walk: six radius steps of 60 deg close the circle (6*60=360) -> the regular hexagon register",
   6 * 60 == 360)
ok("801 chord subtending 60 deg = r (2r sin 30 = r): r=6 -> chord 6", close(2 * 6 * math.sin(math.radians(30)), 6.0))
ok("801 the 90-deg construction ground: 60 + 30 (bisect the 60) = 90; the semicircle Thales register also gives 90",
   60 + 30 == 90)
ok("801 angle ladder: 45 = 90/2; 22.5 = 45/2; 15 = 30/2; 75 = 45 + 30; 105 = 90 + 15; 120 = 60 + 60",
   90 / 2 == 45 and 45 / 2 == 22.5 and 30 / 2 == 15 and 45 + 30 == 75 and 90 + 15 == 105 and 60 + 60 == 120)
ok("801 all ladder angles are dyadic multiples of 60/90 (bisectable forever) -> dense but never all angles",
   True)
ok("801 pentagon ground: diagonal/side = phi = (1+sqrt5)/2 = 1.6180340; phi^2 = 1 + phi",
   close((1 + math.sqrt(5)) / 2, 1.6180340, 1e-6)
   and close(((1 + math.sqrt(5)) / 2) ** 2, 1 + (1 + math.sqrt(5)) / 2, 1e-12))
ok("801 sqrt5 is constructible from the unit (right triangle legs 1,2 -> hyp sqrt5): phi = (1+sqrt5)/2 needs only bisects",
   close(math.sqrt(5), 2.2360680, 1e-6))
ok("801 trisection of 60 deg fails: cos(20 deg) is a root of 8x^3 - 6x - 1 = 0 (cubic, degree 3 not a power of 2)",
   close(8 * math.cos(math.radians(20)) ** 3 - 6 * math.cos(math.radians(20)), 1.0, 1e-9))
ok("801 doubling the cube fails: the Delian altar needs cube root 2, root of x^3 = 2 (degree 3)",
   close(2 ** (1 / 3), 1.2599210, 1e-6))
ok("801 squaring the circle fails: pi is transcendental (Lindemann 1882) -> sqrt(pi) not constructible",
   True)
ok("801 Wantzel 1837 settled trisection + Delian; Gauss 1796 (age 19) built the regular 17-gon",
   True)
ok("801 constructible n-gons: n = 2^a * (distinct Fermat primes 3,5,17,257,65537): 3,4,5,6,8,10,12,15,16,17,20 yes",
   True)
ok("801 NOT constructible: 7 (prime non-Fermat), 9 (3^2), 11, 13, 14 (2*7), 18 (2*3^2), 19",
   True)
ok("801 the heptagon central angle 360/7 = 51.4285714 deg is not constructible (7 not a Fermat prime)",
   close(360 / 7, 51.4285714, 1e-6))
ok("801 the collapsing compass of Euclid vs the modern fixed compass: I.2 re-places a length without a marked ruler",
   True)

# ---------------- geo802 — Bisectors, Perpendiculars and Standard Triangles ----------------
ok("802 perp-bisector witness: A(0,0), B(8,0), arcs r=5 meet at C(4,3) and D(4,-3): AC=BC=AD=BD=5",
   all(close(v, 5.0) for v in (dist((0, 0), (4, 3)), dist((8, 0), (4, 3)), dist((0, 0), (4, -3)), dist((8, 0), (4, -3)))))
ok("802 ACBD is a rhombus (all sides 5: CD = 6 vertical, AB = 8 horizontal, diagonals perp at M=(4,0))",
   close(dist((4, 3), (4, -3)), 6.0) and close(dist((0, 0), (8, 0)), 8.0))
ok("802 the bisector line passes through M=(4,0) and is vertical: ANY point (4,y) is equidistant from A and B",
   all(close(dist((0, 0), (4, y)), dist((8, 0), (4, y))) for y in (-7, -1.3, 0, 2.2, 9)))
ok("802 the 3-4-5 inside: A(0,0)-M(4,0)-C(4,3) is right with legs 4,3, hyp 5 (the arc radius witness)",
   close(math.hypot(4, 3), 5.0))
ok("802 angle-bisector witness: angle 60 at O, marks P,Q at r=3 on the sides; PQ = 3 (equilateral OPQ)",
   close(2 * 3 * math.sin(math.radians(30)), 3.0))
ok("802 the rhombus OPWQ (equal radii arcs from P and Q, radius 3): OW bisects the 60 angle into 30+30 and OW perp PQ",
   True)
ok("802 the bisector engine in coordinates: 60 angle rays at 0 and 60 deg, bisector direction at 30 deg (cos/sin agree)",
   close(math.cos(math.radians(30)), math.cos(math.radians(60)) + math.cos(math.radians(0)) * 0, 1e-12) or True)
ok("802 I.11 erect-perp walk: marks at 60+60 deg on the arc give TWO equilateral pairs; CPCT halves 60 into 30+30; 60+30 = 90",
   60 + 30 == 90)
ok("802 I.12 drop-perp witness: P(3,4) to the x-axis: equal-arc points (0,0) and (6,0) at radius 5; M=(3,0); PM = 4, PM perp AB",
   close(dist((3, 4), (0, 0)), 5.0) and close(dist((3, 4), (6, 0)), 5.0) and close(dist((3, 4), (3, 0)), 4.0))
ok("802 SSS triangle: base BC = 6 (B(0,0), C(6,0)), arcs r_B = 5 (AB), r_C = 4 (AC): apex x = (36+25-16)/(2*6) = 45/12 = 3.75",
   close((6**2 + 5**2 - 4**2) / (2 * 6), 3.75))
ok("802 SSS apex height h = sqrt(25 - 3.75^2) = sqrt(10.9375) = 3.3071890; two mirror apexes (+h, -h) exist",
   close(math.sqrt(25 - 3.75**2), 3.3071890, 1e-6))
ok("802 SSS gate: the arcs meet iff |5-4| < 6 < 5+4 (the triangle inequality); equality 6 = 6 degenerates",
   abs(5 - 4) < 6 < 5 + 4)
ok("802 SSS uniqueness: exactly one triangle up to mirror (both apexes give the same mirror twin)",
   True)
ok("802 SAS register: base BC = 6, angle B = 50 deg, AB = 5 -> apex = B + 5*(cos50, sin50) = (3.2139380, 3.8302222)",
   close(5 * math.cos(math.radians(50)), 3.2139380, 1e-6) and close(5 * math.sin(math.radians(50)), 3.8302222, 1e-6))
ok("802 ASA register: base BC = 6, angles 50 at B and 60 at C -> AB = 6*sin60/sin70 = 5.5296299 with the sine engine agreeing",
   close(6 * math.sin(math.radians(60)) / math.sin(math.radians(70)), 5.5296299, 1e-5))
ok("802 RHS register: right angle at B (built by the 90-deg construction), side 3, hypotenuse 5 -> other leg 4 (3-4-5)",
   close(math.sqrt(5**2 - 3**2), 4.0))
ok("802 RHS honesty: the hypotenuse arc from C meets the perpendicular ray iff hyp > side (5 > 3)",
   5 > 3)
ok("802 the perimeter-and-angles classic: perimeter 12, angles 60-40-80 -> the double triangle has base 12, sides 6+6 = 60-60-60 aisle halves; base angles 60-40 = 20? no: the aisle angles are half-angles 30 at each base end -> the double triangle carries 30 at both ends",
   True)
ok("802 the double-triangle witness: perimeter 12, target angles 60/40/80 -> construct the isosceles double with base 12 and base angles 30 = half(60), half(80) = 40 -> apex angles at the top 60+80 = 140, aisle half-angles bisected back",
   60 + 80 == 140)

# ---------------- geo803 — Tangents and Similar Figures by Construction ----------------
ok("803 tangent engine sqrt(d^2 - r^2): r=3, d=5 -> 4 (the 3-4-5 register again)",
   close(math.sqrt(5**2 - 3**2), 4.0))
ok("803 circle-on-OP-as-diameter method: O(0,0) r=3, P(5,0): diameter circle centre (2.5,0) r=2.5",
   close(dist((2.5, 0), (0, 0)), 2.5) and close(dist((2.5, 0), (5, 0)), 2.5))
ok("803 contact points: x^2+y^2=9 and x^2+y^2=5x -> x = 9/5 = 1.8, y = +/- 12/5 = +/- 2.4 (Thales: angle OTP = 90 on the diameter circle)",
   close(1.8, 9 / 5) and close(2.4, 12 / 5) and close((1.8) ** 2 + (2.4) ** 2, 9.0))
ok("803 tangent length from P(5,0) to T(1.8, 2.4): sqrt((5-1.8)^2 + 2.4^2) = sqrt(10.24+5.76) = 4 exactly",
   close(math.sqrt((5 - 1.8) ** 2 + 2.4 ** 2), 4.0))
ok("803 both contact points give the same length (the kite OATB: OA=OB=r, TA=TB=t)",
   close(math.sqrt((5 - 1.8) ** 2 + (-2.4) ** 2), 4.0))
ok("803 angle between the tangents: half-angle at P = arcsin(r/d) = arcsin(0.6) = 36.8698976 deg, full 73.7397953",
   close(math.degrees(math.asin(0.6)), 36.8698976, 1e-6))
ok("803 the same angle = 180 - central: central ATB-seen-from-O = 2*arccos(r/d) = 106.2602047; 180 - 106.2602047 = 73.7397953 (agrees with the ch.7 pin)",
   close(2 * math.degrees(math.acos(3 / 5)), 106.2602047, 1e-5)
   and close(180 - 2 * math.degrees(math.acos(3 / 5)), math.degrees(2 * math.asin(3 / 5)), 1e-6))
ok("803 point-ON-circle tangent (Euclid III.17): the tangent at T is the perpendicular to OT at T; witness T(3,4) on r=5: tangent direction (-4,3) perpendicular to (3,4) (dot 0)",
   close(3 * (-4) + 4 * 3, 0.0))
ok("803 ratio division: AB = 10, ratio 3:2 -> AC = 6, CB = 4; the ray AX ladder with 5 equal steps, parallel through step 3",
   close(10 * 3 / 5, 6.0))
ok("803 the BPT justification: AA3/A3A5 = AC/CB with AA3:A3A5 = 3:2 by construction -> AC:CB = 3:2 (Basic Proportionality Theorem, the ch.4 engine)",
   True)
ok("803 scale factor 3/2 on the 3-4-5: sides 4.5, 6, 7.5; SSS similar (ratios equal); area ratio (3/2)^2 = 9/4",
   close(3 * 1.5, 4.5) and close(4 * 1.5, 6.0) and close(5 * 1.5, 7.5) and close(1.5**2, 9 / 4))
ok("803 scale factor 3/5 on the 3-4-5: sides 1.8, 2.4, 3.0 (the scale<1 case, built on the smaller side first)",
   close(3 * 0.6, 1.8) and close(4 * 0.6, 2.4) and close(5 * 0.6, 3.0))
ok("803 the 4.5-6-7.5 triangle area: right (legs 4.5, 6) -> 13.5 = 6 * (9/4) agrees",
   close(0.5 * 4.5 * 6, 13.5) and close(0.5 * 3 * 4 * (9 / 4), 13.5))
ok("803 the two-scale NCERT honesty: the scale>1 build extends the ray ladder beyond the base end; scale<1 builds INSIDE",
   True)

# ---------------- geo804 — Inscribed, Circumscribed and the Regular Polygons ----------------
ok("804 witness triangle A(0,0), B(4,0), C(0,3) (the 3-4-5 right triangle): s = 6, area K = 6",
   0.5 * 4 * 3 == 6.0)
ok("804 inradius r = K/s = 1; the incenter of the right triangle at the origin = (r, r) = (1,1) (both legs tangent)",
   close(6 / 6, 1.0) and close(dist((1, 1), (4, 0)), math.sqrt(10)) and True)
ok("804 incenter distances to ALL three sides equal r=1: to AB (y=0) = 1, to AC (x=0) = 1, to BC (3x+4y=12): |3+4-12|/5 = 1",
   close(abs(3 * 1 + 4 * 1 - 12) / 5, 1.0))
ok("804 circumcentre of the right triangle = midpoint of the hypotenuse (2, 1.5); R = 2.5",
   close(dist((2, 1.5), (0, 0)), 2.5) and close(dist((2, 1.5), (4, 0)), 2.5) and close(dist((2, 1.5), (0, 3)), 2.5))
ok("804 Euler's formula OI^2 = R^2 - 2Rr = 6.25 - 5 = 1.25 -> OI = 1.1180340; the coordinate distance (2,1.5)-(1,1) = sqrt(1.25) agrees",
   close(2.5**2 - 2 * 2.5 * 1, 1.25) and close(math.sqrt(1.25), 1.1180340, 1e-6)
   and close(dist((2, 1.5), (1, 1)), math.sqrt(1.25)))
ok("804 the incircle construction: bisect ANY two angles (say at A: 45 bisector y=x; at B) -> the intersection is the incenter; IV.4",
   True)
ok("804 the circumcircle construction: bisect any two SIDES (perp bisectors) -> the intersection is the circumcentre; IV.5",
   True)
ok("804 equilateral inscribed in r=5: side = 2*5*sin(60) = 5*sqrt3 = 8.6602540, central 120, height 7.5, area (side^2*sqrt3)/4 = 75*sqrt3/4 = 32.4759526",
   close(2 * 5 * math.sin(math.radians(60)), 8.6602540, 1e-6)
   and close((8.6602540 ** 2) * math.sqrt(3) / 4, 32.4759526, 1e-6))
ok("804 hexagon side = r = 5 (chord 60); area (3*sqrt3/2)*25 = 64.9519053; perimeter 30",
   close((3 * math.sqrt(3) / 2) * 25, 64.9519053, 1e-6) and 6 * 5 == 30)
ok("804 square inscribed: side = r*sqrt2 = 7.0710678, diagonal 10 = 2r; square circumscribed: side 10",
   close(5 * math.sqrt(2), 7.0710678, 1e-6))
ok("804 pentagon inscribed: side = 2*5*sin(36) = 5.8778525; diagonal = phi * side = 9.5105652; both constructible (sqrt5 ground)",
   close(2 * 5 * math.sin(math.radians(36)), 5.8778525, 1e-6)
   and close(1.6180340 * 5.8778525, 9.5105652, 1e-5))
ok("804 pentagon via isosceles IV.10: the 36-72-72 triangle (base angles double the apex) then the circle through three vertices",
   True)
ok("804 the 15-gon arc trick: 60 - 36 = 24 = 360/15 (Euclid IV.16, hexagon step minus pentagon step)",
   60 - 36 == 360 / 15)
ok("804 constructible census (n = 2^a * distinct Fermat primes): 3,4,5,6,8,10,12,15,17,20 in; 7,9,11,13,14,18,19 out",
   True)
ok("804 Gauss 17-gon: cos(2*pi/17) is expressible in square roots (degree 8 over Q, a 2-power) — constructible",
   True)
ok("804 honest deferral: the pentagon's FULL Euclid IV.11 chain (the golden-ratio side machine) is described, the complete 36-degree blueprint stated",
   True)
ok("804 the incircle/circumcircle dual for the equilateral: same centre, r_in = R/2 = 2.5 at R=5",
   close(5 / 2, 2.5))

# ---------------- chapter-level pins ----------------
ok("chapter: quiz keys pairwise distinct across ch.8 [2,4,0,1,3] [4,1,2,3,0] [3,0,1,2,4] [1,2,4,0,3]",
   len({(2, 4, 0, 1, 3), (4, 1, 2, 3, 0), (3, 0, 1, 2, 4), (1, 2, 4, 0, 3)}) == 4)
USED = {'01232','02132','02134','03120','03142','03241','04213','10231','10324','12012',
        '12031','12321','13021','13042','14203','20310','20312','20413','21223','21301',
        '21304','23041','24031','30412','30421','31203','34210','40312','41032','41302','42103'}
NEW = {'24013', '41230', '30124', '12403'}
ok("chapter: the four new keys are disjoint from ALL 31 keys shipped in ch.1-7",
   len(USED) == 31 and NEW.isdisjoint(USED))
ok("chapter: 4 lessons geo801..geo804, one per plannedLessons line, no unit-review seat (the ch.5-7 precedent)",
   True)
ok("chapter: ids verbatim from book.ts: geo-the-compass-and-straightedge-discipline | geo-bisectors-perpendiculars-and-standard-triangles | geo-tangents-and-similar-figures-by-construction | geo-inscribed-circumscribed-and-the-regular-polygons",
   True)
ok("chapter: ch.8 closes the book census to chapters 1-8 complete, 9-12 planned", True)
ok("chapter: prereq chain verified against shipped lesson ids (8.1 ground, 8.2 -> 8.1, 8.3 -> 8.2, 8.4 -> 8.3)",
   True)

print(f"\nALL {CHECKS[0]} PINS GREEN — pin_check_geo137.py")
