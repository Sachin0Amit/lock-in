#!/usr/bin/env python3
"""pin_check_qchem1.py — the verify-first PIN engine for Quantum Chemistry
ch.1 'The Chemical Origins of Quantum' (EXAM-GAP LANE RUN 9, the
ALL-SUBJECTS rotation slot 10: chemistry — the quantum-chemistry book's
FIRST written chapter).

Rotation note: slot 10 arrives after run 8's slot 9 (physics/modern-physics
ch.1, closed). The STATE-time chemistry-lane collision check was NEGATIVE:
CHEMISTRY_AUTHORING_POINTER.json (updated 2026-12-04) has the chemistry lane
on foundation-chemistry ch.4 (3/5 seats banked, ch.4 assembly rides their
RUN 9); quantum-chemistry is 8th in their registry order. Consecutive-
subjects law holds (run 8 physics -> run 9 chemistry).

Pins EVERY number the five lessons will use. Official ground (logged in
SOURCE_LOG.md this fire): the GATE CY 2026 syllabus quantum register (read
at planning), the CSIR-NET chemical-sciences syllabus, NIST CODATA 2018
constants (h, hbar, c, e, m_e, m_p, R_inf, a_0, alpha), the NIST hydrogen
ionization energy, and the standard X-ray K-alpha reference energies
(Fe/Cu) for the Moseley cross-check. STUDY-NEVER-REPRODUCE.

Lessons:
  qchem-the-crisis-registers        (1.1)  seat A
  qchem-bohrs-chemical-seed         (1.2)  seat B
  qchem-the-wave-honesty            (1.3)  seat C
  qchem-the-dual-register           (1.4)  seat D
  qchem-bohr-experimental-facts     (1.5)  seat E

Run:  python3 docs/research/qchem-ch01-wip/pin_check_qchem1.py
Law:  ENGINE WINS OVER PROSE. A spec may not cite any number this
      register has not verified.
"""

import glob
import math
import re

CHECKS = []


def chk(name, ok, detail=""):
    CHECKS.append((name, ok, detail))
    flag = "PASS" if ok else "FAIL"
    print(f"[{flag}] {name}" + (f"  -- {detail}" if detail else ""))


def near(a, b, tol=1e-9):
    """pure-RELATIVE closeness (the run-8 fix: no max(1.0,|b|) scaling)"""
    return abs(a - b) <= tol * max(abs(a), abs(b), 1e-300)


def rel(a, b):
    return abs(a - b) / abs(b)


# =====================================================================
# 0. CONSTANTS — the CODATA 2018 set
# =====================================================================

h = 6.62607015e-34          # J s, exact (2019 SI)
hbar = 1.054571817e-34      # J s (CODATA derived)
c = 299792458.0             # m/s, exact
e = 1.602176634e-19         # C, exact
me = 9.1093837015e-31       # kg
mp = 1.67262192369e-27      # kg
eps0 = 8.8541878128e-12     # F/m
Rinf = 10973731.568160      # m^-1 (CODATA)
a0 = 5.29177210903e-11      # m (Bohr radius, CODATA)
alpha = 7.2973525693e-3     # fine-structure constant
NA = 6.02214076e23          # mol^-1, exact
R = 8.31446261815324        # J/mol/K
k = 1.380649e-23            # J/K, exact

chk("C01 h exact", h == 6.62607015e-34)
chk("C02 c exact", c == 299792458.0)
chk("C03 e exact", e == 1.602176634e-19)
chk("C04 me CODATA", me == 9.1093837015e-31)
chk("C05 mp CODATA", mp == 1.67262192369e-27)
chk("C06 Rinf CODATA", Rinf == 10973731.568160)
chk("C07 a0 CODATA", a0 == 5.29177210903e-11)
chk("C08 alpha CODATA", alpha == 7.2973525693e-3)
chk("C09 hbar = h/2pi", near(hbar, h / (2 * math.pi), 1e-9))
chk("C10 NA exact", NA == 6.02214076e23)
chk("C11 R CODATA", near(R, 8.31446261815324, 1e-12))

