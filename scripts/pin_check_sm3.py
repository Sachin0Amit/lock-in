#!/usr/bin/env python3
"""pin_check_sm3.py — ENG RUN 23 verify-first engine for strength-of-materials
ch.3 'Axial Members' (the shelf's SECOND book, THIRD chapter; three planned
lessons, no unit-review line in the registry):
  3.1 'Indeterminate Assemblies by Compatibility'            (som301)
  3.2 'Thermal Stresses and Their Bookkeeping'               (som302)
  3.3 'Saint-Venant, Stress Concentrations, Multiaxial Loading' (som303)
Every number the prose will quote is pinned here and computed from first
principles. Run BEFORE any prose; the chapter ships only with this GREEN.

Reference ground (SOURCE_LOG eng-sm-ch03-ground, 2026-12-18):
  - Beer, Johnston, DeWolf & Mazurek, Mechanics of Materials — the ch.2
    'Stress and Strain — Axial Loading' register (LC catdir TOC read live
    RUN 22 + re-confirmed by web search this run): 2.8 deformations of
    members under axial loading, 2.9 statically indeterminate problems,
    2.10 problems involving temperature changes, 2.11 Poisson's ratio,
    2.12 multiaxial loading; generalized Hooke's law, 2.13 dilatation;
    bulk modulus, 2.16-2.18 Saint-Venant's principle + stress
    concentrations — the REAL-BOOK leg (study-never-reproduce);
  - NPTEL 'Strength of Materials' IIT Kharagpur (Prof. S.K. Bhattacharyya,
    105105108): lecs 7-14 'Analysis of Strain I-VIII' + lecs 15-17
    'Application of Stress/Strain Thin Walled Vessels I-III' (course page
    read LIVE 2026-12-18) — the axial/thermal/pressure arc;
  - MIT OCW 2.001 Mechanics & Materials I (Fall 2006, CC BY-NC-SA):
    the multiaxial/thermal register (re-consulted);
  - the library's own strength-of-materials ch.1-2 (the RUN 21-22 chapters)
    — the witness rod carried forward: sigma = 200 MPa, eps = 0.001,
    delta = 2.000 mm on A = 200 mm^2, L = 2 m; the specimen register
    d0 10, A0 78.5398 mm^2, L0 50 mm, E 200 GPa, nu 0.30, G 76923.0769;
  - GATE 2026 ME Section 2 'Mechanics of Materials' line (banked in
    ENGINEERING_TOC_SURVEY.md): 'stress and strain, elastic constants ...
    thermal stresses; strain gauges and rosettes' — the thermal register.

Study-never-reproduce: every roster, figure, quiz item and exercise below
is OUR OWN; the references informed and verified concepts only.

THE CHAPTER'S OWN REGISTERS (ours, used consistently across the three seats):
  alpha census: steel 12.0e-6/degC, aluminum 23.0e-6, copper 17.0e-6,
  brass 19.0e-6 (stated as OUR register, near the classical tables);
  aluminum register: E 70000 MPa, sigma_y 150 MPa (ours, for the yield-
  temperature race of seat 3.2);
  stress-concentration chart register (OUR reads of the classical flat-bar
  charts): hole K(d/w=0.25) = 2.62; fillet K(D/d=1.6667, r/d=0.25) = 1.55;
  fillet K(D/d=1.5, r/d=0.125) = 1.80 — quoted as chart reads (approx).
"""
import math

FAIL = []

def pin(name, expected, actual, tol=1e-6):
    ok = abs(expected - actual) <= tol * max(1.0, abs(expected), abs(actual))
    if not ok:
        FAIL.append(f"{name}: expected {expected!r} got {actual!r}")
    print(("PASS " if ok else "FAIL ") + f"{name} = {actual!r}")

def r(x, n=4):
    return round(x, n)

# ============ the carried witness rod (mech ch.10 -> sm ch.1 -> ch.2 -> ch.3) ============
A_ROD = 200.0        # mm^2
E = 200000.0         # MPa (200 GPa)
L_ROD = 2000.0       # mm
F_ROD = 40000.0      # N
SIG_ROD = F_ROD / A_ROD
DELTA_ROD = SIG_ROD / E * L_ROD
pin("W0 rod sigma MPa", 200.0, SIG_ROD)
pin("W0 rod delta mm", 2.0, DELTA_ROD)

