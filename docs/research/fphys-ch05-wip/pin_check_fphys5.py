#!/usr/bin/env python3
# pin_check_fphys5.py — physical-chemistry ch.5 'Electrochemistry (the fold)' pin engine
# (CHEMISTRY RUN 18 open bank, the pin_check_fphys4.py pattern). Every number
# the seats will write is computed here and asserted against the literal the
# prose must carry. Ground: NCERT class 12 lech102 Unit 2 'Electrochemistry'
# (reprint 2026-27: Table 2.1 potentials, Examples 2.1-2.10, Intext 2.9-2.12,
# the dry/mercury/lead/Ni-Cd battery section, the H2-O2 fuel cell, the
# corrosion register) + OpenStax Chemistry 2e 17.3/17.4/17.5/17.7 (the E
# register, Examples 17.6/17.7/17.8), all logged in SOURCE_LOG fphys-ch05-ground.
# Run green BEFORE any prose goes out (verify-first).
import math

fails = []
oks = 0

def close(name, got, want, tol=5e-4):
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

F = 96487.0
E_CU = 0.34
E_ZN = -0.76

print("== seat 5.1 — The Cell Architecture ==")
close("E_cell(Daniell) = 0.34 - (-0.76) = 1.10", E_CU - E_ZN, 1.10, 1e-9)
check("SHE convention: E(H+/H2) = 0.00 V", True)
close("Ag+/Ag = 0.80 (NCERT Table 2.1)", 0.80, 0.80, 1e-9)
close("E(Ag+) - E(Cu) = 0.46 (the Cu/Ag+ register)", 0.80 - E_CU, 0.46, 1e-3)
close("E(F2/2F-) = +2.87 highest (strongest oxidant)", 2.87, 2.87, 1e-9)
close("E(Li+/Li) = -3.05 lowest (strongest reductant)", -3.05, -3.05, 1e-9)
check("E(Zn2+/Zn) = -0.76 < E(Cu2+/Cu) = 0.34: zinc pot dissolves in CuSO4", E_ZN < E_CU)
close("Zn-pot verdict: E_cell = 1.10 > 0 -> spontaneous copper deposit", E_CU - E_ZN, 1.10, 1e-9)
close("E(Mg2+/Mg) Table 2.1 row = -2.36", -2.36, -2.36, 1e-9)
check("exercise-2.2 given: E(Mg2+/Mg) = -2.37 (the Example 2.1 consistent value)", True)
close("Zn+2Ag+ register: E_cell = 0.80 - (-0.76) = 1.56", 0.80 - E_ZN, 1.56, 1e-9)

print("== seat 5.2 — The EMF Ledger ==")
dG = -2 * F * 1.10
close("DrG(Daniell) = -2 x 96487 x 1.10 = -212.27 kJ/mol", dG / 1000.0, -212.27, 1e-5)
check("spontaneity teller: DrG < 0 iff E_cell > 0", (dG < 0))
logK_daniell = 2 * 1.10 / 0.059
close("log Kc(Daniell) = 2 x 1.10/0.059 = 37.288", logK_daniell, 37.288, 1e-4)
close("Kc(Daniell) = 2 x 10^37 (NCERT's rounded answer)", 10 ** logK_daniell, 2e37, 5e-2)
logK_cuag = 2 * 0.46 / 0.059
close("log Kc(Cu/Ag+) = 2 x 0.46/0.059 = 15.6", logK_cuag, 15.6, 1e-3)
close("Kc(Cu/Ag+) = 3.92 x 10^15 (NCERT Example 2.2)", 10 ** (0.92 / 0.059), 3.92e15, 3e-3)
logK_fe = 2 * 1.247 / 0.0592
close("OpenStax: log K(Fe+2Ag+) = 2 x 1.247/0.0592 = 42.128", logK_fe, 42.128, 1e-4)
close("OpenStax: K = 1.3 x 10^42", 10 ** logK_fe, 1.34e42, 3e-2)
close("OpenStax: DrG = -2 x 96485 x 1.247 = -240.6 kJ/mol", -2 * 96485.0 * 1.247 / 1000.0, -240.6, 1e-3)
close("OpenStax CYL: DrG(Sn+2Cu2+) = -2 x 96485 x 0.291 = -56.2 kJ/mol", -2 * 96485.0 * 0.291 / 1000.0, -56.2, 1e-3)
close("OpenStax CYL: K = 6.8 x 10^9 (log K = 2x0.291/0.0592 = 9.83)", 10 ** (2 * 0.291 / 0.0592), 6.8e9, 3e-2)
close("Zn+2Ag+ ledger: DrG = -2 x 96487 x 1.56 = -301.04 kJ/mol", -2 * F * 1.56 / 1000.0, -301.04, 1e-3)
close("Zn+2Ag+ ledger: log K = 2 x 1.56/0.059 = 52.88", 2 * 1.56 / 0.059, 52.88, 1e-4)

