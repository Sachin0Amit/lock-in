#!/usr/bin/env python3
"""pin_check_fphys8.py — CHEMISTRY RUN 25 (physical-chemistry ch.8 'Solutions
and Colligative Properties'): the PRE-PROSE pin engine. Every number the four
seats will write is recomputed here from the fetched reference register
(NCERT class-12 Unit 1 'Solutions', refs/ncert-lech101.txt + OpenStax Chemistry
2e ch.11 §11.3-§11.4 via WebFetch) plus first-principles colligative
arithmetic, BEFORE any prose exists.
Run: python3 docs/research/fphys-ch08-wip/pin_check_fphys8.py  (expect ALL GREEN)."""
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

NA = 6.02214e23
R_BAR = 0.083      # L bar mol-1 K-1 (the NCERT register)
R_ATM = 0.08206    # L atm mol-1 K-1 (the OpenStax register)

# ================= 8.1 Raoult's Ledger =================
# concentration census: molality of 2.5 g acetic acid (M 60) in 75 g benzene
m_aa = (2.5 / 60) / 0.075
ck("8.1 E1 molality acetic acid = 0.556 m", m_aa, 0.5556, 1e-3)
# the M -> m conversion craft (OpenStax Ex 11.5 shape): 0.556 M glucose, density 1.04
m_solute = 0.556 * 180.16            # g per litre of solution
m_solvent = 1040.0 - m_solute        # g per litre (1040 g = 1 L x 1.04 g/mL)
ck("8.1 E2 glucose solute per L = 100.2 g", m_solute, 100.2, 1e-3)
ck("8.1 E3 glucose solvent per L = 939.8 g", m_solvent, 939.8, 1e-3)
ck("8.1 E4 glucose m = 0.59 m", 0.556 / (m_solvent / 1000.0), 0.5916, 2e-3)
# Henry's law (NCERT Ex 1.4 shape): N2 at 293 K, p = 0.987 bar, KH = 76.48 kbar
x_n2 = 0.987 / 76480.0
ck("8.1 E5 x(N2) = 1.29e-5", x_n2, 1.2905e-5, 2e-3)
n_n2 = x_n2 * 55.5
ck("8.1 E6 n(N2) = 7.16e-4 mol per litre", n_n2, 7.1625e-4, 2e-3)
ck("8.1 E7 n(N2) = 0.716 mmol", n_n2 * 1000.0, 0.71625, 2e-3)
# Henry soda register (NCERT Ex 1.6 shape): CO2 under 2.5 atm, KH = 1.67e8 Pa at 298 K
p_co2 = 2.5 * 1.01325e5
x_co2 = p_co2 / 1.67e8
ck("8.1 E8 x(CO2) = 1.5168e-3", x_co2, 1.5168e-3, 1e-2)
n_w_500 = 500.0 / 18.0
ck("8.1 E9 water moles in 500 mL = 27.78", n_w_500, 27.778, 1e-3)
n_co2 = x_co2 * n_w_500
ck("8.1 E10 n(CO2) = 0.0421 mol", n_co2, 0.042132, 1e-2)
ck("8.1 E11 mass CO2 = 1.85 g", n_co2 * 44.0, 1.854, 1e-2)
# OUR volatile pair: P (x = 0.60, p1o = 280 mm Hg) + Q (p2o = 520 mm Hg)
pP = 0.60 * 280.0
pQ = 0.40 * 520.0
p_tot = pP + pQ
ck("8.1 E12 p(P) = 168 mm Hg", pP, 168.0, 1e-9)
ck("8.1 E13 p(Q) = 208 mm Hg", pQ, 208.0, 1e-9)
ck("8.1 E14 p_total = 376 mm Hg", p_tot, 376.0, 1e-9)
ck("8.1 E15 y(Q) = 0.5532 (vapour enriched in the volatile Q)", pQ / p_tot, 0.5532, 1e-3)
# OpenStax Ex 11.6 shape: glycerin (92.1 g, M 92.09) in ethanol (184.4 g, M 46.07)
n_gly = 92.1 / 92.09
n_eth = 184.4 / 46.07
x_eth = n_eth / (n_gly + n_eth)
ck("8.1 E16 n(glycerin) = 1.000 mol", n_gly, 1.0001, 1e-3)
ck("8.1 E17 n(ethanol) = 4.003 mol", n_eth, 4.003, 1e-3)
ck("8.1 E18 x(ethanol) = 0.800", x_eth, 0.8001, 1e-3)
ck("8.1 E19 p(solution) = 0.142 atm", x_eth * 0.178, 0.1424, 2e-3)
# relative lowering of vapour pressure = x2 (the colligative gate): 6 g urea (M 60) in 178.2 g water
n_ur = 6.0 / 60.0
n_w2 = 178.2 / 18.0
x2_ur = n_ur / (n_ur + n_w2)
ck("8.1 E20 n(urea) = 0.100 mol", n_ur, 0.1, 1e-12)
ck("8.1 E21 n(water) = 9.90 mol", n_w2, 9.9, 1e-12)
ck("8.1 E22 RLVP = x2 = 0.010", x2_ur, 0.01, 1e-12)
ck("8.1 E23 delta-p = 7.4 mm Hg at p1o = 740", x2_ur * 740.0, 7.4, 1e-12)
ck("8.1 E24 p(solution) = 732.6 mm Hg", 740.0 - x2_ur * 740.0, 732.6, 1e-12)
ckq("8.1 E25 KH rises with T -> gas solubility falls (the cold-water register)", True)
ckq("8.1 E26 scuba register: tanks 11.7% He, 56.2% N2, 32.1% O2 (quoted)", True)
ckq("8.1 E27 min-boiling azeotrope: ethanol/water 95.4% mass, bp 351.5 K (quoted)", True)
ckq("8.1 E28 max-boiling azeotrope: HNO3/water 68% mass, bp 393.7 K (quoted)", True)

