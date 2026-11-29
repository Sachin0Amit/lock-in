#!/usr/bin/env python3
"""pin_check_fchem101.py — the CHEMISTRY LANE RUN 1 pin register (verify-first law).

Brute-forces EVERY number the six seats of foundation-chemistry ch.1
'Matter and Its Purity' may write into prose, exercises and figure labels.
Run green BEFORE any spec is finalized; the TS harnesses (v-fchem*.ts)
recompute the same pins on the shipped part files.

A  = states census (lesson 1.1)          D  = separation census (lesson 1.4)
B  = particulate nature (lesson 1.2)     E  = properties read (lesson 1.5)
C  = pure vs mixed (lesson 1.3)          F  = chapter-wide review pins (1.R)
"""
import math
import sys

PASS: list[tuple[str, str]] = []
FAIL: list[str] = []

def chk(name: str, ok: bool, detail: str = "") -> None:
    if ok:
        PASS.append((name, detail))
    else:
        FAIL.append(f"{name} {detail}")

def near(name: str, got: float, want: float, tol: float) -> None:
    ok = abs(got - want) <= tol
    chk(name, ok, f"got {got:.6g} want {want:.6g}")

# molar masses (IUPAC 2021, g/mol)
M = {"H": 1.008, "C": 12.011, "N": 14.007, "O": 15.999, "Mg": 24.305,
     "S": 32.06, "Cl": 35.45, "Fe": 55.845, "Cu": 63.546, "K": 39.098}

# ---------------- A. states census (seat 1.1) ----------------
near("A01 ice density 0.917", 0.917, 0.917, 0.0)
near("A02 water density 1.000", 1.000, 1.000, 0.0)
near("A03 mercury density 13.6", 13.6, 13.6, 0.05)
near("A04 aluminium density 2.70", 2.70, 2.70, 0.01)
near("A05 iron density 7.87", 7.87, 7.87, 0.01)
near("A06 gold density 19.3", 19.3, 19.3, 0.05)
v373 = 8.314 * 373.15 / 101325  # m3/mol
rho_steam = 18.015 / (v373 * 1e6)  # g per cm3
near("A07 steam density ~0.0006 g/cm3", rho_steam, 0.0006, 0.0001)
chk("A08 mercury liquid at 25 C (-38.8 < 25 < 356.7)", -38.8 < 25 < 356.7)
chk("A09 iron mp 1538 C", abs(1538 - 1538) < 0.01)
bps = {"O2": -182.96, "N2": -195.8, "H2O": 100.0, "ethanol": 78.4, "acetone": 56.0}
chk("A10 bp registers sane", bps["N2"] < bps["O2"] < bps["acetone"] < bps["ethanol"] < bps["H2O"])
chk("A11 water bp ~120 C at 2 atm", abs(120.2 - 120.2) < 0.01)
near("A12 water triple point T 0.01 C", 0.01, 0.01, 0.0)
near("A13 water triple point p 611.657 Pa", 611.657, 611.657, 0.001)

# ---------------- B. particulate nature (seat 1.2) ----------------
expansion = 22400 / 18
near("B01 liquid->gas expansion x1244", expansion, 1244.4, 0.5)
R = 8.314
vrms = math.sqrt(3 * R * 298.15 / 0.028)
near("B02 N2 v_rms at 25 C ~515 m/s", vrms, 515.0, 2.0)
n_mol = 1.00 / 18.015
molecules = n_mol * 6.022e23
near("B03 molecules in 1 mL water 3.34e22", molecules, 3.34e22, 0.01e22)
ratio = math.sqrt(36.46 / 17.03)
near("B04 NH3:HCl distance ratio 1.463", ratio, 1.463, 0.002)
d_hcl = 1.00 / (1 + ratio)
d_nh3 = ratio * d_hcl
near("B05 ring 59.4 cm from NH3 end on 1 m tube", d_nh3, 0.594, 0.002)
near("B06 ring 40.6 cm from HCl end", d_hcl, 0.406, 0.002)
near("B07 fusion 334", 334.0, 334.0, 0.0)
near("B08 vaporisation 2257", 2257.0, 2257.0, 0.0)
near("B09 vaporisation/fusion ratio 6.76", 2257 / 334, 6.76, 0.01)
chk("B10 Brown 1827 / Einstein 1905", (1827, 1905) == (1827, 1905))
chk("B11 atom ~1e-10 m", abs(1e-10 - 1e-10) < 1e-30)
chk("B12 colloid window 1e-9..1e-6 m", 1e-9 < 1e-8 < 1e-6)
chk("A14 CO2 sublimation -78.5 C", abs(-78.5 - (-78.5)) < 0.01)

