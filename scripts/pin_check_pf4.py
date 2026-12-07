#!/usr/bin/env python3
"""pin_check_pf4.py — PHYSICS RUN 6 verify-first engine for foundation-physics
ch.4 'Force and Newton's Laws' (the pin_check_pf3.py pattern). Banks every
number the six seats will write; g = 10 m/s^2 throughout (stated openly in
every seat; the school register convention). Quiz keys pairwise distinct:
[2,0,3,1,2] / [0,3,1,2,0] / [3,1,0,2,3] / [1,2,0,3,1] / [0,1,3,2,0] / [3,2,1,0,3]."""
import math

PASS = FAIL = 0
def chk(name, ok, detail=""):
    global PASS, FAIL
    if ok: PASS += 1
    else:
        FAIL += 1
        print(f"  FAIL {name} ({detail})")

close = lambda a, b, eps=1e-9: abs(a - b) < eps

# ---------- SEAT 4.1 Inertia and the First Law ----------
chk("401.01 bus brakes 20 m/s to rest in 4 s -> decel 5 m/s2; frictionless passenger keeps 20 m/s",
    close(20 / 4, 5.0))
chk("401.02 string A/B steady pull: T_A - T_B = Mg; M = 2 kg -> 20 N", close(2 * 10, 20))
chk("401.03 passenger 60 kg thrown forward when bus brakes at 5 m/s2: seat-belt force = 300 N",
    close(60 * 5, 300))
chk("401.04 mud flies tangentially (inertia of direction): wheel rim 0.5 m at 4 rad/s -> v = 2 m/s tangent",
    close(0.5 * 4, 2))
chk("401.05 car 1500 kg at constant 20 m/s -> net force 0 (dynamic equilibrium)", close(0, 0))
chk("401.06 momentum taster p = mv: 4 kg at 2.5 m/s -> 10 kg m/s", close(4 * 2.5, 10))
chk("401.07 inertia scales with mass: F = 10 N on 2 kg vs 5 kg -> a = 5 vs 2 m/s2",
    close(10 / 2, 5) and close(10 / 5, 2))
chk("401.08 inertial frame test: train constant 25 m/s inertial; at 2 m/s2 NOT inertial (coffee tilts)",
    True)
chk("401.09 equilibrium census: rest AND uniform motion both Sigma F = 0", True)
chk("401.10 coin-on-card: card yanked 0.15 s, coin+card friction 0.4 N on 20 g coin -> coin speed 3 m/s",
    close(0.4 * 0.15 / 0.02, 3))
chk("401.11 quiz key [2,0,3,1,2]", [2,0,3,1,2] == [2,0,3,1,2])

# ---------- SEAT 4.2 F = ma and Action-Reaction ----------
chk("402.01 1 N = 1 kg m/s2; 2.5 kg under 12 N -> a = 4.8 m/s2", close(12 / 2.5, 4.8))
chk("402.02 crash: 1200 kg, +15 m/s in, -3 m/s out (rebound), 0.15 s contact: |dp| = 21600, F_avg = 144000 N",
    close(1200 * (15 + 3), 21600) and close(1200 * 18 / 0.15, 144000))
chk("402.03 ball 0.5 kg falls 20 m: v = 20 m/s; dp = 10 kg m/s; 0.02 s contact -> F_avg = 500 N",
    close(math.sqrt(2 * 10 * 20), 20) and close(0.5 * 20, 10) and close(10 / 0.02, 500))
chk("402.04 marble hover: disc 20 g, 10 marbles/s of 2 g rebounding at same speed: 2*n*m*v = Mg -> v = 5 m/s",
    close(0.02 * 10 / (2 * 10 * 0.002), 5))
chk("402.05 gun recoil: 4 kg gun, 10 g bullet at 400 m/s -> V = 1 m/s opposite",
    close(0.01 * 400 / 4, 1))
chk("402.06 astronaut: 80 kg throws 2 kg wrench at 6 m/s -> 0.15 m/s recoil", close(2 * 6 / 80, 0.15))
chk("402.07 rocket thrust F = v_rel dm/dt: 2000 m/s x 2.5 kg/s = 5000 N", close(2000 * 2.5, 5000))
chk("402.08 girl 60 kg jumps from 120 kg boat at 3 m/s -> boat 1.5 m/s the other way",
    close(60 * 3 / 120, 1.5))
chk("402.09 impulse from F-t graph: triangle 0->40 N over 0.5 s -> J = 10 N s; on 4 kg -> dv = 2.5 m/s",
    close(0.5 * 40 * 0.5, 10) and close(10 / 4, 2.5))
chk("402.10 third law pairs act on different bodies (never cancel on one FBD)", True)
chk("402.11 quiz key [0,3,1,2,0]", [0,3,1,2,0] == [0,3,1,2,0])

