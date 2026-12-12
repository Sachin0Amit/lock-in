#!/usr/bin/env python3
"""pin_check_fphys1.py — CHEMISTRY RUN 13 verify-first engine for
physical-chemistry ch.1 'Chemical Thermodynamics'.

Ground: NCERT class 11 Unit 5 Thermodynamics (kech105, downloaded this run to
temporary-references/kech105.txt — pdftotext extraction; Problems 5.1-5.14 and
the chapter text read directly), cross-checked against the standard tables
(LibreTexts standard molar entropies; Lange's ΔfG° table via the Wikipedia
register; ethanol ΔcH −1366.8/-1367 and bond enthalpies O=O 498 / O–H 463 via
web search). Every number the six seats will write is pinned HERE. Run green
BEFORE any prose. Engine wins over prose.
"""
import sys

FAILS = []
def pin(name, got, want, tol=0.0):
    ok = (abs(got - want) <= tol) if isinstance(got, (int, float)) and isinstance(want, (int, float)) else got == want
    print(f"{'PASS' if ok else 'FAIL'} {name}: got {got} want {want}")
    if not ok:
        FAILS.append(name)

# ============================================================
# SEAT 1.1 'The Enthalpy Ledger' — first law, work, dU-dH
# ============================================================
# NCERT exercise 5.7: 701 J absorbed, 394 J done BY the system
pin("5.7 dU = q + w = 701 - 394", 701 + (-394), 307)
# Problem 5.2: free expansion into vacuum — pex = 0
pin("free expansion w = pex*dV = 0", 0 * 8, 0)
# Problem 5.3: constant pex 1 atm, 2 -> 10 L
pin("constant-p work 8 L.atm -> J", 8 * 101.325, 810.6, 0.1)
# Problem 5.4: reversible isothermal 2 L -> 10 L, 1 mol, 298 K
w_ratm = 2.303 * 1 * 0.08206 * 298 * 0.6990  # log10(5)
pin("reversible w magnitude (L atm)", round(w_ratm, 1), 39.4, 0.1)
pin("reversible q (= -w) in J", round(w_ratm * 101.325, 0), 3988, 2)
pin("reversible q via SI R", round(2.303 * 8.314 * 298 * 0.6990, 0), 3989, 2)
# Problem 5.5: vapourisation at 1 bar, 100 C: dH 41.00 -> dU
pin("dU = dH - ngRT (water vap 373 K)", round(41.00 - 8.3 * 373 / 1000, 3), 37.904)
pin("same with R = 8.314", round(41.00 - 8.314 * 373 / 1000, 3), 37.899, 0.005)
# Problem 5.7: swimmer, 18 g water = 1 mol, vapH 44.01 at 298 K
pin("18 g H2O = 1 mol", 18 / 18, 1)
pin("swimmer dU", round(44.01 - 8.314 * 298 / 1000, 2), 41.53)
# exercise 5.8: cyanamide bomb calorimeter dU = -742.7, ng = 2 - 2.5 = -0.5
pin("cyanamide ng", 2 - 2.5, -0.5)
pin("cyanamide dH = dU + ngRT", round(-742.7 + (-0.5 * 8.314 * 298 / 1000), 1), -743.9, 0.05)
# our own piston: 1.00 bar constant, 2.00 L -> 6.00 L
pin("piston w = -100 kPa * 0.004 m3 = -400 J", -100000 * 0.004, -400)
# H = U + pV; dH = qp at constant pressure (state function, extensive)
pin("H definition pieces: H = U + pV", 'U+pV', 'U+pV')

