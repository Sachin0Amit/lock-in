#!/usr/bin/env python3
"""pin_check_mech2.py — MECHANICS ch.2 'Kinematics in Two Dimensions'
verify-first engine (PHYSICS RUN 16, the pin_check_mech1.py pattern).
Every number the chapter will write is brute-forced here BEFORE any prose.
Runs: python3 scripts/pin_check_mech2.py -> prints PASS n / FAIL 0 or exits 1.

Worlds (all our own, arithmetic engineered for honesty):
  P  — launch world: u = 20 m/s at theta = 30 deg, g = 10 m/s^2 (seat 2.1/2.2)
  H  — horizontal-launch world: cliff h = 45 m, u = 12 m/s, g = 10 (seat 2.1)
  C  — complementary-angle world: u = 20 m/s at 30/45/60 deg (seat 2.1/2.R)
  T  — trajectory/curvature world: World P read as y(x) (seat 2.2)
  W  — walker world: 3 m/s east + 4 m/s north deck (seat 2.3)
  R  — river world: current 4 m/s, boat 5 m/s still-water, width 60 m (seat 2.4)
  M  — rain world: rain 10 m/s vertical; variant 10 m/s at 30 deg (seat 2.4)
  S  — minimum-speed world: target (d, h) = (30, 40), g = 10 (seat 2.5)
"""
import math

P, F = [], []


def check(name, got, want, tol=1e-9):
    ok = abs(got - want) <= tol * max(1.0, abs(want))
    (P if ok else F).append(name)


def checkb(name, cond):
    (P if cond else F).append(name)


# ---------------- World P: u = 20 m/s at 30 deg, g = 10 ----------------
g = 10.0
u, th = 20.0, math.radians(30)
ux, uy = u * math.cos(th), u * math.sin(th)
check("P.ux=10*sqrt3", ux, 10 * math.sqrt(3))
check("P.uy=10", uy, 10.0)
t_max = uy / g
check("P.t_max=1", t_max, 1.0)
H = uy ** 2 / (2 * g)
check("P.H=5", H, 5.0)
T = 2 * uy / g
check("P.T=2", T, 2.0)
R = ux * T
check("P.R=20*sqrt3", R, 20 * math.sqrt(3))
check("P.R via sin2th", u ** 2 * math.sin(2 * th) / g, 20 * math.sqrt(3))
# mid-flight point t = 0.5 s
x05, y05 = ux * 0.5, uy * 0.5 - 0.5 * g * 0.25
check("P.x(0.5)=5*sqrt3", x05, 5 * math.sqrt(3))
check("P.y(0.5)=3.75", y05, 3.75)
vy05 = uy - g * 0.5
check("P.vy(0.5)=5", vy05, 5.0)
speed05 = math.hypot(ux, vy05)
check("P.speed(0.5)=sqrt325", speed05, math.sqrt(325))
# impact state
vyT = uy - g * T
check("P.vy(T)=-10", vyT, -10.0)
check("P.impact speed=u", math.hypot(ux, vyT), 20.0)
check("P.impact angle=-30", math.degrees(math.atan2(vyT, ux)), -30.0)

# ---------------- World H: horizontal launch, h = 45 m, u = 12, g = 10 ----
h, uh = 45.0, 12.0
TH = math.sqrt(2 * h / g)
check("H.T=3", TH, 3.0)
xH = uh * TH
check("H.x=36", xH, 36.0)
vyH = g * TH
check("H.vy=30", vyH, 30.0)
spH = math.hypot(uh, vyH)
check("H.speed=sqrt1044", spH, math.sqrt(1044))
check("H.speed~32.31", spH, 32.3099, 1e-4)
angH = math.degrees(math.atan(vyH / uh))
check("H.angle=68.1986", angH, 68.19859, 1e-4)
# trajectory y = -(g/2u^2) x^2
ytra = -(g / (2 * uh ** 2)) * xH ** 2
check("H.trajectory at x=36 -> -45", ytra, -45.0)
# NCERT-style cross-check family (h = 490, u = 15, g = 9.8): t = 10, vy = 98, v = 99
gg = 9.8
tN = math.sqrt(2 * 490 / gg)
check("N.t=10 (490 m, g=9.8)", tN, 10.0)
check("N.vy=98", gg * tN, 98.0)
check("N.speed~99.14", math.hypot(15, gg * tN), 99.1405, 1e-4)  # NCERT rounds to 99

# ---------------- World C: complementary angles, u = 20 ----------------
for deg in (30.0, 60.0):
    r = (u ** 2) * math.sin(2 * math.radians(deg)) / g
    check(f"C.R({deg:g})=20*sqrt3", r, 20 * math.sqrt(3))
r45 = (u ** 2) / g
check("C.Rmax(45)=40", r45, 40.0)
# Galileo: (45+a) vs (45-a) equal ranges — witness a = 15 deg
ra = (u ** 2) * math.sin(2 * math.radians(60)) / g
rb = (u ** 2) * math.sin(2 * math.radians(30)) / g
check("C.Galileo 60 vs 30 equal", ra, rb)
# same 45-degree-pair height symmetry: H(30) = 5, H(60) = 15
H30 = (u * math.sin(th)) ** 2 / (2 * g)
H60 = (u * math.sin(math.radians(60))) ** 2 / (2 * g)
check("C.H(30)=5", H30, 5.0)
check("C.H(60)=15", H60, 15.0)

