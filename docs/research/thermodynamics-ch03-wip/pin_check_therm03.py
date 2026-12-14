#!/usr/bin/env python3
"""pin_check_therm03.py — SEAT A (lesson 3.1 'The Saturation Dome Read Honestly')
Thermodynamics ch.3 'Properties of Pure Substances' (compact retry, wave 2).

The spec register: every number below is either (a) a pinned table row from the
cengel-a4-a5-saturation-tables bank (saturated water: temperature table rows at
0.01/50/80/100/150/200 degC + critical point; pressure-table rows at 0.1/0.2/0.5/1/2/10 MPa;
superheated rows at 0.1 MPa 200 degC and 1 MPa 200 degC), (b) a pinned SI bank constant
(R_u = 8.314, the triple point 273.16 K, water M = 18.015), or (c) DERIVED from (a)+(b)
by the arithmetic asserted here. Run GREEN before any prose; the TS engine re-computes
every derived line again (engine wins over prose).
"""
import math

fails = []
def chk(name, ok, detail=""):
    if not ok:
        fails.append(f"{name} {detail}")

def near(a, b, tol=1e-9):
    return abs(a - b) <= tol

# ---------------- pinned constants (si-brochure-2019 bank) ----------------
RU = 8.314            # kJ/kmol·K, exact to the digits pinned
MW = 18.015           # kg/kmol, water
R = RU / MW           # kJ/kg·K
chk("E01 R_water", near(R, 0.4615, 1e-4), f"{R:.6f}")
T_TRIPLE_K = 273.16   # exact by the pre-2019 kelvin definition
T_TRIPLE_C = 0.01
P_TRIPLE = 0.6117     # kPa
P_ATM = 101.325       # kPa

# ---------------- pinned A-4 rows (temperature table) ----------------
# T: P_sat, v_f, v_g, u_f, u_g, u_fg, h_f, h_fg, h_g  (kJ/kg, m3/kg; None = not pinned)
A4 = {
    0.01:  dict(P=0.6117,   vf=1.000e-3, vg=None,     uf=None,   ug=None,   ufg=None,  hf=0.0,    hfg=2500.9, hg=None),
    50.0:  dict(P=12.35,    vf=1.0121e-3, vg=12.03,   uf=None,   ug=None,   ufg=None,  hf=209.34, hfg=2381.9, hg=2591.3),
    80.0:  dict(P=47.4,     vf=1.0291e-3, vg=None,    uf=None,   ug=None,   ufg=None,  hf=334.91, hfg=None,   hg=None),
    100.0: dict(P=101.42,   vf=1.043e-3,  vg=1.6720,  uf=418.94, ug=2506.0, ufg=2087.0, hf=419.04, hfg=2256.5, hg=2675.5),
    150.0: dict(P=476.16,   vf=1.0905e-3, vg=0.3928,  uf=None,   ug=None,   ufg=None,  hf=None,   hfg=2113.7, hg=None),
    200.0: dict(P=1554.9,   vf=1.1565e-3, vg=None,    uf=None,   ug=None,   ufg=None,  hf=None,   hfg=1939.8, hg=None),
}
VCR, TCR_C, TCR_K, PCR_MPA = 0.003155, 373.95, 647.1, 22.064  # critical point of water

# ---------------- pinned A-5 rows (pressure table) ----------------
A5 = {  # kPa: T_sat, vf, vg, hf, hfg, hg
    100.0:  dict(Ts=99.63,  vf=1.0432e-3, vg=1.6940, hf=417.44, hfg=2257.5, hg=2674.9),
    200.0:  dict(Ts=120.23, vf=None, vg=None, hf=None, hfg=None, hg=None),
    500.0:  dict(Ts=151.86, vf=None, vg=None, hf=None, hfg=None, hg=None),
    1000.0: dict(Ts=179.91, vf=None, vg=None, hf=None, hfg=None, hg=None),
    2000.0: dict(Ts=212.42, vf=None, vg=None, hf=None, hfg=None, hg=None),
    10000.0: dict(Ts=311.06, vf=None, vg=None, hf=None, hfg=None, hg=None),
}
# ---------------- pinned A-6 rows (superheated) ----------------
A6 = { ("0.1 MPa", 200.0): dict(v=2.172, h=2875.3),
       ("1 MPa",  200.0): dict(v=0.2060, h=2828.3) }