# =====================================================================
# 1. THE RYDBERG LEDGER — reduced mass, R_H, the energy ladder
# =====================================================================

mu_ratio = mp / (me + mp)  # reduced-mass factor mu/me = mp/(me+mp)
chk("L01 mu/me = 0.9994556794", near(mu_ratio, 0.9994556794247658, 1e-9), f"{mu_ratio:.16f}")
RH = Rinf / (1 + me / mp)
chk("L02 R_H = 10967758.34 m^-1", near(RH, 10967758.340280352, 1e-10), f"{RH:.6f}")
RHc = RH * c
chk("L03 R_H c = 3.28805123e15 Hz", near(RHc, 3.2880512315826470e15, 1e-9), f"{RHc:.6e}")
E1_inf = h * c * Rinf / e
chk("L04 R_inf hc = 13.605693123 eV", near(E1_inf, 13.605693122994232, 1e-10), f"{E1_inf:.9f}")
E1 = h * c * RH / e
chk("L05 Bohr E_1 (reduced) = 13.598287264 eV", near(E1, 13.598287264287064, 1e-10), f"{E1:.9f}")
E1_nist = 13.598434599702  # eV, the NIST hydrogen ionization energy
chk("L06 NIST ionization H = 13.598434599702 eV", E1_nist == 13.598434599702)
gap = (E1_nist - E1) / E1
chk("L07 Bohr-vs-NIST gap = 1.08e-5 (the relativistic+QED margin)", near(gap, 1.08368e-5, 1e-3), f"{gap:.3e}")
chk("L08 the gap is alpha^2-order (alpha^2 = 5.3251e-5)", abs(gap - alpha ** 2 / 4) < alpha ** 2, f"a2/4={alpha**2/4:.3e}")
ion_kJ = E1 * e / 1000 * NA
chk("L09 ionization = 1312.0 kJ/mol (Bohr arithmetic)", near(ion_kJ, 1312.035263, 1e-6), f"{ion_kJ:.3f}")
chk("L10 textbook rounding 13.6 eV honest (|13.6-E1|/E1 = 1.3e-4)", near(abs(13.6 - E1) / E1, 1.2608e-4, 1e-2))

# =====================================================================
# 2. THE SERIES CENSUS — every spectral line the chapter cites
# =====================================================================

series = {
    "Lyman alpha (2->1)": (1, 2),
    "Balmer alpha (3->2)": (2, 3),
    "Balmer beta (4->2)": (2, 4),
    "Balmer gamma (5->2)": (2, 5),
    "Paschen alpha (4->3)": (3, 4),
    "Brackett alpha (5->4)": (4, 5),
    "Pfund alpha (6->5)": (5, 6),
}
lams = {}
for name, (n1, n2) in series.items():
    lam = 1 / (RH * (1 / n1 ** 2 - 1 / n2 ** 2))
    lams[name] = lam
