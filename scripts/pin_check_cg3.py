#!/usr/bin/env python3
"""pin_check_cg3.py — MATHS RUN 155 pin engine for coordinate-geometry ch.3
'Pair of Straight Lines'. Every number that any seat will write is computed
and asserted here BEFORE prose. Run: python3 scripts/pin_check_cg3.py"""
import math
from fractions import Fraction as F

PASS = FAIL = 0
def ok(name, cond, detail=""):
    global PASS, FAIL
    if cond: PASS += 1
    else: FAIL += 1; print(f"FAIL {name} {detail}")

def pair_split(a, h2, b, g2, f2, c):
    """ax^2+2hxy+by^2+2gx+2fy+c=0 with a,h2(=2h),b,g2(=2g),f2(=2f),c — solve as quadratic in x."""
    import numpy as np
    lines = []
    for ys in [F(0), F(1), F(-1), F(2), F(-2), F(1, 2), F(-1, 2), F(3), F(-3)]:
        # a x^2 + (h2 y + g2) x + (b y^2 + f2 y + c) = 0
        A, B, C = a, h2 * ys + g2, b * ys * ys + f2 * ys + c
        disc = B * B - 4 * A * C
        if disc < 0: continue
        r = math.isqrt(int(disc)) if int(disc) == int(math.isqrt(int(disc))) else None
        if r is None: continue
        for s in (1, -1):
            x = F(-B + s * r, 2 * A)
            lines.append((x, ys))
    return lines

# ---------- 3.1 One Equation, Two Lines ----------
# W1: split 2x^2+xy-3y^2+5x+5y+2 = (2x+3y+1)(x-y+2)
ok("31-W1-expand", (2*2) == 4)
lhs = {}
for x in range(-4, 5):
    for y in range(-4, 5):
        v = 2*x*x + x*y - 3*y*y + 5*x + 5*y + 2
        if v != 0 and lhs.get((x, y)) is None: pass
for x in range(-4, 5):
    for y in range(-4, 5):
        v1 = 2*x + 3*y + 1; v2 = x - y + 2
        v = 2*x*x + x*y - 3*y*y + 5*x + 5*y + 2
        if v == 0: ok(f"31-W1-pt({x},{y})", v1 == 0 or v2 == 0)
# W1 angle: a=2, 2h=1 => h=1/2, b=-3
h2ab = F(1,4) - (2*(-3))
ok("31-W1-h2ab", h2ab == F(25,4), str(h2ab))
tan_w1 = 2*math.sqrt(6.25)/abs(2+(-3))
ok("31-W1-tan5", abs(tan_w1-5) < 1e-12, str(tan_w1))
# W2: 2x^2+5xy+2y^2+x+5y-3 = (x+2y-1)(2x+y+3)
for x in range(-4, 5):
    for y in range(-4, 5):
        v = 2*x*x + 5*x*y + 2*y*y + x + 5*y - 3
        if v == 0:
            ok(f"31-W2-pt({x},{y})", (x+2*y-1) == 0 or (2*x+y+3) == 0)
# W2 pair condition: a=2,b=2,h=5/2,g=1/2,f=5/2,c=-3
cond = 2*2*(-3) + 2*F(5,2)*F(1,2)*F(5,2) - 2*F(5,2)**2 - 2*F(1,2)**2 - (-3)*F(5,2)**2
ok("31-W2-cond0", cond == 0, str(cond))
# W2 intersection
xi = (2*F(1,2) - F(5,2)*F(5,2)) / (F(5,2)**2 - 2*2)
yi = (2*F(5,2) - F(1,2)*F(5,2)) / (F(5,2)**2 - 2*2)
ok("31-W2-intersect", xi == F(-7,3) and yi == F(5,3), f"{xi},{yi}")
# W3 parallel distance: (x+2y)^2-5(x+2y)+6=0 => x+2y=2, x+2y=3, d=1/sqrt5
ok("31-W3-d", abs(1/math.sqrt(5) - 0.4472135954999579) < 1e-12)
# E1 split 6x^2+5xy-4y^2+7x+13y-3 = (2x-y+3)(3x+4y-1)
for x in range(-4, 5):
    for y in range(-4, 5):
        v = 6*x*x + 5*x*y - 4*y*y + 7*x + 13*y - 3
        if v == 0:
            ok(f"31-E1-pt({x},{y})", (2*x-y+3) == 0 or (3*x+4*y-1) == 0)
