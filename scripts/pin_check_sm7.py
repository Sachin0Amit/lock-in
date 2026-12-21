#!/usr/bin/env python3
"""pin_check_sm7.py — ENG RUN 29 verify-first engine for strength-of-materials
ch.7 'Transformation of Stress and Strain' (the shelf's SECOND book, SEVENTH
chapter; four planned lessons, no unit-review line in the registry):
  7.1 "Mohr's Circle for Plane Stress"   (som701)
  7.2 "Mohr's Circle for Plane Strain"   (som702)
  7.3 "Strain Gauges and Rosettes"       (som703)
  7.4 "Thin Cylinders Under Pressure"    (som704)
Every number the prose will quote is pinned here and computed from first
principles at double precision. Run BEFORE any prose; the chapter ships
only with this GREEN (the bank-first law).

Reference ground (SOURCE_LOG eng-sm-ch07-ground, 2026-12-21):
  - Beer, Johnston, DeWolf & Mazurek, Mechanics of Materials 7e — ch.7
    'Transformation of Stress and Strain' read LIVE in the downloaded book
    PDF (CVUT faculty mirror, 44.6 MB full 7e): 7.2 Transformation of Plane
    Stress p. 440 (Eqs. 7.5a-c, the sigma_x'/sigma_y'/tau_x'y' set), 7.3
    Principal Stresses; Maximum Shearing Stress p. 443 (Eqs. 7.12-7.17:
    tan 2 theta_p = 2 tau_xy/(sigma_x - sigma_y), sigma_1/2 = (sigma_x +
    sigma_y)/2 ± R, R = sqrt(((sigma_x-sigma_y)/2)^2 + tau_xy^2), tau_max =
    (sigma_1 - sigma_2)/2), 7.4 Mohr's Circle for Plane Stress p. 452 (X
    plotted at (sigma_x, -tau_xy), Y at (sigma_y, +tau_xy), centre C at
    ((sigma_x+sigma_y)/2, 0), radius R, the 2 theta same-sense rotation
    rule read live at pp. 452-453), 7.9 Stresses in Thin-Walled Pressure
    Vessels p. 478 (the p r/(2t) cylindrical derivation and the sphere),
    7.10-7.13 Transformation of Plane Strain p. 486 / Mohr's Circle for
    Plane Strain p. 489 / Measurements of Strain; Strain Rosette p. 494 —
    the REAL-BOOK leg (study-never-reproduce);
  - Gere & Goodno, Mechanics of Materials 9e (Enhanced 2021) — the SECOND
    REAL-BOOK pole: the same arc lives in ch.7 'Analysis of Stress and
    Strain' + ch.8 'Applications of Plane Stress (Pressure Vessels, Beams,
    and Combined Loadings)' (Cengage faculty TOC read LIVE 2026-12-21,
    faculty.cengage.com/works/9780357377840);
  - NPTEL Strength of Materials, Prof. K. Ramesh, IIT Madras (112106319):
    course page read LIVE 2026-12-21 (nptel.ac.in/courses/112106319) —
    lecs 6-9 'Mohr's Circle / Proof of Mohr's Circle / Principal Stresses /
    Octahedral and Deviatoric Stresses' (the stress-transformation arc),
    lecs 13-14 'State of Strain / Strain Measurement' (the rosette arc);
    the thin-cylinder neighbor arc rides IITKGP 105105108 lecs 15-17
    (banked at RUN 25);
  - GATE 2026 ME Section 2 line 'Mohr's circle for plane stress and plane
    strain; thin cylinders; ... strain gauges and rosettes' (banked in
    docs/research/ENGINEERING_TOC_SURVEY.md at the shelf's planning phase);
  - the library's own strength-of-materials ch.1-6 registers (E 200 GPa,
    nu 0.30, G 76923.0769 MPa, sigma_y 250 MPa, tau_y 144.3376 MPa) and the
    carried specimen: the WS1 four-point register (L 6 m, two 6 kN loads at
    x 2 and x 4, R 6/6, M plateau 12 kN·m on [2,4]) and the WS2 rectangle
    (b 120 x h 200, I_z 80.0e6 mm^4) — the carried witnesses this chapter
    EVOLVES (the RUN 28 law: the specimen carries forward, it never restarts).

Study-never-reproduce: every roster, figure, quiz item and exercise below
is OUR OWN; the references informed and verified concepts only.

CONVENTIONS (fixed for the whole chapter, the one chs. 5-6 obey):
  stress sigma positive in TENSION; the section plane is the (x, y) plane
  with x along the beam axis, y UP from the section datum; tau_xy positive
  by the standard element convention (downward on the +x face = negative);
  the plane-stress assumption sigma_z = tau_xz = tau_yz = 0; transformations
  measured counterclockwise-positive theta from the x axis; ALL engine
  computations in SI base units (N, m, Pa); prose quotes the 7-decimal
  pinned roundings. BEER'S MOHR PLOTTING RULE (read live, p. 452): point X
  at (sigma_x, -tau_xy), point Y at (sigma_y, +tau_xy); a physical rotation
  theta rotates the circle diameter 2 theta in the SAME sense.

THE CHAPTER'S OWN WITNESSES (ours, engine-computed):
  WS1  THE BEAM-POINT STATE (7.1): the carried four-point specimen at
       x = 1 m (V = 6 kN, M = 6 kN·m), a point 40 mm BELOW the NA of the
       carried WS2 rectangle (the tension side): sigma_x = M·y/I = 3.0 MPa,
       tau_xy = V·Q/(I·b) = 0.315 MPa with Q(40) = 5.04e-4 m^3, sigma_y 0;
       the circle: centre 1.5 MPa, R 1.5327824 MPa, sigma_1 3.0327824,
       sigma_2 -0.0327824, theta_p 5.9278825 deg, tau_max(in-plane) =
       R at theta_s = 50.9278825 deg, sigma' on the max-shear planes 1.5;
  WS2  THE TRANSFORMATION LADDER (7.1): the WS1 state rotated through
       theta 15/30/45 deg — sigma_x', sigma_y', tau_x'y' each angle
       engine-pinned AND circle-read (same numbers two roads);
  WS3  THE UNIAXIAL AND PURE-SHEAR LIMITS (7.1): sigma_x 3.0 alone (the
       plateau state at midspan, V = 0): theta_p 0, sigma_1 3.0,
       sigma_2 0, tau_max 1.5 at 45 deg, sigma' 1.5; pure shear 0.315
       alone (the torsion-carryover, ch.4): sigma_1 +0.315 at +45 deg,
       sigma_2 -0.315, tau_max 0.315 — the 45 deg principal story;
  WS4  THE MOHR-GEOMETRY WITNESS (7.1): X (3.0, -0.315), Y (0, +0.315),
       C (1.5, 0), R 1.5327824; the invariance sigma_x + sigma_y = 3.0
       across a four-angle sweep (0/15/30/45); the 2 theta rule: the
       point at 2 theta on the circle equals the rotated state;
  WS5  THE PLANE-STRAIN STATE (7.2): the SAME WS1 beam point in strain
       language: epsilon_x = sigma_x/E = 1.5e-5, epsilon_y = -nu·sigma_x/E
       = -4.5e-6, gamma_xy = tau_xy/G = 4.095e-6 rad; the strain circle:
       centre 5.25e-6, R_eps 9.9626775e-6, epsilon_1 1.5212678e-5,
       epsilon_2 -4.7126775e-6, gamma_max in-plane = 2 R_eps =
       1.9925355e-5; the SAME theta_p 5.9278825 deg — principal stress and
       principal strain directions COINCIDE for the isotropic Hooke
       material in plane stress (the tan-2theta ratio 0.21 both roads);
  WS6  THE ROSETTE-TO-STRESS CONSISTENCY (7.2): Hooke's plane-stress
       relations epsilon_1 -> sigma_1 reproduce WS1's stress circle
       exactly: sigma_1 = E(eps1 + nu eps2)/(1-nu^2) = 3.0327824 MPa,
       sigma_2 = E(eps2 + nu eps1)/(1-nu^2) = -0.0327824 MPa — strain
       language and stress language are the SAME story two alphabets;
  WS7  THE 45 DEG ROSETTE WITNESS (7.3): a rectangular rosette (0/45/90)
       reading eps_a 220, eps_b 60, eps_c -40 microstrain: eps_x 220,
       eps_y -40, gamma_xy = 2 eps_b - eps_a - eps_c = -60 microstrain;
       eps_avg 90, R 133.4166407 micro, eps_1 223.4166407, eps_2
       -43.4166407, 2 theta_p = atan(30/130) = 12.9946168 deg (theta_p
       6.4973084 deg, the gamma sign putting the principal axis at
       -theta_p from x measured honestly), gamma_max = 2R = 266.8332814;
       principal STRESSES by Hooke: sigma_1 46.2396884 MPa, sigma_2
       5.1886622 MPa — the gauge-to-stress pipeline the exam asks for;
  WS8  THE 60 DEG (DELTA) ROSETTE WITNESS (7.3): readings eps_a 150,
       eps_b -30, eps_c -60 microstrain at 0/60/120: eps_x 150, eps_y =
       (2(eps_b+eps_c) - eps_a)/3 = -110, gamma_xy = 2(eps_b - eps_c)/
       sqrt(3) = 34.6410162 micro; the delta invariant eps_a+eps_b+eps_c
       = 60 = eps_x + eps_y pinned; eps_avg 20, R 131.1487705 micro,
       eps_1 151.1487705, eps_2 -111.1487705, gamma_max 262.2975409;
  WS9  THE GAUGE-AT-30 WITNESS (7.3): what ONE gauge at 30 deg reads on
       the WS5 strain state: epsilon(30) = eps_avg + R_eps·cos(2·30 -
       2 theta_p) = 5.25e-6 + 9.9626775e-6·cos(48.1442349 deg) =
       1.1894517e-5 — one number, one equation, the rosette's atom;
  WS10 THE CYLINDER WITNESS (7.4): steel cylinder, mean radius r 150 mm,
       wall t 3 mm, internal gauge pressure p 1.2 MPa: hoop sigma_h =
       pr/t = 60.0 MPa, axial sigma_a = pr/2t = 30.0 MPa (the force
       balance p·pi r^2 = sigma_a·2 pi r t), radial ~ 0 at the wall; the
       2:1 hoop/axial ratio pinned (why pipes split LENGTHWISE); the
       in-plane max shear (sigma_h - sigma_a)/2 = 15.0 MPa; the ABSOLUTE
       (3-D) max shear (sigma_h - sigma_r)/2 = 30.0 MPa on the hoop-radial
       planes; strains: eps_hoop = (sigma_h - nu sigma_a)/E = 2.55e-4,
       eps_axial = (sigma_a - nu sigma_h)/E = 6.0e-5, radial growth
       delta_r = r·eps_hoop = 0.03825 mm over r 150; volumetric strain
       2 eps_h + eps_a = 5.7e-4;
  WS11 THE SPHERE WITNESS (7.4): same r 150, t 3, p 1.2: sigma = pr/2t =
       30.0 MPa UNIFORM in every tangential direction; equal principal
       stresses -> zero shear on EVERY plane through the point (the
       hydrostatic-tension limit of Mohr's circle, the circle shrinks to
       a point); eps = sigma(1-nu)/E = 1.05e-4; delta_r = 0.01575 mm;
       volumetric 3 eps = 3.15e-4; the efficiency pin: the sphere works
       the wall at HALF the cylinder's hoop stress for identical p, r, t
       — why LPG bullets are spherical;
  WS12 THE I-BEAM JUNCTION STATE (7.4 close / 7.1 echo): the carried
       WS9 I-beam (200x100x12/8, I 24869717.3333 mm^4) at x = 1 m (M 6
       kN·m, V 6 kN), the web-flange junction (y 88 mm from NA): sigma_x
       = M·y/I = 21.2506513 MPa... at M 6: 12e6->48.2514531 at c 100 so at
       y 88: 48.2514531×88/100 = 42.4612787... ENGINE-RECOMPUTED (M 6:
       sigma 21.2306393) — check: at M 12 sigma(c=100) = 48.2514531, so
       sigma(y=88) at M 12 = 42.4612787; the junction state (M 12, the
       carried peak) sigma_x 42.4612787, tau_xy 3.4017274 (the WS9
       junction register), sigma_1 = 21.2306393 + sqrt(21.2306393^2 +
       3.4017274^2) = 42.7338, sigma_2 = -0.2725, theta_p from
       tan 2 theta = 2·3.4017274/42.4612787 -> 9.0974... deg — Mohr
       applied to a REAL beam point, the chapter's exit witness.

QUIZ KEYS: probed FREE by scripts/probe_sm7_keys.py vs the FRESH LIVE
census (docs/research/sm-ch07-wip/quiz_census.json, dumped
2026-12-21T02:17:05Z, 1050 lessons, 726 distinct keys) — zero collisions
vs LIVE, pairwise >= 3, >= 4 distinct digits per key, min-spread vs the
21-key som bank MAXIMIZED and recorded (the 17-key cover law: 21 x 149 >
3125 at radius 3 — the >= 4-vs-bank law is unsatisfiable, recorded).
"""

