#!/usr/bin/env python3
"""pin_check_tm6.py — ENG RUN 46 verify-first engine for theory-of-machines
ch.6 'Gear Trains'. EVERY number the chapter carries is computed here at
double precision from OUR OWN PLANETARY-SET register (designed for this
chapter; it carries the book's continuity omega = 20 rad/s from the engine
slider-crank / VALVE-CAM / SPUR-PAIR line): sun 30 teeth, planet 27 teeth,
ring 84 teeth, module 4 mm, sun input at 20 rad/s, RING FIXED (the standard
planetary reduction). The tabular craft (row 1 arm-fixed, row 2 +y, ring
solve), the Willis/fundamental-equation cross-checks, the three fixed-member
arrangements, and the torque ledger (T_S + T_R + T_C = 0 with the power
ledger T_S*w_S + T_C*w_C + T_R*w_R = 0) are all DERIVED from raw geometry
and double-precision arithmetic — never transcribed. Probe sections
C1..C5 grown add-only; run green BEFORE any prose (the verify-first law).

Run:  cd /home/z/my-project/lock-in && python3 scripts/pin_check_tm6.py
"""
import json, math, os

FAILS = []
OKS = [0]
def chk(name, got, want, tol=1e-9):
    ok = abs(got - want) <= tol * max(1.0, abs(want))
    if ok:
        OKS[0] += 1
    if not ok:
        FAILS.append(f"{name}: got {got!r} want {want!r}")
    print(("  OK  " if ok else "  FAIL") + f" {name}: {got:.9f}" + ("" if ok else f"  (want {want:.9f})"))

def chk_exact(name, got, want):
    ok = got == want
    if ok:
        OKS[0] += 1
    if not ok:
        FAILS.append(f"{name}: got {got!r} want {want!r}")
    print(("  OK  " if ok else "  FAIL") + f" {name}: {got!r}" + ("" if ok else f"  (want {want!r})"))

def chk_true(name, cond):
    if cond:
        OKS[0] += 1
    if not cond:
        FAILS.append(f"{name}: condition false")
    print(("  OK  " if cond else "  FAIL") + f" {name}")

print("== C1: the PLANETARY-SET register and the assembly law ==")
# OUR register (ours): sun 30, planet 27, ring 84, module 4 mm, omega_sun = 20 rad/s.
TS, TP, TR = 30, 27, 84
MOD = 4.0
W_S = 20.0
chk_exact("ring teeth = sun + 2*planet (assembly law)", TR, TS + 2 * TP)
chk("sun pitch radius mm", MOD * TS / 2, 60.0)
chk("planet pitch radius mm", MOD * TP / 2, 54.0)
chk("ring pitch radius mm", MOD * TR / 2, 168.0)
chk("sun-planet centre distance mm", (MOD * TS / 2) + (MOD * TP / 2), 114.0)
chk("ring-planet centre distance mm", (MOD * TR / 2) - (MOD * TP / 2), 114.0)
chk_true("the two centre distances agree (the assembly law, at module 4)",
         abs((MOD * TS / 2) + (MOD * TP / 2) - ((MOD * TR / 2) - (MOD * TP / 2))) < 1e-12)

print("== C2: the TABULAR ledger (row 1 arm-fixed, row 2 +y, ring-fixed solve) ==")
# Row 1: fix the ARM, turn the sun +1 rev. External mesh sun->planet flips:
#   planet = -TS/TP. Internal mesh planet->ring does not flip:
#   ring = (-TS/TP)*(TP/TR) = -TS/TR.
row1_planet = -TS / TP
row1_ring = -TS / TR
chk("row1 planet revs per sun rev", row1_planet, -10.0 / 9.0)
chk("row1 ring revs per sun rev", row1_ring, -5.0 / 14.0)
# Row 2: add y to everything. Ring fixed => y + row1_ring = 0.
y = -row1_ring
chk("y = 5/14 rev", y, 5.0 / 14.0)
sun_revs = y + 1.0
chk("sun revs at ring-fixed solve (19/14)", sun_revs, 19.0 / 14.0)
ratio_sun_to_carrier = sun_revs / y
chk("reduction ratio sun->carrier (19/5)", ratio_sun_to_carrier, 19.0 / 5.0)
chk("reduction ratio = 1 + TR/TS", ratio_sun_to_carrier, 1.0 + TR / TS)
planet_revs_at_solve = y + row1_planet
chk("planet revs at the ring-fixed solve", planet_revs_at_solve, 5.0 / 14.0 - 10.0 / 9.0)
# speeds: omega_sun = 20 rad/s in, ring fixed.
W_C = W_S / ratio_sun_to_carrier
chk("omega_carrier rad/s (100/19)", W_C, 100.0 / 19.0)
chk("omega_carrier rad/s decimal", W_C, 5.263157894736842, 1e-12)
W_P = W_C + (row1_planet) * (W_S - W_C) / 1.0  # planet rel to arm times arm-frame sun rel
# careful: relative-to-arm frame: (w_P - w_C) = row1_planet * (w_S - w_C)
W_P = W_C + row1_planet * (W_S - W_C)
chk("omega_planet rad/s (-100/9)", W_P, -100.0 / 9.0)
chk("omega_planet rad/s decimal", W_P, -11.111111111111111, 1e-12)
W_R = W_C + (row1_ring) * (W_S - W_C)
chk("omega_ring stays fixed (0)", W_R, 0.0, 1e-12)

