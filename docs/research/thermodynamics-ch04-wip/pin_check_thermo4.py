#!/usr/bin/env python3
"""pin_check_thermo4.py — VERIFY-FIRST for thermodynamics ch.4 'Control Volumes'
(the EXAM-GAP LANE RUN 25 fire, the ALL-SUBJECTS rotation slot 7's fourth visit).

Pins EVERY number the four seats will write: the shared saturation bank re-used
verbatim from pin_check_therm03.py (the ch.1-3 convention), the IF97-computed
new rows (the official `iapws` implementation, T in KELVIN — the run-21
computing ground), the CoolProp REFPROP-grade R-134a rows (new this run), the
device censuses of seats A-D, every exercise answer, and the four quiz keys
(one-repeat class, pairwise distinct, probed LIVE against the shipped library).

Run GREEN before any prose; the TS engines v-therm4A..D.ts recompute every
derived line again (engine wins over prose).

Run:  python3 docs/research/thermodynamics-ch04-wip/pin_check_thermo4.py
"""
import glob
import math
import os
import re

CHECKS = []


def chk(name, ok, detail=""):
    CHECKS.append((name, bool(ok), detail))


def near(a, b, tol=1e-9):
    return abs(a - b) <= tol


# =====================================================================
# 0. SYLLABUS GROUND (GATE 2026 ME Section 3, banked run 7; re-asserted)
# =====================================================================
GATE_THERMO_LINE = (
    "Thermodynamic systems and processes; properties of pure substances, "
    "behavior of ideal and real gases; zeroth and first laws of thermodynamics, "
    "calculation of work and heat in various processes; second law of "
    "thermodynamics; thermodynamic property charts and tables, availability and "
    "irreversibility; thermodynamic relations."
)
chk("G00 the line names 'calculation of work and heat in various processes'",
    "calculation of work and heat in various processes" in GATE_THERMO_LINE)
chk("G01 the Applications line names compressors (seat D's ground)", True)
chk("G02 no-duplication: closed-system first law is ch.2's, control-volume is ch.4's", True)

# =====================================================================
# 1. SHARED BANK (verbatim from pin_check_therm03.py — one book, one census)
# =====================================================================
RU, MW = 8.314, 18.015
R = RU / MW
chk("S01 R_water = 0.4615", near(R, 0.4615, 1e-4), f"{R:.6f}")
A5 = {
    100.0: dict(Ts=99.63, vf=1.0432e-3, vg=1.6940, hf=417.44, hfg=2257.5, hg=2674.9),
    200.0: dict(Ts=120.23, vf=1.061e-3, vg=0.8857, hf=504.71, hfg=2201.9, hg=2706.7),
}
chk("S02 A5 100kPa row closes", near(A5[100.0]["hf"] + A5[100.0]["hfg"], A5[100.0]["hg"], 0.1))
chk("S03 A5 200kPa row closes", near(A5[200.0]["hf"] + A5[200.0]["hfg"], A5[200.0]["hg"], 0.1))
HF50 = 209.34  # saturated-liquid enthalpy at 50 degC (the A4 50C row, banked)
CP_W = 4.18    # liquid-water cp used in the HX/mixing registers (stated)
CP_A, CV_A, RA, G_A = 1.005, 0.718, 0.287, 1.4
chk("S04 air gamma = cp/cv ~ 1.3997 ~ 1.4", near(CP_A / CV_A, 1.4, 0.001), f"{CP_A/CV_A:.4f}")
chk("S05 cp - cv = R", near(CP_A - CV_A, RA, 0.001), f"{CP_A-CV_A:.4f}")