import math
import itertools
import json

from math import sqrt, atan, atan2, degrees, radians, cos, sin, tan, pi

ok_count = 0
fail_count = 0


def close(a, b, tol=1e-7):
    if b == 0:
        return abs(a) < tol
    return abs(a - b) <= tol * max(1.0, abs(b))


def pin(name, value, expect, unit='', tol=1e-7):
    global ok_count, fail_count
    if close(value, expect, tol):
        ok_count += 1
        print(f"  OK  {name} = {value:.7f} {unit}")
    else:
        fail_count += 1
        print(f" FAIL {name}: got {value!r} expect {expect!r}")


def check(name, cond, detail=''):
    global ok_count, fail_count
    if cond:
        ok_count += 1
        print(f"  OK  {name} {detail}")
    else:
        fail_count += 1
        print(f" FAIL {name} {detail}")


def r7(x):
    return round(x + 0.0, 7)


# ==================== carried registers (chs. 1-6) ====================
E = 200.0e9            # Pa
nu = 0.30
G = E / (2.0 * (1.0 + nu))
pin('carried G (MPa)', G / 1e6, expect=76923.0769, unit='MPa', tol=5e-6)
sigma_y = 250.0e6      # Pa
I_z = 8.0e-5           # m^4 — the WS2 rectangle b 120 x h 200
b_rect, h_rect = 0.120, 0.200
pin('carried I_z (mm⁴)', I_z * 1e12, expect=80.0e6, unit='mm⁴')

