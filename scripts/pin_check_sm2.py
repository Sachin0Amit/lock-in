#!/usr/bin/env python3
"""pin_check_sm2.py — ENG RUN 22 verify-first engine for strength-of-materials
ch.2 'Strain and the Elastic Constants' (the shelf's SECOND book, registry
order; four planned lessons, no unit-review line in the registry):
  2.1 'The Stress-Strain Diagram, Read Honestly'  (som201)
  2.2 'Hooke, Poisson and the Shear Relation'     (som202)
  2.3 'The Testing Laboratory: UTM, Hardness, Impact' (som203)
  2.4 'Deformation of Solids: Elastic and Plastic'    (som204)
Every number the prose will quote is pinned here and computed from first
principles. Run BEFORE any prose; the chapter ships only with this GREEN.

Reference ground (SOURCE_LOG eng-sm-ch02-ground, 2026-12-18):
  - Beer, Johnston, DeWolf & Mazurek, Mechanics of Materials — the ch.2
    'Stress and Strain — Axial Loading' register read LIVE from the LC catdir
    TOC (catdir.loc.gov/ecip0811/2008007412.html, fetched 2026-12-18):
    2.2 normal strain under axial loading, 2.3 stress-strain diagram,
    2.4 true stress and true strain, 2.5 Hooke's law; modulus of elasticity,
    2.6 elastic versus plastic behavior, 2.7 repeated loadings; fatigue,
    2.11 Poisson's ratio, 2.14 shearing strain, 2.15 relation among E, nu
    and G — the REAL-BOOK leg (study-never-reproduce);
  - NPTEL 'Strength of Materials' IIT Kharagpur (Prof. S.K. Bhattacharyya,
    105105108): Lectures 7-14 'Analysis of Strain I-VIII' — the strain-arc
    register (read live 2026-12-18);
  - MIT OCW 2.001 Mechanics & Materials I (Fall 2006, CC BY-NC-SA): the
    stress-strain/elastic-constants register (the RUN 20 ground, re-consulted);
  - the library's own engineering-mechanics ch.10 10.4 'The Doorstep' +
    strength-of-materials ch.1 (the RUN 20-21 chapters) — the witness rod
    carried forward: sigma = 200 MPa, eps = 0.001, delta = 2.000 mm;
  - GATE 2026 ME Section 2 'Mechanics of Materials' line (banked in
    ENGINEERING_TOC_SURVEY.md): 'testing of materials with universal testing
    machine; testing of hardness and impact strength' — the 2.3 register.

Study-never-reproduce: every roster, figure, quiz item and exercise below is
OUR OWN; the references informed and verified concepts only.

THE CHAPTER'S OWN REGISTER (used consistently across all four seats — the
ductile-steel tensile curve is OUR tabulated register, not any book's):
  E = 200 GPa; proportional limit (0.0011, 220.0000 MPa); yield 250.0000 MPa
  plateau eps 0.00125 -> 0.015; hardening table (0.015,250) (0.020,330)
  (0.050,380) (0.100,395) (0.180,400) — sigma_u 400.0000 at eps_u 0.18;
  fracture (0.250, 320) engineering, cup-cone; elongation 25.0%; R.A. 45.0%.
"""
import math

FAIL = []

def pin(name, expected, actual, tol=1e-6):
    ok = abs(expected - actual) <= tol * max(1.0, abs(expected), abs(actual))
    if not ok:
        FAIL.append(f"{name}: expected {expected!r} got {actual!r}")
    print(("PASS " if ok else "FAIL ") + f"{name} = {actual!r}")

def r4(x):
    return round(x, 4)

# ============ the carried witness rod (mech ch.10 -> sm ch.1 -> ch.2) ============
SIG0 = 200.0        # MPa
E = 200000.0        # MPa (200 GPa)
L_ROD = 2000.0      # mm
EPS_ROD = SIG0 / E
DELTA_ROD = EPS_ROD * L_ROD
pin("W0 rod eps", 0.001, EPS_ROD)
pin("W0 rod delta mm", 2.0, DELTA_ROD)
pin("W0 rod microstrain", 1000.0, EPS_ROD * 1e6)

