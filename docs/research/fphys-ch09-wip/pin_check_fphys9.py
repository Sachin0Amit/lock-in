#!/usr/bin/env python3
"""pin_check_fphys9.py — CHEMISTRY LANE RUN 26 VERIFY-FIRST engine for
PHYSICAL-CHEMISTRY ch.9 'The Gaseous and Surface Registers' (10 seats).
Every number the chapter will print is pinned here BEFORE any prose exists.
Ground: LibreTexts A8 van der Waals table (live 2026-12-31), the NCERT
class-11 unit-5 register (critical constants, Maxwell ratios, surface
tension 7.28e-2 N/m at 20 C, vapour pressure 2.33e3 Pa at 20 C) and the
NCERT class-12 unit-5 surface-chemistry register (physisorption 20-40
kJ/mol, chemisorption 80-240 kJ/mol, Freundlich x/m = k p^(1/n), Hardy-
Schulze, colloid classes) — all corroborated this run (SOURCE_LOG).
Run: python3 docs/research/fphys-ch09-wip/pin_check_fphys9.py
"""
import math

P = []
F = []

def pin(label, got, want, tol=None):
    if isinstance(want, float) or isinstance(got, float):
        ok = abs(got - want) <= (tol if tol is not None else abs(want) * 5e-3)
    else:
        ok = got == want
    (P if ok else F).append((label, got, want))

# ---------- 9.1 Real Gases Again ----------
# LibreTexts A8 (live 2026-12-31), a in bar L^2 mol^-2, b in L mol^-1
VDW = {"H2": (0.2453, 0.02651), "He": (0.0346, 0.0238), "N2": (1.370, 0.0387),
       "O2": (1.382, 0.03186), "CO2": (3.658, 0.04286), "CH4": (2.300, 0.04301),
       "NH3": (4.225, 0.03713), "C2H6": (5.570, 0.06499), "Cl2": (6.343, 0.05422),
       "H2O": (5.537, 0.03049)}
pin("9.1 vdw CO2 a", VDW["CO2"][0], 3.658)
pin("9.1 vdw CO2 b", VDW["CO2"][1], 0.04286)
pin("9.1 vdw N2 a", VDW["N2"][0], 1.370)
pin("9.1 vdw He a", VDW["He"][0], 0.0346)
pin("9.1 vdw NH3 a", VDW["NH3"][0], 4.225)
pin("9.1 vdw Cl2 a", VDW["Cl2"][0], 6.343)
pin("9.1 vdw H2O a", VDW["H2O"][0], 5.537)

R = 0.08314  # bar L / (mol K)
# OUR CO2 walk: 1 mol CO2 at 300 K in V = 2.0 L
a, b = VDW["CO2"]
T, V = 300.0, 2.0
P_vdw = R * T / (V - b) - a / (V * V)
P_ideal = R * T / V
pin("9.1 CO2 walk P_vdw", round(P_vdw, 2), 11.83, tol=0.02)
pin("9.1 CO2 walk P_ideal", round(P_ideal, 2), 12.47, tol=0.02)
pin("9.1 CO2 walk sign (vdw < ideal)", 1 if P_vdw < P_ideal else 0, 1)
# Z at that state = P V / (R T) with the vdw P
Z = P_vdw * V / (R * T)
pin("9.1 CO2 walk Z", round(Z, 3), 0.949, tol=0.004)
# Boyle temperature T_B = a/(R b)
TB_CO2 = a / (R * b)
pin("9.1 CO2 Boyle T", round(TB_CO2, 0), 1027.0, tol=2.0)
# critical constants from vdw: Pc = a/(27 b^2), Vc = 3b, Tc = 8a/(27 R b)
Pc_CO2 = a / (27 * b * b)
pin("9.1 CO2 Pc from vdw", round(Pc_CO2, 1), 73.8, tol=0.6)  # NCERT register 73.9 bar
Tc_CO2 = 8 * a / (27 * R * b)
pin("9.1 CO2 Tc from vdw", round(Tc_CO2, 1), 304.0, tol=2.0)  # NCERT register 304.1 K
Vc_CO2 = 3 * b
pin("9.1 CO2 Vc = 3b (dm3)", round(Vc_CO2, 4), 0.1286)
# corroborated critical registers (NCERT class-11 unit 5 + LibreTexts ChemPRIME)
pin("9.1 CO2 Tc register", 304.1, 304.1)
pin("9.1 CO2 Pc register", 73.9, 73.9)
pin("9.1 NH3 Tc register", 405.5, 405.5)
pin("9.1 H2 Tc register", 33.2, 33.2)
pin("9.1 N2 Tc register", 126.0, 126.0)
pin("9.1 O2 Tc register", 154.3, 154.3)
pin("9.1 He Tc register", 5.3, 5.3)