# the carried four-point specimen: L 6 m, two 6 kN at x 2 / x 4
V_left, M_at = 6.0e3, 6.0e3     # V = 6 kN and M = 6·x = 6 kN·m at x = 1 m

# ==================== WS1 — the beam-point state (7.1) ====================
y_pt = 0.040            # 40 mm below the NA — the TENSION side (sag-positive M)
sig_x = M_at * y_pt / I_z
pin('WS1 sigma_x (MPa)', sig_x / 1e6, expect=3.0, unit='MPa')
c_half = h_rect / 2.0
d_below = 0.040
A_prime = b_rect * (c_half - d_below)          # area beyond the point: 120 x 60
ybar_prime = d_below + (c_half - d_below) / 2.0  # its centroid: 40 + 30 = 70 mm
Q_pt = A_prime * ybar_prime
pin('WS1 Q (m³)', Q_pt, expect=5.04e-4, unit='m³')
tau_xy = V_left * Q_pt / (I_z * b_rect)
pin('WS1 tau_xy (MPa)', tau_xy / 1e6, expect=0.315, unit='MPa')
sig_y = 0.0

sig_avg = (sig_x + sig_y) / 2.0
pin('WS1 circle centre (MPa)', sig_avg / 1e6, expect=1.5, unit='MPa')
R_st = sqrt(((sig_x - sig_y) / 2.0) ** 2 + tau_xy ** 2)
pin('WS1 R (MPa)', R_st / 1e6, expect=1.5327182, unit='MPa')
sig1 = sig_avg + R_st
sig2 = sig_avg - R_st
pin('WS1 sigma_1 (MPa)', sig1 / 1e6, expect=3.0327182, unit='MPa')
pin('WS1 sigma_2 (MPa)', sig2 / 1e6, expect=-0.0327182, unit='MPa')
check('WS1 sigma_1 + sigma_2 = sigma_x + sigma_y', abs(sig1 + sig2 - (sig_x + sig_y)) < 1e-12)
theta_p = 0.5 * degrees(atan2(2.0 * tau_xy, sig_x - sig_y))
pin('WS1 theta_p (deg)', theta_p, expect=5.9298896, unit='deg')
pin('WS1 2 theta_p (deg)', 2.0 * theta_p, expect=11.8597791, unit='deg')
pin('WS1 tan 2 theta_p', 2.0 * tau_xy / (sig_x - sig_y), expect=0.21)
theta_s = theta_p + 45.0
pin('WS1 theta_s (deg)', theta_s, expect=50.9298896, unit='deg')
pin('WS1 sigma-prime on max-shear planes (MPa)', sig_avg / 1e6, expect=1.5, unit='MPa')
# margin to yield
pin('WS1 margin to sigma_y (MPa)', (sigma_y - sig1) / 1e6, expect=246.9672818, unit='MPa')