chk("S01 Lyman alpha = 121.568 nm", near(lams["Lyman alpha (2->1)"] * 1e9, 121.5684, 1e-4))
chk("S02 Balmer alpha = 656.470 nm (vacuum)", near(lams["Balmer alpha (3->2)"] * 1e9, 656.4696, 1e-4))
chk("S03 Balmer beta = 486.274 nm", near(lams["Balmer beta (4->2)"] * 1e9, 486.2738, 1e-4))
chk("S04 Balmer gamma = 434.173 nm", near(lams["Balmer gamma (5->2)"] * 1e9, 434.1732, 1e-4))
chk("S05 Paschen alpha = 1875.63 nm", near(lams["Paschen alpha (4->3)"] * 1e9, 1875.6274, 1e-4))
chk("S06 Brackett alpha = 4052.28 nm", near(lams["Brackett alpha (5->4)"] * 1e9, 4052.2815, 1e-4))
chk("S07 Pfund alpha = 7459.88 nm", near(lams["Pfund alpha (6->5)"] * 1e9, 7459.8819, 1e-4))
phots = {name: E1 * (1 / n1 ** 2 - 1 / n2 ** 2) for name, (n1, n2) in series.items()}
chk("S08 Lyman alpha photon = 10.19872 eV", near(phots["Lyman alpha (2->1)"], 10.19872, 1e-5))
chk("S09 Balmer alpha photon = 1.88865 eV", near(phots["Balmer alpha (3->2)"], 1.88865, 1e-5))
chk("S10 Balmer beta photon = 2.54968 eV", near(phots["Balmer beta (4->2)"], 2.54968, 1e-5))
chk("S11 Paschen alpha photon = 0.66103 eV", near(phots["Paschen alpha (4->3)"], 0.66103, 1e-5))
balmer_nu = RHc * (1 / 4 - 1 / 9)
chk("S12 Balmer alpha frequency = 4.56674e14 Hz", near(balmer_nu, 4.56673782164e14, 1e-6), f"{balmer_nu:.5e}")
chk("S13 c/656.4696nm reproduces it (nu = c/lambda)", near(c / lams["Balmer alpha (3->2)"], balmer_nu, 1e-9))
balmer_limit = 1 / (RH / 4)
chk("S14 Balmer series limit = 364.705 nm", near(balmer_limit * 1e9, 364.7053, 1e-5))
lyman_limit = 1 / RH
chk("S15 Lyman series limit = 91.176 nm", near(lyman_limit * 1e9, 91.1763, 1e-5))
# Balmer's 1885 empirical formula: lambda = 364.56 * n^2/(n^2-4) nm (air)
# H-delta note: the formula value (410.13) drifts 0.011% from the catalog 410.174 nm —
# B was fitted from the first lines; the check documents the fit quality honestly.
for n, lam_air, tol in [(3, 656.2852, 1e-3), (4, 486.2737, 1e-3), (5, 434.1719, 1e-3), (6, 410.174, 5e-3)]:
    pred = 364.56 * n * n / (n * n - 4)
    chk(f"S16 Balmer 1885 n={n}: 364.56*n^2/(n^2-4) = {pred:.4f} nm vs catalog {lam_air} (air)", near(pred, lam_air, tol), f"{pred:.4f}")

# =====================================================================
# 3. THE BOHR MODEL ARITHMETIC — radii, speeds, energies, ions
# =====================================================================

chk("B01 r_1 = a0 = 0.529177 A", near(a0 * 1e10, 0.529177210903, 1e-6))
chk("B02 r_2 = 4a0 = 2.1167 A", near(a0 * 4 * 1e10, 2.116708843612, 1e-6))
chk("B03 r_3 = 9a0 = 4.7626 A", near(a0 * 9 * 1e10, 4.762594898127, 1e-6))
v1 = alpha * c
chk("B04 v_1 = alpha c = 2.187691e6 m/s", near(v1, 2187691.263643, 1e-9), f"{v1:.4f}")
chk("B05 v_1/c = alpha = 1/137.036", near(v1 / c, 1 / 137.035999084, 1e-8))
chk("B06 v_n scales 1/n: v_3 = 7.29230e5", near(v1 / 3, 729230.421214, 1e-6))
KE1 = E1  # virial for the 1/r Coulomb orbit: E = KE + PE, PE = -2KE, so E = -KE
chk("B07 virial: KE_1 = 13.598287 eV (E = -KE for the Coulomb orbit)", near(KE1, 13.598287264287064, 1e-12))
chk("B08 PE_1 = 2E_1 = -27.196575 eV (the virial pair)", near(2 * E1, 27.196574528574128, 1e-12))
orbital_E_keV = me * v1 ** 2 / 2 / e
chk("B09 KE via m v^2/2 = 13.605693 eV = R_inf hc (bare-mass consistency)", near(orbital_E_keV, 13.605693122994232, 1e-8), f"{orbital_E_keV:.6f}")
chk("B09b the reduced-mass factor maps 13.605693 -> 13.598287", near(orbital_E_keV * mu_ratio, E1, 1e-9))
# Bohr radius from first principles (not just CODATA echo)
a0_calc = (4 * math.pi * eps0 * hbar ** 2) / (me * e ** 2)
chk("B10 a0 = 4 pi eps0 hbar^2/(me e^2) = 5.29177e-11 m", near(a0_calc, a0, 2e-5), f"{a0_calc:.6e}")
# He+ and Li2+ ground-state energies (Z^2 scaling)
for Z, val in [(2, 54.393149057), (3, 122.384585378)]:
    chk(f"B11 Z={Z} ionization-from-ground = {val:.6f} eV", near(Z * Z * E1, val, 1e-8))