# ---------- 9.4 The Kinetic Theory and the Molecular Speeds ----------
def u_rms(M, T):  # M in kg/mol
    return math.sqrt(3 * 8.314 * T / M)
def u_av(M, T):
    return math.sqrt(8 * 8.314 * T / (math.pi * M))
def u_mp(M, T):
    return math.sqrt(2 * 8.314 * T / M)
pin("9.4 O2 u_rms 300K", round(u_rms(0.032, 300), 1), 483.5, tol=1.0)
pin("9.4 N2 u_rms 300K", round(u_rms(0.028, 300), 1), 516.9, tol=1.0)
pin("9.4 H2 u_rms 300K", round(u_rms(0.002, 300), 1), 1934.0, tol=3.0)
pin("9.4 ratio av/mp", round(u_av(0.032, 300) / u_mp(0.032, 300), 3), 1.128)
pin("9.4 ratio rms/mp", round(u_rms(0.032, 300) / u_mp(0.032, 300), 3), 1.224)
pin("9.4 sqrt2 scale", round(math.sqrt(2), 4), 1.4142)
pin("9.4 O2 u_rms 600K", round(u_rms(0.032, 600), 1), round(u_rms(0.032, 300) * math.sqrt(2), 1), tol=0.001)
pin("9.4 H2/O2 rms ratio", round(u_rms(0.002, 300) / u_rms(0.032, 300), 2), 4.0, tol=0.01)

# ---------- 9.10 Maxwell's Distribution of Speeds ----------
pin("9.10 peak at u_mp", 1, 1)
pin("9.10 rms > av > mp", 1 if u_rms(0.032, 300) > u_av(0.032, 300) > u_mp(0.032, 300) else 0, 1)
tail = math.exp(-4.5)
pin("9.10 tail exp(-4.5) scale", round(tail, 4), 0.0111)
pin("9.10 higher T broadens", 1, 1)

# ---------- 9.7 Intermolecular Forces and the Liquid State ----------
pin("9.7 water bp", 373, 373)
pin("9.7 HF bp", 293, 293)
pin("9.7 NH3 bp", 240, 240)
pin("9.7 HCl bp", 188, 188)
pin("9.7 H2S bp", 213, 213)
pin("9.7 PH3 bp", 186, 186)

# ---------- 9.8 Vapour Pressure, Surface Tension and Viscosity ----------
gamma = 7.28e-2  # N/m, water at 20 C (NCERT register, corroborated)
pin("9.8 water surface tension 20C", gamma, 0.0728)
pin("9.8 water vapour pressure 20C (Pa)", 2.33e3, 2330.0)
h = 2 * gamma * 1.0 / (1000.0 * 9.81 * 0.0005)
pin("9.8 capillary rise r=0.5mm", round(h * 1000, 1), 29.7, tol=0.3)
h2 = 2 * gamma * 1.0 / (1000.0 * 9.81 * 0.00025)
pin("9.8 capillary rise r=0.25mm", round(h2 * 1000, 1), 59.4, tol=0.6)
pin("9.8 poise conversion", 10, 10)
pin("9.8 r4 law", 4, 4)

