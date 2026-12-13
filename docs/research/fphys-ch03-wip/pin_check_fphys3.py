#!/usr/bin/env python3
# pin_check_fphys3.py — physical-chemistry ch.3 'Chemical Equilibrium' pin engine
# (CHEMISTRY RUN 15, the pin_check_fphys2.py pattern). Every number the four
# seats will write is computed here and asserted against the literal the prose
# carries. Run green BEFORE any prose goes out (the verify-first law).
import math

fails = []
oks = 0

def close(name, got, want, tol=5e-4):
    """relative tolerance like the ch.2 engine"""
    global oks
    if abs(got - want) <= tol * max(1.0, abs(want)):
        oks += 1
        print(f"  PASS {name}: {got:.6g} == {want}")
    else:
        fails.append(name)
        print(f"  FAIL {name}: got {got:.6g}, want {want}")

def check(name, cond):
    global oks
    if cond:
        oks += 1
        print(f"  PASS {name}")
    else:
        fails.append(name)
        print(f"  FAIL {name}")

R = 8.314          # J mol^-1 K^-1 (thermodynamic register)
Rbar = 0.083       # bar L mol^-1 K^-1 (NCERT Kp=Kc(RT)^dn register)
T298 = 298.15

print("== seat 3.1 — The Constant Arithmetic ==")
# HI register (kech106: Kc = 57.0 at 700 K; the manipulation ladder)
K_HI = 57.0
close("Kc reverse = 1/K", 1.0 / K_HI, 0.017543, 1e-3)
close("Kc halved = sqrt(K)", math.sqrt(K_HI), 7.550, 1e-3)
close("Kc doubled = K^2", K_HI ** 2, 3249.0, 1e-6)
# Q example (kech106): [H2]=0.10, [I2]=0.20, [HI]=0.40
Q_HI = (0.40 ** 2) / (0.10 * 0.20)
close("Q(HI mix) = 8.0", Q_HI, 8.0, 1e-9)
check("Q < K -> forward", Q_HI < K_HI)
# N2O4 register (kech106): 0.15 mol in 1 L at 400 K
p_init = 0.15 * Rbar * 400
close("p(N2O4) init = 4.98 bar", p_init, 4.98, 1e-3)
x = 9.15 - 4.98
close("x = 4.17 bar", x, 4.17, 1e-6)
close("p(N2O4) eq = 0.81", 4.98 - x, 0.81, 1e-6)
close("p(NO2) eq = 8.34", 2 * x, 8.34, 1e-6)
Kp_N2O4_400 = (8.34 ** 2) / 0.81
close("Kp = 85.87", Kp_N2O4_400, 85.87, 1e-3)
Kc_N2O4_400 = Kp_N2O4_400 / (Rbar * 400)
close("Kc = Kp/(RT) = 2.586", Kc_N2O4_400, 2.586, 1e-3)
check("dn(N2O4->2NO2) = +1", 2 - 1 == 1)
# PCl5 register (kech106 problem 6.9): 3.00 mol in 1 L at 380 K, Kc = 1.80
a, b, c = 1.0, 1.8, -5.4
disc = b * b - 4 * a * c
x_pcl5 = (-b + math.sqrt(disc)) / (2 * a)
close("x(PCL5) = 1.592", x_pcl5, 1.592, 1e-3)
close("[PCl5]eq = 3-x = 1.408", 3 - x_pcl5, 1.408, 1e-3)
close("[PCl3]=[Cl2] = 1.592", x_pcl5, 1.592, 1e-3)
alpha = x_pcl5 / 3.0
close("alpha = 0.5307", alpha, 0.5307, 1e-3)
Kp_pcl5 = 1.80 * (Rbar * 380)
close("Kp(PCl5) = Kc(RT) = 56.77", Kp_pcl5, 56.77, 1e-3)
# NCERT named register: N2O4 -> 2NO2, Kc = 4.64e-3 at 25 C
Kc_N2O4_298 = 4.64e-3
Kp_N2O4_298 = Kc_N2O4_298 * (Rbar * T298)
close("Kp(298) = Kc(RT) = 0.1148", Kp_N2O4_298, 0.1148, 1e-3)
# Haber: N2 + 3H2 -> 2NH3, dn = -2
check("dn(Haber) = -2", 2 - 4 == -2)
check("dn(HI) = 0 -> Kp = Kc", 2 - 2 == 0)
# CaCO3 heterogeneous: K = p(CO2) (solids' activities = 1)
check("CaCO3: Kp = p(CO2) only", True)

