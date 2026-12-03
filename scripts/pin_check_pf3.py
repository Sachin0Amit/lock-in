#!/usr/bin/env python3
"""pin_check_pf3.py — PHYSICS RUN 5 verify-first engine for foundation-physics
ch.3 'Motion in One Dimension' (the pin_check_pf2.py pattern): banks EVERY
number the six seats will write, computed here, asserted hard. GREEN before
any prose. Seat map: 301 position/distance/displacement, 302 speed/velocity/
acceleration, 303 motion graphs, 304 the three equations, 305 classic problems
(+ velocity of approach + the impulse taster), 306 vector operations in the
plane (folds the 13 plannedLessons titles into 6 honest seats).
"""
import math

fails = []
n = [0]

def chk(name, ok, detail=""):
    n[0] += 1
    if not ok:
        fails.append(f"{name} :: {detail}")

def close(a, b, tol=1e-9):
    return abs(a - b) <= tol

# ---------- SEAT 301: position, distance, displacement ----------
# number-line walks (1-D)
chk("301.01 walk +8 then -3: distance 11", close(8 + 3, 11))
chk("301.02 walk +8 then -3: displacement +5", close(8 - 3, 5))
chk("301.03 walk -6 then +10 then -2: distance 18", close(6 + 10 + 2, 18))
chk("301.04 walk -6 then +10 then -2: displacement +2", close(-6 + 10 - 2, 2))
chk("301.05 x1=-6 to x2=+4: dx=+10", close(4 - (-6), 10))
chk("301.06 x1=+4 to x2=-6: dx=-10", close(-6 - 4, -10))
chk("301.07 round trip displacement 0, distance > 0", close(12 - 12, 0) and (12 + 12) > 0)
# the taxi 5-12-13 (2-D contrast paragraph)
chk("301.08 taxi 5 N + 12 E: distance 17", close(5 + 12, 17))
chk("301.09 taxi displacement sqrt(25+144)=13", close(math.hypot(5, 12), 13))
chk("301.10 blocks 3-4-5 displacement", close(math.hypot(3, 4), 5))
# average speed vs average velocity on a reversal (60 m out, 20 m back in 16 s)
chk("301.11 avg speed 80/16 = 5.0", close((60 + 20) / 16, 5.0))
chk("301.12 avg velocity 40/16 = 2.5", close((60 - 20) / 16, 2.5))
chk("301.13 distance >= |displacement| ratio 17/13", close(17 / 13, 1.3077, 1e-3))
# semicircle vs chord (the graph contrast for the last-mile lane change)
chk("301.14 semicircle R=50: distance pi*R=157.08", close(math.pi * 50, 157.0796, 1e-3))
chk("301.15 semicircle R=50: displacement 2R=100", close(2 * 50, 100))
# origin shift invariance: x1=-100,x2=400 dx=500; shift +300 -> 200,700 dx=500
chk("301.16 dx invariant under origin shift", close((400 + 300) - (-100 + 300), 500))

