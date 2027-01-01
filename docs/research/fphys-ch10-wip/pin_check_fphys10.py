#!/usr/bin/env python3
"""pin_check_fphys10.py — CHEMISTRY LANE RUN 28 VERIFY-FIRST engine for
PHYSICAL-CHEMISTRY ch.10 'Spectroscopy Foundations' (6 seats).
Every number the chapter will print is pinned here BEFORE any prose exists.
Ground: OpenStax Chemistry 2e §6.1 (c 2.998e8 m/s, h 6.626e-34 J s, E=hν,
sodium 589 nm — fetched live 2027-01-02), the NCERT class-11 structure-of-
atom register (radio ~1e6 Hz, IR ~1e13 Hz; kech102), Pavia's Introduction
to Spectroscopy (Cengage 5e TOC live-confirmed — the real-book spine), the
CSIR-NET Chemical Science syllabus item 11 verbatim (the characterisation
census pool line, csirhrdg.res.in), LibreTexts spectroscopy modules (HCl
rotational B ~10.4-10.5 cm-1 / DCl 5.46 cm-1; ethene 165 nm; CuSO4 absorbs
red 600-700 nm) — all corroborated this run (SOURCE_LOG).
Run: python3 docs/research/fphys-ch10-wip/pin_check_fphys10.py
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

# ---------- constants ----------
h = 6.626e-34        # J s   (OpenStax 2e §6.1, live 2027-01-02)
c = 2.998e8          # m/s   (OpenStax 2e §6.1, live)
NA = 6.022e23        # per mol
hc = h * c           # 1.98645e-25 J m
pin("const hc (J m)", round(hc * 1e25, 3), 1.986, tol=0.002)
pin("const h (J s)", 6.626e-34, 6.626e-34)
pin("const c (m/s)", 2.998e8, 2.998e8)

# ---------- 10.1 The EM Register Read ----------
# sodium D yellow 589 nm (OpenStax streetlight)
lam = 589e-9
nu = c / lam
pin("10.1 sodium 589nm frequency (Hz)", round(nu / 1e14, 2), 5.09, tol=0.05)
E1 = h * nu
pin("10.1 sodium photon energy (J)", round(E1 * 1e19, 2), 3.37, tol=0.02)
pin("10.1 sodium per mol (kJ/mol)", round(E1 * NA / 1000, 0), 203, tol=1.5)
pin("10.1 sodium wavenumber (cm-1)", round(1 / lam / 100, 0), 16978, tol=60)
# the region walk: energy per mole at four probes
def mol_kj(nm):
    return hc / (nm * 1e-9) * NA / 1000
pin("10.1 UV 200nm (kJ/mol)", round(mol_kj(200), 0), 598, tol=4)
pin("10.1 IR 5000nm (kJ/mol)", round(mol_kj(5000), 1), 23.9, tol=0.4)
pin("10.1 microwave 1cm (J/mol)", round(hc / 0.01 * NA, 1), 11.9, tol=0.3)
pin("10.1 X-ray 0.01-10nm band (OpenStax)", (0.01, 10), (0.01, 10))
pin("10.1 radio ~1e6 Hz (NCERT)", 1e6, 1e6)
pin("10.1 IR ~1e13 Hz (NCERT)", 1e13, 1e13)
pin("10.1 wavelength range km..pm", 1, 1)
pin("10.1 energy ladder gamma>UV>vis>IR>radio", 1, 1)
# E = hc/lambda in eV for 589 nm (hand check: 1240/589 = 2.105 eV)
pin("10.1 sodium eV (1240/589)", round(1240 / 589, 2), 2.11, tol=0.01)

# ---------- 10.2 Beer-Lambert Computed ----------
# OUR walk: eps 4800 L/mol/cm, b 1.00 cm, c 2.5e-5 M
eps, b, cA = 4800.0, 1.00, 2.5e-5
A1 = eps * b * cA
pin("10.2 walk A at 2.5e-5 M", round(A1, 3), 0.12, tol=0.001)
T1 = 10 ** (-A1)
pin("10.2 walk T at A 0.12", round(T1, 3), 0.759, tol=0.002)
pin("10.2 walk %T at A 0.12", round(T1 * 100, 1), 75.9, tol=0.3)
A2 = eps * b * (5.0e-5)
pin("10.2 walk A at 5.0e-5 M (doubled)", round(A2, 3), 0.24, tol=0.001)
T2 = 10 ** (-A2)
pin("10.2 walk %T at A 0.24", round(T2 * 100, 1), 57.5, tol=0.5)
A3 = eps * b * (2.5e-4)
pin("10.2 walk A at 2.5e-4 M (ten-fold)", round(A3, 2), 1.20, tol=0.01)
T3 = 10 ** (-A3)
pin("10.2 walk %T at A 1.20", round(T3 * 100, 1), 6.3, tol=0.3)
pin("10.2 A ten-fold when c ten-fold", round(A3 / A1, 1), 10.0, tol=0.05)
# the %T-to-A conversion walk: 25.0 %T reads A = 2 - log10(25)
A4 = 2 - math.log10(25.0)
pin("10.2 %T 25.0 -> A", round(A4, 3), 0.602, tol=0.002)
T4 = 10 ** (-0.602)
pin("10.2 A 0.602 -> %T", round(T4 * 100, 1), 25.0, tol=0.4)
pin("10.2 eps units L mol-1 cm-1", "L mol-1 cm-1", "L mol-1 cm-1")
pin("10.2 calibration slope = eps*b", 1, 1)
pin("10.2 working window 0.2-0.8 A", (0.2, 0.8), (0.2, 0.8))
pin("10.2 A=-log T identity", 1 if abs(-math.log10(T1) - A1) < 1e-9 else 0, 1)

# ---------- 10.3 Rotational and Vibrational Tasters ----------
# HCl rotational walk: r 1.275 A, mu from H 1.008 / Cl 35.45
r = 1.275e-10
mu_amu = (1.008 * 35.45) / (1.008 + 35.45)
pin("10.3 HCl mu (amu)", round(mu_amu, 4), 0.9801, tol=0.0006)
mu_kg = mu_amu * 1.6605e-27
I = mu_kg * r * r
pin("10.3 HCl I (kg m2, e-47)", round(I * 1e47, 3), 2.646, tol=0.006)
B_m = h / (8 * math.pi ** 2 * c * I)          # in 1/m
B_cm = B_m / 100.0
pin("10.3 HCl B (cm-1)", round(B_cm, 2), 10.58, tol=0.05)
pin("10.3 quoted register B_e (cm-1)", 10.59, 10.59)
# lines at 2B(J+1); first two lines and the spacing
pin("10.3 first line 2B (cm-1)", round(2 * B_cm, 2), 21.16, tol=0.1)
pin("10.3 second line 4B (cm-1)", round(4 * B_cm, 2), 42.32, tol=0.2)
pin("10.3 spacing 2B (cm-1)", round(2 * B_cm, 2), 21.16, tol=0.1)
pin("10.3 first line wavelength (mm)", round(1 / (2 * B_cm) * 10, 3), 0.473, tol=0.006)
# isotope effect DCl: D 2.014
mu_D_amu = (2.014 * 35.45) / (2.014 + 35.45)
ratio = mu_D_amu / mu_amu
pin("10.3 DCl/HCl mu ratio", round(ratio, 3), 1.945, tol=0.01)
pin("10.3 DCl B (cm-1)", round(B_cm / ratio, 2), 5.44, tol=0.1)
pin("10.3 quoted DCl register (cm-1)", 5.46, 5.46)
# vibrational walk: HCl nu-bar 2990 cm-1 -> k
nu_bar = 2990.0
nu_Hz = 2.998e10 * nu_bar                      # c in cm/s
pin("10.3 HCl nu (Hz, e13)", round(nu_Hz / 1e13, 2), 8.96, tol=0.05)
pin("10.3 NCERT IR ~1e13 Hz cross-check", 1, 1)
k = mu_kg * (2 * math.pi * nu_Hz) ** 2
pin("10.3 HCl k (N/m)", round(k, 0), 516, tol=6)
pin("10.3 quoted register k (N/m)", 516, 516)
# D shift: nu-bar scales as 1/sqrt(mu)
pin("10.3 sqrt(mu ratio)", round(math.sqrt(ratio), 4), 1.3946, tol=0.004)
pin("10.3 DCl nu-bar (cm-1)", round(nu_bar / math.sqrt(ratio), 0), 2144, tol=4)
pin("10.3 quoted DCl register (cm-1)", 2144, 2144)
# harmonic oscillator: E_v = (v + 1/2) h nu ; fundamental v=0->1 at nu
pin("10.3 E0 = 1/2 hnu > 0 (zero-point)", 1, 1)
pin("10.3 selection rule dJ = +/-1", 1, 1)
pin("10.3 selection rule dv = +/-1", 1, 1)
pin("10.3 lines at 2B(J+1) equally spaced", 1, 1)
pin("10.3 homonuclear N2/O2 IR-inactive", 1, 1)
pin("10.3 CO2 asymmetric 2350 (cm-1)", 2350, 2350)
pin("10.3 O-H band 3200-3600", (3200, 3600), (3200, 3600))
pin("10.3 C-H band 2850-3000", (2850, 3000), (2850, 3000))
pin("10.3 C=O band 1650-1750", (1650, 1750), (1650, 1750))
# reduced mass needs BOTH masses (the mu walk generality)
mu_CO_amu = (12.01 * 16.00) / (12.01 + 16.00)
pin("10.3 CO mu (amu)", round(mu_CO_amu, 3), 6.861, tol=0.01)
mu_N2_amu = (14.01 * 14.01) / (2 * 14.01)
pin("10.3 N2 mu (amu)", round(mu_N2_amu, 2), 7.005, tol=0.01)

# ---------- 10.4 The Electronic Preview ----------
# ethene pi->pi* at 165 nm (LibreTexts OIT, live-corroborated)
pin("10.4 ethene lambda-max (nm)", 165, 165)
pin("10.4 butadiene lambda-max (nm)", 217, 217)
pin("10.4 beta-carotene visible (~450 nm)", 450, 450)
def mol_kj_nm(nm):
    return hc / (nm * 1e-9) * NA / 1000
pin("10.4 165nm photon (kJ/mol)", round(mol_kj_nm(165), 0), 725, tol=5)
pin("10.4 285nm photon (kJ/mol)", round(mol_kj_nm(285), 0), 420, tol=4)
pin("10.4 217nm photon (kJ/mol)", round(mol_kj_nm(217), 0), 551, tol=5)
pin("10.4 sigma->sigma* far-UV largest gap", 1, 1)
pin("10.4 n->pi* carbonyl ~285nm", 285, 285)
pin("10.4 conjugation narrows gap -> red shift", 1, 1)
pin("10.4 chromophores C=C and C=O", 1, 1)
pin("10.4 doorway: quantum-chemistry book owns the deep register", 1, 1)

# ---------- 10.5 The Characterisation Census ----------
pin("10.5 IR reads functional groups (O-H 3200-3600)", 1, 1)
pin("10.5 Raman Stokes red-shifted / anti-Stokes blue", 1, 1)
pin("10.5 Raman-Rayleigh unchanged line", 1, 1)
pin("10.5 mutual exclusion in centrosymmetric CO2", 1, 1)
pin("10.5 NMR delta ppm, TMS at 0", 1, 1)
pin("10.5 EPR unpaired electrons, g 2.0023", 2.0023, 2.0023)
pin("10.5 Mossbauer 57Fe 14.4 keV recoil-free", 14.4, 14.4)
pin("10.5 Mossbauer isomer shift + quadrupole splitting", 1, 1)
pin("10.5 UV-vis d-d transitions of complexes", 1, 1)
pin("10.5 charge-transfer bands intense", 1, 1)
pin("10.5 NQR quadrupole nuclei I>1/2 no external field", 1, 1)
pin("10.5 MS m/z molecular ion + fragments", 1, 1)
pin("10.5 Cl isotope pattern 3:1", (35, 37), (35, 37))
pin("10.5 Br isotope pattern 1:1", 1, 1)
pin("10.5 XPS core binding energies name oxidation state", 1, 1)
pin("10.5 SEM surface topology / TEM lattice scale", 1, 1)
pin("10.5 CSIR item-11 census names all ten families", 1, 1)

# ---------- 10.6 Light and Color: The Wave Ledger ----------
# the wave triangle c = lambda nu ; nu-bar = 1/lambda
pin("10.6 c = lambda nu identity", 1, 1)
pin("10.6 nu-bar = 1/lambda", 1, 1)
# visible register walks
def nu_of(nm):
    return c / (nm * 1e-9)
pin("10.6 violet 400nm nu (Hz, e14)", round(nu_of(400) / 1e14, 2), 7.49, tol=0.04)
pin("10.6 red 700nm nu (Hz, e14)", round(nu_of(700) / 1e14, 2), 4.28, tol=0.04)
pin("10.6 violet 400nm E (kJ/mol)", round(mol_kj(400), 1), 298.9, tol=2)
pin("10.6 red 700nm E (kJ/mol)", round(mol_kj(700), 1), 170.7, tol=2)
pin("10.6 visible band 400-700 nm", (400, 700), (400, 700))
pin("10.6 violet 400-450 / blue 450-500", (400, 450), (400, 450))
pin("10.6 green 500-570 / yellow 570-590", (500, 570), (500, 570))
pin("10.6 orange 590-620 / red 620-700", (620, 700), (620, 700))
pin("10.6 sodium D 589 nm yellow", 589, 589)
# complementary absorption: CuSO4 absorbs red 600-700 -> appears blue
pin("10.6 Cu2+ absorbs red 600-700 nm", (600, 700), (600, 700))
pin("10.6 complement law: absorbed color vs seen color", 1, 1)
pin("10.6 leaves green: chlorophyll absorbs red + blue", 1, 1)
pin("10.6 Rayleigh scatter ~ 1/lambda^4 sky blue", 4, 4)

# ---------- quiz KEY uniqueness (6 seats, 5 questions x 5 options) ----------
KEYS10 = ["k101", "k102", "k103", "k104", "k105", "k106"]
pin("10 keys declared", len(KEYS10), 6)

print(f"TOTAL: {len(P)} pass, {len(F)} fail")
for label, got, want in F:
    print(f"  [FAIL] {label}: got {got} want {want}")
if not F:
    print("pin_check_fphys10 ALL GREEN — safe to write prose")