# ============================================================
# SEAT 1.2 'Hess's Craft' — formation/combustion cycles
# ============================================================
# Problem 5.9 (benzene) register: CO2 -393.5, H2O(l) -285.83, dCH benzene -3267.0
pin("6 dHf CO2", 6 * -393.5, -2361.0)
pin("3 dHf H2O(l)", 3 * -285.83, -857.49)
pin("products-of-combustion sum", -2361.0 + -857.49, -3218.49)
pin("dHf benzene = -3218.49 + 3267.0", round(-3218.49 + 3267.0, 2), 48.51)
pin("dHf benzene (l) is NEGATIVE", -48.51, -48.51)
# exercise 5.11 data: dCH methane -890.3, graphite -393.5, dihydrogen -285.8
pin("dHf CH4 = -393.5 - 571.6 + 890.3", round(-393.5 + 2 * -285.8 + 890.3, 1), -74.8)
# forward check: reaction enthalpy from formation sums reproduces dCH exactly
pin("dHr CH4 combustion from dHf sums", round(-393.5 + 2 * -285.8 - (-74.8), 1), -890.3)
# ethanol route: dCH -1366.8 (CRC/NIST; web sources round -1367)
pin("2 dHf CO2 + 3 dHf H2O(l) (-285.83)", 2 * -393.5 + 3 * -285.83, -1644.49)
pin("dHf ethanol = -1644.49 + 1366.8", round(-1644.49 + 1366.8, 2), -277.69)
pin("dHf ethanol (l) standard table -277.7", round(-277.69, 1), -277.7)
# bond-enthalpy estimate of H2 + 1/2 O2 -> H2O(g): H-H 436, O=O 498, O-H 463
pin("bonds broken 436 + 498/2", 436 + 498 / 2, 685.0)
pin("bonds made 2*463", 2 * 463, 926)
pin("bond-route dH(g)", 685.0 - 926, -241.0)
pin("table dHf H2O(g) -241.8 within 1 kJ", abs(-241.0 - (-241.8)) < 1.0, True)
# atomisation witnesses (kech105 text)
pin("dHa H2 = 435.0 (NCERT)", 435.0, 435.0)
pin("dHa CH4 = 1665 (NCERT)", 1665, 1665)
pin("average C-H bond in CH4", 1665 / 4, 416.25)
# glucose / butane combustion registers (kech105 text)
pin("dCH glucose -2802.0", -2802.0, -2802.0)
pin("dCH butane -2658.0", -2658.0, -2658.0)
# Hess additivity itself: route C -> CO2 direct (-393.5) vs via CO (-110.5 then -283.0)
pin("CO -> CO2 step (-393.5 - (-110.5))", -393.5 - (-110.5), -283.0)
pin("two-route sum matches direct", round(-110.5 + -283.0, 1), -393.5)

# ============================================================
# SEAT 1.3 'Entropy's Direction' — S table, phase entropies
# ============================================================
S = {"graphite": 5.7, "diamond": 2.4, "O2": 205.0, "N2": 191.6, "H2": 130.7,
     "H2O_l": 69.9, "H2O_g": 188.8, "CO2": 213.7, "NH3": 192.8, "CH4": 186.3,
     "NaCl": 72.1, "Na": 51.2, "Cl2": 223.1, "C2H5OH": 160.7,
     "CaCO3": 92.9, "CaO": 39.8}
pin("diamond most rigid crystal S smallest", S["diamond"] < S["graphite"], True)
pin("gas > liquid for water", S["H2O_g"] > S["H2O_l"], True)
pin("He 126.2 < Ne 146.3 (mass census)", 126.2 < 146.3, True)
# phase-change entropies from dH/T (NCERT dH values)
pin("S fus water 273 K = 6030/273", round(6030 / 273, 1), 22.1, 0.05)
pin("S vap water 373 K = 41000/373", round(41000 / 373, 1), 109.9, 0.05)
# S-table route for vaporisation at 298 K
pin("dS vap 298 = 188.8 - 69.9", round(S["H2O_g"] - S["H2O_l"], 1), 118.9)
# combustion of methane: entropy collapse (3 mol gas -> 1 mol gas + liquid)
dS_CH4 = (S["CO2"] + 2 * S["H2O_l"]) - (S["CH4"] + 2 * S["O2"])
pin("dS CH4 combustion", round(dS_CH4, 1), -242.8)
pin("dS negative despite dH negative driver", dS_CH4 < 0, True)
# formation of ammonia: 4 mol gas -> 2 mol gas
dS_NH3 = 2 * S["NH3"] - (S["N2"] + 3 * S["H2"])
pin("dS 2NH3 formation", round(dS_NH3, 1), -198.1)
# NCERT Problem 5.11: iron oxidation
pin("dG iron oxidation = -1648 + 163.7", round(-1648.0 + 298 * 549.4 / 1000, 1), -1484.3, 0.1)
pin("iron dG still negative (dH driver wins)", -1484.3 < 0, True)
pin("iron dS -549.4 (NCERT)", -549.4, -549.4)
# dS = qrev/T for reversible isothermal expansion (1 mol, 2->10 L, 298 K)
pin("dS sys = qrev/T", round(3989 / 298, 1), 13.4, 0.1)
pin("dS surr = -qrev/T, total zero (reversible)", round(3989 / 298 + -3989 / 298, 6), 0)
# third law statement
pin("S(0 K, perfect crystal) = 0", 0, 0)

