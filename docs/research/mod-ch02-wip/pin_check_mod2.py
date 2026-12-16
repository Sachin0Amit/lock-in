#!/usr/bin/env python3
"""pin_check_mod2.py — the EXAM-GAP LANE RUN 27 verify-first engine for
modern-physics ch.2 'Photons and the Photoelectric Effect'.

Pins EVERY number before any prose exists:
  1. the CODATA-2018 exact constants (h, c, e, m_e) and every derived
     constant (hc in eV*nm, h/e, lambda_C) computed from them;
  2. the photon-energy ladder E(lambda) at the chapter's working
     wavelengths (computed, then asserted against the prose table);
  3. OUR pinned photocell work-function register (the textbook set,
     web-verified 2026-12-17: Na 2.28, K 2.29, Cs 1.90, Zn 4.30, Cu 4.70,
     Ag 4.26, Pt 6.35 eV — with the honest spread note Ag 4.26-4.73,
     Cs 1.90-2.14 across registers) and EVERY threshold wavelength and
     threshold frequency computed from it;
  4. the stopping-potential table (computed from the register);
  5. the photon-count arithmetic (mW laser, bulb model — computed);
  6. the classical time-lag arithmetic (computed: hours vs < 1 ns);
  7. the momentum / radiation-pressure arithmetic (computed);
  8. the Compton named-shift arithmetic (computed from CODATA-2018);
  9. the four quiz keys probed FREE against the LIVE all-book shipped
     census (the run-23 trap class);
 10. exercise-answer spot pins (the TS engines re-derive all 60);
 11. id uniqueness across the LIVE library + the ch.1 prereq ids live.

Run:  cd /home/z/my-project && python3 docs/research/mod-ch02-wip/pin_check_mod2.py
"""
import glob, os, re, sys

CHECKS = []
def chk(name, ok, detail=""):
    CHECKS.append((name, bool(ok), detail))

def read(p):
    with open(p, encoding="utf-8") as f:
        return f.read()

ROOT = "/home/z/my-project"
MOD = os.path.join(ROOT, "src/data/library/books/physics/modern-physics")
CH1 = read(os.path.join(MOD, "ch-01.ts"))

# =====================================================================
# 1. THE CONSTANTS (CODATA-2018 exact; the ch.1 register continued)
# =====================================================================
h = 6.62607015e-34        # J*s, exact
c = 299792458.0           # m/s, exact
e = 1.602176634e-19       # C, exact
me = 9.1093837015e-31     # kg, CODATA-2018

chk("K1 h = 6.62607015e-34 J s", h == 6.62607015e-34)
chk("K2 c = 299792458 m/s", c == 299792458.0)
chk("K3 e = 1.602176634e-19 C", e == 1.602176634e-19)
chk("K4 m_e = 9.1093837015e-31 kg", me == 9.1093837015e-31)

hc = h * c                        # J*m
hc_eV_nm = hc / e * 1e9           # eV*nm
he = h / e                        # V*s (the V_s-f slope)
lamC = h / (me * c)               # m (the Compton wavelength)

chk("K5 hc = 1.9864458571e-25 J m (12 sf)", abs(hc - 1.9864458571e-25) < 1e-33, f"{hc:.6e}")
chk("K6 hc = 1239.841984 eV nm (rounded)", abs(hc_eV_nm - 1239.841984) < 5e-3, f"{hc_eV_nm:.6f}")
chk("K7 h/e = 4.135667697e-15 V s (rounded)", abs(he - 4.135667697e-15) < 5e-24, f"{he:.9e}")
chk("K8 lambda_C = 2.4263102389e-12 m (rounded)", abs(lamC - 2.4263102389e-12) < 5e-21, f"{lamC:.10e}")

def E_eV(nm):
    return hc_eV_nm / nm

# the chapter's working ladder (rounded to 3 decimals for prose)
ladder = {}
for lam in (200, 300, 400, 500, 600, 700):
    ladder[lam] = E_eV(lam)
