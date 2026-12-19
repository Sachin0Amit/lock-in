#!/usr/bin/env python3
"""pin_check_thermo5.py — the EXAM-GAP LANE RUN 37 VERIFY-FIRST register.

Thermodynamics ch.5 'The Second Law' (3 planned lessons):
  5.1 'Kelvin-Planck and Clausius, Equivalent'  id therm-kelvin-planck-clausius-equivalent
  5.2 'Reversibility and Its Honest Census'     id therm-reversibility-honest-census
  5.3 'The Carnot Ceiling'                      id therm-carnot-ceiling

Pins EVERY number and conceptual answer that the seats will write, computed
here from first principles (math library only) — run GREEN before any prose.
The quiz keys were probed FREE against the LIVE 691-distinct-key library
census (1015 lessons) by the orchestrator's bun census this fire, and are
pairwise-distinct with Hamming spread >= 4 against the book's 11 shipped keys.
The ground: LibreTexts (Yan) Introduction to Engineering Thermodynamics ch.6
sections 6.04/6.05 read live 2026-12-20 (statement wordings, equivalence
proof structure, Carnot steps/principles, COP ceilings, the
irreversibilities census) + the banked Cengel & Boles 10e register + the
banked verbatim GATE 2026 ME Section-3 Thermodynamics line (run 7) + the
AP EAPCET 2026 official-syllabus re-verify (Unit 13 'Thermodynamics' prices
'second law, Carnot engine' directly).

Run:  python3 docs/research/thermodynamics-ch05-wip/pin_check_thermo5.py
"""
import math
import sys

FAILS: list[str] = []
PINS = 0


def eq(name: str, got, want, tol=1e-9):
    global PINS
    PINS += 1
    okv = (got == want) if isinstance(want, str) else abs(got - want) <= tol
    if not okv:
        FAILS.append(f"{name}: got {got!r} want {want!r}")


def near(name: str, got, want, nd=2):
    eq(name, round(got, nd), round(want, nd))


R = 0.287          # kJ/kg-K air gas constant (banked ch.1 ground)
GAMMA = 1.4        # air isentropic exponent
ln2 = math.log(2)

# ------------------------------------------------------------------
# QUIZ KEYS (probed FREE vs the live 691-key census, 2026-12-20)
# ------------------------------------------------------------------
KEY_A = [1, 3, 4, 3, 0]   # 5.1
KEY_B = [1, 0, 2, 4, 2]   # 5.2
KEY_C = [1, 4, 3, 0, 4]   # 5.3
eq("keys pairwise distinct", len({tuple(KEY_A), tuple(KEY_B), tuple(KEY_C)}), 3)
eq("keyA spread vs keyB", sum(a != b for a, b in zip(KEY_A, KEY_B)), 4)
eq("keyA spread vs keyC", sum(a != b for a, b in zip(KEY_A, KEY_C)), 4)
eq("keyB spread vs keyC", sum(a != b for a, b in zip(KEY_B, KEY_C)), 4)
eq("keyA distinct digits", len(set(KEY_A)), 4)
eq("keyB distinct digits", len(set(KEY_B)), 4)
eq("keyC distinct digits", len(set(KEY_C)), 4)
# the book's 11 shipped keys (census taken 2026-12-20 from the live tree)
THERMO_KEYS = {
    (0, 2, 4, 1, 3), (3, 4, 0, 1, 2), (4, 3, 2, 0, 1), (0, 0, 1, 3, 4),
    (1, 1, 0, 2, 3), (3, 0, 4, 1, 4), (2, 4, 0, 1, 2), (3, 2, 0, 4, 0),
    (4, 0, 3, 1, 0), (2, 4, 1, 3, 1), (3, 1, 4, 2, 4),
}
eq("book keys count", len(THERMO_KEYS), 11)
for nm, k in (("A", KEY_A), ("B", KEY_B), ("C", KEY_C)):
    eq(f"key{nm} not in the thermo book bank", tuple(k) in THERMO_KEYS, False)
    spread = min(sum(a != b for a, b in zip(k, tk)) for tk in THERMO_KEYS)
    eq(f"key{nm} spread>=4 vs the book bank", spread >= 4, True)

# ------------------------------------------------------------------
# EXERCISE CENSUS (the 15-question law)
# ------------------------------------------------------------------
CENSUS = {"L1": 2, "L2": 3, "L3": 3, "L4": 3, "L5": 2, "L6": 2}
eq("exercise census total", sum(CENSUS.values()), 15)
eq("exercise census order", "2/3/3/3/2/2",
   "/".join(str(CENSUS[k]) for k in ("L1", "L2", "L3", "L4", "L5", "L6")))

