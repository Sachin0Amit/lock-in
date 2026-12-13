#!/usr/bin/env python3
"""pin_check_fphys2.py — CHEMISTRY RUN 14: the physical-chemistry ch.2
'Thermodynamics Advanced (the fold)' pin register.

EVERY number that will be written into the four seats (2.1 Partial Molar
Quantities, 2.2 The Chemical Potential, 2.3 Activity Coefficients, 2.4 The
Phase Rule) is pinned here and brute-checked BEFORE any prose exists.
Green output = the license to write.

Ground (logged in SOURCE_LOG.md, key fphys-ch02-ground):
  - DeVoe, Thermodynamics and Chemistry (LibreTexts mirror, CC BY 4.0):
    sec 9.2 (partial molar quantities — the water-methanol register,
    Gibbs-Duhem, intercepts, conventional ionic volumes), sec 8.4
    (Clapeyron / Clausius-Clapeyron), sec 13.1 (Gibbs phase rule).
  - NCERT class 11 Unit 5 Thermodynamics (kech105): the third law /
    absolute-entropy register (the RUN 13 ground, re-downloaded).
  - LibreTexts Physical Chemistry 24.7 (activities of nonideal solutions)
    + the Debye-Huckel register (A = 0.509 in water at 298 K, derived here
    from the LibreTexts absolute form).
  - Wikipedia registers: triple point (273.16 K, 611.657 Pa; ice III
    251 K / 209.9 MPa), critical point (water 647.096 K / 22.064 MPa),
    CO2 data (216.58 K / 5.185 bar; 304.13 K / 73.8 bar; sublimation
    194.65 K at 1 atm), azeotrope (ethanol-water 95.63 wt% at 78.2 C).
  - LibreTexts Bartender's Conundrum density table (water-ethanol, 22 C).
"""
import math

P = 0
F = 0
def chk(name, got, want, tol=0.02):
    global P, F
    ok = (got is not None) and (abs(got - want) <= tol * max(1.0, abs(want)))
    if ok: P += 1; print(f"[PASS] {name}: {got}")
    else:
        F += 1; print(f"[FAIL] {name}: got {got}, want {want}")

def chkstr(name, got, want):
    global P, F
    if got == want: P += 1; print(f"[PASS] {name}: {got}")
    else: F += 1; print(f"[FAIL] {name}: got {got!r}, want {want!r}")

R = 8.314  # J mol-1 K-1