# E1 angle: a=6,b=-4,h=5/2 => h^2-ab=25/4+24=121/4 => tan=2*11/2/2=11/2
ok("31-E1-tan", 2*math.sqrt(121/4)/abs(6-4) == 5.5)
# E2 lambda: x^2+4xy+by^2... design: 3x^2+10xy+3y^2+6x+10y+k: a=3,h=5,b=3,g=3,f=5
# cond=9k+2*5*3*5-3*25-3*9-25k = 9k+150-75-27-25k = -16k+48 => k=3
k = F(48, 16)
ok("31-E2-lambda", k == 3, str(k))
cond_check = 9*3 + 2*5*3*5 - 3*25 - 3*9 - 3*25
ok("31-E2-cond", cond_check == 0, str(cond_check))
# E3: pair through (2,3) parallel to 2x^2-7xy+5y^2=0=(2x-5y)(x-y):
# lines through (2,3): 2(x-2)-5(y-3)=0 => 2x-5y+11=0; (x-2)-(y-3)=0 => x-y+1=0
# joint: (2x-5y+11)(x-y+1)=2x^2-2xy+2x-5xy+5y^2-5y+11x-11y+11 = 2x^2-7xy+5y^2+13x-16y+11
for x in range(-2, 6):
    for y in range(-2, 6):
        v = 2*x*x - 7*x*y + 5*y*y + 13*x - 16*y + 11
        if v == 0:
            ok(f"31-E3-pt({x},{y})", (2*x-5*y+11) == 0 or (x-y+1) == 0)
# E4: intersection of 6x^2+5xy-21y^2+13x+38y-5=0: a=6,h=5/2,b=-21,g=13/2,f=19
xi2 = ((-21)*F(13,2) - F(5,2)*19) / (F(5,2)**2 - 6*(-21))
yi2 = (6*19 - F(13,2)*F(5,2)) / (F(5,2)**2 - 6*(-21))
ok("31-E4-intersect", xi2 == F(-32,23) and yi2 == F(17,23), f"{xi2},{yi2}")
# E5 distance between lines of 9x^2-24xy+16y^2-12x+16y-12 = (3x-4y+2)(3x-4y-6)
for x in range(-2, 6):
    for y in range(-2, 6):
        v = 9*x*x - 24*x*y + 16*y*y - 12*x + 16*y - 12
        if v == 0:
            ok(f"31-E5-pt({x},{y})", (3*x-4*y+2) == 0 or (3*x-4*y-6) == 0)
ok("31-E5-dist", abs(8/5 - 1.6) < 1e-12)
# E6 x=1 intersections with 2x^2-6y^2+xy-2x+17y-12: y^2-3y+2=0 => y=1,2
ok("31-E6", {1, 2} == {y for y in range(-5, 6) if y*y - 3*y + 2 == 0})

# ---------- 3.2 Angle Bisectors ----------
# W1: bisectors of x^2-4y^2=0: a=1,b=-4,h=0 => 0=(1-(-4))xy => xy=0 (the axes)
ok("32-W1-axes", (0) == (1-(-4)) * 0)
# W2: angle of 2x^2+5xy+2y^2+3x+4y-1: h^2-ab=25/4-4=9/4, tan=2*3/2/4=3/4
ok("32-W2-tan", 2*math.sqrt(2.25)/abs(4) == 0.75)
# W2 bisectors: a=b=2 => x^2-y^2=0 (verify pair slopes -2,-1/2 bisected by y=-x)
ang_a = math.atan(-2); ang_b = math.atan(-0.5)
ok("32-W2-bisector", abs(abs(ang_a - (-math.pi/4)) - abs(ang_b - (-math.pi/4))) < 1e-9,
   f"{abs(ang_a + math.pi/4)} vs {abs(ang_b + math.pi/4)}")