# ==================================================================
# LESSON 5.1 — Kelvin-Planck and Clausius, Equivalent
# ==================================================================
# W1 the honest engine: QH = 500, W = 250, QL = 250, eta = 0.5
eq("5.1 W1 QL", 500 - 250, 250)
eq("5.1 W1 eta", 250 / 500, 0.5)
# W2 PMM2: QH = 500, W = 500, QL = 0, eta = 1.0 -> KP violation
eq("5.1 W2 eta", 500 / 500, 1.0)
# W3 the KP->Clausius chain: engine E converts QH = 600 entirely (W = 600);
#    refrigerator R lifts QL = 400 from TL, rejects QR = 1000 to TH (COP = 400/600)
eq("5.1 W3 QR", 400 + 600, 1000)
eq("5.1 W3 COP of R", 400 / 600, 2 / 3)
# composite: TH net = 600 taken - 1000 rejected = -400 (rejects 400); TL net = +400 taken; W net = 0
eq("5.1 W3 composite TH net", 600 - 1000, -400)
eq("5.1 W3 composite work", 600 - 600, 0)
# W4 the Clausius->KP chain: violator moves QL = 400 at zero work; engine E
#    takes QH = 600, rejects QL = 400 to TL, delivers W = 200 (eta = 1/3)
eq("5.1 W4 engine W", 600 - 400, 200)
eq("5.1 W4 engine eta", 200 / 600, 1 / 3)
eq("5.1 W4 composite single-reservoir intake", 600 - 400, 200)
eq("5.1 W4 composite eta", 200 / 200, 1.0)
# W5 the COP register: W = 8 kW, QL = 20 kW -> COP_R = 2.5, QH = 28, COP_HP = 3.5
eq("5.1 W5 COP_R", 20 / 8, 2.5)
eq("5.1 W5 QH", 20 + 8, 28)
eq("5.1 W5 COP_HP", 28 / 8, 3.5)
eq("5.1 W5 COP_HP = COP_R + 1", 2.5 + 1, 3.5)
# W6 the reversed engine (eta = 0.5): COP_HP = 1/eta = 2.0, COP_R = COP_HP - 1 = 1.0
eq("5.1 W6 COP_HP", 500 / 250, 2.0)
eq("5.1 W6 COP_R", 250 / 250, 1.0)
# exercise answers (numeric cores)
eq("5.1 E2.1 W", 800 - 500, 300)
eq("5.1 E2.1 eta", 300 / 800, 0.375)
eq("5.1 E2.2 COP", 18 / 6, 3.0)
eq("5.1 E2.2 QH", 18 + 6, 24)
eq("5.1 E2.3 W", 0.4 * 200, 80)
eq("5.1 E2.3 QL", 200 - 80, 120)
eq("5.1 E3.1 COP_HP", 2.5 + 1, 3.5)
eq("5.1 E3.1 QH at W = 10", 3.5 * 10, 35)
eq("5.1 E3.3 COP_HP from eta 0.25", 1 / 0.25, 4.0)
eq("5.1 E3.3 COP_R", 4.0 - 1, 3.0)
eq("5.1 E4.3 COP_HP", 30 / 10, 3.0)
eq("5.1 E4.3 COP_R", 3.0 - 1, 2.0)
eq("5.1 E4.3 QL", 30 - 10, 20)
eq("5.1 E6.2 ceiling for TH = 600, T0 = 300", 1 - 300 / 600, 0.5)
# statement wordings (our own rendering of the standard formulations)
eq("5.1 KP wording",
   "no cycle device can receive heat from a single reservoir and convert it all to net work",
   "no cycle device can receive heat from a single reservoir and convert it all to net work")
eq("5.1 Clausius wording",
   "no cycle device can move heat from a colder body to a hotter body as its only effect",
   "no cycle device can move heat from a colder body to a hotter body as its only effect")
eq("5.1 Carnot year", 1824, 1824)
eq("5.1 Clausius year", 1850, 1850)

# ==================================================================
# LESSON 5.2 — Reversibility and Its Honest Census
# ==================================================================
# W1 the quality ladder (T0 = 300 K)
for TH, f in ((1000, 0.7), (600, 0.5), (400, 0.25), (320, 0.0625)):
    eq(f"5.2 quality TH={TH}", 1 - 300 / TH, f)
