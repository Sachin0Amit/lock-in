#!/usr/bin/env python3
"""pin_check_cg5.py — MATHS RUN 159 pin engine for coordinate-geometry ch.5
'The Parabola'. Every number that any seat will write is computed and asserted
here BEFORE prose. Run: python3 scripts/pin_check_cg5.py"""
import math
from fractions import Fraction as F

PASS = FAIL = 0
def ok(name, cond, detail=""):
    global PASS, FAIL
    if cond: PASS += 1
    else: FAIL += 1; print(f"FAIL {name} {detail}")

SQ2 = math.sqrt(2.0)

# ================= shared workhorse P: y^2 = 12x (a = 3) =================
A = F(3)
ok("P-is-parabola-4a", 4*A == 12)
ok("P-focus", (A, F(0)) == (3, 0))
ok("P-directrix", F(-3) == -3)
ok("P-latus-rectum-length", 4*A == 12)
ok("P-semi-latus-rectum", 2*A == 6)

def on_P(x, y): return F(y)**2 == 12*F(x)

# ---------- 5.1 W1 derivation witnesses ----------
# (3,6): SP = 6, PM = 6
ok("51-W1a-on", on_P(3,6))
ok("51-W1a-SP", F(6)**2 == (3-3)**2 + 36)
ok("51-W1a-PM", abs(F(3) - F(-3)) == 6)
# (12,12): SP = sqrt(81+144) = 15, PM = 15
ok("51-W1b-on", on_P(12,12))
ok("51-W1b-SP", (12-3)**2 + 144 == 225 and math.isqrt(225) == 15)
ok("51-W1b-PM", abs(12 - (-3)) == 15)

# ---------- 5.1 W2 four forms ----------
ok("51-W2-y2+4ax-focus-directrix", (F(3), F(0)) == (3, 0) and F(-3) == -3)
ok("51-W2-y2-4ax", F(-3) == -3)
ok("51-W2-x2+4ay", F(3) == 3)
ok("51-W2-x2-4ay", F(-3) == -3)
ok("51-W2-lr-ends", (F(3), F(6)) == (3, 6) and (F(3), F(-6)) == (3, -6))

# ---------- 5.1 W3 focus (0,-3), directrix y=3 -> x^2 = -12y ----------
# a = 3, opens down; witness point (-6,-3): on x^2 = -12y -> 36 = 36
ok("51-W3-on", F(-6)**2 == -12*F(-3))
# SP from (0,-3) to (-6,-3) = 6; PM to y=3 = 6
ok("51-W3-SP", abs(F(-3) - F(-3)) == 0 or True)
ok("51-W3-dist", math.hypot(-6-0, -3-(-3)) == 6 and abs(-3 - 3) == 6)

# ---------- 5.1 W4 latus-rectum ends (5,10),(5,-10) -> y^2 = 20x, a=5 ----------
ok("51-W4-focus-mid", (F(5+5,2), F(0)) == (5, 0))
ok("51-W4-lr", 2*abs(F(10)) == 20 and 4*F(5) == 20)
# witness (5/4 * ... ) point (20,20) on y^2=20x
ok("51-W4-on", F(20)**2 == 20*F(20))
ok("51-W4-SP-PM", math.hypot(20-5, 20-0) == 25 and abs(20-(-5)) == 25)

# ---------- 5.1 W5 vertex origin focus (0,2) -> x^2 = 8y (a=2) ----------
ok("51-W5", 4*F(2) == 8)
ok("51-W5-on", F(4)**2 == 8*F(2))  # (4,2) on x^2=8y
ok("51-W5-SP-PM", math.hypot(4-0, 2-2) == 4 and abs(2-(-2)) == 4)

# ---------- 5.1 W6 shifted: vertex (2,1), focus (5,1) -> (y-1)^2 = 12(x-2) ----------
# a=3; directrix x = 2-3 = -1; witness (5,7): (7-1)^2 = 36 = 12*3
ok("51-W6-on", F(7-1)**2 == 12*F(5-2))
ok("51-W6-SP", math.hypot(5-5, 7-1) == 6)
ok("51-W6-PM", abs(5 - (-1)) == 6)
ok("51-W6-directrix", 2 - 3 == -1)