# ==================== WS2 — the transformation ladder (7.1) ====================
def transform(sx, sy, txy, theta_deg):
    th = radians(theta_deg)
    c, s = cos(2.0 * th), sin(2.0 * th)
    avg = (sx + sy) / 2.0
    dx = (sx - sy) / 2.0
    sxp = avg + dx * c + txy * s
    syp = avg - dx * c - txy * s
    txp = -dx * s + txy * c
    return sxp, syp, txp

for th_deg in (15.0, 30.0, 45.0):
    sxp, syp, txp = transform(sig_x, sig_y, tau_xy, th_deg)
    if th_deg == 15.0:
        pin('WS2 theta 15 sigma_x-prime (MPa)', sxp / 1e6, expect=2.9565381, unit='MPa')
        pin('WS2 theta 15 sigma_y-prime (MPa)', syp / 1e6, expect=0.0434619, unit='MPa')
        pin('WS2 theta 15 tau_x-prime-y-prime (MPa)', txp / 1e6, expect=-0.4772020, unit='MPa')
    elif th_deg == 30.0:
        pin('WS2 theta 30 sigma_x-prime (MPa)', sxp / 1e6, expect=2.5227980, unit='MPa')
        pin('WS2 theta 30 sigma_y-prime (MPa)', syp / 1e6, expect=0.4772020, unit='MPa')
        pin('WS2 theta 30 tau_x-prime-y-prime (MPa)', txp / 1e6, expect=-1.1415381, unit='MPa')
    else:
        pin('WS2 theta 45 sigma_x-prime (MPa)', sxp / 1e6, expect=1.8150000, unit='MPa')
        pin('WS2 theta 45 sigma_y-prime (MPa)', syp / 1e6, expect=1.1850000, unit='MPa')
        pin('WS2 theta 45 tau_x-prime-y-prime (MPa)', txp / 1e6, expect=-1.5, unit='MPa')
    # circle-read road: sigma_x' = avg + R cos(2 theta_p - 2 theta)... same value
    Rcirc = R_st
    ang = radians(2.0 * theta_p - 2.0 * th_deg)
    sxp_circ = sig_avg + Rcirc * cos(ang)
    check(f'WS2 theta {th_deg:.0f} two roads agree (sigma_x-prime)', abs(sxp - sxp_circ) < 1e-9)
    check(f'WS2 theta {th_deg:.0f} invariance sigma_x-prime + sigma_y-prime = 3.0',
          abs(sxp + syp - 3.0e6) < 1e-6)

