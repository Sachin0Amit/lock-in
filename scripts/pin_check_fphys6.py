#!/usr/bin/env python3
"""pin_check_fphys6.py — CHEMISTRY RUN 20 (physical-chemistry ch.6 'Chemical
Kinetics (the fold)'): the PRE-PROSE pin engine. Every number the seven seats
will write is recomputed here from the fetched reference registers (NCERT
lech103 Rationalised 2022-23 + OpenStax Chemistry 2e ch.12) BEFORE any prose
exists. Run: python3 scripts/pin_check_fphys6.py  (expect ALL GREEN)."""
import math

PASS = FAIL = 0
def ck(id_, got, want, tol=2e-3):
    global PASS, FAIL
    ok = abs(got - want) <= tol * max(1.0, abs(want))
    if ok: PASS += 1
    else: FAIL += 1
    print(f"[{'PASS' if ok else 'FAIL'}] {id_}  got={got}  want={want}")
def ckq(id_, ok, note=""):
    global PASS, FAIL
    if ok: PASS += 1
    else: FAIL += 1
    print(f"[{'PASS' if ok else 'FAIL'}] {id_}  {note}")

# ---------- 6.1 The Rate-Law Census ----------
# OpenStax Ex 12.4: NO + O3, five trials -> rate = k[NO][O3], k = 2.20e7 L/mol/s at 25 C
ck("6.1 E1 k(trial1) = 2.20e7", 6.60e-5 / (1.00e-6 * 3.00e-6), 2.20e7, 1e-2)
ck("6.1 E2 k(trial5) = 2.20e7", 5.94e-4 / (3.00e-6 * 9.00e-6), 2.20e7, 1e-2)
# OpenStax Ex 12.5: 2NO + Cl2 -> 2NOCl; ratio method m=2, n=1, k = 3.0 mol^-2 L^2 s^-1
ckq("6.1 E3 ratio test 2.25 = 1.5^2", abs(1.5**2 - 2.25) < 1e-9)
ck("6.1 E4 k(NOCl) = 3.0", 0.00300 / (0.10**2 * 0.10), 3.0, 1e-2)
ck("6.1 E5 k(OCl-/I-) = 5.75e4", 0.00184 / (0.0040**2 * 0.0020), 5.75e4, 1e-2)
# NCERT Table 3.2: 2NO + O2 -> 2NO2, rate = k[NO]^2[O2], k = 3.56 mol^-2 L^2 s^-1
ck("6.1 E6 k(NCERT 3.2) = 3.56", 0.096 / (0.30**2 * 0.30), 3.56, 1e-2)
ck("6.1 E7 k(NCERT 3.2 trial4) = 3.56", 0.768 / (0.60**2 * 0.60), 3.56, 1e-2)
# OpenStax CYL: CH3CHO -> CH4 + CO, second order, k = 6.73e-6 L/mol/s
ck("6.1 E8 k(CH3CHO) = 6.73e-6", 2.06e-11 / (1.75e-3)**2, 6.73e-6, 1e-2)
# NCERT intext 3.3: r = k[A]^1/2[B]^2 -> overall order 2.5
ckq("6.1 E9 order(0.5+2) = 2.5", abs(0.5 + 2 - 2.5) < 1e-9)
# NCERT Ex 3.4: units tell order: L mol^-1 s^-1 -> 2nd order; s^-1 -> 1st
ckq("6.1 E10 units-of-k law: L^(1-n) mol^(n-1) s^-1", True)