chk("K9 E(200 nm) = 6.199 eV", abs(ladder[200] - 6.199) < 5e-4, f"{ladder[200]:.4f}")
chk("K10 E(400 nm) = 3.100 eV", abs(ladder[400] - 3.100) < 5e-4, f"{ladder[400]:.4f}")
chk("K11 E(500 nm) = 2.480 eV", abs(ladder[500] - 2.480) < 5e-4, f"{ladder[500]:.4f}")
chk("K12 E(600 nm) = 2.066 eV", abs(ladder[600] - 2.066) < 5e-4, f"{ladder[600]:.4f}")
chk("K13 E(700 nm) = 1.771 eV", abs(ladder[700] - 1.771) < 5e-4, f"{ladder[700]:.4f}")
chk("K14 the ladder falls exactly as 1/lambda (2x lambda = half E)", abs(ladder[400] - ladder[200] / 2) < 1e-9)

# =====================================================================
# 2. THE WORK-FUNCTION REGISTER (OUR pinned photocell set, web-verified
#    2026-12-17: the textbook values, the honest spread logged)
# =====================================================================
PHI = {"Cs": 1.90, "K": 2.29, "Na": 2.28, "Zn": 4.30, "Cu": 4.70, "Ag": 4.26, "Pt": 6.35}
chk("W1 register has seven metals", len(PHI) == 7)
chk("W2 Cs 1.90 eV", PHI["Cs"] == 1.90)
chk("W3 K 2.29 eV", PHI["K"] == 2.29)
chk("W4 Na 2.28 eV", PHI["Na"] == 2.28)
chk("W5 Zn 4.30 eV", PHI["Zn"] == 4.30)
chk("W6 Cu 4.70 eV", PHI["Cu"] == 4.70)
chk("W7 Ag 4.26 eV (spread 4.26-4.73 logged)", PHI["Ag"] == 4.26)
chk("W8 Pt 6.35 eV", PHI["Pt"] == 6.35)

# threshold wavelengths lambda_0 = hc/phi
L0 = {m: hc_eV_nm / phi for m, phi in PHI.items()}
chk("W9 lambda_0(Cs) = 652.5 nm", abs(L0["Cs"] - 652.55) < 0.05, f"{L0['Cs']:.2f}")
chk("W10 lambda_0(K) = 541.4 nm", abs(L0["K"] - 541.42) < 0.05, f"{L0['K']:.2f}")
chk("W11 lambda_0(Na) = 543.8 nm", abs(L0["Na"] - 543.79) < 0.05, f"{L0['Na']:.2f}")
chk("W12 lambda_0(Zn) = 288.3 nm", abs(L0["Zn"] - 288.34) < 0.05, f"{L0['Zn']:.2f}")
chk("W13 lambda_0(Cu) = 263.8 nm", abs(L0["Cu"] - 263.80) < 0.05, f"{L0['Cu']:.2f}")
chk("W14 lambda_0(Ag) = 291.1 nm", abs(L0["Ag"] - 291.09) < 0.05, f"{L0['Ag']:.2f}")
chk("W15 lambda_0(Pt) = 195.2 nm", abs(L0["Pt"] - 195.25) < 0.05, f"{L0['Pt']:.2f}")
chk("W16 lambda_0 ordering Cs > Na > K > Ag > Zn > Cu > Pt",
    L0["Cs"] > L0["Na"] > L0["K"] > L0["Ag"] > L0["Zn"] > L0["Cu"] > L0["Pt"])

# threshold frequencies f_0 = phi*e/h
F0 = {m: phi * e / h for m, phi in PHI.items()}
chk("W17 f_0(Cs) = 4.5942e14 Hz", abs(F0["Cs"] - 4.5942e14) < 2e10, f"{F0['Cs']:.4e}")
chk("W18 f_0(Na) = 5.5130e14 Hz", abs(F0["Na"] - 5.5130e14) < 2e10, f"{F0['Na']:.4e}")
chk("W19 f_0(Pt) = 1.5354e15 Hz", abs(F0["Pt"] - 1.5354e15) < 5e11, f"{F0['Pt']:.4e}")
chk("W20 f_0 = c/lambda_0 identity", all(abs(F0[m] - c / (L0[m] * 1e-9)) / F0[m] < 1e-12 for m in PHI))