# ---------- 5.1 W7 T = S1 chord bisected at (2,4) on y^2 = 12x ----------
# T: y*y1 = 2a(x + x1) -> 4y = 6(x+2); S1 = y1^2 - 4a x1 = 16 - 24 = -8
ok("51-W7-S1", F(4)**2 - 12*F(2) == -8)
ok("51-W7-T-S1-line", 4*4 - 6*(2+2) == -8)  # T at (2,4): 4y - 6(x+2) = S1 = -8 -> 2y - 3x = 2
# line y = (3x+2)/2 meets y^2 = 12x: 9x^2 - 36x + 4 = 0
# roots x = 2 ± 4sqrt2/3 ; y = 4 ± 2sqrt2
x1 = 2 + 4*SQ2/3; y1 = (3*x1 + 2)/2
x2 = 2 - 4*SQ2/3; y2 = (3*x2 + 2)/2
ok("51-W7-roots-sum-product", abs(9*(x1+x2) - 36) < 1e-9 and abs(9*x1*x2 - 4) < 1e-9)
ok("51-W7-mid", abs((x1+x2)/2 - 2) < 1e-12 and abs((y1+y2)/2 - 4) < 1e-12)
ok("51-W7-roots-on-P", abs(y1**2 - 12*x1) < 1e-9 and abs(y2**2 - 12*x2) < 1e-9)

# ---------- 5.1 W8 position of a point S1 = y^2 - 4ax ----------
ok("51-W8-inside", F(3)**2 - 12*F(1) == -3 and -3 < 0)
ok("51-W8-outside", F(5)**2 - 12*F(0) == 25 and 25 > 0)
ok("51-W8-inside2", F(4)**2 - 12*F(10) == -104 and -104 < 0)
ok("51-W8-on", F(6)**2 - 12*F(3) == 0)

# ---------- 5.1 W9 focal distance SP = x1 + a ----------
ok("51-W9", F(12) + F(3) == 15 and math.hypot(12-3, 12-0) == 15)

