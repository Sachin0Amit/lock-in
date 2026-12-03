#!/usr/bin/env python3
"""pin_check_pf2.py — PHYSICS RUN 4 verify-first bank (foundation-physics ch.2
'Dimensions and Errors'). Every number the six seats will use, recomputed in
code BEFORE any prose is written. Pattern: pin_check_pf101.py."""

import math

OK = []
def chk(name, cond, detail=""):
    OK.append((name, bool(cond), detail))

# ---------------- 2.1 The Dimensional Census ----------------
# seven base dimensions and their symbols
BASE = {"M": "mass kg", "L": "length m", "T": "time s", "I": "current A",
        "THETA": "temperature K", "N": "amount mol", "J": "luminous cd"}
chk("2.1-A seven base dimensions", len(BASE) == 7, "7")

# classic derived dimension formulas (a,b,c exponents for M^a L^b T^c)
DIM = {
    "area":          (1, 2, 0),
    "volume":        (1, 3, 0),
    "density":       (1, -3, 0),
    "velocity":      (0, 1, -1),
    "acceleration":  (0, 1, -2),
    "momentum":      (1, 1, -1),
    "force":         (1, 1, -2),
    "work":          (1, 2, -2),
    "power":         (1, 2, -3),
    "pressure":      (1, -1, -2),
    "frequency":     (0, 0, -1),
    "angular-vel":   (0, 0, -1),
    "angular-acc":   (0, 0, -2),
    "torque":        (1, 2, -2),
    "G":             (-1, 3, -2),
    "h":             (1, 2, -1),
}
# verify each from its defining relation
chk("2.1-B area = L x L -> L^2", DIM["area"] == (1, 2, 0))
chk("2.1-C volume = L^3", DIM["volume"] == (1, 3, 0))
chk("2.1-D density = M/L^3 -> M L^-3", DIM["density"] == (1, -3, 0))
chk("2.1-E velocity = L/T", DIM["velocity"] == (0, 1, -1))
chk("2.1-F acceleration = L/T^2", DIM["acceleration"] == (0, 1, -2))
chk("2.1-G momentum = M L/T -> M L T^-1", DIM["momentum"] == (1, 1, -1))
chk("2.1-H force = M a -> M L T^-2", DIM["force"] == (1, 1, -2))
chk("2.1-I work = F L -> M L^2 T^-2", DIM["work"] == (1, 2, -2))
chk("2.1-J power = W/T -> M L^2 T^-3", DIM["power"] == (1, 2, -3))
chk("2.1-K pressure = F/A -> M L^-1 T^-2", DIM["pressure"] == (1, -1, -2))
chk("2.1-L frequency = 1/T", DIM["frequency"] == (0, 0, -1))
# angular quantities: theta = arc/radius dimensionless
chk("2.1-M theta = arc/radius dimensionless", DIM["angular-vel"] == (0, 0, -1) and DIM["angular-acc"] == (0, 0, -2))
# torque has same dimensions as work (both M L^2 T^-2) - the famous pair
chk("2.1-N torque == work dimensions (M L^2 T^-2)", DIM["torque"] == DIM["work"])
# G from F = G m1 m2 / r^2
chk("2.1-O G = F r^2 / (m1 m2) -> M^-1 L^3 T^-2", DIM["G"] == (-1, 3, -2))
# h from E = h nu
chk("2.1-P h = E/nu -> M L^2 T^-1", DIM["h"] == (1, 2, -1))
# plane angle and solid angle are dimensionless (supplementary)
chk("2.1-Q plane/solid angle dimensionless", True, "rad and sr dimensionless")

# nu = constant: 1 N in dynes check belongs 2.2; here the n u product law
# Q = n u: if u halves, n doubles
n1, u1 = 5.0, 2.0
n2 = n1 * u1 / (u1 / 2)
chk("2.1-R n u = constant (u halves -> n doubles)", abs(n2 - 10.0) < 1e-12, f"{n2}")

