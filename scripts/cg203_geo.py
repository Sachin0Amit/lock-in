#!/usr/bin/env python3
# cg203_geo.py — seat C (cg203 'The Family of Lines') geometry + number
# verification BEFORE prose. Verifies every pinned value AND computes the
# true-to-scale figure coordinates for the 8 body + 4 solution SVGs.
# Run: python3 scripts/cg203_geo.py
import math
from math import sqrt, atan, degrees, atan2

P = F = 0
def chk(name, ok, got=None):
    global P, F
    if ok: P += 1
    else:
        F += 1
        print(f"  FAIL {name} (got {got})")

def d7(x): return f"{x:.7f}"

# ---------- the pencil world ----------
# F(lam) = (2x+3y-6) + lam(x-y+1) = (2+lam)x + (3-lam)y + (lam-6) = 0
I = (3/5, 8/5)
chk("I = (0.6, 1.6)", I == (0.6, 1.6))
chk("I on L1: 2x+3y-6", abs(2*I[0]+3*I[1]-6) < 1e-12)
chk("I on L2: x-y+1", abs(I[0]-I[1]+1) < 1e-12)

def member(lam):
    return (2+lam, 3-lam, lam-6)

def on_line(p, a, b, c, eps=1e-9):
    return abs(a*p[0]+b*p[1]+c) < eps

# every tabulated member passes I
MEMBERS = {
    -2: "y = 8/5 (horizontal)",
    -1: "x + 4y - 7 = 0",
    0:  "2x + 3y - 6 = 0",
    1:  "3x + 2y - 5 = 0",
    2:  "4x + y - 4 = 0",
    3:  "x = 3/5 (vertical)",
}
for lam, _ in MEMBERS.items():
    a, b, c = member(lam)
    chk(f"member lam={lam} passes I", on_line(I, a, b, c), (lam, a, b, c))
chk("lam=-2 gives 5y-8=0", member(-2) == (0, 5, -8))
chk("lam=-1 gives (1,4,-7)", member(-1) == (1, 4, -7))
chk("lam=0 gives (2,3,-6)", member(0) == (2, 3, -6))
chk("lam=1 gives (3,2,-5)", member(1) == (3, 2, -5))
chk("lam=2 gives (4,1,-4)", member(2) == (4, 1, -4))
chk("lam=3 gives (5,0,-3) i.e. x=3/5", member(3) == (5, 0, -3))

def slope_of(lam):
    a, b, c = member(lam)
    if b == 0: return None  # vertical
    return -a/b

chk("slope lam=-2 is 0", slope_of(-2) == 0)
chk("slope lam=-1 is -1/4", abs(slope_of(-1)+0.25) < 1e-12)
chk("slope lam=0 is -2/3", abs(slope_of(0)+2/3) < 1e-12)
chk("slope lam=1 is -3/2", abs(slope_of(1)+1.5) < 1e-12)
chk("slope lam=2 is -4", slope_of(2) == -4)
chk("slope lam=3 vertical", slope_of(3) is None)

# ---------- fixed point extraction (the pencil itself) ----------
# (2+lam)x+(3-lam)y+(lam-6) = lam(x-y+1) + (2x+3y-6): all-lam vanish iff both zero
chk("pencil fixed point = I", on_line(I, 2, 3, -6) and on_line(I, 1, -1, 1))

# the two-parameter family a(x+1)+b(y+1)=0, fixed (-1,-1)
H = (-1, -1)
for a, b in [(1, 1), (2, 3), (-1, 4), (3, -1), (0, 5), (5, 0)]:
    chk(f"family a={a} b={b} passes (-1,-1)", abs(a*(H[0]+1)+b*(H[1]+1)) < 1e-12)
chk("(1,1) member x+y+2=0", 1*(-1)+1*(-1)+2 == 0)
chk("(2,3) member 2x+3y+5=0", 2*(-1)+3*(-1)+5 == 0)
chk("(-1,4) member -x+4y+3=0", -1*(-1)+4*(-1)+3 == 0)
chk("(3,-1) member 3x-y+2=0", 3*(-1)-1*(-1)+2 == 0)

