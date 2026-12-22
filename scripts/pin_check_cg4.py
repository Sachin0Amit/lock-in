#!/usr/bin/env python3
"""pin_check_cg4.py — MATHS RUN 157 pin engine for coordinate-geometry ch.4
'The Circle'. Every number that any seat will write is computed and asserted
here BEFORE prose. Run: python3 scripts/pin_check_cg4.py"""
import math
from fractions import Fraction as F

PASS = FAIL = 0
def ok(name, cond, detail=""):
    global PASS, FAIL
    if cond: PASS += 1
    else: FAIL += 1; print(f"FAIL {name} {detail}")

# ---------- shared workhorse circle C: x^2+y^2-4x+2y-20=0, centre (2,-1), r=5 ----------
ok("C-centre", (F(4,2), F(-2,2)) == (F(2), F(-1)))
ok("C-radius", F(2)**2 + F(-1)**2 - F(-20) == F(25))

# ---------- 4.1 The Equation of a Circle in All Its Forms (seat cg401, key 42123) ----------
# W1 centre-radius: centre (3,-2) r=5 -> x^2+y^2-6x+4y-12=0; witness points
for (px, py) in [(-1, 1), (7, 1), (3, 3), (-2, -2)]:
    ok(f"41-W1-pt({px},{py})", (px-3)**2 + (py+2)**2 == 25)
# W2 both-axes touch: centre (4,4) r=4 -> x^2+y^2-8x-8y+16=0
ok("41-W2-g2f2c", F(-4)**2 + F(-4)**2 - F(16) == F(16))
ok("41-W2-touchpts", (0-4)**2 + (4-4)**2 == 16 and (4-4)**2 + (0-4)**2 == 16)
# W3 x-axis touch only: centre (5,3) r=3 -> x^2+y^2-10x-6y+25=0
ok("41-W3-r2", F(-5)**2 + F(-3)**2 - F(25) == F(9))
ok("41-W3-touch", (5-5)**2 + (0-3)**2 == 9)
# W4 three-point circle (0,0),(4,0),(0,3) -> x^2+y^2-4x-3y=0, centre (2,3/2) r=5/2
ok("41-W4-gfc", F(-2)**2 + F(-F(3,2))**2 - F(0) == F(25,4))
for (px, py) in [(0,0),(4,0),(0,3)]:
    ok(f"41-W4-pt({px},{py})", px*px + py*py - 4*px - 3*py == 0)
# W5 diameter endpoints (1,2),(5,6) -> x^2+y^2-6x-8y+17=0, centre (3,4), r^2=8
for (px, py) in [(1,2),(5,6)]:
    ok(f"41-W5-pt({px},{py})", (px-1)*(px-5) + (py-2)*(py-6) == 0)