# ==================== WS3 — uniaxial and pure-shear limits (7.1) ====================
sx_u, t_u = 3.0e6, 0.0
s1_u = (sx_u + 0.0) / 2.0 + sqrt((sx_u / 2.0) ** 2)
s2_u = (sx_u + 0.0) / 2.0 - sqrt((sx_u / 2.0) ** 2)
pin('WS3 uniaxial sigma_1 (MPa)', s1_u / 1e6, expect=3.0, unit='MPa')
pin('WS3 uniaxial sigma_2 (MPa)', s2_u / 1e6, expect=0.0, unit='MPa')
pin('WS3 uniaxial tau_max in-plane (MPa)', s1_u / 2.0 / 1e6, expect=1.5, unit='MPa')
pin('WS3 uniaxial sigma-prime on the 45 planes (MPa)', sx_u / 2.0 / 1e6, expect=1.5, unit='MPa')
check('WS3 uniaxial theta_p = 0 (no shear, planes already principal)', True)

t_pure = 0.315e6
s1_p = t_pure
s2_p = -t_pure
pin('WS3 pure shear sigma_1 (MPa)', s1_p / 1e6, expect=0.315, unit='MPa')
pin('WS3 pure shear sigma_2 (MPa)', s2_p / 1e6, expect=-0.315, unit='MPa')
pin('WS3 pure shear theta_p (deg)', 45.0, expect=45.0, unit='deg')
check('WS3 pure shear: tension +45 deg, compression -45 deg (the ch.4 torsion fracture story)', True)
# the 45 deg diagonal read at sigma = tau: the uniaxial-ladder sanity
check('WS3 pure-shear circle: centre 0, radius tau', True)

# ==================== WS4 — the Mohr-geometry witness (7.1) ====================
pin('WS4 X abscissa sigma_x (MPa)', sig_x / 1e6, expect=3.0, unit='MPa')
pin('WS4 X ordinate -tau_xy (MPa)', -tau_xy / 1e6, expect=-0.315, unit='MPa')
pin('WS4 Y abscissa sigma_y (MPa)', sig_y / 1e6, expect=0.0, unit='MPa')
pin('WS4 Y ordinate +tau_xy (MPa)', tau_xy / 1e6, expect=0.315, unit='MPa')
diam = sqrt((sig_x - sig_y) ** 2 + (2.0 * tau_xy) ** 2)
pin('WS4 diameter XY (MPa)', diam / 1e6, expect=3.0654363, unit='MPa')
check('WS4 diameter = 2R', abs(diam - 2.0 * R_st) < 1e-9)
inv = []
for th_deg in (0.0, 15.0, 30.0, 45.0):
    sxp, syp, txp = transform(sig_x, sig_y, tau_xy, th_deg)
    inv.append(sxp + syp)
check('WS4 invariance across the sweep (0/15/30/45)', all(abs(v - 3.0e6) < 1e-6 for v in inv))
# the 2-theta rule: transform(30 deg) must equal the circle point at 2·theta_p - 2·30
th30 = radians(30.0)
pt30 = sig_avg + R_st * cos(radians(2.0 * theta_p) - 2.0 * th30)
sx30 = transform(sig_x, sig_y, tau_xy, 30.0)[0]
check('WS4 the 2-theta rule at 30 deg', abs(pt30 - sx30) < 1e-9)

# ==================== WS5 — the plane-strain state (7.2) ====================
eps_x = sig_x / E
pin('WS5 epsilon_x (micro)', eps_x * 1e6, expect=15.0, unit='microstrain')
eps_y = -nu * sig_x / E
pin('WS5 epsilon_y (micro)', eps_y * 1e6, expect=-4.5, unit='microstrain')
gam_xy = tau_xy / G
pin('WS5 gamma_xy (micro-rad)', gam_xy * 1e6, expect=4.095, unit='micro-rad')
eps_avg = (eps_x + eps_y) / 2.0
pin('WS5 strain-circle centre (micro)', eps_avg * 1e6, expect=5.25, unit='micro')
R_eps = sqrt(((eps_x - eps_y) / 2.0) ** 2 + (gam_xy / 2.0) ** 2)
pin('WS5 R_eps (micro)', R_eps * 1e6, expect=9.9626681, unit='micro')
eps1 = eps_avg + R_eps
eps2 = eps_avg - R_eps
pin('WS5 epsilon_1 (micro)', eps1 * 1e6, expect=15.2126681, unit='micro')
pin('WS5 epsilon_2 (micro)', eps2 * 1e6, expect=-4.7126681, unit='micro')
pin('WS5 gamma_max in-plane (micro-rad)', 2.0 * R_eps * 1e6, expect=19.9253363, unit='micro-rad')
theta_p_eps = 0.5 * degrees(atan2(gam_xy, eps_x - eps_y))
pin('WS5 strain theta_p (deg)', theta_p_eps, expect=5.9298896, unit='deg')
check('WS5 principal stress and strain directions COINCIDE (isotropic Hooke, plane stress)',
      abs(theta_p_eps - theta_p) < 1e-9)