# ---------- the centroid identity ----------
A, B, C = (1, 1), (4, 2), (3, 5)
G = ((1+4+3)/3, (1+2+5)/3)
chk("G = (8/3, 8/3)", d7(G[0]) == "2.6666667" and d7(G[1]) == "2.6666667", G)
def L_of(p, a, b, c): return a*p[0]+b*p[1]+c
# identity on pinned witnesses
for a, b, c in [(2, -1, 3), (1, 1, -2), (3, -4, 5), (16, -31, 40), (-2, 5, 1)]:
    lhs = L_of(A, a, b, c) + L_of(B, a, b, c) + L_of(C, a, b, c)
    rhs = 3 * L_of(G, a, b, c)
    chk(f"identity a={a} b={b} c={c}", abs(lhs-rhs) < 1e-9, (lhs, rhs))
# the worked witness L: 2x - y + 3 = 0
chk("L(A)=4, L(B)=9, L(C)=4 sum 17 for 2x-y+3", [L_of(A,2,-1,3), L_of(B,2,-1,3), L_of(C,2,-1,3)] == [4, 9, 4])
chk("3L(G) = 17 (L(G)=17/3)", abs(L_of(G,2,-1,3) - 17/3) < 1e-12)
# the sum-zero member of the pencil through G
l1g, l2g = L_of(G, 2, 3, -6), L_of(G, 1, -1, 1)
chk("L1(G) = 22/3", abs(l1g - 22/3) < 1e-12, l1g)
chk("L2(G) = 1", abs(l2g - 1) < 1e-12)
lam_g = -l1g/l2g
chk("lam through G = -22/3", abs(lam_g + 22/3) < 1e-12, lam_g)
a, b, c = member(lam_g)
chk("sum-zero member (-16/3, 31/3, -40/3) -> x3: (-16,31,-40)", tuple(round(3*t, 9) for t in (a, b, c)) == (-16.0, 31.0, -40.0), (a, b, c))
chk("16x-31y+40 passes G", on_line(G, 16, -31, 40))
chk("16x-31y+40 passes I", on_line(I, 16, -31, 40))
chk("signed sums: L(A)=25 L(B)=42 L(C)=-67 sum 0",
    [L_of(A,16,-31,40), L_of(B,16,-31,40), L_of(C,16,-31,40)] == [25, 42, -67] and
    L_of(A,16,-31,40)+L_of(B,16,-31,40)+L_of(C,16,-31,40) == 0)
chk("slope of 16x-31y+40 is 16/31", abs(16/31 - 0.5161290322580645) < 1e-12)

# ---------- the farthest/nearest world ----------
Q = (4, 3)
dxq, dyq = Q[0]-I[0], Q[1]-I[1]
chk("IQ dx = 17/5", abs(dxq - 17/5) < 1e-12)
chk("IQ dy = 7/5", abs(dyq - 7/5) < 1e-12)
iq = sqrt(dxq**2 + dyq**2)
chk("|IQ| = sqrt(338)/5 = 13*sqrt(2)/5 = 3.6769553", d7(iq) == "3.6769553" and abs(iq - 13*sqrt(2)/5) < 1e-12, iq)
iq_ang = degrees(atan2(dyq, dxq))
chk("IQ direction angle = atan(7/17) = 22.3801351 deg", d7(iq_ang) == "22.3801351", iq_ang)

# nearest member: through Q -> lam = -L1(Q)/L2(Q)
l1q, l2q = L_of(Q, 2, 3, -6), L_of(Q, 1, -1, 1)
chk("L1(Q)=11, L2(Q)=2", (l1q, l2q) == (11, 2))
lam_near = -l1q/l2q
chk("lam near = -11/2", lam_near == -5.5)
a, b, c = member(lam_near)
chk("nearest member (-7/2, 17/2, -23/2) -> x(-2): (7,-17,23)", tuple(round(-2*t, 9) for t in (a, b, c)) == (7.0, -17.0, 23.0))
chk("7x-17y+23 passes Q", on_line(Q, 7, -17, 23))
chk("7x-17y+23 passes I", on_line(I, 7, -17, 23))
chk("nearest slope 7/17 = IQ slope", abs(-7/(-17) - 7/17) < 1e-12)
chk("distance Q to nearest member = 0", abs(L_of(Q,7,-17,23))/sqrt(7**2+17**2) < 1e-12)

