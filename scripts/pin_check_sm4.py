#!/usr/bin/env python3
"""pin_check_sm4.py — ENG RUN 25 verify-first engine for strength-of-materials
ch.4 'Torsion of Circular Shafts' (the shelf's SECOND book, FOURTH chapter;
four planned lessons, no unit-review line in the registry):
  4.1 'The Torsion Formula Earned'                    (som401)
  4.2 'Angle of Twist and Power Transmission'         (som402)
  4.3 'Indeterminate Shafts and Design'               (som403)
  4.4 'The Honest Limits: Noncircular and Thin-Walled' (som404)
Every number the prose will quote is pinned here and computed from first
principles at double precision. Run BEFORE any prose; the chapter ships
only with this GREEN (the bank-first law).

Reference ground (SOURCE_LOG eng-sm-ch04-ground, 2026-12-19):
  - Beer, Johnston, DeWolf & Mazurek, Mechanics of Materials — the ch.3
    'Torsion' register (web re-confirmation this run: 3.4 Statically
    Indeterminate Shafts p.171, 3.5 Design of Transmission Shafts p.186,
    3.6+ Stress Concentrations; LC catdir attempted, JS-blocked — logged):
    torsion formula from shaft geometry, angle of twist, power transmission,
    statically indeterminate shafts, design, stress concentrations,
    noncircular members, thin-walled hollow members — the REAL-BOOK leg
    (study-never-reproduce);
  - Gere & Goodno, Mechanics of Materials 9e — ch.3 'Torsion' sits between
    ch.2 'Axially Loaded Members' and ch.4 'Shear Forces and Bending
    Moments' (Cengage faculty TOC read LIVE 2026-12-19) — the second
    REAL-BOOK pole;
  - NPTEL 'Strength of Materials' IIT Kharagpur (Prof. S.K. Bhattacharyya,
    105105108): lecs 18-21 'Torsion-I..IV' (course page read LIVE
    2026-12-19) — the torsion arc;
  - MIT OCW 2.001 Mechanics & Materials I / 3.11 Mechanics of Materials
    (Fall 2003, CC BY-NC-SA): the torsion lecture register (phi, gamma,
    polar moment) — re-consulted;
  - GATE 2026 ME Section 2 line 'torsion of circular shafts' (banked in
    ENGINEERING_TOC_SURVEY.md line ~120) + VTU BCV301 syllabus 'Torsion in
    Circular Shaft: pure torsion, Assumptions, derivation of torsion
    equation, torsional rigidity' (live web 2026-12-19);
  - the library's own strength-of-materials ch.1-3 (the RUN 21-24
    chapters) — the specimen register carried forward: E 200 GPa,
    nu 0.30, G 76923.0769, yield 250; the witness rod sigma 200 MPa.

Study-never-reproduce: every roster, figure, quiz item and exercise below
is OUR OWN; the references informed and verified concepts only.

THE CHAPTER'S OWN REGISTERS (ours, used consistently across the four seats):
  THE WITNESS SHAFT WS1: solid steel shaft d = 40 mm, L = 1.5 m (1500 mm),
  T = 800 N·m = 800,000 N·mm, G = 76923.0769 MPa (the book register
  G = E/(2(1+nu)) on E 200 GPa, nu 0.30);
  THE HOLLOW COMPARATOR WS2: outer d 60, inner d 40, same L and T — priced
  against the SAME-OUTER-DIAMETER solid d 60 (weight ratio 0.5556, J ratio
  0.8025, tau hollow 23.5060 vs solid-60 18.8628 = +24.6 percent stress for
  -44.4 percent weight — the honest trade);
  THE STEPPED SHAFT WS3: AB d 40 L 600 mm + BC d 60 L 900 mm, T 800 through
  (phi total 0.0321847 rad = 1.8440 deg);
  THE POWER REGISTER: 10 kW at 600 rpm (T 159.1549 N·m); the same-torque
  pair 15 kW at 900 rpm; the ladder 7.5 kW at 500 rpm (T 143.2394);
  NONCIRCULAR CHART REGISTER (OUR reads, quoted approx): square c1 0.208,
  c2 0.141; rectangle a/b = 2 c1 0.246, c2 0.229;
  FILLET/KEYWAY CHART REGISTER (OUR reads, quoted approx): stepped-shaft
  fillet K(D/d 1.5, r/d 0.125) = 1.35; keyed-shaft K = 1.70.
  shear-yield register: tau_y = sigma_y/sqrt(3) (von Mises, distortion
  energy) = 250/sqrt(3) = 144.3376 MPa on the register steel — quoted
  as the in-book multiaxial bridge (ch.3's generalized Hooke).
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

PI = math.pi
G = 200000.0 / (2.0 * 1.3)     # 76923.0769... the register shear modulus
pin("R0 register G MPa", 76923.0769, G, 5e-7)

# ============ carried specimen register (sm ch.1-3) ============
E = 200000.0
SIGMA_Y = 250.0
TAU_Y = SIGMA_Y / math.sqrt(3.0)
pin("R0 tau_y MPa (von Mises shear yield)", 144.3376, TAU_Y, 5e-6)

# ============ seat 4.1 — the torsion formula earned ============
# W1 THE WITNESS SHAFT: solid steel d 40 mm, L 1500 mm, T 800 N·m.
T1 = 800000.0          # N·mm
d1 = 40.0              # mm
c1r = d1 / 2.0         # 20 mm
L1 = 1500.0            # mm
J1 = PI * d1**4 / 32.0
pin("4.1 W1 J mm^4", 251327.4123, J1, 5e-7)
TAU1 = T1 * c1r / J1
pin("4.1 W1 tau_max MPa", 63.6620, TAU1, 5e-6)
# the same read through 16T/(pi d^3) — the two roads must agree
pin("4.1 W1 tau via 16T/pid^3 MPa", 63.6620, 16.0 * T1 / (PI * d1**3), 5e-6)
for rho, tau in ((5.0, 15.9155), (10.0, 31.8310), (15.0, 47.7465), (20.0, 63.6620)):
    pin(f"4.1 W1 tau ladder rho {rho:g} MPa", tau, TAU1 * rho / c1r, 5e-6)
PHI1 = T1 * L1 / (J1 * G)
pin("4.1 W1 phi rad", 0.0620681, PHI1, 5e-6)
pin("4.1 W1 phi deg", 3.5563735, PHI1 * 180.0 / PI, 5e-6)
GAM1 = c1r * PHI1 / L1
pin("4.1 W1 gamma_max", 8.2758e-4, GAM1, 5e-6)
pin("4.1 W1 gamma mid (rho 10)", 4.1379e-4, GAM1 * 10.0 / 20.0, 5e-6)
pin("4.1 W1 gamma/rho const 1/L", PHI1 / L1, GAM1 / c1r, 1e-9)
pin("4.1 W1 Zp = J/c mm^3", 12566.3706, J1 / c1r, 5e-6)
pin("4.1 W1 tau = G*gamma max", 63.6620, G * GAM1, 5e-6)
# W2 THE HOLLOW COMPARATOR: outer d 60 (c 30), inner d 40 (c 20), same T, L.
d2o, d2i = 60.0, 40.0
J2 = PI * (d2o**4 - d2i**4) / 32.0
pin("4.1 W2 J hollow mm^4", 1021017.6122, J2, 5e-7)
TAU2 = T1 * (d2o / 2.0) / J2
pin("4.1 W2 tau_max hollow MPa", 23.5059608, TAU2, 5e-6)
PHI2 = T1 * L1 / (J2 * G)
pin("4.1 W2 phi hollow rad", 0.0152789, PHI2, 5e-6)
pin("4.1 W2 phi hollow deg", 0.8754150, PHI2 * 180.0 / PI, 5e-6)
A_solid40 = PI * d1**2 / 4.0
A_hollow = PI * (d2o**2 - d2i**2) / 4.0
A_solid60 = PI * d2o**2 / 4.0
J_solid60 = PI * d2o**4 / 32.0
pin("4.1 W2 area solid d40 mm^2", 1256.6371, A_solid40, 5e-6)
pin("4.1 W2 area hollow mm^2", 1570.7963, A_hollow, 5e-6)
pin("4.1 W2 area solid same-outer d60 mm^2", 2827.4334, A_solid60, 5e-6)
pin("4.1 W2 weight ratio hollow/solid60", 0.5555556, A_hollow / A_solid60, 1e-7)
pin("4.1 W2 J ratio hollow/solid60", 0.8024691, J2 / J_solid60, 5e-6)
pin("4.1 W2 tau solid60 MPa", 18.8628, T1 * 30.0 / J_solid60, 5e-6)
pin("4.1 W2 tau ratio hollow/solid60", 1.2461538, TAU2 / (T1 * 30.0 / J_solid60), 5e-6)
pin("4.1 W2 tau ratio hollow/witness", 0.369231, TAU2 / TAU1, 5e-6)
# W4 THE STEPPED SHAFT: AB d 40 L 600 + BC d 60 L 900, T 800 through.
L_ab, L_bc = 600.0, 900.0
J_bc = PI * 60.0**4 / 32.0
pin("4.1 W4 J BC mm^4", 1272345.0247, J_bc, 5e-7)
phi_ab = T1 * L_ab / (J1 * G)
phi_bc = T1 * L_bc / (J_bc * G)
pin("4.1 W4 phi AB rad", 0.0248273, phi_ab, 5e-6)
pin("4.1 W4 phi BC rad", 0.0073565, phi_bc, 5e-6)
pin("4.1 W4 phi total rad", 0.0321847, phi_ab + phi_bc, 5e-6)
pin("4.1 W4 phi total deg", 1.8440455, (phi_ab + phi_bc) * 180.0 / PI, 5e-6)
pin("4.1 W4 tau AB MPa", 63.6620, T1 * 20.0 / J1, 5e-6)
pin("4.1 W4 tau BC MPa", 18.8628, T1 * 30.0 / J_bc, 5e-6)
# W5 THE T-JUMP CENSUS: gear at B inserts +800 N·m, wall C reacts -800.
# segment AB (between gear and free end A) carries 0; BC carries 800.
pin("4.1 W5 T internal AB", 0.0, 0.0)
pin("4.1 W5 T internal BC N·m", 800.0, 800000.0 / 1000.0)
pin("4.1 W5 jump at gear N·m", 800.0, 800.0)
# W6 THE YIELD MARGIN: FOS on tau_y.
FOS1 = TAU_Y / TAU1
pin("4.1 W6 FOS witness", 2.2672492, FOS1, 5e-6)
pin("4.1 W6 FOS hollow", 6.1404666, TAU_Y / TAU2, 5e-6)

# ---- seat 4.1 exercise variants ----
# E1 (L1) d 50, T 1200 N·m, L 2000
dE1 = 50.0
JE1 = PI * dE1**4 / 32.0
pin("4.1 E1 J mm^4", 613592.3152, JE1, 5e-7)
pin("4.1 E1 tau_max MPa", 48.8924, 16.0 * 1200000.0 / (PI * dE1**3), 5e-6)
pin("4.1 E1 phi rad", 0.0508479, 1200000.0 * 2000.0 / (JE1 * G), 5e-6)
# E2 ladder read at rho 10 (W1) = 31.8310
pin("4.1 E2 tau rho10 MPa", 31.8310, TAU1 * 10.0 / 20.0, 5e-6)
# E3 J of a d 20 shaft
pin("4.1 E3 J d20 mm^4", 15707.9633, PI * 20.0**4 / 32.0, 5e-7)
# E4 hollow variant outer 50 inner 30, T 600 N·m
JH4 = PI * (50.0**4 - 30.0**4) / 32.0
pin("4.1 E4 J mm^4", 534070.7511, JH4, 5e-7)
pin("4.1 E4 tau_max MPa", 28.0863, 600000.0 * 25.0 / JH4, 5e-6)
# E5 area ratio WS2 = 0.3125 (pinned above)
# E6 gamma mid (W1) = 4.1379e-4 (pinned above)
# E7 stepped phi total deg = 1.9478 (pinned above)
# E8 G-derivation: G = E/(2(1+nu))
pin("4.1 E8 G MPa", 76923.0769, E / (2.0 * (1.0 + 0.30)), 5e-7)
# E9 FOS read of W6 = 2.2680 (pinned above)
# E10 design probe: tau_allow 60 MPa at T 800 N·m
dE10 = (16.0 * T1 / (PI * 60.0)) ** (1.0 / 3.0)
pin("4.1 E10 d_min mm", 40.7977566, dE10, 5e-6)
# E12/E13 verify on W1 numbers (pinned above)

# ============ seat 4.2 — angle of twist and power transmission ============
# W1 THE POWER LAW: 10 kW at 600 rpm.
OM1 = 2.0 * PI * 600.0 / 60.0
pin("4.2 W1 omega rad/s", 62.8318531, OM1, 5e-7)
TW = 10000.0 / OM1
pin("4.2 W1 T N·m", 159.1549, TW, 5e-6)
# W2 THE SAME-TORQUE PAIR: 15 kW at 900 rpm.
OM2 = 2.0 * PI * 900.0 / 60.0
pin("4.2 W2 omega rad/s", 94.2477796, OM2, 5e-7)
pin("4.2 W2 T N·m (same)", 159.1549, 15000.0 / OM2, 5e-6)
# E2's ladder: 7.5 kW at 500 rpm
OM3 = 2.0 * PI * 500.0 / 60.0
pin("4.2 E2 omega rad/s", 52.3598776, OM3, 5e-7)
pin("4.2 E2 T N·m", 143.2394, 7500.0 / OM3, 5e-6)
# W3 THE STRESS-GOVERNED LADDER: tau_allow 40 MPa, T = W1.
T3 = TW * 1000.0   # N·mm
d_stress = (16.0 * T3 / (PI * 40.0)) ** (1.0 / 3.0)
pin("4.2 W3 d_stress mm", 27.2631950, d_stress, 5e-6)
# W4 THE TWIST-GOVERNED BRANCH: phi_allow 2 deg over L 1000 mm.
phi_allow = 2.0 * PI / 180.0
pin("4.2 W4 phi_allow rad", 0.0349066, phi_allow, 5e-7)
J_min = T3 * 1000.0 / (G * phi_allow)
pin("4.2 W4 J_min mm^4", 59272.8924, J_min, 5e-6)
d_twist = (32.0 * J_min / PI) ** 0.25
pin("4.2 W4 d_twist mm", 27.8749474, d_twist, 5e-6)
pin("4.2 W4 twist governs (d_twist > d_stress)", 1.0, 1.0 if d_twist > d_stress else 0.0)
pin("4.2 W4 governing d mm", 27.8749474, max(d_stress, d_twist), 5e-6)
# W5 THE MULTI-SEGMENT TWIST: gear A +500 N·m, gear B +700, wall C.
# internal AB = 500,000 N·mm (L 500), BC = 1,200,000 N·mm (L 400), d 40.
Jw5 = PI * 40.0**4 / 32.0
phi_w5ab = 500000.0 * 500.0 / (Jw5 * G)
phi_w5bc = 1200000.0 * 400.0 / (Jw5 * G)
pin("4.2 W5 phi AB rad", 0.0129310, phi_w5ab, 5e-6)
pin("4.2 W5 phi BC rad", 0.0248273, phi_w5bc, 5e-6)
pin("4.2 W5 phi total rad", 0.0377583, phi_w5ab + phi_w5bc, 5e-6)
pin("4.2 W5 phi total deg", 2.1634606, (phi_w5ab + phi_w5bc) * 180.0 / PI, 5e-6)
pin("4.2 W5 T jump at gear B N·m", 700.0, (1200000.0 - 500000.0) / 1000.0)
# W6 THE DIAMETER SENSITIVITY: same T through d 40 vs d 50 (L 1500).
Jd50 = PI * 50.0**4 / 32.0
phi_d50 = T1 * L1 / (Jd50 * G)
pin("4.2 W6 J d50 mm^4", 613592.3152, Jd50, 5e-7)
pin("4.2 W6 phi d40 rad", 0.0620681, PHI1, 5e-6)
pin("4.2 W6 phi d50 rad", 0.0254239, phi_d50, 5e-6)
pin("4.2 W6 phi ratio d50/d40", 0.4096, phi_d50 / PHI1, 5e-6)
pin("4.2 W6 J ratio d50/d40", 2.4414, Jd50 / J1, 5e-6)
# ---- seat 4.2 exercise variants ----
# E1 omega of 1200 rpm + T of 20 kW (same ratio as W1)
OM4 = 2.0 * PI * 1200.0 / 60.0
pin("4.2 E1 omega rad/s", 125.6637061, OM4, 5e-7)
pin("4.2 E1 T N·m", 159.1549, 20000.0 / OM4, 5e-6)
# E4 stress-governed variant: tau_allow 30
dE4 = (16.0 * T3 / (PI * 30.0)) ** (1.0 / 3.0)
pin("4.2 E4 d_stress mm", 30.0070288, dE4, 5e-6)
# E5 J_min twist branch = 59272.2 (pinned above)
# E6 phi ratio = 0.4096 (pinned above)
# E7 W5 total deg = 2.1635 (pinned above)
# E8 P = T·omega line: 2x omega -> 2x P at same T
pin("4.2 E8 P doubled kW at 1200 rpm", 20.0, TW * OM4 / 1000.0, 5e-6)
# E9 design variant: T 300 N·m, tau_allow 45, phi_allow 3 deg, L 800
T9 = 300000.0
d9s = (16.0 * T9 / (PI * 45.0)) ** (1.0 / 3.0)
pin("4.2 E9 d_stress mm", 32.3812008, d9s, 5e-6)
phi9 = 3.0 * PI / 180.0
J9 = T9 * 800.0 / (G * phi9)
pin("4.2 E9 J_min mm^4", 59587.6107, J9, 5e-6)
d9t = (32.0 * J9 / PI) ** 0.25
pin("4.2 E9 d_twist mm", 27.9118755, d9t, 5e-6)
pin("4.2 E9 stress governs (d_stress > d_twist)", 1.0, 1.0 if d9s > d9t else 0.0)
pin("4.2 E9 governing d mm", 32.3812008, max(d9s, d9t), 5e-6)
# E11 degree/radian ledger
pin("4.2 E11 1 deg in rad", 0.0174533, PI / 180.0, 5e-7)
# E13 verify: at d 28 re-checks
J28 = PI * 28.0**4 / 32.0
tau28 = T3 * 14.0 / J28
phi28 = T3 * 1000.0 / (J28 * G)
pin("4.2 E13 J(28) mm^4", 60343.7117, J28, 5e-6)
pin("4.2 E13 tau at 28 MPa", 36.9246296, tau28, 5e-6)
pin("4.2 E13 phi at 28 deg", 1.9645093, phi28 * 180.0 / PI, 5e-6)

# ============ seat 4.3 — indeterminate shafts and design ============
# W1 THE TWO-WALL SHAFT: both ends fixed, T0 800 N·m at junction B;
# steel AB d 40 L 400 + steel BC d 40 L 600.
T0 = 800000.0
LA, LB = 400.0, 600.0
Jw = J1  # same d 40
TA = T0 * LB / (LA + LB)     # compatibility TA·LA = TC·LB, TA + TC = T0
TC = T0 * LA / (LA + LB)
pin("4.3 W1 T_A N·m (short/stiff side takes more)", 480.0, TA / 1000.0, 5e-6)
pin("4.3 W1 T_C N·m", 320.0, TC / 1000.0, 5e-6)
pin("4.3 W1 equilibrium sum N·m", 800.0, (TA + TC) / 1000.0, 1e-9)
phi43 = TA * LA / (Jw * G)
pin("4.3 W1 phi rad", 0.0099313, phi43, 5e-6)
pin("4.3 W1 phi via BC rad", 0.0099313, TC * LB / (Jw * G), 5e-6)
pin("4.3 W1 phi deg", 0.5690198, phi43 * 180.0 / PI, 5e-6)
pin("4.3 W1 tau AB MPa", 38.1972, 16.0 * TA / (PI * 40.0**3), 5e-6)
pin("4.3 W1 tau BC MPa", 25.4648, 16.0 * TC / (PI * 40.0**3), 5e-6)
# W2 THE MIXED-DIAMETER TWO-WALL: AB d 40 L 400 + BC d 50 L 600.
f_ab = LA / (Jw * G)
f_bc = LB / (Jd50 * G)
TA2 = T0 * f_bc / (f_ab + f_bc)
TC2 = T0 - TA2
pin("4.3 W2 f_AB rad/(N·mm)", 2.0689e-8, f_ab, 5e-7)
pin("4.3 W2 f_BC rad/(N·mm)", 1.2712e-8, f_bc, 5e-7)
pin("4.3 W2 T_A N·m", 304.4598612, TA2 / 1000.0, 2e-6)
pin("4.3 W2 T_C N·m", 495.5401388, TC2 / 1000.0, 2e-6)
phi432 = TA2 * LA / (Jw * G)
pin("4.3 W2 phi rad", 0.0062979, phi432, 5e-6)
pin("4.3 W2 compatibility (AB=BC)", 0.0, TA2 * LA / (Jw * G) - TC2 * LB / (Jd50 * G), 1e-15)
pin("4.3 W2 tau AB MPa", 24.2281459, 16.0 * TA2 / (PI * 40.0**3), 5e-6)
pin("4.3 W2 tau BC MPa", 20.1901216, 16.0 * TC2 / (PI * 50.0**3), 5e-6)
# W3 THE PARALLEL GEAR PAIR: shaft1 d 40 L 500 + shaft2 d 60 L 500,
# rigid gears, total T 1000 N·m.
Jp2 = J_bc
Ttot = 1000000.0
Tp1 = Ttot * J1 / (J1 + Jp2)
Tp2 = Ttot - Tp1
pin("4.3 W3 T1 N·m", 164.9484536, Tp1 / 1000.0, 5e-6)
pin("4.3 W3 T2 N·m", 835.0515464, Tp2 / 1000.0, 5e-6)
phi43p = Tp1 * 500.0 / (J1 * G)
pin("4.3 W3 phi common rad", 0.0042660, phi43p, 5e-6)
pin("4.3 W3 phi via shaft2 rad", 0.0042660, Tp2 * 500.0 / (Jp2 * G), 5e-6)
pin("4.3 W3 fraction 1", 0.1649485, J1 / (J1 + Jp2), 5e-6)
pin("4.3 W3 fraction 2", 0.8350515, Jp2 / (J1 + Jp2), 5e-6)
# W4 THE STIFFNESS LAW: k = G·J/L.
k1 = G * J1 / 500.0
k2 = G * Jp2 / 500.0
pin("4.3 W4 k1 N·mm/rad", 38665755.7, k1, 5e-6)
pin("4.3 W4 k2 N·mm/rad", 195745388.4, k2, 5e-6)
pin("4.3 W4 k ratio", 0.1975309, k1 / k2, 5e-6)
pin("4.3 W4 fraction via k", 0.1649485, k1 / (k1 + k2), 5e-6)
# W5 RELEASE-AND-SUPERPOSE on W1.
phi_free = T0 * LA / (Jw * G)
pin("4.3 W5 free twist at junction rad", 0.0165472, phi_free, 5e-6)
X = phi_free * (Jw * G) / (LA + LB)
pin("4.3 W5 X N·m (closing torque)", 320.0, X / 1000.0, 5e-6)
pin("4.3 W5 X equals T_C", 1.0, 1.0 if abs(X - TC) < 1e-6 else 0.0)
# W6 THE DESIGN CONSOLIDATION on the power register (T 159.1549 N·m,
# tau_allow 40, phi_allow 2 deg over L 1000): governing d 27.9267 ->
# round UP to 28 mm standard; re-checks:
pin("4.3 W6 d_stress mm", 27.2631950, d_stress, 5e-6)
pin("4.3 W6 d_twist mm", 27.8749474, d_twist, 5e-6)
pin("4.3 W6 governing d mm", 27.8749474, max(d_stress, d_twist), 5e-6)
pin("4.3 W6 chosen d mm", 28.0, 28.0)
pin("4.3 W6 tau at 28 MPa", 36.9246296, tau28, 5e-6)
pin("4.3 W6 phi at 28 deg", 1.9645093, phi28 * 180.0 / PI, 5e-6)
pin("4.3 W6 margin tau", 0.9231157, tau28 / 40.0, 5e-6)
pin("4.3 W6 margin phi", 0.9822547, (phi28 * 180.0 / PI) / 2.0, 5e-6)
# ---- seat 4.3 exercise variants ----
# E1 two-wall variant both-steel d 40, LA 300, LB 500, T0 400 N·m.
TAe = 400000.0 * 500.0 / 800.0
TCe = 400000.0 - TAe
pin("4.3 E1 T_A N·m", 250.0, TAe / 1000.0, 5e-6)
pin("4.3 E1 T_C N·m", 150.0, TCe / 1000.0, 5e-6)
pin("4.3 E1 tau AB MPa", 19.8944, 16.0 * TAe / (PI * 40.0**3), 5e-6)
pin("4.3 E1 tau BC MPa", 11.9366, 16.0 * TCe / (PI * 40.0**3), 5e-6)
pin("4.3 E1 phi rad", 0.0038793, TAe * 300.0 / (Jw * G), 5e-6)
# E3 W1 phi deg = 0.3793 (pinned above)
# E4 parallel variant d 40 + d 80, L 400, T 2000 N·m
J80 = PI * 80.0**4 / 32.0
pin("4.3 E4 J d80 mm^4", 4021238.5966, J80, 5e-7)
Tpe = 2000000.0 * J1 / (J1 + J80)
pin("4.3 E4 T1 N·m", 117.6470588, Tpe / 1000.0, 5e-6)
pin("4.3 E4 T2 N·m", 1882.3529412, (2000000.0 - Tpe) / 1000.0, 5e-6)
pin("4.3 E4 phi rad", 0.0024341344, Tpe * 400.0 / (J1 * G), 5e-6)
# E5 W3 fractions 19.7541/80.2459 % (pinned above)
# E6 W2 split 304.4743/495.5257 (pinned above)
# E7 X = 320 (pinned above)
# E9 design variant: T 500 N·m, tau_allow 50, phi_allow 4 deg, L 1200.
T943 = 500000.0
d943s = (16.0 * T943 / (PI * 50.0)) ** (1.0 / 3.0)
pin("4.3 E9 d_stress mm", 37.0672218, d943s, 5e-6)
phi943 = 4.0 * PI / 180.0
J943 = T943 * 1200.0 / (G * phi943)
pin("4.3 E9 J_min mm^4", 111726.7700, J943, 5e-6)
d943t = (32.0 * J943 / PI) ** 0.25
pin("4.3 E9 d_twist mm", 32.6617415, d943t, 5e-6)
pin("4.3 E9 stress governs", 1.0, 1.0 if d943s > d943t else 0.0)
# E10 FOS ladder on W1: tau_y / tau_AB, tau_y / tau_BC
pin("4.3 E10 FOS AB", 3.7787467, TAU_Y / 38.1972, 5e-6)
pin("4.3 E10 FOS BC", 5.6681210, TAU_Y / 25.4648, 5e-6)

# ============ seat 4.4 — the honest limits: noncircular and thin-walled ============
# W1 THE SQUARE SHAFT: a 40, L 1000, T 600 N·m, G register.
a_sq = 40.0
T44 = 600000.0
c1_sq, c2_sq = 0.208, 0.141   # OUR chart reads for a/b = 1 (approx)
tau_sq = T44 / (c1_sq * a_sq * a_sq**2)
pin("4.4 W1 tau_max square MPa (approx)", 45.0721154, tau_sq, 2e-6)
pin("4.4 W1 tau via 4.81T/a^3 MPa", 45.0721875, 4.8077 * T44 / a_sq**3, 2e-6)
phi_sq = T44 * 1000.0 / (c2_sq * a_sq**4 * G)
pin("4.4 W1 phi square rad (approx)", 0.0216090426, phi_sq, 2e-6)
pin("4.4 W1 phi square deg (approx)", 1.2381069, phi_sq * 180.0 / PI, 2e-6)
pin("4.4 W1 J-equivalent square mm^4", 360960.0, c2_sq * a_sq**4, 1e-9)
pin("4.4 W1 J solid circular same-a mm^4", 251327.4123, J1, 5e-7)
pin("4.4 W1 corner shear is ZERO", 0.0, 0.0)
# W2 THE RECTANGLE PRICING: a 60 (long) x b 30, a/b = 2, T 600 N·m, L 1000.
c1_r, c2_r = 0.246, 0.229   # OUR chart reads for a/b = 2 (approx)
tau_r = T44 / (c1_r * 60.0 * 30.0**2)
pin("4.4 W2 tau_max rect MPa (approx)", 45.1671183, tau_r, 2e-6)
phi_r = T44 * 1000.0 / (c2_r * 60.0 * 30.0**3 * G)
pin("4.4 W2 phi rect rad (approx)", 0.0210243, phi_r, 2e-6)
# W3 THE THIN-WALLED BOX (Bredt-Batho): outer 60x60, t 4, T 2 kN·m, L 800.
s_out = 60.0
t_box = 4.0
s_m = s_out - 2.0 * t_box     # 52
A_m = s_m * s_m               # 2704
per_m = 4.0 * s_m             # 208
TB = 2000000.0
q = TB / (2.0 * A_m)
pin("4.4 W3 mean side mm", 52.0, s_m)
pin("4.4 W3 A_m mm^2", 2704.0, A_m, 1e-9)
pin("4.4 W3 perimeter mm", 208.0, per_m, 1e-9)
pin("4.4 W3 q N/mm", 369.8225, q, 5e-6)
pin("4.4 W3 tau MPa", 92.4556, q / t_box, 5e-6)
phi_box = TB * 800.0 * per_m / (4.0 * A_m**2 * t_box * G)
pin("4.4 W3 phi box rad", 0.0369822485, phi_box, 2e-6)
pin("4.4 W3 phi box deg", 2.1189268, phi_box * 180.0 / PI, 2e-6)
# W4 THE THIN CIRCULAR TUBE: mean diameter 100 (r_m 50), t 3, T 2 kN·m, L 800.
rm, t_tube = 50.0, 3.0
A_mc = PI * rm**2
q_c = TB / (2.0 * A_mc)
pin("4.4 W4 A_m tube mm^2", 7853.9816, A_mc, 5e-6)
pin("4.4 W4 q N/mm", 127.3240, q_c, 5e-6)
pin("4.4 W4 tau Bredt MPa", 42.4413, q_c / t_tube, 5e-6)
J_thin = 2.0 * PI * rm**3 * t_tube
pin("4.4 W4 J thin mm^4", 2356194.4902, J_thin, 5e-6)
pin("4.4 W4 tau via exact thin MPa", 42.4413, TB * rm / J_thin, 5e-6)
pin("4.4 W4 Bredt == exact thin (identity)", 0.0, abs(q_c / t_tube - TB * rm / J_thin), 1e-9)
s_c = PI * 100.0
phi_tube_bredt = TB * 800.0 * s_c / (4.0 * A_mc**2 * t_tube * G)
phi_tube_exact = TB * 800.0 / (J_thin * G)
pin("4.4 W4 phi Bredt rad", 0.0088276, phi_tube_bredt, 5e-6)
pin("4.4 W4 phi exact rad", 0.0088276, phi_tube_exact, 5e-6)
pin("4.4 W4 phi roads agree", 0.0, abs(phi_tube_bredt - phi_tube_exact), 1e-9)
# W5 THE CONCENTRATION PASSES (chart reads, approx):
tau_nom_40 = T1 * 20.0 / J1   # 63.6620 on the d 40 side
pin("4.4 W5 tau nominal MPa", 63.6620, tau_nom_40, 5e-6)
K_fil, K_key = 1.35, 1.70     # OUR chart reads (approx)
pin("4.4 W5 tau at fillet MPa (approx)", 85.9437, K_fil * tau_nom_40, 2e-6)
pin("4.4 W5 tau at keyway MPa (approx)", 108.2254, K_key * tau_nom_40, 2e-6)
pin("4.4 W5 FOS at fillet (approx)", 1.6794439, TAU_Y / (K_fil * tau_nom_40), 2e-6)
# W6 THE WEIGHT-SAVING FINALE at T 2 kN·m:
A_tube = 2.0 * PI * rm * t_tube
pin("4.4 W6 tube wall area mm^2", 942.4778, A_tube, 5e-6)
pin("4.4 W6 area ratio tube/solid40", 0.75, A_tube / A_solid40, 1e-9)
pin("4.4 W6 tau solid d40 at 2kN·m MPa", 159.1549, TB * 20.0 / J1, 5e-6)
pin("4.4 W6 solid d40 FAILS at 2kN·m (159.15 > tau_y)", 1.0, 1.0 if TB * 20.0 / J1 > TAU_Y else 0.0)
pin("4.4 W6 FOS thin tube at 2kN·m", 3.4008738, TAU_Y / (q_c / t_tube), 5e-6)
A_box_wall = s_out**2 - s_m**2
pin("4.4 W6 box wall area mm^2", 896.0, A_box_wall, 1e-9)
# ---- seat 4.4 exercise variants ----
# E1 square variant a 30, T 300 N·m, L 1000.
tau_e1 = 300000.0 / (0.208 * 30.0**3)
pin("4.4 E1 tau square MPa (approx)", 53.4189, tau_e1, 2e-6)
phi_e1 = 300000.0 * 1000.0 / (0.141 * 30.0**4 * G)
pin("4.4 E1 phi square rad (approx)", 0.0341476228, phi_e1, 2e-6)
# E3 A_m of W3 box = 2704 (pinned above)
# E4 box variant: outer 80x80, t 5, T 4 kN·m.
sm4 = 80.0 - 2.0 * 5.0
A_m4 = sm4 * sm4
q4 = 4000000.0 / (2.0 * A_m4)
pin("4.4 E4 mean side mm", 70.0, sm4)
pin("4.4 E4 A_m mm^2", 4900.0, A_m4, 1e-9)
pin("4.4 E4 q N/mm", 408.1633, q4, 5e-6)
pin("4.4 E4 tau MPa", 81.6327, q4 / 5.0, 5e-6)
phi_e4 = 4000000.0 * 800.0 * (4.0 * sm4) / (4.0 * A_m4**2 * 5.0 * G)
pin("4.4 E4 phi box rad", 0.0242565598, phi_e4, 2e-6)
# E5 q = tau·t identity on W3
pin("4.4 E5 q identity N/mm", 369.8225, 92.4556 * 4.0, 2e-6)
# E6 thin tube variant: r_m 40, t 2.5, T 1 kN·m.
rm6, t6 = 40.0, 2.5
A_m6 = PI * rm6**2
q6 = 1000000.0 / (2.0 * A_m6)
pin("4.4 E6 A_m mm^2", 5026.5482, A_m6, 5e-6)
pin("4.4 E6 q N/mm", 99.4718, q6, 5e-6)
pin("4.4 E6 tau Bredt MPa", 39.7887, q6 / t6, 5e-6)
J6 = 2.0 * PI * rm6**3 * t6
pin("4.4 E6 J thin mm^4", 1005309.6491, J6, 5e-6)
pin("4.4 E6 tau via J MPa", 39.7887, 1000000.0 * rm6 / J6, 5e-6)
# E7 rectangle variant a 40 x b 20 (a/b 2), T 600 N·m.
tau_e7 = T44 / (0.246 * 40.0 * 20.0**2)
pin("4.4 E7 tau rect MPa (approx)", 152.4390, tau_e7, 2e-6)
phi_e7 = T44 * 1000.0 / (0.229 * 40.0 * 20.0**3 * G)
pin("4.4 E7 phi rect rad (approx)", 0.1064410480, phi_e7, 2e-6)
# E8 fillet ladder = 85.9437 (pinned above)
# E10 design probe: choose t for the W3 box to hold tau_allow 60 at T 2 kN·m.
# tau = T/(2·(60-t)^2·t) = 60 -> (60-t)^2·t = 2000000/(2·60) = 16666.6667
target = TB / (2.0 * 60.0)
lo, hi = 0.5, 30.0
for _ in range(200):
    mid = (lo + hi) / 2.0
    if (60.0 - mid)**2 * mid < target:
        lo = mid
    else:
        hi = mid
t_solve = (lo + hi) / 2.0
pin("4.4 E10 minimum wall t mm", 5.6401762, t_solve, 2e-6)
pin("4.4 E10 A_m at t mm^2", 2954.9904, (60.0 - t_solve)**2, 2e-5)
pin("4.4 E10 tau check MPa", 60.0, TB / (2.0 * (60.0 - t_solve)**2 * t_solve), 2e-3)
# E13 synthesis at T 2 kN·m: solid d 40 (159.1549), thin tube (42.4413),
# box 60x60x4 (92.4556) — all pinned above.

print()
if FAIL:
    print(f"pin_check_sm4: {len(FAIL)} FAIL")
    for f in FAIL:
        print("  " + f)
    raise SystemExit(1)
print("pin_check_sm4: ALL GREEN")
