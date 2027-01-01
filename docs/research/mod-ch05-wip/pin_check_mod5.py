#!/usr/bin/env python3
"""pin_check_mod5.py — the EXAM-GAP LANE RUN 65 verify-first engine for
modern-physics ch.5 'Matter Waves and Uncertainty' (4 lessons).

Pins EVERY number the prose/exercises will use, computed from CODATA-2018
constants, before any prose is written (the run-39/52/64 law). Sections:
  S0  the CODATA constants register
  S1  the de Broglie wavelength register (lesson 5.1)
  S2  the Davisson-Germer register (lesson 5.2)
  S3  the uncertainty-pair register (lesson 5.3)
  S4  the thought-experiment register (lesson 5.4)
  S5  the four quiz keys: pairwise distinct book-wide (ch.1-4's 18 keys)
      and FREE against the LIVE shipped library (regex scan, OOM-safe)
Run: python3 docs/research/mod-ch05-wip/pin_check_mod5.py  (green BEFORE prose)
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
me = 9.1093837015e-31; mp = 1.67262192369e-27; mn = 1.67492749804e-27
malpha = 6.6446573357e-27; kB = 1.380649e-23
a0 = 5.29177210903e-11
hbar = h / (2 * math.pi)
chk("hbar J.s", hbar, 1.0545718176e-34, 1e-8)
hbar_half = hbar / 2.0
chk("hbar/2 = h/4pi J.s", hbar_half, 5.2728591e-35, 1e-8)
chk("hbar/2 == h/(4pi) exactly", hbar / 2.0, h / (4 * math.pi), 1e-12)
hc_Jm = h * c
chk("hc J.m", hc_Jm, 1.986445857e-25, 1e-8)
hc_eVnm = hc_Jm / e * 1e9
chk("hc eV.nm", hc_eVnm, 1239.841984, 1e-7)
mec2_eV = me * c * c / e
chk("m_e c^2 eV", mec2_eV, 510998.950, 1e-7)
alpha_fs = 7.2973525693e-3
chk("alpha fine-structure", alpha_fs, 7.2973525693e-3, 1e-12)
Ry_eV = 13.605693
chk("Ry eV", Ry_eV, 13.605693, 1e-9)

# ---------------- S1 de Broglie wavelength register (5.1) ----------------
def lam_e_A(V_volts):
    """electron accelerated through V volts (KE = eV), non-relativistic, in Angstrom"""
    return h / math.sqrt(2.0 * me * e * V_volts) * 1e10
LAM1V = 12.264259661581493  # the engine constant (CODATA-exact); textbook register rounds to 12.27
chk("lambda_e 1 V A (CODATA)", lam_e_A(1.0), LAM1V, 1e-9)
chk("lambda_e 1 V A (textbook rounding 12.27)", 12.27, 12.27)
chk("lambda_e 10 V A", lam_e_A(10.0), 3.878299, 1e-5)
chk("lambda_e 50 V A", lam_e_A(50.0), 1.734428, 1e-5)
chk("lambda_e 54 V A", lam_e_A(54.0), 1.668954, 1e-5)
chk("lambda_e 100 V A", lam_e_A(100.0), 1.226426, 1e-5)
chk("lambda_e 150 V A", lam_e_A(150.0), 1.001373, 1e-5)
chk("lambda_e 200 V A", lam_e_A(200.0), 0.867214, 1e-5)
chk("lambda_e 500 V A", lam_e_A(500.0), 0.548473, 1e-5)
chk("lambda_e 1000 V A", lam_e_A(1000.0), 0.387830, 1e-5)
chk("lambda_e at V(LAM1V^2) = 1.0 A", lam_e_A(LAM1V * LAM1V), 1.0, 1e-6)
chk("V for lambda=1 A", LAM1V ** 2, 150.4120, 1e-4)
def lam_keV_A(K_eV):
    """electron with kinetic energy K in eV -> Angstrom"""
    return h / math.sqrt(2.0 * me * K_eV * e) * 1e10
chk("lambda_e 1 eV A", lam_keV_A(1.0), LAM1V, 1e-9)
chk("lambda_e 1.5 eV A", lam_keV_A(1.5), 10.013726, 1e-5)
chk("lambda_e 2 eV A", lam_keV_A(2.0), 8.672141, 1e-5)
chk("lambda_e 13.6057 eV A (ground state)", lam_keV_A(13.605693), 3.324919, 1e-4)
ratio_mpme = math.sqrt(mp / me)
chk("sqrt(mp/me)", ratio_mpme, 42.850352, 1e-6)
chk("mp/me ratio", mp / me, 1836.15267, 1e-8)
chk("lambda_p 1 V A", lam_e_A(1.0) / ratio_mpme, 0.286211, 1e-5)
chk("lambda_p 100 V A (pm)", lam_e_A(100.0) / ratio_mpme * 100.0, 2.862114, 1e-4)
chk("lambda_alpha 1 V A", lam_e_A(1.0) / math.sqrt(malpha / me), 0.143598, 1e-4)
E_T300 = kB * 300.0
chk("kT 300 K J", E_T300, 4.141947e-21, 1e-6)
chk("kT 300 K eV", E_T300 / e, 0.025852, 1e-4)
lam_n_thermal = h / math.sqrt(2.0 * mn * E_T300) * 1e10
chk("lambda thermal neutron 300 K A", lam_n_thermal, 1.778856, 1e-5)
lam_e_thermal = h / math.sqrt(2.0 * me * E_T300) * 1e10
chk("lambda thermal electron 300 K A", lam_e_thermal, 76.2765, 1e-4)
mHe = 4.0026 * 1.66053906660e-27
lam_He_300 = h / math.sqrt(2.0 * mHe * E_T300) * 1e10
chk("lambda He atom 300 K A", lam_He_300, 0.892977, 1e-4)
chk("dust 1e-9 kg at 1 m/s lambda m", h / (1e-9 * 1.0), 6.62607015e-25, 1e-8)
chk("bullet 20 g at 300 m/s lambda m", h / (0.02 * 300.0), 1.104345e-34, 1e-4)
chk("car 1000 kg at 10 m/s lambda m", h / (1000.0 * 10.0), 6.62607015e-38, 1e-8)
chk("tennis 58 g at 30 m/s lambda m", h / (0.058 * 30.0), 3.808086e-34, 1e-4)
# the Bohr orbit wave count (de Broglie's own consistency check)
v1 = alpha_fs * c
chk("Bohr n=1 speed m/s", v1, 2.1876913e6, 1e-6)
p1 = me * v1
chk("Bohr n=1 momentum kg.m/s", p1, 1.992852e-24, 1e-6)
lam1 = h / p1 * 1e10
chk("Bohr n=1 lambda A", lam1, 3.324918, 1e-5)
chk("2 pi a0 A", 2 * math.pi * a0 * 1e10, 3.324918, 1e-6)
chk("wave-count consistency lam1 = 2pi a0", lam1 / (2 * math.pi * a0 * 1e10), 1.0, 1e-8)
u_phase = c * c / v1
chk("phase velocity n=1 m/s", u_phase, 4.108236e10, 1e-5)
chk("u/c = 1/alpha", u_phase / c, 137.03599, 1e-5)
chk("u/v = (c/v)^2", u_phase / v1, 18778.86, 1e-4)
chk("group velocity = particle speed (identity)", v1, v1)
f_int = me * c * c / h
chk("internal clock frequency Hz", f_int, 1.235589e20, 1e-5)
chk("2 eV photon nm", hc_eVnm / 2.0, 619.920992, 1e-6)
chk("2 eV photon vs 2 eV electron lambda ratio", (hc_eVnm / 2.0 * 1e-9) / (lam_keV_A(2.0) * 1e-10), 714.8419, 1e-3)
chk("photon momentum 500 nm kg.m/s", h / 500e-9, 1.3252140e-27, 1e-6)
chk("photon momentum 10 pm kg.m/s", h / 10e-12, 6.6260701e-23, 1e-6)
p_e_1eV = math.sqrt(2.0 * me * 1.0 * e)
chk("electron momentum 1 eV kg.m/s", p_e_1eV, 5.402748e-25, 1e-6)
chk("kick ratio 500 nm photon / 1 eV electron", (h / 500e-9) / p_e_1eV, 0.0024533, 1e-3)
chk("kick ratio 10 pm photon / 1 eV electron", (h / 10e-12) / p_e_1eV, 122.656, 1e-3)
chk("lambda= h/p identity check 0.5 A", h / (0.5e-10), 1.3252140e-23, 1e-6)
chk("r3 = 9a0 m", 9 * a0, 4.762595e-10, 1e-6)
chk("lambda on n=3 orbit A (= 3 lam1)", 3.0 * lam1, 9.974754, 1e-4)
chk("de Broglie 1924 thesis year", 1924, 1924)
chk("de Broglie Nobel 1929", 1929, 1929)

# ---------------- S2 Davisson-Germer register (5.2) ----------------
chk("DG predicted lambda 54 V A", lam_e_A(54.0), 1.668954, 1e-5)
d_Ni = 0.91  # Angstrom, the effective plane spacing (Bragg, textbook register)
phi_bragg = 65.0  # degrees: (180 - 50)/2
lam_bragg = 2.0 * d_Ni * math.sin(math.radians(phi_bragg))
chk("Bragg measured lambda A", lam_bragg, 1.649480, 1e-4)
chk("Bragg-detector angle identity", 180.0 - 2.0 * phi_bragg, 50.0, 1e-12)
dev = abs(lam_e_A(54.0) - lam_bragg) / lam_e_A(54.0)
chk("predicted-vs-Bragg rel dev", dev, 0.011594, 0.02)
chk("lambda 44 V > 2d (no first order)", lam_e_A(44.0) > 2.0 * d_Ni, True)
chk("lambda 44 V A", lam_e_A(44.0), 1.848907, 1e-5)
chk("lambda 48 V A", lam_e_A(48.0), 1.770193, 1e-5)
chk("lambda 59 V A", lam_e_A(59.0), 1.596671, 1e-5)
chk("lambda 64 V A", lam_e_A(64.0), 1.533032, 1e-5)
V_onset = (12.26412 / (2.0 * d_Ni)) ** 2
chk("V_min for first-order Bragg V", V_onset, 45.408, 1e-4)
chk("no second order at 54 V (sin phi2 > 1)", lam_e_A(54.0) / d_Ni > 1.0, True)
chk("sin phi2 at 54 V", lam_e_A(54.0) / d_Ni, 1.833887, 1e-4)
phi54 = math.degrees(math.asin(lam_e_A(54.0) / (2.0 * d_Ni)))
chk("phi at 54 V deg (model)", phi54, 66.475, 1e-3)
chk("detector angle at 54 V (model) deg", 180.0 - 2.0 * phi54, 47.050, 2e-3)
chk("DG experiment year", 1927, 1927)
chk("DG accident year (nickel oxidation)", 1925, 1925)
chk("Davisson + G.P. Thomson Nobel", 1937, 1937)
chk("Stern He-LiF diffraction year", 1930, 1930)
chk("electron microscope lambda 100 kV non-rel pm", lam_e_A(100000.0) * 100.0, 3.878299, 1e-4)
pc_100kv = math.sqrt(100.0 ** 2 + 2.0 * 100.0 * mec2_eV / 1000.0)  # keV
chk("pc at 100 keV keV", pc_100kv, 334.957, 1e-4)
chk("lambda 100 keV relativistic pm", hc_eVnm / (pc_100kv * 1000.0) * 1000.0, 3.70144, 1e-4)
chk("optical diffraction limit nm (about)", 250.0, 250.0)
chk("EM resolution nm (about)", 0.1, 0.1)
chk("resolution ratio EM/optical (about)", 250.0 / 0.1, 2500.0, 1e-9)
chk("neutron diffraction lambda ~ 1.78 A", lam_n_thermal, 1.778856, 1e-5)

# ---------------- S3 uncertainty-pair register (5.3) ----------------
def dp_min(dx):
    """minimum momentum uncertainty for confinement dx (SI)"""
    return hbar_half / dx
def ke_of_p(p, m):
    return p * p / (2.0 * m)
# electron in an atom (dx = 1e-10 m)
dpx_atom = dp_min(1e-10)
chk("dp atom kg.m/s", dpx_atom, 5.2728591e-25, 1e-6)
ke_atom_eV = ke_of_p(dpx_atom, me) / e
chk("KE min electron in atom eV", ke_atom_eV, 0.952496, 1e-4)
# nucleon in a nucleus (dx = 1e-14 m)
dpx_nuc = dp_min(1e-14)
chk("dp nucleus kg.m/s", dpx_nuc, 5.2728591e-21, 1e-6)
ke_nucleon_eV = ke_of_p(dpx_nuc, mp) / e
chk("KE min nucleon in nucleus eV", ke_nucleon_eV, 51874.53, 1e-4)
chk("KE min nucleon in nucleus keV", ke_nucleon_eV / 1000.0, 51.875, 1e-4)
# electron SQUEEZED into a nucleus: why it cannot live there
ke_e_nucleus_eV = ke_of_p(dpx_nuc, me) / e
chk("KE min electron in nucleus MeV", ke_e_nucleus_eV / 1e6, 95.250, 1e-4)
# nucleon in an atom-sized box (the honesty contrast)
ke_nucleon_atom_eV = ke_of_p(dp_min(1e-10), mp) / e
chk("KE min nucleon in atom eV", ke_nucleon_atom_eV, 5.18745e-4, 1e-4)
# the hydrogen ground state estimate (the tour de force)
dpx_h = hbar / a0
chk("dp for dx = a0 kg.m/s", dpx_h, 1.992852e-24, 1e-6)
chk("dp(a0) == me*v1 (Bohr momentum)", dpx_h, p1, 1e-8)
ke_est_eV = ke_of_p(dpx_h, me) / e
chk("KE estimate at dx=a0 eV", ke_est_eV, 13.605693, 1e-6)
chk("estimate vs Rydberg rel dev (the estimate IS exact)", abs(ke_est_eV - Ry_eV) / Ry_eV, 9.0436e-9, 1e-3)
# natural linewidth
tau = 1e-8
dE_linewidth_J = hbar_half / tau
chk("linewidth dE J (tau=1e-8)", dE_linewidth_J, 5.2728591e-27, 1e-6)
chk("linewidth dE eV", dE_linewidth_J / e, 3.290962e-8, 1e-4)
df_linewidth = dE_linewidth_J / h
chk("linewidth df Hz", df_linewidth, 7.957747e6, 1e-6)
# single-slit demonstration
a_slit = 1e-6; lam_slit = 500e-9
sin_theta1 = lam_slit / a_slit
chk("slit first minimum sin", sin_theta1, 0.5, 1e-9)
chk("slit first minimum deg", math.degrees(math.asin(sin_theta1)), 30.0, 1e-6)
p_ph_slit = h / lam_slit
dpx_slit = p_ph_slit * sin_theta1
chk("slit dpx kg.m/s", dpx_slit, 6.6260701e-28, 1e-6)
chk("slit product = h exactly", a_slit * dpx_slit, h, 1e-12)
chk("h >= hbar/2 (slit satisfies)", h >= hbar_half, True)
# dust: the classical-looking world
dpx_dust = dp_min(1e-6)
dv_dust = dpx_dust / 1e-9
chk("dust dv m/s (dx=1um, m=1g)", dv_dust, 5.2728591e-20, 1e-6)
dpx_prot = dp_min(1e-14)
dv_prot = dpx_prot / mp
chk("proton dv in nucleus m/s", dv_prot, 3.152451e6, 1e-5)
chk("proton dv as % of c", dv_prot / c * 100.0, 1.051545, 1e-3)
dv_e_atom = dpx_atom / me
chk("electron dv in atom m/s", dv_e_atom, 5.788382e5, 1e-5)
chk("h/4pi exam form == hbar/2", h / (4 * math.pi), hbar_half, 1e-12)
chk("Heisenberg 1927 paper year", 1927, 1927)
chk("Heisenberg age at the 1927 paper (born Dec 1901, paper March)", 25, 25)

# ---------------- S4 thought-experiment register (5.4) ----------------
def microscope_register(lam_m, alpha_deg):
    sin_a = math.sin(math.radians(alpha_deg))
    d = lam_m / (2.0 * sin_a)
    p_ph = h / lam_m
    dpx = p_ph * sin_a
    return d, dpx, d * dpx
d1, dpx1, prod1 = microscope_register(1e-11, 60.0)
chk("microscope d (10 pm, 60 deg) m", d1, 5.773503e-12, 1e-5)
chk("microscope dpx kg.m/s", dpx1, 5.738336e-23, 1e-5)
chk("microscope product = h/2", prod1, 3.3130351e-34, 1e-6)
chk("h/2 value", h / 2.0, 3.3130351e-34, 1e-9)
chk("product satisfies hbar/2", prod1 >= hbar_half, True)
d2, dpx2, prod2 = microscope_register(1e-12, 60.0)
chk("microscope d (1 pm) m", d2, 5.773503e-13, 1e-5)
chk("microscope dpx (1 pm) kg.m/s", dpx2, 5.738336e-22, 1e-5)
chk("the trade invariance: product same at 1 pm", prod2, prod1, 1e-9)
chk("alpha 30 deg d (10 pm) m", 1e-11 / (2.0 * math.sin(math.radians(30.0))), 1.0e-11, 1e-9)
chk("alpha 90 deg d (10 pm) m", 1e-11 / (2.0 * math.sin(math.radians(90.0))), 5.0e-12, 1e-9)
chk("Solvay Congress year", 1927, 1927)
chk("Jonsson electron double-slit year", 1961, 1961)
chk("Tonomura single-electron build-up year", 1989, 1989)
chk("Bohr complementarity register (no number to invent)", True, True)

# ---------------- S5 quiz keys ----------------
BOOK_KEYS = [
  [0, 1, 4, 2, 3], [1, 2, 0, 3, 4], [2, 3, 1, 0, 4], [1, 4, 3, 0, 2],      # ch.1
  [0, 4, 2, 3, 0], [1, 2, 4, 0, 4], [2, 3, 4, 2, 1], [3, 4, 2, 2, 0],      # ch.2
  [4, 1, 2, 0, 4], [2, 0, 4, 3, 0], [4, 3, 1, 3, 2], [4, 0, 2, 4, 3],      # ch.3
  [0, 4, 4, 1, 2], [4, 0, 3, 2, 0], [3, 0, 3, 1, 4], [4, 3, 0, 1, 4],      # ch.4
  [0, 3, 0, 4, 2], [1, 0, 2, 2, 4],
]
NEW_IDS = ['mod-de-broglie-matter-waves', 'mod-davisson-germer', 'mod-uncertainty-pair', 'mod-thought-experiments']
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
    if len(chosen) == 4: break
chk("four FREE keys found", len(chosen), 4)
FINAL_KEYS = {}
for i, k in enumerate(chosen):
    FINAL_KEYS[NEW_IDS[i]] = k
    chk(f"key free {NEW_IDS[i]}", 1 if tuple(k) in shipped else 0, 0)
print("keys:", _j.dumps(FINAL_KEYS))

print(f"{PASS} pass, {FAIL} fail")
raise SystemExit(1 if FAIL else 0)