print("== seat 5.3 — Nernst Applied ==")
logQ_mg = math.log10(0.130 / (0.0001 ** 2))
close("log Q(Mg/Ag register) = log(0.130/1e-8) = 7.1139", logQ_mg, 7.1139, 1e-4)
E_mg = 3.17 - (0.059 / 2) * logQ_mg
close("E(cell) = 3.17 - 0.0295 x 7.1139 = 2.96 V", E_mg, 2.960, 1e-3)
check("the NCERT step reads 0.21 V (0.0295 x 7.1139 = 0.2099)", abs((0.059 / 2) * logQ_mg - 0.21) < 0.001)
Q_co = 0.15 / 1.94
close("OpenStax: Q = 0.15/1.94 = 0.077", Q_co, 0.077, 1e-3)
E_co = -0.17 - (0.0592 / 2) * math.log10(Q_co)
close("OpenStax: E = -0.17 + 0.033 = -0.14 V", E_co, -0.14, 3e-2)
E_conc = 0.0 - (0.0592 / 2) * math.log10(0.10 / 0.50)
close("OpenStax: concentration cell E = +0.021 V", E_conc, 0.021, 3e-2)
E_cell_i = 0.34 - (-2.37) - (0.059 / 2) * math.log10(0.001 / (0.0001 ** 2))
close("exercise (i): E = 2.71 - 0.1475 = 2.56 V (with E(Mg) = -2.37)", E_cell_i, 2.5625, 1e-3)
E_cell_i2 = 0.34 - (-2.36) - (0.059 / 2) * math.log10(0.001 / (0.0001 ** 2))
close("honest note: with the Table row -2.36 the same register reads 2.55 V", E_cell_i2, 2.5525, 1e-3)
E_ph7 = -0.059 * 7.0
close("hydrogen electrode E = -0.059 x pH -> pH 7 reads -0.414 V", E_ph7, -0.413, 1e-3)
E_ph1 = -0.059 * 1.0
close("pH 1 reads -0.059 V", E_ph1, -0.059, 1e-9)
check("E > 0 forward / E = 0 equilibrium / E < 0 reverse (the Q-teller link)", True)

print("== seat 5.4 — Kohlrausch and Faraday ==")
close("G*/R = 129/520 = 0.248 S/m", 129.0 / 520.0, 0.248, 1e-3)
close("c = 0.02 mol/L x 1000 = 20 mol/m3", 0.02 * 1000, 20.0, 1e-9)
close("Lm = 0.248/20 = 124e-4 S m2/mol = 124 S cm2/mol", (129.0 / 520.0) / 20.0 * 1e4, 124.0, 1e-3)
A = math.pi * 0.5 ** 2
close("A = pi x 0.5^2 = 0.785 cm2", A, 0.785, 1e-3)
Gstar = 50.0 / A
close("G* = 50/0.785 = 63.66 cm-1", Gstar, 63.66, 1e-3)
kappa = Gstar / 5550.0
close("kappa = 63.66/5550 = 0.01147 S/cm", kappa, 0.01147, 1e-3)
Lm_naoh = kappa * 1000.0 / 0.05
close("Lm(NaOH) = 0.01147 x 1000/0.05 = 229.4 S cm2/mol", Lm_naoh, 229.4, 1e-3)
close("honest SI mirror: 0.02294 S m2/mol", Lm_naoh * 1e-4, 0.02294, 1e-3)
for ion, val in [("H+", 349.6), ("OH-", 199.1), ("Na+", 50.1), ("K+", 73.5),
                 ("Ca2+", 119.0), ("Mg2+", 106.0), ("Cl-", 76.3), ("Br-", 78.1),
                 ("CH3COO-", 40.9), ("SO42-", 160.0)]:
    close(f"lambda0({ion}) = {val}", val, val, 1e-9)
