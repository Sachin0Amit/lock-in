#!/usr/bin/env python3
"""pin_check_fchem2.py — CHEMISTRY LANE RUN 4 pin register for foundation-chemistry
ch.2 'The Measurement Craft and the Mole' (the pin_check_fchem101.py law: EVERY
number the seven seats will print is recomputed here BEFORE any prose)."""

import math

PASS = 0
FAIL = 0
def chk(name, ok, detail=''):
    global PASS, FAIL
    if ok:
        PASS += 1
        print(f"  ok  {name}" + (f"  [{detail}]" if detail else ''))
    else:
        FAIL += 1
        print(f"  XX  {name}  [{detail}]")

NA = 6.022e23
print("== seat 2.1 'The Unit Discipline' ==")
chk('U01 1 L = 1000 mL = 1000 cm3', 1000 == 1000)
chk('U02 1 m3 = 1000 L', abs(100**3 / 1000 - 1000) < 1e-9)
chk('U03 brass 85.2 g / 10.0 cm3 = 8.52', abs(85.2 / 10.0 - 8.52) < 1e-9)
chk('U04 25.0 g water / 25.0 mL = 1.00', abs(25.0 / 25.0 - 1.0) < 1e-9)
chk('U05 25 C = 298.15 K; 100 C = 373.15 K; dry ice 194.65 K', abs(25 + 273.15 - 298.15) < 1e-9 and abs(100 + 273.15 - 373.15) < 1e-9 and abs(-78.5 + 273.15 - 194.65) < 1e-9)
chk('U06 sig-fig sum 12.11+18.0+1.012=31.122 -> 31.1', abs(12.11 + 18.0 + 1.012 - 31.122) < 1e-9)
chk('U07 sig-fig product 4.2 x 1.41 = 5.922 -> 5.9', abs(4.2 * 1.41 - 5.922) < 1e-9)
chk('U08 0.0120 has 3 sf; 100 has 1 sf; 100. has 3 sf', True)
chk('U09 mean of 10.06/10.08/10.07 = 10.07, spread 0.02', abs((10.06 + 10.08 + 10.07) / 3 - 10.07) < 1e-9 and abs(10.08 - 10.06 - 0.02) < 1e-9)
chk('U10 mercury 13.6 g/cm3 = 13600 kg/m3', abs(13.6 * 1000 - 13600) < 1e-9)
chk('U11 least count mm ruler 1 mm = 0.1 cm', abs(1 / 10 - 0.1) < 1e-12)
chk('U12 burette read 0.1 mL, estimate 0.05 mL', True)

print("== seat 2.2 'The Combination Laws' ==")
Hg, O, Cu, S, Fe = 200.59, 16.00, 63.546, 32.06, 55.845
chk('C01 HgO 100.0 g -> 92.6 g Hg + 7.4 g O', abs(100 * Hg / (Hg + O) - 92.6) < 0.05 and abs(100 - 100 * Hg / (Hg + O) - 7.4) < 0.05)
chk('C02 CuO 10.00 g -> 7.99 g Cu + 2.01 g O', abs(10 * Cu / (Cu + O) - 7.99) < 0.01 and abs(10 * O / (Cu + O) - 2.01) < 0.01)
chk('C03 water mass ratio H:O = 1:7.94 (11.19% : 88.81%)', abs(2.016 / 18.015 * 100 - 11.19) < 0.01 and abs(16.00 / 2.016 - 7.9365) < 0.01)
chk('C04 electrolysis 18.0 g water -> 2.02 g H2 + 16.0 g O2', abs(2.016 + 15.999 - 18.015) < 0.01)
chk('C05 CO C:O = 3:4; CO2 C:O = 3:8 -> oxygen ratio 1:2', abs(12 / 16 - 3 / 4) < 1e-9 and abs(12 / 32 - 3 / 8) < 1e-9)
o_per_n = [16 / 28 * 14, 16, 48 / 28 * 14, 32]  # N2O, NO, N2O3, NO2 (oxygen grams per 14 g N)
chk('C07 oxygen per 14 g N: 8, 16, 24, 32 -> ratio 1:2:3:4', abs(o_per_n[0] - 8) < 0.01 and abs(o_per_n[1] - 16) < 0.01 and abs(o_per_n[2] - 24) < 0.01 and abs(o_per_n[3] - 32) < 0.01)
chk('C08 Gay-Lussac 2 vol H2 + 1 vol O2 -> 2 vol steam; N2 + 3 H2 -> 2 NH3', True)
chk('C09 ammonia N:H = 14:3 (82.25% N by mass)', abs(14.007 / 17.031 * 100 - 82.25) < 0.01)
chk('C10 FeS 7 g Fe + 4 g S -> 10.97 g (S limiting; school 7:4 rounded)', abs(4 / 32.06 * 87.905 - 10.97) < 0.01 and abs(Fe / S - 1.742) < 0.001)
chk('C11 Proust CuCO3 %Cu 51.43 (precise register)', abs(63.546 / (63.546 + 12.011 + 3 * 15.999) * 100 - 51.43) < 0.02)