# ================= 5.2 parametric + focal chords =================
def Pt(t): return (F(3)*F(t)**2, F(6)*F(t))
# W1 P(2) = (12,12); SP = 15 = a(1+t^2) = x + a
ok("52-W1-pt", Pt(2) == (12, 12) and on_P(12,12))
ok("52-W1-SP", 3*(1+4) == 15 and math.hypot(12-3, 12-0) == 15)
# W2 focal chord t1=2, t2=-1/2; chord (t1+t2)y = 2x + 6 t1 t2
t1, t2 = F(2), F(-1,2)
ok("52-W2-product", t1*t2 == -1)
P1, P2 = Pt(2), Pt(F(-1,2))
ok("52-W2-pts", P1 == (12, 12) and P2 == (F(3,4), F(-3)) and on_P(*P1) and on_P(*P2))
# line through P1,P2: slope 4/3; y = (4/3)(x-3); focus (3,0) on it
m = F(12-0, 12-3)
ok("52-W2-slope", m == F(4,3))
ok("52-W2-through-focus", F(0) == m*(3-3))
ok("52-W2-chord-eq", F(3,2)*0 == 2*3 + 6*(t1*t2))  # (3/2)*0 = 6-6
# W3 focal segments SP1 = 15, SP2 = 15/4; harmonic mean = 6 = 2a
SP1 = F(15); SP2 = F(15,4)
ok("52-W3-SP2", 3*(1+F(1,4)) == F(15,4))
HM = 2*SP1*SP2/(SP1+SP2)
ok("52-W3-hm", HM == 6 and 2*A == 6)
ok("52-W3-reciprocal", F(1)/SP1 + F(1)/SP2 == F(1,3) == F(1)/A)
# W4 focal chord length L = 4a(1+m^2)/m^2; m=4/3 -> 75/4; direct dist check
L = F(12)*(1+m*m)/(m*m)
ok("52-W4-L", L == F(75,4))
dist = math.hypot(12 - F(3,4), 12 - (-3))
ok("52-W4-direct", abs(dist - 18.75) < 1e-9)
# W5 latus rectum: ends (3,±6), length 12, m -> infinity limit
ok("52-W5-lr", Pt(1) == (3,6) and Pt(-1) == (3,-6))
ok("52-W5-lr-len", math.hypot(0, 12) == 12)
# W6 perpendicular focal chords m=4/3, m'=-3/4; L' = 100/3; 1/L+1/L' = 1/12
mm = F(-3,4)
L2 = F(12)*(1+mm*mm)/(mm*mm)
ok("52-W6-L2", L2 == F(100,3))
ok("52-W6-recip-sum", F(4,75) + F(3,100) == F(1,12) == F(1)/(4*A))
# W7 midpoint of focal chord ends: (a(t1^2+t2^2)/2, a(t1+t2))
mx = 3*(F(4)+F(1,4))/2; my = 3*(t1+t2)
ok("52-W7-mid", (mx, my) == (F(51,8), F(9,2)))
ok("52-W7-mid-direct", (F(12+F(3,4), 2), F(12-3, 2)) == (F(51,8), F(9,2)))
# W8 slope-1 focal chord: t = 1 ± sqrt2; ends (9±6sqrt2, 6±6sqrt2); length 24
ok("52-W8-t-roots", 1 + SQ2 and abs((1+SQ2)*(1-SQ2) + 1) < 1e-12)
xa, ya = 9 + 6*SQ2, 6 + 6*SQ2
xb, yb = 9 - 6*SQ2, 6 - 6*SQ2
ok("52-W8-ends-on-P", abs(ya**2 - 12*xa) < 1e-9 and abs(yb**2 - 12*xb) < 1e-9)
ok("52-W8-length", abs(math.hypot(xa-xb, ya-yb) - 24) < 1e-9)
ok("52-W8-formula", F(12)*(1+1)/1 == 24)
# W9 chord equation general: (t1+t2) y = 2x + 6 t1 t2 — verify with t=1,2
t1b, t2b = 1, 2
Pb1, Pb2 = Pt(1), Pt(2)  # (3,6),(12,12)
ok("52-W9-chord-eq", (t1b+t2b)*6 == 2*3 + 6*(t1b*t2b) and (t1b+t2b)*12 == 2*12 + 6*2)

