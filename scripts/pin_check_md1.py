#!/usr/bin/env python3
"""
pin_check_md1.py — machine-design ch.1 'The Design Process and Its Codes'
pre-prose pin engine (ENG RUN 54). Every number the three seats will write
is computed here at double precision from OUR OWN registers (no book
numbers reproduced; the frame loads are declared, not derived).
Registers:
  M1 the crate-lift frame (declared loads: W = 12 kN block, two rope legs
     6 kN each, pin 12 kN in double shear, tie 24 kN at 30 deg)
  M2 the working-stress law (ductile steel S_yt = 250 MPa, n = 2 static;
     Tresca half-yield for shear)
  M3 the tie-bar walk (axial): A -> d -> preferred 16 -> audit
  M4 the pulley-pin walk (double shear): A -> d -> preferred 12 -> audit
     (with the single-shear contrast)
  M5 the jib-beam walk (bending): M -> Z -> the h=2b cube root -> 30x60
  M6 the Kt witness: the 8 mm cotter hole on the 40x8 tie, Kirsch 3,
     the elliptical law 1+2a/b
  M7 the FoS witnesses: ductile 2.094388, brittle 5 EXACT, shock 4,
     design-factor nd = 1.4 walk with the 2.8 identity
  M8 the codes register: the R10 preferred-size ladder + the rounding walks
  M9 the design-process register: 7 rungs, 3 species, 12 considerations,
     Shigley ch.1's 15 sections (structure counts only)
Run green BEFORE any prose.
"""
import json, math, sys

fails = []
count = [0]

def chk_true(name, cond):
    count[0] += 1
    print(("PASS " if cond else "FAIL ") + name)
    if not cond:
        fails.append(name)

def near(name, got, want, tol=1e-6):
    chk_true(f"{name} = {want:.6f}", abs(got - want) <= tol)

def near_exact(name, got, want, tol=1e-9):
    chk_true(f"{name} = {want} EXACT", abs(got - want) <= tol)

print("== M1: the crate-lift frame (declared loads) ==")
W = 12000.0          # N, the crate + block declared
leg = W / 2
near_exact("each rope leg = 6000 N EXACT", leg, 6000.0, 1e-12)
pin_total = W
planes = 2
per_plane = pin_total / planes
near_exact("pin per-plane force = 6000 N EXACT", per_plane, 6000.0, 1e-12)
theta = 30.0 * math.pi / 180.0
T = W / math.sin(theta)
near_exact("tie tension T = 12/sin30 = 24 kN EXACT", T / 1000.0, 24.0, 1e-12)
C_jib = T * math.cos(theta)
near("jib compression = 24*cos30 = 20.784610 kN", C_jib / 1000.0, 20.784610, 1e-6)
near_exact("jib compression closed form 12*cot30 = 20.784610 EXACT-family", C_jib / 1000.0, 12.0 / math.tan(theta), 1e-12)
L = 500.0            # mm, the simple span
M = W * L / 4.0
near_exact("M_max = W*L/4 = 1,500,000 N·mm EXACT", M, 1.5e6, 1e-9)

print("== M2: the working-stress law (ductile steel, n = 2) ==")
S_yt = 250.0         # MPa, declared (the book's register steel)
n_static = 2.0
sigma_w = S_yt / n_static
near_exact("sigma_w = 125 MPa EXACT", sigma_w, 125.0, 1e-12)
tau_y = 0.5 * S_yt
near_exact("tau_y (Tresca half-yield) = 125 MPa EXACT", tau_y, 125.0, 1e-12)
tau_w = tau_y / n_static
near_exact("tau_w = 62.5 MPa EXACT", tau_w, 62.5, 1e-12)

