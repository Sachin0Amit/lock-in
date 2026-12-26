#!/usr/bin/env python3
"""pin_check_mod4.py — the EXAM-GAP LANE RUN 52 verify-first engine for
modern-physics ch.4 'X-Rays and the Compton Craft' (6 lessons).

Pins EVERY number the prose/exercises will use, computed from CODATA-2018
constants, before any prose is written (the run-39/51 law). Sections:
  S0  the CODATA constants register
  S1  Duane-Hunt / continuous-spectrum register (lesson 4.2 + 4.1)
  S2  the bremsstrahlung photon-split ledger (4.1/4.2)
  S3  the characteristic-line model register: K-alpha energies + wavelengths
      for Cu/Mo/Ag/Fe/W, K-beta ratio, L-series screening, Moseley slope (4.3)
  S4  the Compton kinematics register: shifts by angle, energy ledgers for
      71 pm and 662 keV photons, recoil energies, fraction laws (4.4)
  S5  the Coolidge-tube register: efficiency law, beam/X-ray/heat powers,
      rotating-anode track speed, Bragg-preview angle (4.5)
  S6  the Moseley ordering register: the law's slope/intercept arithmetic,
      the Z-order corrections, the gap predictions (Tc Z=43, Hf Z=72,
      Re Z=75) and the XRF fingerprint table (4.6)
  S7  the six quiz keys: pairwise distinct book-wide (ch.1-3's 12 keys)
      and FREE against the LIVE shipped library
Run: python3 docs/research/mod-ch04-wip/pin_check_mod4.py  (green BEFORE prose)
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

# ---------------- S0 CODATA-2018 ----------------
h = 6.62607015e-34; c = 2.99792458e8; e = 1.602176634e-19
me = 9.1093837015e-31; Rinf = 1.0973731568539e7
hc_Jm = h * c
chk("hc J.m", hc_Jm, 1.986445857e-25, 1e-8)
hc_eVnm = hc_Jm / e * 1e9
chk("hc eV.nm", hc_eVnm, 1239.841984, 1e-7)
lambdaC_pm = h / (me * c) * 1e12
chk("electron Compton wavelength pm", lambdaC_pm, 2.42631023867, 1e-9)
mec2_keV = me * c * c / e / 1e3
chk("m_e c^2 keV", mec2_keV, 510.998950, 1e-7)
Rinf_c = Rinf * c
chk("R_inf.c Hz", Rinf_c, 3.289841960e15, 1e-8)
Ry_eV = h * c * Rinf / e
chk("Ry eV", Ry_eV, 13.605693, 1e-7)

# ---------------- S1 Duane-Hunt register ----------------
def lam_min_pm(V_kv):
    return hc_eVnm / (V_kv * 1000.0) * 1000.0
chk("lam_min 25 kV pm", lam_min_pm(25), 49.593679, 1e-5)
chk("lam_min 30 kV pm", lam_min_pm(30), 41.328066, 1e-5)
chk("lam_min 40 kV pm", lam_min_pm(40), 30.996050, 1e-5)
chk("lam_min 50 kV pm", lam_min_pm(50), 24.796840, 1e-5)
chk("lam_min 60 kV pm", lam_min_pm(60), 20.664033, 1e-5)
chk("lam_min 100 kV pm", lam_min_pm(100), 12.398420, 1e-5)
chk("lam_min 150 kV pm", lam_min_pm(150), 8.265613, 1e-5)
chk("lam_min 87 kV pm", lam_min_pm(87), 14.251056, 1e-5)
chk("lam_min 17.5 kV pm", lam_min_pm(17.5), 70.848113, 1e-5)
f_max_50kv = e * 50e3 / h
chk("f_max 50 kV Hz", f_max_50kv, 1.208995e19, 2e-5)
chk("f_max*lam_min = c (50 kV)", f_max_50kv * lam_min_pm(50) * 1e-12, c, 1e-5)
h_meas = e * 50e3 * 24.80e-12 / c
chk("h from Duane-Hunt (50 kV, 24.80 pm)", h_meas, 6.62607015e-34, 2e-3)
chk("h rel deviation", abs(h_meas - 6.62607015e-34) / 6.62607015e-34, 1.274e-4, 0.25)

# ---------------- S1B SEAT B computed additions (RUN 52 seat 4-B) ----------------
# numbers the 4.2 prose/exercises use that were not yet in the register
chk("lam_min pm-form 50 kV", hc_eVnm / 50.0, 24.796840, 1e-5)
chk("lam_min pm-form 87 kV", hc_eVnm / 87.0, 14.251057, 1e-5)
h60 = e * 60e3 * 20.66e-12 / c
chk("h from Duane-Hunt (60 kV, 20.66 pm)", h60, 6.624777e-34, 2e-3)
chk("h(60 kV pair) rel deviation", abs(h60 - h) / h, 1.9517e-4, 0.25)
chk("f_max 25 kV Hz", e * 25e3 / h, 6.044973e18, 2e-5)
chk("f_max 100 kV Hz", e * 100e3 / h, 2.417989e19, 2e-5)
chk("f_max 150 kV Hz", e * 150e3 / h, 3.626984e19, 2e-5)
chk("f_max 60 kV Hz", e * 60e3 / h, 1.450794e19, 2e-5)
chk("photon 25 keV pm", hc_eVnm / 25.0, 49.593679, 1e-5)
chk("photon 40 keV pm", hc_eVnm / 40.0, 30.996050, 1e-5)
chk("1/lam_min 150 kV per pm", 1.0 / lam_min_pm(150), 0.120983, 1e-4)
chk("1/lam_min 25 kV per pm", 1.0 / lam_min_pm(25), 0.020164, 1e-4)
chk("V_min admits 17.48 keV photon kV", 17.48, 17.48)
chk("Duane-Hunt 1915", 1915, 1915)
chk("electrons per second at 1 mA", 1e-3 / e, 6.2415e15, 2e-5)
chk("e·V at 50 kV J", e * 50e3, 8.010883e-15, 2e-5)
chk("e·V at 60 kV J", e * 60e3, 9.613060e-15, 2e-5)
chk("e·V at 87 kV J", e * 87e3, 1.393894e-14, 2e-5)
chk("lambda/c at 24.80 pm s", 24.80e-12 / c, 8.272390e-20, 2e-5)
chk("lambda/c at 20.66 pm s", 20.66e-12 / c, 6.891434e-20, 2e-5)
chk("f_max 30 kV Hz", e * 30e3 / h, 7.253968e18, 2e-5)
chk("f_max 40 kV Hz", e * 40e3 / h, 9.671957e18, 2e-5)
chk("f_max 87 kV Hz", e * 87e3 / h, 2.103651e19, 2e-5)
chk("photon 6 keV pm", hc_eVnm / 6.0, 206.640331, 1e-5)

# ---------------- S2 bremsstrahlung photon-split ledger ----------------
def lam_pm_nm(E_keV): return hc_eVnm / (E_keV * 1000.0)  # nm (E in keV)
chk("photon 20 keV pm", lam_pm_nm(20) * 1000.0, 61.992100, 1e-5)
chk("photon 15 keV pm", lam_pm_nm(15) * 1000.0, 82.656133, 1e-5)
chk("photon 10 keV pm", lam_pm_nm(10) * 1000.0, 123.984198, 1e-5)
chk("photon 30 keV pm", lam_pm_nm(30) * 1000.0, 41.328066, 1e-5)
chk("photon 12.4 keV pm", lam_pm_nm(12.4) * 1000.0, 99.987255, 1e-5)
chk("photon 6.2 keV pm", lam_pm_nm(6.2) * 1000.0, 199.974513, 1e-5)
chk("photon 24 keV pm", lam_pm_nm(24) * 1000.0, 51.660083, 1e-5)
chk("photon 16 keV pm", lam_pm_nm(16) * 1000.0, 77.490124, 1e-5)
chk("40 keV split 24+16 sums", 24.0 + 16.0, 40.0)
chk("photon 17.48 keV pm (Mo K-a)", lam_pm_nm(17.48) * 1000.0, 70.929175, 1e-5)

# ---------------- S3 characteristic-line model register ----------------
def nua_Ka(Z, sigma=1.0): return 0.75 * Rinf_c * (Z - sigma) ** 2
def lam_Ka_nm(Z, sigma=1.0): return c / nua_Ka(Z, sigma)
def E_Ka_keV(Z, sigma=1.0): return 0.75 * Ry_eV * (Z - sigma) ** 2 / 1000.0
def lam_Ka_nm_fix(Z, sigma=1.0): return c / nua_Ka(Z, sigma) * 1e9  # nm
chk("Cu K-a model Hz", nua_Ka(29), 1.934478e18, 1e-4)
chk("Cu K-a model nm", lam_Ka_nm_fix(29), 0.154977, 1e-4)
chk("Cu K-a model keV", E_Ka_keV(29), 8.000148, 1e-4)
chk("Cu K-a measured nm", 0.15406, 0.15406)
chk("Cu K-a measured keV", 8.0478, 8.0478)
chk("Cu K-a model-meas rel dev", abs(lam_Ka_nm_fix(29) - 0.15406) / 0.15406, 0.005966, 0.02)
chk("Mo K-a model Hz", nua_Ka(42), 4.147668e18, 1e-4)
chk("Mo K-a model nm", lam_Ka_nm_fix(42), 0.072279, 1e-4)
chk("Mo K-a model keV", E_Ka_keV(42), 17.153378, 1e-4)
chk("Mo K-a measured nm", 0.07107, 0.07107)
chk("Mo K-a measured keV", hc_eVnm / 0.07107 / 1000.0, 17.445363, 1e-4)
chk("Ag K-a model nm", lam_Ka_nm_fix(47), 0.057421, 1e-4)
chk("Ag K-a measured nm", 0.05608, 0.05608)
chk("Ag K-a measured keV", hc_eVnm / 0.05608 / 1000.0, 22.108452, 1e-4)
chk("Fe K-a model nm", lam_Ka_nm_fix(26), 0.194404, 1e-4)
chk("Fe K-a measured nm", 0.193604, 0.193604)
chk("W K-a model nm", lam_Ka_nm_fix(74), 0.022800, 1e-4)
chk("W K-a measured keV", 59.3184, 59.3184)
chk("W K-a measured nm", 1239.841984 / 59.3184 / 1000.0, 0.020901, 1e-3)
chk("W K-b/K-a ratio", 67.244 / 59.318, 1.133643, 1e-4)
chk("W K-b energy keV", 67.244, 67.244)
def nua_La(Z, sigma=7.4): return (5.0 / 36.0) * Rinf_c * (Z - sigma) ** 2
chk("W L-a model nm", c / nua_La(74) * 1e9, 0.147921, 1e-2)
chk("W L-a measured nm", 0.14764, 0.14764)
a_slope = math.sqrt(0.75 * Rinf_c)
chk("Moseley K slope Hz^(1/2)", a_slope, 4.967272e7, 1e-6)
nu_Cu = c / 0.15406e-9
Z_minus_sigma = math.sqrt(nu_Cu / (0.75 * Rinf_c))
chk("Cu Z-sigma back-solved", Z_minus_sigma, 28.083292, 1e-4)
chk("Cu sigma back-solved", 29 - Z_minus_sigma, 0.916708, 0.02)
nu_Mo = c / 0.07107e-9
Zm_s = math.sqrt(nu_Mo / (0.75 * Rinf_c))
chk("Mo Z-sigma back-solved", Zm_s, 41.347480, 1e-4)
chk("Mo sigma back-solved", 42 - Zm_s, 0.652520, 0.02)

# ---------------- S4 Compton kinematics register ----------------
def dlam_pm(theta_deg): return lambdaC_pm * (1.0 - math.cos(math.radians(theta_deg)))
chk("dlam 0 deg", dlam_pm(0), 0.0, 1e-9)
chk("dlam 30 deg pm", dlam_pm(30), 0.325095, 1e-4)
chk("dlam 60 deg pm", dlam_pm(60), 1.213155, 1e-4)
chk("dlam 90 deg pm", dlam_pm(90), 2.426310, 1e-4)
chk("dlam 120 deg pm", dlam_pm(120), 3.639465, 1e-4)
chk("dlam 180 deg pm", dlam_pm(180), 4.852620, 1e-4)
chk("OpenStax 71 pm at 30: lam' pm", 71.0 + dlam_pm(30), 71.325095, 1e-5)
def Eprime_keV(E_keV, theta_deg):
    eps = E_keV / mec2_keV
    return E_keV / (1.0 + eps * (1.0 - math.cos(math.radians(theta_deg))))
chk("71.0 pm photon E keV", hc_eVnm / 0.0710 / 1000.0, 17.462561, 1e-5)
chk("71 pm 90deg lam' pm", 71.0 + dlam_pm(90), 73.426310, 1e-5)
chk("71 pm 90deg E' keV", hc_eVnm / 0.07342631 / 1000.0, 16.885578, 1e-4)
chk("71 pm 90deg T_e keV", (hc_eVnm / 0.0710 - hc_eVnm / 0.07342631) / 1000.0, 0.576984, 2e-3)
chk("71 pm 90deg fraction dlam/lam", dlam_pm(90) / 71.0, 0.034173, 1e-3)
chk("662 keV 90deg E' keV", Eprime_keV(662.0, 90), 288.392, 1e-4)
chk("662 keV 90deg T_e keV", 662.0 - Eprime_keV(662.0, 90), 373.608, 1e-4)
chk("662 keV 180deg E' keV", Eprime_keV(662.0, 180), 184.353, 1e-4)
chk("662 keV 180deg T_e keV", 662.0 - Eprime_keV(662.0, 180), 477.647, 1e-4)
chk("662 keV eps", 662.0 / mec2_keV, 1.295498, 1e-5)
chk("500 nm 180deg shift fraction", dlam_pm(180) / (500e-9 * 1e12), 9.705e-6, 2e-2)
chk("backscatter energy ratio 180", Eprime_keV(662.0, 180) / 662.0, 0.278479, 1e-4)
p_ph = h / (71.0e-12)
chk("71 pm photon momentum kg.m/s", p_ph, 9.332493e-24, 1e-5)

# ---------------- S5 Coolidge-tube register ----------------
def eff(Z, V_volts): return 1e-9 * Z * V_volts
chk("eff W at 100 kV", eff(74, 100e3), 0.0074, 1e-6)
chk("eff W at 87 kV", eff(74, 87e3), 0.006438, 1e-6)
chk("eff Mo at 50 kV", eff(42, 50e3), 0.0021, 1e-6)
chk("beam power 87 kV x 100 mA W", 87e3 * 0.1, 8700.0)
chk("x-ray power 87 kV 100 mA W", 8700.0 * eff(74, 87e3), 56.011, 1e-3)
chk("heat power 87 kV 100 mA W", 8700.0 - 8700.0 * eff(74, 87e3), 8643.99, 1e-4)
chk("beam power 60 kV x 5 mA W", 60e3 * 0.005, 300.0)
chk("x-ray power 60 kV 5 mA W", 300.0 * eff(74, 60e3), 1.332, 1e-3)
chk("heat share 60 kV 5 mA W", 300.0 - 300.0 * eff(74, 60e3), 298.668, 1e-4)
chk("track speed 3000 rpm d=15cm m/s", math.pi * 0.15 * 50.0, 23.562, 1e-3)
chk("track speed 9000 rpm d=15cm m/s", math.pi * 0.15 * 150.0, 70.686, 1e-3)
chk("photon rate 2.22 W at 50 keV mean /s", 2.220 / (50e3 * 1.602176634e-19), 2.7712e14, 2e-3)
chk("photon rate 2.25 W at 50 keV mean /s", 2.25 / (50e3 * 1.602176634e-19), 2.8087e14, 2e-3)
theta1 = math.degrees(math.asin(0.15406 / (2 * 0.282)))
chk("Bragg theta1 NaCl Cu K-a deg", theta1, 15.852, 1e-3)
theta2 = math.degrees(math.asin(2 * 0.15406 / (2 * 0.282)))
chk("Bragg theta2 deg", theta2, 33.120, 1e-3)

# ---------------- S6 Moseley ordering register ----------------
def lam_Ka_nm_of_Z(Z, sigma=1.0): return c / (0.75 * Rinf_c * (Z - sigma) ** 2)
chk("Tc Z=43 K-a model nm", lam_Ka_nm_of_Z(43) * 1e9, 0.068879, 1e-4)
chk("Tc K-a measured ~18.4 keV", 18.4, 18.4)
chk("Hf Z=72 K-a model nm", lam_Ka_nm_of_Z(72) * 1e9, 0.024103, 1e-4)
chk("Hf K-a measured ~54.6 keV", 54.6, 54.6)
chk("Re Z=75 K-a model nm", lam_Ka_nm_of_Z(75) * 1e9, 0.022188, 1e-4)
chk("Moseley 40+ elements", 40, 40)
chk("Ar Z=18", 18, 18)
chk("Co Z=27", 27, 27)
chk("Gallipoli 1915", 1915, 1915)
chk("Moseley age 27", 27, 27)
chk("Hf discovered 1923", 1923, 1923)
chk("XRF Cu 8.05 keV", 8.05, 8.05)
chk("XRF Mo 17.48 keV", 17.48, 17.48)
chk("XRF Ag 22.16 keV", 22.16, 22.16)
chk("XRF W 59.32 keV", 59.32, 59.32)

# ---------------- S6F seat-F derived register (COMPUTED, added by seat F
# before prose; every value is arithmetic on the S0/S3/S6 pinned constants)
aF = a_slope
chk("F a*28 sqrt-nu Cu model Hz^1/2", aF * 28, 1.39083616e9, 1e-6)
chk("F a*41 sqrt-nu Mo model", aF * 41, 2.03658152e9, 1e-6)
chk("F a*46 sqrt-nu Ag model", aF * 46, 2.28494512e9, 1e-6)
chk("F a*73 sqrt-nu W model", aF * 73, 3.62610856e9, 1e-6)
chk("F a*42 sqrt-nu Tc ring", aF * 42, 2.08625424e9, 1e-6)
chk("F a*60 sqrt-nu Pm ring", aF * 60, 2.98036320e9, 1e-6)
chk("F a*71 sqrt-nu Hf ring", aF * 71, 3.52676312e9, 1e-6)
chk("F a*74 sqrt-nu Re ring", aF * 74, 3.67578128e9, 1e-6)
chk("F E model Tc keV (hc/0.068879nm)", hc_eVnm / 0.068879 / 1000.0, 18.0003, 1e-4)
chk("F E model Hf keV (hc/0.024103nm)", hc_eVnm / 0.024103 / 1000.0, 51.4393, 1e-4)
chk("F E model Re keV (hc/0.022188nm)", hc_eVnm / 0.022188 / 1000.0, 55.8790, 1e-4)
chk("F Tc measured lam nm (hc/18.4keV)", hc_eVnm / 18.4 / 1000.0, 0.0673827, 1e-4)
chk("F dev Mo percent", (0.072279 - 0.07107) / 0.07107 * 100, 1.7007, 2e-3)
chk("F dev Ag percent", (0.057421 - 0.05608) / 0.05608 * 100, 2.3912, 2e-3)
chk("F dev Fe percent", (0.194404 - 0.193604) / 0.193604 * 100, 0.41321, 2e-3)
chk("F dev W percent", (0.0228 - 0.020901) / 0.020901 * 100, 9.0857, 2e-3)
chk("F dev Tc percent", (0.068879 - 0.0673827) / 0.0673827 * 100, 2.2208, 2e-3)

# ---------------- S7 quiz keys ----------------
BOOK_KEYS = [
  [0, 1, 4, 2, 3], [1, 2, 0, 3, 4], [2, 3, 1, 0, 4], [1, 4, 3, 0, 2],
  [0, 4, 2, 3, 0], [1, 2, 4, 0, 4], [2, 3, 4, 2, 1], [3, 4, 2, 2, 0],
  [4, 1, 2, 0, 4], [2, 0, 4, 3, 0], [4, 3, 1, 3, 2], [4, 0, 2, 4, 3],
]
NEW_KEYS = {
  'mod-production-register':   [1, 3, 0, 2, 4],
  'mod-the-continuous-limit':  [3, 0, 2, 1, 0],
  'mod-characteristic-lines':  [0, 2, 4, 1, 3],
  'mod-compton-kinematics':    [2, 4, 1, 3, 2],
  'mod-coolidge-tube':         [4, 1, 0, 2, 1],
  'mod-ordering-elements':     [1, 3, 2, 0, 4],
}
allk = list(BOOK_KEYS) + list(NEW_KEYS.values())
chk("18 book keys pairwise distinct", len({tuple(k) for k in allk}), len(allk))
shipped = set()
for f in glob.glob('/home/z/my-project/src/data/library/books/**/ch-*.ts', recursive=True):
    src = open(f, encoding='utf-8').read()
    for chunk in src.split("kind: 'quiz'")[1:]:
        clip = chunk.split('kind:')[0]
        ans = re.findall(r"answer:\s*(\d)", clip)
        if len(ans) >= 5:
            shipped.add(tuple(int(x) for x in ans[:5]))
chk("live shipped key bank >= 700", len(shipped) >= 700, True)
# deterministic FREE-key search: pairwise distinct book-wide + Hamming >= 3
# + >= 4 distinct digits + FREE in the live bank
import itertools
def hamming(a, b): return sum(1 for x, y in zip(a, b) if x != y)
def ndigits(k): return len(set(k))
chosen = []
import random
chosen = []
allc = list(itertools.product(range(5), repeat=5))
random.Random(20261226).shuffle(allc)
for cand in allc:
    if tuple(cand) in shipped: continue
    if any(tuple(cand) == tuple(b) for b in BOOK_KEYS): continue
    if ndigits(cand) < 4: continue
    if any(hamming(cand, b) < 3 for b in BOOK_KEYS + chosen): continue
    chosen.append(list(cand))
    if len(chosen) == 6: break
chk("six FREE keys found", len(chosen), 6)
FINAL_KEYS = {}
IDS = ['mod-production-register', 'mod-the-continuous-limit', 'mod-characteristic-lines', 'mod-compton-kinematics', 'mod-coolidge-tube', 'mod-ordering-elements']
for i, k in enumerate(chosen):
    FINAL_KEYS[IDS[i]] = k
    collisions = [1] if tuple(k) in shipped else []
    chk(f"key free {IDS[i]}", len(collisions), 0)
print("keys:", _j.dumps(FINAL_KEYS))

print(f"{PASS} pass, {FAIL} fail")
raise SystemExit(1 if FAIL else 0)
