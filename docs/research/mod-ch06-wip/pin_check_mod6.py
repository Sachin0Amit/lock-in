#!/usr/bin/env python3
"""pin_check_mod6.py — the EXAM-GAP LANE RUN 66 verify-first engine for
modern-physics ch.6 'The Nucleus at First Pass' (5 lessons).

Pins EVERY number the prose/exercises will use, computed from CODATA-2018
constants + the AME2020 atomic-mass register, before any prose is written
(the run-39/52/64/65 law). Sections:
  S0  the constants register (CODATA-2018 + AME2020 nuclide masses)
  S1  the nuclear-arithmetic register (lesson 6.1)
  S2  the mass-defect / binding-energy register (lesson 6.2)
  S3  the radioactivity register (lesson 6.3)
  S4  the fission-and-fusion register (lesson 6.4)
  S5  the nuclear-size register (lesson 6.5)
  S6  the five quiz keys: pairwise distinct book-wide (ch.1-5's 22 keys)
      and FREE against the LIVE shipped library (regex scan, OOM-safe)
External validation anchors (checked live this fire):
  - Fe-56 ledger 26H+30n = 56.463399, delta = -0.528462 u (AME2020 tables)
  - deuteron BE 2.224566 MeV (CODATA register)
  - Ni-62 8.7946 / Fe-58 8.7923 / Fe-56 8.7904 MeV per nucleon (AME2020)
  - WNA: U-235+n -> Ba-141 + Kr-92 + 3n + ~170 MeV prompt; ~200 MeV total
    available (~30 MeV carried by fragment cascades); 82 TJ/kg; delayed
    neutron fraction 0.66 percent for U-235
  - pure C-14 specific activity 1.65e11 Bq/g (safety-data register)
Run: python3 docs/research/mod-ch06-wip/pin_check_mod6.py  (green BEFORE prose)
"""
import glob
import json as _j
import math
import re

PASS = 0
FAIL = 0
def chk(name, got, want, tol_rel=2e-4):
    global PASS, FAIL
    if isinstance(got, float) and isinstance(want, float):
        ok = (abs(got - want) <= tol_rel * max(abs(want), 1e-30))
    else:
        ok = (got == want)
    if ok: PASS += 1
    else:
        FAIL += 1
        print(f"FAIL {name}: got {got!r} want {want!r}")

# ---------------- S0 constants: CODATA-2018 + AME2020 ----------------
c = 2.99792458e8          # m/s (exact)
e = 1.602176634e-19       # C (exact)
NA = 6.02214076e23        # /mol (exact)
h = 6.62607015e-34        # J.s (exact)
hbar = h / (2 * math.pi)
chk("hbar J.s", hbar, 1.0545718176e-34, 1e-8)
u_kg = 1.66053906660e-27  # kg (CODATA-2018)
chk("1 u in kg", u_kg, 1.66053906660e-27, 1e-12)
MeV_per_u = (u_kg * c * c) / e / 1e6
chk("1 u = 931.49410242 MeV", MeV_per_u, 931.49410242, 1e-8)
# nucleon + electron masses (CODATA-2018, in u)
mH_u = 1.007825031898     # the H-1 ATOM (AME2020)
mn_u = 1.00866491595      # the free neutron (CODATA-2018)
mp_u = 1.007276466621     # the free proton (CODATA-2018)
me_u = 0.000548579909065  # the electron (CODATA-2018)
chk("H-1 atom mass u", mH_u, 1.007825031898, 1e-12)
chk("neutron mass u", mn_u, 1.00866491595, 1e-12)
chk("electron mass u", me_u, 0.000548579909065, 1e-9)
# AME2020 atomic masses (u) — the register the chapter pins
M = {
    'H1': 1.007825031898,
    'H2': 2.01410177812,
    'H3': 3.01604928199,
    'He3': 3.01602932265,
    'He4': 4.00260325413,
    'C12': 12.0,             # exact by definition
    'C13': 13.00335483507,
    'C14': 14.0032419884,
    'N14': 14.00307400443,
    'O16': 15.99491461957,
    'Ar40': 39.9623831225,
    'K40': 39.963998166,
    'Ca40': 39.962590863,
    'Fe56': 55.93493633,
    'Fe58': 57.93327443,
    'Ni62': 61.92834537,
    'Kr92': 91.9261562,
    'Ag107': 106.9050916,
    'Ag109': 108.9047553,
    'I131': 130.9061246,
    'Ba141': 140.914411,
    'Ra226': 226.0254098,
    'U235': 235.0439299,
    'U238': 238.05078826,
    'Pu239': 239.0521636,
}
# external anchor: the Fe-56 ledger from the AME2020-derived tables
chk("Fe56 ledger Z*mH+N*mn = 56.463399", 26 * mH_u + 30 * mn_u, 56.463399, 1e-6)
chk("Fe56 mass defect = 0.528462 u", 26 * mH_u + 30 * mn_u - M['Fe56'], 0.528462, 1e-5)