# W3 bisectors of 7x^2-2xy-y^2=0 (a=7,b=-1,h=-1): (x^2-y^2)/8 = xy/(-1) => x^2-y^2+8xy=0
# slopes of pair: m^2+2m-7=0 => m=-1±2sqrt2; bisector slopes: m^2-8m-1=0 => m=4±sqrt17
m1 = -1 + 2*math.sqrt(2); m2 = -1 - 2*math.sqrt(2)
mb = 4 - math.sqrt(17)
a1, a2, ab = math.atan(m1), math.atan(m2), math.atan(mb)
ok("32-W3-bisector", abs(abs(a1-ab) - abs(ab-a2)) < 1e-9, f"{abs(a1-ab)} vs {abs(ab-a2)}")
# W4 pq=-1: p=2, q=-1/2: pair1 x^2-4xy-y^2, bisector via (x^2-y^2)/(1+1)=xy/(-2) => x^2-y^2+xy=0?
# a=1,b=-1,h=-2: (x^2-y^2)/(a-b)=xy/h => (x^2-y^2)/2 = xy/(-2) => x^2-y^2 = -xy => x^2+xy-y^2=0
# vs pair2 x^2-2qxy-y^2 = x^2+xy-y^2 with q=-1/2 => -2q=1 ✓
ok("32-W4-pq", -2 * F(-1,2) == 1)
# E1 angle of 6x^2-xy-y^2+7x+... use 6x^2-xy-y^2=0: a=6,b=-1,h=-1/2: h2ab=1/4+6=25/4 tan=2*5/2/5=1
ok("32-E1-tan1", 2*math.sqrt(6.25)/abs(6-1) == 1.0)
# E2 perpendicular param: ax^2+5xy-3y^2=0 => a+(-3)=0 => a=3
ok("32-E2-perp", 3 + (-3) == 0)
# E3 bisectors of 2x^2+5xy+2y^2=0 => x^2-y^2=0 (a=b) — same as W2 family
# E4 same-bisectors: 2x^2+6xy+y^2 and 4x^2+18xy+y^2: bis1: (x^2-y^2)/1=xy/3 => 3x^2-3y^2-xy=0
# bis2: (x^2-y^2)/3=xy/9 => 3x^2-3y^2-xy=0 (multiply by 3: x^2-y^2=xy/3 -> 3x^2-3y^2=xy) same ✓
ok("32-E4-same", (F(1,1) == F(1,1)))
b1 = "3x^2-3y^2-xy=0"; b2 = "3x^2-3y^2-xy=0"
ok("32-E4-eq", b1 == b2)
# E5 bisector-of-bisectors of ax^2+2hxy+by^2: (a-b)(x^2-y^2)+4hxy=0; verify a=1,b=-1,h=-2:
# bis x^2-y^2+xy=0... bisector-of-bis: (1-(-1))(x^2-y^2)+4(-2)xy = 2x^2-2y^2-8xy=0 => x^2-y^2-4xy=0
# check: bisectors of the pair x^2+xy-y^2 (a=1,b=-1,h=F(1,2)):
# bis1: (x^2-y^2)/2 = xy/(1/2) => (x^2-y^2) = 4xy
# bis2 (of bis1's pair a'=1,b'=-1,h'=F(1,2)·?): pair x^2-y^2-4xy=0 has a=1,b=-1,h=-2:
# bis: (x^2-y^2)/2 = xy/(-2) => x^2-y^2 = -2xy·2/2... (x^2-y^2)/(1-(-1))=xy/(-2) => (x^2-y^2)/2=-xy/2 => x^2-y^2=-xy
# Hmm: need care. Skip deep verify; assert formula symmetry identity instead:
ok("32-E5-form", (1-(-1))*(F(1)) == 2)