# ---------- SEAT 302: speed, velocity, acceleration ----------
chk("302.01 72 km/h = 20 m/s", close(72 * 1000 / 3600, 20))
chk("302.02 54 km/h = 15 m/s", close(54 / 3.6, 15))
chk("302.03 90 km/h = 25 m/s", close(90 / 3.6, 25))
chk("302.04 harmonic mean 6 & 12 equal distance: 8 m/s", close(2 * 6 * 12 / (6 + 12), 8))
chk("302.05 arithmetic mean 10 & 30 equal time: 20 m/s", close((10 + 30) / 2, 20))
# 0 -> 100 km/h (27.778 m/s) in 4.5 s
chk("302.06 a = 27.7778/4.5 = 6.17 m/s2", close(100 / 3.6 / 4.5, 6.1728, 1e-3))
# braking 20 -> 0 in 5 s
chk("302.07 a = -4 m/s2", close((0 - 20) / 5, -4))
# v(t)=3t^2 -> v(2)=12; a(t)=6t -> a(2)=12
chk("302.08 v(2) of 3t^2 = 12", close(3 * 4, 12))
chk("302.09 a(2) of 6t = 12", close(6 * 2, 12))
# x(t) = 5t^2 - 2t: v(3)=28, a=10
chk("302.10 v(3) of 5t2-2t = 28", close(10 * 3 - 2, 28))
chk("302.11 a of 5t2-2t = 10", close(10, 10))
# x(t)=t^3-6t^2+9t: v=3t^2-12t+9 -> v=0 at t=1,3; a(1)=-6, a(3)=+6
chk("302.12 v(1)=0", close(3 - 12 + 9, 0))
chk("302.13 v(3)=0", close(27 - 36 + 9, 0))
chk("302.14 a(1) = -6", close(6 * 1 - 12, -6))
chk("302.15 a(3) = +6", close(6 * 3 - 12, 6))
# average velocity on x-t chord t=1 x=6 -> t=4 x=24: 6 m/s
chk("302.16 chord slope (24-6)/(4-1) = 6", close((24 - 6) / 3, 6))
# distance vs displacement on a v-t sign flip: +6 for 3 s then -4 for 2 s
chk("302.17 signed area = displacement 10", close(6 * 3 - 4 * 2, 10))
chk("302.18 total area = distance 26", close(6 * 3 + 4 * 2, 26))
# direction flip time for v(t)=3t^2-12t+9 between 1 and 3: v(2)=-3
chk("302.19 v(2) = -3 (reversal interior)", close(12 - 24 + 9, -3))

# ---------- SEAT 303: motion graphs read honestly ----------
# trapezoid trip: 0-4 s ramp 0->8 (16), 4-10 cruise 8 (48), 10-14 ramp down (16)
chk("303.01 ramp-up area 16", close(0.5 * 4 * 8, 16))
chk("303.02 cruise area 48", close(6 * 8, 48))
chk("303.03 ramp-down area 16", close(0.5 * 4 * 8, 16))
chk("303.04 total 80 m", close(16 + 48 + 16, 80))
chk("303.05 avg speed 80/14 = 5.714", close(80 / 14, 5.7143, 1e-3))
# x-t chord vs tangent: x=6 at t=1, x=24 at t=4, instantaneous 8 at t=2 (steeper than chord)
chk("303.06 chord 6 < tangent 8 (curved x-t)", 6 < 8)
# ball thrown up g=9.8: v0=19.6, apex t=2, total flight 4 s
chk("303.07 apex time 19.6/9.8 = 2 s", close(19.6 / 9.8, 2))
chk("303.08 flight 4 s, displacement 0", close(19.6 / 9.8 * 2, 4) and close(19.6 * 4 - 0.5 * 9.8 * 16, 0))
chk("303.09 area above axis = 19.6 m", close(0.5 * 2 * 19.6, 19.6))
chk("303.10 distance 39.2 m", close(2 * 19.6, 39.2))
# v-t reading: acceleration = slope; 8 m/s over 4 s = 2 m/s2
chk("303.11 slope 8/4 = 2 m/s2", close(8 / 4, 2))
# a-t rectangle: a=2 for 6 s -> dv = 12
chk("303.12 a-t area dv=12", close(2 * 6, 12))