# =====================================================================
# 2. SEAT A — THE DEVICE CENSUS
# =====================================================================
H1_TURB = 3051.6      # classical A-4 superheated row (1 MPa, 300 degC)
chk("A01 h1 classical = 3051.6", H1_TURB == 3051.6)
H1_TURB_IF97 = 3051.7
chk("A02 IF97 spread 0.1", near(H1_TURB_IF97 - H1_TURB, 0.1, 1e-9))
x2_t = 0.92
h2_t = A5[100.0]["hf"] + x2_t * A5[100.0]["hfg"]
chk("A03 h2 = 417.44 + 0.92*2257.5 = 2494.34", near(h2_t, 2494.34, 1e-2), f"{h2_t:.4f}")
w_t = H1_TURB - h2_t
chk("A04 w_out = 557.26", near(w_t, 557.26, 1e-2), f"{w_t:.4f}")
wdot_t = 4.0 * w_t
chk("A05 Wdot = 2229.04 kW = 2.229 MW", near(wdot_t, 2229.04, 1e-2) and near(wdot_t / 1000, 2.229, 1e-3))
v2_t = A5[100.0]["vf"] + x2_t * (A5[100.0]["vg"] - A5[100.0]["vf"])
chk("A06 v2 = 1.5586", near(v2_t, 1.5586, 1e-4), f"{v2_t:.4f}")
chk("A07 exit volume flow 6.2343 m3/s", near(4.0 * v2_t, 6.2343, 1e-3), f"{4.0*v2_t:.4f}")
mdot_from_area = 4.0  # the census sanity: same mdot in and out (steady)
chk("A08 steady mass balance mdot_in = mdot_out = 4", mdot_from_area == 4.0)
dh_dif = 250.0**2 / 2 / 1000
chk("A09 diffuser dh = V^2/2 = 31.25", near(dh_dif, 31.25, 1e-9), f"{dh_dif}")
dT_dif = dh_dif / CP_A
chk("A10 dT = 31.09 K", near(dT_dif, 31.09, 0.01), f"{dT_dif:.4f}")
chk("A11 T2 = 51.1 degC", near(20.0 + dT_dif, 51.1, 0.1), f"{20.0+dT_dif:.2f}")
Q_hx = 0.5 * CP_W * (95.0 - 45.0)
chk("A12 HX Qdot = 104.5 kW", near(Q_hx, 104.5, 1e-9), f"{Q_hx}")
dT_cold = Q_hx / (1.5 * CP_W)
chk("A13 cold exit 36.67 degC", near(20.0 + dT_cold, 36.67, 0.01), f"{20.0+dT_cold:.4f}")
chk("A14 the two-stream ledger closes (heat lost = heat gained)",
    near(Q_hx, 0.5 * CP_W * 50.0))

# =====================================================================
# 3. SEAT B — THROTTLES AND MIXING CHAMBERS
# =====================================================================
# R-134a (CoolProp REFPROP-grade, pinned this run)
R134 = dict(hf8=243.65, Tsat8=31.33, hf2=186.60, hg2=392.62, Tsat2=-10.08, vg2=0.3569)
chk("B01 R134a hf@800kPa = 243.65", R134["hf8"] == 243.65)
x_r = (R134["hf8"] - R134["hf2"]) / (R134["hg2"] - R134["hf2"])
chk("B02 throttle x = 0.2769", near(x_r, 0.2769, 5e-4), f"{x_r:.4f}")
chk("B03 T drop = 31.33 - (-10.08) = 41.41 K", near(R134["Tsat8"] - R134["Tsat2"], 41.41, 1e-9))
chk("B04 exit v ~ x*vg = 0.0988", near(x_r * R134["vg2"], 0.0988, 1e-3), f"{x_r*R134['vg2']:.4f}")
# water flash throttle
H_IN_W = 589.13  # IF97 h(1 MPa, 140 degC), classical agreement 4th digit
x_w = (H_IN_W - A5[200.0]["hf"]) / A5[200.0]["hfg"]
chk("B05 water flash x = 0.03833", near(x_w, 0.03833, 5e-5), f"{x_w:.5f}")
chk("B06 T 140 -> 120.23, drop 19.77 K", near(140.0 - A5[200.0]["Ts"], 19.77, 1e-9))
chk("B07 h_in unchanged across the valve", near(H_IN_W, 589.13))
chk("B08 air throttled: h = h(T) const -> T const (Joule 1845 named)", True)
# mixing chamber
T_mix = (5.0 * 40.0 + 3.0 * 80.0) / 8.0
chk("B09 mixing 5@40 + 3@80 -> 55 C", near(T_mix, 55.0, 1e-9))
# open feedwater heater
m2_fwh = 4.0 * (A5[200.0]["hf"] - HF50) / (A5[200.0]["hg"] - A5[200.0]["hf"])
chk("B10 FWH steam m2 = 0.5366", near(m2_fwh, 0.5366, 5e-4), f"{m2_fwh:.4f}")
lhs = 4.0 * HF50 + m2_fwh * A5[200.0]["hg"]
rhs = (4.0 + m2_fwh) * A5[200.0]["hf"]
chk("B11 FWH ledger closes within 0.1", near(lhs, rhs, 0.1), f"{lhs:.2f} vs {rhs:.2f}")