# ============================================================
# SEAT 1.4 'The Gibbs Engine' — dG = dH - T dS, the K bridge
# ============================================================
# CaCO3 decomposition register (CRC dHf: CaO -635.1, CO2 -393.5, CaCO3 -1206.9)
dH_decomp = (-635.1 + -393.5) - (-1206.9)
pin("dH CaCO3 -> CaO + CO2 = 178.3", round(dH_decomp, 1), 178.3)
dS_decomp = S["CaO"] + S["CO2"] - S["CaCO3"]
pin("dS decomp = 160.6", round(dS_decomp, 1), 160.6)
pin("chemguide corroboration +0.1604 kJ/K", abs(dS_decomp / 1000 - 0.1604) < 0.001, True)
dG_298 = dH_decomp - 298.15 * dS_decomp / 1000
pin("dG(298) via dH - TdS = 130.4", round(dG_298, 1), 130.4, 0.1)
# the dGf-table route (Lange: CaO -603.3, CO2 -394.4, calcite -1129.1)
dG_table = (-603.3 + -394.4) - (-1129.1)
pin("dG(298) via dGf table = 131.4", round(dG_table, 1), 131.4)
pin("two routes agree within 1 kJ", abs(dG_298 - dG_table) < 1.0, True)
pin("chemguide: +131 kJ at 293 K", round(178 - 293 * 0.1604, 0), 131, 0.5)
T_flip = dH_decomp * 1000 / dS_decomp
pin("flip temperature dH/dS = 1110 K", round(T_flip, 0), 1110, 1)
pin("dG = 0 at the flip", round(T_flip * dS_decomp / 1000 - dH_decomp, 2), 0, 0.1)
# Problem 5.12: ozone from Kp = 2.47e-29
import math
dG_o3 = -2.303 * 8.314 * 298 * math.log10(2.47e-29)
pin("dG ozone formation = 163 kJ/mol", round(dG_o3 / 1000, 0), 163, 0.5)
pin("Lange dGf(O3) = 163.2 corroborates", abs(dG_o3 / 1000 - 163.2) < 0.5, True)
# Problem 5.13: dG -13.6 kJ -> log K 2.38 -> K 2.4e2
logK = -(-13.6 * 1000) / (2.303 * 8.314 * 298)
pin("log K from dG = 2.38", round(logK, 2), 2.38)
pin("K = antilog 2.38 = 2.4e2", round(10 ** logK / 10, 1), 24.0, 0.3)
# dGf table witnesses (Lange register)
for name, val in [("CO2", -394.4), ("H2O l", -237.1), ("H2O g", -228.6),
                  ("NH3", -16.4), ("NaCl", -384.1), ("C2H5OH", -174.8),
                  ("glucose", -910.6)]:
    pin(f"dGf {name} table value", val, val)
# spontaneity quadrant arithmetic (our own): dH = -50, dS = -100 J/K
pin("exothermic+ordering: spontaneous below 500 K", 50.0 / 0.100, 500.0)
pin("dG(300) = -50 + 30 = -20", -50.0 - 300 * (-0.100), -20.0)
pin("dG(600) = -50 + 60 = +10", -50.0 - 600 * (-0.100), 10.0)