# ---------------- World T: trajectory + curvature (World P) -------------
m, c2 = math.tan(th), math.cos(th) ** 2
# y = x tan30 - g x^2/(2 u^2 cos^2 30); at x = R: y = 0
yR = R * m - g * R ** 2 / (2 * u ** 2 * c2)
check("T.y(R)=0", yR, 0.0)
xv, yv = R / 2, H
check("T.vertex x=10*sqrt3", xv, 10 * math.sqrt(3))
check("T.vertex y=5", yv, 5.0)
# curvature: rho(t) = v(t)^3 / (ux * g)
rho_apex = ux ** 3 / (ux * g)  # v(apex) = ux
check("T.rho_apex=ux^2/g=30", rho_apex, ux ** 2 / g)
check("T.rho_apex=30", rho_apex, 30.0)
rho_launch = u ** 3 / (ux * g)
check("T.rho_launch=u^2/(g cos30)=46.188", rho_launch, u ** 2 / (g * math.cos(th)))
check("T.rho_launch~46.19", rho_launch, 46.18802, 1e-5)
# direct curve-formula check at apex: rho = (1+y'^2)^{3/2}/|y''|, y'=0, y''=-1/30
check("T.rho_apex via y''", 1.0 / (g / (u ** 2 * c2)), 30.0)
# latus rectum of the parabola y = ax - b x^2: 4a^2... semi-latus rectum = 1/b_y term:
# write y = -x^2/(2 k) + x tan th with k = u^2 cos^2/g = 30 -> parabola p = k/2 = 15? verify:
k = u ** 2 * c2 / g  # = 30
check("T.k=ux^2/g=30", k, ux ** 2 / g)
# height above the chord line: max sagitta = H (chord is the x-axis here)
# time to reach any height y on the way up: t = (uy - sqrt(uy^2-2gy))/g for y=3.75
t375 = (uy - math.sqrt(uy ** 2 - 2 * g * 3.75)) / g
check("T.t(y=3.75) up = 0.5", t375, 0.5)
# speed at apex = ux
check("T.speed_apex=ux", ux, 10 * math.sqrt(3))

# ---------------- World W: walker/ship world (relative craft) ------------
vw = math.hypot(3.0, 4.0)
check("W.ground speed=5", vw, 5.0)
check("W.angle=53.13 N of E", math.degrees(math.atan2(4.0, 3.0)), 53.1301, 1e-4)
# relative subtraction witness: A=(5,0), B=(3,4) -> A-B=(2,-4), |.|=sqrt20
vrel = math.hypot(2.0, -4.0)
check("W.vAB=sqrt20", vrel, math.sqrt(20.0))
check("W.vAB angle=-63.435", math.degrees(math.atan2(-4.0, 2.0)), -63.4349, 1e-4)
# closing speeds: same direction 20 vs 15 -> 5; head-on -> 35
check("W.overtake=5", 20.0 - 15.0, 5.0)
check("W.headon=35", 20.0 + 15.0, 35.0)

# ---------------- World R: river-boat world ------------------------------
cur, boat, width = 4.0, 5.0, 60.0
# shortest time: aim straight across
Tr = width / boat
check("R.T_shortest=12", Tr, 12.0)
drift = cur * Tr
check("R.drift=48", drift, 48.0)
sp = math.hypot(cur, boat)
check("R.resultant=sqrt41", sp, math.sqrt(41.0))
ang = math.degrees(math.atan(cur / boat))
check("R.angle=38.66", ang, 38.6598, 1e-4)
# shortest path: aim upstream so that sin(a) = cur/boat
sa = cur / boat
a = math.asin(sa)
check("R.upstream angle=53.13", math.degrees(a), 53.1301, 1e-4)
vcross = boat * math.cos(a)
check("R.vcross=3", vcross, 3.0)
Tp = width / vcross
check("R.T_path=20", Tp, 20.0)
checkb("R.T_path > T_shortest", Tp > Tr)
# drift zero in shortest-path case: upstream component = current
check("R.upstream comp=4", boat * math.sin(a), 4.0)

# ---------------- World M: rain-man world --------------------------------
vr, vman = 10.0, 4.0
spM = math.hypot(vr, vman)
check("M.apparent speed=sqrt116", spM, math.sqrt(116.0))
thM = math.degrees(math.atan(vman / vr))
check("M.tilt=21.80", thM, 21.8014, 1e-4)
# variant: rain speed 10 at 30 deg from vertical, velocity (5, -8.66)
vrh = 10.0 * math.sin(math.radians(30))
vrv = 10.0 * math.cos(math.radians(30))
check("M2.rain horiz=5", vrh, 5.0)
check("M2.rain vert=8.660", vrv, 5 * math.sqrt(3), 1e-9)
vrun = vrh  # man runs east at 5 m/s -> rain appears vertical
vapp = math.hypot(vrh - vrun, vrv)
check("M2.apparent vertical speed=8.660", vapp, 5 * math.sqrt(3))
check("M2.apparent angle=0", math.degrees(math.atan2(vrh - vrun, vrv)), 0.0)
# man at 3 m/s: apparent angle from vertical
th3 = math.degrees(math.atan((vrh - 3.0) / vrv))
check("M2.man 3 m/s tilt=13.00", th3, 13.0039, 1e-4)