# ============ seat 3.1 — indeterminate assemblies by compatibility ============
# W1 THE TWO-WALL STEPPED BAR (the central witness):
# wall A -- steel AB (A1 300 mm^2, L1 400 mm, E1 200000) -- junction B
#           (flange, P = 30 kN pointing LEFT toward A) -- aluminum BC
#           (A2 500 mm^2, L2 600 mm, E2 70000) -- wall C.
# Tension positive; N_AB = R_A (reaction at A, +x), N_BC = R_A - P.
# Equilibrium: R_A + R_C = P (magnitudes). Compatibility: delta_AB + delta_BC = 0.
P1 = 30000.0
A1, L1, E1 = 300.0, 400.0, 200000.0
A2, L2, E2 = 500.0, 600.0, 70000.0
f1 = L1 / (E1 * A1)   # mm per N
f2 = L2 / (E2 * A2)
pin("3.1 W1 f1 mm/N", 6.6666667e-6, f1, 1e-6)
pin("3.1 W1 f2 mm/N", 1.7142857e-5, f2, 1e-6)
R_A = P1 * f2 / (f1 + f2)          # from f1*R_A + f2*(R_A - P1) = 0
pin("3.1 W1 R_A N", 21600.0, R_A)
N_AB = R_A
N_BC = R_A - P1
pin("3.1 W1 N_AB kN", 21.6, N_AB / 1000)
pin("3.1 W1 N_BC kN", -8.4, N_BC / 1000)
R_C = P1 - R_A
pin("3.1 W1 R_C N", 8400.0, R_C)
pin("3.1 W1 sigma AB MPa", 72.0, N_AB / A1)
pin("3.1 W1 sigma BC MPa", -16.8, N_BC / A2)
d_AB = N_AB * f1
d_BC = N_BC * f2
pin("3.1 W1 delta AB mm", 0.144, d_AB, 1e-12)
pin("3.1 W1 delta BC mm", -0.144, d_BC, 1e-12)
pin("3.1 W1 compatibility sum", 0.0, d_AB + d_BC, 1e-15)
pin("3.1 W1 flange force jump kN", 30.0, (N_AB - N_BC) / 1000)
# W2 THE PARALLEL SHARE: steel rod A_s 250 + aluminum tube A_a 400, both
# L = 500 mm, rigid plates carry P = 44 kN together.
L_P = 500.0
k_s = E * 250.0
k_a = 70000.0 * 400.0
P_TOT = 44000.0
P_s = P_TOT * k_s / (k_s + k_a)
P_a = P_TOT * k_a / (k_s + k_a)
pin("3.1 W2 P_s N", 28205.1282, P_s, 5e-6)
pin("3.1 W2 P_a N", 15794.8718, P_a, 5e-6)
pin("3.1 W2 share sum N", 44000.0, P_s + P_a, 1e-9)
d_par = P_s * L_P / k_s
pin("3.1 W2 delta mm", 0.2820513, d_par, 5e-6)
pin("3.1 W2 delta via aluminum", 0.2820513, P_a * L_P / k_a, 5e-6)
pin("3.1 W2 sigma steel MPa", 112.8205, P_s / 250.0, 5e-6)
pin("3.1 W2 sigma aluminum MPa", 39.4872, P_a / 400.0, 5e-6)
pin("3.1 W2 stiffness ratio", 1.7857143, k_s / k_a, 5e-6)
# W3 the stiffness-fraction law
pin("3.1 W3 steel fraction", 0.6410256, k_s / (k_s + k_a), 5e-6)
pin("3.1 W3 aluminum fraction", 0.3589744, k_a / (k_s + k_a), 5e-6)
# W4 THE MISFIT ASSEMBLY: steel bolt A 100 + aluminum sleeve A 600, both
# L = 300 mm; a 0.15 mm gap taken up by the nut (bolt stretched, sleeve squeezed).
L_M = 300.0
MISFIT = 0.15
f_b = L_M / (E * 100.0)
f_sl = L_M / (70000.0 * 600.0)
F_M = MISFIT / (f_b + f_sl)
pin("3.1 W4 f bolt mm/N", 1.5e-5, f_b, 1e-9)
pin("3.1 W4 f sleeve mm/N", 7.1428571e-6, f_sl, 1e-9)
pin("3.1 W4 F N", 6774.1935, F_M, 5e-6)
pin("3.1 W4 sigma bolt MPa", 67.7419, F_M / 100.0, 5e-6)
pin("3.1 W4 sigma sleeve MPa", 11.2903, F_M / 600.0, 5e-6)
pin("3.1 W4 delta bolt mm", 0.1016129, F_M * f_b, 5e-6)
pin("3.1 W4 delta sleeve mm", 0.0483871, F_M * f_sl, 5e-6)
pin("3.1 W4 misfit sum mm", 0.15, F_M * f_b + F_M * f_sl, 1e-12)
# W5 the degree-of-redundancy census (identity pins)
pin("3.1 W5 two-wall degree", 1.0, 2 - 1)
pin("3.1 W5 parallel degree", 1.0, 2 - 1)
pin("3.1 W5 three-bar degree", 2.0, 3 - 1)
# W6 release-and-superpose on W1: release wall C, primary delta_0, X = R_C
d0_primary = P1 * f1
pin("3.1 W6 primary delta mm", 0.2, d0_primary, 1e-12)
f_total = f1 + f2
pin("3.1 W6 flexibility mm/N", 2.3809524e-5, f_total, 1e-6)
pin("3.1 W6 X = R_C N", 8400.0, d0_primary / f_total)
# exercises — E1 (L1) two-wall variant, both steel (A1 250 L1 300, A2 400 L2 500, P 20 kN)
f1e = 300.0 / (E * 250.0)
f2e = 500.0 / (E * 400.0)
P_e = 20000.0
R_Ae = P_e * f2e / (f1e + f2e)
pin("3.1 E1 f1 mm/N", 6e-6, f1e, 1e-9)
pin("3.1 E1 f2 mm/N", 6.25e-6, f2e, 1e-9)
pin("3.1 E1 R_A N", 10204.0816, R_Ae, 5e-6)
pin("3.1 E1 R_C N", 9795.9184, P_e - R_Ae, 5e-6)
pin("3.1 E1 sigma1 MPa", 40.8163, R_Ae / 250.0, 5e-6)
pin("3.1 E1 sigma2 MPa", -24.4898, -(P_e - R_Ae) / 400.0, 5e-6)
pin("3.1 E1 delta1 mm", 0.0612245, R_Ae * f1e, 5e-6)
pin("3.1 E1 delta2 mm", -0.0612245, -(P_e - R_Ae) * f2e, 5e-6)
# exercises — E2 (L1) parallel share variant: steel A 200 + brass A 500
# (E_brass 100000), L 400, P 36 kN
k_se = E * 200.0
k_be = 100000.0 * 500.0
P_e2 = 36000.0
P_se = P_e2 * k_se / (k_se + k_be)
P_be = P_e2 * k_be / (k_se + k_be)
pin("3.1 E2 P steel N", 16000.0, P_se)
pin("3.1 E2 P brass N", 20000.0, P_be)
pin("3.1 E2 delta mm", 0.16, P_se * 400.0 / k_se, 1e-12)
pin("3.1 E2 sigma steel MPa", 80.0, P_se / 200.0)
pin("3.1 E2 sigma brass MPa", 40.0, P_be / 500.0)
# exercises — E4 (L2) steel core A 150 + copper tube A 350 (E_cu 110000),
# L 600, P 50 kN
k_core = E * 150.0
k_tube = 110000.0 * 350.0
P_e4 = 50000.0
P_core = P_e4 * k_core / (k_core + k_tube)
P_tube = P_e4 * k_tube / (k_core + k_tube)
pin("3.1 E4 P core N", 21897.8102, P_core, 5e-6)
pin("3.1 E4 P tube N", 28102.1898, P_tube, 5e-6)
pin("3.1 E4 delta mm", 0.4379562, P_core * 600.0 / k_core, 5e-6)
pin("3.1 E4 sigma core MPa", 145.9854, P_core / 150.0, 5e-6)
pin("3.1 E4 sigma tube MPa", 80.2920, P_tube / 350.0, 5e-6)
# exercises — E5 (L2) misfit variant: gap 0.20, bolt A 120, sleeve A 480, L 240
fb_e = 240.0 / (E * 120.0)
fsl_e = 240.0 / (70000.0 * 480.0)
F_e5 = 0.20 / (fb_e + fsl_e)
pin("3.1 E5 f bolt mm/N", 1e-5, fb_e, 1e-9)
pin("3.1 E5 f sleeve mm/N", 7.1428571e-6, fsl_e, 1e-9)
pin("3.1 E5 F N", 11666.6667, F_e5, 5e-6)
pin("3.1 E5 sigma bolt MPa", 97.2222, F_e5 / 120.0, 5e-6)
pin("3.1 E5 sigma sleeve MPa", 24.3056, F_e5 / 480.0, 5e-6)
pin("3.1 E5 delta bolt mm", 0.1166667, F_e5 * fb_e, 5e-6)
pin("3.1 E5 delta sleeve mm", 0.0833333, F_e5 * fsl_e, 5e-6)
# exercises — E8 (L3) the same-material stepped bar (A1 300 L1 400,
# A2 600 L2 800, both steel, P 30 kN at B leftward)
f1m = 400.0 / (E * 300.0)
f2m = 800.0 / (E * 600.0)
pin("3.1 E8 f1 mm/N", 6.6666667e-6, f1m, 1e-9)
pin("3.1 E8 f2 mm/N", 6.6666667e-6, f2m, 1e-9)
R_Am = P1 * f2m / (f1m + f2m)
pin("3.1 E8 R_A N", 15000.0, R_Am)
pin("3.1 E8 N2 kN", -15.0, (R_Am - P1) / 1000)
pin("3.1 E8 sigma1 MPa", 50.0, R_Am / 300.0)
pin("3.1 E8 sigma2 MPa", -25.0, (R_Am - P1) / 600.0)
pin("3.1 E8 delta1 mm", 0.1, R_Am * f1m, 1e-12)
pin("3.1 E8 delta2 mm", -0.1, (R_Am - P1) * f2m, 1e-12)
# exercises — E9 (L4) three-bar symmetric: outer steel A 200 each,
# center aluminum A 400, all L 300, rigid plate, P 60 kN
k_o = E * 200.0
k_m = 70000.0 * 400.0
P_e9 = 60000.0
# compatibility: P_o/k_o = P_m/k_m -> P_m = (k_m/k_o) P_o = 0.7 P_o
P_o = P_e9 / (2 + k_m / k_o)
P_m = P_e9 - 2 * P_o
pin("3.1 E9 k ratio", 0.7, k_m / k_o, 1e-12)
pin("3.1 E9 P outer N", 22222.2222, P_o, 5e-6)
pin("3.1 E9 P mid N", 15555.5556, P_m, 5e-6)
pin("3.1 E9 equilibrium sum", 60000.0, 2 * P_o + P_m, 1e-9)
pin("3.1 E9 delta mm", 0.1666667, P_o * 300.0 / k_o, 5e-7)
pin("3.1 E9 delta mid", 0.1666667, P_m * 300.0 / k_m, 5e-7)
pin("3.1 E9 sigma outer MPa", 111.1111, P_o / 200.0, 5e-6)
pin("3.1 E9 sigma mid MPa", 38.8889, P_m / 400.0, 5e-6)