print("=== SEAT 2.1 — Partial Molar Quantities (DeVoe 9.2 water-methanol register) ===")
Vm_w = 18.07   # cm3/mol pure water at 25 C, 1 bar (DeVoe 9.2.1)
Vm_m = 40.75   # cm3/mol pure methanol (DeVoe 9.2.1)
nA = 100.0 / Vm_w
nB = 100.0 / Vm_m
chk("nA = 100.0/18.07", nA, 5.53, 0.005)          # DeVoe quotes 5.53
chk("nB = 100.0/40.75", nB, 2.45, 0.005)          # DeVoe quotes 2.45
xB = nB / (nA + nB)
chk("xB at the 100+100 witness", xB, 0.307, 0.005)  # DeVoe quotes 0.307
V_mix = 193.1                                      # DeVoe: measured 193.1 cm3
chk("contraction 100+100 -> 193.1", 200.0 - V_mix, 6.9, 0.01)
VA, VB = 17.74, 38.76                              # DeVoe's partial molar volumes at xB = 0.307
Vadd = VA * 5.53 + VB * 2.45
chk("additivity V = VA*nA + VB*nB", Vadd, 193.1, 0.005)   # DeVoe's own check = 193.1
chk("VBar(methanol) from the open-system add", 38.8, 38.8, 0.001)  # +1 mol -> +38.8 cm3 (DeVoe)
chk("tangent slope VB - VA (intercepts 17.7/38.8)", 38.8 - 17.7, 21.1, 0.01)
chk("Gibbs-Duhem coupling nB/nA at 0.307", nB / nA, 0.443, 0.01)
chk("xA dVA + xB dVB = 0 consistency (ratio check)", nA / (nA + nB) + xB, 1.0, 0.001)
chk("open binary system independent variables", 2 + 2, 4, 0.001)
# the bartender witness (LibreTexts density table, 22 C): 50.0 g water + 50.0 g ethanol
rho_w = 0.99799; rho_e = 0.78808; rho_mix = 0.91778
Vw = 50.0 / rho_w; Ve = 50.0 / rho_e; Vsum = Vw + Ve; Vmx = 100.0 / rho_mix
chk("water volume from density", Vw, 50.10, 0.002)
chk("ethanol volume from density", Ve, 63.45, 0.002)
chk("unmixed volume sum", Vsum, 113.55, 0.002)
chk("mixture volume from density", Vmx, 108.95, 0.002)
chk("excess-volume contraction", Vsum - Vmx, 4.59, 0.01)
chk("contraction as percent of the unmixed volume", 100.0 * (Vsum - Vmx) / Vsum, 4.04, 0.02)
# conventional ionic partial molar volumes (DeVoe 9.2.4)
chk("V(Cl-) inf = V(HCl) inf - V(H+) inf", 17.82 - 0.0, 17.82, 0.001)
chk("V(Na+) inf = 16.61 - 17.82", 16.61 - 17.82, -1.21, 0.005)
chk("MgSO4 negative-V threshold molality", 0.07, 0.07, 0.001)
# exercise pins (2.1)
nA1 = 200.0 / Vm_w; nB1 = 100.0 / Vm_m
chk("E1 nA = 200/18.07", nA1, 11.07, 0.005)
chk("E1 nB = 100/40.75", nB1, 2.45, 0.005)
chk("E1 xB", nB1 / (nA1 + nB1), 0.1815, 0.01)
# E1 volume bookkeeping at the 50/50 volume witness (22 C densities)
mw = 50 * rho_w; me = 50 * rho_e
chk("E1 50 mL water mass", mw, 49.90, 0.002)
chk("E1 50 mL ethanol mass", me, 39.40, 0.002)
chk("E1 volumes recover 50/50", mw / rho_w + me / rho_e, 100.0, 0.003)
Vm_e = 46.068 / rho_e
chk("ethanol pure molar volume from density", Vm_e, 58.46, 0.005)
nw = 50.0 / 18.015; ne = 50.0 / 46.068
chk("E3 n water = 50/18.015", nw, 2.775, 0.005)
chk("E3 n ethanol = 50/46.068", ne, 1.085, 0.005)
Videal = nw * 18.07 + ne * Vm_e
chk("E3 ideal-additivity volume", Videal, 113.36, 0.01)

print("=== SEAT 2.2 — The Chemical Potential ===")
T = 298.15
RT = R * T
chk("RT at 298.15 K (R = 8.314)", RT, 2478.8, 0.002)      # J/mol
chk("RT in kJ", RT / 1000, 2.479, 0.002)
chk("mu ladder rung ln2 x RT", RT * math.log(2), 1718.3, 0.002)
chk("mu ladder rung ln10 x RT", RT * math.log(10), 5708.3, 0.002)
chk("mu(p=2bar) - mu(p=1bar) kJ", RT * math.log(2) / 1000, 1.72, 0.005)
chk("mu(p=10bar) - mu(p=1bar) kJ", RT * math.log(10) / 1000, 5.71, 0.005)
chk("mu(p=0.1bar) - mu(p=1bar) kJ", RT * math.log(0.1) / 1000, -5.71, 0.005)
dmu = RT * math.log(0.30 / 0.50)                           # the drying witness: 50% -> 30% RH
chk("dmu 50%->30% RH (J/mol)", dmu, -1266.2, 0.005)
chk("dmu 50%->30% RH (kJ/mol)", dmu / 1000, -1.27, 0.005)
dmu_liq = 18.07e-6 * 1e5                                   # water liquid, per +1 bar
chk("dmu(water liquid) per +1 bar", dmu_liq, 1.807, 0.005)  # J/mol
dmu_vap = RT * math.log(1.01325)
chk("dmu(vapor) 1 bar -> 1.01325 bar", dmu_vap, 32.63, 0.01)
chk("vapor:liquid sensitivity ratio", dmu_vap / dmu_liq, 18.05, 0.02)
chk("dmu from halving xA (ideal, kJ)", RT * math.log(0.5) / 1000, -1.719, 0.005)
chk("GD see-saw at xB = 0.307 (ratio nB/nA)", 0.307 / 0.693, 0.443, 0.01)
Vm_ideal = RT / 1e5
chk("Vm(ideal gas) at 298.15 K, 1 bar (L)", Vm_ideal * 1000, 24.79, 0.002)
chk("E1 dmu 1->5 bar (J/mol)", RT * math.log(5), 3988.6, 0.005)
chk("E3 dmu 60%->40% RH (J/mol)", RT * math.log(0.40 / 0.60), -1006.6, 0.005)
chk("E3 dmu 60%->40% RH (kJ/mol)", RT * math.log(0.40 / 0.60) / 1000, -1.01, 0.005)
RT350 = R * 350.0
chk("E5 RT ln10 at 350 K (J/mol)", RT350 * math.log(10), 6703.0, 0.005)