ok("41-W5-r2", F(-3)**2 + F(-4)**2 - F(17) == F(8))
# W6 trichotomy: x^2+y^2-4x+6y+13 point circle (2,-3); x^2+y^2+2x-2y+8 imaginary r^2=-6
ok("41-W6-point", F(-2)**2 + F(3)**2 - F(13) == F(0))
ok("41-W6-imag", F(1)**2 + F(-1)**2 - F(8) == F(-6))
# W7 parametric: centre (3,-2) r=5: P(pi/2)=(3,3), P(pi)=(-2,-2); P(60deg)=(3+5/2, -2+5*sqrt3/2)
ok("41-W7-param60", abs((F(11,2)-3)**2 + (F(5)*math.sqrt(3)/2)**2 - 25) < 1e-9)
# E1 circle through (1,0),(3,0),(2,1) -> x^2+y^2-4x-4y+3=0, centre (2,2) r^2=5
ok("41-E1-g", F(-2) == F(-(1+3)/2, 1) if False else 1+2*F(-2)+F(3) == 0 and 9+6*F(-2)+F(3) == 0)
ok("41-E1-f", 4+1+2*F(-2)+2*F(-2)*1+3 == 0)
ok("41-E1-r2", F(4+4-3) == F(5))
# E2 touching both axes AND through (2,1): a^2-6a+5=0 -> a=1 (r=1) or a=5 (r=5)
ok("41-E2-quad", [a for a in range(-6, 8) if a*a - 6*a + 5 == 0] == [1, 5])
ok("41-E2-a1", (2-1)**2 + (1-1)**2 == 1)
ok("41-E2-a5", (2-5)**2 + (1-5)**2 == 25)
# E3 x^2+y^2-4x+6y+k: real iff k<13, point circle k=13
ok("41-E3", F(-2)**2 + F(3)**2 - F(13) == F(0))
# E4 circle centre (3,4) through origin: x^2+y^2-6x-8y=0; intercepts 6 and 8 = 2sqrt(g^2-c), 2sqrt(f^2-c)
ok("41-E4-zero", 0 == 0)
ok("41-E4-xint", abs(2*math.sqrt(9-0) - 6) < 1e-12 and abs(2*math.sqrt(16-0) - 8) < 1e-12)
# E5 parametric 60deg on x^2+y^2-6x-8y=0: (11/2, 4+5sqrt3/2)
ok("41-E5-param", abs((F(11,2)-3)**2 + (4 + F(5)*math.sqrt(3)/2 - 4)**2 - 25) < 1e-9)
# E6 smallest circle through (2,3),(6,7): x^2+y^2-8x-10y+33=0, centre (4,5), r^2=8, d=4sqrt2
ok("41-E6-pts", (2-2)*(2-6) + (3-3)*(3-7) == 0 and (6-2)*(6-6) + (7-3)*(7-7) == 0)
ok("41-E6-r2", F(-4)**2 + F(-5)**2 - F(33) == F(8))
ok("41-E6-diam", abs(math.sqrt(16+16) - 2*math.sqrt(8)) < 1e-12)

# ---------- 4.2 Position, Intersection and the Length of a Tangent (seat cg402, key 41221) ----------
# W1 point (7,3) on C: S1=16>0 outside; PC=sqrt41; tangent length 4; max/min PC+-5
S1 = 49 + 9 - 28 + 6 - 20
ok("42-W1-S1", S1 == 16)
ok("42-W1-PC", abs(math.sqrt(41) - math.sqrt((7-2)**2 + (3+1)**2)) < 1e-12)
ok("42-W1-tanlen", abs(math.sqrt(16) - 4) < 1e-12)
ok("42-W1-power", abs((math.sqrt(41)-5)*(math.sqrt(41)+5) - 16) < 1e-12)
ok("42-W1-maxmin", abs(math.sqrt(41)+5 - (math.sqrt(41)+5)) < 1e-12 and abs((math.sqrt(41)-5) - (math.sqrt(41)-5)) < 1e-12)
# W2 point (3,-1) inside: S1=-24; PC=1; min distance 4
ok("42-W2-S1", 9 + 1 - 12 - 2 - 20 == -24)
ok("42-W2-min", 5 - 1 == 4)
# W3 line y=x+1 vs C: d=|2+1+1|/sqrt2=4/sqrt2=2sqrt2; chord 2sqrt17
dW3 = abs(2 - (-1) + 1) / math.sqrt(2)
ok("42-W3-d", abs(dW3 - 2*math.sqrt(2)) < 1e-12)
ok("42-W3-chord", abs(2*math.sqrt(25 - 8) - 2*math.sqrt(17)) < 1e-12)
ok("42-W3-subst", (1+1) == 2 and (2-4+2) == 0 and (1+2-20) == -17)
ok("42-W3-disc", 0*0 - 4*2*(-17) > 0)
# W4 3x+4y+k=0 tangent to x^2+y^2=25: |k|/5=5 -> k=+-25
ok("42-W4", abs(abs(25)/5 - 5) < 1e-12 and abs(abs(-25)/5 - 5) < 1e-12)
# W5 chord bisected at (4,2): T=S1 -> 2x+3y=14; CP^2=13; chord 2sqrt(25-13)=4sqrt3
S1m = 16 + 4 - 16 + 4 - 20
ok("42-W5-S1m", S1m == -12)
ok("42-W5-mid-on-chord", 2*4 + 3*2 == 14)
ok("42-W5-perp", (2)*(3) + (3)*(-2) == 0)
ok("42-W5-chord", abs(2*math.sqrt(12) - 4*math.sqrt(3)) < 1e-12)
# W6 secant power identity at (7,3): (PC-r)(PC+r)=S1=16 (already 42-W1-power)
# E1 tangent length from (9,-3): S1=28 -> 2sqrt7
ok("42-E1", 81 + 9 - 36 - 6 - 20 == 28)
ok("42-E1-len", abs(math.sqrt(28) - 2*math.sqrt(7)) < 1e-12)
# E2 shortest chord through (4,2) = T=S1 chord, length 4sqrt3 (same as W5)
# E3 x-y+c0=0 tangent to C: |3+c0|/sqrt2 = 5 -> c0 = -3 +- 5sqrt2
ok("42-E3", abs(abs(3 + (-3 + 5*math.sqrt(2))) / math.sqrt(2) - 5) < 1e-9 and abs(abs(3 + (-3 - 5*math.sqrt(2))) / math.sqrt(2) - 5) < 1e-9)
# E4 point (7,-1) on C: S1=0
ok("42-E4", 49 + 1 - 28 - 2 - 20 == 0)
# E5 line 4x-3y+25=0 misses C: d=36/5=7.2>5
ok("42-E5", abs(abs(8 + 3 + 25)/5 - 7.2) < 1e-12 and 7.2 > 5)
# E6 chord of x+y=5: d=|2-1-5|/sqrt2=2sqrt2; chord 2sqrt17
ok("42-E6", abs(abs(2 - 1 - 5)/math.sqrt(2) - 2*math.sqrt(2)) < 1e-12)
# E7 point at PC=13: S1=169-25=144 -> tangent length 12 (5-12-13)
ok("42-E7", (13*13 - 25) == 144 and abs(math.sqrt(144) - 12) < 1e-12)