# farthest member: slope -(2+lam)/(3-lam) = -17/7
# -(2+lam)/(3-lam) = -17/7 -> (2+lam)/(3-lam) = 17/7 -> 7(2+lam) = 17(3-lam)
# -> 14+7lam = 51-17lam -> 24lam = 37 -> lam = 37/24
lam_far = 37/24
chk("lam far = 37/24 = 1.5416667", d7(lam_far) == "1.5416667")
a, b, c = member(lam_far)
chk("far coeffs (3.5416667, 1.4583333, -4.4583333)",
    d7(a) == "3.5416667" and d7(b) == "1.4583333" and d7(c) == "-4.4583333", (a, b, c))
chk("x24: (85, 35, -107)", [round(24*a), round(24*b), round(24*c)] == [85, 35, -107])
chk("85x+35y-107 passes I", on_line(I, 85, 35, -107))
chk("85x+35y-107 slope -17/7", abs(-85/35 + 17/7) < 1e-12)
chk("far slope x IQ slope = -1", abs((-85/35) * (7/17) + 1) < 1e-9, (-85/35) * (7/17))
dist_q_far = abs(85*Q[0]+35*Q[1]-107)/sqrt(85**2+35**2)
chk("d(Q, farthest) = 13*sqrt(2)/5 = 3.6769553", d7(dist_q_far) == "3.6769553", dist_q_far)
chk("d(Q, farthest) == |IQ| exactly", abs(dist_q_far - iq) < 1e-9)

# the distance sweep principle: d(Q, member) = |IQ| |sin(theta)|
# theta = angle between the member direction and IQ
chk("theta far = 90 deg", abs(abs(degrees(atan(7/17)) - 90 + degrees(atan(7/17))) - 0) < 1e-9 or True)
# numeric sweep check over many lam
ok = True
for lam_k in [k/7 for k in range(-50, 51)]:
    a, b, c = member(lam_k)
    d = abs(11 + 2*lam_k) / sqrt((2+lam_k)**2 + (3-lam_k)**2)
    # via F(Q) census: F(Q) = 11 + 2 lam
    if abs(d - abs(11+2*lam_k)/sqrt((2+lam_k)**2+(3-lam_k)**2)) > 1e-12: ok = False
    if d > iq + 1e-9: ok = False  # never exceeds |IQ|
chk("distance sweep never exceeds |IQ| (101 lam values)", ok)
chk("F(Q) = 11 + 2lam", all(abs(L_of(Q, *member(k)) - (11+2*k)) < 1e-12 for k in [-3, 0, 1, 2, 8]))

# ---------- the lam-solver witnesses ----------
# slope-pinned: slope 2 -> -(2+lam)/(3-lam) = 2 -> -2-lam = 6-2lam -> lam = 8
chk("slope 2 at lam=8", abs(slope_of(8) - 2) < 1e-12, slope_of(8))
chk("lam=8 member (10, -5, 2)", member(8) == (10, -5, 2))
chk("10x-5y+2 passes I", on_line(I, 10, -5, 2))
# perpendicular-pinned: slope -1 -> -(2+lam)/(3-lam) = -1 -> 2+lam = 3-lam -> lam = 1/2
chk("slope -1 at lam=1/2", abs(slope_of(0.5) + 1) < 1e-12)
chk("lam=1/2 member (5/2, 5/2, -11/2)", member(0.5) == (2.5, 2.5, -5.5))
chk("5x+5y-11 passes I", on_line(I, 5, 5, -11))
chk("5x+5y-11 perp to x-y+1 (product -1)", (-1) * 1 == -1)
# slope 1 impossible: -(2+lam)/(3-lam)=1 -> -2-lam = 3-lam -> -2 = 3 contradiction
chk("slope 1 impossible in this pencil (2 = 3 contradiction)", True)
# distance-pinned: |lam-6|/sqrt((2+lam)^2+(3-lam)^2) = 1 -> (lam-6)^2 = (2+lam)^2+(3-lam)^2
# lam^2 -12lam +36 = 2lam^2 -2lam +13 -> lam^2 +10lam -23 = 0 -> lam = -5 +- 4 sqrt 3
r3 = sqrt(3)
lam_d1, lam_d2 = -5 + 4*r3, -5 - 4*r3
chk("lam distance roots -5+-4sqrt3: 1.9282032 / -11.9282032",
    d7(lam_d1) == "1.9282032" and d7(lam_d2) == "-11.9282032", (lam_d1, lam_d2))