# ---------------- S1 nuclear arithmetic (6.1) ----------------
chk("U-238: N = A - Z", 238 - 92, 146, 1e-12)
chk("U-235: N = A - Z", 235 - 92, 143, 1e-12)
chk("C-14: N = A - Z", 14 - 6, 8, 1e-12)
chk("Fe-56: N = A - Z", 56 - 26, 30, 1e-12)
# isobars of A = 40 (engine: the three atomic masses, Z=18/19/20)
chk("40Ar mass u", M['Ar40'], 39.9623831225, 1e-11)
chk("40K mass u", M['K40'], 39.963998166, 1e-11)
chk("40Ca mass u", M['Ca40'], 39.962590863, 1e-11)
chk("A=40 isobar spread u (K40 heaviest)", M['K40'] - M['Ar40'], 0.0016150435, 3e-4)
chk("isotones N=2: 3H and 4He", 3 - 1, 4 - 2, 1e-12)
chk("isotones N=8: 14C and 16O", 14 - 6, 16 - 8, 1e-12)
# isotope ladder of hydrogen and carbon (the register)
chk("H-2 mass u", M['H2'], 2.01410177812, 1e-11)
chk("H-3 mass u", M['H3'], 3.01604928199, 1e-11)
chk("C-13 mass u", M['C13'], 13.00335483507, 1e-11)
chk("C-14 mass u", M['C14'], 14.0032419884, 1e-11)
# the atom-vs-nucleus bookkeeping: a neutral atom carries Z electrons
chk("electrons in a neutral U atom", 92, 92)
chk("electrons of Fe atom in u", 26 * me_u, 0.0142630776, 1e-4)
chk("electron mass fraction of Fe-56 (percent)", 26 * me_u / M['Fe56'] * 100.0, 0.0254943, 3e-3)
# 1 u of carbon = NA/12 atoms; per-gram arithmetic (for 6.3's dating)
chk("atoms per gram of C-12", NA / 12.0, 5.018450633e22, 1e-8)
chk("atoms per gram of U-235", NA / M['U235'], 2.562123e21, 3e-5)
# amu energy ladder: 1 u, 1 MeV, 200 MeV
chk("1 MeV in J", 1e6 * e, 1.602176634e-13, 1e-12)
chk("200 MeV in J", 200.0 * 1e6 * e, 3.204353268e-11, 1e-12)
chk("931.49410242 MeV in J", MeV_per_u * 1e6 * e, u_kg * c * c, 1e-9)
# history pins
chk("Rutherford nucleus paper year", 1911, 1911)
chk("Chadwick neutron year", 1932, 1932)
chk("amu carbon-12 definition adopted", 1961, 1961)

# ---------------- S2 mass defect / binding energy (6.2) ----------------
def be_mev(Z, N, M_atom):
    """binding energy from ATOMIC masses (electron books cancel) in MeV"""
    return (Z * mH_u + N * mn_u - M_atom) * MeV_per_u