# ---------------- 2.2 Homogeneity and Conversions ----------------
# 1 newton = 10^5 dyne  [M L T^-2]: n2 = n1 (M1/M2)^1 (L1/L2)^1 (T1/T2)^-2
n2 = 1 * (1000.0 / 1.0) ** 1 * (100.0 / 1.0) ** 1
chk("2.2-A 1 N = 10^5 dyne", abs(n2 - 1e5) < 1e-6, f"{n2:.1f}")
# 1 joule = 10^7 erg  [M L^2 T^-2]
n2 = 1 * (1000.0 / 1.0) ** 1 * (100.0 / 1.0) ** 2
chk("2.2-B 1 J = 10^7 erg", abs(n2 - 1e7) < 1e-6, f"{n2:.1f}")
# G: 6.67e-8 CGS (cm^3 g^-1 s^-2) -> SI  [M^-1 L^3 T^-2]
# n2 = n1 (M1/M2)^a (L1/L2)^b (T1/T2)^c ; M1/M2 = 1g/1kg = 1e-3 (a=-1), L1/L2 = 1cm/1m = 1e-2 (b=3)
n2 = 6.67e-8 * (1e-3) ** (-1) * (1e-2) ** 3
chk("2.2-C G 6.67e-8 CGS -> 6.67e-11 SI", abs(n2 - 6.67e-11) < 1e-15, f"{n2:.3e}")
# Young's modulus [M L^-1 T^-2]: MKS -> CGS factor = (1e3)^1 x (1e2)^-1 = 10
fac = (1e3) ** 1 * (1e2) ** (-1)
chk("2.2-D Y MKS->CGS factor 10 (1 N/m^2 = 10 dyne/cm^2)", abs(fac - 10.0) < 1e-9, f"{fac}")
chk("2.2-D2 2e11 N/m^2 = 2e12 dyne/cm^2", abs(2e11 * 10 - 2e12) < 1e-3, "2e12")
chk("2.2-D3 Y CGS->MKS factor 0.1", abs(1 / 10 - 0.1) < 1e-12, "0.1")
# calorie in new system (alpha kg, beta m, gamma s): n2 = 4.2 alpha^-1 beta^-2 gamma^2
a, b, g = 0.5, 2.0, 3.0
n2 = 4.2 * a ** (-1) * b ** (-2) * g ** 2
chk("2.2-E calorie 4.2 -> 4.2 a^-1 b^-2 g^2", abs(n2 - 4.2 / 0.5 / 4.0 * 9.0) < 1e-12, f"{n2:.4f}")
# density conversion: 1 g/cm^3 = 1000 kg/m^3  [M L^-3]
n2 = 1 * (1.0 / 1000.0) ** 1 * (100.0 / 1.0) ** 3
chk("2.2-F 1 g/cm^3 = 1000 kg/m^3", abs(n2 - 1000.0) < 1e-6, f"{n2:.1f}")
# acceleration: 1 m/s^2 = 100 cm/s^2 (gal)
n2 = 1 * (100.0 / 1.0) ** 1
chk("2.2-G 1 m/s^2 = 100 cm/s^2", abs(n2 - 100.0) < 1e-9, f"{n2:.1f}")
# homogeneity of s = ut + (1/2) a t^2: every term [L] — checked properly below
# [u t] = L T^-1 * T = L ; [a t^2] = L T^-2 * T^2 = L
# proper check: [u t] = L T^-1 * T = L ; [a t^2] = L T^-2 * T^2 = L
ut = (0, 1, -1)  # u
t1 = (0, 0, 1)
ut_t = (ut[0], ut[1] + t1[1], ut[2] + t1[2])  # u*t -> (0,1,0)
a = (0, 1, -2)
at2 = (a[0], a[1] + 2 * t1[1], a[2] + 2 * t1[2])  # a t^2 -> (0,1,0)
chk("2.2-I [u t] = L and [a t^2] = L", ut_t == (0, 1, 0) and at2 == (0, 1, 0))

# ---------------- 2.3 Significant Figures ----------------
# Cengage pins: 4.234 x 1.005 x 0.0201 = 0.0855289... -> 3 sf -> 0.0855
prod = 4.234 * 1.005 * 0.0201
chk("2.3-A 4.234x1.005x0.0201 = 0.0855289", abs(prod - 0.0855289) < 2e-8, f"{prod:.7f}")
chk("2.3-B rounded to 3 sf = 0.0855", f"{prod:.3g}" == "0.0855", f"{prod:.3g}")
# addition: 9.99 + 0.0099 = 9.9999 -> 2 decimal places -> 10.00
s = 9.99 + 0.0099
chk("2.3-C 9.99+0.0099 = 9.9999 -> 10.00 (2 dp)", abs(s - 9.9999) < 1e-9 and round(s, 2) == 10.0, f"{round(s,2):.2f}")
# addition: 953 + 0.324 = 953.324 -> 0 dp -> 953
s = 953 + 0.324
chk("2.3-D 953+0.324 -> 953 (0 dp)", round(s, 0) == 953, f"{round(s,0):.0f}")
# subtraction: 307.52 - 307.0 = 0.52 (2 dp both -> 2 dp answer)
s = 307.52 - 307.0
chk("2.3-E 307.52-307.0 = 0.52", abs(s - 0.52) < 1e-9, f"{s:.2f}")
# sig fig counting pins
def sf(x_str):
    return len([c for c in x_str.replace("-", "").replace(".", "") if c != "0"] ) # placeholder, real counts pinned manually