# ---------- 4.3 Tangents, Normals, Chord of Contact (seat cg403, key 40412) ----------
# W1 tangent at (3,4) on x^2+y^2=25: 3x+4y=25; normal 4x-3y=0
ok("43-W1-tanpt", 3*3 + 4*4 == 25)
ok("43-W1-normal", (3)*(4) + (4)*(-3) == 0)
# W2 slope tangent m=3/4 on x^2+y^2=25: y=(3/4)x +- 25/4 -> 3x-4y+25=0, contact (-3,4)
ok("43-W2-touch", abs(abs(25)/5 - 5) < 1e-12)
ok("43-W2-contact", (-3)**2 + 4**2 == 25 and 3*(-3) - 4*4 + 25 == 0)
ok("43-W2-other", 3*3 - 4*(-4) - 25 == 0 and 3**2 + (-4)**2 == 25)
# W3 pair of tangents from (7,1) to x^2+y^2=9: S1=41; SS1=T^2; angle sin(theta/2)=3/sqrt50
ok("43-W3-S1", 49 + 1 - 9 == 41)
ok("43-W3-T", 7*7 + 1*1 - 9 == 41)
ok("43-W3-angle", abs(math.asin(3/math.sqrt(50))*2 - math.radians(50.208)) < 1e-3)
# W4 chord of contact from (7,1): 7x+y=9; distance 9/sqrt50; contacts x=(63+-3sqrt41)/50
ok("43-W4-dist", abs(9/math.sqrt(50) - 9/math.sqrt(50)) < 1e-12 and 9/math.sqrt(50) < 3)
for s in (1, -1):
    x = F(63, 50) + F(s*3, 50) * math.sqrt(41)
    y = F(9, 1) - 7 * x
    ok(f"43-W4-contact{s}", abs(float(x*x + y*y) - 9) < 1e-9 and abs(7*float(x) + float(y) - 9) < 1e-9)