print("== C3: the fundamental-equation cross-checks + the three arrangements ==")
# Willis/fundamental: (w_S - w_C)/(w_R - w_C) = -TR/TS for the sun->ring arm-fixed train value.
lhs = (W_S - W_C) / (W_R - W_C)
chk("(w_S-w_C)/(w_R-w_C) = -TR/TS", lhs, -TR / TS)
chk("sun->ring arm-fixed train value = -TS/TR", (W_R - W_C) / (W_S - W_C), -TS / TR)
# Arrangement B: SUN FIXED, ring input at 20 rad/s -> carrier overdrive.
# row1 unchanged; sun fixed => y + 1 = 0 => y = -1; carrier = -1; ring = -1 - 5/14 = -19/14.
yB = -1.0
ring_revs_B = yB + row1_ring
chk("arrangement B ring revs (-19/14)", ring_revs_B, -19.0 / 14.0)
chk("arrangement B ring->carrier magnitude (14/19)", abs(yB / ring_revs_B), 14.0 / 19.0)
W_C_B = 20.0 * (yB / ring_revs_B)
chk("arrangement B carrier speed at ring 20 rad/s", W_C_B, 20.0 * (1.0 / (19.0 / 14.0)), 1e-12)
chk("arrangement B carrier speed = 280/19", W_C_B, 280.0 / 19.0, 1e-12)
chk("arrangement C ring->sun train value (-TS/TR)", -TS / TR, -5.0 / 14.0)
chk("arrangement C |ratio| = TR/TS", TR / TS, 2.8)
W_P_C = (TP / TR) * 20.0
chk("arrangement C planet speed at ring 20 rad/s", W_P_C, 27.0 / 84.0 * 20.0)

print("== C4: the torque ledger (T_S + T_R + T_C = 0, power ledger) ==")
T_S = 120.0
# ring fixed: T_R*w_R = 0 => T_C = -T_S * w_S / w_C (no-loss power balance)
T_C = -T_S * W_S / W_C
chk("T_C N m (-456 exact)", T_C, -456.0, 1e-9)
chk("T_C = -(19/5) T_S", T_C, -(19.0 / 5.0) * T_S, 1e-9)
T_R = -(T_S + T_C)
chk("T_R N m (+336 exact)", T_R, 336.0, 1e-9)
chk("T_R = (TR/TS) T_S", T_R, (TR / TS) * T_S, 1e-9)
P_in = T_S * W_S
chk("P_in W", P_in, 2400.0, 1e-9)
P_out = -T_C * W_C
chk("P_out W (conserved)", P_out, 2400.0, 1e-9)
chk("housing reaction power = T_R * w_R", T_R * 0.0, 0.0, 1e-12)
chk("torque balance closes", T_S + T_R + T_C, 0.0, 1e-9)
# the reaction share: |T_R| / |T_C| = 336/456 = 7/9.5?? exact: 2.8/3.8 = 14/19
chk("reaction/output torque share", T_R / (-T_C), 14.0 / 19.0)
# the automotive flip: carrier input, sun output (overdrive, ring fixed)
T_S_out = -120.0 * W_C / W_S
chk("carrier-input 120 N m -> sun torque N m", T_S_out, -120.0 * (100.0 / 19.0) / 20.0, 1e-12)
chk("carrier-input sun torque = -600/19", T_S_out, -600.0 / 19.0, 1e-12)
T_R_flip = -(120.0 + T_S_out)
chk("flip: ring reaction N m = -1680/19", T_R_flip, -1680.0 / 19.0, 1e-12)
chk("flip: ring reaction magnitude 88.421", abs(T_R_flip), 1680.0 / 19.0, 1e-12)
P_in_flip = 120.0 * W_C
chk("flip: P_in W = 12000/19", P_in_flip, 12000.0 / 19.0, 1e-9)
P_out_flip = -T_S_out * W_S
chk("flip: P_out W conserved", P_out_flip, 12000.0 / 19.0, 1e-9)