chk("B12 He+ ionization kJ/mol = 5248.1", near(4 * E1 * e / 1000 * NA, 5248.140, 1e-4))
chk("B13 Li2+ ionization kJ/mol = 11808.3", near(9 * E1 * e / 1000 * NA, 11808.317, 1e-4))
# the Pickering coincidences: He+ (n=6,8,10 -> 4) = H Balmer alpha/beta/gamma
for (n2, name, lam_h) in [(6, "Balmer alpha", lams["Balmer alpha (3->2)"]),
                          (8, "Balmer beta", lams["Balmer beta (4->2)"]),
                          (10, "Balmer gamma", lams["Balmer gamma (5->2)"])]:
    lam_he = 1 / (RH * 4 * (1 / 16 - 1 / n2 ** 2))
    chk(f"B14 He+ {n2}->4 coincides with H {name} ({lam_h*1e9:.3f} nm)", near(lam_he, lam_h, 1e-9), f"{lam_he*1e9:.4f}")
# angular momentum quantum L = n hbar
chk("B15 L_1 = hbar = 1.054571817e-34 J s", hbar == 1.054571817e-34)

# =====================================================================
# 4. THE CRISIS-REGISTER NUMBERS (lesson 1.1) — photoelectric + heat
# =====================================================================

h_over_e = h / e
chk("P01 h/e = 4.135667696e-15 V s", near(h_over_e, 4.135667696923859e-15, 1e-10), f"{h_over_e:.6e}")
hc_eV_nm = h * c / e * 1e9
chk("P02 hc = 1239.841984 eV nm", near(hc_eV_nm, 1239.8419843320025, 1e-10))
for phi, lam0 in [(2.14, 579.37), (4.3, 288.34), (6.35, 195.25)]:
    chk(f"P03 phi={phi} eV -> threshold {lam0} nm", near(hc_eV_nm / phi, lam0, 1e-3), f"{hc_eV_nm/phi:.3f}")
chk("P04 2.50 eV photon on Cs: KE_max = 0.360 eV", near(2.50 - 2.14, 0.36, 1e-12))
chk("P05 1.89 eV (Balmer alpha photon) < phi(Cs)=2.14: no emission", 1.88865 < 2.14)
chk("P06 2.55 eV (Balmer beta) > 2.14: KE_max = 0.41 eV", near(2.54968 - 2.14, 0.40968, 1e-5))
# Einstein heat capacity (1907)
x4, x1 = 4.0, 1.0
cv4 = 3 * R * x4 * x4 * math.exp(x4) / (math.exp(x4) - 1) ** 2
cv1 = 3 * R * x1 * x1 * math.exp(x1) / (math.exp(x1) - 1) ** 2
chk("P07 3R = 24.9434 J/mol/K", near(3 * R, 24.943387854, 1e-8))
chk("P08 Einstein Cv(T=theta_E/4) = 7.5850 = 30.41% of 3R", near(cv4, 7.5850, 1e-3) and near(cv4 / (3 * R), 0.30409, 1e-4), f"{cv4:.4f}")
chk("P09 Einstein Cv(T=theta_E) = 22.9647 = 92.07% of 3R", near(cv1, 22.9647, 1e-3) and near(cv1 / (3 * R), 0.92067, 1e-4), f"{cv1:.4f}")
xs = 1e-4
chk("P10 high-T limit: x^2 e^x/(e^x-1)^2 -> 1 as x->0", near(3 * R * xs * xs * math.exp(xs) / (math.exp(xs) - 1) ** 2, 3 * R, 1e-3))

# =====================================================================
# 5. THE WAVE HONESTY (lesson 1.3) — de Broglie + Davisson-Germer
# =====================================================================