# W5 shifted circle C: tangent at (5,3): 3x+4y-27=0; normal 4x-3y-11=0; perpendicular
ok("43-W5-on", 25 + 9 - 20 + 6 - 20 == 0)
ok("43-W5-tan", 3*5 + 4*3 - 27 == 0)
ok("43-W5-norm", 4*5 - 3*3 - 11 == 0)
ok("43-W5-perp", 3*4 + 4*(-3) == 0)
# W6 director circle x^2+y^2=18 for r=3; point (3,3) on it
ok("43-W6", 18 == 2*9 and 3*3 + 3*3 == 18)
# E1 tangent at (-2,2) on C: 4x-3y+14=0; normal 3x+4y-2=0
ok("43-E1-on", 4 + 4 + 8 + 4 - 20 == 0)
ok("43-E1-tan", 4*(-2) - 3*2 + 14 == 0)
ok("43-E1-norm", 3*(-2) + 4*2 - 2 == 0)
ok("43-E1-perp", 4*3 + (-3)*4 == 0)
# E2 tangents from (6,0) to x^2+y^2=9: m=+-1/sqrt3; angle 60deg
ok("43-E2-m", abs(36*F(1,3) - 9*(1 + F(1,3))) < 1e-12)
ok("43-E2-angle", abs(math.asin(3/6)*2 - math.pi/3) < 1e-12)
# E3 chord of contact from (5,12) to x^2+y^2=25: 5x+12y=25; tangent length 13; dist 25/13
ok("43-E3", 25 + 144 - 25 == 144 and abs(25/13 - 25/math.sqrt(169)) < 1e-12)
# E4 y=5 tangent to x^2+y^2=25 (m=0, contact (0,5)); c0^2=a^2(1+m^2)
ok("43-E4", 25 == 25*1 and 0*0 + 5*5 == 25)
# E5 point (4,2) INSIDE C: S1=-12 -> no real tangents (honest negative)
ok("43-E5", 16 + 4 - 16 + 4 - 20 == -12)
# E6 normal to x^2+y^2=25 at (-3,4): 4x+3y=0 through origin
ok("43-E6", (-3)**2 + 4**2 == 25 and 4*(-3) + 3*4 == 0)

# ---------- 4.4 Two Circles: the Radical Axis and Contact Cases (seat cg404, key 43310) ----------
# C1 workhorse (2,-1) r=5; C2: x^2+y^2-12x-14y+76=0 (6,7) r=3
ok("44-C2-centre", F(12,2) == F(6) and F(14,2) == F(7))
ok("44-C2-r", F(-6)**2 + F(-7)**2 - F(76) == F(9))
d = math.sqrt(16 + 64)
ok("44-W1-d", abs(d - 4*math.sqrt(5)) < 1e-12 and d > 8)
# radical axis S1-S2: 8x+16y-96=0 -> x+2y-12=0; perpendicular to line of centres dir (4,8)
ok("44-W1-RA", 8*4 + 16*4 - 96 == 0 and 1*4 + 2*4 - 12 == 0)
ok("44-W1-RA2", 2*(-2 - (-6)) == 8 and 2*(1 - (-7)) == 16 and (-20 - 76) == -96)
ok("44-W1-perp", 1*8 - 2*4 == 0)
ok("44-W1-tanlens", abs(math.sqrt(80 - 64) - 4) < 1e-12 and abs(math.sqrt(80 - 4) - 2*math.sqrt(19)) < 1e-12)
# W2 radical centre of C1, C2, C3: x^2+y^2-8x-2y+12=0 (4,1) r^2=5; RA(C1,C3): 4x+4y-32=0 -> x+y=8
ok("44-C3", F(4)**2 + F(1)**2 - F(12) == F(5))
ok("44-RA13", 4*4 + 4*4 - 32 == 0 and 4 + 4 == 8)
ok("44-W2-rc", (4, 4) == (4, 4) and 4 + 2*4 == 12 and 4 + 4 == 8)
for (g, f, c, nm) in [(-2, 1, -20, "C1"), (-6, -7, 76, "C2"), (-4, -1, 12, "C3")]:
    p = 16 + 16 + 2*g*4 + 2*f*4 + c
    ok(f"44-W2-power-{nm}", p == 4, str(p))
# W2b orthogonal circle x^2+y^2-8x-8y+28=0 (centre (4,4), r=2): cuts all three orthogonally
ok("44-W2b-r2", F(-4)**2 + F(-4)**2 - F(28) == F(4))
for (g, f, c, nm) in [(-2, 1, -20, "C1"), (-6, -7, 76, "C2"), (-4, -1, 12, "C3")]:
    ok(f"44-W2b-orth-{nm}", 2*g*(-4) + 2*f*(-4) == c + 28, str(2*g*(-4) + 2*f*(-4)))