# ============ seat 3.2 — thermal stresses and their bookkeeping ============
AL_ST, AL_AL, AL_CU, AL_BR = 12.0e-6, 23.0e-6, 17.0e-6, 19.0e-6
# W1 the free-expansion census: steel rod L = 2 m, dT = 40 degC
dT1 = 40.0
d_T_free = AL_ST * L_ROD * dT1
pin("3.2 W1 free expansion mm", 0.96, d_T_free)
pin("3.2 W1 free strain", 4.8e-4, AL_ST * dT1, 1e-12)
# W2 the fully-constrained bar: stress = E alpha dT (compression)
SIG_T = E * AL_ST * dT1
pin("3.2 W2 thermal stress MPa", 96.0, SIG_T)
pin("3.2 W2 wall force N", 19200.0, SIG_T * A_ROD)
pin("3.2 W2 force via EA*delta/L", 19200.0, E * A_ROD * d_T_free / L_ROD)
pin("3.2 W2 MPa per degC", 2.4, E * AL_ST, 1e-12)
# W3 the rail/gap problem: rail L 18 m, gap 8 mm, dT +45
L_RAIL, GAP, dT_R = 18000.0, 8.0, 45.0
free_rail = AL_ST * L_RAIL * dT_R
pin("3.2 W3 free rail mm", 9.72, free_rail)
stroke = free_rail - GAP
pin("3.2 W3 stroke mm", 1.72, stroke)
SIG_RAIL = E * stroke / L_RAIL
pin("3.2 W3 rail stress MPa", 19.1111, SIG_RAIL, 5e-5)
pin("3.2 W3 zero-stress gap mm", 9.72, AL_ST * L_RAIL * dT_R)
# W4 the two-material composite between rigid walls: steel rod A_s 300 +
# aluminum tube A_a 450, both L = 350, dT = +30 (both compressed, common F)
L_C, dT_C = 350.0, 30.0
A_cs, A_ca = 300.0, 450.0
dTs = AL_ST * L_C * dT_C
dTa = AL_AL * L_C * dT_C
pin("3.2 W4 steel wants mm", 0.126, dTs, 1e-12)
pin("3.2 W4 aluminum wants mm", 0.2415, dTa, 1e-12)
f_cs = L_C / (E * A_cs)
f_ca = L_C / (70000.0 * A_ca)
pin("3.2 W4 f steel mm/N", 5.8333333e-6, f_cs, 1e-9)
pin("3.2 W4 f aluminum mm/N", 1.1111111e-5, f_ca, 1e-9)
F_C = (dTs + dTa) / (f_cs + f_ca)
pin("3.2 W4 common force N", 21688.5246, F_C, 5e-6)  # engine truth 2026-12-18 (the pre-prose 21692.3077 was a hand-division drift)
pin("3.2 W4 sigma steel MPa", 72.2951, F_C / A_cs, 5e-6)
pin("3.2 W4 sigma aluminum MPa", 48.1967, F_C / A_ca, 5e-6)
pin("3.2 W4 compatibility zero", 0.0,
    (dTs - F_C * f_cs) + (dTa - F_C * f_ca), 1e-12)