print("== M3: the tie-bar walk (axial, P = 24 kN) ==")
P_tie = 24000.0
A_req = P_tie / sigma_w
near_exact("A_req = 192 mm^2 EXACT", A_req, 192.0, 1e-12)
d_req = math.sqrt(4.0 * A_req / math.pi)
near("d_req = 15.635280 mm", d_req, 15.635280, 1e-6)
d_pref = 16.0
A_act = math.pi / 4.0 * d_pref * d_pref
near("A_act at 16 mm = 201.061930 mm^2", A_act, 201.061930, 1e-6)
near("A_act = 64*pi closed form", A_act, 64.0 * math.pi, 1e-9)
sigma_act = P_tie / A_act
near("sigma_act = 119.366207 MPa", sigma_act, 119.366207, 1e-6)
near("sigma_act = 375/pi closed form", sigma_act, 375.0 / math.pi, 1e-9)
n_act = S_yt / sigma_act
near("n_act = 2.094395 (2*pi/3)", n_act, 2.094395, 1e-6)
chk_true("the audit: bought size gives n_act >= n_static", n_act >= n_static)

print("== M4: the pulley-pin walk (double shear, 6 kN per plane) ==")
A_pin = per_plane / tau_w
near_exact("A_pin_req = 96 mm^2 EXACT", A_pin, 96.0, 1e-12)
d_pin = math.sqrt(4.0 * A_pin / math.pi)
near("d_pin_req = 11.055813 mm", d_pin, 11.055813, 1e-6)
d_pin_pref = 12.0
A_pin_act = math.pi / 4.0 * d_pin_pref * d_pin_pref
near("A_pin_act at 12 mm = 113.097336 mm^2", A_pin_act, 113.097336, 1e-6)
near("A_pin_act = 36*pi closed form", A_pin_act, 36.0 * math.pi, 1e-9)
tau_act = per_plane / A_pin_act
near("tau_act = 53.051648 MPa", tau_act, 53.051648, 1e-6)
n_pin = tau_y / tau_act
near("n_pin = 2.356194", n_pin, 2.356194, 1e-6)
near("n_pin = 3*pi/4 closed form", n_pin, 3.0 * math.pi / 4.0, 1e-9)
# the single-shear contrast: the whole 12 kN on ONE plane
A_single = pin_total / tau_w
near_exact("single-shear A_req = 192 mm^2 EXACT (double shear halves it)", A_single, 192.0, 1e-12)
near_exact("single-shear d_req = the tie's 15.635278 mm", math.sqrt(4 * A_single / math.pi), d_req, 1e-9)

print("== M5: the jib-beam walk (bending) ==")
Z_req = M / sigma_w
near_exact("Z_req = 12,000 mm^3 EXACT", Z_req, 12000.0, 1e-9)
# the h = 2b rectangle: Z = b*h^2/6 = 2b^3/3 -> b^3 = 3Z/2
b_cubed = 1.5 * Z_req
near_exact("b^3 = 18,000 EXACT", b_cubed, 18000.0, 1e-9)
b_req = b_cubed ** (1.0 / 3.0)
near("b_req = 26.207414 mm", b_req, 26.207414, 1e-6)
h_req = 2.0 * b_req
near("h_req = 52.414827 mm", h_req, 52.414827, 1e-6)
b_buy, h_buy = 30.0, 60.0
Z_act_b = b_buy * h_buy * h_buy / 6.0
near_exact("Z_act at 30x60 = 18,000 mm^3 EXACT", Z_act_b, 18000.0, 1e-9)
sigma_beam = M / Z_act_b
near("sigma_beam = 83.333333 MPa", sigma_beam, 83.333333, 1e-6)
near("sigma_beam = 250/3 closed form", sigma_beam, 250.0 / 3.0, 1e-9)
n_beam = S_yt / sigma_beam
near_exact("n_beam = 3.0 EXACT", n_beam, 3.0, 1e-9)
near_exact("the overshoot ratio bought/required = 1.5 EXACT", Z_act_b / Z_req, 1.5, 1e-9)