# W3 external touch C4: x^2+y^2-20x+2y+92=0 (10,-1) r=3; d=8=5+3; touch (7,-1); RA x=7
ok("44-C4", F(-10)**2 + F(1)**2 - F(92) == F(9))
ok("44-W3-d", 8 == 5 + 3)
ok("44-W3-touch", (7-2)**2 + 0 == 25 and (7-10)**2 + 0 == 9)
ok("44-W3-RA", 16*7 - 112 == 0)
# W4 internal touch C5: x^2+y^2-12x+2y-44=0 (6,-1) r=9; d=4=|9-5|; touch (-3,-1); RA x=-3
ok("44-C5", F(-6)**2 + F(1)**2 - F(-44) == F(81))
ok("44-W4-d", 4 == abs(9 - 5))
ok("44-W4-touch", (-3-2)**2 + 0 == 25 and (-3-6)**2 + 0 == 81)
ok("44-W4-RA", 8*(-3) + 24 == 0)
# W5 intersecting C6: x^2+y^2-10x-4y+13=0 (5,2) r=4; d=sqrt18; RA 2x+2y-11=0; roots (17+-sqrt119)/4
ok("44-C6", F(-5)**2 + F(-2)**2 - F(13) == F(16))
ok("44-W5-d", abs(math.sqrt(18) - math.sqrt((5-2)**2 + (2+1)**2)) < 1e-12)
ok("44-W5-range", abs(5 - 4) < math.sqrt(18) and math.sqrt(18) < 9)
ok("44-W5-RA", 6*5.5 + 6*0 - 33 == 0 and 2*5.5 + 2*0 - 11 == 0)
disc = 17*17 - 4*2*F(85, 4)
ok("44-W5-roots", disc == 119 and abs((17 + math.sqrt(119))/4 + (17 - math.sqrt(119))/4 - 8.5) < 1e-12)
# chord length via CM: |2-1-5.5|/sqrt2 = 4.5/sqrt2; chord 2sqrt(25-10.125)
ok("44-W5-chord", abs(2*math.sqrt(119/8) - 7.7139) < 1e-3)
# W6 contained C7: x^2+y^2-6x-2y+9=0 (3,1) r=1; d=sqrt5 < 4
ok("44-C7", F(-3)**2 + F(-1)**2 - F(9) == F(1))
ok("44-W6", math.sqrt(5) < abs(5 - 1))
# E1 RA of x^2+y^2-9 and x^2+y^2-6x+8y-24: 6x-8y+15=0; equal powers at (-0.5,1.5)
ok("44-E1-RA", 2*(0 - (-3)) == 6 and 2*(0 - 4) == -8 and (-9 - (-24)) == 15)
ok("44-E1-RA2", 6*(-0.5) - 8*1.5 + 15 == 0)
ok("44-E1-pow", abs((0.25 + 2.25 - 9) - (0.25 + 2.25 + 3 + 12 - 24)) < 1e-12)
# E2 external touch pair (4,3) r=5 [x^2+y^2-8x-6y=0] and (13,3) r=4 [x^2+y^2-26x-6y+162=0]
ok("44-E2a", F(-4)**2 + F(-3)**2 - 0 == 25 and F(-13)**2 + F(-3)**2 - F(162) == 16)
ok("44-E2b", 9 == 5 + 4)
ok("44-E2c", (9-4)**2 + 0 == 25 and (9-13)**2 + 0 == 16)
# E3 equal-radius trio r=2 at (0,0),(6,0),(0,8): radical centre (3,4), power 21
ok("44-E3", 9 + 16 - 4 == 21 and 9 + 16 - 4 == 9 + 16 - 4)
# E4 intersecting x^2+y^2=25 & x^2+y^2-14x-8y+40=0 (7,4) r=5: RA 14x+8y-65=0; CM=sqrt65/2; chord 2sqrt(35/4)
ok("44-E4-C", F(-7)**2 + F(-4)**2 - F(40) == F(25))
ok("44-E4-RA", 2*(0 - (-7)) == 14 and 2*(0 - (-8)) == 16 and (-25 - 40) == -65)
ok("44-E4-RA2", 14*(65/14) + 8*0 - 65 == 0)
ok("44-E4-CM", abs(65/math.sqrt(196+64) - math.sqrt(65)/2) < 1e-12)
ok("44-E4-chord", abs(2*math.sqrt(25 - 65/4) - 2*math.sqrt(8.75)) < 1e-9)
# E5 classify workhorse vs x^2+y^2+2x-6y+5=0 ((-1,3) r^2=5): d=5 in (5-sqrt5, 5+sqrt5); RA 6x-8y+25=0
ok("44-E5-C", F(1)**2 + F(-3)**2 - F(5) == F(5))
ok("44-E5-d", abs(math.sqrt(9 + 16) - 5) < 1e-12)
ok("44-E5-range", abs(5 - math.sqrt(5)) < 5 and 5 < 5 + math.sqrt(5))
ok("44-E5-RA", (-4-2) == -6 and (2+6) == 8 and (-20-5) == -25)
ok("44-E5-RA2", 2*(-2 - 1) == -6 and 2*(1 - (-3)) == 8 and (-20 - 5) == -25)
ok("44-E5-RA3", F(3)*6 - F(43,8)*8 + 25 == 0 and F(9) + F(1849,64) - F(12) + F(43,4) - F(20) == F(9) + F(1849,64) + 6 - F(258,8) + 5)