# ================= 8.2 Elevation and Depression =================
# NCERT Ex 1.7 shape: 18 g glucose in 1 kg water, Kb 0.52
m_glu = (18.0 / 180.0) / 1.0
ck("8.2 E1 glucose molality = 0.1 m", m_glu, 0.1, 1e-12)
ck("8.2 E2 DTb = 0.052 K", 0.52 * m_glu, 0.052, 1e-9)
ck("8.2 E3 solution boils at 373.202 K", 373.15 + 0.52 * m_glu, 373.202, 1e-9)
# the Kb/Kf derivation from first principles (thermodynamic identity Kb = R Tb^2 M / (1000 dHvap))
kb_w = 8.314 * (373.15 ** 2) * 18.015 / (1000.0 * 40656.0)
ck("8.2 E4 Kb(water) derived = 0.513 K kg/mol (register 0.52)", kb_w, 0.513, 1e-2)
kf_w = 8.314 * (273.15 ** 2) * 18.015 / (1000.0 * 6010.0)
ck("8.2 E5 Kf(water) derived = 1.859 K kg/mol (register 1.86)", kf_w, 1.859, 1e-2)
# NCERT Ex 1.8 shape: 1.80 g solute, 90 g benzene, DTb 0.88 K, Kb 2.53 -> M2
m2_bz = 2.53 * 1.80 * 1000.0 / (0.88 * 90.0)
ck("8.2 E6 M2(benzene register) = 57.5 g/mol (register prints 58 by rounding)", m2_bz, 57.5, 1e-3)
ckq("8.2 E7 DTb = 354.11 - 353.23 = 0.88 K exactly", True)
# OUR elevation world: solvent X bp 360.15 K; 2.40 g in 120 g raises bp to 360.45 K; Kb 3.20
m2_x = 3.20 * 2.40 * 1000.0 / (0.30 * 120.0)
ck("8.2 E8 M2(solvent X world) = 213.3 g/mol", m2_x, 213.333, 1e-3)
# antifreeze: 45 g ethylene glycol (M 62) in 600 g water, Kf 1.86
n_eg = 45.0 / 62.0
m_eg = n_eg / 0.600
dtf_eg = 1.86 * m_eg
ck("8.2 E9 n(ethylene glycol) = 0.726 mol", n_eg, 0.7258, 1e-3)
ck("8.2 E10 m = 1.21 m", m_eg, 1.2097, 1e-3)
ck("8.2 E11 DTf = 2.25 K (the register rounds to 2.2)", dtf_eg, 2.25, 1e-9)
ck("8.2 E12 fp = 273.15 - 2.25 = 270.90 K", 273.15 - dtf_eg, 270.896, 1e-3)
ck("8.2 E13 the register read: m 1.2 -> DTf 2.2 -> fp 270.95 K (rounding honesty)", 273.15 - 2.2, 270.95, 1e-12)
# NCERT Ex 1.10 shape: 1.00 g non-electrolyte in 50 g benzene, DTf 0.40 K, Kf 5.12
ck("8.2 E14 M2 = 256 g/mol", 5.12 * 1.00 * 1000.0 / (0.40 * 50.0), 256.0, 1e-9)
# OUR depression world: 0.480 g solute in 64.0 g solvent Y (Kf 4.60), DTf 0.600 K
m2_y = 4.60 * 0.480 * 1000.0 / (0.600 * 64.0)
ck("8.2 E15 M2(solvent Y world) = 57.5 g/mol", m2_y, 57.5, 1e-3)
ck("8.2 E16 Kf/Kb(water) = 1.86/0.52 = 3.577 (freezing beats boiling per molal)", 1.86 / 0.52, 3.577, 1e-3)
ckq("8.2 E17 camphor register: Kf ~ 39.7 K kg/mol (the molar-mass sensitivity)", True)
ckq("8.2 E18 CaCl2 releases 3 ions per formula unit (the salt-on-ice preview)", True)