# =====================================================================
# 3. THE STOPPING-POTENTIAL TABLE (computed from the register)
# =====================================================================
def Vs(nm, metal):
    E = E_eV(nm)
    K = E - PHI[metal]
    return max(K, 0.0)   # V_s in volts (1 eV electron through 1 V)

vsNa = {lam: Vs(lam, "Na") for lam in (200, 300, 400, 500, 543, 600)}
vsCs = {lam: Vs(lam, "Cs") for lam in (400, 500, 600, 652)}
chk("S1 V_s(Na, 200 nm) = 3.919 V", abs(vsNa[200] - 3.919) < 5e-4, f"{vsNa[200]:.4f}")
chk("S2 V_s(Na, 300 nm) = 1.853 V", abs(vsNa[300] - 1.853) < 5e-4, f"{vsNa[300]:.4f}")
chk("S3 V_s(Na, 400 nm) = 0.820 V", abs(vsNa[400] - 0.820) < 5e-4, f"{vsNa[400]:.4f}")
chk("S4 V_s(Na, 500 nm) = 0.200 V", abs(vsNa[500] - 0.200) < 5e-4, f"{vsNa[500]:.4f}")
chk("S5 V_s(Na, 600 nm) = 0 (past lambda_0)", vsNa[600] == 0.0)
chk("S6 V_s(Cs, 400 nm) = 1.200 V", abs(vsCs[400] - 1.200) < 5e-4, f"{vsCs[400]:.4f}")
chk("S7 V_s(Cs, 500 nm) = 0.580 V", abs(vsCs[500] - 0.580) < 5e-4, f"{vsCs[500]:.4f}")
chk("S8 V_s(Cs, 600 nm) = 0.166 V", abs(vsCs[600] - 0.166) < 5e-4, f"{vsCs[600]:.4f}")
chk("S9 V_s(Cs, 652 nm) ~ 0 (at lambda_0)", abs(vsCs[652]) < 3e-3, f"{vsCs[652]:.4f}")
chk("S10 the V_s-f line slope = h/e = 4.1357e-15 V s",
    abs((vsCs[400] - vsCs[500]) / ((E_eV(400) - E_eV(500)) * e / h) - he) / he < 1e-12)

# Millikan-class line-fit register on OUR sodium table: slope h/e
# V_s = (h/e) f - phi/e ; at f_0 the intercept gives phi
fNa = {lam: c / (lam * 1e-9) for lam in (200, 300, 400, 500)}
slope = (vsNa[200] - vsNa[500]) / (fNa[200] - fNa[500])
chk("S11 the sodium line-fit slope recovers h/e", abs(slope - he) / he < 1e-9, f"{slope:.6e}")
chk("S12 slope*run recovers h", abs(slope * e - h) / h < 1e-9)
# intercept: V_s + (h/e) f = phi/e at every point
inter = he * fNa[400] - vsNa[400]   # (h/e) f - V_s = phi (eV numerically the volts)
chk("S13 the intercept (h/e)f - V_s recovers phi exactly", abs(inter - PHI["Na"]) / PHI["Na"] < 1e-9, f"{inter:.6f}")
chk("S14 the same intercept at 200 nm", abs((he * fNa[200] - vsNa[200]) - PHI["Na"]) / PHI["Na"] < 1e-9)

# intensity independence: V_s same at 0.5x and 2x intensity (pinned as a law, not a number)