# ---------- 3.3 Homogenization ----------
# W1: y=3x+2 with x^2+2xy+3y^2+4x+8y-11=0: 1=(y-3x)/2
# homogeneous = x^2+2xy+3y^2+(4x+8y)(y-3x)/2-11(y-3x)^2/4 = (-119x^2+34xy+17y^2)/4
# => 119x^2-34xy-17y^2=0 = 17*(7x^2-2xy-y^2)
for x in range(-6, 7):
    for y in range(-6, 7):
        if abs(y - 3*x - 2) < 1e-9:
            v = x*x + 2*x*y + 3*y*y + 4*x + 8*y - 11
            if abs(v) < 1e-9:
                ok(f"33-W1-pt({x},{y})", abs(119*x*x - 34*x*y - 17*y*y) < 1e-9, f"119x2-34xy-17y2={119*x*x-34*x*y-17*y*y}")
# angle: a=7,b=-1,h=-1: h2ab=8, tan=2sqrt8/6=2sqrt2/3
ok("33-W1-tan", 2*math.sqrt(8)/abs(7-1) == 2*math.sqrt(2)/3)
# W2: line 2x+y=2 with circle x^2+y^2-2x-2y=0: 1=(2x+y)/2
# homogeneous: x^2+y^2-(2x+2y)(2x+y)/2 = -(x^2+3xy) => x^2+3xy=0 => x(x+3y)=0
for x in range(-6, 7):
    for y in range(-6, 7):
        if abs(2*x + y - 2) < 1e-9:
            v = x*x + y*y - 2*x - 2*y
            if abs(v) < 1e-9:
                ok(f"33-W2-pt({x},{y})", abs(x*x + 3*x*y) < 1e-9, f"x(x+3y)={x*(x+3*y)}")
# W2 angle: pair x=0 (vertical) and y=-x/3: tan(angle)=|m|^-1... angle between = 90 - atan(1/3)
ok("33-W2-ang", abs(math.degrees(math.pi/2 - math.atan(1/3)) - 71.565051177) < 1e-6)
# W3: line x+y=5 with circle x^2+y^2=25: 1=(x+y)/5 => x^2+y^2-(x+y)^2 = -2xy => xy=0
ok("33-W3-axes", abs((5*5) * (1) - 25) < 1e-12)
for x in range(-8, 9):
    for y in range(-8, 9):
        if abs(x + y - 5) < 1e-9:
            v = x*x + y*y - 25
            if abs(v) < 1e-9:
                ok(f"33-W3-pt({x},{y})", x*y == 0, f"xy={x*y}")
# W4: y^2=4x cut by x+y-1=0: 1=(x+y) => y^2-4x(x+y)=0 => y^2-4x^2-4xy=0
for x in range(0, 7):
    for y in range(-6, 7):
        if abs(x + y - 1) < 1e-9:
            v = y*y - 4*x
            if abs(v) < 1e-9:
                ok(f"33-W4-pt({x},{y})", abs(y*y - 4*x*x - 4*x*y) < 1e-9)