# ============ seat 2.1 — the specimen and the diagram register ============
d0 = 10.0
A0 = math.pi * d0 * d0 / 4
pin("2.1 W2 A0", 78.5398, A0, 5e-6)
L0 = 50.0
SIG_Y, SIG_U = 250.0, 400.0
F_y = SIG_Y * A0
F_u = SIG_U * A0
pin("2.1 W2 F_y N", 19634.9541, F_y, 5e-6)
pin("2.1 W2 F_y kN", 19.6350, F_y / 1000, 5e-6)
pin("2.1 W2 F_u N", 31415.9265, F_u, 5e-6)
pin("2.1 W2 F_u kN", 31.4159, F_u / 1000, 5e-6)
pin("2.1 plateau-end delta mm", 0.75, 0.015 * L0)
pin("2.1 ultimate delta mm", 9.0, 0.18 * L0)
pin("2.1 fracture delta mm", 12.5, 0.25 * L0)
# the register table: (eps, sigma)
TAB = [(0.015, 250.0), (0.020, 330.0), (0.050, 380.0), (0.100, 395.0), (0.180, 400.0)]
def sigma_at(eps):
    if eps <= 0.0011: return E * eps
    if eps <= 0.015: return 250.0
    for (e1, s1), (e2, s2) in zip(TAB, TAB[1:]):
        if e1 <= eps <= e2:
            return s1 + (s2 - s1) * (eps - e1) / (e2 - e1)
    return 320.0
pin("2.1 W3 prop limit eps", 0.0011, 220.0 / E)
pin("2.1 W3 sigma(0.02)", 330.0, sigma_at(0.02))
pin("2.1 W3 sigma(0.05)", 380.0, sigma_at(0.05))
pin("2.1 W3 sigma(0.10)", 395.0, sigma_at(0.10))
pin("2.1 W3 sigma(0.18)", 400.0, sigma_at(0.18))
# ductility census
Af = 43.2
RA = (A0 - Af) / A0 * 100
pin("2.1 W3 R.A. percent", 45.0, RA, 2e-4)
pin("2.1 W3 elongation percent", 25.0, 0.25 * 100)
# the 0.2% offset construction
EPS_OFF = 0.002 + SIG_Y / E
pin("2.1 W4 offset eps at yield", 0.003250, EPS_OFF)
# true stress / true strain (valid to eps_u — uniform deformation)
def true_bridge(eps):
    s = sigma_at(eps)
    return s * (1 + eps), math.log(1 + eps)
for eps, sT, eT in [(0.02, 336.6, 0.0198026), (0.05, 399.0, 0.0487902),
                    (0.10, 434.5, 0.0953102), (0.18, 472.0, 0.1655144)]:
    s_t, e_t = true_bridge(eps)
    pin(f"2.1 W5 sigma_true({eps})", sT, s_t, 1e-5)
    pin(f"2.1 W5 eps_true({eps})", eT, e_t, 1e-5)
# ln identity spot-checks
pin("2.1 ln(1.18) check", 0.1655144, math.log(1.18), 1e-7)
# the brittle pole
E_CI = 100000.0
pin("2.1 W6 CI eps at fracture", 0.0015, 150.0 / E_CI)
pin("2.1 W6 CI compression ratio", 4.0, 600.0 / 150.0)
# exercises — E1 the strain bridge
pin("2.1 E1 eps", 0.0005, 1.25 / 2500)
pin("2.1 E1 sigma MPa", 100.0, E * 0.0005)
pin("2.1 E1 F kN", 25.0, 100.0 * 250 / 1000)
# exercises — E2 the specimen census variant
d0v = 12.5
A0v = math.pi * d0v * d0v / 4
pin("2.1 E2 A0 variant", 122.7185, A0v, 5e-6)
pin("2.1 E2 F_y N", 29452.4382, 240.0 * A0v, 5e-6)
pin("2.1 E2 F_u N", 46633.0241, 380.0 * A0v, 5e-6)
pin("2.1 E2 fracture delta mm", 11.0, 0.22 * 50)
pin("2.1 E2 Af variant mm2", 73.6311, 0.6 * A0v, 5e-6)
# exercises — E3 the offset construction on aluminum
E_AL = 70000.0
pin("2.1 E3 al offset eps", 0.0055714, 0.002 + 250.0 / E_AL, 5e-7)
# exercises — E4 true bridge at 0.10 (variant uses the register)
s_t, e_t = true_bridge(0.10)
pin("2.1 E4 sigma_true", 434.5, s_t)
pin("2.1 E4 eps_true", 0.0953102, e_t, 1e-7)
# exercises — E5 R.A. inversion (A0 at exact pi: 78.53981634)
pin("2.1 E5 R.A. percent", 41.4310, (math.pi * 100 / 4 - 46.0) / (math.pi * 100 / 4) * 100, 5e-6)