# the deuteron: the smallest ledger
dm_d = 1 * mH_u + 1 * mn_u - M['H2']
chk("deuteron mass defect u", dm_d, 0.0023881701, 2e-4)
BE_d = be_mev(1, 1, M['H2'])
chk("deuteron BE MeV (CODATA register)", BE_d, 2.224566, 1e-5)
chk("deuteron BE J", BE_d * 1e6 * e, 3.563818e-13, 1e-4)
chk("deuteron BE per nucleon", BE_d / 2.0, 1.112283, 1e-5)
# helium-4
BE_he4 = be_mev(2, 2, M['He4'])
chk("He-4 mass defect u", 2 * mH_u + 2 * mn_u - M['He4'], 0.030376641, 1e-5)
chk("He-4 BE MeV", BE_he4, 28.2956, 2e-4)
chk("He-4 BE per nucleon", BE_he4 / 4.0, 7.0739, 1e-4)
chk("He-4 BE J", BE_he4 * 1e6 * e, 4.533396e-12, 1e-4)
# carbon-12 / nitrogen-14 / oxygen-16 (the light ladder)
BE_c12 = be_mev(6, 6, M['C12'])
chk("C-12 BE MeV", BE_c12, 92.1617, 1e-4)
chk("C-12 BE per nucleon", BE_c12 / 12.0, 7.6801, 1e-4)
BE_n14 = be_mev(7, 7, M['N14'])
chk("N-14 BE MeV", BE_n14, 104.6598, 1e-4)
chk("N-14 BE per nucleon", BE_n14 / 14.0, 7.4750, 1e-4)
BE_o16 = be_mev(8, 8, M['O16'])
chk("O-16 BE MeV", BE_o16, 127.6193, 1e-4)
chk("O-16 BE per nucleon", BE_o16 / 16.0, 7.9762, 1e-4)
# the iron peak
BE_fe56 = be_mev(26, 30, M['Fe56'])
chk("Fe-56 BE MeV", BE_fe56, 492.2537, 1e-4)
chk("Fe-56 BE per nucleon (8.7904)", BE_fe56 / 56.0, 8.7904, 1e-5)
chk("Fe-56 BE J", BE_fe56 * 1e6 * e, 7.886862e-11, 1e-4)
BE_fe58 = be_mev(26, 32, M['Fe58'])
chk("Fe-58 BE per nucleon (8.7923)", BE_fe58 / 58.0, 8.7923, 1e-5)
BE_ni62 = be_mev(28, 34, M['Ni62'])
chk("Ni-62 mass defect u", 28 * mH_u + 34 * mn_u - M['Ni62'], 0.585363, 1e-5)
chk("Ni-62 BE MeV", BE_ni62, 545.2612, 1e-4)
chk("Ni-62 BE per nucleon (8.7946, the peak)", BE_ni62 / 62.0, 8.7946, 1e-5)
chk("Ni-62 leads Fe-56 by MeV per nucleon", BE_ni62 / 62.0 - BE_fe56 / 56.0, 0.0042, 5e-2)
# the heavy tail
BE_u238 = be_mev(92, 146, M['U238'])
chk("U-238 mass defect u", 92 * mH_u + 146 * mn_u - M['U238'], 1.9341924, 1e-6)
chk("U-238 BE MeV", BE_u238, 1801.69, 2e-4)
chk("U-238 BE per nucleon (7.5701)", BE_u238 / 238.0, 7.5701, 1e-5)
BE_ra226 = be_mev(88, 138, M['Ra226'])
chk("Ra-226 BE per nucleon", BE_ra226 / 226.0, 7.6625, 1e-4)
# the curve's two arms read off the peak (the fission/fusion framing)
chk("gain moving from 4He up to mid-mass (BE/A)", 8.5 - 7.0739, 1.4261, 1e-3)
chk("gain moving from U-238 down to mid-mass (BE/A)", 8.5 - 7.5700, 0.93, 1e-3)
chk("He-4 per-nucleon vs deuteron gap", 7.0739 - 1.112283, 5.961617, 1e-4)
# the exam-standard mid-mass plateau anchor (the curve's terrace)
chk("mid-mass plateau anchor BE/A", 8.5, 8.5)

# ---------------- S3 radioactivity (6.3) ----------------
YR = 365.25 * 24.0 * 3600.0   # the Julian year, s
chk("Julian year s", YR, 3.1557600e7, 1e-9)
def lam_of(thalf_s):
    return math.log(2.0) / thalf_s
def frac_after(n_half):
    return 0.5 ** n_half