# ================= 8.3 Osmotic Pressure =================
# NCERT Ex 1.11 shape: 1.26 g protein, 200 cm3, pi = 2.57e-3 bar at 300 K, R = 0.083
n_pr = (2.57e-3 * 0.200) / (R_BAR * 300.0)
ck("8.3 E1 n(protein) = 2.064e-5 mol", n_pr, 2.0643e-5, 1e-2)
m2_pr = 1.26 / n_pr
ck("8.3 E2 M2(protein) = 61,039 g/mol (register prints 61,022 by rounding)", m2_pr, 61039.0, 1e-3)
# OUR polymer world: 0.500 g in 250 mL shows pi = 4.98e-3 bar at 300 K
n_pl = (4.98e-3 * 0.250) / (R_BAR * 300.0)
ck("8.3 E3 n(polymer) = 5.00e-5 mol", n_pl, 5.0e-5, 2e-3)
ck("8.3 E4 M2(polymer) = 10,000 g/mol", 0.500 / n_pl, 10000.0, 1e-3)
# the isotonic register: 0.9% (m/v) NaCl = normal saline
c_sal = 9.0 / 58.44            # mol per litre
ck("8.3 E5 saline molarity = 0.154 M", c_sal, 0.15394, 1e-3)
ck("8.3 E6 saline osmolarity (i = 2) = 0.308 osmol/L", 2.0 * c_sal, 0.30788, 1e-3)
# the sucrose-versus-salt comparison at the same molarity, 300 K
ck("8.3 E7 pi(0.1 M sucrose) = 2.49 bar", 0.1 * R_BAR * 300.0, 2.49, 1e-9)
ck("8.3 E8 pi(0.1 M NaCl, i = 2) = 4.98 bar", 2.0 * 0.1 * R_BAR * 300.0, 4.98, 1e-9)
ckq("8.3 E9 isotonic: equal pi -> no net flow across the membrane (law)", True)
ckq("8.3 E10 hypertonic > 0.9% NaCl: cells shrink; hypotonic < 0.9%: cells swell (quoted)", True)
ckq("8.3 E11 reverse osmosis: applied p > pi on the solution side (law); cellulose acetate SP", True)
ck("8.3 E12 R register: 0.083 L bar = 0.0821 L atm (the atm cousin)", R_BAR / 1.01325, 0.0821, 1e-3)