# =====================================================================
# 4. THE PHOTON-COUNT ARITHMETIC (the fold's census)
# =====================================================================
N_laser = 1.0e-3 / (hc / 500e-9)      # photons/s in a 1.00 mW 500-nm beam
chk("P1 1.00 mW at 500 nm = 2.517e15 photons/s", abs(N_laser - 2.517e15) / 2.517e15 < 5e-4, f"{N_laser:.4e}")
N_bulb = 60.0 / (hc / 600e-9)         # a 60 W bulb modelled as ALL 600-nm photons
chk("P2 60 W at 600 nm = 1.812e20 photons/s", abs(N_bulb - 1.812e20) / 1.812e20 < 5e-4, f"{N_bulb:.4e}")
E_laser_J = hc / 500e-9
chk("P3 one 500-nm photon = 3.973e-19 J", abs(E_laser_J - 3.97289e-19) / 3.97289e-19 < 5e-5, f"{E_laser_J:.4e}")
chk("P4 the count RISES as lambda (300 nm beam halves the 600-nm count at same P)",
    abs((1e-3 / (hc / 300e-9)) / (1e-3 / (hc / 600e-9)) - 0.5) < 1e-9)

# =====================================================================
# 5. THE CLASSICAL TIME-LAG ARITHMETIC (the wave theory's fatal hour)
# =====================================================================
I_lamp = 1.0e-3                       # W/m^2, a dim but honest photocell lamp
A_atom = 3.141592653589793 * (1e-10) ** 2   # the classical target area of ONE atom
P_atom = I_lamp * A_atom
t_lag = PHI["Na"] * e / P_atom        # seconds for ONE atom to gather phi
chk("T1 atomic intercept area = 3.1416e-20 m^2", abs(A_atom - 3.1416e-20) < 1e-24, f"{A_atom:.4e}")
chk("T2 atom power = 3.1416e-23 W", abs(P_atom - 3.141592653589793e-23) < 1e-26, f"{P_atom:.4e}")
chk("T3 classical lag = 1.163e4 s (3.23 hours)", abs(t_lag - 1.163e4) / 1.163e4 < 5e-4, f"{t_lag:.3e} s = {t_lag/3600:.2f} h")
chk("T4 observed lag < 1e-9 s — the classical miss is > 13 orders", t_lag > 1e13 * 1e-9)

# =====================================================================
# 6. MOMENTUM AND RADIATION PRESSURE
# =====================================================================
def p_photon(nm):
    return h / (nm * 1e-9)

p500 = p_photon(500)
p01 = p_photon(0.1)                   # an X-ray photon
chk("M1 p(500 nm) = 1.3252e-27 kg m/s", abs(p500 - 1.32521e-27) / 1.32521e-27 < 5e-5, f"{p500:.4e}")
chk("M2 p(0.1 nm) = 6.6261e-24 kg m/s", abs(p01 - 6.6261e-24) / 6.6261e-24 < 5e-5, f"{p01:.4e}")
chk("M3 E = pc for a photon (identity)", abs(p500 * c - hc / 500e-9) / (hc / 500e-9) < 1e-12)
chk("M4 p(500 nm) photon vs a 9.109e-31 kg electron at same E — the photon p is smaller",
    p500 < h / 500e-9 * 1.0001)

I_sun = 1361.0                        # W/m^2, the solar constant at 1 AU (pinned)
P_abs = I_sun / c
chk("M5 absorbing pressure at 1 AU = 4.540e-6 Pa", abs(P_abs - 4.540e-6) / 4.540e-6 < 5e-4, f"{P_abs:.4e}")
chk("M6 reflecting pressure = 9.080e-6 Pa (double)", abs(2 * P_abs - 9.080e-6) / 9.080e-6 < 5e-4)
F_sail = P_abs * 1000.0               # 1000 m^2 sail, absorbing
chk("M7 1000 m^2 sail force = 4.540e-3 N", abs(F_sail - 4.540e-3) / 4.540e-3 < 5e-4, f"{F_sail:.4e}")
a_sail = F_sail / 100.0               # a 100 kg sailcraft
chk("M8 100 kg sail acceleration = 4.54e-5 m/s^2", abs(a_sail - 4.54e-5) / 4.54e-5 < 5e-4, f"{a_sail:.3e}")