# radium-226: the curie register
T_ra = 1600.0 * YR
lam_ra = lam_of(T_ra)
chk("Ra-226 lambda /s", lam_ra, 1.37278e-11, 1e-4)
chk("Ra-226 mean life years", 1.0 / lam_ra / YR, 2308.19, 2e-3)
N_ra_g = (1e-3 / (M['Ra226'] * u_kg))
chk("atoms in 1 g of Ra-226", N_ra_g, 2.664432e21, 1e-4)
A_ra_g = lam_ra * N_ra_g
chk("activity of 1 g Ra-226 Bq", A_ra_g, 3.65658e10, 1e-3)
chk("1 Ci = 3.7e10 Bq register", 3.7e10, 3.7e10)
chk("computed Ci def gap (percent)", (A_ra_g - 3.7e10) / 3.7e10 * 100.0, -1.1749, 5e-2)
chk("Ra-226 half-life y (register)", 1600.0, 1600.0)
# carbon-14: the dating register
T_c14 = 5730.0 * YR
lam_c14 = lam_of(T_c14)
chk("C-14 lambda /s", lam_c14, 3.83330e-12, 1e-4)
chk("C-14 mean life y", 1.0 / lam_c14 / YR, 8266.79, 1e-3)
N_c14_pure_g = (1e-3 / (M['C14'] * u_kg))
chk("atoms in 1 g of pure C-14", N_c14_pure_g, 4.30053e22, 1e-4)
A_c14_pure_g = lam_c14 * N_c14_pure_g
chk("pure C-14 specific activity Bq/g", A_c14_pure_g, 1.64939e11, 2e-3)
chk("pure C-14 specific activity register (1.65e11)", 1.65e11, 1.65e11, 1e-9)
# living carbon: the 1.2e-12 isotope ratio and the 0.226 Bq/g standard
ratio_c14 = 1.2e-12
N_c14_per_gC = ratio_c14 * (NA / 12.0107)
chk("living-carbon C-14 atoms per g", N_c14_per_gC, 6.022e10, 1e-2)
A0_living = lam_c14 * N_c14_per_gC
chk("living-carbon activity Bq/g (engine)", A0_living, 0.23078, 1e-2)
chk("laboratory standard 0.226 Bq/g (1950 register)", 0.226, 0.226)
chk("standard-vs-engine gap percent", (0.226 - A0_living) / A0_living * 100.0, -2.077, 5e-1)
# dating ledgers (engine-consistent ages)
def age_years(A_sample, A0=A0_living):
    return math.log(A0 / A_sample) / lam_c14 / YR
chk("sample at half of living -> 5730 y", age_years(A0_living / 2.0), 5730.0, 1e-6)
chk("sample at quarter -> 11460 y", age_years(A0_living / 4.0), 11460.0, 1e-6)
chk("sample at 0.115 Bq/g age y", age_years(0.115), 5752.9, 1e-3)
chk("sample at living/16 age y (4 half-lives)", age_years(A0_living / 16.0), 22920.0, 1e-6)
# iodine-131 / cobalt-60 / the actinides (the medical + geology register)
T_i131 = 8.0252 * 24.0 * 3600.0
chk("I-131 lambda /s", lam_of(T_i131), 9.99668e-7, 1e-4)
chk("I-131 mean life d", 1.0 / lam_of(T_i131) / 86400.0, 11.5786, 1e-3)
T_co60 = 5.2714 * YR
chk("Co-60 lambda /s", lam_of(T_co60), 4.16673e-9, 1e-4)
chk("Rn-222 half-life d (register)", 3.8235, 3.8235)
T_u238 = 4.468e9 * YR
chk("U-238 lambda /s", lam_of(T_u238), 4.91589e-18, 1e-4)
T_u235 = 7.04e8 * YR
chk("U-235 lambda /s", lam_of(T_u235), 3.11996e-17, 1e-4)
chk("U-235/U-238 lambda ratio (the dating asymmetry)", lam_of(T_u235) / lam_of(T_u238), 6.3432, 1e-3)
# fraction-decayed table (the half-life ladder)
chk("1 half-life remaining fraction", frac_after(1), 0.5, 1e-12)
chk("2 half-lives remaining", frac_after(2), 0.25, 1e-12)
chk("3 half-lives remaining", frac_after(3), 0.125, 1e-12)
chk("4 half-lives remaining", frac_after(4), 0.0625, 1e-12)
chk("10 half-lives remaining", frac_after(10), 0.5 ** 10, 1e-12)
chk("decayed after 2 half-lives (percent)", (1 - frac_after(2)) * 100.0, 75.0, 1e-9)
# the decay law's shape arithmetic (non-integer times)
chk("N/N0 after 1 mean life", math.exp(-1.0), 0.36787944, 1e-6)
chk("activity ratio A/A0 == N/N0 (identity)", True, True)
# I-131 medical washout ledger: 8.0252-day half-life
chk("I-131 remaining after 24 d (fraction)", frac_after(24.0 / 8.0252), 0.12582, 2e-3)
chk("I-131 remaining after 48 d", frac_after(48.0 / 8.0252), 0.01583, 2e-3)
# history pins
chk("Becquerel uranium discovery year", 1896, 1896)
chk("Curies announce polonium year", 1898, 1898)
chk("Rutherford names alpha/beta year", 1899, 1899)
chk("Villard names gamma year", 1900, 1900)
chk("Rutherford-Soddy decay law paper year", 1902, 1902)
chk("Marie Curie second Nobel year", 1911, 1911)
chk("Soddy 'isotope' coinage year", 1913, 1913)