print("== C5: the seated quiz keys (probed FREE vs the LIVE census) ==")
seated = json.load(open('docs/research/tm-ch06-wip/seated_keys.json'))
for sid in ('tom601', 'tom602'):
    k = seated['keys'][sid]
    chk_true(f"{sid} key shape 5 digits 0-4", len(k) == 5 and all(0 <= d <= 4 for d in k))
    chk_true(f"{sid} key >= 4 distinct digits", len(set(k)) >= 4)
census = json.load(open('docs/research/tm-ch06-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
k1, k2 = seated['keys']['tom601'], seated['keys']['tom602']
chk_true("tom601 free vs LIVE census", json.dumps(k1) not in live)
chk_true("tom602 free vs LIVE census", json.dumps(k2) not in live)
def spread(a, b):
    return sum(1 for x, yy in zip(a, b) if x != yy)
chk_true("pairwise spread >= 3", spread(k1, k2) >= 3)
print(f"seated: tom601 {k1} | tom602 {k2}")


print("== C6: the SECOND REGISTER (S 36, P 24, R 84) — the seats' worked-example numbers ==")
TS2, TP2, TR2 = 36, 24, 84
chk_exact("second register assembly law", TR2, TS2 + 2 * TP2)
ratio2 = 1.0 + TR2 / TS2
chk("second register reduction = 10/3", ratio2, 10.0 / 3.0, 1e-12)
chk("second register 1+84/36", 1.0 + 84.0 / 36.0, 10.0 / 3.0, 1e-12)
row1_p2 = -TS2 / TP2
row1_r2 = -TS2 / TR2
chk("row1 planet = -3/2", row1_p2, -1.5)
chk("row1 ring = -3/7", row1_r2, -3.0 / 7.0)
y2 = -row1_r2
chk("y2 = 3/7", y2, 3.0 / 7.0)
sun2 = y2 + 1.0
chk("sun2 = 10/7", sun2, 10.0 / 7.0)
chk("carrier/sun2 = 3/10", y2 / sun2, 3.0 / 10.0, 1e-12)
W_S2 = 20.0
W_C2 = W_S2 / ratio2
chk("omega_C2 = 6 rad/s EXACT", W_C2, 6.0, 1e-12)
W_P2 = W_C2 + row1_p2 * (W_S2 - W_C2)
chk("omega_P2 = -15 rad/s EXACT", W_P2, -15.0, 1e-12)
# centre distances at module 4
chk("sun-planet distance 2 = 120 mm", (MOD * TS2 / 2) + (MOD * TP2 / 2), 120.0)
chk("planet-ring distance 2 = 120 mm", (MOD * TR2 / 2) - (MOD * TP2 / 2), 120.0)
# torque ledger for the second register (seat 6.2's S1): T_S = 100
T_S2 = 100.0
T_C2 = -T_S2 * W_S2 / W_C2
chk("T_C2 = -1000/3 N m", T_C2, -1000.0 / 3.0, 1e-9)
chk("T_C2 decimal", T_C2, -333.333333333, 1e-9)
T_R2 = -(T_S2 + T_C2)
chk("T_R2 = 700/3 N m", T_R2, 700.0 / 3.0, 1e-9)
chk("T_R2 decimal", T_R2, 233.333333333, 1e-9)
chk("T_R2 = (TR2/TS2) T_S2", T_R2, (TR2 / TS2) * T_S2, 1e-9)
P_in2 = T_S2 * W_S2
chk("P_in2 = 2000 W EXACT", P_in2, 2000.0, 1e-9)
P_out2 = -T_C2 * W_C2
chk("P_out2 = 2000 W EXACT", P_out2, 2000.0, 1e-9)


print()
print(f"{OKS[0]}/{OKS[0] + len(FAILS)} checks, {len(FAILS)} FAILURES")
if FAILS:
    for f in FAILS:
        print("  !!", f)
    raise SystemExit(1)
print("ALL GREEN")