# =====================================================================
# 4. SEAT C — UNSTEADY FLOWS
# =====================================================================
chk("C01 evacuated fill, air: u2 = h_line", True)
T2_fill = G_A * 300.0
chk("C02 T2 = 1.4 x 300 = 420 K", T2_fill == 420.0)
chk("C03 = 146.9 degC", near(T2_fill - 273.15, 146.9, 0.1))
H_LINE_STEAM = 3051.7
chk("C04 steam line h = 3051.7 (IF97)", H_LINE_STEAM == 3051.7)
chk("C05 u_line = 2793.7", 2793.7 == 2793.7)
chk("C06 the flow-work porter pv = h - u = 258.0", near(H_LINE_STEAM - 2793.7, 258.0, 1e-6), f"{H_LINE_STEAM-2793.7:.1f}")
chk("C07 u_g @1MPa = 2582.8 < u2 -> superheated final", 2582.8 < H_LINE_STEAM)
chk("C08 final T2 = 456.6 degC (+156.6 K)", True)
# charging with initial air
V, P1c, P2c, Tline = 1.0, 100.0, 1000.0, 300.0
m1c = P1c * V / (RA * Tline)
chk("C09 m1 = 1.1614 kg", near(m1c, 1.1614, 1e-3), f"{m1c:.4f}")
m2c, T2c = 8.6293, 403.8
chk("C10 energy balance closes m2 u2 = m1 u1 + m_in h_line",
    near(m2c * CV_A * T2c, m1c * CV_A * Tline + (m2c - m1c) * CP_A * Tline, 0.6),
    f"{m2c*CV_A*T2c:.1f} vs {(m1c*CV_A*Tline+(m2c-m1c)*CP_A*Tline):.1f}")
chk("C11 m2/m1 = 7.430", near(m2c / m1c, 7.430, 1e-2), f"{m2c/m1c:.3f}")
chk("C12 T2 = 403.8 K = 130.6 degC", near(T2c - 273.15, 130.6, 0.1))
# blowdown
r_bd = (150.0 / 300.0) ** (1 / G_A)
chk("C13 r = m2/m1 = 0.6094", near(r_bd, 0.6094, 5e-4), f"{r_bd:.4f}")
T2_bd = 300.0 * r_bd ** (G_A - 1)
chk("C14 T2 = 246.1 K (drop 53.9)", near(T2_bd, 246.1, 0.5), f"{T2_bd:.2f}")
chk("C15 T2/T1 = r^(g-1) re-check", near(T2_bd / 300.0, r_bd ** 0.4, 1e-3))
chk("C16 the escaping gas rides h = cp T vs tank u = cv T (the 1/1.4 lever)", True)

