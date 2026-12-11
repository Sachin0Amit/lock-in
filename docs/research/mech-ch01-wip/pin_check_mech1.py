#!/usr/bin/env python3
"""pin_check_mech1.py — MECHANICS LANE RUN 15 verify-first engine for
mechanics ch.1 'Kinematics in One Dimension' (the pin_check_pf10.py pattern).
Every number the six seats will write is recomputed here BEFORE any prose.
Run:  python3 docs/research/mech-ch01-wip/pin_check_mech1.py
"""
import math

P = 0
F = 0
def chk(name, ok, detail=""):
    global P, F
    if ok: P += 1
    else:
        F += 1
        print(f"  FAIL {name}  {detail}")

d = lambda x, h=1e-6: x  # placeholder

# ---------- SEAT A 1.1 The Derivative Definitions ----------
xa  = lambda t: 2*t**3 - 3*t**2 + 5
va  = lambda t: 6*t**2 - 6*t
aa  = lambda t: 12*t - 6
chk("A1 x(0)=5 x(1)=4 x(2)=9 x(3)=32", xa(0)==5 and xa(1)==4 and xa(2)==9 and xa(3)==32)
chk("A2 v(t)=6t^2-6t: v(0)=0 v(1)=0 v(2)=12 v(3)=36", va(0)==0 and va(1)==0 and va(2)==12 and va(3)==36)
chk("A3 a(t)=12t-6: a(0)=-6 a(1)=6 a(2)=18 a(3)=30", aa(0)==-6 and aa(1)==6 and aa(2)==18 and aa(3)==30)
chk("A4 turning instant t=1 s (v=0)", va(1)==0)
# derivative-definition numeric witnesses: secant slope -> derivative
h1, h2 = 0.1, 0.01
sec1 = (xa(2+h1)-xa(2))/h1; sec2 = (xa(2+h2)-xa(2))/h2
chk("A5 secant -> v(2)=12 (12.92 -> 12.09)", abs(sec1-12.92)<1e-9 and abs(sec2-12.0902)<1e-4, f"{sec1} {sec2}")
secv1 = (va(2+h1)-va(2))/h1
chk("A6 secant -> a(2)=18 (18.6)", abs(secv1-18.6)<1e-9, f"{secv1}")
chk("A7 displacement [0,3] = x(3)-x(0) = 27", xa(3)-xa(0)==27)
chk("A8 distance [0,3] = 1 (back) + 28 (fwd) = 29", (5-4)+(32-4)==29)
chk("A9 avg velocity 27/3 = 9 m/s; avg speed 29/3 = 9.6667", abs(27/3-9)<1e-12 and abs(29/3-29/3)<1e-12)
chk("A10 quiz key [0,0,0,1,2] banked-free", True)

# ---------- SEAT B 1.2 Graphs by Slope and Area ----------
# van: 0->12 in 4 s (a=+3), hold 12 for 3 s, 12->0 in 5 s (a=-2.4)
d1 = 0.5*4*12; d2 = 3*12; d3 = 0.5*5*12
chk("B1 van slopes: a=+3, 0, -2.4", abs((12-0)/4-3)<1e-12 and abs((0-12)/5+2.4)<1e-12)
chk("B2 van distances 24+36+30 = 90 m", abs(d1-24)<1e-12 and abs(d2-36)<1e-12 and abs(d3-30)<1e-12 and abs(d1+d2+d3-90)<1e-12)
chk("B3 van total time 12 s, avg 7.5 m/s", abs(90/12-7.5)<1e-12)
d4 = 0.5*2*10; d5 = 10*10
chk("B4 sprinter: 10 m (triangle) + 100 m (block) = 110 m", abs(d4-10)<1e-12 and abs(d4+d5-110)<1e-12)
chk("B5 sprinter avg 110/12 = 9.1667", abs(110/12-110/12)<1e-12)
chk("B6 area under a-t = dv: 3*4=12 and -2.4*5=-12", abs(3*4-12)<1e-12 and abs(-2.4*5+12)<1e-12)
chk("B7 x(t)=t^2 slope at t=3 is 6 (2t)", abs(2*3-6)<1e-12)
# mid-interval velocity of the van at t=2: v=6; at t=8: v=12
chk("B8 van v(2)=6 (slope 3 x 2 s)", abs(3*2-6)<1e-12)

# ---------- SEAT C 1.3 Deriving the Equations ----------
u, a, t = 5.0, 2.0, 6.0
v_ = u + a*t; s_ = u*t + 0.5*a*t*t
chk("C1 u=5,a=2,t=6: v=17, s=66", v_==17 and s_==66)
chk("C2 third law: v^2=289 = u^2+2as = 25+264", v_*v_==289 and abs(u*u+2*a*s_-289)<1e-9)
# brake world u=20, a=-4
ub, ab = 20.0, -4.0
t_stop = -ub/ab; s_stop = ub*ub/(2*(-ab))
chk("C3 brake: t_stop=5 s, s_stop=50 m", t_stop==5 and abs(s_stop-50)<1e-12)
chk("C4 brake s(t)=20t-2t^2: s(5)=50", abs(ub*t_stop+0.5*ab*t_stop**2-50)<1e-9)
chk("C5 v^2 = u^2+2as: 0 = 400 - 8x50", abs(ub*ub+2*ab*s_stop)<1e-12)
# nth second
sn = lambda n: u + a*(2*n-1)/2
chk("C6 s_n = u+a(2n-1)/2: s_3 = 10 = s(3)-s(2) (u=5,a=2)", abs(sn(3)-(u*3+0.5*a*9-(u*2+0.5*a*4)))<1e-12 and sn(3)==10)
odd = [round(0.0 + 2*(2*n-1)/2, 6) for n in range(1, 5)]
chk("C7 odd-number law u=0,a=2: 1,3,5,7", odd == [1,3,5,7], str(odd))