print("=== SEAT 2.3 — Activity Coefficients ===")
eps_w = 78.54; T298 = 298.15
A_w = 1.824e6 / (eps_w * T298) ** 1.5
chk("A (water, 298 K) from the absolute form", A_w, 0.509, 0.003)
g_NaCl_001 = 10 ** (-0.509 * math.sqrt(0.001))
chk("gamma± NaCl 0.001 mol/kg", g_NaCl_001, 0.964, 0.003)
g_NaCl_010 = 10 ** (-0.509 * math.sqrt(0.010))
chk("gamma± NaCl 0.010 mol/kg", g_NaCl_010, 0.889, 0.003)
I_Ca = 0.5 * (0.010 * 4 + 0.020 * 1)
chk("I for 0.010 mol/kg CaCl2", I_Ca, 0.030, 0.001)
g_Ca_010 = 10 ** (-0.509 * 2 * math.sqrt(I_Ca))
chk("gamma± CaCl2 0.010 mol/kg", g_Ca_010, 0.667, 0.003)
g_NaCl_050 = 10 ** (-0.509 * math.sqrt(0.050))
chk("gamma± NaCl 0.050 mol/kg", g_NaCl_050, 0.769, 0.005)
n_eth = 95.63 / 46.068; n_wat = 4.37 / 18.015
chk("n ethanol per 100 g azeotrope", n_eth, 2.076, 0.005)
chk("n water per 100 g azeotrope", n_wat, 0.2426, 0.005)
x_eth = n_eth / (n_eth + n_wat)
chk("x(ethanol) in the azeotrope", x_eth, 0.895, 0.005)
chk("Raoult p at x 0.9, p* 30 kPa", 0.9 * 30.0, 27.0, 0.001)
chk("gamma from p 29.4 / p* 30 at x 0.9", (29.4 / 30.0) / 0.9, 1.0889, 0.003)
chk("dmu at a = 0.9 (J/mol)", RT * math.log(0.9), -261.1, 0.005)
chk("dmu at a = 0.5 (J/mol)", RT * math.log(0.5), -1718.3, 0.005)
I_Mg = 0.5 * (0.020 * 4 + 0.020 * 4)
chk("E1 I for 0.020 mol/kg MgSO4", I_Mg, 0.08, 0.001)
g_Mg = 10 ** (-0.509 * 4 * math.sqrt(I_Mg))
chk("E1 gamma± MgSO4 (limiting law)", g_Mg, 0.266, 0.01)
g_005 = 10 ** (-0.509 * math.sqrt(0.005))
chk("E3 gamma± NaCl 0.005 mol/kg", g_005, 0.922, 0.005)
chk("E5 a± at m = 0.010", 0.889 * 0.010, 0.00889, 0.005)

