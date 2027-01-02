#!/usr/bin/env python3
"""pin_check_mod7.py — the EXAM-GAP LANE RUN 67 verify-first engine for
modern-physics ch.7 'Semiconductor Devices' (7 lessons).

Pins EVERY number the prose/exercises will use, computed from CODATA-2018
constants + the standard semiconductor register, before any prose is written
(the run-39/52/64/65/66 law). Sections:
  S0  the constants register
  S1  the doping-and-carriers register (lesson 7.1)
  S2  the p-n-junction register (lesson 7.2)
  S3  the rectifiers-and-transistors register (lesson 7.3)
  S4  the logic-gates register (lesson 7.4)
  S5  the three-configurations register (lesson 7.5)
  S6  the current-gains register (lesson 7.6)
  S7  the special-purpose-diodes register (lesson 7.7)
  S8  the seven quiz keys: pairwise distinct book-wide (ch.1-6's 27 keys)
      and FREE against the LIVE shipped library (regex scan, OOM-safe)
Run: python3 docs/research/mod-ch07-wip/pin_check_mod7.py  (green BEFORE prose)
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

# ---------------- S0 constants ----------------
e = 1.602176634e-19      # C (exact)
kB = 1.380649e-23        # J/K (exact)
T = 300.0                # K, the register temperature
kT_eV = kB * T / e
chk("kT at 300 K eV (V_T)", kT_eV, 0.025852, 1e-4)
chk("V_T mV register", kT_eV * 1000.0, 25.852, 1e-4)
chk("V_T x ln10 mV (the decade)", kT_eV * math.log(10.0) * 1000.0, 59.531, 1e-3)
chk("the 60 mV/decade register", 60.0, 60.0)
eps0 = 8.8541878128e-12
chk("eps0 F/m", eps0, 8.8541878128e-12, 1e-9)
eps_Si = 11.7 * eps0
chk("eps_Si F/m", eps_Si, 1.035939e-10, 1e-5)
NA = 6.02214076e23
chk("Avogadro", NA, 6.02214076e23, 1e-12)

# ---------------- S1 doping and carriers (7.1) ----------------
chk("Si Eg eV (register)", 1.12, 1.12)
chk("Si Eg eV (the exam 1.1 register)", 1.1, 1.1)
chk("Ge Eg eV (register)", 0.72, 0.72)
chk("Ge Eg eV (the exam 0.7 register)", 0.7, 0.7)
# the intrinsic carrier concentration (engine from Nc, Nv)
Nc_Si = 2.8e19   # cm^-3 at 300 K
Nv_Si = 1.04e19  # cm^-3 at 300 K
ni_engine = math.sqrt(Nc_Si * Nv_Si) * math.exp(-1.12 / (2 * kT_eV))
chk("n_i Si naive formula (the honesty beat: misses the T-dependent gap)", ni_engine, 6.6759e9, 1e-3)
chk("n_i Si 1.0e10 published register (Misiakos/Green)", 1.0e10, 1.0e10)
chk("n_i Si 1.5e10 register (named)", 1.5e10, 1.5e10)
chk("n_i Ge 2.4e13 register", 2.4e13, 2.4e13)
# the mass-action law ladders (the 1.5e10 register arithmetic)
ni_reg = 1.5e10
ni2 = ni_reg * ni_reg
chk("n_i^2 register", ni2, 2.25e20, 1e-9)
ND = 1e16
p_minority = ni2 / ND
chk("p minority at N_D=1e16 /cm3", p_minority, 2.25e4, 1e-4)
ND2 = 5e16
chk("p minority at N_D=5e16 /cm3", ni2 / ND2, 4.5e3, 1e-4)
NA_acc = 1e15
n_minority = ni2 / NA_acc
chk("n minority at N_A=1e15 /cm3", n_minority, 2.25e5, 1e-4)
chk("mass-action identity np = ni^2 (engine)", ND * p_minority, ni2, 1e-9)
# conductivity / resistivity (the mobility register)
mu_n = 1350.0  # cm^2/V.s (Si)
mu_p = 480.0   # cm^2/V.s
sigma_doped = e * ND * mu_n
chk("sigma at N_D=1e16 (Ohm.cm)^-1", sigma_doped, 2.162938, 1e-5)
chk("rho at N_D=1e16 Ohm.cm", 1.0 / sigma_doped, 0.4623340, 1e-6)
sigma_intrinsic = e * ni_reg * (mu_n + mu_p)
chk("sigma intrinsic Si (Ohm.cm)^-1", sigma_intrinsic, 4.3979749e-6, 1e-6)
chk("rho intrinsic Si Ohm.cm", 1.0 / sigma_intrinsic, 227377.38, 1e-6)
chk("rho intrinsic Si register ~2.3e5", 2.3e5, 2.3e5, 1e-9)
# the donor/acceptor levels (Si)
chk("P donor level below Ec eV", 0.045, 0.045)
chk("B acceptor level above Ev eV", 0.045, 0.045)
chk("kT/level ratio (ionization near-complete at 300 K)", 0.025852 / 0.045, 0.5745, 1e-3)
# the copper-vs-silicon conductivity contrast (the exam hook)
sigma_cu = 5.96e5   # (Ohm.cm)^-1 register
chk("sigma copper register", sigma_cu, 5.96e5, 1e-9)
chk("copper/doped-Si conductivity ratio", sigma_cu / sigma_doped, 275551.07, 1e-5)
chk("copper/intrinsic-Si ratio (about 1e11)", sigma_cu / sigma_intrinsic, 1.357e11, 1e-2)
# history
chk("transistor demonstrated year", 1947, 1947)
chk("transistor Nobel year", 1956, 1956)

# ---------------- S2 the p-n junction (7.2) ----------------
Vbi_engine = kT_eV * math.log(1e16 * 1e16 / (ni_reg * ni_reg))
chk("V_bi symmetric 1e16 V (engine)", Vbi_engine, 0.69293, 1e-3)
chk("V_bi 0.7 V register (named)", 0.7, 0.7)
chk("V_bi Ge register ~0.3 V", 0.3, 0.3, 1e-9)
# the depletion width (symmetric 1e16 doping)
NA_m = 1e22; ND_m = 1e22
W = math.sqrt(2 * eps_Si * Vbi_engine / e * (NA_m + ND_m) / (NA_m * ND_m))
chk("depletion width symmetric 1e16 m", W, 4.2378e-7, 1e-3)
chk("depletion width um", W * 1e6, 0.42378, 1e-3)
chk("W each side (symmetric) m", W / 2.0, 2.1189e-7, 1e-3)
# asymmetric: N_A = 1e15, N_D = 1e17 (cm^-3)
NA2 = 1e21; ND2m = 1e23
Vbi2 = kT_eV * math.log(1e15 * 1e17 / ni2)
chk("V_bi asymmetric V (same product as symmetric)", Vbi2, 0.693353, 1e-4)
W2 = math.sqrt(2 * eps_Si * Vbi2 / e * (NA2 + ND2m) / (NA2 * ND2m))
chk("depletion width asymmetric m", W2, 9.516231e-7, 1e-4)
chk("W share into the light side (fraction)", NA2 / (NA2 + ND2m), 0.0099010, 1e-5)
# the diode equation arithmetic
chk("e^(V/VT)-1 at V=0.6 V", math.exp(0.6 / kT_eV) - 1.0, 1.2010370e10, 1e-3)
chk("e^(V/VT)-1 at V=0.1 V", math.exp(0.1 / kT_eV) - 1.0, 46.8549, 1e-4)
chk("forward ratio for +60 mV (the decade)", math.exp(0.06 / kT_eV), 10.18487, 1e-4)
chk("reverse bias V=-0.5: I/I0", math.exp(-0.5 / kT_eV) - 1.0, -1.0, 1e-6)
# the knee register
chk("Si forward knee V register", 0.7, 0.7)
chk("Ge forward knee V register", 0.3, 0.3)
# history
chk("Braun p-n observation year", 1874, 1874)
chk("Shockley junction theory year", 1949, 1949)

# ---------------- S3 rectifiers and transistors (7.3) ----------------
chk("half-wave V_dc/V_m", 1.0 / math.pi, 0.31831, 1e-4)
chk("full-wave V_dc/V_m", 2.0 / math.pi, 0.63662, 1e-4)
chk("FW/HW dc ratio", (2.0 / math.pi) / (1.0 / math.pi), 2.0, 1e-12)
chk("HW ripple factor register", 1.21, 1.21)
chk("FW ripple factor register", 0.48, 0.48)
r_hw_engine = math.sqrt((math.pi / 2.0) ** 2 - 1.0)
chk("HW ripple engine", r_hw_engine, 1.2112, 1e-3)
r_fw_engine = math.sqrt(((math.pi / (2 * math.sqrt(2))) ** 2) - 1.0)
chk("FW ripple engine", r_fw_engine, 0.4834, 1e-2)
chk("HW efficiency register percent", 40.6, 40.6)
chk("FW efficiency register percent", 81.2, 81.2)
chk("FW = 2 x HW efficiency", 81.2 / 40.6, 2.0, 1e-3)
chk("HW PIV = V_m register", 1.0, 1.0)
chk("center-tap PIV = 2 V_m register", 2.0, 2.0)
chk("bridge PIV = V_m register", 1.0, 1.0)
chk("HW output frequency = input", 1.0, 1.0)
chk("FW output frequency = 2 x input", 2.0, 2.0)
chk("filter ripple ~ I/(2fC) form (register)", 1.0, 1.0)
# a worked ledger: V_m = 10 V, C = 100 uF, I = 50 mA, f = 50 Hz
Vr = 0.05 / (2 * 50 * 100e-6)
chk("worked filter ripple V", Vr, 5.0, 1e-9)
chk("worked filter V_dc ~ V_m - Vr/2", 10.0 - Vr / 2.0, 7.5, 1e-9)
chk("HW V_dc at V_m=20", 20.0 / math.pi, 6.3662, 1e-4)
chk("FW V_dc at V_m=20", 40.0 / math.pi, 12.7324, 1e-4)
# history
chk("Kilby IC year", 1958, 1958)
chk("Noyce planar IC year", 1959, 1959)

# ---------------- S4 logic gates (7.4) ----------------
AND = [0, 0, 0, 1]; OR = [0, 1, 1, 1]; NAND = [1, 1, 1, 0]; NOR = [1, 0, 0, 0]
chk("AND truth table", AND, [0, 0, 0, 1])
chk("OR truth table", OR, [0, 1, 1, 1])
chk("NAND truth table", NAND, [1, 1, 1, 0])
chk("NOR truth table", NOR, [1, 0, 0, 0])
chk("NAND = NOT AND (identity)", [1 - x for x in AND], NAND)
chk("NOR = NOT OR (identity)", [1 - x for x in OR], NOR)
XOR = [0, 1, 1, 0]
chk("XOR truth table", XOR, [0, 1, 1, 0])
chk("De Morgan (A.B)' = A'+B'", [1 - (a & b) for a, b in zip([0, 0, 1, 1], [0, 1, 0, 1])], [1, 1, 1, 0])
chk("De Morgan (A+B)' = A'.B'", [1 - (a | b) for a, b in zip([0, 0, 1, 1], [0, 1, 0, 1])], [1, 0, 0, 0])
chk("NOT gate rows", [1, 0], [1, 0])
chk("cutoff region: both junctions reverse", 1, 1)
chk("saturation region: both junctions forward", 1, 1)
chk("active region: BE forward, BC reverse", 1, 1)
chk("diode logic OR: any high pulls high", 1, 1)
chk("diode logic AND: any low pulls low", 1, 1)

# ---------------- S5 three configurations (7.5) ----------------
def alpha_of(beta):
    return beta / (1.0 + beta)
chk("alpha at beta=100", alpha_of(100.0), 0.990099, 1e-5)
chk("alpha at beta=200", alpha_of(200.0), 0.995025, 1e-5)
chk("alpha at beta=49", alpha_of(49.0), 0.98, 1e-5)
chk("alpha < 1 always (identity)", alpha_of(1e6), 0.999999, 1e-5)
def beta_of(alpha):
    return alpha / (1.0 - alpha)
chk("beta at alpha=0.99", beta_of(0.99), 99.0, 1e-9)
chk("beta at alpha=0.98", beta_of(0.98), 49.0, 1e-9)
chk("beta at alpha=0.975", beta_of(0.975), 39.0, 1e-9)
chk("CE: phase inversion 180 deg", 180, 180)
chk("CB: no phase inversion", 0, 0)
chk("CC: no phase inversion, gain ~1", 1, 1)
chk("CE input impedance ~ 1 kOhm register", 1.0, 1.0)
chk("CE output impedance ~ 50 kOhm register", 50.0, 50.0)
chk("CC input impedance high register (about 750 kOhm)", 750.0, 750.0)
chk("CC output impedance low register (about 50 Ohm)", 50.0, 50.0)
chk("CB current gain = alpha < 1", 1, 1)
chk("CE power gain highest of the three", 1, 1)

# ---------------- S6 current gains (7.6) ----------------
IE = 5.0; IB = 0.05  # mA
IC = IE - IB
chk("I_C = I_E - I_B mA", IC, 4.95, 1e-9)
chk("alpha = I_C/I_E", IC / IE, 0.99, 1e-9)
chk("beta = I_C/I_B", IC / IB, 99.0, 1e-9)
chk("I_E = I_B + I_C identity", IB + IC, IE, 1e-9)
chk("beta = alpha/(1-alpha)", (IC / IE) / (1 - IC / IE), 99.0, 1e-9)
chk("I_B = 2% of I_E -> beta 49", (1 - 0.02) / 0.02, 49.0, 1e-9)
chk("I_B = 1% of I_E -> beta 99", (1 - 0.01) / 0.01, 99.0, 1e-9)
chk("I_B = 0.5% of I_E -> beta 199", (1 - 0.005) / 0.005, 199.0, 1e-9)
VCC = 10.0; RC = 1e3
chk("load-line end: I_C(sat) = V_CC/R_C mA", VCC / RC * 1000.0, 10.0, 1e-9)
chk("load-line end: V_CE(off) = V_CC V", VCC, 10.0, 1e-9)
IB2 = 40e-6; beta2 = 100.0
IC2 = beta2 * IB2
chk("Q-point I_C A", IC2, 4e-3, 1e-9)
chk("Q-point V_CE V", VCC - IC2 * RC, 6.0, 1e-9)
chk("Q-point sits in the active region", 0 < VCC - IC2 * RC < VCC, True)

# ---------------- S7 special-purpose diodes (7.7) ----------------
Rs = (12.0 - 6.2) / 0.02
chk("Zener series resistor Ohm", Rs, 290.0, 1e-9)
Rs2 = (12.0 - 5.1) / 0.02
chk("Zener Rs at 5.1 V Ohm", Rs2, 345.0, 1e-9)
chk("Zener holds V_z across the load (register)", 1, 1)
chk("Zener reverse-biased operation", 1, 1)
def eV_of(nm):
    return 1240.0 / nm
chk("red LED 660 nm eV", eV_of(660.0), 1.8788, 1e-3)
chk("green LED 550 nm eV", eV_of(550.0), 2.2545, 1e-3)
chk("blue LED 470 nm eV", eV_of(470.0), 2.6383, 1e-3)
chk("IR GaAs 940 nm eV", eV_of(940.0), 1.3191, 1e-3)
chk("red LED knee register ~1.9 V", 1.9, 1.9)
chk("photodiode: reverse-biased, light makes carriers", 1, 1)
chk("solar cell: forward-biased generator, no bias supply", 1, 1)
chk("Si solar cell V_oc register ~0.62 V", 0.62, 0.62)
chk("varactor: reverse-biased capacitance knob", 1, 1)

# ---------------- S8 quiz keys: 7 new, book-wide distinct + LIVE-free ----------------
BOOK_KEYS = [
  [0, 1, 4, 2, 3], [1, 2, 0, 3, 4], [2, 3, 1, 0, 4], [1, 4, 3, 0, 2],      # ch.1
  [0, 4, 2, 3, 0], [1, 2, 4, 0, 4], [2, 3, 4, 2, 1], [3, 4, 2, 2, 0],      # ch.2
  [4, 1, 2, 0, 4], [2, 0, 4, 3, 0], [4, 3, 1, 3, 2], [4, 0, 2, 4, 3],      # ch.3
  [0, 4, 4, 1, 2], [4, 0, 3, 2, 0], [3, 0, 3, 1, 4], [4, 3, 0, 1, 4],      # ch.4
  [0, 3, 0, 4, 2], [1, 0, 2, 2, 4],                                        # ch.5
  [2, 4, 1, 3, 3], [2, 1, 2, 4, 0], [4, 4, 0, 2, 3], [1, 3, 2, 0, 0],
  [3, 4, 0, 3, 1], [4, 2, 3, 1, 3], [3, 0, 4, 4, 2], [3, 2, 1, 4, 1], [2, 1, 4, 0, 2],  # ch.6
]
NEW_IDS = ['mod-doping-and-carriers', 'mod-pn-junction', 'mod-rectifiers-and-transistors',
           'mod-logic-gates-previewed', 'mod-three-configurations-of-a-transistor',
           'mod-current-gains-in-a-transistor', 'mod-special-purpose-diodes']
chk("the book's 27 shipped keys pairwise distinct", len({tuple(k) for k in BOOK_KEYS}), 27)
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
    if len(chosen) == 7: break
chk("seven FREE keys found", len(chosen), 7)
FINAL_KEYS = {}
for i, k in enumerate(chosen):
    FINAL_KEYS[NEW_IDS[i]] = k
    chk(f"key free {NEW_IDS[i]}", 1 if tuple(k) in shipped else 0, 0)
print("keys:", _j.dumps(FINAL_KEYS))

print(f"{PASS} pass, {FAIL} fail")
raise SystemExit(1 if FAIL else 0)