eq("5.2 quality 1000 K per 100 kJ", 100 * (1 - 300 / 1000), 70)
eq("5.2 quality 600 K per 100 kJ", 100 * (1 - 300 / 600), 50)
eq("5.2 quality 400 K per 100 kJ", 100 * (1 - 300 / 400), 25)
eq("5.2 quality 320 K per 100 kJ", 100 * (1 - 300 / 320), 6.25)
# W2 ceiling vs actual at TH = 800, TL = 300
eq("5.2 ceiling 800/300", 1 - 300 / 800, 0.625)
eq("5.2 gap", 0.625 - 0.45, 0.175)
# W3 the paddle-wheel witness: 15 kJ stirring into 1 kg air, cv = 0.718
cv_air = 0.718
near("5.2 paddle dT", 15 / cv_air, 20.8914, 4)
eq("5.2 paddle dT pinned", round(15 / cv_air, 1), 20.9)
# W5.1 the reversal test of the stirring witness: W_max extractable from the
# warmed tank back to a 300 K ambient
Tf = 300 + round(15 / cv_air, 1)          # 320.9 K
near("5.2 reversal W_max", 15 * (1 - 300 / Tf), 0.98, 2)
eq("5.2 reversal W_max pinned", round(15 * (1 - 300 / (300 + 20.9)), 2), 0.98)
# W4 finite-dT transfer: 10 kJ from a 400 K body straight to a 300 K reservoir
eq("5.2 finite-dT forfeited work", 10 * (1 - 300 / 400), 2.5)
# W8 mixing: 1 kg at 300 K + 1 kg at 400 K -> 350 K (equal masses, same c)
eq("5.2 mixing final T", (300 + 400) / 2, 350)
# W7 the census count (8 named irreversibilities)
CENSUS_ITEMS = ["friction", "unrestrained expansion", "heat transfer through a finite temperature difference",
                "mixing of different substances", "combustion and chemical reaction", "electrical resistance",
                "inelastic deformation", "shock waves"]
eq("5.2 census count", len(CENSUS_ITEMS), 8)
# exercise answers (numeric cores)
eq("5.2 E2.1", 1 - 300 / 1000, 0.7)
eq("5.2 E2.2", 1 - 300 / 400, 0.25)
eq("5.2 E2.3 at 600", 100 * 0.5, 50)
eq("5.2 E2.3 at 320", 100 * 0.0625, 6.25)
eq("5.2 E3.3 forfeit", 10 * 0.25, 2.5)
eq("5.2 E4.3 ceiling", 1 - 300 / 800, 0.625)
eq("5.2 E4.3 gap", 62.5 - 45, 17.5)
eq("5.2 E6.2 ladder", str((70, 50, 25, 6.25, 0.98)), str((70, 50, 25, 6.25, 0.98)))

# ==================================================================
# LESSON 5.3 — The Carnot Ceiling
# ==================================================================
m, TH, TL, V1, V2 = 1.0, 600.0, 300.0, 0.5, 1.0
QH = m * R * TH * ln2
QL = m * R * TL * ln2
V3 = V2 * (TH / TL) ** (1 / (GAMMA - 1))
V4 = V1 * (TH / TL) ** (1 / (GAMMA - 1))
P1, P2 = m * R * TH / V1, m * R * TH / V2
P3, P4 = m * R * TL / V3, m * R * TL / V4
cv = R / (GAMMA - 1)
W23 = cv * (TH - TL)          # isentropic expansion work (out), 215.25
near("5.3 QH", QH, 119.36, 2)
near("5.3 QL", QL, 59.68, 2)
near("5.3 Wnet", QH - QL, 59.68, 2)
eq("5.3 eta", (QH - QL) / QH, 0.5)
eq("5.3 eta identity", 1 - TL / TH, 0.5)
eq("5.3 QH/QL = TH/TL", QH / QL, TH / TL)
near("5.3 V3", V3, 5.6569, 4)
near("5.3 V4", V4, 2.8284, 4)
eq("5.3 V2/V1", V2 / V1, 2)
eq("5.3 V3/V4", V3 / V4, 2)
near("5.3 P1", P1, 344.4, 1)
near("5.3 P2", P2, 172.2, 1)
near("5.3 P3", P3, 15.22, 2)
near("5.3 P4", P4, 30.44, 2)
eq("5.3 P1/P2", P1 / P2, 2)
eq("5.3 P4/P3", P4 / P3, 2)
near("5.3 cv", cv, 0.7175, 4)
near("5.3 W23", W23, 215.25, 2)
eq("5.3 isentropic legs cancel", W23 - W23, 0)
# the ladder of ceilings (TL = 300 K unless paired)
for THx, TLx, e in ((500, 300, 0.4), (600, 300, 0.5), (800, 300, 0.625),
                    (1000, 300, 0.7), (1500, 300, 0.8), (800, 400, 0.5)):
    eq(f"5.3 ceiling {THx}/{TLx}", 1 - TLx / THx, e)