H_F_25, VF_25 = 104.92, 1.003e-3      # A-4 row at 25 degC (liquid)
K_WATER = 2.2e6                        # kPa, water bulk modulus (physics standard)

# ---------------- derived censuses ----------------
# D01 gas constant
chk("D01 R = 0.4615", near(R, 0.4615, 1e-4), f"{R:.6f}")

# D02 the 100 degC volume jump
r100 = A4[100.0]["vg"] / A4[100.0]["vf"]
chk("D02 vg/vf at 100C = 1603", near(r100, 1603.0, 1.0), f"{r100:.1f}")

# D03 liquid line near-vertical: v_f growth 0.01 -> 100 degC
chk("D03 vf growth 4.3%", near((A4[100.0]["vf"] / A4[0.01]["vf"] - 1) * 100, 4.3, 0.05))

# D04/D05 boil-leg split at the 101.42 kPa isobar
Wb = A4[100.0]["P"] * (A4[100.0]["vg"] - A4[100.0]["vf"])
dU = A4[100.0]["ug"] - A4[100.0]["uf"]
chk("D04 W_boil = 169.47", near(Wb, 169.47, 1e-2), f"{Wb:.4f}")
chk("D05 dU_boil = 2087.06", near(dU, 2087.06, 1e-9), f"{dU:.4f}")

# D06 the identity Q = dU + W = h_fg (first law closes on the flat line)
chk("D06 dU + W = 2256.53 vs h_fg 2256.5", near(dU + Wb, 2256.5, 0.1), f"{dU + Wb:.4f}")

# D07 table self-consistency: h_f + h_fg = h_g
chk("D07a 100C row", near(A4[100.0]["hf"] + A4[100.0]["hfg"], A4[100.0]["hg"], 0.1))
chk("D07b 50C row",  near(A4[50.0]["hf"] + A4[50.0]["hfg"], A4[50.0]["hg"], 0.1))

# D08/D09 the h - u = P v bridges on the 100 degC row
chk("D08 P vf = 0.1058 vs hf-uf 0.10", near(A4[100.0]["P"] * A4[100.0]["vf"], A4[100.0]["hf"] - A4[100.0]["uf"], 0.02))
chk("D09 P vg = 169.57 vs hg-ug 169.5", near(A4[100.0]["P"] * A4[100.0]["vg"], A4[100.0]["hg"] - A4[100.0]["ug"], 0.1))
chk("D09b u_fg row 2087.0 vs 2087.06", near(A4[100.0]["ufg"], dU, 0.1))

# D10 h_fg decay fractions of the triple-point value
for T, frac in [(50.0, 0.9524), (100.0, 0.9023), (150.0, 0.8452), (200.0, 0.7756)]:
    f = A4[T]["hfg"] / A4[0.01]["hfg"]
    chk(f"D10 h_fg frac at {T}", near(f, frac, 5e-4), f"{f:.4f}")

# D11 the decay steepens per 50 K
drops = [A4[a]["hfg"] - A4[b]["hfg"] for a, b in [(0.01, 50.0), (50.0, 100.0), (100.0, 150.0), (150.0, 200.0)]]
chk("D11 drops 119.0/125.4/142.8/173.9", all(near(x, y, 0.05) for x, y in zip(drops, [119.0, 125.4, 142.8, 173.9])), f"{drops}")
chk("D11b monotone steepening", drops == sorted(drops))

# D12 the 200-L kettle: quality from the lever rule
V, m, T = 0.200, 1.0, 100.0
v = V / m
x = (v - A4[T]["vf"]) / (A4[T]["vg"] - A4[T]["vf"])
chk("D12 kettle x = 0.119", near(x, 0.119, 5e-4), f"{x:.5f}")
mg = x * m
vf_vol_frac = mg * A4[T]["vg"] / V
chk("D12b vapour volume fraction 99.6%", near(vf_vol_frac, 0.9956, 1e-3), f"{vf_vol_frac:.4f}")