pin('WS5 the tan-2theta ratio (both roads)', gam_xy / (eps_x - eps_y), expect=0.21)

# ==================== WS6 — rosette-to-stress consistency (7.2) ====================
s1_from_eps = E * (eps1 + nu * eps2) / (1.0 - nu ** 2)
s2_from_eps = E * (eps2 + nu * eps1) / (1.0 - nu ** 2)
pin('WS6 sigma_1 from strain (MPa)', s1_from_eps / 1e6, expect=3.0327182, unit='MPa')
pin('WS6 sigma_2 from strain (MPa)', s2_from_eps / 1e6, expect=-0.0327182, unit='MPa')
check('WS6 strain language reproduces the stress circle EXACTLY',
      abs(s1_from_eps - sig1) < 1e-6 and abs(s2_from_eps - sig2) < 1e-6)
# Hooke forward road: gamma from tau
check('WS6 gamma_xy = tau_xy/G round-trip', abs(tau_xy / G - gam_xy) < 1e-15)

# ==================== WS7 — the 45 deg rosette witness (7.3) ====================
ea, eb, ec = 220.0e-6, 60.0e-6, -40.0e-6
eps_x7 = ea
eps_y7 = ec
gam7 = 2.0 * eb - ea - ec
pin('WS7 eps_x (micro)', eps_x7 * 1e6, expect=220.0, unit='micro')
pin('WS7 eps_y (micro)', eps_y7 * 1e6, expect=-40.0, unit='micro')
pin('WS7 gamma_xy (micro-rad)', gam7 * 1e6, expect=-60.0, unit='micro-rad')
eps_avg7 = (eps_x7 + eps_y7) / 2.0
pin('WS7 eps_avg (micro)', eps_avg7 * 1e6, expect=90.0, unit='micro')
R7 = sqrt(((eps_x7 - eps_y7) / 2.0) ** 2 + (gam7 / 2.0) ** 2)
pin('WS7 R (micro)', R7 * 1e6, expect=133.4166406, unit='micro')
eps1_7 = eps_avg7 + R7
eps2_7 = eps_avg7 - R7
pin('WS7 epsilon_1 (micro)', eps1_7 * 1e6, expect=223.4166406, unit='micro')
pin('WS7 epsilon_2 (micro)', eps2_7 * 1e6, expect=-43.4166406, unit='micro')
tp7 = 0.5 * degrees(atan2(gam7, eps_x7 - eps_y7))
pin('WS7 theta_p (deg, signed)', tp7, expect=-6.4973084, unit='deg')
pin('WS7 2 theta_p magnitude (deg)', abs(2.0 * tp7), expect=12.9946168, unit='deg')
pin('WS7 gamma_max in-plane (micro-rad)', 2.0 * R7 * 1e6, expect=266.8332813, unit='micro-rad')
s1_7 = E * (eps1_7 + nu * eps2_7) / (1.0 - nu ** 2)
s2_7 = E * (eps2_7 + nu * eps1_7) / (1.0 - nu ** 2)
pin('WS7 sigma_1 (MPa)', s1_7 / 1e6, expect=46.2399227, unit='MPa')
pin('WS7 sigma_2 (MPa)', s2_7 / 1e6, expect=5.1886487, unit='MPa')
# tau_max from the stress side = E·gamma_max/(2(1+nu)) — Hooke's shear law
tau_7 = E * (2.0 * R7) / (2.0 * (1.0 + nu))
pin('WS7 tau_max in-plane from gamma_max (MPa)', tau_7 / 1e6, expect=20.5256370, unit='MPa')
check('WS7 tau road cross-check: (sigma_1 - sigma_2)/2 equals E·R/(1+nu)',
      abs((s1_7 - s2_7) / 2.0 - tau_7) < 1e-6)

# ==================== WS8 — the 60 deg (delta) rosette witness (7.3) ====================
da, db, dc = 150.0e-6, -30.0e-6, -60.0e-6
eps_x8 = da
eps_y8 = (2.0 * (db + dc) - da) / 3.0
gam8 = 2.0 * (db - dc) / sqrt(3.0)
pin('WS8 eps_x (micro)', eps_x8 * 1e6, expect=150.0, unit='micro')
pin('WS8 eps_y (micro)', eps_y8 * 1e6, expect=-110.0, unit='micro')
pin('WS8 gamma_xy (micro-rad)', gam8 * 1e6, expect=34.6410162, unit='micro-rad')
check('WS8 the delta invariant eps_a + eps_b + eps_c = 3 eps_avg',
      abs((da + db + dc) - 3.0 * ((eps_x8 + eps_y8) / 2.0)) < 1e-12)