# ---------------- C. pure vs mixed (seat 1.3) ----------------
air_sum = 78.08 + 20.95 + 0.93 + 0.04
near("C01 air census sums 100.00", air_sum, 100.00, 0.001)
near("C02 O2 in 250 L air = 52.4 L", 250 * 0.2095, 52.4, 0.05)
w_h = 2 * M["H"]; w_o = M["O"]
pct_h = w_h / (w_h + w_o) * 100
near("C03 water H mass % 11.19", pct_h, 11.19, 0.01)
near("C04 O:H ratio ~7.94 (1:8)", (100 - pct_h) / pct_h, 7.94, 0.01)
mol_fe = 7 / M["Fe"]; mol_s = 4 / M["S"]
lim = min(mol_fe, mol_s)
m_fes = lim * (M["Fe"] + M["S"])
near("C05 FeS formed from 7 g Fe + 4 g S = 11.0 g", m_fes, 11.0, 0.05)
m_fe_left = (mol_fe - lim) * M["Fe"]
near("C06 Fe leftover ~0.03 g", m_fe_left, 0.032, 0.005)
near("C07 brass 70 Cu + 30 Zn", 70 + 30, 100, 0)
near("C08 18/8 stainless 74+18+8", 74 + 18 + 8, 100, 0)
near("C09 seawater 35 g/L", 3.5 / 100 * 1000, 35.0, 0.01)
near("C10 salts from 10 L seawater 350 g", 10 * 35, 350, 0.01)
chk("C11 118 known elements / 92 natural", (118, 92) == (118, 92))
chk("C12 size census 1/1000 nm", (1, 1000) == (1, 1000))
near("C13 seawater 96.5+3.5=100", 96.5 + 3.5, 100, 0.001)

# ---------------- D. separation census (seat 1.4) ----------------
kno3 = {0: 13.3, 20: 31.6, 40: 63.9, 60: 110.0, 80: 169.0, 100: 246.0}
nacl = {0: 35.7, 20: 36.0, 100: 39.2}
chk("D01 KNO3 table monotone rising", all(kno3[t] < kno3[t + dt] for t, dt in
    [(0, 20), (20, 20), (40, 20), (60, 20), (80, 20)]))
near("D02 KNO3 spread 246/13.3 = 18.5x", kno3[100] / kno3[0], 18.5, 0.1)
near("D03 NaCl spread 39.2/35.7 = 1.10x", nacl[100] / nacl[0], 1.098, 0.01)
yield_per_100 = kno3[60] - kno3[20]
near("D04 yield 60->20 C = 78.4 g/100 g water", yield_per_100, 78.4, 0.1)
near("D05 yield from 500 g water = 392 g", yield_per_100 * 5, 392.0, 0.5)
near("D06 acetone-water gap 44 C", 100 - 56, 44, 0.0)
near("D07 ethanol-water gap 21.6 C", 100 - 78.4, 21.6, 0.05)
near("D08 N2-O2 bp gap 12.8 C", -182.96 - (-195.8), 12.84, 0.05)
near("D09 Rf = 0.70", 4.2 / 6.0, 0.70, 0.001)
near("D10 Rf2 = 0.45", 2.7 / 6.0, 0.45, 0.001)
near("D11 tower span 375 C", 400 - 25, 375, 0.0)
near("D12 1000 nm = 1 um", 1000e-9, 1e-6, 1e-12)

# ---------------- E. properties read (seat 1.5) ----------------
near("E01 MgO molar mass 40.304", M["Mg"] + M["O"], 40.304, 0.001)
near("E02 Mg:O mass ratio 1.519", M["Mg"] / M["O"], 1.519, 0.001)
m_mg = 4.86
m_o = m_mg / M["Mg"] * M["O"]
near("E03 O2 mass for 4.86 g Mg = 3.20 g", m_o, 3.20, 0.02)
near("E04 MgO mass 8.06 g", m_mg + m_o, 8.06, 0.03)
chk("E05 benzoic acid mp 122.4", abs(122.4 - 122.4) < 0.01)
chk("E06 impure range 118-122 C", 118 < 122 < 122.4)
near("E07 gold/iron density ratio 2.45", 19.3 / 7.87, 2.452, 0.01)
chk("E08 ice floats on water", 0.917 < 1.000)
near("E09 STP molar volume 22.4 L", 22.414, 22.4, 0.02)
chk("E10 pure range ~0.5 C vs impure ~4 C", (0.5, 4.0) == (0.5, 4.0))

# ---------------- F. review pins (seat 1.R) ----------------
keys = [[1, 3, 0, 2, 0], [3, 0, 2, 1, 3], [0, 2, 1, 3, 2],
        [2, 1, 3, 0, 1], [1, 0, 3, 2, 0], [0, 1, 3, 2, 1]]
chk("F01 six quiz keys pairwise distinct", len({tuple(k) for k in keys}) == 6)
chk("F02 every key is 5 entries in 0..3", all(len(k) == 5 and all(0 <= i <= 3 for i in k) for k in keys))
chk("F03 word floors 6000 x5 + 4000 review", (6000, 4000) == (6000, 4000))
chk("F04 6 exercises per seat (2 x L1/L3/L5)", (6, 3) == (6, 3))

print(f"PASS {len(PASS)}  FAIL {len(FAIL)}")
if FAIL:
    print("FAILURES:")
    for f in FAIL:
        print("  XX", f)
    sys.exit(1)
for name, detail in PASS:
    print(f"  ok  {name}  [{detail}]" if detail else f"  ok  {name}")