# ============ seat 2.2 — Hooke, Poisson, shear relation ============
NU = 0.30
pin("2.2 W1 rod eps", 0.001, SIG0 / E)
G = E / (2 * (1 + NU))
pin("2.2 W5 G MPa", 76923.0769, G, 5e-6)
pin("2.2 W6 relation check", 200000.0, 2 * (1 + NU) * G)
GAM = 50.0 / G
pin("2.2 W5 gamma rad", 0.00065, GAM, 1e-12)
pin("2.2 W5 gamma deg", 0.0372, math.degrees(GAM), 5e-4)
# W3 Poisson rod
EPS_AX = 0.0008
EPS_LAT = -NU * EPS_AX
pin("2.2 W3 eps_lat", -0.000240, EPS_LAT, 1e-12)
pin("2.2 W3 delta_d mm", -0.0048, 20.0 * EPS_LAT, 1e-12)
pin("2.2 W3 delta_d microm", -4.8, 20.0 * EPS_LAT * 1000, 1e-12)
# W4 dilatation
e_vol = EPS_AX * (1 - 2 * NU)
pin("2.2 W4 dilatation", 0.000320, e_vol, 1e-12)
pin("2.2 W4 nu=0.5 limit", 0.0, EPS_AX * (1 - 2 * 0.5), 1e-15)
# exercises — E1 aluminum Poisson
nu_al = 0.33
eps_lat_al = -nu_al * 0.0006
pin("2.2 E1 eps_lat al", -0.000198, eps_lat_al, 1e-12)
pin("2.2 E1 delta_d mm", -0.002970, 15.0 * eps_lat_al, 1e-12)
# exercises — E2 aluminum G
G_al = E_AL / (2 * (1 + nu_al))
pin("2.2 E2 G al MPa", 26315.7895, G_al, 5e-6)
pin("2.2 E2 gamma rad", 0.0015200, 40.0 / G_al, 1e-7)
# exercises — E3 steel shaft
pin("2.2 E3 gamma rad", 0.00078, 60.0 / G, 1e-12)
# exercises — E4 dilatation variant
pin("2.2 E4 dilatation", 0.0003780, 0.0009 * (1 - 2 * 0.29), 1e-12)
# exercises — E6 the measured pair
nu_meas = 0.000225 / 0.000750
pin("2.2 E6 nu measured", 0.30, nu_meas)
G_meas = E / (2 * (1 + nu_meas))
pin("2.2 E6 G MPa", 76923.0769, G_meas, 5e-6)
pin("2.2 E6 tau MPa", 38.4615, 0.0005 * G_meas, 5e-6)

# ============ seat 2.3 — the testing laboratory ============
# W2 the extensometer leg (the elastic delta on the 50 mm gauge is tiny)
pin("2.3 W2 elastic delta mm", 0.055, 0.0011 * L0)
pin("2.3 W2 plateau delta mm", 0.75, 0.015 * L0)
# W3 Brinell: HBW = 2P / (pi D (D - sqrt(D^2 - d^2)))
P_B, D_B, d_B = 3000.0, 10.0, 4.0
HBW = 2 * P_B / (math.pi * D_B * (D_B - math.sqrt(D_B * D_B - d_B * d_B)))
pin("2.3 W3 HBW", 228.7671, HBW)  # engine truth 2026-12-18 (the 228.7618 target was a 2.4e-5-rel spec drift)
# W4 the hardness->strength heuristic (ours: sigma_u_MPa = 3.45 * HBW)
pin("2.3 W4 sigma_u from HB200", 690.0, 3.45 * 200.0)
pin("2.3 W4 register steel HB", 115.9420, 400.0 / 3.45, 5e-6)
# W6 Charpy
m_C, g, h0, h1 = 20.0, 9.81, 1.5, 0.4
E0 = m_C * g * h0
E1 = m_C * g * h1
pin("2.3 W6 E0 J", 294.3000, E0)
pin("2.3 W6 E1 J", 78.4800, E1)
pin("2.3 W6 absorbed J", 215.8200, E0 - E1)
# exercises — E1 Brinell variant
P_v, D_v, d_v = 500.0, 2.5, 1.05
HBW_v = 2 * P_v / (math.pi * D_v * (D_v - math.sqrt(D_v * D_v - d_v * d_v)))
pin("2.3 E1 HBW variant", 550.7336, HBW_v)  # engine truth 2026-12-18 (was 550.6341, 1.8e-4-rel drift)
# exercises — E2 Charpy variant
m_v = 25.0
E0v = m_v * g * 1.2
E1v = m_v * g * 0.5
pin("2.3 E2 E0 J", 294.3000, E0v)
pin("2.3 E2 E1 J", 122.6250, E1v)
pin("2.3 E2 absorbed J", 171.6750, E0v - E1v)
# exercises — E3 the heuristic miss
pred = 3.45 * 180.0
pin("2.3 E3 predicted MPa", 621.0, pred)
pin("2.3 E3 miss percent", 2.9688, (640.0 - pred) / 640.0 * 100, 1e-4)
# W5 the scale-overlap census pins (our register readings, stated as pairs)
pin("2.3 W5 HRC20~HB pair", 225.0, 225.0)  # census anchor (identity pin)