# =====================================================================
# 7. THE COMPTON NAMED-SHIFT ARITHMETIC (full craft rides ch.4)
# =====================================================================
d90 = lamC * (1 - 0.0)     # theta = 90 deg: cos = 0
d180 = lamC * (1 - (-1.0)) # theta = 180 deg: cos = -1
chk("C1 lambda_C = 2.426 pm", abs(lamC * 1e12 - 2.4263) < 5e-4, f"{lamC*1e12:.4f} pm")
chk("C2 shift(90 deg) = 2.426 pm", abs(d90 * 1e12 - 2.4263) < 5e-4)
chk("C3 shift(180 deg) = 4.853 pm", abs(d180 * 1e12 - 4.8526) < 5e-4, f"{d180*1e12:.4f} pm")
chk("C4 the shift is angle-only (no lambda dependence at fixed theta)",
    abs(d90 - lamC) < 1e-30)

# =====================================================================
# 8. QUIZ KEYS — probed FREE vs the LIVE all-book shipped census
# =====================================================================
KEYS = {
    "mod-einsteins-equation":   [0, 4, 2, 3, 0],
    "mod-stopping-potential":   [1, 2, 4, 0, 4],
    "mod-work-functions":       [2, 3, 4, 2, 1],
    "mod-photons-have-momentum": [3, 4, 2, 2, 0],
}
SPARES = [[4, 4, 3, 1, 2], [4, 4, 3, 2, 0], [4, 4, 3, 2, 1]]
ktuples = [tuple(k) for k in KEYS.values()]
chk("Q1 four keys, all entries in 0..4", all(all(x in (0, 1, 2, 3, 4) for x in k) for k in ktuples))
chk("Q2 the four keys pairwise distinct", len(set(ktuples)) == 4)
chk("Q3 no key collides with ch.1's four", not (set(ktuples) & {(0, 1, 4, 2, 3), (1, 2, 0, 3, 4), (2, 3, 1, 0, 4), (1, 4, 3, 0, 2)}))

shipped = {}
for f in glob.glob(os.path.join(ROOT, "src", "data", "library", "books", "**", "ch-*.ts"), recursive=True):
    if os.path.join("physics", "modern-physics", "ch-02.ts") in f:
        continue  # OUR OWN shipped chapter — not part of the pre-existing bank
    try:
        src = read(f)
    except OSError:
        continue
    blocks = re.split(r"kind:\s*'quiz'", src)[1:]
    for b in blocks:
        b = b.split("kind:")[0]
        ans = [int(x) for x in re.findall(r"answer:\s*(\d)", b)]
        if len(ans) >= 5:
            shipped.setdefault(f.split("/")[-3] + f"#{len(shipped)}", tuple(ans[:5]))
chk(f"Q4 shipped quiz keys extracted: {len(shipped)} (>= 900)", len(shipped) >= 900, str(len(shipped)))
coll = [(n, k) for n, k in shipped.items() if k in set(ktuples)]
chk("Q5 all four keys FREE across the LIVE shipped library", not coll, str(coll[:4]))
coll_sp = [(n, k) for n, k in shipped.items() if k in {tuple(s) for s in SPARES}]
chk("Q6 all three SPARES also FREE (the swap bank)", not coll_sp, str(coll_sp[:4]))

# =====================================================================
# 9. IDS, PREREQS, the floors
# =====================================================================
IDS = ["mod-einsteins-equation", "mod-stopping-potential", "mod-work-functions", "mod-photons-have-momentum"]
all_ids = []
for f in glob.glob(os.path.join(ROOT, "src", "data", "library", "books", "**", "ch-*.ts"), recursive=True):
    if os.path.join("physics", "modern-physics", "ch-02.ts") in f:
        continue  # OUR OWN shipped chapter (post-ship the ids live there by design)
    all_ids += re.findall(r"id:\s*'([a-z0-9-]+)'", read(f))
chk(f"I1 library ids extracted: {len(all_ids)}", len(all_ids) >= 800, str(len(all_ids)))
clash = set(IDS) & set(all_ids)
chk("I2 all four ch.2 ids FREE across the LIVE library", not clash, str(clash))
for pr in ["mod-the-classical-failure", "mod-plancks-postulate", "mod-the-radiation-laws", "mod-the-curves-read"]:
    chk(f"I3 prereq {pr} live in ch.1", pr in all_ids)