# D13/D13b mixture arithmetic at x = 0.3 and 0.7 (100 degC row)
vfg100 = A4[100.0]["vg"] - A4[100.0]["vf"]
for xx, vexp, hexp in [(0.3, 0.5023, 1095.99), (0.7, 1.1707, 1998.59)]:
    vv = A4[100.0]["vf"] + xx * vfg100
    hh = A4[100.0]["hf"] + xx * A4[100.0]["hfg"]
    chk(f"D13 x={xx} v", near(vv, vexp, 1e-4), f"{vv:.4f}")
    chk(f"D13b x={xx} h", near(hh, hexp, 1e-6), f"{hh:.4f}")

# D14/D15/D16 ideal-gas honesty census
vid_triple = R * T_TRIPLE_K / P_TRIPLE
chk("D14 v_id triple = 206.1", near(vid_triple, 206.1, 0.1), f"{vid_triple:.4f}")
vid_100 = R * (100.0 + 273.15) / A4[100.0]["P"]
err100 = (vid_100 - A4[100.0]["vg"]) / A4[100.0]["vg"]
chk("D15 100C sat err +1.56%", near(err100 * 100, 1.56, 0.05), f"{err100*100:.3f}")
vid_1M = R * 473.15 / 1000.0
err1M = (vid_1M - A6[("1 MPa", 200.0)]["v"]) / A6[("1 MPa", 200.0)]["v"]
chk("D16 1 MPa/200C err +6.0%", near(err1M * 100, 6.0, 0.05), f"{err1M*100:.3f}")
chk("D16b v_id = 0.2184", near(vid_1M, 0.2184, 1e-4), f"{vid_1M:.5f}")

# D17/D18 compressed-liquid shortcut, corrected (2 MPa, 80 degC)
corr = A4[80.0]["vf"] * (2000.0 - A4[80.0]["P"])
chk("D17 correction = 2.01", near(corr, 2.01, 5e-3), f"{corr:.4f}")
h_imp = A4[80.0]["hf"] + corr
chk("D17b h_improved = 336.92", near(h_imp, 336.92, 1e-2), f"{h_imp:.4f}")
chk("D18 relative 0.60%", near(corr / A4[80.0]["hf"] * 100, 0.60, 0.01), f"{corr/A4[80.0]['hf']*100:.3f}")
chk("D18b v-compress 0.089%", near((2000.0 - 47.4) / K_WATER * 100, 0.089, 0.002), f"{(2000.0-47.4)/K_WATER*100:.4f}")

# D19..D23 the piston-cylinder journey at 0.1 MPa (1 kg water)
Q1 = A5[100.0]["hf"] - H_F_25
W1 = 100.0 * (A5[100.0]["vf"] - VF_25)
Q2 = A5[100.0]["hfg"]
W2 = 100.0 * (A5[100.0]["vg"] - A5[100.0]["vf"])
dU2 = Q2 - W2
Q3 = A6[("0.1 MPa", 200.0)]["h"] - A5[100.0]["hg"]
W3 = 100.0 * (A6[("0.1 MPa", 200.0)]["v"] - A5[100.0]["vg"])
Q_tot = Q1 + Q2 + Q3
W_tot = W1 + W2 + W3
dU_tot = Q_tot - W_tot
chk("D19 Q1 = 312.52", near(Q1, 312.52, 1e-9), f"{Q1:.4f}")
chk("D19b W1 = 0.004", near(W1, 0.004, 1e-3), f"{W1:.5f}")
chk("D20 W2 = 169.30", near(W2, 169.30, 1e-2), f"{W2:.4f}")
chk("D20b dU2 = 2088.20", near(dU2, 2088.20, 1e-2), f"{dU2:.4f}")
chk("D20c split 92.5/7.5", near(dU2 / Q2 * 100, 92.5, 0.05) and near(W2 / Q2 * 100, 7.5, 0.05))
chk("D21 Q3 = 200.4", near(Q3, 200.4, 1e-9))
chk("D21b W3 = 47.8", near(W3, 47.8, 1e-9))
chk("D22 Q_tot = 2770.42", near(Q_tot, 2770.42, 1e-9), f"{Q_tot:.4f}")
chk("D22b W_tot = 217.10", near(W_tot, 217.10, 1e-2), f"{W_tot:.4f}")
chk("D22c dU_tot = 2553.32", near(dU_tot, 2553.32, 1e-2), f"{dU_tot:.4f}")
chk("D22d boil share 81.5%", near(Q2 / Q_tot * 100, 81.5, 0.05), f"{Q2/Q_tot*100:.3f}")
chk("D22e Q shares 11.3/81.5/7.2", near(Q1 / Q_tot * 100, 11.3, 0.05) and near(Q3 / Q_tot * 100, 7.2, 0.05))
chk("D22f W share 7.8%", near(W_tot / Q_tot * 100, 7.8, 0.05), f"{W_tot/Q_tot*100:.3f}")
# endpoint cross-check: dU from table u's
u_end = A6[("0.1 MPa", 200.0)]["h"] - 100.0 * A6[("0.1 MPa", 200.0)]["v"]
u_start = H_F_25 - 100.0 * VF_25
chk("D23 u-endpoint cross-check 2553.28", near(u_end - u_start, dU_tot, 0.1), f"{u_end - u_start:.4f}")