# W5 the bookkeeping ledger: delta_T + delta_P = 0 (constrained)
pin("3.2 W5 ledger identity", 0.0, d_T_free - SIG_T * A_ROD * L_ROD / (E * A_ROD), 1e-12)
# W6 the cooled-bar pole (tension from cooling)
SIG_COLD = E * AL_ST * 40.0
pin("3.2 W6 cold steel tension MPa", 96.0, SIG_COLD)
pin("3.2 W6 cold aluminum MPa", 80.5, 70000.0 * AL_AL * 50.0, 1e-12)
# exercises — E1 (L1) copper free expansion: L 1.5 m, dT 60
pin("3.2 E1 copper free mm", 1.53, AL_CU * 1500.0 * 60.0)
# exercises — E2 (L1) the same copper bar fully constrained
pin("3.2 E2 copper stress MPa", 112.2, 110000.0 * AL_CU * 60.0, 1e-12)
pin("3.2 E2 copper MPa per degC", 1.87, 110000.0 * AL_CU, 1e-12)
# exercises — E3 (L1) rail variant: gap 6, rail 12 m, dT 40 -> no contact
pin("3.2 E3 free mm", 5.76, AL_ST * 12000.0 * 40.0)
pin("3.2 E3 contact stroke mm", 0.0, max(0.0, AL_ST * 12000.0 * 40.0 - 6.0))
# exercises — E4 (L2) gap-just-closed variant: rail 12 m, dT 50, gap 5
pin("3.2 E4 free mm", 7.2, AL_ST * 12000.0 * 50.0)
pin("3.2 E4 stroke mm", 2.2, AL_ST * 12000.0 * 50.0 - 5.0)
pin("3.2 E4 stress MPa", 36.6667, E * (AL_ST * 12000.0 * 50.0 - 5.0) / 12000.0, 5e-5)
# exercises — E5 (L2) composite variant: steel tube A 500 + aluminum core
# A 200, L 400, dT 35
L_e5, dT_e5 = 400.0, 35.0
A_es, A_ea = 500.0, 200.0
dTs_e5 = AL_ST * L_e5 * dT_e5
dTa_e5 = AL_AL * L_e5 * dT_e5
pin("3.2 E5 steel wants mm", 0.168, dTs_e5, 1e-12)
pin("3.2 E5 aluminum wants mm", 0.322, dTa_e5, 1e-12)
f_es = L_e5 / (E * A_es)
f_ea = L_e5 / (70000.0 * A_ea)
pin("3.2 E5 f steel mm/N", 4e-6, f_es, 1e-9)
pin("3.2 E5 f aluminum mm/N", 2.8571429e-5, f_ea, 1e-9)
F_e5c = (dTs_e5 + dTa_e5) / (f_es + f_ea)
pin("3.2 E5 common force N", 15043.8596, F_e5c, 5e-6)  # engine truth 2026-12-18
pin("3.2 E5 sigma steel MPa", 30.0877, F_e5c / A_es, 5e-6)
pin("3.2 E5 sigma aluminum MPa", 75.2193, F_e5c / A_ea, 5e-6)
# exercises — E6 (L2) the cooling-tension variant: steel 2 m, dT -45
pin("3.2 E6 tension MPa", 108.0, E * AL_ST * 45.0, 1e-12)
pin("3.2 E6 wall force N", 21600.0, E * AL_ST * 45.0 * A_ROD)
# exercises — E7 (L3) the yield-temperature race
pin("3.2 E7 steel yield dT degC", 104.1667, 250.0 / (E * AL_ST), 5e-6)
pin("3.2 E7 aluminum yield dT degC", 93.1677, 150.0 / (70000.0 * AL_AL), 5e-6)
# exercises — E9 (L4) the bimetallic mismatch: steel + brass strips,
# L 80 mm, dT 30
pin("3.2 E9 steel free mm", 0.0288, AL_ST * 80.0 * 30.0, 1e-12)
pin("3.2 E9 brass free mm", 0.0456, AL_BR * 80.0 * 30.0, 1e-12)
pin("3.2 E9 mismatch mm", 0.0168, (AL_BR - AL_ST) * 80.0 * 30.0, 1e-12)
# exercises — E10 (L4) temperature in ONE segment: steel bar, seg1 L 500
# heated dT 50, seg2 L 300 cold; both A 300; walls rigid
d_T_1 = AL_ST * 500.0 * 50.0
pin("3.2 E10 seg1 free mm", 0.3, d_T_1, 1e-12)
f_10 = (500.0 + 300.0) / (E * 300.0)
F_10 = d_T_1 / f_10
pin("3.2 E10 F N", 22500.0, F_10)
pin("3.2 E10 sigma MPa", 75.0, F_10 / 300.0)
pin("3.2 E10 delta1 mm", 0.1125, d_T_1 - F_10 * 500.0 / (E * 300.0), 1e-12)
pin("3.2 E10 delta2 mm", -0.1125, -F_10 * 300.0 / (E * 300.0), 1e-12)
# exercises — E13 (L6) the gap design: never exceed 50 MPa at dT 60, rail 18 m
pin("3.2 E13 free mm", 12.96, AL_ST * 18000.0 * 60.0)
pin("3.2 E13 allowed stroke mm", 4.5, 50.0 * 18000.0 / E)
pin("3.2 E13 minimum gap mm", 8.46, AL_ST * 18000.0 * 60.0 - 50.0 * 18000.0 / E)