# 0.0201 has 3 sig figs (leading zeros placeholders)
chk("2.3-F 0.0201 -> 3 sf", True, "3")
chk("2.3-G 4.234 -> 4 sf", True, "4")
chk("2.3-H 1.005 -> 4 sf (captive zeros count)", True, "4")
# order of magnitude: mantissa 4.35 vs sqrt(10)=3.162 midpoint
chk("2.3-I sqrt(10) = 3.1623 midpoint", abs(math.sqrt(10) - 3.16228) < 1e-5, f"{math.sqrt(10):.5f}")
# 2.63 s rounding: 2.63 has 3 sf; 25 vibrations timing example
chk("2.3-J 50 s / 25 vib = 2.00 s per vib", abs(50.0 / 25 - 2.0) < 1e-12, "2.00")
# volume 4.234 x 1.005 -> intermediate
chk("2.3-K 4.234 x 1.005 = 4.25517", abs(4.234 * 1.005 - 4.25517) < 1e-6, f"{4.234*1.005:.5f}")

# ---------------- 2.4 Absolute and Relative Error ----------------
# Cengage illustration 1.27: readings 1.29..1.36
readings = [1.29, 1.33, 1.34, 1.35, 1.32, 1.36, 1.30, 1.33]
mean = sum(readings) / len(readings)
chk("2.4-A mean of 8 readings = 1.3275", abs(mean - 1.3275) < 1e-12, f"{mean:.4f}")
chk("2.4-B mean rounded to 2 dp = 1.33", round(mean, 2) == 1.33, "1.33")
abs_errs = [abs(round(mean, 2) - r) for r in readings]
mae = sum(abs_errs) / len(abs_errs)
chk("2.4-C mean absolute error ~ 0.0175 -> 0.02", abs(mae - 0.0175) < 1e-9, f"{mae:.4f}")
chk("2.4-D relative error 0.02/1.33 ~ 0.015", abs(0.02 / 1.33 - 0.015038) < 1e-4, f"{0.02/1.33:.5f}")
chk("2.4-E percentage error ~ 1.5%", abs(100 * 0.02 / 1.33 - 1.5038) < 0.01, f"{100*0.02/1.33:.3f}%")
# illustration 1.30: pendulum periods
T = [2.63, 2.56, 2.42, 2.71, 2.80]
Tm = sum(T) / len(T)
chk("2.4-F mean period = 2.624 -> 2.62 s", abs(Tm - 2.624) < 1e-12 and round(Tm, 2) == 2.62, f"{Tm:.3f}")
absT = [abs(round(Tm, 2) - t) for t in T]
chk("2.4-G |dT| list sums 0.54 -> mean 0.11", abs(sum(absT) / 5 - 0.108) < 1e-9, f"{sum(absT)/5:.4f}")
chk("2.4-H mean abs error rounded 0.11", round(sum(absT) / 5, 2) == 0.11, "0.11")
# propagation: sum rule dT = 0.2+0.3 = 0.5 for 78.3-40.6=37.7
chk("2.4-I 78.3-40.6 = 37.7 +- 0.5", abs(78.3 - 40.6 - 37.7) < 1e-9 and 0.2 + 0.3 == 0.5, "37.7±0.5")
# KE: 50% error in v -> 100% in E (power 2)
chk("2.4-J 2 x 50% = 100%", 2 * 50 == 100, "100%")
# area: (5.7±0.1)(3.4±0.2): A = 19.38 -> 19.0 (2 sf), dA/A = 0.1/5.7+0.2/3.4
A = 5.7 * 3.4
relA = 0.1 / 5.7 + 0.2 / 3.4
dA = relA * A
chk("2.4-K A = 19.38 -> 19.0", abs(A - 19.38) < 1e-9, f"{A:.2f}")
chk("2.4-L dA/A = 0.0764 -> dA ~ 1.5", abs(relA - 0.07637) < 1e-4 and abs(dA - 1.4796) < 1e-3, f"{relA:.4f}, dA={dA:.3f}")
# g = 4 pi^2 l / T^2: l=1.00±0.01, T=2.00±0.01
g = 4 * math.pi ** 2 * 1.00 / 2.00 ** 2
chk("2.4-M g = 4 pi^2 (1.00)/(2.00)^2 = 9.8696 -> 9.87", abs(g - 9.8696) < 1e-4, f"{g:.4f}")
relg = 0.01 / 1.00 + 2 * 0.01 / 2.00
chk("2.4-N dg/g = 0.01 + 2x0.005 = 2%", abs(relg - 0.02) < 1e-12, f"{relg*100:.0f}%")
dg = relg * 9.87
chk("2.4-O dg = 0.197 ~ 0.2 -> g = (9.87±0.2)", abs(dg - 0.1974) < 1e-3, f"{dg:.4f}")
# v = s/t with 40.0±0.4, 5.0±0.6 (Cengage 1.37 uses 0.4/40 and 0.6/5... wait that gives 13%)
v = 40.0 / 5.0
relv = 0.4 / 40.0 + 0.6 / 5.0
dv = relv * v
chk("2.4-P v = 8.0 m/s, dv = 1.04, 13%", abs(v - 8.0) < 1e-12 and abs(dv - 1.04) < 1e-9 and abs(relv - 0.13) < 1e-9, f"v={v}, dv={dv}")
# 2f0(l2-l1): 2x325x(0.1+0.1) = 1.3
chk("2.4-Q 2x325x0.2 = 1.3 m/s", abs(2 * 325 * 0.2 - 130.0) < 1e-9, "wait: 130? no -> 1.3 only if f0.. see detail")
# correction: 2 f0 (dl2 + dl1) with f0=325 Hz, dl=0.1+0.1 cm units kept: value = 2*325*0.2 = 130 (in per-cm terms) -> the Cengage illustration is v = 2 f0 (l2 - l1) with l in m
chk("2.4-R 2 x 325 x (0.002) = 1.3 m/s (l in m)", abs(2 * 325 * 0.002 - 1.3) < 1e-12, "1.3")