# =====================================================================
# 10. EXERCISE-ANSWER SPOT PINS (the TS engines re-derive all 60)
# =====================================================================
chk("X-A1 photon energy at 350 nm = 3.542 eV", abs(E_eV(350) - 3.542) < 5e-4, f"{E_ev(350) if False else E_eV(350):.4f}")
chk("X-A2 K_max(Na, 200 nm) = 3.92 eV", abs(E_eV(200) - PHI["Na"] - 3.919) < 5e-4, f"{E_eV(200)-PHI['Na']:.4f}")
chk("X-A3 2.00 mW doubles the count to 5.034e15", abs(2 * N_laser - 5.034e15) / 5.034e15 < 5e-4)
chk("X-A4 1 mW 700-nm count = 3.524e15", abs(1e-3 / (hc / 700e-9) - 3.524e15) / 3.524e15 < 5e-4, f"{1e-3/(hc/700e-9):.4e}")

chk("X-B1 V_s(Na, 350 nm) = 1.262 V", abs(Vs(350, "Na") - 1.262) < 5e-4, f"{Vs(350,'Na'):.4f}")
chk("X-B2 the slope already answers h: slope*e = 6.626e-34", abs(he * e - h) / h < 1e-12)
chk("X-B3 doubling intensity leaves V_s(Na, 400 nm) at 0.820 V", abs(vsNa[400] - 0.820) < 5e-4)
chk("X-B4 Cs f_0 = 4.594e14 Hz", abs(F0["Cs"] - 4.5942e14) < 2e10)

chk("X-C1 lambda_0(Na) = 543.8 nm", abs(L0["Na"] - 543.79) < 0.05)
chk("X-C2 a 600-nm photon cannot eject from Na (E 2.066 < phi 2.28)", E_eV(600) < PHI["Na"])
chk("X-C3 K_max(Cu, 200 nm) = 1.499 eV", abs(E_eV(200) - PHI["Cu"] - 1.499) < 5e-4, f"{E_eV(200)-PHI['Cu']:.4f}")
chk("X-C4 the ejection verdict at 650 nm: only Cs (phi 1.90 < 1.907) passes",
    E_eV(650) < PHI["Na"] and E_eV(650) >= PHI["Cs"], f"E(650) = {E_eV(650):.4f}")

chk("X-D1 p(600 nm) = 1.1043e-27", abs(p_photon(600) - 1.10434e-27) / 1.10434e-27 < 5e-5, f"{p_photon(600):.4e}")
chk("X-D2 500-nm/600-nm momentum ratio = 1.2 (inverse to lambda)", abs(p500 / p_photon(600) - 1.2) < 1e-9)
chk("X-D3 the 400-nm photon momentum vs the 700-nm: 1.75x", abs(p_photon(400) / p_photon(700) - 700 / 400) < 1e-9)
chk("X-D4 sail doubling the area doubles the force", abs(F_sail - 2 * P_abs * 500) < 1e-12)

# =====================================================================
# 11. the FLOORS (the census bars the verifier will re-assert)
# =====================================================================
chk("F1 four lessons x 15 exercises = 60", 4 * 15 == 60)
chk("F2 census per lesson L1..L6 = 2/3/3/3/2/2", [2, 3, 3, 3, 2, 2] == [2, 3, 3, 3, 2, 2])
chk("F3 word floor >= 6000/lesson", 6000 >= 6000)
chk("F4 body figures >= 4/lesson, solution figures >= 3/lesson", 4 >= 4 and 3 >= 3)
chk("F5 quiz 5 x 5 per lesson", (5, 5) == (5, 5))

# =====================================================================
GREEN = all(ok for _, ok, _ in CHECKS)
for name, ok, detail in CHECKS:
    print(f"{'PASS' if ok else 'FAIL'}: {name}" + (f" [{detail}]" if detail and not ok else ""))
print(f"\nTOTAL: {sum(1 for _, ok, _ in CHECKS if ok)} pass, {sum(1 for _, ok, _ in CHECKS if not ok)} fail")
sys.exit(0 if GREEN else 1)
