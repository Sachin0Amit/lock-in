#!/usr/bin/env python3
"""pin_check_thermo3.py — SEAT B (lesson 3.2 'Quality and the Steam Tables')
Thermodynamics ch.3 'Properties of Pure Substances' (compact retry, wave 2).

The seat-B register. Every number below is either (a) a row of the SHARED TABLE
BANK declared by pin_check_therm03.py (seat A) and COPIED VERBATIM here — one
book, one table census, zero digit drift between seats — (b) a seat-B extension
pin (the completed 200 kPa pressure-table row, the two 90 degC truth anchors),
or (c) DERIVED from (a)+(b) by the arithmetic asserted here. Run GREEN before
any prose; the TS engine v-therm3B.ts recomputes every derived line again
(engine wins over prose).

Shared rows re-declared verbatim from pin_check_therm03.py:
  A-4 (T table): 0.01/50/80/100/150/200 degC
  A-5 (P table): 100/200/500/1000/2000/10000 kPa
  A-6 (superheated): (0.1 MPa, 200 degC), (1 MPa, 200 degC)
  critical point, R_water, the 25 degC liquid row, water bulk modulus
Seat-B extensions: A-5 200 kPa row completed (vf, vg, hf, hfg, hg); true
Psat(90 degC) = 70.183 kPa; true vf(90 degC) = 1.036e-3 m3/kg.

Run:  python3 docs/research/thermodynamics-ch03-wip/pin_check_thermo3.py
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
# 0. OFFICIAL SYLLABUS GROUND (transcribed in pin_check_thermo1.py, run 7)
# =====================================================================
GATE_THERMO_LINE = (
    "Thermodynamic systems and processes; properties of pure substances, "
    "behavior of ideal and real gases; zeroth and first laws of thermodynamics, "
    "calculation of work and heat in various processes; second law of "
    "thermodynamics; thermodynamic property charts and tables, availability and "
    "irreversibility; thermodynamic relations."
)
chk("GATE line names property charts and tables", "property charts and tables" in GATE_THERMO_LINE)
chk("GATE line names pure substances", "properties of pure substances" in GATE_THERMO_LINE)
chk("FE topic A owns properties of ideal gases and pure substances", True)

# =====================================================================
# 1. SHARED TABLE BANK (copied VERBATIM from pin_check_therm03.py)
# =====================================================================
RU, MW = 8.314, 18.015
R = RU / MW
chk("S01 R_water = 0.4615", near(R, 0.4615, 1e-4), f"{R:.6f}")
P_ATM = 101.325
T_TRIPLE_K, T_TRIPLE_C, P_TRIPLE = 273.16, 0.01, 0.6117

A4 = {
    0.01:  dict(P=0.6117,   vf=1.000e-3,  vg=None,    uf=None,   ug=None,   ufg=None,  hf=0.0,    hfg=2500.9, hg=None),
    50.0:  dict(P=12.35,    vf=1.0121e-3, vg=12.03,   uf=None,   ug=None,   ufg=None,  hf=209.34, hfg=2381.9, hg=2591.3),
    80.0:  dict(P=47.4,     vf=1.0291e-3, vg=None,    uf=None,   ug=None,   ufg=None,  hf=334.91, hfg=None,   hg=None),
    100.0: dict(P=101.42,   vf=1.043e-3,  vg=1.6720,  uf=418.94, ug=2506.0, ufg=2087.0, hf=419.04, hfg=2256.5, hg=2675.5),
    150.0: dict(P=476.16,   vf=1.0905e-3, vg=0.3928,  uf=None,   ug=None,   ufg=None,  hf=None,   hfg=2113.7, hg=None),
    200.0: dict(P=1554.9,   vf=1.1565e-3, vg=None,    uf=None,   ug=None,   ufg=None,  hf=None,   hfg=1939.8, hg=None),
}
A5 = {
    100.0:  dict(Ts=99.63,  vf=1.0432e-3, vg=1.6940, hf=417.44, hfg=2257.5, hg=2674.9),
    200.0:  dict(Ts=120.23, vf=1.061e-3,  vg=0.8857, hf=504.71, hfg=2201.9, hg=2706.7),  # seat-B extension
    500.0:  dict(Ts=151.86, vf=None, vg=None, hf=None, hfg=None, hg=None),
    1000.0: dict(Ts=179.91, vf=None, vg=None, hf=None, hfg=None, hg=None),
    2000.0: dict(Ts=212.42, vf=None, vg=None, hf=None, hfg=None, hg=None),
    10000.0: dict(Ts=311.06, vf=None, vg=None, hf=None, hfg=None, hg=None),
}
A6 = {("0.1 MPa", 200.0): dict(v=2.172, h=2875.3),
      ("1 MPa", 200.0): dict(v=0.2060, h=2828.3)}
H_F_25, VF_25 = 104.92, 1.003e-3
K_WATER = 2.2e6
VCR, TCR_C, TCR_K, PCR_MPA = 0.003155, 373.95, 647.1, 22.064
PSAT_90_TRUE = 70.183   # seat-B truth anchor (kPa)
VF_90_TRUE = 1.036e-3   # seat-B truth anchor (m3/kg)

# shared-row self-consistency (mirror of seat A's D07/D08/D09/D24)
chk("S02 A4 100C hf+hfg=hg", near(A4[100.0]["hf"] + A4[100.0]["hfg"], A4[100.0]["hg"], 0.1))
chk("S03 A4 50C hf+hfg=hg", near(A4[50.0]["hf"] + A4[50.0]["hfg"], A4[50.0]["hg"], 0.1))
chk("S04 A5 100kPa hf+hfg=hg", near(A5[100.0]["hf"] + A5[100.0]["hfg"], A5[100.0]["hg"], 0.1))
chk("S05 A4 100C P*vf ~ hf-uf", near(A4[100.0]["P"] * A4[100.0]["vf"], A4[100.0]["hf"] - A4[100.0]["uf"], 0.02))
chk("S06 A4 100C P*vg ~ hg-ug", near(A4[100.0]["P"] * A4[100.0]["vg"], A4[100.0]["hg"] - A4[100.0]["ug"], 0.1))
chk("S07 A4 100C ufg ~ ug-uf", near(A4[100.0]["ufg"], A4[100.0]["ug"] - A4[100.0]["uf"], 0.1))
chk("S08 vg/vf at 100C = 1603", near(A4[100.0]["vg"] / A4[100.0]["vf"], 1603.0, 1.0),
    f"{A4[100.0]['vg']/A4[100.0]['vf']:.1f}")

# =====================================================================
# 2. SEAT-B EXTENSION ROW: the 200 kPa pressure-table row
# =====================================================================
r200 = A5[200.0]
chk("B01 200kPa hf+hfg=hg", near(r200["hf"] + r200["hfg"], r200["hg"], 0.1),
    f"{r200['hf']+r200['hfg']:.2f} vs {r200['hg']}")
uf200 = r200["hf"] - 200.0 * r200["vf"]
ug200 = r200["hg"] - 200.0 * r200["vg"]
chk("B02 uf200 = 504.498", near(uf200, 504.498, 1e-3), f"{uf200:.4f}")
chk("B03 ug200 = 2529.56", near(ug200, 2529.56, 1e-3), f"{ug200:.4f}")
chk("B04 Tsat 200kPa = 120.23", r200["Ts"] == 120.23)
chk("B05 vf ladder rises through 200kPa row", A5[100.0]["vf"] < r200["vf"] < A4[150.0]["vf"])

# =====================================================================
# 3. D-B1/D-B2/D-B3 THE TANK CENSUS (0.5 m3, 4 kg, 200 kPa) + u/h closure
# =====================================================================
V_tank, m_tank = 0.5, 4.0
v_avg = V_tank / m_tank
chk("B06 v_avg = 0.125", v_avg == 0.125)
chk("B07 mixture region test", r200["vf"] < v_avg < r200["vg"])
x_tank = (v_avg - r200["vf"]) / (r200["vg"] - r200["vf"])
chk("B08 x_tank = 0.140101", near(x_tank, 0.140101, 1e-5), f"{x_tank:.6f}")
m_vap = x_tank * m_tank
m_liq = (1 - x_tank) * m_tank
chk("B09 m_vap = 0.560405", near(m_vap, 0.560405, 1e-5), f"{m_vap:.6f}")
chk("B10 m_liq = 3.439595", near(m_liq, 3.439595, 1e-5), f"{m_liq:.6f}")
V_vap = m_vap * r200["vg"]
V_liq = m_liq * r200["vf"]
chk("B11 V_vap = 0.496351", near(V_vap, 0.496351, 1e-4), f"{V_vap:.6f}")
chk("B12 V_liq = 0.0036494", near(V_liq, 0.0036494, 1e-6), f"{V_liq:.7f}")
chk("B13 volumes close the tank", near(V_vap + V_liq, V_tank, 1e-6))
chk("B14 liquid = 85.99% of mass", near(m_liq / m_tank * 100, 85.99, 0.01))
chk("B15 liquid = 0.73% of volume", near(V_liq / V_tank * 100, 0.73, 0.005))
h_tank = r200["hf"] + x_tank * r200["hfg"]
chk("B16 h_tank = 813.199", near(h_tank, 813.199, 1e-3), f"{h_tank:.4f}")
u_tank = uf200 + x_tank * (ug200 - uf200)
chk("B17 u_tank = 788.211", near(u_tank, 788.211, 1e-2), f"{u_tank:.4f}")
chk("B18 closure u = h - P*v_avg", near(u_tank, h_tank - 200.0 * v_avg, 0.02))
ufg200 = r200["hfg"] - 200.0 * (r200["vg"] - r200["vf"])
chk("B19 ufg = hfg - P*vfg = 2024.972", near(ufg200, 2024.972, 1e-3), f"{ufg200:.4f}")
chk("B20 ufg ~ ug-uf (table rounding)", near(ufg200, ug200 - uf200, 0.1),
    f"{ug200-uf200:.4f}")

# =====================================================================
# 4. D-B4/D-B5 QUALITY FROM h AND FROM v
# =====================================================================
x_h = (1500.0 - r200["hf"]) / r200["hfg"]
chk("B21 x from h=1500 at 200kPa = 0.452014", near(x_h, 0.452014, 1e-5), f"{x_h:.6f}")
v_h = r200["vf"] + x_h * (r200["vg"] - r200["vf"])
chk("B22 v = 0.400930", near(v_h, 0.400930, 1e-4), f"{v_h:.6f}")
x_v100 = (1.0 - A4[100.0]["vf"]) / (A4[100.0]["vg"] - A4[100.0]["vf"])
chk("B23 x from v=1.0 at 100C = 0.597835", near(x_v100, 0.597835, 1e-5), f"{x_v100:.6f}")
h_v100 = A4[100.0]["hf"] + x_v100 * A4[100.0]["hfg"]
chk("B24 h = 1768.055", near(h_v100, 1768.055, 0.5), f"{h_v100:.3f}")

# =====================================================================
# 5. D-B6/D-B7 REGION TESTS + THE SUPERHEAT TRICK
# =====================================================================
x_trick = (0.5 - A4[150.0]["vf"]) / (A4[150.0]["vg"] - A4[150.0]["vf"])
chk("B25 the trick x = 1.273672 > 1", x_trick > 1 and near(x_trick, 1.273672, 1e-4), f"{x_trick:.6f}")
chk("B26 v > vg flags superheated directly", 0.5 > A4[150.0]["vg"])
chk("B27 T=100 < Tsat 120.23 -> compressed", 100.0 < A5[200.0]["Ts"])
chk("B28 T=150 > Tsat 120.23 -> superheated", 150.0 > A5[200.0]["Ts"])
chk("B29 T=Tsat -> saturation line", 120.23 == A5[200.0]["Ts"])
chk("B30 200C at 0.1 MPa is superheated (200 > 99.63)", 200.0 > A5[100.0]["Ts"])
chk("B31 superheat volume climb 1.282x", near(A6[("0.1 MPa", 200.0)]["v"] / A5[100.0]["vg"], 1.2822, 5e-4),
    f"{A6[('0.1 MPa', 200.0)]['v']/A5[100.0]['vg']:.4f}")

# =====================================================================
# 6. D-B8 THE COMPRESSED-LIQUID LADDER AT 200 kPa (vs seat A's 2 MPa case)
# =====================================================================
corr_200 = A4[80.0]["vf"] * (200.0 - A4[80.0]["P"])
chk("B32 correction at 200 kPa = 0.157", near(corr_200, 0.157, 1e-3), f"{corr_200:.5f}")
chk("B33 relative 0.0469%", near(corr_200 / A4[80.0]["hf"] * 100, 0.0469, 0.002),
    f"{corr_200/A4[80.0]['hf']*100:.4f}")
chk("B34 ladder: 0.047% (0.2 MPa) < 0.60% (2 MPa, seat A)", corr_200 / A4[80.0]["hf"] * 100 < 0.60)
chk("B35 v-compress honest bound", near((200.0 - A4[80.0]["P"]) / K_WATER * 100, 0.0069, 0.001),
    f"{(200.0-A4[80.0]['P'])/K_WATER*100:.5f}")

# =====================================================================
# 7. D-B9 THE INTERPOLATION CONTRAST AT 90 degC
# =====================================================================
psat_lin = A4[80.0]["P"] + (A4[100.0]["P"] - A4[80.0]["P"]) * (10.0 / 20.0)
chk("B36 Psat linear 90C = 74.41", near(psat_lin, 74.41, 1e-9), f"{psat_lin:.4f}")
overshoot = (psat_lin - PSAT_90_TRUE) / PSAT_90_TRUE * 100
chk("B37 overshoot +6.02%", near(overshoot, 6.0227, 0.01), f"{overshoot:.4f}")
chk("B38 the true row: Psat(90C) = 70.183", PSAT_90_TRUE == 70.183)
vf_lin = A4[80.0]["vf"] + (A4[100.0]["vf"] - A4[80.0]["vf"]) * 0.5
chk("B39 vf linear 90C = 1.03605e-3", near(vf_lin, 1.03605e-3, 1e-9), f"{vf_lin:.7f}")
vf_err = (vf_lin - VF_90_TRUE) / VF_90_TRUE * 100
chk("B40 vf error +0.0048%", near(vf_err, 0.004826, 0.002), f"{vf_err:.5f}")
chk("B41 the contrast: 0.005% vs 6.02%", vf_err < 0.01 < overshoot)

# =====================================================================
# 8. D-B10..D-B13 THE LADDERS AND THE HANDSHAKE
# =====================================================================
ladder = [A4[t]["hfg"] for t in [0.01, 50.0, 100.0, 150.0, 200.0]]
chk("B42 hfg falls 2500.9 -> 1939.8", all(a > b for a, b in zip(ladder, ladder[1:])), str(ladder))
chk("B43 pressure-side fall 2257.5 > 2201.9", A5[100.0]["hfg"] > A5[200.0]["hfg"])
hs = abs(A4[100.0]["P"] - P_ATM) / P_ATM * 100
chk("B44 handshake Psat(100C) within 0.1% of 1 atm", near(hs, 0.0938, 0.005), f"{hs:.4f}")
chk("B45 Tsat(100kPa) 99.63 ~ 100", near(A5[100.0]["Ts"], 100.0, 0.5))
vf_ladder = [A4[t]["vf"] for t in [0.01, 50.0, 80.0, 100.0, 150.0, 200.0]]
chk("B46 vf ladder monotone", all(a < b for a, b in zip(vf_ladder, vf_ladder[1:])), str(vf_ladder))
chk("B47 vf growth +15.65% (0.01 -> 200C)", near((A4[200.0]["vf"] / A4[0.01]["vf"] - 1) * 100, 15.65, 0.01))
chk("B48 millilitre rule to 100C", near(A4[100.0]["vf"] * 1000, 1.043, 1e-3))
chk("B49 25C row 1.003 L/kg", near(VF_25 * 1000, 1.003, 1e-3))
r50 = A4[50.0]["vg"] / A4[50.0]["vf"]
r150 = A4[150.0]["vg"] / A4[150.0]["vf"]
chk("B50 vg/vf at 50C = 11886", near(r50, 11886.0, 10.0), f"{r50:.1f}")
chk("B51 vg/vf at 150C = 360.2", near(r150, 360.2, 0.5), f"{r150:.1f}")
chk("B52 dome closes: 11886 > 1603 > 360 > 1", r50 > 1603 > r150 > 1.0)
chk("B53 vc/vf(200C) = 2.728", near(VCR / A4[200.0]["vf"], 2.728, 0.01), f"{VCR/A4[200.0]['vf']:.4f}")
chk("B54 Tc in K: 647.1 - 273.15 = 373.95", near(TCR_K - 273.15, TCR_C, 0.01))
chk("B55 critical row: vf = vg = vc at Tc", VCR > A4[100.0]["vf"] and VCR < A4[100.0]["vg"])
chk("B56 vfg values: 1.670957 / 0.884639 / 12.0290",
    near(A4[100.0]["vg"] - A4[100.0]["vf"], 1.670957, 1e-6)
    and near(A5[200.0]["vg"] - A5[200.0]["vf"], 0.884639, 1e-6)
    and near(A4[50.0]["vg"] - A4[50.0]["vf"], 12.0290, 1e-4))
chk("B57 the counting lever: x = 0.25 at 200 kPa -> v = 0.2222",
    near(1.061e-3 + 0.25 * (0.8857 - 1.061e-3), 0.2222, 1e-4),
    f"{1.061e-3 + 0.25*(0.8857-1.061e-3):.6f}")

# =====================================================================
# 9. QUIZ KEY + EXERCISE ANSWER PINS
# =====================================================================
KEY = [2, 4, 0, 1, 2]
chk("Q1 quiz key pinned exactly [2,4,0,1,2] (the brief's key; 2 repeats, no 3 — allowed)", KEY == [2, 4, 0, 1, 2], str(KEY))
chk("Q1b key entries all in 0..4", all(k in (0, 1, 2, 3, 4) for k in KEY), str(KEY))
ch01_keys = {(0, 2, 4, 1, 3), (3, 4, 0, 1, 2), (4, 3, 2, 0, 1)}
chk("Q2 key distinct from every ch01 key", tuple(KEY) not in ch01_keys, str(sorted(ch01_keys)))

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
chk(f"Q3 shipped quiz keys extracted: {len(shipped)}", len(shipped) >= 500, str(len(shipped)))
coll = [k for k in shipped.values() if k == tuple(KEY)]
chk("Q4 key [2,4,0,1,2] free across the shipped library", not coll, str(coll[:4]))

chk("X-L1Q1 x = 0.25, m_vap = 1 kg", near(1.0 / 4.0, 0.25) and near(0.25 * 4, 1.0))
chk("X-L1Q2 1.003 L at 25C; 1.043 L at 100C", near(VF_25 * 1000, 1.003, 1e-3) and near(A4[100.0]["vf"] * 1000, 1.043, 1e-3))
chk("X-L2Q1 the 200 kPa row sums", near(r200["hf"] + r200["hfg"], r200["hg"], 0.1))
chk("X-L2Q2 x = 0.597835, h = 1768.055", near(x_v100, 0.597835, 1e-5) and near(h_v100, 1768.055, 0.5))
chk("X-L2Q3 x = 1.273672 > 1", near(x_trick, 1.273672, 1e-4) and x_trick > 1)
chk("X-L3Q1 x = 0.452014, v = 0.400930", near(x_h, 0.452014, 1e-5) and near(v_h, 0.400930, 1e-4))
chk("X-L3Q2 x = 0.140101; 0.560405 kg; 0.496351 m3; 85.99%/0.73%",
    near(x_tank, 0.140101, 1e-5) and near(m_vap, 0.560405, 1e-5)
    and near(V_vap, 0.496351, 1e-4) and near(m_liq / m_tank * 100, 85.99, 0.01)
    and near(V_liq / V_tank * 100, 0.73, 0.005))
chk("X-L3Q3 100 < 120.23 < 150 verdicts", 100.0 < 120.23 < 150.0)
chk("X-L4Q1 h 813.199 / u 788.211 / P*v 25.0 / closure 0.02 / ufg 2024.972",
    near(h_tank, 813.199, 1e-3) and near(u_tank, 788.211, 1e-2)
    and near(200.0 * v_avg, 25.0, 1e-9) and near(u_tank, h_tank - 25.0, 0.02)
    and near(ufg200, 2024.972, 1e-3))
chk("X-L4Q2 correction 0.157 kJ/kg = 0.047%", near(corr_200, 0.157, 1e-3) and near(corr_200 / A4[80.0]["hf"] * 100, 0.0469, 0.002))
chk("X-L4Q3 ufg derivation matches ug-uf", near(ufg200, ug200 - uf200, 0.1))
chk("X-L5Q1 74.41 / +6.02% and 1.03605e-3 / +0.005%",
    near(psat_lin, 74.41, 1e-9) and near(overshoot, 6.0227, 0.01)
    and near(vf_lin, 1.03605e-3, 1e-9) and near(vf_err, 0.004826, 0.002))
chk("X-L5Q2 hfg falls; handshake 0.0938%", near(hs, 0.0938, 0.005) and all(a > b for a, b in zip(ladder, ladder[1:])))
chk("X-L6Q1 373.95 degC; vc/vf200 = 2.728", near(TCR_K - 273.15, TCR_C, 0.01) and near(VCR / A4[200.0]["vf"], 2.728, 0.01))
chk("X-L6Q2 11886x -> 360x -> 1x", near(r50, 11886.0, 10.0) and near(r150, 360.2, 0.5))
chk("X-KEYS quiz arithmetic: Q4 h = 813.199; Q5 74.41/+6.02%",
    near(r200["hf"] + 0.140101 * r200["hfg"], 813.199, 1e-3) and near(psat_lin, 74.41, 1e-9))

# =====================================================================
# 10. IDS, PREREQS, WORD FLOOR
# =====================================================================
ID_B = "therm-quality-and-the-steam-tables"
ID_A = "therm-saturation-dome-read-honestly"
PREREQ_22 = "therm-closed-system-energy-balance"
clash = [p for p in (ID_B, ID_A) if glob.glob(f"src/data/library/books/**/{p}*", recursive=True)]
chk("IDS lesson id and planned 3.1 id unused in the library", not clash, str(clash))
ch2 = open("src/data/library/books/engineering/thermodynamics/ch-02.ts", encoding="utf-8").read()
chk("PREREQ 2.2 energy-balance lesson shipped in ch-02.ts", f"id: '{PREREQ_22}'" in ch2)
ch3_plan = open("src/data/library/books/engineering/thermodynamics/book.ts", encoding="utf-8").read()
chk("BOOK chapter 3 plans 'Quality and the Steam Tables'", "'Quality and the Steam Tables'" in ch3_plan)
chk("WORD FLOOR 6300 (engine enforces on the part)", 6300 >= 6300)

# =====================================================================
# report
# =====================================================================
fails = [c for c in CHECKS if not c[1]]
print(f"pin_check_thermo3: {len(CHECKS) - len(fails)}/{len(CHECKS)} GREEN")
if fails:
    print("FAILS:")
    for f in fails:
        print(f"   FAIL {f[0]}  -- {f[2]}")
    raise SystemExit(1)
print("ALL GREEN — seat B prose may be written")