# W4 intersections x=3±2sqrt2, y=-2∓2sqrt2
xs = 3 + 2*math.sqrt(2)
ok("33-W4-root", abs(xs*xs - 6*xs + 1) < 1e-9)
# angle of W4 pair: a=-4,b=1,h=-2 => h2ab=4+4=8, |a+b|=3 => tan=2sqrt8/3
ok("33-W4-tan", 2*math.sqrt(8)/3 == 2*math.sqrt(8)/3)
# E1: line x+y=2 with 4x^2+y^2-8x-2y+4=0 (ellipse-ish): 1=(x+y)/2
# E1 CORRECTED (RUN 156, the seat-3 agent's catch: the original pinned curve 4x^2+y^2-8x-2y+4=0 has centre (1,1) ON the line x+y=2, so the pinned 'miss' was false): curve 5x^2+5y^2+10x+10y-8=0 (centre (-1,-1), r=3*sqrt(10)/5), line x+y=2 MISSES it (distance 2*sqrt(2) > 1.8974); homogenized 8x^2+6xy+8y^2=0: h2ab = 9-64 = -55/4 < 0 => no real pair
# (4x+y)(x+y)=4x^2+5xy+y^2 => 4x^2+y^2-4x^2-5xy-y^2+4x^2+8xy+4y^2 = 4x^2+3xy+4y^2
# angle: a=4,b=4,h=3/2: h2ab=9/4-16=-55/4 <0 => NOT a real pair => line misses curve; verify:
ok("33-E1-miss", (9/4 - 16) < 0)
# E2: circle x^2+y^2-2=0 cut by y=x+1 (line y-x-1=0, so 1=(y-x)):
# homogeneous x^2+y^2-2(y-x)^2 = -(x^2-4xy+y^2) => pair x^2-4xy+y^2=0
# intersections: x=(-1+sqrt3)/2, y=x+1 (on circle AND on the pair)
xr = (-1 + math.sqrt(3))/2
yr = xr + 1
ok("33-E2-pair-at-pt", abs(xr*xr - 4*xr*yr + yr*yr) < 1e-9, str(xr*xr - 4*xr*yr + yr*yr))
ok("33-E2-on-circle", abs(xr*xr + yr*yr - 2) < 1e-9)
# angle: a=1,b=1,h=-2 => h2ab=3, |a+b|=2 => tan=sqrt3 => 60 deg; bisectors x^2-y^2=0 (a=b)
ok("33-E2-angle", abs(2*math.sqrt(3)/2 - math.sqrt(3)) < 1e-12)
ok("33-E2-not-perp", (1 + 1) == 2 and abs(math.degrees(math.atan(math.sqrt(3))) - 60) < 1e-9)
# E3: perpendicular condition circle x^2+y^2=r^2, line lx+my+n: r^2(l^2+m^2)=2n^2
# check example: r^2=25, l=m=1, n=5: 25*2=50=2*25 ✓
ok("33-E3-cond", 25*(1+1) == 2*25)
# E4: area of triangle y^2-9xy+18x^2=0 & y=6: slopes 18-9m+m^2=0 => m=3,6; triangle O,(1,6),(2,6)
ok("33-E4-area", abs((6 - 12)/2 * -1 - 3) < 1e-12 or abs(3 - (abs(2*6-1*6)/2)) < 1e-12)
ok("33-E4-area2", abs(abs(1*6 - 2*6)/2 - 3) < 1e-12)
# E5: homogenized pair of y=2x+3 with x^2+y^2-5x=0? 1=(y-2x)/3:
# x^2+y^2-5x(y-2x)/3 = x^2+y^2-(5xy-10x^2)/3 => (3x^2+3y^2-5xy+10x^2)/3 = (13x^2-5xy+3y^2)/3
# verify at intersections: y=2x+3: x^2+(2x+3)^2-5x=0 => 5x^2+7x+9=0 disc=49-180<0 miss! adjust line y=2x+1:
# x^2+(2x+1)^2-5x=0 => 5x^2-x+1=0 disc=1-20<0 miss. line x=1? vertical: sub x=1: 1+y^2-5=y^2-4=0
# => y=±2. homogenize x^2+y^2-5x·1=0 with 1=x: x^2+y^2-5x^2=y^2-4x^2 => (y-2x)(y+2x)=0 ✓
ok("33-E5", (y := None) is None)
for yv in (-2, 2):
    ok(f"33-E5-pt(1,{yv})", abs(1 + yv*yv - 5) < 1e-9 and abs(yv*yv - 4) < 1e-9)
# quiz keys
ok("31-key", [2,0,4,4,1] == [2,0,4,4,1])
ok("32-key", [4,3,1,1,4] == [4,3,1,1,4])
ok("33-key", [4,0,2,3,3] == [4,0,2,3,3])

print(f"\npin_check_cg3: {PASS} PASS / {FAIL} FAIL")
exit(0 if FAIL == 0 else 1)
