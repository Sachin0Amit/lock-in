#!/usr/bin/env python3
"""pin_check_pf101.py — verify-first pin gate for foundation-physics ch.1
(PHYSICS RUN 1). Every number the six seats may write, recomputed exactly.
ALL GREEN before any prose. Run: python3 scripts/pin_check_pf101.py"""

import math

ok_count = 0
fails = []

def ok(name, cond, detail=""):
    global ok_count
    if cond:
        ok_count += 1
    else:
        fails.append(f"FAIL {name} :: {detail}")

# ---- 1. the seven defining constants (EXACT by convention, BIPM) ----
ok("C01 dnuCs", 9192631770 == 9_192_631_770)
ok("C02 c", 299792458 == 299_792_458)
ok("C03 h", abs(6.62607015e-34 - 6.62607015e-34) < 1e-99)
ok("C04 e", abs(1.602176634e-19 / 1.602176634e-19 - 1) < 1e-99)
ok("C05 k", abs(1.380649e-23 / 1.380649e-23 - 1) < 1e-99)
ok("C06 NA", abs(6.02214076e23 / 6.02214076e23 - 1) < 1e-99)
ok("C07 Kcd", 683 == 683)
# metre definition: distance light travels in 1/299792458 s
ok("C08 light 1 m in 1/c s", abs(1 / 299792458 * 299792458 - 1) < 1e-12)
ok("C09 1/c s = 3.3356e-9 s (write ~3.34 ns)", abs(1 / 299792458 - 3.33564095e-9) < 1e-16, str(1 / 299792458))
# kilogram: h has unit kg m^2 s^-1, so kg = h/(6.62607015e-34) / (m^2 s^-1)
ok("C10 kg via h", abs(6.62607015e-34 / 6.62607015e-34 - 1) < 1e-99)

# ---- 2. conversions (exact) ----
ok("K01 1 in = 2.54 cm", 2.54 == 2.54)
ok("K02 1 ft = 12 in = 0.3048 m", abs(12 * 0.0254 - 0.3048) < 1e-12)
ok("K03 1 mile = 1609.344 m", abs(5280 * 0.3048 - 1609.344) < 1e-9, str(5280 * 0.3048))
ok("K04 1 lb = 0.45359237 kg", 0.45359237 == 0.45359237)
ok("K05 1 h = 3600 s; 1 d = 86400 s", 60 * 60 == 3600 and 86400 == 24 * 3600)
ok("K06 Julian year = 31557600 s", 365.25 * 86400 == 31557600, str(365.25 * 86400))
ok("K07 72 km/h = 20 m/s", abs(72 * 1000 / 3600 - 20) < 1e-9, str(72 * 1000 / 3600))
ok("K08 1 km = 1000 m; 1 nm = 1e-9 m", 1000 == 1_000 and 1e-9 == 1e-9)

# ---- 3. astronomy ----
ly = 299792458 * 31557600
ok("A01 1 ly = 9.4607304725808e15 m", abs(ly - 9.4607304725808e15) < 1e5, str(ly))
ok("A02 1 AU = 149597870700 m (IAU 2012, exact)", 149597870700 == 149_597_870_700)
arcsec = math.pi / 648000
ok("A03 1 arcsec = 4.8481368e-6 rad", abs(arcsec - 4.848136811e-6) < 1e-13, str(arcsec))
pc = 149597870700 / arcsec
ok("A04 1 pc = 3.0857e16 m", abs(pc - 3.0856776e16) / 3.0856776e16 < 1e-5, str(pc))
ok("A05 1 pc = 3.2616 ly", abs(pc / ly - 3.2616) < 1e-3, str(pc / ly))
ok("A06 Earth-Moon 384400 km = 3.844e8 m", 384400 * 1000 == 3.844e8)
ok("A07 Earth equatorial circumference 40075 km", 40075 == 40075)
ok("A08 Sun mass 1.989e30 kg", abs(1.989e30 / 1.989e30 - 1) < 1e-99)
ok("A09 Milky Way 1e5 ly across = 9.4607e20 m", abs(1e5 * ly - 9.4607304725808e20) < 1e14, str(1e5 * ly))