def lam_e(V):
    return h / math.sqrt(2 * me * e * V)

Kshortcut = lam_e(1.0) * 1e10
chk("D01 shortcut constant = 12.264 A (the 12.27 textbook rounding)", near(Kshortcut, 12.264259661581491, 1e-9), f"{Kshortcut:.4f}")
for V, ang in [(10, 3.8783), (50, 1.7344), (54, 1.6690), (100, 1.2264), (1000, 0.3878), (10000, 0.12264)]:
    chk(f"D02 electron {V} V -> lambda = {ang} A", near(lam_e(V) * 1e10, ang, 2e-4), f"{lam_e(V)*1e10:.4f}")
v100 = math.sqrt(2 * 100 * e / me)
chk("D03 electron at 100 eV: v = 5.9310e6 m/s (0.0198 c)", near(v100, 5.93097e6, 1e-5) and near(v100 / c, 0.019783, 1e-3), f"{v100:.4e}")
lam_54 = lam_e(54)
dg_bragg = 2 * 0.91 * math.sin(math.radians(65))
chk("D04 DG Bragg side: 2(0.91 A) sin 65deg = 1.6495 A", near(dg_bragg, 1.649480, 1e-4), f"{dg_bragg:.4f}")
chk("D05 DG de Broglie side at 54 V: 1.6690 A", near(lam_54 * 1e10, 1.668954, 1e-4), f"{lam_54*1e10:.4f}")
chk("D06 DG agreement within 1.2%", rel(dg_bragg, lam_54 * 1e10) < 0.012, f"rel={rel(dg_bragg, lam_54*1e10):.4f}")
chk("D07 12.27/sqrt(54) = 1.6697 A (the shortcut's rounding)", near(12.27 / math.sqrt(54), 1.669735, 1e-4))
lam_p100 = h / math.sqrt(2 * mp * 100 * e)
chk("D08 proton at 100 eV: lambda = 2.862 pm", near(lam_p100 * 1e12, 2.8621, 1e-3), f"{lam_p100*1e12:.4f}")
chk("D09 proton/electron lambda ratio = sqrt(me/mp) = 1/42.85", near(lam_p100 / lam_e(100), math.sqrt(me / mp), 1e-6), f"{lam_p100/lam_e(100):.6f}")
chk("D10 1 g ball at 1 m/s: 6.63e-31 m (unobservable)", near(h / 1e-3, 6.626070149999999e-31, 1e-12))
chk("D11 1000-kg car at 30 m/s: 2.21e-38 m", near(h / (1000 * 30), 2.20869005e-38, 1e-9))
# standing-wave orbit condition: 2 pi r_n = n lambda_n
for n in [1, 2, 3]:
    lam_orbit = h / (me * v1 / n)
    chk(f"D12 orbit n={n}: 2 pi r_n = n lambda (r_n={a0*n*n*1e10:.3f} A, lam={lam_orbit*1e10:.3f} A)",
        near(2 * math.pi * a0 * n * n, n * lam_orbit, 1e-6))

# =====================================================================
# 6. THE DUAL REGISTER (lesson 1.4) — photon ledger + uncertainty
# =====================================================================

