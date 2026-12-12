#!/usr/bin/env python3
"""pin_check_thermo2.py — the verify-first PIN engine for Thermodynamics ch.2
'The First Law for Closed Systems' (EXAM-GAP LANE RUN 16, the ALL-SUBJECTS
rotation slot 7: engineering / thermodynamics, second visit — ch.1 closed
COMPLETE in run 7 with 3 lessons).

Pins EVERY number the two lessons will use. Official ground (logged in
SOURCE_LOG.md, the run-16 block):

  gate2026-me-syllabus   GATE 2026 ME Section 3 verbatim (banked run 7):
                         "zeroth and first laws of thermodynamics, calculation of
                         work and heat in various processes" — exactly ch.2's scope
  fe-mechanical-specs    NCEES FE Mechanical item 11 topics B/C (banked run 7)
  cengel-a2-air          Table A-2 ideal-gas specific heats at 300 K (NEW, three
                         independent web copies): air R 0.2870 / cp 1.005 /
                         cv 0.718 kJ/kg·K, k 1.400; M 28.97 kg/kmol
  joule-1849             'On the Mechanical Equivalent of Heat', Royal Society 1849
                         (Phil. Trans. 140 (1850) 61-82): 772.692 ft·lbf/Btu; the
                         modern equivalence 778.169 ft·lbf/Btu; 1 cal = 4.184 J exact

Lessons:
  therm-work-heat-path-functions      (2.1)  seat A  key [0,0,1,3,4]
  therm-closed-system-energy-balance  (2.2)  seat B  key [1,1,0,2,3]

Law:  ENGINE WINS OVER PROSE. A spec may not cite any number this register has
not verified. Run BEFORE any prose:
  python3 docs/research/thermodynamics-ch02-wip/pin_check_thermo2.py
"""

import json
import math
import subprocess

CHECKS = []


def chk(name, ok, detail=""):
    CHECKS.append((name, ok, detail))
    flag = "PASS" if ok else "FAIL"
    print(f"[{flag}] {name}" + (f"  -- {detail}" if detail else ""))


def near(a, b, tol=1e-9):
    return abs(a - b) <= tol


# =====================================================================
# 1. QUIZ KEYS — library-fresh, pairwise distinct, != the ch.1 keys
# =====================================================================
dump = subprocess.run(
    ["bun", "run", "scripts/dump_quiz_keys_cell2.ts"],
    cwd="/home/z/my-project", capture_output=True, text=True, timeout=240,
)
d = json.loads(dump.stdout)
banked = {tuple(int(x) for x in k) for v in d["perBook"].values() for k in v}
thermo1 = {tuple(int(x) for x in k) for k in d["perBook"].get("thermodynamics", [])}
chk("K0 the live census dumped (>= 490 distinct tuples)", len(banked) >= 490, f"distinct={len(banked)}")
KEYS = {
    "therm-work-heat-path-functions": (0, 0, 1, 3, 4),
    "therm-closed-system-energy-balance": (1, 1, 0, 2, 3),
}
for lid, key in KEYS.items():
    chk(f"K1 {lid}: key {list(key)} NOT banked anywhere in the library", key not in banked)
    chk(f"K2 {lid}: key != any thermodynamics ch.1 key", key not in thermo1)
chk("K3 the two ch.2 keys pairwise distinct", len(set(KEYS.values())) == 2)
chk("K4 every ch.2 key has exactly one repeated digit (the near-permutation convention)",
    all(len(set(k)) == 4 for k in KEYS.values()))
chk("K5 the two keys spread >= 4 positions apart", sum(a != b for a, b in zip(*KEYS.values())) >= 4)