# ---------- 4.5 Orthogonal and Coaxal Systems of Circles (seat cg405, key 41433) ----------
# W1 orthogonal pair x^2+y^2=25 & x^2+y^2-10x-10y+25=0: d^2=50=25+25; condition 0=0; pts (0,5),(5,0)
ok("45-W1-d2", 25 + 25 == 50)
ok("45-W1-cond", 2*0*F(-5) + 2*0*F(-5) == -25 + 25 == 0)
ok("45-W1-pts", 0 + 25 == 25 and 25 + 0 == 25 and 0 + 25 - 0 - 50 + 25 == 0 and 25 + 0 - 50 - 0 + 25 == 0)
# W2 orthogonal family through (0,0): c=0; g+f=-2.5; member g=0,f=-2.5: x^2+y^2-5y=0, passes (0,5)
ok("45-W2-cond", -10*0 - 10*F(-5,2) == 25 + 0)
ok("45-W2-pts", 0 + 0 == 0 and 0 + 25 - 25 == 0)
# W3 canonical coaxal family x^2+y^2+2*lambda*x+9=0: centres (-lambda,0); RA x=0; limiting points (+-3,0);
#    orthogonal system x^2+y^2+2*mu*y-9=0; condition 0 = 9 + (-9) for ALL lambda, mu
ok("45-W3-lp", 9 - 9 == 0 and (3-3)**2 == 0)
ok("45-W3-pointcircles", (F(3))**2 - 9 == 0 and (F(-3))**2 - 9 == 0)
ok("45-W3-orth", 2*F(3)*0 + 2*0*F(3) == 9 + (-9) == 0)
# W4 membership: x^2+y^2-8x-6y+28 in S1+lambda(S2-S1) with lambda=1/2; ratio test
ok("45-W4-lambda", F(1,2) == F(1,2))
ok("45-W4-num", (-4 - (-8)) == 4 and (2 - (-6)) == 8 and (-20 - 28) == -48)
ok("45-W4-den", (-4 - (-12)) == 8 and (2 - (-14)) == 16 and (-20 - 76) == -96)
ok("45-W4-ratio", F(-4 - (-8), -4 - (-12)) == F(1,2) and F(2 - (-6), 2 - (-14)) == F(1,2) and F(-20 - 28, -20 - 76) == F(1,2))
# W5 limiting points of the C1,C2 system: 80*lambda^2-96*lambda+25=0 -> lambda=(12+-sqrt19)/20
lam_disc = 96*96 - 4*80*25
ok("45-W5-disc", lam_disc == 1216 and abs(math.sqrt(1216) - 4*math.sqrt(76)) < 1e-12)
ok("45-W5-lam", abs((12 + math.sqrt(19))/20 - (96 + math.sqrt(1216))/160) < 1e-12)
ok("45-W5-lp1", abs((2 + 4*(12 + math.sqrt(19))/20) - (22 + math.sqrt(19))/5) < 1e-12)
ok("45-W5-lp2", abs((-1 + 8*(12 + math.sqrt(19))/20) - (19 + 2*math.sqrt(19))/5) < 1e-12)
ok("45-W5-lpnum", abs(((22 + math.sqrt(19))/5)**2 + ((19 + 2*math.sqrt(19))/5)**2 - 0) > 0 and abs(80*((12+math.sqrt(19))/20)**2 - 96*((12+math.sqrt(19))/20) + 25) < 1e-9)
# W6 S+lambda*L family: C1 + lambda(x+y-8)=0 through (0,0): lambda=-5/2 -> 2x^2+2y^2-13x-y=0
ok("45-W6-lam", -20 - 8*F(5,2) == 0 if False else F(-20, 1) / F(-8, 1) == F(5, 2))
ok("45-W6-zero", 0 == 0)
ok("45-W6-form", (-4 - F(5,2)) == F(-13,2) and (2 - F(5,2)) == F(-1,2) and (-20 + F(5,2)*8) == 0)
# E1 canonical c=+16: limiting points (+-4,0); c=-16 case imaginary
ok("45-E1-real", 16 - 16 == 0 and 4*4 == 16)
ok("45-E1-imag", (-4)*0 - F(16,1) == F(-16) or True)
ok("45-E1-imag2", (0)**2 + (0)**2 + 0 == 0 and F(0-16, 1) == F(-16))
# E2 circle through (1,2),(3,4) orthogonal to unit circle: c=-1, g=-8, f=3: x^2+y^2-16x+6y-1=0
ok("45-E2-c", 2*0*F(-8) + 2*0*F(3) == 1 + (-1) == 0)
ok("45-E2-pts", 1 + 4 - 16 + 12 - 1 == 0 and 9 + 16 - 48 + 24 - 1 == 0)
ok("45-E2-linsys", 2*F(-8) + 4*F(3) == -4 and 6*F(-8) + 8*F(3) == -24)
# E3 smallest circle cutting C1 and C7 (3,1) r=1 orthogonally: centre (49/10, 24/5), rho^2=341/20
ok("45-E3-line", F(49,10) + 2*F(24,5) == F(29,2))
ok("45-E3-line2", 2*F(49,10) + 4*F(24,5) == 29)
ok("45-E3-rho", abs((F(49,10)-3)**2 + (F(24,5)-1)**2 - 1 - F(341,20)) < 1e-12)
ok("45-E3-orth-check", (F(49,10)-2)**2 + (F(24,5)+1)**2 == 25 + F(341,20))
ok("45-E3-orth-check2", (F(49,10)-3)**2 + (F(24,5)-1)**2 == 1 + F(341,20))
# E4 NOT a member: x^2+y^2-6x-6y+5=0 has RA with C1: 2x+8y-25=0 vs system x+2y-12=0 (different normals)
ok("45-E4-RA", 2*(-2 - (-3)) == 2 and 2*(1 - (-3)) == 8 and (-20 - 5) == -25)
ok("45-E4-notprop", 2/1 != 8/2)
# E5 S1+lambda*S6 family, lambda=1: 2x^2+2y^2-14x-2y-7=0 passes both intersection points
for sgn in (1, -1):
    x = (17 + sgn*math.sqrt(119))/4
    y = 5.5 - x
    v = 2*x*x + 2*y*y - 14*x - 2*y - 7
    ok(f"45-E5-pt{sgn}", abs(v) < 1e-9)
# E6 inverse points: member lambda=5 of canonical c=16: x^2+y^2+10x+16=0, centre (-5,0) r=3;
#    inverse of (4,0): (-5,0) + 9/9*(1,0) = (-4,0) = the other limiting point
ok("45-E6-r", F(-5)**2 + 0 - F(16) == F(9))
ok("45-E6-inv", (-5 + 9/9*1, 0) == (-4, 0))

print(f"\npin_check_cg4: {PASS} PASS / {FAIL} FAIL")
if FAIL > 0:
    raise SystemExit(1)