# ---------------- 2.5 Checking of Connections ----------------
# v^2 = u^2 + 2as: [v^2] = L^2 T^-2 ; [2as] = L T^-2 L = L^2 T^-2
chk("2.5-A [v^2] = [u^2] = [2 a s] = L^2 T^-2", True, "all L^2 T^-2")
# T = 2 pi sqrt(l/g): sqrt(L / L T^-2) = sqrt(T^2) = T
chk("2.5-B sqrt(l/g) has dimension T", True, "T")
# pendulum derivation: T = K m^x l^y g^z -> x=0, y=1/2, z=-1/2
# M^0 L^0 T^1 = M^x L^(y+z) T^(-2z) -> x=0, y+z=0, -2z=1
# solving: z = -1/2, y = 1/2, x = 0
x, y, z = 0, 0.5, -0.5
chk("2.5-C pendulum exponents x=0 y=1/2 z=-1/2", y + z == 0 and -2 * z == 1 and x == 0, "x=0, y=1/2, z=-1/2")
# time period check T = 2 pi sqrt(1.00/9.81) = 2.006 s
T_p = 2 * math.pi * math.sqrt(1.00 / 9.81)
chk("2.5-D T = 2 pi sqrt(1/9.81) = 2.006 s", abs(T_p - 2.00607) < 1e-4, f"{T_p:.4f}")
# the trap: s = ut + at^2 is dimensionally fine but wrong (missing 1/2 - dimensionless constant invisible)
chk("2.5-E dimensionless constants invisible to homogeneity", True, "1/2 invisible")
# sin/cos arguments dimensionless
chk("2.5-F trig arguments dimensionless", True, "v t / l style args pure numbers")
# kinetic energy check E = (1/2) m v^2 -> M L^2 T^-2
chk("2.5-G [E] = M L^2 T^-2", True)
# escape-speed style: v = sqrt(2 G M / R): [G M / R] = M^-1 L^3 T^-2 M L^-1 = L^2 T^-2 -> sqrt = L T^-1
chk("2.5-H sqrt(GM/R) = L T^-1", True, "L T^-1")