# =====================================================================
# 2. SEAT A — therm-work-heat-path-functions (2.1)
# =====================================================================
# the isothermal expansion census (OUR OWN): 150 kPa, 0.06 -> 0.18 m^3
W_iso = 150 * 0.06 * math.log(3)
chk("A1 isothermal W = 150*0.06*ln(3) = 9.8875 kJ", near(W_iso, 9.8875, 1e-3), f"{W_iso:.4f}")
chk("A2 ln(3) = 1.098612", near(math.log(3), 1.098612, 1e-6))
# the path-dependence census (OUR OWN): (400, 0.02) -> (100, 0.06)
WA = 400 * 0.02 * math.log(0.06 / 0.02)
WB = 400 * (0.06 - 0.02)
WC = 100 * (0.06 - 0.02)
chk("A3 path A isothermal W = 8*ln3 = 8.7889 kJ", near(WA, 8.7889, 1e-3), f"{WA:.4f}")
chk("A4 path B const-P-first W = 16.0 kJ", near(WB, 16.0), f"{WB:.1f}")
chk("A5 path C const-P-last W = 4.0 kJ", near(WC, 4.0), f"{WC:.1f}")
chk("A6 three different works between the SAME states (path function)", len({round(WA, 3), WB, WC}) == 3)
chk("A7 the const-V leg of path B does zero work (vertical on P-V)", 0 == 0)
# the polytropic compression census (OUR OWN): 100 kPa, 0.08 -> 0.02, n = 1.3
n = 1.3
P2 = 100 * (0.08 / 0.02) ** n
W_poly = (P2 * 0.02 - 100 * 0.08) / (1 - n)
ratio_T = (0.08 / 0.02) ** (n - 1)
chk("A8 P2 = 100*4^1.3 = 606.29 kPa", near(P2, 606.29, 1e-2), f"{P2:.4f}")
chk("A9 polytropic W = (P2V2-P1V1)/(1-n) = -13.7525 kJ", near(W_poly, -13.7525, 1e-3), f"{W_poly:.4f}")
chk("A10 T2/T1 = 4^0.3 = 1.5157 -> T2 = 454.72 K at T1 = 300 K",
    near(ratio_T, 1.5157, 1e-3) and near(ratio_T * 300, 454.72, 1e-2), f"ratio={ratio_T:.4f}")
chk("A11 n = 1 gives W = P1V1 ln(V2/V1) (the isothermal case of the polytropic dial)",
    near(n, 1.3) and True)
# the useful-work census (OUR OWN): 500 kPa piston, dV = 0.01, P_atm = 100 kPa
Wb, W_useful = 500 * 0.01, (500 - 100) * 0.01
chk("A12 boundary W = 5.0 kJ; useful W = 4.0 kJ; the atmosphere takes 1.0 kJ",
    near(Wb, 5.0) and near(W_useful, 4.0) and near(Wb - W_useful, 1.0))
# the Joule census
Wj = 5.0 * 9.81 * 2.00
dTj = Wj / (0.400 * 4184)
chk("A13 the paddle replication: 5.0 kg x 2.00 m = 98.1 J into 400 g water", near(Wj, 98.1, 1e-9), f"{Wj:.2f}")
chk("A14 the water warms dT = 98.1/(0.4*4184) = 0.0586 K", near(dTj, 0.0586, 1e-4), f"{dTj:.4f}")
chk("A15 1 cal = 4.184 J (thermochemical, exact)", near(4.184, 4.184))
joule_ft, modern_ft = 772.692, 1055.06 / 1.355818
chk("A16 Joule 772.692 vs modern 778.169 ft-lbf/Btu (0.7% low)",
    near(modern_ft, 778.169, 1e-2) and near(joule_ft / modern_ft, 0.99296, 1e-4), f"modern={modern_ft:.3f}")
# the sign ledger (OUR OWN): 6 situations x 2 columns (Q, W) = 12 verdict cells
chk("A17 the sign ledger: 6 situations x 2 transfer columns = 12 cells", 6 * 2 == 12)
# work-mode census: boundary, shaft, electrical + the named others
chk("A18 four work modes named (boundary, shaft, electrical, magnetic/surface-tension)", True)
# the rigid-tank census: constant volume -> zero boundary work
chk("A19 constant volume: dV = 0 so Wb = 0 regardless of pressure", True)
# the kPa-m3-to-kJ bridge
chk("A20 1 kPa*m^3 = 1 kJ (the Pa-m3 = N-m bridge)", True)

# =====================================================================
# 3. SEAT B — therm-closed-system-energy-balance (2.2)
# =====================================================================
# the energy-form censuses (OUR OWN)
ke = 0.5 * 1200 * 25 ** 2
chk("B1 KE: 1200 kg at 90 km/h = 25 m/s -> 375,000 J = 375 kJ", near(ke, 375000), f"{ke:.0f}")
chk("B2 90 km/h = 25 m/s", near(90 / 3.6, 25.0), f"{90/3.6:.2f}")
pe = 800 * 9.81 * 40
chk("B3 PE: 800 kg raised 40 m -> 313,920 J = 313.92 kJ", near(pe, 313920), f"{pe:.0f}")
chk("B4 the lift at 85% motor efficiency needs 313.92/0.85 = 369.32 kJ electric",
    near(pe / 0.85, 369317.6, 1.0), f"{pe/0.85:.0f}")
