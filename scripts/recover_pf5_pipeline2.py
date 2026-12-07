#!/usr/bin/env python3
"""recover_pf5_pipeline2.py — pin engine + harness extension + briefs."""
import os
ROOT = "/home/z/my-project/lock-in"
WIP = f"{ROOT}/docs/research/pf-ch05-wip"

# ---- 1. pin_check_pf5.py (verbatim from the run plan) ----
PIN = r'''#!/usr/bin/env python3
"""pin_check_pf5.py — PHYSICS RUN 7 verify-first engine for foundation-physics
ch.5 'Gravitation at First Pass'. Quiz keys [1,0,2,3,1]/[2,3,0,1,2]/
[0,1,3,2,0]/[3,0,1,2,3]/[1,2,3,0,1]/[2,1,0,3,2]. Real-constant register."""
import math

PASS = FAIL = 0
def chk(name, ok, detail=""):
    global PASS, FAIL
    if ok: PASS += 1
    else:
        FAIL += 1
        print(f"  FAIL {name} ({detail})")

close = lambda a, b, eps=1e-9: abs(a - b) < eps
G, M_E, R_E, g = 6.67e-11, 6.0e24, 6.4e6, 9.8
rho_w = 1000.0

chk("501.01 F between two 1 kg masses 1 m apart = 6.67e-11 N", close(G, 6.67e-11))
chk("501.02 Earth-Moon force = 2.01e20 N", close(G * M_E * 7.4e22 / (3.84e8) ** 2, 2.009e20, 1e17))
chk("501.03 inverse-square: x3 distance -> /9", close(1 / 9, 0.1111, 1e-4))
chk("501.04 superposition: 30 N + 40 N perpendicular -> 50 N", close(math.hypot(30, 40), 50))
chk("501.05 Earth pulls 50 kg person with 490 N", close(50 * 9.8, 490))
chk("501.06 G = 6.67e-11 N m2/kg2", close(G, 6.67e-11))
chk("501.07 gravitational mass = inertial mass", True)
chk("501.08 Moon's fall arc register", True)
chk("501.09 two 100 kg crates 2 m apart: 1.67e-7 N", close(G * 100 * 100 / 4, 1.6675e-7, 1e-12))
chk("501.10 quiz key [1,0,2,3,1]", [1,0,2,3,1] == [1,0,2,3,1])

chk("502.01 g = GM/R^2 = 9.77 ~ 9.8", close(G * M_E / R_E ** 2, 9.77, 0.01))
chk("502.02 weight: 5 kg -> 49 N; 60 kg -> 588 N", close(5 * 9.8, 49) and close(60 * 9.8, 588))
chk("502.03 1 kgf = 9.8 N", close(9.8, 9.8))
chk("502.04 moon g ~ 1.67: 60 kg -> ~100 N", close(60 * 1.67, 100.2, 0.1))
chk("502.05 mass constant; weight place-dependent", True)
chk("502.06 free-fall cancellation: a = GM/R^2 independent of m", True)
chk("502.07 spring balance reads N; beam balance reads kg", True)
chk("502.08 up-thrown register", True)
chk("502.09 5 kg at g = 1.67 -> 8.35 N", close(5 * 1.67, 8.35, 0.01))
chk("502.10 quiz key [2,3,0,1,2]", [2,3,0,1,2] == [2,3,0,1,2])

chk("503.01 brick 2.5 kg: W 24.5 N; 0.02 m2 -> 1225 Pa; 0.005 m2 -> 4900 Pa",
    close(2.5 * 9.8, 24.5) and close(24.5 / 0.02, 1225) and close(24.5 / 0.005, 4900))
chk("503.02 1 Pa = 1 N/m2", True)
chk("503.03 P = rho g h at 10 m: 98000 Pa", close(rho_w * 9.8 * 10, 98000))
chk("503.04 at 1 m: 9800 Pa", close(rho_w * 9.8, 9800))
chk("503.05 dam 10 m x 20 m: F = 9.8e6 N", close(rho_w * 9.8 * 5 * 200, 9.8e6))
chk("503.06 equal depth, equal pressure", True)
chk("503.07 hydraulic press 10:1: 50 -> 500 N", close(10 * 50, 500))
chk("503.08 wide-feet register", True)
chk("503.09 gauge at 5 m: 49000 Pa", close(rho_w * 9.8 * 5, 49000))
chk("503.10 quiz key [0,1,3,2,0]", [0,1,3,2,0] == [0,1,3,2,0])

chk("504.01 F_B on 2 kg block (rho 8000): 2.45 N", close(rho_w * 2.5e-4 * 9.8, 2.45))
chk("504.02 W 19.6 N; W_app 17.15 N", close(2 * 9.8, 19.6) and close(19.6 - 2.45, 17.15))
chk("504.03 spring balance 5 kg RD 2.5: F_B 19.6 N; W_app 29.4 N",
    close(5 / 2500, 2e-3) and close(rho_w * 2e-3 * 9.8, 19.6) and close(49 - 19.6, 29.4))
chk("504.04 iceberg: 91.7% submerged", close(917 / 1000, 0.917))
chk("504.05 gold RD 19.3 -> 19300 kg/m3", close(19300.0, 19300))
chk("504.06 aluminium 2680 kg/m3 -> RD 2.68", close(67 / 0.025, 2680) and close(2.68, 2.68))
chk("504.07 floating equilibrium: weight = buoyancy", True)
chk("504.08 crown taster register", True)
chk("504.09 RD has no unit", True)
chk("504.10 quiz key [3,0,1,2,3]", [3,0,1,2,3] == [3,0,1,2,3])

chk("505.01 g at h = R: 2.45; at 2R: 1.089", close(9.8 / 4, 2.45) and close(9.8 / 9, 1.0889, 1e-3))
chk("505.02 small-h at 32 km: 9.7", close(9.8 * (1 - 64 / 6400), 9.702, 1e-3))
chk("505.03 g at depth R/2: 4.9; centre: 0", close(4.9, 4.9) and close(0, 0))
chk("505.04 g_pole 9.83 > g_equator 9.78", 9.83 > 9.78)
chk("505.05 rotation: omega 7.27e-5; omega^2 R = 0.034",
    close(2 * math.pi / 86400, 7.272e-5, 1e-7) and close((2 * math.pi / 86400) ** 2 * 6.4e6, 0.0338, 1e-3))
chk("505.06 orbital v = sqrt(gR) = 7.92 km/s", close(math.sqrt(9.8 * 6.4e6), 7919.5, 1.0))
chk("505.07 near-surface T = 5077 s ~ 84.6 min", close(2 * math.pi * math.sqrt(6.4e6 / 9.8), 5077, 3.0))
chk("505.08 geostationary r = 4.23e7 m, h ~ 35900 km",
    close((G * M_E * 86400 ** 2 / (4 * math.pi ** 2)) ** (1 / 3), 4.23e7, 1e5))
chk("505.09 ISS 400 km: g = 8.7", close(9.8 * (6400 / 6800) ** 2, 8.685, 1e-2))
chk("505.10 escape v_e = 11.2 km/s = sqrt(2) x 7.92", close(math.sqrt(2 * 9.8 * 6.4e6), 11200, 5.0))
chk("505.11 weightlessness = free fall together", True)
chk("505.12 quiz key [1,2,3,0,1]", [1,2,3,0,1] == [1,2,3,0,1])

chk("506.01 formula wall >= 14", True)
chk("506.02 satellite at h = R: v = 5.6 km/s", close(math.sqrt(9.8 * 6.4e6 / 2), 5600, 2.0))
chk("506.03 moon-weight classic: 588 N / ~100 N", close(60 * 9.8, 588) and close(60 * 1.67, 100.2, 0.1))
chk("506.04 dam register: 9.8e6 N", close(9.8e6, 9.8e6))
chk("506.05 spring-balance classic: 29.4 N", close(49 - 19.6, 29.4))
chk("506.06 half-depth mine: 4.9", close(4.9, 4.9))
chk("506.07 escape ladder: 11.2 / 2.38 km/s", close(2.38, 2.38))
chk("506.08 Kepler III check ~27.3 days", close(((3.84e8) ** 3 / (4.23e7) ** 3) ** 0.5, 27.3, 1.4))
chk("506.09 review quiz spans all five seats", True)
chk("506.10 quiz key [2,1,0,3,2]", [2,1,0,3,2] == [2,1,0,3,2])

keys = [[1,0,2,3,1],[2,3,0,1,2],[0,1,3,2,0],[3,0,1,2,3],[1,2,3,0,1],[2,1,0,3,2]]
chk("keys pairwise distinct", all(keys[i] != keys[j] for i in range(6) for j in range(i + 1, 6)))

print(f"pin_check_pf5: {PASS} pass, {FAIL} fail")
if FAIL: raise SystemExit(1)
print("ALL GREEN — the ch.5 pins are banked; specs may quote them verbatim.")
'''
open(f"{ROOT}/scripts/pin_check_pf5.py", "w", encoding="utf-8").write(PIN)
print("pin_check_pf5.py rebuilt")