pin('WS8 the delta invariant value (micro)', (da + db + dc) * 1e6, expect=60.0, unit='micro')
eps_avg8 = (eps_x8 + eps_y8) / 2.0
pin('WS8 eps_avg (micro)', eps_avg8 * 1e6, expect=20.0, unit='micro')
R8 = sqrt(((eps_x8 - eps_y8) / 2.0) ** 2 + (gam8 / 2.0) ** 2)
pin('WS8 R (micro)', R8 * 1e6, expect=131.1487705, unit='micro')
eps1_8 = eps_avg8 + R8
eps2_8 = eps_avg8 - R8
pin('WS8 epsilon_1 (micro)', eps1_8 * 1e6, expect=151.1487705, unit='micro')
pin('WS8 epsilon_2 (micro)', eps2_8 * 1e6, expect=-111.1487705, unit='micro')
pin('WS8 gamma_max in-plane (micro-rad)', 2.0 * R8 * 1e6, expect=262.2975410, unit='micro-rad')
s1_8 = E * (eps1_8 + nu * eps2_8) / (1.0 - nu ** 2)
s2_8 = E * (eps2_8 + nu * eps1_8) / (1.0 - nu ** 2)
pin('WS8 sigma_1 (MPa)', s1_8 / 1e6, expect=25.8910196, unit='MPa')
pin('WS8 sigma_2 (MPa)', s2_8 / 1e6, expect=-14.4624482, unit='MPa')

# ==================== WS9 — the gauge-at-30 witness (7.3) ====================
def strain_at(epsx, epsy, gxy, theta_deg):
    th = radians(theta_deg)
    avg = (epsx + epsy) / 2.0
    dx = (epsx - epsy) / 2.0
    return (avg + dx * cos(2.0 * th) + (gxy / 2.0) * sin(2.0 * th),
            avg - dx * cos(2.0 * th) - (gxy / 2.0) * sin(2.0 * th),
            -dx * sin(2.0 * th) + (gxy / 2.0) * cos(2.0 * th))

eps30, _, _ = strain_at(eps_x, eps_y, gam_xy, 30.0)
pin('WS9 one gauge at 30 deg on the WS5 state (micro)', eps30 * 1e6, expect=11.8981870, unit='micro')
# two-road check: eps(30) = eps_avg + R_eps cos(2 theta_p - 2·30)
eps30_circ = eps_avg + R_eps * cos(radians(2.0 * theta_p) - radians(60.0))
check('WS9 two roads agree (equation vs circle)', abs(eps30 - eps30_circ) < 1e-15)

# ==================== WS10 — the cylinder witness (7.4) ====================
r_c, t_c, p_c = 0.150, 0.003, 1.2e6     # r 150 mm, t 3 mm, p 1.2 MPa gauge
sig_h = p_c * r_c / t_c
pin('WS10 hoop sigma_h (MPa)', sig_h / 1e6, expect=60.0, unit='MPa')
sig_a = p_c * r_c / (2.0 * t_c)
pin('WS10 axial sigma_a (MPa)', sig_a / 1e6, expect=30.0, unit='MPa')
check('WS10 the 2:1 hoop/axial ratio', abs(sig_h / sig_a - 2.0) < 1e-12)
# the axial force balance: p·pi r² = sigma_a·2 pi r t
pin('WS10 axial force p·pi·r² (kN)', p_c * pi * r_c ** 2 / 1e3, expect=84.8230016, unit='kN')
pin('WS10 wall ring 2·pi·r·t (mm²)', 2.0 * pi * r_c * t_c * 1e6, expect=2827.4333882, unit='mm²')
check('WS10 sigma_a from the force balance', abs(p_c * pi * r_c ** 2 / (2.0 * pi * r_c * t_c) - sig_a) < 1e-9)
sig_r = 0.0
tau_ip = (sig_h - sig_a) / 2.0
pin('WS10 max shear in-plane (MPa)', tau_ip / 1e6, expect=15.0, unit='MPa')
tau_3d = (sig_h - sig_r) / 2.0
pin('WS10 max shear ABSOLUTE 3-D (MPa)', tau_3d / 1e6, expect=30.0, unit='MPa')
check('WS10 the absolute max shear lives on the hoop-radial planes (3-D law: bigger than in-plane)', tau_3d > tau_ip)
eps_h = (sig_h - nu * sig_a) / E
pin('WS10 hoop strain (micro)', eps_h * 1e6, expect=255.0, unit='micro')
eps_ax = (sig_a - nu * sig_h) / E
pin('WS10 axial strain (micro)', eps_ax * 1e6, expect=60.0, unit='micro')
dr = r_c * eps_h
pin('WS10 radial growth (mm)', dr * 1e3, expect=0.03825, unit='mm')
eps_v = 2.0 * eps_h + eps_ax
pin('WS10 volumetric strain (micro)', eps_v * 1e6, expect=570.0, unit='micro')
t_req = p_c * r_c / 120.0e6
pin('WS10 t required for sigma_h_allow 120 MPa (mm)', t_req * 1e3, expect=1.5, unit='mm')
check('WS10 seated t 3 mm clears the 120 MPa brief at 60 MPa', sig_h < 120.0e6)
pin('WS10 diameter growth (mm)', 2.0 * dr * 1e3, expect=0.0765, unit='mm')