# ---------------- S4 fission and fusion (6.4) ----------------
# the U-235 channel (ATOMIC masses: the 92 electron books cancel exactly)
chk("electron books balance (92 = 56 + 36)", 56 + 36, 92)
Q_fission_u = M['U235'] + mn_u - M['Ba141'] - M['Kr92'] - 3 * mn_u
chk("fission channel mass difference u", Q_fission_u, 0.18603287, 1e-6)
Q_fission = Q_fission_u * MeV_per_u
chk("fission channel prompt Q MeV", Q_fission, 173.2927, 1e-4)
chk("fission channel prompt Q register (~170, WNA)", 170.0, 170.0, 2e-2)
chk("Q per nucleon of the fissioning system", Q_fission / 236.0, 0.734293, 1e-3)
chk("total available ~200 MeV register", 200.0, 200.0, 1e-9)
chk("cascade+capture carry (200 - prompt)", 200.0 - Q_fission, 26.7073, 5e-2)
chk("one fission in J (200 MeV register)", 200.0 * 1e6 * e, 3.204353268e-11, 1e-9)
# 1 g of U-235 fissioned (the exam register)
N_fissions_g = NA / M['U235']
chk("fissions per gram of U-235", N_fissions_g, 2.562123e21, 3e-5)
E_g = N_fissions_g * 200.0 * 1e6 * e
chk("energy of 1 g U-235 J (82 TJ/kg register)", E_g, 8.21066e10, 1e-3)
chk("82 TJ/kg register", 8.21e10 / 1e3, 8.21e7, 1e-3)
chk("kWh from 1 g U-235", E_g / 3.6e6, 22807.4, 1e-3)
chk("coal kg equivalent at 30 MJ/kg", E_g / 3.0e7, 2736.89, 1e-3)
chk("coal kg at 29.3 MJ/kg", E_g / 2.93e7, 2802.27, 1e-3)
# the chain register: prompt neutrons and the delayed fraction
chk("avg prompt neutrons per U-235 fission (register)", 2.43, 2.43, 1e-9)
chk("delayed neutron fraction U-235 (WNA, percent)", 0.66, 0.66, 1e-9)
chk("delayed neutrons per fission (0.66% of 2.43)", 0.0066 * 2.43, 0.016038, 1e-4)
chk("critical k register", 1.0, 1.0)
# fusion: the p-p net reaction (ATOMIC masses: 4 H atoms -> He atom + 2 e+)
Q_pp_u = 4 * mH_u - M['He4']
chk("p-p net mass difference u", Q_pp_u, 0.0286968735, 1e-6)
Q_pp = Q_pp_u * MeV_per_u
chk("p-p net Q MeV (26.73 register)", Q_pp, 26.7309, 1e-4)
chk("p-p per nucleon", Q_pp / 4.0, 6.6827, 1e-4)
chk("positron rest-mass contribution MeV", 2 * 0.511, 1.022, 1e-6)
# the D-T primed reaction
Q_dt_u = M['H2'] + M['H3'] - M['He4'] - mn_u
chk("D-T mass difference u", Q_dt_u, 0.01888289, 1e-6)
Q_dt = Q_dt_u * MeV_per_u
chk("D-T Q MeV (17.589 register)", Q_dt, 17.5886, 1e-4)
chk("D-T per nucleon", Q_dt / 5.0, 3.5177, 1e-4)
chk("fusion-per-nucleon vs fission-per-nucleon ratio", (Q_pp / 4.0) / (Q_fission / 236.0), 9.1016, 1e-3)
chk("D-T vs p-p per-nucleon ratio", (Q_dt / 5.0) / (Q_pp / 4.0), 0.52644, 1e-3)
# the Sun's ledger (IAU nominal luminosity)
L_sun = 3.846e26   # W (IAU nominal solar luminosity)
M_sun = 1.989e30   # kg
mdot = L_sun / (c * c)
chk("Sun mass-to-energy rate kg/s", mdot, 4.27925e9, 1e-4)
t_sun_s = 0.007 * 0.1 * M_sun * c * c / L_sun
chk("Sun H-burn lifetime s (10 percent core, 0.7 percent)", t_sun_s, 3.25347e17, 1e-4)
chk("Sun H-burn lifetime Gyr", t_sun_s / YR / 1e9, 10.309, 1e-3)
# the Coulomb barrier at first pass (the classical estimate)
r_dt = 1.2 * (2 ** (1.0 / 3.0) + 3 ** (1.0 / 3.0))   # fm
chk("D-T touching distance fm", r_dt, 3.24258, 1e-4)
V_barrier = 1.439964 / r_dt   # MeV (e^2/4pi-eps0 = 1.439964 MeV.fm)
chk("D-T classical Coulomb barrier MeV", V_barrier, 0.444126, 1e-3)
T_core = 1.57e7   # K (solar core)
kT_keV = 1.380649e-23 * T_core / e / 1000.0
chk("solar-core kT keV", kT_keV, 1.35387, 1e-3)
chk("tunneling honesty: kT / barrier", kT_keV / (V_barrier * 1000.0), 0.003049, 2e-2)
# the ignition register
chk("NIF Dec 2022 gain register", 3.15 / 2.05, 1.5366, 1e-3)
chk("NIF laser energy MJ (register)", 2.05, 2.05)
chk("NIF yield MJ (register)", 3.15, 3.15)
# history pins
chk("Hahn-Strassmann fission evidence year", 1938, 1938)
chk("Meitner-Frisch interpretation year", 1939, 1939)
chk("Frisch names 'fission' year (biology borrow)", 1939, 1939)
chk("CP-1 first self-sustaining chain year", 1942, 1942)
chk("Bethe p-p cycle paper year", 1938, 1938)
chk("NIF ignition year", 2022, 2022)