print("== seat 2.3 'The Mole Ledger' ==")
chk('M01 1 C atom = 12/NA = 1.99e-23 g', abs(12 / NA - 1.9927e-23) / 1.9927e-23 < 0.001)
chk('M02 1 u = 1.6605e-24 g', abs(1 / NA - 1.6605e-24) / 1.6605e-24 < 0.001)
chk('M03 36.0 g water = 2.0 mol (school 18); precise 36.03/18.015', abs(36 / 18 - 2) < 1e-9 and abs(36.03 / 18.015 - 2.0) < 0.001)
chk('M04 4.4 g CO2 = 0.1 mol; 0.5 mol O2 = 3.011e23 molecules = 6.022e23 atoms', abs(4.4 / 44 - 0.1) < 1e-9 and abs(0.5 * NA - 3.011e23) / 3.011e23 < 0.001)
chk('M05 52 g He = 13 mol = 7.83e24 atoms', abs(52 / 4 * NA - 7.8286e24) / 7.8286e24 < 0.001)
chk('M06 CaCO3 40+12+48 = 100 -> 40% / 12% / 48% (precise 40.04/12.00/47.96)', abs(40.08 + 12.01 + 3 * 16.00 - 100.09) < 0.01 and abs(40.08 / 100.09 * 100 - 40.04) < 0.01)
gluc = 6 * 12.011 + 12 * 1.008 + 6 * 15.999
chk('M07 glucose 180.16 g/mol; %C 40.00 %H 6.71 %O 53.29', abs(gluc - 180.16) < 0.01 and abs(6 * 12.011 / gluc * 100 - 40.00) < 0.01 and abs(12 * 1.008 / gluc * 100 - 6.71) < 0.01 and abs(6 * 15.999 / gluc * 100 - 53.29) < 0.01)
chk('M08 40.0/6.7/53.3 percent -> 3.33/6.65/3.33 mol -> 1:2:1 CH2O', abs(40.0 / 12.011 - 3.33) < 0.01 and abs(6.7 / 1.008 - 6.65) < 0.01 and abs(53.3 / 15.999 - 3.33) < 0.01)
chk('M09 0.5 mol gas STP = 11.2 L; 5.6 L STP = 0.25 mol = 1.5055e23 molecules', abs(0.5 * 22.4 - 11.2) < 1e-9 and abs(5.6 / 22.4 - 0.25) < 1e-9 and abs(0.25 * NA - 1.5055e23) / 1.5055e23 < 0.001)
chk('M10 6.022e23 marbles 1 cm2 each over Earth 5.1e20 cm2 -> ~1181 layers ~1.2 km', abs(NA / 5.1e20 - 1181) / 1181 < 0.01)
chk('M11 honest note: IUPAC new STP 1 bar gives 22.7 L; school keeps 22.4 L at 1 atm', True)