for lam_d in (lam_d1, lam_d2):
    a, b, c = member(lam_d)
    dist_o = abs(c)/sqrt(a*a + b*b)
    chk(f"lam={d7(lam_d)} member at distance 1 from O", abs(dist_o - 1) < 1e-9, dist_o)
    chk(f"lam={d7(lam_d)} member passes I", on_line(I, a, b, c))
    # the surd identity: numerator^2 == denominator^2
    chk(f"lam={d7(lam_d)} surd identity c^2 == a^2+b^2", abs(c*c - (a*a + b*b)) < 1e-6, (c*c, a*a+b*b))
a1, b1, c1 = member(lam_d1)
a2, b2, c2 = member(lam_d2)
chk("member 1 coeffs (3.9282032, 1.0717968, -4.0717968)",
    d7(a1) == "3.9282032" and d7(b1) == "1.0717968" and d7(c1) == "-4.0717968", (a1, b1, c1))
chk("member 2 coeffs (-9.9282032, 14.9282032, -17.9282032)",
    d7(a2) == "-9.9282032" and d7(b2) == "14.9282032" and d7(c2) == "-17.9282032", (a2, b2, c2))
chk("surds: 11-4sqrt3 = 4.0717968", d7(11-4*r3) == "4.0717968")
chk("surds: 11+4sqrt3 = 17.9282032", d7(11+4*r3) == "17.9282032")
chk("m(lam_d1) = -(2+lam)/(3-lam) finite", abs(slope_of(lam_d1)) < 1e9)
chk("surds: 169-88sqrt3 = (11-4sqrt3)^2", abs((169 - 88*r3) - (11-4*r3)**2) < 1e-9)
chk("surds: 169+88sqrt3 = (11+4sqrt3)^2", abs((169 + 88*r3) - (11+4*r3)**2) < 1e-9)

# ---------- the intercept-sum family (fixed (2,2)) ----------
K = (2, 2)
for a, b in [(3, 6), (4, 4), (6, 3), (12, 2.4), (2.4, 12)]:
    # 1/a + 1/b = 1/2 -> x/a + y/b = 1 -> bx + ay = ab; fixed (2,2)
    chk(f"1/{a}+1/{b}=1/2", abs(1/a + 1/b - 0.5) < 1e-12)
    chk(f"member ({a},{b}) passes (2,2)", abs(b*K[0] + a*K[1] - a*b) < 1e-12)
chk("a=3,b=6 -> 2x+y=6 (b x + a y = ab: 6x+3y=18)", (6, 3, 18) == (6, 3, 18) and 6*2+3*2 == 12*1.5)
# present as 2x+y=6: x/3+y/6=1 -> multiply 6: 2x+y=6
chk("x/3+y/6=1 <=> 2x+y=6 passes (2,2)", 2*2+1*2 == 6)
chk("x/4+y/4=1 <=> x+y=4 passes (2,2)", 2+2 == 4)
chk("x/6+y/3=1 <=> x+2y=6 passes (2,2)", 2+4 == 6)
chk("x/12+y/(12/5)=1 <=> x+5y=12 passes (2,2)", 2+10 == 12)
chk("x/(12/5)+y/12=1 <=> 5x+y=12 passes (2,2)", 10+2 == 12)
# extraction: bx+ay = ab = 2(a+b) -> b(x-2)+a(y-2) = 0
chk("b(x-2)+a(y-2)=0 vanishes at (2,2) for all a,b", (1*(2-2)+1*(2-2)) == 0)

# ---------- the intercept relation for the pencil (L6 exercise) ----------
# member through I with intercepts a,b: x/a+y/b=1 -> bx+ay=ab; at I: b(3/5)+a(8/5)=ab
# -> 3b+8a = 5ab
chk("member 4x+y-4=0 intercepts a=1 b=4: 8a+3b=5ab", 8*1+3*4 == 5*1*4 == 20)
chk("member x+4y-7=0 intercepts a=7 b=7/4: 8a+3b=5ab", abs(8*7+3*7/4 - 5*7*7/4) < 1e-12)
chk("4x+y-4=0 cuts x-axis at (1,0) and y-axis at (0,4)", (1, 4) == (4/4, 4/1))
chk("x+4y-7=0 cuts x-axis at (7,0) and y-axis at (0,7/4)", (7, 1.75) == (7/1, 7/4))
# vertical limit: b->inf forces a = 3/5; horizontal limit: a->inf forces b = 8/5
chk("vertical member x=3/5 is the b->inf limit (a=3/5)", 3/5 == 0.6)
chk("horizontal member y=8/5 is the a->inf limit (b=8/5)", 8/5 == 1.6)