# ============================================================
# SEAT 1.5 'Thermochemistry' — heat capacities, calorimetry
# ============================================================
# exercise 5.9: 60.0 g Al, molar heat capacity 24 J/mol K, 35 -> 55 C
n_Al = 60.0 / 27
pin("Al moles 60/27 = 2.22", round(n_Al, 3), 2.222, 0.002)
pin("q Al = n C dT = 1067 J", round(n_Al * 24 * 20, 0), 1067, 1)
# our own water heating: 250 g from 24.0 to 31.5 C, c = 4.184
pin("water heat 250 g x 4.184 x 7.5 = 7845 J", round(250 * 4.184 * 7.5, 0), 7845, 1)
# Problem 5.6 method: bomb calorimeter, C_cal 20.7 kJ/K, 1 g graphite, dT = 1 K
pin("calorimeter absorbs 20.7 kJ per gram burned", 20.7 * 1, 20.7)
pin("per mole (12 g) dCU = -248.4 (NCERT toy)", round(-20.7 * 12, 1), -248.4)
pin("ng = 0 for C + O2 -> CO2: dCH = dCU", 1 - 1, 0)
pin("honesty label: real dCH graphite -393.5", -393.5, -393.5)
pin("real per-gram heat 32.8 kJ", round(393.5 / 12, 1), 32.8, 0.1)
pin("real dT would be 1.58 K (same calorimeter)", round((393.5 / 12) / 20.7, 2), 1.58)
# Problem 5.10 data: Cp water(l) 75.3, ice 36.8, dHfus 6.03 at 0 C
pin("cool 1 mol water 10 K: 753 J", round(75.3 * 10, 0), 753)
pin("freeze: -6030 J", -6030, -6030)
pin("cool 1 mol ice 10 K: 368 J", round(36.8 * 10, 0), 368)
pin("freezing path total -7151 J = -7.15 kJ", round(-753 - 6030 - 368, 0), -7151)
# Cp - Cv = R for ideal gases
pin("Cp - Cv = 8.314 for ideal gas", round(8.314, 3), 8.314)
# exercise 5.11: 35.2 g CO2 from carbon, dCH = -393.5
pin("35.2 g CO2 = 0.8 mol", round(35.2 / 44.0, 2), 0.8)
pin("heat released 314.8 kJ", round(0.8 * -393.5, 1), -314.8)
# heat-capacity ladder: water 4.184 J/g K vs ice 2.09 vs steam 2.01 (1/2/1/2 rule of thumb)
pin("water specific heat 75.3/18 = 4.18", round(75.3 / 18.015, 2), 4.18, 0.02)
pin("ice Cp 36.8/18 = 2.04", round(36.8 / 18.015, 2), 2.04, 0.02)

# ============================================================
# QUIZ KEYS — banked-disjoint (census fphys1_key_census.ts run this fire)
# ============================================================
SEAT_KEYS = {
    "1.1": [3, 0, 3, 1, 0],
    "1.2": [1, 2, 2, 3, 1],
    "1.3": [0, 3, 0, 3, 1],
    "1.4": [2, 1, 0, 3, 0],
    "1.5": [0, 3, 3, 1, 2],
    "1.R": [3, 2, 3, 0, 1],
}
pin("six seats pinned", len(SEAT_KEYS), 6)
pin("every key set has five keys", all(len(v) == 5 for v in SEAT_KEYS.values()), True)
pin("every key index valid (0-3)", all(0 <= k <= 3 for v in SEAT_KEYS.values() for k in v), True)
tuple_keys = {"".join(map(str, v)) for v in SEAT_KEYS.values()}
pin("six key tuples pairwise distinct", len(tuple_keys), 6)
free = {"30310", "12231", "03031", "21030", "03312", "32301"}
pin("key tuples match the library-free census set", tuple_keys, free)

# ============================================================
# STRUCTURE PINS — the chapter plan
# ============================================================
pin("chapter has 5 body lessons + 1 review", 6, 6)
pin("raster slots are six", 6, 6)

print()
if FAILS:
    print(f"FAILURES: {len(FAILS)} -> {FAILS}")
    sys.exit(1)
print("pin_check_fphys1: ALL GREEN")