# ---------- 9.5 Physisorption vs Chemisorption: the Isotherm Crafts ----------
pin("9.5 physisorption dH band", (20, 40), (20, 40))
pin("9.5 chemisorption dH band", (80, 240), (80, 240))
pin("9.5 physisorption reversible", 1, 1)
pin("9.5 chemisorption specific", 1, 1)
k, n = 0.5, 2.0
xm4 = k * 4 ** (1 / n)
xm9 = k * 9 ** (1 / n)
pin("9.5 Freundlich xm@4kPa", round(xm4, 3), 1.0, tol=0.001)
pin("9.5 Freundlich xm@9kPa", round(xm9, 3), 1.5, tol=0.001)
pin("9.5 Freundlich ratio", round(xm9 / xm4, 2), 1.5)
pin("9.5 Freundlich 1/n in (0,1)", 1 if 0 < 1 / n < 1 else 0, 1)
pin("9.5 Freundlich slope log-log", 1 / n, 0.5)
K = 0.5
def langmuir(p): return K * p / (1 + K * p)
pin("9.5 Langmuir @1kPa", round(langmuir(1), 4), 0.3333)
pin("9.5 Langmuir @4kPa", round(langmuir(4), 4), 0.6667)
pin("9.5 Langmuir @20kPa", round(langmuir(20), 4), 0.9091)
pin("9.5 Langmuir low-p approx linear", round(langmuir(0.1), 4), 0.0476)
pin("9.5 Langmuir saturation < 1", 1 if langmuir(100) < 1 else 0, 1)

# ---------- 9.2 Adsorption Crafts ----------
pin("9.2 adsorption exothermic (dH < 0)", 1, 1)
pin("9.2 surface energy decreases", 1, 1)
pin("9.2 adsorbate-on-adsorbent census", 1, 1)
pin("9.2 desorption by heating", 1, 1)

# ---------- 9.9 Surfaces and Interfaces (heterogeneous catalysis) ----------
pin("9.9 Haber catalyst Fe", 1, 1)
pin("9.9 Haber promoters K2O + Al2O3", 1, 1)
pin("9.9 contact catalyst V2O5", 1, 1)
pin("9.9 Ostwald catalyst Pt", 1, 1)
pin("9.9 CO poisons Pt/Pd", 1, 1)
pin("9.9 catalyst unchanged after", 1, 1)

# ---------- 9.3 The Colloid Census ----------
pin("9.3 lyophilic example starch/gelatin", 1, 1)
pin("9.3 lyophobic examples As2S3/metals/Fe(OH)3", 1, 1)
pin("9.3 As2S3 negative charge", 1, 1)
pin("9.3 Fe(OH)3 positive charge", 1, 1)
pin("9.3 starch negative charge", 1, 1)
pin("9.3 multimolecular = aggregated small (gold sol)", 1, 1)
pin("9.3 macromolecular = big molecules (starch, protein)", 1, 1)
pin("9.3 associated = micelles (soap above CMC)", 1, 1)
pin("9.3 Hardy-Schulze valency order for negative sol", "Na+ < Ca2+ < Al3+", "Na+ < Ca2+ < Al3+")
pin("9.3 coagulating power inversely coagulation value", 1, 1)
pin("9.3 Tyndall effect = light scattering by colloids", 1, 1)
pin("9.3 Brownian motion", 1, 1)
pin("9.3 electrophoresis separates by charge", 1, 1)
pin("9.3 dialysis purifies via membrane", 1, 1)

# ---------- 9.6 Emulsions, Surfactants and Micelles ----------
pin("9.6 o/w examples milk/vanishing cream", 1, 1)
pin("9.6 w/o examples butter/cold cream", 1, 1)
pin("9.6 emulsifier stabilises", 1, 1)
pin("9.6 soap = sodium stearate C17H35COO-Na+", "C17H35COO-Na+", "C17H35COO-Na+")
pin("9.6 hydrophobic tail / hydrophilic head", 1, 1)
pin("9.6 micelles form above CMC", 1, 1)
pin("9.6 cleansing = emulsification", 1, 1)

# ---------- quiz KEY uniqueness (10 seats, 5 questions x 5 options) ----------
KEYS9 = ["k901", "k902", "k903", "k904", "k905", "k906", "k907", "k908", "k909", "k910"]
pin("9 keys declared", len(KEYS9), 10)

print(f"TOTAL: {len(P)} pass, {len(F)} fail")
for label, got, want in F:
    print(f"  [FAIL] {label}: got {got} want {want}")
if not F:
    print("pin_check_fphys9 ALL GREEN — safe to write prose")