# ============ seat 3.3 — Saint-Venant, concentrations, multiaxial ============
# W0 the P/A read on the witness specimen
P33 = 10000.0
SIG33 = P33 / (math.pi * 100.0 / 4)
pin("3.3 W0 sigma MPa", 127.3240, SIG33, 5e-6)
# W2 the hole in the flat bar: w 40, t 5, d 10, P = 12 kN
W_PL, T_PL, D_H, P_PL = 40.0, 5.0, 10.0, 12000.0
A_gross = W_PL * T_PL
A_net = (W_PL - D_H) * T_PL
SIG_gross = P_PL / A_gross
SIG_net = P_PL / A_net
K_HOLE = 2.62   # OUR chart register read at d/w = 0.25 (approx)
pin("3.3 W2 gross area mm2", 200.0, A_gross)
pin("3.3 W2 net area mm2", 150.0, A_net)
pin("3.3 W2 sigma gross MPa", 60.0, SIG_gross)
pin("3.3 W2 sigma net MPa", 80.0, SIG_net)
pin("3.3 W2 d/w ratio", 0.25, D_H / W_PL)
pin("3.3 W2 sigma max MPa", 209.6, K_HOLE * SIG_net)
# W3 the fillet step: w 40 -> 24, t 5, r 6, P = 12 kN
D_STEP, d_STEP, R_FIL = 40.0, 24.0, 6.0
SIG_0f = P_PL / (d_STEP * T_PL)
K_FIL = 1.55   # OUR chart register read at D/d = 1.6667, r/d = 0.25
pin("3.3 W3 D/d ratio", 1.6666667, D_STEP / d_STEP, 1e-6)
pin("3.3 W3 r/d ratio", 0.25, R_FIL / d_STEP)
pin("3.3 W3 sigma0 MPa", 100.0, SIG_0f)
pin("3.3 W3 sigma max MPa", 155.0, K_FIL * SIG_0f)
# W4 generalized Hooke: (100, 0, -50) MPa on the register steel (nu 0.30)
NU = 0.30
sx, sy, sz = 100.0, 0.0, -50.0
ex = (sx - NU * (sy + sz)) / E
ey = (sy - NU * (sx + sz)) / E
ez = (sz - NU * (sx + sy)) / E
pin("3.3 W4 eps_x", 0.000575, ex, 1e-12)
pin("3.3 W4 eps_y", -0.000075, ey, 1e-12)
pin("3.3 W4 eps_z", -0.0004, ez, 1e-12)
# W5 dilatation + bulk modulus
e_dil = ex + ey + ez
pin("3.3 W5 dilatation", 1e-4, e_dil, 1e-12)
pin("3.3 W5 law (1-2nu)*sum/E", 1e-4, (1 - 2 * NU) * (sx + sy + sz) / E, 1e-12)
K_BULK = E / (3 * (1 - 2 * NU))
pin("3.3 W5 bulk modulus MPa", 166666.6667, K_BULK, 5e-6)
SIG_H = 100.0
e_hydro = 3 * (1 - 2 * NU) * SIG_H / E
pin("3.3 W5 hydrostatic dilatation", 6e-4, e_hydro, 1e-12)
pin("3.3 W5 hydrostatic via (1-2nu)", 6e-4, (1 - 2 * NU) * 3 * SIG_H / E, 1e-12)
# W6 the thin-walled tube: mean d 100, t 2.5, p 2 MPa
D_T, T_T, P_TUBE = 100.0, 2.5, 2.0
S_HOOP = P_TUBE * D_T / (2 * T_T)
S_LONG = P_TUBE * D_T / (4 * T_T)
pin("3.3 W6 hoop MPa", 40.0, S_HOOP)
pin("3.3 W6 longitudinal MPa", 20.0, S_LONG)
eps_h = (S_HOOP - NU * S_LONG) / E
eps_l = (S_LONG - NU * S_HOOP) / E
pin("3.3 W6 eps hoop", 1.7e-4, eps_h, 1e-12)
pin("3.3 W6 delta d mm", 0.017, eps_h * D_T, 1e-12)
pin("3.3 W6 eps long", 4e-5, eps_l, 1e-12)
pin("3.3 W6 delta L(200) mm", 0.008, eps_l * 200.0, 1e-12)
# exercises — E1 (L1) net-area read: w 50, t 6, d 12, P 18 kN
pin("3.3 E1 A net mm2", 228.0, (50.0 - 12.0) * 6.0)
pin("3.3 E1 sigma net MPa", 78.9474, 18000.0 / 228.0, 5e-6)
# exercises — E3 (L1) hole variant: w 36, t 4, d 9, P 8.1 kN
pin("3.3 E3 d/w", 0.25, 9.0 / 36.0)
pin("3.3 E3 A net mm2", 108.0, (36.0 - 9.0) * 4.0)
pin("3.3 E3 sigma0 MPa", 75.0, 8100.0 / 108.0)
pin("3.3 E3 sigma max MPa", 196.5, 2.62 * 8100.0 / 108.0)
# exercises — E4 (L2) fillet variant: D/d 1.5, r/d 0.125 -> K 1.80
SIG_0e4 = 10800.0 / (20.0 * 6.0)
pin("3.3 E4 sigma0 MPa", 90.0, SIG_0e4)
pin("3.3 E4 sigma max MPa", 162.0, 1.80 * SIG_0e4)
# exercises — E5 (L2) generalized Hooke variant: (120, -40, 0)
sx5, sy5, sz5 = 120.0, -40.0, 0.0
ex5 = (sx5 - NU * (sy5 + sz5)) / E
ey5 = (sy5 - NU * (sx5 + sz5)) / E
ez5 = (sz5 - NU * (sx5 + sy5)) / E
pin("3.3 E5 eps_x", 0.00066, ex5, 1e-12)
pin("3.3 E5 eps_y", -0.00038, ey5, 1e-12)
pin("3.3 E5 eps_z", -0.00012, ez5, 1e-12)
pin("3.3 E5 dilatation", 1.6e-4, ex5 + ey5 + ez5, 1e-12)
pin("3.3 E5 dilatation law", 1.6e-4, (1 - 2 * NU) * 80.0 / E, 1e-12)
# exercises — E8 (L2) tube variant: d 80, t 2, p 1.6
S_h8 = 1.6 * 80.0 / (2 * 2.0)
S_l8 = 1.6 * 80.0 / (4 * 2.0)
pin("3.3 E8 hoop MPa", 32.0, S_h8)
pin("3.3 E8 longitudinal MPa", 16.0, S_l8)
pin("3.3 E8 eps hoop", 1.36e-4, (S_h8 - NU * S_l8) / E, 1e-12)
pin("3.3 E8 delta d mm", 0.01088, (S_h8 - NU * S_l8) / E * 80.0, 1e-12)
# exercises — E9 (L4) open-ended tube (no caps): sigma_long = 0
pin("3.3 E9 eps hoop open", 2e-4, S_HOOP / E, 1e-12)
pin("3.3 E9 delta d open mm", 0.02, S_HOOP / E * D_T, 1e-12)
pin("3.3 E9 delta difference mm", 0.003, S_HOOP / E * D_T - (S_HOOP - NU * S_LONG) / E * D_T, 1e-12)
# exercises — E10 (L4) the concentration audit: FOS on sigma_max vs net
pin("3.3 E10 FOS on sigma max", 1.1928, 250.0 / (K_HOLE * SIG_net), 5e-5)
pin("3.3 E10 FOS on net", 3.125, 250.0 / SIG_net, 1e-12)
# exercises — E13 (L6) the hydrostatic line re-verified at 100 MPa
pin("3.3 E13 line value", 6e-4, 3 * (1 - 2 * NU) * 100.0 / E, 1e-12)

# ============ the chapter census (bookkeeping) ============
SEATS = {
    "3.1": "som-indeterminate-assemblies-compatibility",
    "3.2": "som-thermal-stresses-bookkeeping",
    "3.3": "som-saint-venant-concentrations-multiaxial",
}
print(f"\nseat ids: {SEATS}")
print(f"quiz keys: 3.1 [0,0,1,2,0] 3.2 [2,1,0,0,2] 3.3 [4,2,2,1,1]")
print("key census: probed FREE vs the LIVE 661-key all-books census"
      " (985 lessons, dumpedAt 2026-12-18T08:28Z) — the first three candidate"
      " keys [2,4,1,3,0]/[4,2,0,3,1]/[3,1,4,0,2] ALL COLLIDED (dld/rom-pla,"
      " qchem/dual-register, dld/rtl) and were discarded — the trap law's"
      " record; these three are census-free with spread >= 4 vs the som bank"
      " (7 keys) and pairwise >= 3")

if FAIL:
    print(f"\npin_check_sm3: {len(FAIL)} FAIL")
    for f in FAIL:
        print("  " + f)
    raise SystemExit(1)
print("\npin_check_sm3: ALL GREEN")