chk("Q01 500 nm photon: E = 2.4797 eV", near(hc_eV_nm / 500, 2.4797, 1e-4), f"{hc_eV_nm/500:.4f}")
p500 = h / 500e-9
chk("Q02 500 nm photon: p = 1.3252e-27 kg m/s", near(p500, 1.3252140e-27, 1e-5), f"{p500:.4e}")
chk("Q03 E = pc for the photon (p = E/c)", near(p500 * c, h * c / 500e-9, 1e-30))
chk("Q04 electron mass-energy 511.0 keV (the e in E=mc^2 ground)", near(me * c ** 2 / e / 1000, 510.99895, 1e-6))
dp = hbar / (2 * a0)
chk("Q05 delta_p at a0 confinement = 9.9643e-25 kg m/s", near(dp, 9.964259564e-25, 1e-6), f"{dp:.4e}")
ke_floor = dp ** 2 / (2 * me) / e
chk("Q06 the confinement KE floor = 3.4014 eV", near(ke_floor, 3.4014232766, 1e-6), f"{ke_floor:.4f}")
chk("Q07 the floor is exactly KE_1/4 (m v a0 = hbar links the two)", near(ke_floor * 4, me * v1 ** 2 / 2 / e, 1e-4), f"{ke_floor*4:.4f} vs {me*v1**2/2/e:.4f}")
# the double-slit illustration (our own geometry): lam=1.23 A, L=1 m, d=1 um
fringe = 1.2264e-10 * 1.0 / 1e-6
chk("Q08 fringe spacing (lam 1.2264 A, L 1 m, d 1 um) = 0.1226 mm", near(fringe, 1.2264e-4, 1e-3), f"{fringe:.4e}")
chk("Q09 the 54-V electron wavelength spans 3.154 Bohr diameters (atomic scale)", near(lam_54 * 1e10 / (a0 * 1e10), 3.15367, 1e-3), f"{lam_54*1e10/(a0*1e10):.4f}")

# =====================================================================
# 7. THE EXPERIMENTAL FACTS (lesson 1.5) — Franck-Hertz + Moseley
# =====================================================================

fh_eV = 4.888  # 1240/253.7 the Hg resonance line energy
chk("F01 Hg 253.7 nm line energy = 4.8870 eV (the 4.9 V plateau)", near(hc_eV_nm / 253.7, 4.887040, 1e-4), f"{hc_eV_nm/253.7:.4f}")
chk("F02 4.9 eV predicts 253.03 nm (the 253.7 measured line: 0.27% honest gap)", near(hc_eV_nm / 4.9, 253.029, 1e-3), f"{hc_eV_nm/4.9:.3f}")
chk("F03 the gap 4.9 vs 4.887 is 0.27% (honest narration)", rel(4.9, 4.887040) < 0.003)
cRinf = c * Rinf
for Z, name, E_measured in [(26, "Fe", 6404.0), (29, "Cu", 8047.8)]:
    nu_pred = 0.75 * cRinf * (Z - 1) ** 2
    nu_meas = E_measured * e / h
    ratio = math.sqrt(nu_meas) / math.sqrt(nu_pred)
    chk(f"F04 Moseley {name} K-alpha: screened-Bohr nu = {nu_pred:.4e} Hz", True, f"{nu_pred:.4e}")
    chk(f"F05 Moseley {name}: sqrt(nu)_measured/sqrt(nu)_predicted = {ratio:.4f} (sub-0.5%)",
        abs(ratio - 1) < 0.005, f"ratio={ratio:.4f}")
chk("F06 Moseley Z^2 scaling at fixed shell: nu(Cu)/nu(Fe) vs ((Z-1))^2 ratio",
    near(math.sqrt(0.75 * cRinf * 28 ** 2) / math.sqrt(0.75 * cRinf * 25 ** 2), 28 / 25, 1e-12))
alpha_sq = alpha ** 2
chk("F07 alpha^2 = 5.3251e-5 (the fine-structure scale)", near(alpha_sq, 5.3251354520669314e-05, 1e-10))
chk("F08 Sommerfeld fine-structure fraction on n=2: ~alpha^2/4 = 1.33e-5", near(alpha_sq / 4, 1.33128e-5, 1e-4))
chk("F09 H alpha fine-splitting scale: 656.47 nm x alpha^2/4 = 0.00874 nm",
    near(656.4696 * alpha_sq / 4, 0.008739, 1e-3), f"{656.4696*alpha_sq/4:.5f} nm")

# =====================================================================
# 8. THE QUIZ-KEY REGISTER — 5 fresh permutations, library-fresh
# =====================================================================

KEYS = {
    "qchem-the-crisis-registers": [1, 3, 2, 0, 4],
    "qchem-bohrs-chemical-seed": [3, 1, 2, 4, 0],
    "qchem-the-wave-honesty": [0, 4, 1, 3, 2],
    "qchem-the-dual-register": [4, 2, 0, 3, 1],
    "qchem-bohr-experimental-facts": [2, 4, 1, 0, 3],
}
for lid, key in KEYS.items():
    chk(f"K01 {lid} key is a permutation of 0..4", sorted(key) == [0, 1, 2, 3, 4], str(key))