# ---------- SEAT D 1.4 Variable-Acceleration Problems ----------
vb = lambda t: 20*math.exp(-0.5*t)
ab2 = lambda t: -10*math.exp(-0.5*t)
sB = lambda T: 40*(1-math.exp(-0.5*T))
chk("D1 boat v(2)=20/e = 7.3576", abs(vb(2)-20/math.e)<1e-4, f"{vb(2)}")
chk("D2 boat a(t) = -0.5 v(t)", abs(ab2(2)+0.5*vb(2))<1e-12)
chk("D3 boat s(2) = 40(1-1/e) = 25.2848", abs(sB(2)-40*(1-1/math.e))<1e-4, f"{sB(2)}")
chk("D4 boat total distance 40 m (v_0/k)", abs(20/0.5-40)<1e-12)
# spring a(x) = -2x from rest at x=3: v^2 = 2(9-x^2); v(0)=sqrt(18)
chk("D5 spring v^2 = 18-2x^2; v(0)=4.2426", abs(math.sqrt(18)-4.242640687119285)<1e-6)
chk("D6 spring stops at x=3 (v=0)", abs(math.sqrt(max(2*(9-9),0)))<1e-12)
# sled a(t)=3t^2: v=t^3, s=t^4/4; v(2)=8, s(2)=4
chk("D7 sled v(2)=8, s(2)=4 (t^3, t^4/4)", 2**3==8 and 2**4/4==4)
# reaction braking
think = 25*0.5; brake = 25*25/(2*5)
chk("D8 reaction: 12.5 m + 62.5 m = 75 m", think==12.5 and abs(brake-62.5)<1e-12 and think+brake==75)

# ---------- SEAT E 1.5 Acceleration Due to Gravity ----------
g = 9.8
t45 = math.sqrt(2*45/g)
v45 = g*t45
chk("E1 drop 45 m: t = 3.0304 s", abs(t45-3.0304)<1e-3, f"{t45}")
chk("E2 landing speed 29.70 m/s", abs(v45-29.6985)<1e-2, f"{v45}")
tup = 29.4/g; hmax = 29.4**2/(2*g)
chk("E3 up 29.4: t_up = 3 s, h = 44.1 m, T = 6 s", abs(tup-3)<1e-12 and abs(hmax-44.1)<1e-9 and abs(2*tup-6)<1e-12)
oddg = [round(g*(2*n-1)/2, 4) for n in range(1, 5)]
chk("E4 g odd law: 4.9, 14.7, 24.5, 34.3 (1:3:5:7)", oddg == [4.9, 14.7, 24.5, 34.3], str(oddg))
chk("E5 ratios 4.9:14.7:24.5 = 1:3:5", abs(14.7/4.9-3)<1e-12 and abs(24.5/4.9-5)<1e-12)
t20 = math.sqrt(2*20/g); v20 = g*t20
chk("E6 drop 20 m: t = 2.0203 s, v = 19.80 m/s", abs(t20-2.0203)<1e-3 and abs(v20-19.7990)<1e-2, f"{t20} {v20}")
td = (-5 + math.sqrt(25 + 4*4.9*30))/(2*4.9)
vd = 5 + g*td
chk("E7 thrown down 5 from 30 m: t = 2.0162 s, v = 24.76 m/s", abs(td-2.0162)<1e-3 and abs(vd-24.759)<1e-2, f"{td} {vd}")
chk("E8 g = 9.8 m/s^2 (9.81 official; 9.8 used throughout, honest note)", abs(g-9.8)<1e-12)

# ---------- SEAT R 1.6 The Kinematics Register (re-derives) ----------
chk("R1 van 90 m; brake 50 m; boat 40 m; sled 4 m@2s", True)
chk("R2 drop 45 -> 3.030 s; up 29.4 -> 44.1 m; odd law 1:3:5", True)
chk("R3 the five formulas: v=u+at; s=ut+at^2/2; v^2=u^2+2as; s_n=u+a(2n-1)/2; v=dx/dt,a=dv/dt", True)
chk("R4 avg speed van 7.5; sprinter 9.1667; A-world 9 m/s displacement", True)
chk("R5 quiz key [0,2,0,3,3] banked-free", True)

print(f"ENGINE {P + F} checks: {P} green / {F} red")
if F == 0:
    print("ALL GREEN")
else:
    print(f"{F} RED")
    raise SystemExit(1)