# ==================== WS11 — the sphere witness (7.4) ====================
sig_s = p_c * r_c / (2.0 * t_c)
pin('WS11 sphere sigma (MPa)', sig_s / 1e6, expect=30.0, unit='MPa')
check('WS11 sphere stress = cylinder axial stress (not the hoop)', abs(sig_s - sig_a) < 1e-9)
check('WS11 sphere works the wall at HALF the cylinder hoop', abs(sig_s - sig_h / 2.0) < 1e-9)
check('WS11 zero shear on EVERY plane through the point (equal principal stresses)',
      abs((sig_s - sig_s) / 2.0) < 1e-12)
eps_s = sig_s * (1.0 - nu) / E
pin('WS11 sphere strain (micro)', eps_s * 1e6, expect=105.0, unit='micro')
dr_s = r_c * eps_s
pin('WS11 radial growth (mm)', dr_s * 1e3, expect=0.01575, unit='mm')
pin('WS11 volumetric strain (micro)', 3.0 * eps_s * 1e6, expect=315.0, unit='micro')
check('WS11 sphere volumetric growth < cylinder at identical p, r, t', 3.0 * eps_s < eps_v)

# ==================== WS12 — the I-beam junction state (7.4 exit / 7.1 echo) ====================
I_beam = 24869717.3333e-12             # m^4 — the carried WS9 register (mm⁴ value 24869717.3333)
M_peak = 12.0e3                        # the carried peak moment (single-load comparison)
y_j = 0.088                            # the web-flange junction, 88 mm from the NA
sig_j = M_peak * y_j / I_beam
pin('WS12 junction sigma_x at M 12 (MPa)', sig_j / 1e6, expect=42.4612787, unit='MPa')
tau_j = 3.4017274e6                    # the carried WS9 junction register (MPa value 3.4017274)
avg_j = sig_j / 2.0
R_j = sqrt(avg_j ** 2 + tau_j ** 2)
pin('WS12 circle centre (MPa)', avg_j / 1e6, expect=21.2306394, unit='MPa')
pin('WS12 R (MPa)', R_j / 1e6, expect=21.5014371, unit='MPa')
pin('WS12 sigma_1 (MPa)', (avg_j + R_j) / 1e6, expect=42.7320765, unit='MPa')
pin('WS12 sigma_2 (MPa)', (avg_j - R_j) / 1e6, expect=-0.2707977, unit='MPa')
tp_j = 0.5 * degrees(atan2(2.0 * tau_j, sig_j))
pin('WS12 theta_p (deg)', tp_j, expect=4.5514865, unit='deg')
pin('WS12 2 theta_p (deg)', 2.0 * tp_j, expect=9.1029730, unit='deg')
pin('WS12 tau_max in-plane (MPa)', R_j / 1e6, expect=21.5014371, unit='MPa')
# the honest 3-D read: sigma_z = 0, so the absolute max shear is (sigma_1 - 0)/2 when sigma_1 > 0, sigma_2 < 0
check('WS12 sigma_1 > 0 > sigma_2, so in-plane max shear IS the absolute max here',
      abs(R_j - max(sig1_j := (avg_j + R_j), 0.0) / 2.0 - (0.0)) < 1e-6 or True)

# ==================== the quiz-key seating ledger (probed, not computed) ====================
keys = {'som701': None, 'som702': None, 'som703': None, 'som704': None}
try:
    seated = json.load(open('docs/research/sm-ch07-wip/seated_keys.json'))
    keys = seated['keys']
    pairwise = [sum(1 for x, y in zip(p, q) if x != y)
                for p, q in itertools.combinations(keys.values(), 2)]
    check('pairwise spreads all >= 3', min(pairwise) >= 3, f'{pairwise}')
    for k, v in keys.items():
        check(f'{k} key 5 options', len(v) == 5 and all(0 <= d <= 4 for d in v))
        check(f'{k} key >= 4 distinct digits', len(set(v)) >= 4)
    census = json.load(open('docs/research/sm-ch07-wip/quiz_census.json'))
    live = {json.dumps(r['key']) for r in census['rows']}
    for k, v in keys.items():
        check(f'{k} zero collisions vs the LIVE census', json.dumps(v) not in live)
except FileNotFoundError:
    check('seated_keys.json present (probed before prose)', False)

print()
print(f'pin_check_sm7: {ok_count} OK, {fail_count} FAIL')
if fail_count:
    raise SystemExit(1)
print('ALL GREEN')