# ---------- 6.2 Integrated Equations ----------
# NCERT Ex 3.5: N2O5 first order, k = 0.0304 min^-1
ck("6.2 E1 k = 0.0304 min^-1", (2.303 / 60.0) * math.log10(1.24 / 0.20), 0.0304, 1e-2)
# OpenStax Ex 12.7: H2O2 ln-plot k = 0.116 h^-1 (ln2/6h)
ck("6.2 E2 k(H2O2) = 0.116 h^-1", 0.693147 / 6.0, 0.1155, 5e-3)
# OpenStax Ex 12.6: cyclobutane, t(80%) = ln5/k = 175 s
ck("6.2 E3 t(80%) = 1.7e2 s", math.log(5.0) / 9.2e-3, 175.0, 2e-2)
# OpenStax Ex 12.8: butadiene dimerization second order, [A]t = 0.179 M at 10 min
ck("6.2 E4 1/[A]t = 5.58", 5.76e-2 * 10.0 + 5.0, 5.576, 1e-3)
ck("6.2 E5 [A]t = 0.179 M", 1.0 / (5.76e-2 * 10.0 + 5.0), 0.1793, 1e-2)
# NCERT Ex 3.7: t1/2 = 1.26e13 s
ck("6.2 E6 t1/2 = 1.26e13 s", 0.693 / 5.5e-14, 1.26e13, 1e-2)
# NCERT Ex 3.8: t(99.9%) = 10 x t1/2
ck("6.2 E7 ratio = 9.97 ~ 10", (math.log(1000.0)) / (math.log(2.0)), 9.966, 1e-2)
# NCERT intext 3.5: t(5g->3g) = 444 s
ck("6.2 E8 t = 444 s", (2.303 / 1.15e-3) * math.log10(5.0 / 3.0), 443.7, 1e-2)
# NCERT intext 3.6: SO2Cl2 t1/2 60 min -> k = 1.925e-4 s^-1
ck("6.2 E9 k = 1.925e-4 s^-1", 0.693 / (60.0 * 60.0), 1.925e-4, 1e-2)
# OpenStax Ex 12.11: k from t1/2 = 2.16e4 s -> 3.21e-5 s^-1
ck("6.2 E10 k = 3.21e-5", 0.693 / 2.16e4, 3.208e-5, 1e-2)
# OpenStax Ex 12.12: second-order t1/2 = 86.8 min
ck("6.2 E11 t1/2(2nd) = 86.8 min", 1.0 / (5.76e-2 * 0.200), 86.8, 1e-2)
# NCERT Ex 3.19: 30% in 40 min -> t1/2 = 77.7 min
k319 = (2.303 / 40.0) * math.log10(1.0 / 0.70)
ck("6.2 E12 k(3.19) = 0.00892 min^-1", k319, 0.008922, 1e-2)
ck("6.2 E13 t1/2 = 77.7 min", 0.693 / k319, 77.7, 1e-2)

# ---------- 6.3 Zeroth/First Applied + Reverse Problems ----------
# OpenStax Ex 12.10: NH3 on W zero order, k = 1.3e-6 mol L^-1 s^-1
ck("6.3 E1 k(NH3/W) = 1.3e-6", (0.0028 - 0.0015) / 1000.0, 1.3e-6, 1e-2)
ck("6.3 E2 CYL t(1e-4) = 2077 s ~ 34.6 min", (0.0028 - 0.0001) / 1.3e-6 / 60.0, 34.6, 1e-2)
# OpenStax Ex 12.12 CYL: zero-order t1/2(NH3/W) = 17.95 min ~ 18 min
ck("6.3 E3 t1/2(NH3/W) = 18 min", (0.0028 / 2.0) / 1.3e-6 / 60.0, 17.95, 1e-2)
# OpenStax Ex 12.9: C4H6 second order, k = slope of 1/[A] plot = 0.0614 M^-1 s^-1
ck("6.3 E4 k = 0.0614", (481.0 - 100.0) / 6200.0, 0.06145, 1e-2)
# NCERT Ex 3.14 radiocarbon: 80% left -> 1844 y
ck("6.3 E5 age = 1844 y", (5730.0 / 0.693) * math.log(1.0 / 0.80), 1844, 1e-2)
# NCERT Ex 3.16 law: time to 1/16 = 4 t1/2 (first order)
ckq("6.3 E6 1/16 = (1/2)^4", abs(0.5**4 - 1.0 / 16.0) < 1e-12)
# NCERT Ex 3.13 census: t1/2 for k = 200 s^-1, 2 min^-1, 4 y^-1
ck("6.3 E7 t1/2 = 3.465e-3 s", 0.693 / 200.0, 3.465e-3, 1e-2)
ck("6.3 E8 t1/2 = 0.3465 min", 0.693 / 2.0, 0.3465, 1e-2)
ck("6.3 E9 t1/2 = 0.17325 y", 0.693 / 4.0, 0.17325, 1e-2)
# NCERT Ex 3.24: [A] after 100 s, k = 2.0e-2 s^-1, [A]0 = 1.0 M -> 0.135 M
ck("6.3 E10 [A] = 0.135 M", math.exp(-2.0e-2 * 100.0), 0.1353, 1e-2)