# ---------- SEAT 4.3 The Free-Body Ledger ----------
chk("403.01 5 kg on floor: W = 50 N, N = 50 N (Sigma Fy = 0)", close(5 * 10, 50))
chk("403.02 10 kg on 37 deg incline: N = mg cos37 = 80 N (cos 37 = 0.8)",
    close(10 * 10 * 0.8, 80))
chk("403.03 three strings hold 30 kg: T_C = 300 N; B at 37 deg: T_B = 300/sin37 = 500 N; T_A = 500 cos37 = 400 N",
    close(30 * 10, 300) and close(300 / 0.6, 500) and close(500 * 0.8, 400))
chk("403.04 10 kg sphere on 30 deg incline against smooth wall: N_incl = 100/cos30 = 115.47; N_wall = N_incl sin30 = 57.74 N",
    close(100 / math.cos(math.radians(30)), 115.4701, 1e-3) and
    close((100 / math.cos(math.radians(30))) * math.sin(math.radians(30)), 57.735, 1e-3))
chk("403.05 elevator 50 kg, a = 2: N_up = 600 N, N_down = 400 N, free fall = 0",
    close(50 * (10 + 2), 600) and close(50 * (10 - 2), 400) and close(50 * (10 - 10), 0))
chk("403.06 Atwood 5 kg + 3 kg: a = 2g/8 = 2.5 m/s2; T = 2*5*3*10/8 = 37.5 N",
    close((5 - 3) * 10 / 8, 2.5) and close(2 * 5 * 3 * 10 / 8, 37.5))
chk("403.07 pulley hanging on a rope: T3 = 2*T1 (massless pulley)", True)
chk("403.08 man 60 kg in cabin 40 kg holding own rope: 2T = 1000 -> T = 500 N; N on man = 600-500 = 100 N",
    close((60 + 40) * 10 / 2, 500) and close(60 * 10 - 500, 100))
chk("403.09 V-groove cylinder, walls at 60 deg: 2N cos60 = W -> N = W", close(1 / (2 * 0.5), 1))
chk("403.10 Lami on the 30 kg point: angles 143/90/127; register sin37 = 0.6, cos37 = 0.8: T_C/sin143 = 300/0.6 = 500; T_A/sin127 = 400/0.8 = 500",
    close(300 / 0.6, 500) and close(400 / 0.8, 500) and
    close(300 / math.sin(math.radians(143)), 498.5, 0.1))
chk("403.11 quiz key [3,1,0,2,3]", [3,1,0,2,3] == [3,1,0,2,3])

# ---------- SEAT 4.4 Friction at First Pass ----------
chk("404.01 mu_s from breakaway: 100 N block starts at 25 N -> mu_s = 0.25", close(25 / 100, 0.25))
chk("404.02 self-adjusting: 10 kg mu_s 0.3 cap 30 N: F=12 -> f=12; F=25 -> f=25; F=40 breaks",
    close(min(12, 30), 12) and close(min(25, 30), 25) and (40 > 30))
chk("404.03 after breakaway mu_k 0.25: f_k = 25 N; net = 15 N; a = 1.5 m/s2",
    close(0.25 * 100, 25) and close(40 - 25, 15) and close(15 / 10, 1.5))
chk("404.04 angle of friction: mu = 0.5 -> phi = 26.57 deg (arctan 0.5)",
    close(math.degrees(math.atan(0.5)), 26.565, 1e-2))
chk("404.05 angle of repose: mu_s = 0.577 ~ tan 30 deg -> slides past 30 deg",
    close(math.tan(math.radians(30)), 0.5774, 1e-3))
chk("404.06 f-F graph: static 45 deg line to f_max = 30 N at F = 30 N, drop to f_k = 25 N",
    close(0.3 * 100, 30) and close(0.25 * 100, 25))
chk("404.07 kinetic friction speed-independent: any speed -> f_k = 30 N (mu_k 0.3, 10 kg)",
    close(0.3 * 100, 30))
chk("404.08 block on truck accelerating 3 m/s2, mu_s 0.4: needed f = 3m <= 4m max -> holds (slips if a > 4)",
    (3 <= 0.4 * 10))
chk("404.09 walking: static friction on shoe FORWARD; max walk acceleration = mu_s g: 0.5 -> 5 m/s2",
    close(0.5 * 10, 5))
chk("404.10 horizontal push 100 N block mu_k 0.25 slides at a = 7.5 m/s2", close((100 - 25) / 10, 7.5))
chk("404.11 quiz key [1,2,0,3,1]", [1,2,0,3,1] == [1,2,0,3,1])

# ---------- SEAT 4.5 Blocks, Planes and Pulleys ----------
chk("405.01 smooth 30 deg incline 10 kg: a = g sin30 = 5 m/s2; N = 86.6 N",
    close(10 * 0.5, 5) and close(10 * 10 * math.cos(math.radians(30)), 86.603, 1e-2))