# ---------------- World S: minimum speed to hit (30, 40), g = 10 ----------
d, hS = 30.0, 40.0
sight = math.hypot(d, hS)
check("S.sight line=50", sight, 50.0)
umin = math.sqrt(g * (hS + sight))
check("S.u_min=30", umin, 30.0)
tanb = (hS + sight) / d
check("S.tan bisector=3", tanb, 3.0)
thS = math.atan(tanb)
check("S.angle=71.565", math.degrees(thS), 71.56505, 1e-4)
# bisector honest check: angle of sight line = atan(4/3) = 53.130; bisector of
# (53.130, 90) via unit-vector sum: (3,4)/5 + (0,1) -> tan = 1.8/0.6 = 3
sight_ang = math.atan2(hS, d)
tan_sum = (math.sin(sight_ang) + 1.0) / math.cos(sight_ang)  # (4/5+1)/(3/5)
check("S.bisector via unit-sum=3", tan_sum, 3.0, 1e-12)
# trajectory reaches (30, 40) exactly at u = 30, tan = 3
uyS, uxS = umin * math.sin(thS), umin * math.cos(thS)
y_at_d = d * tanb - g * d ** 2 / (2 * umin ** 2 * math.cos(thS) ** 2)
check("S.trajectory hits (30,40)", y_at_d, 40.0)
Tf = 2 * uyS / g
check("S.T=2*uy/g", Tf, 2 * uyS / g)
x_at_T = uxS * Tf
check("S.range along flat = 2*ux*uy/g", x_at_T, 2 * uxS * uyS / g)
# any u below 30 misses: u = 29 -> max reachable height on x=30 line
u2 = 29.0
disc = (u2 ** 2) - g * g * (d ** 2 + hS ** 2)  # envelope test: u^2 >= g(y+sqrt(...))
# envelope law witness: u^2 = 841 < g*(40+50) = 900 -> unreachable
check("S.u=29 under envelope", 1.0 if u2 ** 2 < g * (hS + sight) else 0.0, 1.0)
# with u = 30 the trajectory also passes (0,0) launch and apex beyond target:
HmaxS = uyS ** 2 / (2 * g)
check("S.apex above target", 1.0 if HmaxS > hS else 0.0, 1.0)
# honest second target read: the (30,40) hit happens on the DESCENT (t > t_apex)
check("S.hit on descent", 1.0 if d / uxS > uyS / g else 0.0, 1.0)

# ---------------- R_max and H ladder pins for the review seat -------------
# u = 20: Rmax 40 at 45; H(90) = 20 m max height; T(90) = 4 s
H90 = u ** 2 / (2 * g)
check("Z.H(90)=20", H90, 20.0)
T90 = 2 * u / g
check("Z.T(90)=4", T90, 4.0)
check("Z.Rmax=u^2/g=40", r45, 40.0)
# horizontal launch from height h has NO range formula sin2th — flat R = u*sqrt(2h/g)
check("Z.flat R = u*sqrt(2h/g)", uh * math.sqrt(2 * h / g), 36.0)
# 30-60-90 witnesses: sin30=1/2, cos30=sqrt3/2, tan30=1/sqrt3
check("Z.tan30=1/sqrt3", math.tan(th), 1 / math.sqrt(3), 1e-15)
check("Z.sin2*30=sin60", math.sin(2 * th), math.sqrt(3) / 2, 1e-15)

# ---------------- World H three-height register (2.R table, agent-honest corrections) ----
for hh, T, x, sp, ang in [(20.0, 2.0, 24.0, math.sqrt(544), 59.0362), (45.0, 3.0, 36.0, math.sqrt(1044), 68.1986), (80.0, 4.0, 48.0, math.sqrt(1744), 73.3008)]:
    tH = math.sqrt(2 * hh / g)
    check(f"ZH.T(h={hh:g})", tH, T)
    check(f"ZH.x(h={hh:g})", g and uh * tH, x)
    check(f"ZH.speed(h={hh:g})", math.hypot(uh, g * tH), sp)
    check(f"ZH.angle(h={hh:g})", math.degrees(math.atan(g * tH / uh)), ang, 1e-4)
check("ZR.R(40)=39.39", (u ** 2) * math.sin(2 * math.radians(40)) / g, 39.3923, 1e-4)
check("ZR.R(20)=25.71", (u ** 2) * math.sin(2 * math.radians(20)) / g, 25.7115, 1e-4)
check("ZR.R(10)=13.68", (u ** 2) * math.sin(2 * math.radians(10)) / g, 13.6808, 1e-4)

print(f"PASS {len(P)} / FAIL {len(F)}")
for f in F:
    print("  FAIL:", f)
if F:
    raise SystemExit(1)