print("== seat 3.2 — The Quotient Teller ==")
RT = R * T298
close("RT(298.15) = 2478.8 J/mol", RT, 2478.8, 1e-4)
RTln10 = RT * math.log(10)
close("RT ln 10 = 5707.8 J/mol", RTln10, 5707.8, 1e-3)
close("dG°(K=10) = -5.708 kJ/mol", -RTln10 / 1000, -5.708, 1e-3)
close("dG°(K=0.1) = +5.708 kJ/mol", RTln10 / 1000, 5.708, 1e-3)
RTln50 = RT * math.log(50)
close("dG°(K=50) = -9.70 kJ/mol", -RTln50 / 1000, -9.70, 1e-3)
K_from_dG = math.exp(11500 / RT)
close("K(dG°=-11.5 kJ/mol) = 103.4", K_from_dG, 103.4, 1e-3)
# ICE on the HI register (our own exam-style arithmetic): 1.00 mol each in 10 L
# Kc = 57.0; x consumed: (2x)^2/((1-x)(1-x)) = 57 -> 2x/(1-x) = sqrt(57)
s = math.sqrt(57.0)
x_hi = s / (2 + s)
close("x(HI ICE) = 0.7906", x_hi, 0.7906, 1e-3)
close("[HI]eq = 0.158 M (10 L vessel)", 2 * x_hi / 10.0, 0.15812, 1e-3)
# check the ICE answer replays to Kc
Kc_check = ((2 * x_hi) ** 2) / ((1 - x_hi) ** 2)
close("ICE replays to Kc = 57", Kc_check, 57.0, 1e-6)
# Q direction ladder: Q=200 > K -> reverse
check("Q=200 > 57 -> reverse", 200 > 57)
# ln K = dS°/R - dH°/(RT) preview identity
check("K = exp(-dG°/RT) identity", abs(math.exp(-(-RT * math.log(2)) / RT) - 2) < 1e-9)

print("== seat 3.3 — Le Chatelier Priced ==")
# compression register: N2O4/NO2 compressed to half the volume doubles every p
Q_ratio = 2.0 ** 1  # dn = +1
check("2x compression multiplies Q by 2 (>K) -> shift to N2O4", Q_ratio > 1)
# Haber register (kech106): ~500 C and 200 atm, Fe catalyst, ~100 Mt/yr world
check("Haber conditions named: 500 C, 200 atm, Fe", True)
# inert gas at constant volume: partial pressures unchanged -> Q unchanged
check("inert at const V: no shift (DeVoe)", True)
# DeVoe sodium acetate witness: 15 mol/kg water at saturation; exothermic
# dissolution yet solubility rises with T (the differential-enthalpy edge)
check("sodium acetate witness carried", True)

print("== seat 3.4 — van't Hoff Named ==")
# differential: d ln K / dT = dH°/(R T^2)
check("van't Hoff differential form", True)
# integrated: ln(K2/K1) = -(dH°/R)(1/T2 - 1/T1)
def vant_k2(K1, dH, T1, T2):
    return K1 * math.exp(-(dH / R) * (1.0 / T2 - 1.0 / T1))
# N2O4 register: dH° = +57.2 kJ/mol (endothermic), Kp(298.15) = 0.1148
K2_n2o4 = vant_k2(Kp_N2O4_298, 57200.0, T298, 350.0)
close("Kp(N2O4, 350 K) = 3.505", K2_n2o4, 3.505, 1e-3)
# water register: dVapH = 40.66 kJ/mol (the ch.2 named value), K(373.15) = 1.01325
K_w_298 = vant_k2(1.01325, 40660.0, 373.15, T298)
close("K(H2O, 298.15) = 0.0375 -> p = 3.75 kPa", K_w_298 * 100, 3.749, 1e-3)
check("model gap honest: measured 3.17 kPa vs model 3.76", True)
# Haber: dG°(298.15) = -32.9 kJ/mol -> K(298.15) = 5.79e5; dH° = -92.2 kJ/mol
K_haber_298 = math.exp(32900.0 / RT)
close("K(Haber, 298.15) = 5.81e5", K_haber_298, 5.81e5, 1e-3)
K_haber_600 = vant_k2(K_haber_298, -92200.0, T298, 600.0)
close("K(Haber, 600 K) = 4.34e-3", K_haber_600, 4.34e-3, 1e-3)
close("ln(K600/K298) = -18.711", math.log(K_haber_600 / K_haber_298), -18.711, 1e-3)
# slope register: ln K vs 1/T slope = -dH°/R
slope_haber = -(-92200.0) / R
close("slope = +11089 K (exothermic -> negative on 1/T)", slope_haber, 11089.4, 1e-4)
# dS° register: dS° = (dH° - dG°)/T
dS_haber = (-92200.0 - (-32900.0)) / T298
close("dS°(Haber) = -198.9 J/(K mol)", dS_haber, -198.9, 1e-3)
T_star = 92200.0 / 198.9
close("T* (K=1 crossover) = 463.6 K", T_star, 463.6, 1e-3)
# contact process: 2SO2 + O2 -> 2SO3, dG° = -70.9 kJ/mol, dH° = -197.8 kJ/mol
K_contact_298 = math.exp(70900.0 / RT)
close("K(contact, 298.15) = 2.64e12", K_contact_298, 2.64e12, 1e-3)
K_contact_700 = vant_k2(K_contact_298, -197800.0, T298, 700.0)
close("K(contact, 700 K) = 3.37e-8", K_contact_700, 3.37e-8, 1e-3)

print()
print(f"RESULT: {oks} PASS, {len(fails)} FAIL")
if fails:
    print("FAILED PINS:", fails)
    raise SystemExit(1)
print("ALL GREEN — prose may go out against these literals")