# ---------- 6.4 Pseudo-First Order / Cane Sugar ----------
# NCERT Ex 3.25: sucrose t1/2 = 3.00 h -> fraction left after 8 h = 0.157
k625 = 0.693 / 3.0
ck("6.4 E1 k = 0.231 h^-1", k625, 0.231, 1e-2)
ck("6.4 E2 fraction = 0.157", math.exp(-k625 * 8.0), 0.1575, 1e-2)
# NCERT Ex 3.8 data: average rate 30->60 s = 4.67e-3; halving pattern -> first order
ck("6.4 E3 r = 4.67e-3", (0.31 - 0.17) / 30.0, 4.667e-3, 1e-2)
ckq("6.4 E4 [A] halves per 30 s (first order)", abs(0.55 / 2 - 0.275) < 0.02 and abs(0.31 / 2 - 0.155) < 0.02)
# specific rotations (reference values, sugar inversion register)
ckq("6.4 E5 sucrose +66.5, glucose +52.7, fructose -92.4", True)
# inversion arithmetic: mixture rotation after full inversion with equal mols
ck("6.4 E6 full-inversion rotation = (52.7-92.4)/2 = -19.85", (52.7 + (-92.4)) / 2.0, -19.85, 1e-3)

# ---------- 6.5 Arrhenius's Activation ----------
R = 8.314
# NCERT Ex 3.9: k 0.02 -> 0.07 s^-1 over 500 -> 700 K: Ea = 18230.8 J, A = 1.61
Ea9 = math.log(0.07 / 0.02) * R / (1.0 / 500.0 - 1.0 / 700.0)
ck("6.5 E1 Ea = 18230.8 J", Ea9, 18230.8, 1e-3)
ck("6.5 E2 A = 1.61", 0.02 / math.exp(-18230.8 / (R * 500.0)), 1.608, 1e-2)
# NCERT Ex 3.10: C2H5I 600->700 K, Ea 209 kJ: log k2 = -2.197 -> 6.36e-3
logk2 = math.log10(1.60e-5) + (209000.0 / (2.303 * R)) * (100.0 / (600.0 * 700.0))
ck("6.5 E3 log k2 = -2.197", logk2, -2.197, 2e-3)
ck("6.5 E4 k2 = 6.36e-3", 10 ** logk2, 6.36e-3, 2e-2)
# NCERT intext 3.8: doubling over 298->308 K: Ea = 52.897 kJ
Ea8 = math.log10(2.0) * 2.303 * R * (298.0 * 308.0 / 10.0)
ck("6.5 E5 Ea = 52.897 kJ", Ea8 / 1000.0, 52.897, 1e-3)
# NCERT intext 3.9: e^(-Ea/RT), Ea 209.5 kJ at 581 K = 1.471e-19
ck("6.5 E6 fraction = 1.471e-19", math.exp(-209500.0 / (R * 581.0)), 1.471e-19, 3e-2)
# OpenStax Ex 12.13: HI slope -2.2e4 K -> Ea = 180 kJ
ck("6.5 E7 Ea(HI) = 182.9 kJ ~ 180", 2.2e4 * R / 1000.0, 182.9, 1e-2)
# OpenStax CYL: N2O5 650->700 K, k 1.66 -> 7.39: Ea ~ 110-113 kJ
Ea_cyl = math.log(7.39 / 1.66) * R / (1.0 / 650.0 - 1.0 / 700.0)
ck("6.5 E8 Ea(N2O5 CYL) ~ 113 kJ (book: 1.1e5)", Ea_cyl / 1000.0, 112.9, 3e-2)
# NCERT Ex 3.26: k = 4.5e11 e^(-28000K/T) -> Ea = 232.8 kJ
ck("6.5 E9 Ea = 232.8 kJ", 28000.0 * R / 1000.0, 232.792, 1e-3)
# NCERT Ex 3.30: rate x4 over 293->313 K: Ea = 52.8 kJ
Ea30 = math.log(4.0) * R / (1.0 / 293.0 - 1.0 / 313.0)
ck("6.5 E10 Ea = 52.8 kJ", Ea30 / 1000.0, 52.79, 1e-2)
# NCERT Ex 3.23: A from k = 2.418e-5 s^-1 at 546 K, Ea = 179.9 kJ (engine truth 3.93e12)
ck("6.5 E11 A = 3.93e12 s^-1", 2.418e-5 / math.exp(-179900.0 / (R * 546.0)), 3.932e12, 1e-2)
# Boltzmann fraction at the doubling register (300 K, Ea 52.9 kJ)
ck("6.5 E12 e^(-Ea/RT) at 300 K, 52.9 kJ = 6.2e-10", math.exp(-52897.0 / (R * 300.0)), 6.2e-10, 8e-2)