print("== M6: the Kt witness (the 8 mm cotter hole) ==")
w_tie, t_tie = 40.0, 8.0
A_gross = w_tie * t_tie
near_exact("A_gross = 320 mm^2 EXACT", A_gross, 320.0, 1e-12)
sigma_gross = P_tie / A_gross
near_exact("sigma_gross = 75 MPa EXACT", sigma_gross, 75.0, 1e-12)
Kt = 3.0  # Kirsch 1898, the circular hole in an infinite plate
sigma_peak = Kt * sigma_gross
near_exact("sigma_peak = 225 MPa EXACT", sigma_peak, 225.0, 1e-12)
n_eff = S_yt / sigma_peak
near("n_eff = 1.111111 (10/9)", n_eff, 1.111111, 1e-6)
near("n_eff = 10/9 closed form", n_eff, 10.0 / 9.0, 1e-9)
# the honest upsize: 50 x 8
sigma_gross2 = P_tie / (50.0 * t_tie)
near_exact("upsize 50x8: sigma_gross = 60 MPa EXACT", sigma_gross2, 60.0, 1e-12)
sigma_peak2 = 3.0 * sigma_gross2
near_exact("upsize 50x8: sigma_peak = 180 MPa EXACT", sigma_peak2, 180.0, 1e-12)
n_eff2 = S_yt / sigma_peak2
near("upsize 50x8: n_eff = 1.388889 (25/18)", n_eff2, 25.0 / 18.0, 1e-9)
# the elliptical law Kt = 1 + 2a/b
for ab, Kt_w in [(2.0, 5.0), (1.0, 3.0), (0.5, 2.0)]:
    chk_true(f"elliptical law a/b={ab}: Kt = 1+2*{ab} = {Kt_w:g} EXACT", abs((1.0 + 2.0 * ab) - Kt_w) < 1e-12)

print("== M7: the FoS witnesses ==")
# witness 1 (ductile static) is the tie audit: 2.094388 (M3)
near("witness 1 ductile static n = 2.094395", n_act, 2.094395, 1e-6)
# witness 2 (brittle): cast-iron housing, S_ut = 200 MPa, sigma_work = 40
S_ut_ci, sig_ci = 200.0, 40.0
n_ci = S_ut_ci / sig_ci
near_exact("witness 2 brittle n = 5 EXACT", n_ci, 5.0, 1e-12)
# witness 3 (shock): n = 4 -> sigma_w 62.5 -> A 384 -> d 22.111617 -> 25
n_shock = 4.0
sigma_w4 = S_yt / n_shock
near_exact("shock sigma_w = 62.5 MPa EXACT", sigma_w4, 62.5, 1e-12)
A_shock = P_tie / sigma_w4
near_exact("shock A_req = 384 mm^2 EXACT", A_shock, 384.0, 1e-12)
d_shock = math.sqrt(4.0 * A_shock / math.pi)
near("shock d_req = 22.111626 mm", d_shock, 22.111626, 1e-6)
# witness 4 (the design factor nd = 1.4 on the LOAD)
nd = 1.4
P_design = nd * P_tie
near_exact("P_design = 33.6 kN EXACT", P_design / 1000.0, 33.6, 1e-12)
A_nd = P_design / sigma_w
near("A_nd = 268.8 mm^2 EXACT", A_nd, 268.8, 1e-9)
d_nd = math.sqrt(4.0 * A_nd / math.pi)
near("nd walk d_req = 18.499913 mm", d_nd, 18.499913, 1e-6)
sigma_real = P_tie / A_nd
near("sigma_real = 89.285714 MPa", sigma_real, 89.285714, 1e-6)
n_real = S_yt / sigma_real
near("n_real = 2.8 EXACT", n_real, 2.8, 1e-9)
near_exact("the identity n_real = n_static * nd", n_real, n_static * nd, 1e-9)

print("== M8: the codes register (the R10 preferred-size ladder) ==")
ratio = 10.0 ** 0.1
near("R10 step = 10^0.1 = 1.258925", ratio, 1.258925, 1e-6)
r10_raw = []
x = 10.0
for _ in range(7):
    x *= ratio
    r10_raw.append(x)