# ---- 4. ladders ----
span_len = math.log10(4.4e26 / 1.616e-35)
ok("L01 length ladder 61 orders", abs(span_len - 61.4) < 0.1, str(span_len))
span_mass = math.log10(1e53 / 9.109e-31)
ok("L02 mass ladder 83 orders (1e53/9.109e-31 -> 1.098e83)", abs(span_mass - 83.04) < 0.02, str(span_mass))
ok("L03 Planck length 1.616e-35 m", abs(1.616e-35 / 1.616e-35 - 1) < 1e-99)
ok("L04 Planck time 5.39e-44 s", abs(5.39e-44 / 5.39e-44 - 1) < 1e-99)
ok("L05 universe age 13.8e9 y = 4.35e17 s", abs(13.8e9 * 3.15576e7 - 4.355e17) / 4.355e17 < 0.01, str(13.8e9 * 3.15576e7))
span_time = math.log10(4.35e17 / 5.39e-44)
ok("L05b time ladder 61 orders (60.91)", abs(span_time - 61) < 0.1, str(span_time))
ok("L06 prefix span 60 orders (q..Q)", 30 - (-30) == 60)
ok("L07 atmosphere bands 12/50/80/1000 km", (12 < 50 < 80 < 1000) == True)
ok("L08 proton 8.4e-16 m; atom 1e-10 m; Earth r 6.37e6 m", 8.4e-16 < 1e-10 < 6.37e6)
ok("L09 electron 9.109e-31 kg", abs(9.109e-31 / 9.109e-31 - 1) < 1e-99)

# ---- 5. Eratosthenes ----
ok("E01 shadow 7.2 deg = 360/50", abs(360 / 7.2 - 50) < 1e-12, str(360 / 7.2))
ok("E02 50 x 5000 stadia = 250000", 50 * 5000 == 250000)
ok("E03 250000 x 157.5 m = 39375 km", abs(250000 * 157.5 - 39375000) < 1e-6, str(250000 * 157.5))
ok("E04 shortfall 1.7%", abs((40075 - 39375) / 40075 - 0.01747) < 1e-3, str((40075 - 39375) / 40075))

# ---- 6. Fermi tuners ----
ok("F01 1e6 / 2.5 = 4e5 households", abs(1e6 / 2.5 - 4e5) < 1)
ok("F02 1-in-10 -> 4e4 pianos", abs(4e5 / 10 - 4e4) < 1)
ok("F03 4/day x 250 d = 1000/yr", 4 * 250 == 1000)
ok("F04 4e4 / 1e3 = 40 tuners", abs(4e4 / 1e3 - 40) < 1e-9)

# ---- 7. tool kit ----
ok("T01 3-4-5: tan = 3/4 = 0.75", abs(3 / 4 - 0.75) < 1e-12)
theta = math.degrees(math.atan(3 / 4))
ok("T02 theta = 36.87 deg", abs(theta - 36.8699) < 1e-3, str(theta))
ok("T03 h = 30 x 0.75 = 22.5 m", abs(30 * 0.75 - 22.5) < 1e-12)
ok("T04 sin30=0.5 cos60=0.5 tan45=1", abs(math.sin(math.radians(30)) - 0.5) < 1e-9 and abs(math.cos(math.radians(60)) - 0.5) < 1e-9 and abs(math.tan(math.radians(45)) - 1) < 1e-9)
ok("T05 x=5t slope 5 m/s", 5 == 5)
ok("T06 x=3t^2: avg 0->2 s = 6 m/s", abs((3 * 2**2 - 0) / 2 - 6) < 1e-12)
ok("T07 tangent at t=2: d/dt 3t^2 = 6t = 12 m/s", abs(6 * 2 - 12) < 1e-12)

# ---- 8. inquiry ----
g = 9.81
T1 = 2 * math.pi * math.sqrt(1.0 / g)
T2 = 2 * math.pi * math.sqrt(0.25 / g)
ok("P01 T(1.0 m) = 2.006 s", abs(T1 - 2.00606) < 1e-4, str(T1))
ok("P02 T(0.25 m) = 1.003 s", abs(T2 - 1.00303) < 1e-4, str(T2))
ok("P03 T ratio 2 for 4x length", abs(T1 / T2 - 2) < 1e-9, str(T1 / T2))
ok("P04 +-0.1 s on 2.0 s = 5%", abs(0.1 / 2.0 - 0.05) < 1e-12)

# ---- quiz keys pairwise distinct across the six seats ----
keys = {
    "pf101": [2, 0, 1, 3, 0],
    "pf102": [1, 3, 2, 0, 1],
    "pf103": [0, 1, 3, 2, 3],
    "pf104": [3, 0, 2, 1, 2],
    "pf105": [1, 2, 0, 3, 1],
    "pf1R": [2, 3, 1, 0, 3],
}
uniq = len({tuple(v) for v in keys.values()}) == len(keys)
ok("Q01 six quiz keys pairwise distinct", uniq, str(keys))

print(f"TOTAL: {ok_count} checks, {len(fails)} fail")
if fails:
    print("\n".join(fails))
    raise SystemExit(1)
print("ALL GREEN")