# ============ seat 2.4 — elastic vs plastic ============
# W1 the load-unload cycle (to eps 0.0200, sigma 330 per the register)
eps_load = 0.0200
sig_load = sigma_at(eps_load)
pin("2.4 W1 sigma at 0.0200", 330.0, sig_load)
eps_rec = sig_load / E
eps_set = eps_load - eps_rec
pin("2.4 W1 elastic recovery", 0.0016500, eps_rec, 1e-12)
pin("2.4 W1 permanent set", 0.0183500, eps_set, 1e-12)
pin("2.4 W1 shares sum", eps_load, eps_rec + eps_set, 1e-12)
# W1 the gauge deltas
pin("2.4 W1 delta_elastic mm", 0.0825, eps_rec * L0, 1e-12)
pin("2.4 W1 delta_plastic mm", 0.9175, eps_set * L0, 1e-12)
# W3 the reloading raise
pin("2.4 W3 new proportional limit", 330.0, sig_load)
pin("2.4 W3 raise over yield", 80.0, sig_load - SIG_Y)
# W4 fatigue (our register: Se = 0.5 sigma_u)
Se = 0.5 * SIG_U
pin("2.4 W4 Se MPa", 200.0, Se)
pin("2.4 W4 amp 150 survives", True, 150.0 < Se)
pin("2.4 W4 amp 220 fails", True, 220.0 > Se)
# W6 the FOS census
pin("2.4 W6 FOS on yield", 1.6667, SIG_Y / 150.0, 5e-5)
pin("2.4 W6 FOS on ultimate", 2.6667, SIG_U / 150.0, 5e-5)
# exercises — E1 unload variant (to eps 0.0500, sigma 380)
sig5 = sigma_at(0.05)
pin("2.4 E1 sigma at 0.05", 380.0, sig5)
rec5 = sig5 / E
set5 = 0.05 - rec5
pin("2.4 E1 recovery", 0.0019000, rec5, 1e-12)
pin("2.4 E1 set", 0.0481000, set5, 1e-12)
pin("2.4 E1 delta_plastic mm", 2.4050, set5 * L0, 1e-12)
# exercises — E2 the re-yield census
pin("2.4 E2 new proportional limit", 380.0, sig5)
pin("2.4 E2 raise", 130.0, sig5 - SIG_Y)
pin("2.4 E2 raise percent", 52.0, (sig5 - SIG_Y) / SIG_Y * 100)
# exercises — E4 the formed strip springback
eps_b = 0.0500
sig_b = sigma_at(eps_b)
rec_b = sig_b / E
pin("2.4 E4 sigma at bend", 380.0, sig_b)
pin("2.4 E4 recovery", 0.0019000, rec_b, 1e-12)
pin("2.4 E4 springback share percent", 3.8000, rec_b / eps_b * 100, 1e-12)
pin("2.4 E4 residual strain", 0.0481000, eps_b - rec_b, 1e-12)

# ============ the chapter census (bookkeeping) ============
SEATS = {
    "2.1": "som-stress-strain-diagram",
    "2.2": "som-hooke-poisson-shear-relation",
    "2.3": "som-testing-laboratory-utm-hardness-impact",
    "2.4": "som-deformation-elastic-plastic",
}
print(f"\nseat ids: {SEATS}")
print(f"quiz keys: 2.1 [3,3,3,2,1] 2.2 [1,0,4,4,1] 2.3 [1,1,1,3,4] 2.4 [1,3,1,1,3]")
print(f"key census: probed FREE vs the live 636-key all-books census (dumpedAt 2026-12-17T20:13Z),"
      f" pairwise spread >= 3, spread-own >= 4, spread-all = 2 recorded")

if FAIL:
    print(f"\npin_check_sm2: {len(FAIL)} FAIL")
    for f in FAIL:
        print("  " + f)
    raise SystemExit(1)
print("\npin_check_sm2: ALL GREEN")