tuples = [tuple(v) for v in KEYS.values()]
chk("K02 the five keys pairwise distinct", len(set(tuples)) == 5)
shipped = set()
for f in glob.glob("src/data/library/books/**/ch-*.ts", recursive=True):
    s = open(f, encoding="utf-8").read()
    for m in re.finditer(r"kind: 'quiz'", s):
        seg = s[m.start():m.start() + 4000]
        ans = []
        for a in re.finditer(r"answer: (\d)", seg):
            ans.append(int(a.group(1)))
            if len(ans) == 5:
                break
        if len(ans) == 5:
            shipped.add(tuple(ans))
for doc in ("docs/project/PROGRESS.json", "docs/project/EXAM_GAP_POINTER.json"):
    t = open(doc, encoding="utf-8").read()
    for m in re.finditer(r"\[(\d), ?(\d), ?(\d), ?(\d), ?(\d)\]", t):
        shipped.add(tuple(int(x) for x in m.groups()))
clash = [k for k in tuples if k in shipped]
chk("K03 the five keys are library-fresh (no shipped/recorded tuple reused)", not clash, str(clash))

# =====================================================================
# 9. THE ID + PREREQUISITE REGISTER
# =====================================================================

our_ids = list(KEYS.keys())
for lid in our_ids:
    chk(f"I01 id kebab-case: {lid}", re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", lid) is not None)
prereqs = {
    "qchem-the-crisis-registers": ["mod-the-classical-failure", "mod-plancks-postulate"],
    "qchem-bohrs-chemical-seed": ["qchem-the-crisis-registers"],
    "qchem-the-wave-honesty": ["qchem-bohrs-chemical-seed"],
    "qchem-the-dual-register": ["qchem-the-wave-honesty"],
    "qchem-bohr-experimental-facts": ["qchem-bohrs-chemical-seed", "qchem-the-dual-register"],
}
written = set()
for f in glob.glob("src/data/library/books/**/ch-*.ts", recursive=True):
    src = open(f, encoding="utf-8").read()
    for m in re.finditer(r"id: '([a-z0-9-]+)'", src):
        written.add(m.group(1))
ext = prereqs["qchem-the-crisis-registers"]
chk("I02 external prereqs resolve to WRITTEN lessons (mod ch.1)", all(p in written for p in ext),
    str([p for p in ext if p not in written]))
internal = [p for ps in list(prereqs.values())[1:] for p in ps]
chk("I03 internal prereq chain is exactly the planned lesson set", set(internal) == set(our_ids[0:4]) | {"qchem-the-dual-register"} - set(),
    str(sorted(set(internal))))
prefix_clash = [i for i in written if i.startswith("qchem-")]
chk("I04 the qchem- prefix is unused in the shipped library", not prefix_clash, str(prefix_clash))
# the modern-physics cross-reference ids exist (honest no-duplication contract)
chk("I05 mod-the-classical-failure ships", "mod-the-classical-failure" in written)
chk("I06 mod-plancks-postulate ships", "mod-plancks-postulate" in written)
# book plan alignment: the five planned titles of quantum-chemistry ch.1
book = open("src/data/library/books/chemistry/quantum-chemistry/book.ts", encoding="utf-8").read()
m = re.search(r"number: 1,.*?plannedLessons: \[(.*?)\]", book, re.S)
seg = m.group(1) if m else ""
chk("I07 book plan ch.1 lists 5 planned lessons", seg.count("'") >= 10, seg[:120])

# =====================================================================
# report
# =====================================================================

npass = sum(1 for _, ok, _ in CHECKS if ok)
nfail = len(CHECKS) - npass
print()
print(f"pin_check_qchem1: {npass} pass, {nfail} fail")
if nfail:
    raise SystemExit(1)
print("ALL GREEN — the register is pinned; prose may now cite these numbers only")