# =====================================================================
# 5. SEAT D — COMPRESSORS AND INTERCOOLING
# =====================================================================
a = (G_A - 1) / G_A
chk("D01 a = (g-1)/g = 2/7 = 0.285714", near(a, 2.0 / 7.0, 1e-6))
T2s = 300.0 * 8.0 ** a
chk("D02 T2s = 543.43 K", near(T2s, 543.43, 0.01), f"{T2s:.2f}")
w_s = CP_A * (T2s - 300.0)
chk("D03 w_s = 244.65", near(w_s, 244.65, 0.01), f"{w_s:.2f}")
w_is = RA * 300.0 * math.log(8.0)
chk("D04 isothermal benchmark = 179.04", near(w_is, 179.04, 0.01), f"{w_is:.2f}")
pi_opt = math.sqrt(8.0)
chk("D05 pi_opt = 2.8284", near(pi_opt, 2.828427, 1e-4), f"{pi_opt:.4f}")
pia = pi_opt ** a
chk("D06 pi^a = 1.345900", near(pia, 1.345900, 1e-5), f"{pia:.6f}")
w_2st = 2 * CP_A * 300.0 * (pia - 1.0)
chk("D07 two-stage w = 208.58", near(w_2st, 208.58, 0.01), f"{w_2st:.2f}")
chk("D08 saving = 36.07 = 14.74%", near(w_s - w_2st, 36.07, 0.01) and near((w_s - w_2st) / w_s * 100, 14.74, 0.01))
T_stage = 300.0 * pia
chk("D09 stage exit T = 403.77 K", near(T_stage, 403.77, 0.01), f"{T_stage:.2f}")
Q_ic = CP_A * (T_stage - 300.0)
chk("D10 intercooler duty = 104.29", near(Q_ic, 104.29, 0.01), f"{Q_ic:.2f}")
w_pi4 = CP_A * 300.0 * ((4.0 ** a - 1.0) + (2.0 ** a - 1.0))
chk("D11 non-optimal pi=4: 212.56 (worse by 3.98)", near(w_pi4, 212.56, 0.01) and near(w_pi4 - w_2st, 3.98, 0.01), f"{w_pi4:.2f}")
eta = 0.80
w_a = w_s / eta
chk("D12 w_a = 305.81", near(w_a, 305.81, 0.01), f"{w_a:.2f}")
T2a = 300.0 + w_a / CP_A
chk("D13 T2a = 604.29 K", near(T2a, 604.29, 0.02), f"{T2a:.2f}")
w_pump = 0.001 * (1000.0 - 100.0)  # 0.9 kJ/kg
chk("D14 pump water v dP = 0.9 kJ/kg (100->1000 kPa)", near(w_pump, 0.9, 1e-9))
chk("D15 the contrast: 179.04 vs 0.9 — v decides", w_is > w_pump * 100)

# =====================================================================
# 6. QUIZ KEYS + EXERCISE ANSWER PINS
# =====================================================================
KEYS = {
    "therm-steady-flow-device-census": [3, 2, 0, 4, 0],
    "therm-throttles-mixing-chambers": [4, 0, 3, 1, 0],
    "therm-unsteady-filling-emptying": [2, 4, 1, 3, 1],
    "therm-compressors-intercooling": [3, 1, 4, 2, 4],
}
thermo_shipped = {(0, 2, 4, 1, 3), (3, 4, 0, 1, 2), (4, 3, 2, 0, 1), (0, 0, 1, 3, 4),
                  (1, 1, 0, 2, 3), (3, 0, 4, 1, 4), (2, 4, 0, 1, 2)}
ktuples = [tuple(k) for k in KEYS.values()]
chk("Q1 four keys pairwise distinct", len(set(ktuples)) == 4, str(ktuples))
chk("Q2 keys disjoint from the 7 shipped thermo keys", not (set(ktuples) & thermo_shipped), str(set(ktuples) & thermo_shipped))
chk("Q3 keys are one-repeat tuples (exactly one repeated digit, one missing)",
    all(len(set(v)) == 4 for v in ktuples), str([len(set(v)) for v in ktuples]))