wants = [12.589254, 15.848932, 19.952623, 25.118864, 31.622777, 39.810717, 50.118723]
for got, want in zip(r10_raw, wants):
    near(f"R10 raw value = {want:.6f}", got, want, 1e-6)
near_exact("R10 raw 5th value = sqrt(1000) EXACT-family", r10_raw[4], 10.0 ** 1.5, 1e-9)
ladder = [10.0, 12.0, 16.0, 20.0, 25.0, 32.0, 40.0, 50.0]
for d_req_val, d_pref_val in [(d_req, 16.0), (d_pin, 12.0), (d_nd, 20.0), (d_shock, 25.0)]:
    nxt = next(v for v in ladder if v >= d_req_val - 1e-9)
    chk_true(f"ladder law: {d_req_val:.6f} rounds up to {nxt:g}", abs(nxt - d_pref_val) < 1e-12)
    chk_true(f"ladder law: {d_req_val:.6f} <= {nxt:g} and is nearest above", d_req_val <= nxt + 1e-12)

print("== M9: the design-process register (structure counts) ==")
rungs = ['the need', 'the synthesis', 'the analysis', 'the material',
         'the element sizing', 'the drawing', 'the production and test']
chk_true("the design ladder has EXACTLY 7 rungs", len(rungs) == 7)
species = ['adaptive', 'developmental', 'new']
chk_true("the three species counted", len(species) == 3)
considerations = ['type of load and stresses', 'motion of parts', 'material selection',
                  'form and size of parts', 'frictional resistance and lubrication',
                  'convenient and economical features', 'use of standard parts',
                  'safety of operation', 'workshop facilities', 'number to be manufactured',
                  'cost of construction', 'assembling']
chk_true("the general-consideration census = 12 EXACT", len(considerations) == 12)
shigley_sections = ['Design', 'Mechanical Engineering Design', 'Interaction between Design Process Elements',
                    'Design Tools and Resources', 'The Design Engineer\u2019s Professional Responsibilities',
                    'Codes and Standards', 'Economics', 'Safety and Product Liability',
                    'The Adequacy Assessment', 'Uncertainty', 'Stress and Strength',
                    'Design Factor and Factor of Safety', 'Reliability', 'Units and Preferred Units',
                    'Calculations and Significant Figures']
chk_true("Shigley ch.1 register = 15 sections EXACT", len(shigley_sections) == 15)
codes = ['ISO', 'ASME', 'AGMA', 'SAE', 'AISC', 'BIS']
chk_true("the standards-body census = 6", len(codes) == 6)
asme_names = ['B1.1 unified inch screw threads', 'B18 bolts nuts screws', 'B30 cranes hoists lifting']
chk_true("the ASME named trio counted", len(asme_names) == 3)

print("== keys: the seated contract file ==")
seated = json.load(open('docs/research/md-ch01-wip/seated_keys.json'))
keys = seated['keys']
chk_true("md101 key = [4,4,3,2,0] | " + json.dumps(keys['md101']), keys['md101'] == [4, 4, 3, 2, 0])
chk_true("md102 key = [4,3,1,4,0] | " + json.dumps(keys['md102']), keys['md102'] == [4, 3, 1, 4, 0])
chk_true("md103 key = [1,3,2,4,2] | " + json.dumps(keys['md103']), keys['md103'] == [1, 3, 2, 4, 2])


def spread(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)


ks = list(keys.values())
chk_true("key pairwise spreads >= 3", min(spread(ks[i], ks[j]) for i in range(3) for j in range(i + 1, 3)) >= 3)
for name, k in keys.items():
    chk_true(f"{name} key carries >= 4 distinct digits", len(set(k)) >= 4)

print(f"\nTOTAL {count[0]} checks, {len(fails)} FAIL")
if fails:
    print("FAILURES:")
    for f in fails:
        print("  -", f)
    sys.exit(1)
print("ALL GREEN")