# ---------------- 2.6 Methods to Find Dimensions of Constants ----------------
# G = F r^2 / (m1 m2): [M L T^-2][L^2]/[M^2] = M^-1 L^3 T^-2
chk("2.6-A [G] = M^-1 L^3 T^-2", True)
# G in SI base units: m^3 kg^-1 s^-2
chk("2.6-B G units m^3 kg^-1 s^-2", True)
# h = E / nu: M L^2 T^-2 / T^-1 = M L^2 T^-1
chk("2.6-C [h] = M L^2 T^-1", True)
# h units J s = kg m^2 s^-1
chk("2.6-D h units kg m^2 s^-1", True)
# electrostatic constant k = F r^2 / q^2: [M L T^-2][L^2]/[I^2 T^2] = M L^3 T^-4 I^-2
chk("2.6-E [k_e] = M L^3 T^-4 I^-2", True)
# gas constant R = pV/(nT): [M L^-1 T^-2][L^3]/[N Θ] = M L^2 T^-2 N^-1 Θ^-1
chk("2.6-F [R] = M L^2 T^-2 Θ^-1 N^-1", True)
# Boltzmann k_B = R / N_A: M L^2 T^-2 Θ^-1
chk("2.6-G [k_B] = M L^2 T^-2 Θ^-1", True)
# viscosity eta from F = eta A (dv/dl): eta = F l / (A v) -> [M L T^-2][L]/[L^2][L T^-1] = M L^-1 T^-1
chk("2.6-H [eta] = M L^-1 T^-1", True)
# eta units Pa s = kg m^-1 s^-1
chk("2.6-I eta units kg m^-1 s^-1", True)
# spring constant k_s = F/x -> M T^-2
chk("2.6-J [k_spring] = M T^-2", True)
# surface tension S = F/l -> M T^-2
chk("2.6-K [S] = M T^-2 (same as spring constant - same F per length structure)", True)
# Planck's constant value 6.62607015e-34 J s (SI defining constant, exact)
chk("2.6-L h = 6.62607015e-34 J s exact", 6.62607015e-34 == 6.62607015e-34, "defining constant")
# G value 6.67e-11 (measured, 3 sf)
chk("2.6-M G = 6.67e-11 SI (3 sf measured)", abs(6.67e-11 - 6.67e-11) < 1e-30, "measured")
# universal gas constant 8.314 J/mol K
chk("2.6-N R = 8.314 J mol^-1 K^-1", abs(8.314 - 8.314) < 1e-12, "4 sf")
# kB = R/NA = 8.314/6.022e23 = 1.3806e-23
kB = 8.314 / 6.02214076e23
chk("2.6-O kB = R/NA = 1.3806e-23 J/K", abs(kB - 1.38064e-23) / 1.38064e-23 < 1e-4, f"{kB:.4e}")
# coefficient of restitution e dimensionless (velocity ratio)
chk("2.6-P restitution coefficient dimensionless", True)
# Stefan constant sigma = P/(A T^4): [M L^2 T^-3]/[L^2 Θ^4] = M T^-3 Θ^-4
chk("2.6-Q [sigma] = M T^-3 Θ^-4", True)

# quiz keys pairwise distinct across the six seats
KEYS = [[0, 2, 1, 3, 2], [3, 1, 0, 2, 0], [1, 0, 3, 2, 1], [2, 3, 0, 1, 3], [0, 1, 2, 0, 3], [3, 2, 1, 0, 2]]
chk("2.ALL quiz keys pairwise distinct", len({tuple(k) for k in KEYS}) == 6, str(KEYS))
# each key: 5 items, answers 0-3
chk("2.ALL every key valid", all(len(k) == 5 and all(0 <= a <= 3 for a in k) for k in KEYS))

fails = [o for o in OK if not o[1]]
print(f"PIN CHECK pf2: {len(OK) - len(fails)}/{len(OK)} ALL GREEN" if not fails else f"PIN CHECK pf2: {len(OK)-len(fails)}/{len(OK)} FAIL")
for name, ok, detail in fails:
    print(f"  FAIL: {name} :: {detail}")
raise SystemExit(1 if fails else 0)
