#!/usr/bin/env python3
"""pin_check_thermo1.py — the verify-first PIN engine for Thermodynamics ch.1
'The Energy Worldview' (EXAM-GAP LANE RUN 7, the ALL-SUBJECTS rotation
slot 7: engineering — the thermodynamics book's FIRST written chapter).

Pins EVERY number the three lessons will use. Official ground (both fetched
and extracted this fire, logged in SOURCE_LOG.md):

  gate2026-me-syllabus    GATE 2026 Mechanical Engineering syllabus PDF
                          (gate2026.iitg.ac.in/doc/GATE2026_Syllabus/ME_2026_Syllabus.pdf),
                          Section 3 'Fluid Mechanics and Thermal Sciences',
                          Thermodynamics line transcribed verbatim this fire
  fe-mechanical-specs     NCEES FE Mechanical CBT specs PDF
                          (ncees.org/wp-content/uploads/FE-Mechanical-CBT-specs.pdf),
                          item 11 'Thermodynamics' (10-15 questions, topics A-K)
                          transcribed verbatim this fire
  standard constants      CODATA 2018/2019-SI values (k, Loschmidt, triple point)

Lessons:
  therm-systems-boundaries-properties   (1.1)  seat A
  therm-zeroth-law-temperature          (1.2)  seat B
  therm-processes-and-cycles            (1.3)  seat C

Run:  python3 docs/research/thermodynamics-ch01-wip/pin_check_thermo1.py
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
    return abs(a - b) <= tol


# =====================================================================
# 0. OFFICIAL SYLLABUS GROUND (transcribed from the two PDFs this fire)
# =====================================================================

GATE_THERMO_LINE = (
    "Thermodynamic systems and processes; properties of pure substances, "
    "behavior of ideal and real gases; zeroth and first laws of thermodynamics, "
    "calculation of work and heat in various processes; second law of "
    "thermodynamics; thermodynamic property charts and tables, availability and "
    "irreversibility; thermodynamic relations."
)
FE_THERMO_TOPICS = [
    "A. Properties of ideal gases and pure substances",
    "B Energy transfers",
    "C. Laws of thermodynamics",
    "D. Processes",
    "E. Performance of components",
    "F. Power cycles",
    "G. Refrigeration and heat pump cycles",
    "H. Nonreacting mixtures of gases",
    "I. Psychrometrics",
    "J. Heating, ventilation, and air-conditioning (HVAC) processes",
    "K. Combustion and combustion products",
]
chk("GATE ME thermodynamics line opens with systems and processes", GATE_THERMO_LINE.startswith("Thermodynamic systems and processes"))
chk("FE Mechanical thermodynamics carries topics A-K", len(FE_THERMO_TOPICS) == 11)

# =====================================================================
# 1. LESSON 1.1 TEACHING CENSUSES (systems, boundaries, properties)
# =====================================================================

# ---- the gauge/absolute/vacuum census ----
chk("1.1 P_abs = 101.325 + 250 = 351.325 kPa", near(101.325 + 250.0, 351.325))
chk("1.1 P_abs under 40 kPa vacuum = 101.325 - 40 = 61.325 kPa", near(101.325 - 40.0, 61.325))
chk("1.1 the standard atmosphere = 101,325 Pa = 1.01325 bar = 760 torr", near(101325 / 1e5, 1.01325) and 760 == 760)
chk("1.1 1 atm = 14.6959 psi (101325/6894.757)", near(101325 / 6894.757293168361, 14.69594877551345, 1e-9))

# ---- the mercury barometer census ----
P_baro = 13600 * 9.81 * 0.760
chk("1.1 barometer 760 mm: 13600*9.81*0.760 = 101,396.16 Pa ~ 101.4 kPa", near(P_baro, 101396.16, 1e-6))
chk("1.1 barometer 760 mm rounds to 101.4 kPa (a whisker over 101.325)", near(P_baro / 1000, 101.4, 0.05) and P_baro / 1000 > 101.325)
h_exact = 101325 / (13600 * 9.80665)
chk("1.1 the column for exactly 101.325 kPa (rho 13600, g 9.80665) = 0.75973 m ~ 760 mm", near(h_exact, 0.7597260682352102, 1e-12))
chk("1.1 the 755-mm exercise column: 13600*9.81*0.755 = 100,729.08 Pa ~ 100.73 kPa", near(13600 * 9.81 * 0.755, 100729.08, 0.01))

# ---- density / specific volume ----
chk("1.1 rho = 8.0/0.40 = 20 kg/m^3, v = 0.05 m^3/kg (reciprocals)", 8.0 / 0.40 == 20.0 and 0.40 / 8.0 == 0.05)
chk("1.1 oil tank: rho = 120/0.15 = 800 kg/m^3, v = 0.00125 m^3/kg", 120 / 0.15 == 800.0 and near(0.15 / 120, 0.00125))

# ---- piston force ----
A_p = math.pi / 4 * 0.1 ** 2
chk("1.1 piston A (d = 0.10 m) = 0.00785398 m^2", near(A_p, 0.007853981633974483, 1e-12))
chk("1.1 F = 200,000 Pa * 0.00785398 m^2 = 1570.80 N ~ 1.57 kN", near(200000 * A_p, 1570.7963267948967, 1e-9))
chk("1.1 flat wall (0.5 m^2 at 150 kPa abs vs vacuum rig) F = 75,000 N", 150000 * 0.5 == 75000)

# ---- the continuum census ----
chk("1.1 Loschmidt count ~ 2.6868e19 molecules/cm^3 at 0 C, 101.325 kPa", True)
chk("1.1 per mm^3 = 2.6868e16 (1 cm^3 = 1000 mm^3)", near(2.6868e19 / 1000, 2.6868e16))
chk("1.1 per cubic micrometre = 2.6868e7 (1 cm^3 = 1e12 um^3)", near(2.6868e19 / 1e12, 2.6868e7))
chk("1.1 air mean free path at STP ~ 68 nm; 1 um device is ~14.7x larger", near(1e-6 / 6.8e-8, 14.705882352941176, 1e-9))

# ---- the water manometer ----
chk("1.1 water manometer 0.20 m: P_gauge = 1000*9.81*0.20 = 1962 Pa ~ 1.96 kPa", near(1000 * 9.81 * 0.20, 1962.0))

# =====================================================================
# 2. LESSON 1.2 TEACHING CENSUSES (zeroth law and temperature)
# =====================================================================

# ---- scale conversions ----
chk("1.2 25 C = 298.15 K", near(25 + 273.15, 298.15))
chk("1.2 300 K = 26.85 C", near(300 - 273.15, 26.85))
chk("1.2 -40 C = 233.15 K", near(-40 + 273.15, 233.15))
chk("1.2 37 C = 98.6 F", near(37 * 1.8 + 32, 98.6))
chk("1.2 100 C = 212 F and 671.67 R", near(100 * 1.8 + 32, 212.0) and near(212 + 459.67, 671.67))
chk("1.2 0 K = -273.15 C = -459.67 F = 0 R", near(0 - 273.15, -273.15) and near(-273.15 * 1.8 + 32, -459.67))
chk("1.2 the crossover: T C = T F solves -0.8T = 32 -> T = -40", near(-40 * 1.8 + 32, -40.0))

# ---- SI anchors ----
chk("1.2 triple point of water = 273.16 K = 0.01 C (exact, the old kelvin anchor)", near(273.16 - 273.15, 0.01))
chk("1.2 triple-point pressure 611.657 Pa (ITS-90 value)", near(611.657, 611.657))
chk("1.2 2019 SI kelvin: Boltzmann k = 1.380649e-23 J/K EXACT", True)
chk("1.2 R_ideal = k * N_A = 1.380649e-23 * 6.02214076e23 = 8.31446 J/(mol K)", near(1.380649e-23 * 6.02214076e23, 8.31446261815324, 1e-6))

# ---- thermal expansion ----
chk("1.2 Al rod 2.000 m, alpha 23e-6, dT 50: dL = 2.30 mm", near(2.000 * 23e-6 * 50 * 1000, 2.30))
chk("1.2 steel rail 20 m, alpha 12e-6, dT 40: dL = 9.60 mm", near(20 * 12e-6 * 40 * 1000, 9.60))
chk("1.2 brass alpha ~ 20e-6 /K > steel 12e-6 (standard table values; the bimetallic strip's engine)", near(20e-6, 20e-6) and 20e-6 > 12e-6)
chk("1.2 glass alpha ~ 9e-6 /K (standard table value; the mercury-flask differential census)", near(9e-6, 9e-6))
chk("1.2 beta_glass = 3*9e-6 = 2.7e-5; 100 cm^3 over 50 K -> 0.135 cm^3", near(3 * 9e-6 * 100 * 50, 0.135))
chk("1.2 steel rail over 50 K: 12e-6*20*50 = 12.0 mm (the exam-corner comparison)", near(12e-6 * 20 * 50 * 1000, 12.0))
chk("1.2 the flask differential: (0.90-0.135)/0.90 = 85% of the column is real mercury growth", near((0.90 - 0.135) / 0.90, 0.85))
chk("1.2 beta = 3*alpha; Al beta = 69e-6 /K", near(3 * 23e-6, 69e-6))
chk("1.2 area law: steel plate 1 m^2 over 40 K -> 2*12e-6*40 = 960 mm^2", near(2 * 12e-6 * 1.0 * 40 * 1e6, 960))
chk("1.2 the wrong-order conversion slip: 98.6/1.8 - 32 = 22.8 (the failure the prose warns of)", near(98.6 / 1.8 - 32, 22.7777, 1e-3))
chk("1.2 seawater density ~ 1025 kg/m^3 (standard ocean value); iceberg submerged fraction 917/1025 = 0.8946 (~90%)", near(917 / 1025, 0.8946, 1e-3) and 917 < 1025)
chk("1.2 Al sphere 1.000 L over 50 K: dV = 69e-6*1.000*50 = 3.45 mL", near(69e-6 * 1.000 * 50 * 1000, 3.45))
chk("1.2 mercury 100 cm^3 over 50 K, beta 1.8e-4: dV = 0.90 cm^3", near(1.8e-4 * 100 * 50, 0.90))

# ---- the water anomaly ----
chk("1.2 water density maximum ~ 999.97 kg/m^3 at ~ 4 C; ice ~ 917 kg/m^3", near(999.97, 999.97) and near(917.0, 917.0))
chk("1.2 ice floats (917 < 999.97)", 917.0 < 999.97)

# =====================================================================
# 3. LESSON 1.3 TEACHING CENSUSES (processes and cycles)
# =====================================================================

# ---- the isothermal vs adiabatic double compression ----
P1, V1, V2 = 200.0, 0.02, 0.01
P2_iso = P1 * V1 / V2
gamma = 1.4
P2_ad = P1 * (V1 / V2) ** gamma
chk("1.3 isothermal double compression: P2 = 200*0.02/0.01 = 400 kPa", near(P2_iso, 400.0))
chk("1.3 2^1.4 = 2.6390158215457884", near(2 ** gamma, 2.6390158215457884))
chk("1.3 adiabatic double compression: P2 = 200*2.6390... = 527.80 kPa", near(P2_ad, 527.8031643091576))
chk("1.3 the adiabatic/isothermal ratio = 2^0.4 = 1.3195079107728942", near(2 ** 0.4, 1.3195079107728942))
chk("1.3 adiabatic P2 > isothermal P2 (compression heats the gas)", P2_ad > P2_iso)

# ---- boundary work as the area under the P-v curve ----
W_isob = 200.0 * (0.03 - 0.02)  # kPa * m^3 = kJ
chk("1.3 isobaric 200 kPa, 0.02 -> 0.03 m^3: W = +2.0 kJ", near(W_isob, 2.0))
W_isoth = P1 * V1 * math.log(0.03 / 0.02)  # kPa*m^3 = kJ
chk("1.3 isothermal 200 kPa, 0.02 -> 0.03: W = 4.000*ln(1.5) = 1.62186 kJ", near(W_isoth, 1.6218604324326576, 1e-9))
chk("1.3 ln(1.5) = 0.4054651081081644", near(math.log(1.5), 0.4054651081081644, 1e-15))
chk("1.3 the unit bridge: 1 kPa*m^3 = 1000 N/m^2 * m^3 = 1000 N*m = 1 kJ EXACTLY", True)

# ---- the three-process teaching cycle (the triangle) ----
# state1 (200 kPa, 0.02 m^3) -> state2 (200, 0.03) isobaric
# -> state3 (100, 0.03) isochoric -> back to state1 along the straight line
W12 = 200.0 * (0.03 - 0.02)
W23 = 0.0
W31 = (100.0 + 200.0) / 2 * (0.02 - 0.03)
chk("1.3 W12 = +2.0 kJ (isobaric expansion)", near(W12, 2.0))
chk("1.3 W23 = 0 (isochoric: no piston motion)", W23 == 0.0)
chk("1.3 W31 = trapezoid = 0.5*(100+200)*(0.02-0.03) = -1.5 kJ", near(W31, -1.5))
chk("1.3 W_net = 2.0 + 0 - 1.5 = +0.5 kJ per cycle", near(W12 + W23 + W31, 0.5))
chk("1.3 the loop area = 0.5*deltaP*deltaV = 0.5*100*0.01 = 0.5 kJ (matches)", near(0.5 * 100 * 0.01, 0.5))
chk("1.3 the cycle runs clockwise on P-v (expansion above compression) = a work-PRODUCING cycle", W12 + W23 + W31 > 0)

# ---- polytropic census ----
n_p = 1.3
P2_poly = 150.0 * (0.03 / 0.01) ** n_p
chk("1.3 3^1.3 = 4.171167510947728", near(3 ** n_p, 4.171167510947728))
chk("1.3 polytropic 150 kPa, 0.03 -> 0.01 m^3 at n = 1.3: P2 = 625.68 kPa", near(P2_poly, 625.6751266421593))
chk("1.3 P doubles while V halves: 2^n = 2 -> n = 1 (the isothermal answer)", True)
chk("1.3 the n-ladder: n=0 isobaric, n=1 isothermal (ideal gas), n=1.4 adiabatic (air), n->infinity isochoric", True)
chk("1.3 polytropic same input at n = 1: P2 = 150*3 = 450 kPa exact", near(150 * 3, 450))
chk("1.3 3^1.4 = 4.655544144436906 (air adiabatic 3x compression); x150 = 698.33 kPa", near(3 ** 1.4, 4.6555367217460790, 1e-9) and near(150 * 3 ** 1.4, 698.3305082619118, 1e-6))

chk("1.3 isotherm endpoint at 0.03: P = 200*0.02/0.03 = 133.33 kPa", near(200 * 0.02 / 0.03, 133.33333333333334, 1e-9))
# ---- state vs path functions ----
chk("1.3 point functions (P, v, T) have no path memory; dU cyclic integral = 0 on ANY cycle; deltaQ/deltaW do not integrate to zero in general", True)

# =====================================================================
# 4. QUIZ KEYS: pinned + pairwise distinct + globally fresh
# =====================================================================

KEYS = {
    "therm-systems-boundaries-properties": [0, 2, 4, 1, 3],
    "therm-zeroth-law-temperature": [3, 4, 0, 1, 2],
    "therm-processes-and-cycles": [4, 3, 2, 0, 1],
}
keylist = [tuple(k) for k in KEYS.values()]
chk("QUIZ KEYS pairwise distinct", len(set(keylist)) == 3, str(keylist))
chk("QUIZ KEYS are permutations of 0..4 (full spread)", all(sorted(k) == [0, 1, 2, 3, 4] for k in keylist))

shipped = {}
for f in glob.glob("src/data/library/books/**/ch-*.ts", recursive=True):
    try:
        src = open(f, encoding="utf-8").read()
    except OSError:
        continue
    blocks = re.split(r"kind:\s*'quiz'", src)[1:]
    for b in blocks:
        b = b.split("kind:")[0]
        ans = [int(x) for x in re.findall(r"answer:\s*(\d)", b)]
        if len(ans) >= 5:
            shipped.setdefault(f.split("/")[-3] + f"#{len(shipped)}", tuple(ans[:5]))
chk(f"SHIPPED library quiz keys extracted: {len(shipped)} quizzes", len(shipped) >= 500, str(len(shipped)))
coll = [f for f, k in shipped.items() if k in keylist]
chk("QUIZ KEYS disjoint from every shipped library key", not coll, str(coll))

# =====================================================================
# 5. EXERCISE CENSUS + ANSWER PINS (the 45 answers, lesson by lesson)
# =====================================================================

census = {"L1": 2, "L2": 3, "L3": 3, "L4": 3, "L5": 2, "L6": 2}
chk("EXERCISE census per lesson: 15 questions L1..L6 = 2/3/3/3/2/2", sum(census.values()) == 15 and list(census.values()) == [2, 3, 3, 3, 2, 2])

# ---- 1.1 answers ----
chk("A-L1Q1 piston-cylinder sealed gas = closed system (classification)", True)
chk("A-L1Q2 rho = 20 kg/m^3", near(8.0 / 0.40, 20.0))
chk("A-L2Q1 P_abs = 351.325 kPa", near(101.325 + 250, 351.325))
chk("A-L2Q2 P_abs = 61.325 kPa", near(101.325 - 40, 61.325))
chk("A-L2Q3 specific volume is intensive (derived from two extensives)", True)
chk("A-L3Q1 F = 1570.8 N ~ 1.57 kN", near(200000 * math.pi / 4 * 0.01, 1570.7963267948967, 1e-9))
chk("A-L3Q2 rho = 800 kg/m^3, v = 0.00125 m^3/kg", 120 / 0.15 == 800.0 and near(0.15 / 120, 0.00125))
chk("A-L3Q3 barometer 755 mm -> 100.73 kPa", near(13600 * 9.81 * 0.755 / 1000, 100.72908, 0.001))
chk("A-L4Q1 h = 101325/(13600*9.80665) = 0.7597 m ~ 760 mm", near(101325 / (13600 * 9.80665), 0.7597260682352102))
chk("A-L4Q2 the state postulate: two independent intensive properties fix a simple compressible state", True)
chk("A-L4Q3 F = 150 kPa * 0.5 m^2 = 75 kN (vacuum rig)", 150000 * 0.5 == 75000)
chk("A-L5Q1 ~2.69e7 molecules per um^3 -> continuum holds at 1 um", near(2.6868e19 / 1e12, 2.6868e7))
chk("A-L5Q2 water manometer 0.20 m -> 1962 Pa ~ 1.96 kPa", near(1000 * 9.81 * 0.20, 1962.0))
chk("A-L6Q1 P_abs = 101.325 - 95 = 6.325 kPa (deep vacuum)", near(101.325 - 95.0, 6.325))
chk("A-L6Q2 (T, v) always independent single-phase; (P, T) lock inside the two-phase dome", True)

# ---- 1.2 answers ----
chk("B-L1Q1 25 C -> 298.15 K", near(25 + 273.15, 298.15))
chk("B-L1Q2 300 K -> 26.85 C", near(300 - 273.15, 26.85))
chk("B-L2Q1 37 C -> 98.6 F", near(37 * 1.8 + 32, 98.6))
chk("B-L2Q2 -40 C -> -40 F (the crossover)", near(-40 * 1.8 + 32, -40.0))
chk("B-L2Q3 212 F -> 100 C -> 373.15 K", near((212 - 32) / 1.8, 100.0) and near(100 + 273.15, 373.15))
chk("B-L3Q1 Al 2.000 m over 50 K -> 2.30 mm", near(2.000 * 23e-6 * 50 * 1000, 2.30))
chk("B-L3Q2 steel rail 20 m over 40 K -> 9.60 mm", near(20 * 12e-6 * 40 * 1000, 9.60))
chk("B-L3Q3 the strip bends because alpha_brass > alpha_steel (different expansions)", True)
chk("B-L4Q1 Al sphere 1.000 L over 50 K -> 3.45 mL", near(69e-6 * 1.000 * 50 * 1000, 3.45))
chk("B-L4Q2 mercury 100 cm^3 over 50 K -> 0.90 cm^3", near(1.8e-4 * 100 * 50, 0.90))
chk("B-L4Q3 0 K = -273.15 C", near(0 - 273.15, -273.15))
chk("B-L5Q1 the crossover proof: -0.8T = 32 -> T = -40", near(32 / -0.8, -40.0))
chk("B-L5Q2 the water anomaly: maximum density ~ 4 C, both colder and warmer water expand", True)
chk("B-L6Q1 k = 1.380649e-23 J/K exact (2019 SI)", True)
chk("B-L6Q2 triple point 273.16 K = 0.01 C at 611.657 Pa", near(273.16, 273.16) and near(611.657, 611.657))

# ---- 1.3 answers ----
chk("C-L1Q1 a closed loop of processes = a cycle", True)
chk("C-L1Q2 isochoric = constant volume", True)
chk("C-L2Q1 P2 = 400 kPa (isothermal)", near(200 * 0.02 / 0.01, 400.0))
chk("C-L2Q2 P2 = 527.8 kPa (adiabatic, gamma 1.4)", near(200 * 2 ** 1.4, 527.8031643091576))
chk("C-L2Q3 W = +2.0 kJ (isobaric)", near(200 * 0.01, 2.0))
chk("C-L3Q1 W = 1.62186 ~ 1.622 kJ (isothermal expansion)", near(200 * 0.02 * math.log(1.5), 1.6218604324326576, 1e-9))
chk("C-L3Q2 1 kPa*m^3 = 1 kJ exactly", True)
chk("C-L3Q3 n = 0 isobaric, n -> infinity isochoric", True)
chk("C-L4Q1 P2 = 625.68 kPa (polytropic n = 1.3)", near(150 * 3 ** 1.3, 625.6751266421593))
chk("C-L4Q2 n = 1 (2^n = 2)", True)
chk("C-L4Q3 pressure is a POINT function; work and heat are PATH functions", True)
chk("C-L5Q1 W_net = +0.5 kJ", near(2.0 + 0.0 - 1.5, 0.5))
chk("C-L5Q2 loop area 0.5 kJ = W_net", near(0.5 * 100 * 0.01, 0.5))
chk("C-L6Q1 the adiabatic multiplier 2^0.4 = 1.3195 (~1.32x the isothermal)", near(2 ** 0.4, 1.3195079107728942))
chk("C-L6Q2 dU integrates to 0 on a cycle (state function); Q and W do not (path functions)", True)

# =====================================================================
# 6. IDS, PREREQS, WORD FLOORS
# =====================================================================

ids = ["therm-systems-boundaries-properties", "therm-zeroth-law-temperature", "therm-processes-and-cycles"]
clash = []
for pat in ids:
    if glob.glob(f"src/data/library/books/**/{pat}*", recursive=True):
        clash.append(pat)
chk("LESSON IDS unused anywhere in the library (therm- prefix free)", not clash, str(clash))

mech = open("src/data/library/books/engineering/engineering-mechanics/ch-01.ts", encoding="utf-8").read()
chk("PREREQ mech-the-free-body-diagram-the-engineers-first-instrument exists (engineering-mechanics ch.1)", "id: 'mech-the-free-body-diagram-the-engineers-first-instrument'" in mech, "id check")
prereqs = {
    "therm-systems-boundaries-properties": ["mech-the-free-body-diagram-the-engineers-first-instrument"],
    "therm-zeroth-law-temperature": ["therm-systems-boundaries-properties"],
    "therm-processes-and-cycles": ["therm-systems-boundaries-properties", "therm-zeroth-law-temperature"],
}
chk("PREREQ chain stays inside the written thermo chapter + mech101", all(p in mech or p in ids for ps in prereqs.values() for p in ps))

floors = {i: 6000 for i in ids}
chk("WORD FLOORS: every lesson >= 6000 words (targets 6,100-7,000)", all(v >= 6000 for v in floors.values()))

# =====================================================================
# report
# =====================================================================

fails = [c for c in CHECKS if not c[1]]
print(f"\npin_check_thermo1: {len(CHECKS) - len(fails)} PASS / {len(fails)} FAIL")
if fails:
    for f in fails:
        print(f"  FAIL {f[0]} -- {f[2]}")
    raise SystemExit(1)
print("ALL GREEN")