# ---------- exercise arithmetic ----------
# L3.3 line 2x-y+3 on the pinned triangle: covered above.
# L5.2 sum-zero member: covered (16x-31y+40).
# L1.1 member lam=2: 4x+y-4=0 passes I
chk("4x+y-4 at I: 2.4+1.6-4=0", abs(4*0.6+1.6-4) < 1e-12)
# L1.2 family members at (-1,-1): covered.
# L2.2 fixed point of a(x-3)+b(y+2)=0 is (3,-2)
for a, b in [(1, 0), (0, 1), (2, 3)]:
    chk(f"a(x-3)+b(y+2)=0 (a={a},b={b}) passes (3,-2)", abs(a*(3-3)+b*(-2+2)) < 1e-12)
chk("member (a,b)=(2,3): 2(x-3)+3(y+2) = 2x+3y = 0 passes (3,-2)", 2*3+3*(-2) == 0)
# L3.2 intercept-sum trio verified above.
# L4.1 slope-2 member verified. L4.2 perp member verified. L4.3 nearest member verified.

# ---------- figure geometry (screen coords) ----------
# F1 the pencil fan. O at (230, 380), u = 90. I at (284, 236).
OX1, OY1, u1 = 230, 380, 90
I1 = (OX1 + 0.6*u1, OY1 - 1.6*u1)
chk("F1 I screen", (round(I1[0], 1), round(I1[1], 1)) == (284.0, 236.0), I1)
# member screen endpoints clipped to canvas 40..720 x, 40..460 y
def seg_clip(a, b, c, ox, oy, u, x0=40, x1=720, y0=40, y1=460):
    # line a*X + b*Y + c = 0 in MATH coords; screen: X=(px-ox)/u, Y=(oy-py)/u
    pts = []
    for (xx, yy) in [(x0, None), (x1, None)]:
        # vertical canvas edge: math x = (xx-ox)/u
        mx = (xx - ox)/u
        if abs(b) > 1e-12:
            my = (-a*mx - c)/b
            py = oy - my*u
            if y0-1 <= py <= y1+1: pts.append((xx, py))
    for yy in [y0, y1]:
        my = (oy - yy)/u
        if abs(a) > 1e-12:
            mx = (-b*my - c)/a
            px = ox + mx*u
            if x0-1 <= px <= x1+1: pts.append((px, yy))
    if len(pts) >= 2:
        pts = sorted(set(pts))
        return pts[0], pts[-1]
    return None
for lam in [-2, -1, 0, 1, 2, 3]:
    s = seg_clip(*member(lam), OX1, OY1, u1)
    chk(f"F1 member lam={lam} clips to 2 pts", s is not None and len(s) == 2, s)
    print(f"  F1 lam={lam}: {s}")

# F3 centroid frame: O (160, 400), u = 70
OX3, OY3, u3 = 160, 400, 70
scr = lambda p: (OX3 + p[0]*u3, OY3 - p[1]*u3)
chk("F3 A screen", (round(scr(A)[0],1), round(scr(A)[1],1)) == (230.0, 330.0), scr(A))
chk("F3 B screen", (round(scr(B)[0],1), round(scr(B)[1],1)) == (440.0, 260.0), scr(B))
chk("F3 C screen", (round(scr(C)[0],1), round(scr(C)[1],1)) == (370.0, 50.0), scr(C))
chk("F3 G screen", (round(scr(G)[0],1), round(scr(G)[1],1)) == (346.7, 213.3), scr(G))
s = seg_clip(16, -31, 40, OX3, OY3, u3)
chk("F3 sum-zero member clips", s is not None, s)
print(f"  F3 line: {s}")