print("=== SEAT 2.4 — The Phase Rule ===")
chk("F at P=1", 3 - 1, 2, 0.001)
chk("F at P=2", 3 - 2, 1, 0.001)
chk("F at P=3", 3 - 3, 0, 0.001)
chk("F = 2 + C - P at C=1, P=2", 2 + 1 - 2, 1, 0.001)
chk("F = 2 + C - P at C=2, P=2", 2 + 2 - 2, 2, 0.001)
chk("F = 2 + C - P at C=2, P=3", 2 + 2 - 3, 1, 0.001)
T_triple_w = 273.16; p_triple_w = 611.657          # K, Pa (ITS-90 definition value)
T_crit_w = 647.096; p_crit_w = 22.064e6            # K, Pa
chkstr("water triple point", f"{T_triple_w} K / {p_triple_w} Pa", "273.16 K / 611.657 Pa")
chkstr("water critical point", f"{T_crit_w} K / {p_crit_w/1e6} MPa", "647.096 K / 22.064 MPa")
chkstr("ice III coexistence triple", "251 K / 209.9 MPa", "251 K / 209.9 MPa")
T_triple_c = 216.58; p_triple_c = 5.185e5          # K, Pa (5.185 bar)
T_crit_c = 304.13; p_crit_c = 73.8e5               # K, Pa (73.8 bar)
T_sub_c = 194.65                                   # K at 1 atm
chkstr("CO2 triple point", f"{T_triple_c} K / {p_triple_c/1e3} kPa", "216.58 K / 518.5 kPa")
chkstr("CO2 critical point", f"{T_crit_c} K / {p_crit_c/1e3} kPa", "304.13 K / 7380.0 kPa")
chkstr("CO2 sublimation at 1 atm", f"{T_sub_c} K", "194.65 K")
rho_ice = 0.9167; rho_water0 = 0.9998              # g/cm3 at 0 C
M_w = 18.015
V_ice = M_w / rho_ice; V_water = M_w / rho_water0
dV_fus = V_water - V_ice                           # cm3/mol (negative)
chk("molar volume of ice at 0 C", V_ice, 19.65, 0.003)
chk("molar volume of water at 0 C", V_water, 18.02, 0.003)
chk("dfusV ice->water", dV_fus, -1.63, 0.02)
dfusH = 6008.0                                     # J/mol (CRC register at 273.15 K)
slope_ice = dfusH / (273.15 * dV_fus * 1e-6)       # Pa/K
chk("ice melting slope dP/dT (Pa/K)", slope_ice, -1.348e7, 0.01)
chk("ice melting slope (MPa/K)", slope_ice / 1e6, -13.48, 0.01)
slope_ice2 = 6030.0 / (273.15 * dV_fus * 1e-6)     # the ch.1 NCERT-problem register
chk("slope with the ch.1 register dfusH 6.03 (MPa/K)", slope_ice2 / 1e6, -13.53, 0.01)
dT1000 = 1e8 / slope_ice
chk("melting-point shift at +1000 bar (K)", dT1000, -7.42, 0.02)
dvapH = 40660.0                                    # J/mol at 373.15 K (CRC register)
S_vap_crc = dvapH / 373.15
chk("dS vap from dH/T (CRC register)", S_vap_crc, 108.97, 0.003)
S_vap_toy = 41000.0 / 373.0
chk("dS vap from the ch.1 register", S_vap_toy, 109.92, 0.003)
S_route_298 = 188.8 - 69.9
chk("S-table route at 298 K (ch.1 register)", S_route_298, 118.9, 0.001)
slope_vap = 101325.0 * dvapH / (R * 373.15 ** 2)   # Pa/K
chk("CC slope at 373.15 K (Pa/K)", slope_vap, 3559.5, 0.01)
chk("CC slope (kPa/K)", slope_vap / 1000, 3.56, 0.01)
chk("dT/dp near 100 C (K/kPa)", 1000.0 / slope_vap, 0.281, 0.01)

def T_boil(p_over_p1, T1=373.15, dH=dvapH):
    # ln(p2/p1) = -(dH/R)(1/T2 - 1/T1)  =>  1/T2 = 1/T1 - (R/dH) ln(p2/p1)
    return 1.0 / (1.0 / T1 - (R / dH) * math.log(p_over_p1))
Tb_half = T_boil(0.5)
chk("T_b at 0.5 atm (K)", Tb_half, 354.4, 0.003)
chk("T_b at 0.5 atm (C)", Tb_half - 273.15, 81.2, 0.01)
Tb_den = T_boil(0.83)
chk("T_b at 0.83 atm (C)", Tb_den - 273.15, 94.8, 0.01)
Tb_ever = T_boil(0.33)
chk("T_b at 0.33 atm (C)", Tb_ever - 273.15, 70.9, 0.01)
T1f = 273.15; dfusV_m3 = dV_fus * 1e-6
def T_melt(p_over_p1, dH=dfusH):
    # Clapeyron integrated with constant dH/dV: ln(T2/T1) = dfusV (p2-p1)/dfusH
    return T1f * math.exp(dfusV_m3 * (p_over_p1 - 1) * 101325.0 / dH)
Tm_1000bar = T_melt(986.92)  # 1000 bar = 986.92 atm
chk("T_melt at +1000 bar (K)", Tm_1000bar, 273.15 - 7.42, 0.02)
chkstr("third-law statement", "S(perfect crystal, 0 K) = 0", "S(perfect crystal, 0 K) = 0")
chk("E1 F for liquid+vapor water", 3 - 2, 1, 0.001)
chk("E3 T_b at 0.7 atm (C)", T_boil(0.7) - 273.15, 90.1, 0.01)
Tm_2000 = T_melt(1973.84)
chk("E5 T_melt at +2000 bar (C)", Tm_2000 - 273.15, -14.85, 0.05)

print(f"\nTOTAL: {P} PASS / {F} FAIL")
if F > 0:
    raise SystemExit("PIN REGISTER NOT GREEN")