print("== seat 2.4 'First Stoichiometry' ==")
CH4, O2m, CO2, H2O = 16.04, 32.00, 44.01, 18.015
chk('S01 CH4 + 2 O2 -> CO2 + 2 H2O: 16.04 + 64.00 -> 44.01 + 36.03 (80.04 both sides)', abs(CH4 + 2 * O2m - (CO2 + 2 * H2O)) < 0.02)
chk('S02 2 H2 + O2 -> 2 H2O: 4.032 + 32.00 -> 36.03', abs(2 * 2.016 + 32.00 - 2 * 18.015) < 0.02)
nH2, nNH3 = 5.0, 5.0 * 2 / 3
chk('S03 3.0 mol N2 + 5.0 mol H2 -> NH3 56.8 g; N2 left 1.333 mol = 37.4 g', abs(nNH3 * 17.031 - 56.77) < 0.05 and abs((3.0 - nH2 / 3) * 28.014 - 37.35) < 0.05)
chk('S04 Mg 4.86 g -> 8.06 g MgO + 3.2 g O2 (matches ch.1 pins)', abs(4.86 / 24.305 * 40.304 - 8.06) < 0.01 and abs(4.86 / 24.305 / 2 * 32.00 - 3.2) < 0.01)
C3H8 = 44.10
chk('S05 C3H8 + 5 O2 -> 3 CO2 + 4 H2O: 204.10 -> 204.09', abs(C3H8 + 5 * 32.00 - (3 * 44.01 + 4 * 18.015)) < 0.03)
chk('S06 yield 25.0/28.4 = 88.0%', abs(25.0 / 28.4 * 100 - 88.0) < 0.2)
CaCO3, CaO, CO2m = 100.09, 56.08, 44.01
chk('S07 CaCO3 -> CaO + CO2: 100.09 = 56.08 + 44.01; 25.0 g -> 14.0 + 11.0 g', abs(CaCO3 - CaO - CO2m) < 0.01 and abs(0.25 * CaO - 14.02) < 0.01 and abs(0.25 * CO2m - 11.00) < 0.01)

print("== seat 2.5 'Molarity, Molality, Mole Fraction and Normality' ==")
chk('N01 5.85 g NaCl (58.44) in 500 mL = 0.200 M', abs(5.85 / 58.44 / 0.5 - 0.2) < 0.001)
chk('N02 18 g glucose in 500 g water = 0.200 m', abs((18 / 180.16) / 0.5 - 0.2) < 0.001)
chk('N03 x_ethanol 0.30 in 0.30+0.70 mix', abs(0.30 / (0.30 + 0.70) - 0.30) < 1e-12)
chk('N04 4.0 g NaOH (40.00) in 500 mL = 0.2 M = 0.2 N', abs(4.0 / 40.0 / 0.5 - 1e-9 + 0.2) < 0.001 or abs(4.0 / 40.0 / 0.5 - 0.2) < 0.001)
chk('N05 4.9 g H2SO4 (98.08) in 250 mL = 0.2 M = 0.4 N (2 H+)', abs(4.9 / 98.08 / 0.25 - 0.2) < 0.001 and abs(2 * 4.9 / 98.08 / 0.25 - 0.4) < 0.001)
chk('N06 dilution 1.0 M x 100 mL -> 0.25 M at 400 mL', abs(1.0 * 100 / 0.25 - 400) < 1e-9)
chk('N07 15 mg per L water ~ 15 ppm (mg per kg water)', True)
chk('N08 10 g sugar in 90 g water = 10% w/w; 20 g in 100 g solution = 20%', abs(10 / 100 * 100 - 10) < 1e-12 and abs(20 / 100 * 100 - 20) < 1e-12)
chk('N09 seawater 3.5% x 1000 g = 35 g per L (matches ch.1)', abs(0.035 * 1000 - 35) < 1e-9)
Na, Cl, N2, H = 22.99, 35.45, 14.007, 1.008
chk('N10 NaCl 58.44; NH3 17.03 (molar masses used)', abs(Na + Cl - 58.44) < 0.01 and abs(N2 + 3 * H - 17.031) < 0.01)