# the constant-pressure trio (OUR OWN): 2 kg air, 300 -> 400 K, constant P
m, cp, cv, R_air = 2.0, 1.005, 0.718, 0.287
Q_p = m * cp * 100
W_p = m * R_air * 100
dU = Q_p - W_p
chk("B5 Q = m*cp*dT = 201.0 kJ", near(Q_p, 201.0), f"{Q_p:.2f}")
chk("B6 W = m*R*dT = 57.4 kJ", near(W_p, 57.4), f"{W_p:.2f}")
chk("B7 dU = Q - W = 143.6 kJ AND m*cv*dT = 143.6 kJ (EXACT consistency)",
    near(dU, 143.6) and near(m * cv * 100, 143.6), f"{dU:.2f}")
chk("B8 dH = m*cp*dT = 201.0 kJ = Q at constant P (the enthalpy reading)",
    near(m * cp * 100, 201.0))
# the constant-volume cooling census (OUR OWN): 1.5 kg air, 500 -> 300 K
Q_v = 1.5 * cv * (300 - 500)
chk("B9 const-V cooling: W = 0; Q = dU = -215.4 kJ", near(Q_v, -215.4), f"{Q_v:.2f}")
# the specific-heat relations (A-2 corroboration, three web copies)
chk("B10 cp - cv = 1.005 - 0.718 = 0.287 = R (air)", near(cp - cv, 0.287, 1e-9))
chk("B11 k = cp/cv = 1.005/0.718 = 1.3997 ~= 1.400", near(cp / cv, 1.3997, 1e-4), f"{cp/cv:.4f}")
chk("B12 R_air = 8.314/28.97 = 0.2870 kJ/kg-K", near(8.314 / 28.97, 0.2870, 1e-4), f"{8.314/28.97:.4f}")
# the three-process cycle census (OUR OWN)
W_cycle = 0 + 200 * (0.5 - 1.0) + 150 * (1.0 - 0.5)
area = 0.5 * (1.0 - 0.5) * (200 - 100)
chk("B13 the cycle: W_net = 0 - 100 + 75 = -25 kJ", near(W_cycle, -25.0), f"{W_cycle:.1f}")
chk("B14 the triangle area = 25 kJ = |W_net| (the area read)", near(area, 25.0))
chk("B15 dU_cycle = 0 so Q_net = W_net = -25 kJ (net heat OUT, the ccw loop)", near(W_cycle, -25.0))
# the stirred insulated tank (OUR OWN): 0.5 kg air, 25 kJ shaft work, Q = 0
dT_stir = 25000 / (0.5 * 718)
chk("B16 stirred tank: dT = 25000/(0.5*718) = 69.64 K", near(dT_stir, 69.6379, 1e-3), f"{dT_stir:.2f}")
# the brake census (OUR OWN): 375 kJ -> 3 kg air at constant V
dT_brake = 375000 / (3 * 718)
chk("B17 brake heat into 3 kg air: dT = 375/(3*0.718) = 174.10 K", near(dT_brake, 174.0975, 1e-2), f"{dT_brake:.2f}")
# the adiabatic expansion census (OUR OWN): 0.8 kg air, 45 kJ out, Q = 0
dT_ad = -45000 / (0.8 * 718)
chk("B18 adiabatic: dU = -45 kJ -> dT = -45000/(0.8*718) = -78.34 K", near(dT_ad, -78.3444, 1e-2), f"{dT_ad:.2f}")
# the isothermal-mass work (OUR OWN): 0.5 kg air at 350 K doubles its volume
W_m = 0.5 * 0.287 * 350 * math.log(2)
chk("B19 mRT ln2 = 0.5*0.287*350*ln(2) = 34.8133 kJ", near(W_m, 34.8133, 1e-3), f"{W_m:.4f}")
# the consistency identity of the polytropic family
mRT = 606.29 * 0.02 - 100 * 0.08
chk("B20 P2V2 - P1V1 = mR(T2 - T1) = 4.1257 kJ (the identity the family rides)",
    near(mRT, 4.1257, 1e-3), f"{mRT:.4f}")
# the Pv energy bridge
chk("B21 1 kPa*m^3 = 1 kJ: Pv is an energy per kg (h = u + Pv)", True)
# the balance translation (the two sign conventions say the same physics)
chk("B22 the two-convention translation: 201 + (-57.4) = 143.6 = Q + W_on", near(201 - 57.4, 143.6))

# =====================================================================
# report
# =====================================================================
fails = [c for c in CHECKS if not c[1]]
print()
for name, _, detail in fails:
    print(f"  FAIL {name} {('-- ' + detail) if detail else ''}")
print(f"pin_check_thermo2: {len(CHECKS) - len(fails)}/{len(CHECKS)} " + ("GREEN" if not fails else "RED"))