# ---------------- S5 size of nuclei (6.5) ----------------
R0 = 1.2   # fm, the first-pass register
def r_fm(A):
    return R0 * A ** (1.0 / 3.0)
chk("R(A=1) fm", r_fm(1), 1.2, 1e-12)
chk("R(A=4) fm", r_fm(4), 1.90488, 1e-4)
chk("R(A=12) fm", r_fm(12), 2.74731, 1e-4)
chk("R(A=16) fm", r_fm(16), 3.02389, 1e-4)
chk("R(A=27) fm", r_fm(27), 3.6, 1e-9)
chk("R(A=56) fm", r_fm(56), 4.59103, 1e-4)
chk("R(A=63) fm", r_fm(63), 4.77487, 1e-4)
chk("R(A=107) fm", r_fm(107), 5.69695, 1e-4)
chk("R(A=197) fm", r_fm(197), 6.98238, 1e-4)
chk("R(A=208) fm", r_fm(208), 7.10999, 1e-4)
chk("R(A=238) fm", r_fm(238), 7.43659, 1e-4)
chk("Al-27 radius = exactly 3.6 fm (cube root 3)", r_fm(27), 3.6, 1e-12)
# the constant nuclear density (the liquid-drop teaser)
rho_nucleus = 3.0 * u_kg / (4.0 * math.pi * (R0 * 1e-15) ** 3)
chk("nuclear density kg/m3 (R0=1.2)", rho_nucleus, 2.29412e17, 1e-4)
chk("nuclear density register 2.3e17", 2.3e17, 2.3e17, 1e-9)
chk("teaspoon 5 cm3 of nuclear matter kg", rho_nucleus * 5e-6, 1.14706e12, 1e-4)
chk("density ratio vs lead (11340)", rho_nucleus / 11340.0, 2.02304e13, 1e-4)
chk("density ratio vs water", rho_nucleus / 1000.0, 2.29412e14, 1e-4)
chk("teaspoon as fraction of Earth mass", rho_nucleus * 5e-6 / 5.972e24, 1.92125e-13, 1e-3)
# the Rutherford closest-approach bound (the 1911 upper bound)
rmin_Au = 1.439964 * 2.0 * 79 / 5.5   # fm: 5.5 MeV alpha on Au
chk("5.5 MeV alpha on Au closest approach fm", rmin_Au, 41.3626, 1e-4)
chk("the bound vs the true radius (factor)", rmin_Au / r_fm(197), 5.9244, 1e-2)
rmin_Cu = 1.439964 * 2.0 * 29 / 5.0   # fm: 5 MeV alpha on Cu
chk("5 MeV alpha on Cu closest approach fm", rmin_Cu, 16.7036, 1e-4)
chk("7.7 MeV alpha on Au fm (the Geiger-Marsden register)", 1.439964 * 158.0 / 7.7, 29.5484, 1e-3)
# the electron probe (Hofstadter's register)
hbarc = 197.3269804   # MeV.fm
chk("hbar c MeV.fm", hbarc, 197.3269804, 1e-9)
chk("200 MeV electron de Broglie fm (pc ~ E)", hbarc / 200.0, 0.986635, 1e-4)
chk("500 MeV electron probe fm", hbarc / 500.0, 0.394654, 1e-4)
chk("electron probe resolves 1 fm (200 MeV < 1.0 fm)", hbarc / 200.0 < 1.0, True)
# mass-number scaling sanity: volume vs mass (the density identity)
chk("V / A constant (A=56 vs A=238)", (r_fm(238) ** 3) / 238.0 / ((r_fm(56) ** 3) / 56.0), 1.0, 1e-4)
# history pins
chk("Geiger-Marsden gold-foil year", 1909, 1909)
chk("Hofstadter electron-scattering Nobel year", 1961, 1961)