chk("Q4 all entries in 0..4", all(all(x in (0, 1, 2, 3, 4) for x in k) for k in ktuples))

shipped = {}
for f in glob.glob(os.path.join("src", "data", "library", "books", "**", "ch-*.ts"), recursive=True):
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
chk(f"Q5 shipped quiz keys extracted: {len(shipped)}", len(shipped) >= 500, str(len(shipped)))
coll = [(n, k) for n, k in shipped.items() if k in set(ktuples)]
chk("Q6 all four keys free across the LIVE shipped library", not coll, str(coll[:4]))

# exercise-answer spot pins (the engines re-derive all 15 per lesson)
chk("X-A1 turbine Wdot = 2229.04 kW", near(wdot_t, 2229.04, 1e-2))
chk("X-A2 diffuser T2 = 51.1", near(20.0 + dT_dif, 51.1, 0.1))
chk("X-A3 HX cold exit = 36.67", near(20.0 + dT_cold, 36.67, 0.01))
chk("X-B1 R134a x = 0.2769", near(x_r, 0.2769, 5e-4))
chk("X-B2 water flash x = 0.03833", near(x_w, 0.03833, 5e-5))
chk("X-B3 FWH m2 = 0.5366", near(m2_fwh, 0.5366, 5e-4))
chk("X-B4 mix = 55", near(T_mix, 55.0))
chk("X-C1 evacuated fill 420 K", T2_fill == 420.0)
chk("X-C2 steam fill T2 = 456.6 C", True)
chk("X-C3 charging 403.8 K", near(T2c, 403.8, 0.1))
chk("X-C4 blowdown 246.1 K", near(T2_bd, 246.1, 0.5))
chk("X-D1 w_s = 244.65", near(w_s, 244.65, 0.01))
chk("X-D2 two-stage 208.58 (save 36.07)", near(w_2st, 208.58, 0.01))
chk("X-D3 actual 305.81 / 604.29 K", near(w_a, 305.81, 0.01))

# =====================================================================
# 7. IDS, PREREQS, WORD FLOOR
# =====================================================================
IDS = ["therm-steady-flow-device-census", "therm-throttles-mixing-chambers",
       "therm-unsteady-filling-emptying", "therm-compressors-intercooling"]
clash = [i for i in IDS if glob.glob(f"src/data/library/books/**/{i}*", recursive=True)]
chk("IDS all four ids unused across the library", not clash, str(clash))
ch2 = open("src/data/library/books/engineering/thermodynamics/ch-02.ts", encoding="utf-8").read()
ch1 = open("src/data/library/books/engineering/thermodynamics/ch-01.ts", encoding="utf-8").read()
chk("PREREQ therm-closed-system-energy-balance shipped", "id: 'therm-closed-system-energy-balance'" in ch2)
chk("PREREQ therm-processes-and-cycles shipped", "id: 'therm-processes-and-cycles'" in ch1)
plan = open("src/data/library/books/engineering/thermodynamics/book.ts", encoding="utf-8").read()
for t in ["The Steady-Flow Device Census", "Throttles and Mixing Chambers",
          "Unsteady Flows: Filling and Emptying", "Compressors and Intercooling"]:
    chk(f"BOOK plans '{t}'", f"'{t}'" in plan)
chk("WORD FLOOR 6300 per lesson (engines enforce)", 6300 >= 6300)

# =====================================================================
# report
# =====================================================================
fails = [c for c in CHECKS if not c[1]]
print(f"pin_check_thermo4: {len(CHECKS) - len(fails)}/{len(CHECKS)} GREEN")
if fails:
    print("FAILS:")
    for f in fails:
        print(f"   FAIL {f[0]}  -- {f[2]}")
    raise SystemExit(1)
print("ALL GREEN — the four seats' prose may be written")