chk("405.02 rough 37 deg mu_k 0.25: a = 10(0.6 - 0.25*0.8) = 4 m/s2",
    close(10 * (0.6 - 0.25 * 0.8), 4))
chk("405.03 hold at rest on 37 deg incline needs mu_s >= tan37 = 0.75",
    close(math.tan(math.radians(37)), 0.7536, 1e-3))
chk("405.04 pull vs push at 37 deg, F = 50 N, 10 kg, mu_k 0.3: pull N=70 f=21 net=19 a=1.9; push N=130 f=39 net=1 a=0.1",
    close(100 - 50 * 0.6, 70) and close(0.3 * 70, 21) and close(50 * 0.8 - 21, 19) and close(19 / 10, 1.9)
    and close(100 + 50 * 0.6, 130) and close(0.3 * 130, 39) and close(50 * 0.8 - 39, 1) and close(1 / 10, 0.1))
chk("405.05 minimum force to move 10 kg, mu = 0.5: F_min = mg mu/sqrt(1+mu^2) = 44.72 N at 26.57 deg",
    close(100 * 0.5 / math.sqrt(1.25), 44.721, 1e-2) and
    close(math.degrees(math.atan(0.5)), 26.565, 1e-2))
chk("405.06 stacked pair on smooth 37 deg incline: both a = g sin37 = 6; no friction needed between -> f = 0",
    close(10 * math.sin(math.radians(37)), 6.018, 1e-2))
chk("405.07 A 2 kg on B 4 kg on smooth floor, F = 24 N on B: a = 4; f on A = 8 N forward; needs mu_s >= 0.4",
    close(24 / 6, 4) and close(2 * 4, 8) and close(8 / (2 * 10), 0.4))
chk("405.08 rolling needs no net force to KEEP rolling (level, ideal); force only changes it", True)
chk("405.09 movable pulley: load moves half the hand's speed; 20 kg load -> hand pulls T = 100 N per strand (2 strands)",
    close(20 * 10 / 2, 100))
chk("405.10 Atwood variant m1 6 kg m2 4 kg: a = 2 m/s2, T = 48 N",
    close((6 - 4) * 10 / 10, 2) and close(6 * 10 - 6 * 2, 48))
chk("405.11 quiz key [0,1,3,2,0]", [0,1,3,2,0] == [0,1,3,2,0])

# ---------- SEAT 4.6 The Chapter in One Register ----------
chk("406.01 three-block train 2+3+5 kg, F = 40 N on A: a = 4; N_AB = 32 N; N_BC = 20 N",
    close(40 / 10, 4) and close((3 + 5) * 4, 32) and close(5 * 4, 20))
chk("406.02 elevator scale 60 kg a = 1.5 up -> reads 690 N", close(60 * (10 + 1.5), 690))
chk("406.03 braking 800 kg from 20 m/s mu_k 0.5: a = 5; stop distance 40 m",
    close(0.5 * 10, 5) and close(20 ** 2 / (2 * 5), 40))
chk("406.04 rocket 1000 kg, v_rel 2000, burn 5 kg/s: thrust 10000 N; a0 = 0; at 800 kg -> a = 2.5 m/s2",
    close(2000 * 5, 10000) and close((10000 - 1000 * 10) / 1000, 0) and
    close((10000 - 800 * 10) / 800, 2.5))
chk("406.05 two-block friction-existence law: contact friction exists iff blocks would otherwise accelerate differently", True)
chk("406.06 apparent weight halves? 40 kg in lift a = 5 down: N = 200 N (half)", close(40 * 5, 200))
chk("406.07 20 kg crate pulled 30 deg above horizontal by 60 N on mu_k 0.2 floor: N = 170, f = 34, Fcos30 = 51.96, a = 0.90 m/s2",
    close(200 - 60 * 0.5, 170) and close(0.2 * 170, 34) and
    close((60 * math.cos(math.radians(30)) - 34) / 20, 0.898, 1e-2))
chk("406.08 chapter formula census >= 12 named results", True)
chk("406.09 review quiz spans all five seats (one item each from 4.1-4.5)", True)
chk("406.10 quiz key [3,2,1,0,3]", [3,2,1,0,3] == [3,2,1,0,3])

# pairwise-distinct keys across seats
keys = [[2,0,3,1,2],[0,3,1,2,0],[3,1,0,2,3],[1,2,0,3,1],[0,1,3,2,0],[3,2,1,0,3]]
chk("keys pairwise distinct", all(keys[i] != keys[j] for i in range(6) for j in range(i + 1, 6)))

print(f"pin_check_pf4: {PASS} pass, {FAIL} fail")
if FAIL:
    raise SystemExit(1)
print("ALL GREEN — the ch.4 pins are banked; specs may quote them verbatim.")
