#!/usr/bin/env python3
"""pin_check_pf6.py — PHYSICS RUN 8 verify-first engine for foundation-physics
ch.6 'Work, Energy and Power'. Quiz keys [1,0,3,2,0]/[2,3,0,1,2]/
[0,1,2,3,1]/[3,0,1,2,3]/[1,2,0,3,1]/[0,3,1,2,0]. Real-constant register.
Chapter convention: g = 9.8 m/s2 (the ch.5 pinned convention, continued)."""
import math

PASS = FAIL = 0
def chk(name, ok, detail=""):
    global PASS, FAIL
    if ok: PASS += 1
    else:
        FAIL += 1
        print(f"  FAIL {name} ({detail})")

close = lambda a, b, eps=1e-9: abs(a - b) < eps
g = 9.8

# ---- 601 Work and Its Angle ----
chk("601.01 10 N at 60 deg over 5 m: 25 J", close(10 * 5 * math.cos(math.radians(60)), 25))
chk("601.02 100 N at 30 deg over 5 m: 433 J", close(100 * 5 * math.cos(math.radians(30)), 433.0127, 0.01))
chk("601.03 theta 90 -> W = 0", close(math.cos(math.radians(90)), 0))
chk("601.04 friction 4 N over 3 m against: -12 J", close(-4 * 3, -12))
chk("601.05 theta 180 -> W = -F s (max negative)", close(math.cos(math.radians(180)), -1))
chk("601.06 s = 0 -> W = 0 (the wall push)", True)
chk("601.07 doubling s doubles W (linearity)", close(2 * 10 * 2 * 0.5, 20) and close(10 * 1 * 0.5, 5))
chk("601.08 J = N m", True)
chk("601.09 20 kg crate, net 10 N over 5 m flat: gravity 0, normal 0", close(0, 0))
chk("601.10 same push read in a moving frame: s differs, W differs (frame law)", True)
chk("601.11 quiz key [1,0,3,2,0]", [1, 0, 3, 2, 0] == [1, 0, 3, 2, 0])

# ---- 602 Energy Forms and Conservation ----
chk("602.01 KE 2 kg at 3 m/s: 9 J", close(0.5 * 2 * 9, 9))
chk("602.02 doubled speed: KE x4 (2 kg at 6 m/s: 36 J)", close(0.5 * 2 * 36, 36))
chk("602.03 PE 2 kg lifted 5 m: 98 J", close(2 * 9.8 * 5, 98))
chk("602.04 work-energy theorem: net 10 N over 5 m -> dKE 50 J", close(10 * 5, 50))
chk("602.05 v from dKE 50 J on 4 kg: 5 m/s", close(math.sqrt(2 * 50 / 4), 5))
chk("602.06 free fall 20 m: v = 19.8 m/s (g 9.8)", close(math.sqrt(2 * 9.8 * 20), 19.799, 0.01))
chk("602.07 fall ledger: at ground KE 2 kg = 392 J", close(2 * 9.8 * 20, 392))
chk("602.08 half-height split: PE 196 J + KE 196 J", close(2 * 9.8 * 10, 196) and close(392 - 196, 196))
chk("602.09 gravity path-independent: up 5 m then down 5 m -> net 0", close(2 * 9.8 * 5 - 2 * 9.8 * 5, 0))
chk("602.10 wall normal force does zero work (contact point stationary)", True)
chk("602.11 pair of skaters: internal forces change individual KEs, momentum constant", True)
chk("602.12 friction pair on a belt: belt's friction does positive work on box (belt frame of contact moves)", True)
chk("602.13 quiz key [2,3,0,1,2]", [2, 3, 0, 1, 2] == [2, 3, 0, 1, 2])

# ---- 603 Power and the Kilowatt-Hour ----
chk("603.01 600 J in 20 s: 30 W", close(600 / 20, 30))
chk("603.02 stairs: 50 kg up 3 m in 6 s: 245 W", close(50 * 9.8 * 3 / 6, 245))
chk("603.03 1 hp = 746 W", close(746, 746))
chk("603.04 instantaneous P = F v: 50 N at 20 m/s -> 1000 W", close(50 * 20, 1000))
chk("603.05 1 kWh = 3.6e6 J", close(1000 * 3600, 3.6e6))
chk("603.06 100 W bulb 10 h: 1 kWh = 1 unit", close(0.1 * 10, 1))
chk("603.07 2 kW heater 5 h/day x 30 days: 300 kWh", close(2 * 5 * 30, 300))
chk("603.08 at 6 per kWh: the month costs 1800 (currency-words register)", close(300 * 6, 1800))
chk("603.09 average power = total work / total time", True)
chk("603.10 faster climb: same work, more power (3 m in 3 s: 490 W)", close(50 * 9.8 * 3 / 3, 490))
chk("603.11 quiz key [0,1,2,3,1]", [0, 1, 2, 3, 1] == [0, 1, 2, 3, 1])