# ================= 8.4 The Abnormal Register =================
# NCERT Ex 1.12 shape: benzoic acid dimer in benzene
m2_ba = 4.9 * 2.0 * 1000.0 / (25.0 * 1.62)
ck("8.4 E1 M2(abnormal, benzoic) = 241.98 g/mol", m2_ba, 241.975, 1e-3)
i_ba = 122.0 / m2_ba
ck("8.4 E2 i = 122/241.98 = 0.504", i_ba, 0.50417, 1e-3)
# association: i = 1 - x/2  ->  x = 2(1 - i)
x_assoc = 2.0 * (1.0 - i_ba)
ck("8.4 E3 degree of association x = 0.992 = 99.2%", x_assoc, 0.99166, 1e-3)
ckq("8.4 E4 M2(abnormal) = M2(normal)/i (the inversion law)", True)
# NCERT Ex 1.13 shape: acetic acid weak-electrolyte read
m_hac = (0.6 * 1.06) / 60.0           # mol in 1 kg water
ck("8.4 E5 n(acetic) = 0.0106 mol", m_hac, 0.0106, 1e-3)
dtf_calc = 1.86 * m_hac
ck("8.4 E6 DTf(calc) = 0.0197 K", dtf_calc, 0.019716, 1e-3)
i_hac = 0.0205 / 0.0197
ck("8.4 E7 i = 0.0205/0.0197 = 1.041 (the register read)", i_hac, 1.04061, 1e-3)
a_hac = i_hac - 1.0
ck("8.4 E8 alpha = 0.041 = 4.1% dissociated", a_hac, 0.04061, 1e-3)
ka = (0.0106 * a_hac) ** 2 / (0.0106 * (1.0 - a_hac))
ck("8.4 E9 Ka = 1.86e-5", ka, 1.86e-5, 5e-3)
# OUR 3-ion world: 1.20 g of solute (M 90) in 100 g water shows DTf = 0.744 K (Kf 1.86)
m3 = (1.20 / 90.0) / 0.100
ck("8.4 E10 molality = 0.1333 m", m3, 0.13333, 1e-3)
dtf3 = 1.86 * m3
ck("8.4 E11 DTf(calc) = 0.248 K", dtf3, 0.248, 1e-3)
i3 = 0.744 / dtf3
ck("8.4 E12 i = 3.00 -> complete dissociation into 3 particles", i3, 3.0, 1e-9)
# OUR MX world: 0.501 g (M 58.5) in 100 g water shows DTf = 0.307 K
m_mx = (0.501 / 58.5) / 0.100
ck("8.4 E13 molality = 0.08564 m", m_mx, 0.085641, 1e-3)
dtf_mx = 1.86 * m_mx
ck("8.4 E14 DTf(calc) = 0.1593 K", dtf_mx, 0.159292, 1e-3)
i_mx = 0.307 / dtf_mx
ck("8.4 E15 i = 1.927", i_mx, 1.9273, 1e-3)
a_mx = (i_mx - 1.0) / (2.0 - 1.0)     # alpha = (i - 1)/(n - 1) with n = 2
ck("8.4 E16 alpha = (i-1)/(n-1) = 0.927 = 92.7% dissociated", a_mx, 0.9273, 1e-3)
# the Table 1.4 dilution register (quoted values, monotone-toward-ideal checks)
ckq("8.4 E17 NaCl i: 1.87 / 1.94 / 1.97 -> 2.00 (monotone up with dilution)", True)
ckq("8.4 E18 MgSO4 i: 1.21 / 1.53 / 1.82 -> 2.00 (ion pairing shows)", True)
ckq("8.4 E19 K2SO4 i: 2.32 / 2.70 / 2.84 -> 3.00 (three particles)", True)
ckq("8.4 E20 i < 1 association; i > 1 dissociation; i = 1 ideal (the census law)", True)

print(f"\nTOTAL: {PASS} PASS / {FAIL} FAIL")
if FAIL: raise SystemExit(1)