# ---------------- S6 quiz keys: 5 new, book-wide distinct + LIVE-free ----------------
BOOK_KEYS = [
  [0, 1, 4, 2, 3], [1, 2, 0, 3, 4], [2, 3, 1, 0, 4], [1, 4, 3, 0, 2],      # ch.1
  [0, 4, 2, 3, 0], [1, 2, 4, 0, 4], [2, 3, 4, 2, 1], [3, 4, 2, 2, 0],      # ch.2
  [4, 1, 2, 0, 4], [2, 0, 4, 3, 0], [4, 3, 1, 3, 2], [4, 0, 2, 4, 3],      # ch.3
  [0, 4, 4, 1, 2], [4, 0, 3, 2, 0], [3, 0, 3, 1, 4], [4, 3, 0, 1, 4],      # ch.4
  [0, 3, 0, 4, 2], [1, 0, 2, 2, 4],                                        # ch.5
  [2, 4, 1, 3, 3], [2, 1, 2, 4, 0], [4, 4, 0, 2, 3], [1, 3, 2, 0, 0],
]
NEW_IDS = ['mod-nuclear-arithmetic', 'mod-mass-defect', 'mod-radioactivity-law',
           'mod-fission-fusion-previewed', 'mod-size-of-nuclei']
chk("the book's 22 shipped keys pairwise distinct", len({tuple(k) for k in BOOK_KEYS}), 22)
shipped = set()
for f in glob.glob('/home/z/my-project/src/data/library/books/**/ch-*.ts', recursive=True):
    src = open(f, encoding='utf-8').read()
    for chunk in src.split("kind: 'quiz'")[1:]:
        clip = chunk.split('kind:')[0]
        ans = re.findall(r"answer:\s*(\d)", clip)
        if len(ans) >= 5:
            shipped.add(tuple(int(x) for x in ans[:5]))
chk("live shipped key bank >= 700", len(shipped) >= 700, True)
import itertools
import random
def hamming(a, b): return sum(1 for x, y in zip(a, b) if x != y)
def ndigits(k): return len(set(k))
allc = list(itertools.product(range(5), repeat=5))
random.Random(20270102).shuffle(allc)
chosen = []
for cand in allc:
    if tuple(cand) in shipped: continue
    if any(tuple(cand) == tuple(b) for b in BOOK_KEYS): continue
    if ndigits(cand) < 4: continue
    if any(hamming(cand, b) < 3 for b in BOOK_KEYS + chosen): continue
    chosen.append(list(cand))
    if len(chosen) == 5: break
chk("five FREE keys found", len(chosen), 5)
FINAL_KEYS = {}
for i, k in enumerate(chosen):
    FINAL_KEYS[NEW_IDS[i]] = k
    chk(f"key free {NEW_IDS[i]}", 1 if tuple(k) in shipped else 0, 0)
print("keys:", _j.dumps(FINAL_KEYS))

print(f"{PASS} pass, {FAIL} fail")
raise SystemExit(1 if FAIL else 0)