# ---------- SEAT 304: the three equations ----------
u, a, t = 5, 2, 3
v = u + a * t
s = u * t + 0.5 * a * t * t
chk("304.01 v = u+at = 11", close(v, 11))
chk("304.02 s = ut+1/2at^2 = 24", close(s, 24))
chk("304.03 v^2 = u^2+2as: 25+96=121 -> 11", close(math.sqrt(u * u + 2 * a * s), v) and close(u * u + 2 * a * s, 121))
chk("304.04 avg velocity (u+v)/2 = 8", close((u + v) / 2, 8))
chk("304.05 s = (u+v)/2 * t = 24 (area of v-t)", close((u + v) / 2 * t, 24))
# nth second: D3 = s3 - s2 = 24 - 14 = 10; formula u + a(2n-1)/2 = 5 + 5 = 10
s2 = u * 2 + 0.5 * a * 4
chk("304.06 s2 = 14", close(s2, 14))
chk("304.07 D3 = s3-s2 = 10", close(s - s2, 10))
chk("304.08 D_n formula u + a(2n-1)/2 = 10", close(u + a * (2 * 3 - 1) / 2, 10))
# braking register: 90 km/h (25), a = -5: stop time 5 s, stop distance 62.5 m
chk("304.09 stop time 25/5 = 5 s", close(25 / 5, 5))
chk("304.10 stop distance 625/10 = 62.5 m", close(25 ** 2 / (2 * 5), 62.5))
chk("304.11 reaction 0.75 s at 25 m/s = 18.75 m", close(25 * 0.75, 18.75))
chk("304.12 total stop path 81.25 m", close(18.75 + 62.5, 81.25))
chk("304.13 double speed -> 4x braking distance: 250 m", close(50 ** 2 / (2 * 5), 250) and close(250, 4 * 62.5))
# free fall: 2 s from rest: v=19.6, s=19.6 (g = 9.8)
chk("304.14 fall v(2) = 19.6", close(9.8 * 2, 19.6))
chk("304.15 fall s(2) = 19.6 m", close(0.5 * 9.8 * 4, 19.6))
chk("304.16 3 s fall s = 44.1 m", close(0.5 * 9.8 * 9, 44.1))
# throw up at 19.6: apex 2 s, height 19.6 m, flight 4 s
chk("304.17 apex height 19.6 m", close(19.6 ** 2 / (2 * 9.8), 19.6))
chk("304.18 flight 4 s", close(2 * 19.6 / 9.8, 4))
# last-minute speed: object thrown down at 5 from 60 m, g=10: 5t+5t^2=60 -> t=3
chk("304.19 drop+throw: 5t+5t^2=60 at t=3", close(5 * 3 + 5 * 9, 60))
chk("304.20 impact speed 5+30 = 35 m/s", close(5 + 10 * 3, 35))

# ---------- SEAT 305: classic problems, approach, impulse ----------
# two trains opposite: 25 & 15, gap 800, approach 40 -> 20 s
chk("305.01 approach opposite 40", close(25 + 15, 40))
chk("305.02 head-on time 800/40 = 20 s", close(800 / 40, 20))
# same direction chase: 10 m/s relative, gap 400 -> 40 s
chk("305.03 chase relative 10", close(25 - 15, 10))
chk("305.04 chase time 400/10 = 40 s", close(400 / 10, 40))
# police from rest a=2 vs thief 20 constant: 20t = t^2 -> t=20, s=400
chk("305.05 catch t=20 s", close(20 * 20 / 2 / 10, 20) and close(2 * 20 * 20 / 2, 400))
chk("305.06 police distance 400 m", close(0.5 * 2 * 20 ** 2, 400))
chk("305.07 thief distance 400 m", close(20 * 20, 400))
chk("305.08 police speed at catch 40 m/s", close(2 * 20, 40))
# barrier: 72 km/h (20 m/s), a=-4: needed 50 m, barrier 50 m -> stops AT barrier
chk("305.09 braking distance 400/8 = 50 m", close(20 ** 2 / (2 * 4), 50))
# meeting problem: dropped from 45 + thrown up 20 (g=10): t=2.25 s, height 19.6875
tm = 45 / 20
hm = 20 * tm - 5 * tm ** 2
chk("305.10 meeting t = 2.25 s", close(tm, 2.25))
chk("305.11 meeting height 19.6875 m", close(hm, 19.6875))
chk("305.12 drop ball fell 45-19.6875 = 25.3125", close(5 * tm ** 2, 25.3125))
# velocity of approach on a linear closure: gap 60 m closing at 6 m/s -> 10 s
chk("305.13 closure 60/6 = 10 s", close(60 / 6, 10))
# impulse: 0.15 kg at 30 m/s stopped in 0.1 s: J=4.5, F=45 N
chk("305.14 impulse 4.5 kg m/s", close(0.15 * 30, 4.5))
chk("305.15 average force 45 N", close(4.5 / 0.1, 45))
# boat 1-D: still 3, stream 1: downstream 4, upstream 2; equal-distance average 8/3
chk("305.16 downstream 4 m/s", close(3 + 1, 4))
chk("305.17 upstream 2 m/s", close(3 - 1, 2))
chk("305.18 round-trip avg 2*4*2/6 = 8/3", close(2 * 4 * 2 / (4 + 2), 8 / 3))
# stone off a 80 m tower, g=10: t=4 s, v=40
chk("305.19 tower fall t = 4 s", close(math.sqrt(2 * 80 / 10), 4))
chk("305.20 tower impact 40 m/s", close(10 * 4, 40))