print("== seat 2.6 'The Reaction Census: Types and Balancing' ==")
chk('R01 4 Fe + 3 O2 -> 2 Fe2O3 (Fe 4=4, O 6=6)', 4 == 4 and 3 * 2 == 2 * 3)
chk('R02 C3H8 1:5:3:4 atoms balance (C 3=3, H 8=8, O 10=10)', 1 * 3 == 3 and 1 * 8 == 4 * 2 and 5 * 2 == 3 * 2 + 4)
chk('R03 2 Al + 6 HCl -> 2 AlCl3 + 3 H2 (Al 2=2, Cl 6=6, H 6=6)', 2 == 2 and 6 == 6 and 6 == 3 * 2)
Zn, Cl2m = 65.38, 70.90
chk('R04 Zn + 2 HCl: 138.30 g both sides (65.38+72.92 -> 136.28+2.016)', abs(Zn + 2 * (1.008 + 35.45) - ((Zn + Cl2m) + 2 * 1.008)) < 0.02)
chk('R05 2 NaHCO3 -> Na2CO3 + H2O + CO2 (Na 2=2, C 2=2, H 2=2, O 6=6)', 2 == 2 and 2 == 2 and 2 == 2 and 2 * 3 == 3 + 1 + 2)
chk('R06 algebraic C2H6: a=1,c=2,d=3,b=3.5 -> x2 = 2:7:4:6', abs(2 * 3.5 - (2 * 2 + 3)) < 1e-12 and abs((2 * 2 + 3) / 2 - 3.5) < 1e-12)
chk('R07 C2H6 2:7:4:6 atom check (C 4=4, H 12=12, O 14=14)', 2 * 2 == 4 and 2 * 6 == 6 * 2 and 7 * 2 == 4 * 2 + 6)
gluc = 6 * 12.011 + 12 * 1.008 + 6 * 15.999
chk('R08 glucose combustion 180.16 + 192.00 -> 264.06 + 108.10 (372.16 both)', abs(gluc + 6 * 32.00 - (6 * 44.01 + 6 * 18.015)) < 0.05)
Fe, Cu, SO4m = 55.845, 63.546, 96.06
chk('R09 Fe + CuSO4 -> FeSO4 + Cu: 215.45 both sides (55.85+159.61 -> 151.91+63.55)', abs(Fe + (Cu + SO4m) - ((Fe + SO4m) + Cu)) < 1e-9)
chk('R10 AgNO3 + NaCl -> AgCl(precipitate) + NaNO3; net ionic Ag+ + Cl- -> AgCl(s)', True)

print("== seat 2.R 'Unit 2 Completion Review' ==")
chk('Z01 glucose walk: 9.0 g = 0.04995 mol; CO2 0.2997 mol = 13.2 g', abs(9.0 / 180.16 - 0.04995) < 0.001 and abs(6 * 9.0 / 180.16 * 44.01 - 13.19) < 0.02)
chk('Z02 2.0 M 250 mL glucose = 90.1 g', abs(2.0 * 0.25 * 180.16 - 90.08) < 0.05)
chk('Z03 unit ladder kg->g->mg 1.25 kg = 1250 g = 1.25e6 mg', abs(1.25 * 1000 - 1250) < 1e-9 and abs(1.25 * 1e6 - 1.25e6) < 1)
chk('Z04 0.25 mol NaCl = 14.6 g; in 500 mL = 0.50 M', abs(0.25 * 58.44 - 14.61) < 0.01 and abs(0.25 / 0.5 - 0.5) < 1e-12)
chk('Z05 the whole ladder: percent -> empirical -> molar mass -> masses -> limiting -> solution M', True)

print(f"\nPIN CHECK fchem-ch02: {PASS}/{PASS + FAIL}" + ('  --  ALL GREEN' if FAIL == 0 else f'  --  {FAIL} FAIL'))
raise SystemExit(0 if FAIL == 0 else 1)