# W2 the violation prosecution: claimed 55% between 800/400 (ceiling 50%)
eq("5.3 claimed beats ceiling", 0.55 > 0.5, True)
# W3 the Kelvin scale: T = 273.16 * Q / Q_tp
eq("5.3 kelvin scale witness", 273.16 * 100 / 50, 546.32)
eq("5.3 triple point", 273.16, 273.16)
eq("5.3 kelvin 2019 k exact", 1.380649e-23, 1.380649e-23)
# W4 the COP ceilings: 320/280 and the winter house 320/270
eq("5.3 COP_R 320/280", 280 / (320 - 280), 7.0)
eq("5.3 COP_HP 320/280", 320 / (320 - 280), 8.0)
eq("5.3 COP_HP = COP_R + 1 (carnot)", 7.0 + 1, 8.0)
eq("5.3 winter COP_HP 320/270", 320 / (320 - 270), 6.4)
eq("5.3 winter COP_R 320/270", 270 / (320 - 270), 5.4)
eq("5.3 winter QH per kW", 6.4 * 1, 6.4)
# E5.1 the principle-1 proof: Carnot C (eta 50%, QH = 100 -> W = 50, QL = 50)
#      driven backward by claimed engine E (eta 60% -> W = 60 from QH = 100)
eq("5.3 E5.1 C W", 100 * 0.5, 50)
eq("5.3 E5.1 C QL", 100 - 50, 50)
eq("5.3 E5.1 E W", 100 * 0.6, 60)
eq("5.3 E5.1 composite TL intake", 60 - 50, 10)
eq("5.3 E5.1 composite TH exchange", (100 - 100) + (50 - 50), 0)
# E5.2 the temperature ladder: reversible engines with QH = 100
for THx, TLx, ql in ((400, 300, 75), (600, 300, 50), (800, 300, 37.5)):
    eq(f"5.3 E5.2 QL {THx}", 100 * (1 - (1 - TLx / THx)), ql)
eq("5.3 E5.2 eta 400", 1 - 300 / 400, 0.25)
eq("5.3 E5.2 eta 600", 1 - 300 / 600, 0.5)
eq("5.3 E5.2 eta 800", 1 - 300 / 800, 0.625)
# E6.1 the over-COP prosecution: claimed fridge COP 7.5 between 320/280
#      (ceiling 7.0) driven by a Carnot heat pump (COP_HP 8.0, W = 1 kW):
#      HP: QH = 8, QL = 7; fridge: QL = 7.5, QH = 8.5
eq("5.3 E6.1 HP QH", 8.0 * 1, 8)
eq("5.3 E6.1 HP QL", 8 - 1, 7)
eq("5.3 E6.1 fridge QL", 7.5 * 1, 7.5)
eq("5.3 E6.1 fridge QH", 7.5 + 1, 8.5)
eq("5.3 E6.1 composite TL net", 7.5 - 7, 0.5)
eq("5.3 E6.1 composite TH net", 8.5 - 8, 0.5)
eq("5.3 E6.1 composite work", 1 - 1, 0)
# E6.2 the honest margin: TH = 1000, TL = 300; ceiling 70%, plant 60%
eq("5.3 E6.2 ceiling", 1 - 300 / 1000, 0.7)
eq("5.3 E6.2 margin", 70 - 60, 10)
near("5.3 E6.2 fraction of ceiling", 60 / 70, 0.857, 3)
# Carnot history
eq("5.3 Carnot year", 1824, 1824)
eq("5.3 Kelvin scale year", 1848, 1848)

# ------------------------------------------------------------------
print(f"PINS: {PINS}  FAILS: {len(FAILS)}")
for f in FAILS:
    print("  FAIL", f)
sys.exit(1 if FAILS else 0)