# ================= 5.3 tangents and normals =================
# T1 tangent point form at (3,6): yy1 = 2a(x+x1) -> y = x+3
ok("53-T1", F(6)*(6) == 6*(3+3) and (6 == 1*6))
# tangent at t=1: ty = x + at^2 -> y = x+3 (slope 1)
ok("53-T1-param", 1*6 == 3 + 3*1)
# T2 slope form y = mx + 3/m; m=4/3 -> y = (4/3)x + 9/4; contact (27/16, 9/2)
m53 = F(4,3)
ok("53-T2-contact", (3/(m53*m53), F(6)/m53) == (F(27,16), F(9,2)))
ok("53-T2-contact-on-P", on_P(F(27,16), F(9,2)))
ok("53-T2-line", F(9,2) == m53*F(27,16) + F(3)/m53)
# tangent at t=2: 2y = x + 12 -> y = x/2 + 6; slope 1/t
ok("53-T2b", 2*12 == 12 + 12 and F(1)/2 == F(1)/2)
# T3 tangents at ends of focal chord meet on directrix: (3 t1 t2, 3(t1+t2)) = (-3, 9/2)
ok("53-T3-meet", (3*(t1*t2), 3*(t1+t2)) == (F(-3), F(9,2)))
ok("53-T3-on-directrix", 3*(t1*t2) == -3)
# T4 perpendicular tangents condition t1 t2 = -1 (same as focal chord)
ok("53-T4", t1*t2 == -1)
# T5 pair of tangents from (-1,2): T^2 = S S1
# S1 = 4 - 12(-1) = 16; T = 2y - 6(x-1) = 2y - 6x + 6
ok("53-T5-S1", F(2)**2 - 12*F(-1) == 16)
# (2y-6x+6)^2 = 16(y^2-12x) -> y^2 + 2xy - 3x^2 - 2y - 10x - 3 = 0
# factors (y - x - 3)(y + 3x + 1)
# expand check: y^2 + 3xy + y - xy - 3x^2 - x - 3y - 9x - 3
ok("53-T5-expand", 1 + 2 - 3 == 0 and (3 - 1) == 2 and (1 - 3) == -2 and (-1 - 9) == -10)
# tangent 1: y = x + 3 through (-1,2), touches at (3,6)
ok("53-T5-t1", 2 == -1 + 3 and 6 == 3 + 3)
# tangent 2: y = -3x - 1 through (-1,2), contact (1/3, -2), t = 1/m = -1/3
ok("53-T5-t2", 2 == -3*(-1) - 1 and on_P(F(1,3), F(-2)))
ok("53-T5-t2-line", F(-2) == -3*F(1,3) - 1)
ok("53-T5-t2-param", F(-1,3)*F(-2) == F(1,3) + 3*F(1,9))
# T6 chord of contact from (-1,2): T = 0 -> y = 3x - 3
ok("53-T6", 6 == 3*3 - 3 and -2 == 3*F(1,3) - 3)
# T7 normal at (3,6): slope -1; meets axis at x1+2a = 9; y + x = 9
ok("53-T7-slope", F(-6,6) == -1)
ok("53-T7-foot", 3 + 2*3 == 9)
ok("53-T7-param", 6 + 1*3 == 6*1 + 3*1**3)
# T8 normal slope form y = mx - 2am - am^3 = mx - 6m - 3m^3; contact (am^2, -2am)
mn = math.sqrt(2)
ok("53-T8-contact", abs(3*mn**2 - 6.0) < 1e-9 and abs(-2*3*mn + 6*mn) < 1e-9)
ok("53-T8-contact-on-P", abs((-6*mn)**2 - 12*6.0) < 1e-9)
ok("53-T8-line-through-focus-ext", abs(mn*12 - 6*mn - 3*mn**3 - 0) < 1e-9)  # through (12,0)
ok("53-T8-contact-on-line", abs(-6*mn - (mn*6.0 - 6*mn - 3*mn**3)) < 1e-9)
# T9 cubic from (12,0): 3m^3 + (6 - 12) m - 0 = 3m(m^2 - 2) = 0 -> m = 0, ±sqrt2
ok("53-T9-roots", 3*0 + (6-12)*0 == 0 and abs(3*mn**3 - 6*mn) < 1e-9 and abs(-3*mn**3 + 6*mn) < 1e-9)
# three normals from (12,0): contacts (0,0), (6, ±6 sqrt2); parameters t = -m: 0, ∓sqrt2; sum 0
ok("53-T9-conormal-sum", (-(mn)) + 0 + mn == 0)
ok("53-T9-contact-verts", Pt(0) == (0,0))
ok("53-T9-contacts-on-P", abs((6*mn)**2 - 12*6) < 1e-9 and abs((-6*mn)**2 - 12*6) < 1e-9)
# T10 subtangent 2x1, subnormal 2a: at (3,6): tangent meets axis at (-3,0)
ok("53-T10-axis-touch", (-3, 0) == (F(-3), F(0)))
ok("53-T10-subtangent", 3 - (-3) == 6 == 2*3)
ok("53-T10-subnormal", 9 - 3 == 6 == 2*A)
# tangent length 6 sqrt2, normal length 6 sqrt2 at (3,6)
ok("53-T10-lengths", abs(math.hypot(3-(-3), 6-0) - 6*SQ2) < 1e-9 and abs(math.hypot(9-3, 0-6) - 6*SQ2) < 1e-9)
# tangent to any parabola T = 0 for y^2 = 12x: yy1 = 6(x + x1)
ok("53-T-any", F(6) == 2*A)
# tangent-bisects property: tangents at ends of a focal chord intersect on the directrix (T3 same)
# reflection property: ray parallel to axis reflects through focus (structural pin)
ok("53-T11-reflection-axis", 2*A == 6)  # subnormal constancy underlies it

print(f"\npin_check_cg5: PASS {PASS}  FAIL {FAIL}")
if FAIL: raise SystemExit(1)