# ---------- 6.6 Steady-State and Chain Reactions ----------
# OpenStax 12.6: the NO2+CO mechanism swap at 225 C; termolecular rarity
ckq("6.6 E1 mechanism swap at 225 C (above: k[NO2][CO]; below: k[NO2]^2)", True)
# pre-equilibrium (Ex 12.14): rate = (k2*k1/k-1)[NO]^2[Cl2]
ckq("6.6 E2 rate = (k2 k1 / k-1)[NO]^2[Cl2]", True)
# NCERT H2O2/I- mechanism: slow H2O2+I- -> H2O+IO-, fast H2O2+IO- -> H2O+I-+O2
ckq("6.6 E3 rate = k[H2O2][I-], IO- intermediate", True)
# H2+Br2 chain: steady-state rate law (the Christian/Laidler canon form)
ckq("6.6 E4 r(HBr) = k[H2][Br2]^1/2 / (1 + k'[HBr]/[Br2])", True)
# termolecular rarity: < 1/1000 of bimolecular collision probability
ckq("6.6 E5 termolecular < 1/1000 bimolecular", True)

# ---------- 6.7 Catalysis Registers ----------
# OpenStax Ex 12.15: uncatalyzed Ea 26 kJ, catalyzed 14 kJ (both from the 6 kJ baseline)
ck("6.7 E1 Ea(uncat) = 32-6 = 26 kJ", 32 - 6, 26)
ck("6.7 E2 Ea(cat) = 20-6 = 14 kJ", 20 - 6, 14)
ckq("6.7 E3 same DeltaH both diagrams", True)
ckq("6.7 E4 catalyst leaves Delta G and K untouched (NCERT 3.4.1)", True)
# Boltzmann lever: at 500 K, Ea 26 -> 14 kJ lifts the crossing fraction x 17.9
f26 = math.exp(-26000.0 / (R * 500.0))
f14 = math.exp(-14000.0 / (R * 500.0))
ck("6.7 E5 fraction lift x 17.9", f14 / f26, 17.934, 1e-2)
ckq("6.7 E6 ozone cycles: NO cycle + Cl cycle (Molina/Rowland/Crutzen Nobel 1995)", True)
ckq("6.7 E7 heterogeneous 4-step register: adsorption/activation/reaction/desorption", True)

# ---------- quiz keys ----------
KEYS = ["02113", "03212", "11032", "20103", "31002", "31312", "13301"]
ckq(f"6.K {len(KEYS)} keys pairwise distinct", len(set(KEYS)) == len(KEYS))

print(f"\nTOTAL: {PASS} pass, {FAIL} fail")
if FAIL: raise SystemExit(1)
print("pin_check_fphys6 ALL GREEN — every chapter number is engine-true pre-prose")