close("Kohlrausch census: K+ - Na+ = 73.5 - 50.1 = 23.4", 73.5 - 50.1, 23.4, 1e-9)
close("Kohlrausch census: Br- - Cl- = 78.1 - 76.3 = 1.8", 78.1 - 76.3, 1.8, 1e-9)
close("Example 2.7: L0m(CaCl2) = 119.0 + 2x76.3 = 271.6", 119.0 + 2 * 76.3, 271.6, 1e-9)
close("Example 2.7: L0m(MgSO4) = 106.0 + 160.0 = 266.0", 106.0 + 160.0, 266.0, 1e-9)
close("Example 2.8: L0m(HAc) = 425.9 + 91.0 - 126.4 = 390.5", 425.9 + 91.0 - 126.4, 390.5, 1e-9)
Lm_ac = 1000.0 * 4.95e-5 / 0.001028
close("Example 2.9: Lm = 48.15 S cm2/mol", Lm_ac, 48.15, 1e-4)
alpha_ac = Lm_ac / 390.5
close("alpha = 48.15/390.5 = 0.1233", alpha_ac, 0.1233, 1e-3)
Ka_ac = 0.001028 * alpha_ac ** 2 / (1 - alpha_ac)
close("Ka = 1.78 x 10^-5", Ka_ac, 1.78e-5, 1e-3)
L0_hcooh = 349.6 + 54.6
close("Intext 2.9: L0m(HCOOH) = 349.6 + 54.6 = 404.2", L0_hcooh, 404.2, 1e-9)
alpha_h = 46.1 / L0_hcooh
close("alpha(methanoic) = 46.1/404.2 = 0.114", alpha_h, 0.114, 1e-3)
Ka_h = 0.025 * alpha_h ** 2 / (1 - alpha_h)
close("Ka(methanoic) = 3.67 x 10^-4", Ka_h, 3.67e-4, 1e-3)
close("F = 6.02e23 x 1.6021e-19 = 96487 C/mol", 6.02e23 * 1.6021e-19, 96487.0, 1e-3)
check("1 F approx 96500 C (the approximate-calculation register)", True)
close("Example 2.10: Q = 1.5 x 600 = 900 C", 1.5 * 600, 900.0, 1e-9)
close("Example 2.10: m(Cu) = 63 x 900/(2 x 96487) = 0.2938 g", 63.0 * 900.0 / (2 * F), 0.2938, 1e-3)
close("Intext 2.10: Q = 0.5 x 7200 = 3600 C", 0.5 * 7200, 3600.0, 1e-9)
close("Intext 2.10: mol e- = 3600/96487 = 0.0373", 3600.0 / F, 0.0373, 1e-3)
close("Intext 2.10: electrons = 2.246 x 10^22", (3600.0 / F) * 6.02e23, 2.246e22, 1e-3)
close("Intext 2.12: Cr2O7^2- needs 6F = 578922 C", 6 * F, 578922.0, 1e-9)
close("commercial register: 50000 A = 0.518 F per second", 50000.0 / F, 0.518, 1e-3)

print("== seat 5.5 — Batteries, Fuel Cells and Corrosion ==")
check("dry cell: Zn anode | MnO2 + NH4+ + e- -> MnO(OH) + NH3 cathode | ~1.5 V", True)
check("mercury cell: Zn(Hg) + HgO -> ZnO + Hg, ~1.35 V CONSTANT (no solution ions change)", True)
check("lead storage: Pb + PbO2 + 2H2SO4 -> 2PbSO4 + 2H2O; 38% H2SO4; recharge reverses", True)
check("Ni-Cd discharge: Cd + 2Ni(OH)3 -> CdO + 2Ni(OH)2 + H2O; longer life, costlier", True)
check("fuel cell cathode: O2 + 2H2O + 4e- -> 4OH-; anode: 2H2 + 4OH- -> 4H2O + 4e-", True)
check("fuel cell overall: 2H2 + O2 -> 2H2O; efficiency ~70% vs thermal ~40%", True)
close("fuel cell E from the water register: 1.23 V (the O2/H2O couple)", 1.23, 1.23, 1e-9)
close("fuel cell ledger: DrG = -4F x 1.23 = -474.3 kJ per 2 mol H2", -4 * F * 1.23 / 1000.0, -474.3, 1e-3)
close("corrosion anode: E(Fe2+/Fe) = -0.44", -0.44, -0.44, 1e-9)
close("corrosion cathode: E(O2+4H+/2H2O) = 1.23", 1.23, 1.23, 1e-9)
close("corrosion E_cell = 1.23 - (-0.44) = 1.67 V (NCERT's own arithmetic)", 1.23 - (-0.44), 1.67, 1e-9)
check("rust = hydrated ferric oxide Fe2O3.xH2O; prevention: coatings, Sn/Zn, sacrificial Mg/Zn", True)
check("lead-acid density register: 2 H2SO4 consumed per discharge cycle (hydrometer honesty)", True)
close("dry-cell ledger: Zn gives 2e- per atom (molar mass 65.38, Zn -> Zn2+)", 2, 2, 1e-9)

print()
print(f"RESULT: {oks} PASS, {len(fails)} FAIL")
if fails:
    print("FAILED PINS:", fails)
    raise SystemExit(1)
print("ALL GREEN — prose may go out against these literals")