# D24 A-5 0.1 MPa row self-consistency + derived u's close the boil leg
chk("D24 hf+hfg = hg", near(A5[100.0]["hf"] + A5[100.0]["hfg"], A5[100.0]["hg"], 0.1))
uf5 = A5[100.0]["hf"] - 100.0 * A5[100.0]["vf"]
ug5 = A5[100.0]["hg"] - 100.0 * A5[100.0]["vg"]
chk("D24b derived u's close D20", near((ug5 - uf5) + W2, A5[100.0]["hfg"], 0.1), f"{(ug5-uf5)+W2:.4f}")

# D25 the saturation ladder deltas
chk("D25 20.60/92.19/98.64", near(A5[200.0]["Ts"] - A5[100.0]["Ts"], 20.60, 1e-9)
    and near(A5[2000.0]["Ts"] - A5[200.0]["Ts"], 92.19, 1e-9)
    and near(A5[10000.0]["Ts"] - A5[2000.0]["Ts"], 98.64, 1e-9))
chk("D25b span 211.43", near(A5[10000.0]["Ts"] - A5[100.0]["Ts"], 211.43, 1e-9))

# D26 the dome width: triple point vs 100 degC vs critical
span_triple = vid_triple / A4[0.01]["vf"]
chk("D26 triple span > 2e5", span_triple > 2.0e5, f"{span_triple:.0f}")
chk("D26b shrink 128x", near(span_triple / r100, 128.6, 2.0), f"{span_triple/r100:.1f}")
# critical width is ZERO by definition (v_f = v_g = v_cr): the liquid line rises to v_cr
chk("D26c critical width 0", VCR > A4[200.0]["vf"] and VCR > A4[100.0]["vf"] and VCR < A4[100.0]["vg"],
    f"vcr={VCR} must sit inside the dome span, above every pinned v_f")

# D27 CO2 contrast + the critical state of water
chk("D27 CO2 5.11 atm", near(0.518 / 0.101325, 5.11, 5e-3), f"{0.518/0.101325:.3f}")
chk("D27b vcr/vf25 = 3.1", near(VCR / VF_25, 3.1, 0.05), f"{VCR/VF_25:.3f}")

# D28 v_fg values used in prose/figures
chk("D28 vfg100 = 1.6710", near(vfg100, 1.6710, 1e-4), f"{vfg100:.4f}")
chk("D28b vfg@0.1MPa = 1.6930", near(A5[100.0]["vg"] - A5[100.0]["vf"], 1.6930, 1e-4))
chk("D28c vfg 50C = 12.0290", near(A4[50.0]["vg"] - A4[50.0]["vf"], 12.0290, 1e-4))

# D29 superheated h at 1 MPa/200°C pinned for the reading card
chk("D29 h(1 MPa,200C) = 2828.3", A6[("1 MPa", 200.0)]["h"] == 2828.3)

n_checks = 57
print(f"pin_check_therm03: {n_checks - len(fails)}/{n_checks} GREEN")
if fails:
    print("FAILS:")
    for f in fails:
        print("  ", f)
    raise SystemExit(1)
print("all pinned numbers verified — prose may be written")