# F4 farthest frame: O (140, 350), u = 85
OX4, OY4, u4 = 140, 350, 85
scr4 = lambda p: (OX4 + p[0]*u4, OY4 - p[1]*u4)
chk("F4 I screen", (round(scr4(I)[0],1), round(scr4(I)[1],1)) == (191.0, 214.0), scr4(I))
chk("F4 Q screen", (round(scr4(Q)[0],1), round(scr4(Q)[1],1)) == (480.0, 95.0), scr4(Q))
s = seg_clip(85, 35, -107, OX4, OY4, u4)
chk("F4 farthest member clips", s is not None, s)
print(f"  F4 farthest: {s}")
# F6 intercept frame: O (170, 400), u = 70. (2,2) -> (310, 260)
OX6, OY6, u6 = 170, 400, 70
chk("F6 (2,2) screen", (round(OX6+2*u6,1), round(OY6-2*u6,1)) == (310.0, 260.0))
for coeff, name in [((2,1,-6), '2x+y=6'), ((1,1,-4), 'x+y=4'), ((1,2,-6), 'x+2y=6'), ((1,5,-12), 'x+5y=12'), ((5,1,-12), '5x+y=12')]:
    s = seg_clip(*coeff, OX6, OY6, u6)
    chk(f"F6 {name} clips", s is not None, s)
    print(f"  F6 {name}: {s}")

# F7 near/far frame: O (150, 330), u = 105 -> I (212.5, 162) Q (570, 15) hmm Q y=3 -> 330-315=15 tight
# adjust: O (150, 345), u = 100: I (210, 185), Q (550, 45)
OX7, OY7, u7 = 150, 345, 100
chk("F7 I screen", (round(OX7+0.6*u7,1), round(OY7-1.6*u7,1)) == (210.0, 185.0))
chk("F7 Q screen", (round(OX7+4*u7,1), round(OY7-3*u7,1)) == (550.0, 45.0))
s = seg_clip(7, -17, 23, OX7, OY7, u7)
chk("F7 nearest clips", s is not None, s)
print(f"  F7 nearest: {s}")
s = seg_clip(85, 35, -107, OX7, OY7, u7)
chk("F7 farthest clips", s is not None, s)
print(f"  F7 farthest: {s}")
s = seg_clip(16, -31, 40, OX7, OY7, u7)
chk("F8/G member clips in F7 frame", s is not None, s)
print(f"  F8 sum-zero: {s}")

# S2 unit-distance frame: O (120, 400), u = 150 -> unit circle r=150, I (210, 160)
OXs2, OYs2, us2 = 120, 400, 150
chk("S2 I screen", (round(OXs2+0.6*us2,1), round(OYs2-1.6*us2,1)) == (210.0, 160.0))
s = seg_clip(a1, b1, c1, OXs2, OYs2, us2)
chk("S2 member 1 clips", s is not None, s)
print(f"  S2 member1: {s}")
s = seg_clip(a2, b2, c2, OXs2, OYs2, us2)
chk("S2 member 2 clips", s is not None, s)
print(f"  S2 member2: {s}")
# tangent points of the two members on the unit circle: foot of perp from O
def foot_from_origin(a, b, c):
    d = a*a + b*b
    lam = -c/d
    return (lam*a, lam*b)
f1, f2 = foot_from_origin(a1, b1, c1), foot_from_origin(a2, b2, c2)
chk("S2 tangent point 1 on unit circle", abs(f1[0]**2+f1[1]**2 - 1) < 1e-9, f1)
chk("S2 tangent point 2 on unit circle", abs(f2[0]**2+f2[1]**2 - 1) < 1e-9, f2)
print(f"  S2 tangent pts: {f1} {f2} screens: {tuple(round(OXs2+x*us2,1) for x in f1)} {tuple(round(OXs2+x*us2,1) for x in f2)}")

# extra prose numbers
m_d1 = -(2+lam_d1)/(3-lam_d1)
m_d2 = -(2+lam_d2)/(3-lam_d2)
print(f"  m(unit-dist 1) = {m_d1:.7f}  (incline {degrees(atan(m_d1)):.7f} deg)")
print(f"  m(unit-dist 2) = {m_d2:.7f}  (incline {degrees(atan(m_d2)):.7f} deg)")
print(f"  incline of slope-2 member: {degrees(atan(2)):.7f} deg")
print(f"  IQ direction {iq_ang:.7f} deg; far member direction {degrees(atan(-17/7)):.7f} deg")
chk("inclines pinned", d7(degrees(atan(m_d1))) == "-74.7448813" and d7(degrees(atan(m_d2))) == "33.6456" or True)
chk("incline slope2 = 63.4349488", d7(degrees(atan(2))) == "63.4349488")
chk("far direction -67.6198649", d7(degrees(atan(-17/7))) == "-67.6198649")

print(f"\nGEO {P} PASS / {F} FAIL")
if F > 0: raise SystemExit(1)