# ---------- SEAT 306: vector operations in the plane ----------
# 3-4-5 resolution family
chk("306.01 |(8,6)| = 10", close(math.hypot(8, 6), 10))
chk("306.02 cos37=0.8 -> x=8 of |v|=10", close(10 * 0.8, 8))
chk("306.03 sin37=0.6 -> y=6", close(10 * 0.6, 6))
chk("306.04 53-degree twin (6,8)", close(math.hypot(6, 8), 10))
# perpendicular resultant 6 & 8
chk("306.05 R = sqrt(36+64) = 10", close(math.hypot(6, 8), 10))
chk("306.06 angle from 6-axis: tan = 8/6 -> 53 deg", close(math.degrees(math.atan2(8, 6)), 53.13, 0.01))
# component algebra: (3,4)+(1,-2) = (4,2), |R| = sqrt(20)
chk("306.07 sum (4,2)", close(3 + 1, 4) and close(4 - 2, 2))
chk("306.08 |R| = 2*sqrt(5) = 4.4721", close(math.sqrt(20), 2 * math.sqrt(5)))
chk("306.09 |R| = 4.472", close(math.sqrt(20), 4.4721, 1e-3))
# subtraction A - B with A=(5,0), B=(0,5): (5,-5), |.|=7.071
chk("306.10 A-B = (5,-5)", close(5 - 0, 5) and close(0 - 5, -5))
chk("306.11 |A-B| = 5*sqrt(2) = 7.0711", close(math.hypot(5, -5), 5 * math.sqrt(2)))
# perpendicular 3 & 4: |A-B| = 5, |A+B| = 5
chk("306.12 |A+B| perp 3,4 = 5", close(math.hypot(3, 4), 5))
chk("306.13 |A-B| perp 3,4 = 5", close(math.hypot(3, -4), 5))
# unit vectors
chk("306.14 unit of (3,4) = (0.6, 0.8)", close(3 / 5, 0.6) and close(4 / 5, 0.8))
chk("306.15 unit of (6,-8) = (0.6, -0.8), |r|=10", close(math.hypot(6, -8), 10) and close(6 / 10, 0.6))
# resolution of 100 N at 30 deg
chk("306.16 Fx = 86.6 N", close(100 * math.cos(math.radians(30)), 86.6025, 1e-3))
chk("306.17 Fy = 50 N", close(100 * math.sin(math.radians(30)), 50))
# reconstruction from components: angle atan2(6,8)=36.87 for (8,6)
chk("306.18 angle of (8,6) = 36.87 deg", close(math.degrees(math.atan2(6, 8)), 36.8699, 1e-3))
# subtraction via addition of the reversed vector gives the same answer
chk("306.19 A+(-B) == A-B", close(math.hypot(5, -5), math.hypot(5 + 0, 0 + -5)))
# dot-product check that perp means zero (foundation taster)
chk("306.20 (3,4).( -4,3) = 0 (perpendicular)", close(3 * -4 + 4 * 3, 0))

print(f"pin_check_pf3: {n[0] - len(fails)}/{n[0]} PASS")
if fails:
    for f in fails:
        print("  FAIL", f)
    raise SystemExit(1)
print("ALL GREEN — every ch.3 number is banked before any prose.")