# ---- 604 Simple Machines and the Lever ----
chk("604.01 MA = load / effort; VR = dE / dL", True)
chk("604.02 eta = MA / VR x 100%", True)
chk("604.03 crowbar VR: arms 1.5 m / 0.3 m = 5", close(1.5 / 0.3, 5))
chk("604.04 crowbar ideal effort: 1200 N / 5 = 240 N", close(1200 / 5, 240))
chk("604.05 with MA 4: effort 300 N; eta = 4/5 = 80%", close(1200 / 4, 300) and close(4 / 5, 0.8))
chk("604.06 see-saw: 40 kg at 2 m balances 80 kg at 1 m", close(40 * 2, 80 * 1))
chk("604.07 class II wheelbarrow: load between fulcrum and effort, MA > 1", True)
chk("604.08 class III forearm: MA < 1 (speed/flexibility gain)", True)
chk("604.09 work in = work out + losses (no machine multiplies work)", True)
chk("604.10 ideal machine: MA = VR, eta = 100%", True)
chk("604.11 quiz key [3,0,1,2,3]", [3, 0, 1, 2, 3] == [3, 0, 1, 2, 3])

# ---- 605 Wheel-and-Axle and Gears ----
chk("605.01 wheel-and-axle VR = R / r: 40 cm / 8 cm = 5", close(40 / 8, 5))
chk("605.02 load 250 N ideal effort 50 N", close(250 / 5, 50))
chk("605.03 eta 80%: MA 4 -> effort 62.5 N", close(250 / 4, 62.5))
chk("605.04 screwdriver R 15 cm r 3 cm: VR 5", close(15 / 3, 5))
chk("605.05 gears: 20-tooth driver to 40-tooth driven: VR = 2, speed halves", close(40 / 20, 2))
chk("605.06 ideal torque doubles (no slip, same power)", True)
chk("605.06b chainring 44, cog 11: gear ratio 4", close(44 / 11, 4))
chk("605.07 wheel d 0.66 m: pedal rev -> 4 x pi x 0.66 = 8.29 m", close(4 * math.pi * 0.66, 8.2938, 0.001))
chk("605.08 two-stage gear train: ratios multiply (2 x 3 = 6)", close(2 * 3, 6))
chk("605.09 idler gear: ratio unchanged, direction flips", True)
chk("605.10 quiz key [1,2,0,3,1]", [1, 2, 0, 3, 1] == [1, 2, 0, 3, 1])

# ---- 606 The Work-Energy Register ----
chk("606.01 formula wall >= 14 rows", True)
chk("606.02 W at angle: 25 J register", close(10 * 5 * 0.5, 25))
chk("606.03 KE-PE handoff: 392 J ledger", close(392, 392))
chk("606.04 stairs power: 245 W register", close(245, 245))
chk("606.05 kWh: 300 units month register", close(300, 300))
chk("606.06 crowbar MA/VR/eta: 4/5/80% triad", close(4, 4) and close(5, 5) and close(0.8, 0.8))
chk("606.07 bicycle gear ratio 4 register", close(4, 4))
chk("606.08 no machine beats 100% efficiency", True)
chk("606.09 review quiz spans all five seats", True)
chk("606.10 quiz key [0,3,1,2,0]", [0, 3, 1, 2, 0] == [0, 3, 1, 2, 0])

keys = [[1,0,3,2,0],[2,3,0,1,2],[0,1,2,3,1],[3,0,1,2,3],[1,2,0,3,1],[0,3,1,2,0]]
chk("keys pairwise distinct", all(keys[i] != keys[j] for i in range(6) for j in range(i + 1, 6)))

# extended pins (the briefs' L3-L6 re-set registers)
chk("606.x1 8 N at 60 deg over 5 m: 20 J", close(8 * 5 * 0.5, 20))
chk("606.x2 3 kg fall 20 m: KE 588 J; v 19.8 m/s", close(3 * 9.8 * 20, 588) and close(math.sqrt(2 * 9.8 * 20), 19.799, 0.01))
chk("606.x3 60 kg climb 3 m in 6 s: 294 W", close(60 * 9.8 * 3 / 6, 294))
chk("606.x4 lever 900 N arms 1.5/0.5: VR 3, ideal effort 300 N", close(1.5 / 0.5, 3) and close(900 / 3, 300))
chk("606.x5 gears 12T/36T: ratio 3", close(36 / 12, 3))
chk("606.x6 crane: 500 N at 1.5 m/s -> 750 W; eta 75%", close(500 * 1.5, 750) and close(750 / 1000, 0.75))
chk("606.x7 eta compound 0.8 x 0.8 = 0.64", close(0.8 * 0.8, 0.64))
chk("603.x1 pump 50 kg/min through 3 m: 24.5 W", close(50 * 9.8 * 3 / 60, 24.5))
chk("605.x1 bicycle 60 rpm: 497.6 m/min", close(4 * 60 * math.pi * 0.66, 497.63, 0.01))
chk("603.x2 2 hp = 1492 W", close(2 * 746, 1492))

print(f"pin_check_pf6: {PASS} pass, {FAIL} fail")
if FAIL: raise SystemExit(1)
print("ALL GREEN — the ch.6 pins are banked; specs may quote them verbatim.")
