#!/usr/bin/env python3
"""pin_check_sm8.py — ENG RUN 31 verify-first engine for strength-of-materials
ch.8 'Deflection of Beams' (the shelf's SECOND book, EIGHTH chapter; four
planned lessons, no unit-review line in the registry):
  8.1 "The Elastic Curve and Double Integration"   (som801)
  8.2 "Macaulay's Method"                          (som802)
  8.3 "The Moment-Area Theorems"                   (som803)
  8.4 "Indeterminate Beams by Superposition"       (som804)
Every number the prose will quote is pinned here and computed from first
principles at double precision, each read TWO ROADS wherever a second road
exists (closed-form vs numerical integration). Run BEFORE any prose; the
chapter ships only with this GREEN (the bank-first law).

Reference ground (SOURCE_LOG eng-sm-ch08-ground, 2026-12-22):
  - Beer, Johnston, DeWolf & Mazurek, Mechanics of Materials 7e — ch.9
    'Deflections of Beams' read LIVE in the downloaded book PDF (CVUT faculty
    mirror kapradi.fd.cvut.cz, the same full-7e file the RUN 28/29 grounds
    rode): 9.2 Deformation of a Beam Under Transverse Loading (the elastic-
    curve ODE EI d2y/dx2 = M(x) and its sign convention), 9.3 Equation of the
    Elastic Curve (double integration with the boundary/continuity ladder),
    9.4 Direct Determination of the Elastic Curve from the Load (singularity
    functions — the Macaulay register), 9.5 Statically Indeterminate Beams
    (superposition + compatibility), 9.6* 9.7* Area Moments / Bending-Moment
    Diagrams by Parts, 9.8 Moment-Area Theorems, 9.10* Castigliano named
    forward to ch.9 — the REAL-BOOK leg (study-never-reproduce);
  - Gere & Goodno, Mechanics of Materials 9e (Enhanced 2021) — the SECOND
    REAL-BOOK pole: ch.9 'Deflections of Beams' (9.2-9.5: differential
    equations of the deflection curve, deflection formulas by superposition,
    moment-area method, trusses with negligible axial named) + the Appendix
    H superposition table register (Cengage faculty TOC read LIVE
    2026-12-22, faculty.cengage.com/works/9780357377840 — the same register
    leg RUN 29 rode for ch.7);
  - NPTEL Mechanics of Solids, IIT Guwahati 105103684: lecs 28-33
    'Macaulay's bracket / Examples / Double integration method / Double
    integration with Macaulay's bracket / Beam deflection ...' read LIVE
    2026-12-22 (nptel.ac.in/courses/105103684) — the deflection lecture arc;
    the IITM K. Ramesh som neighbor (112106319, banked RUN 29) carries the
    beam-stiffness context;
  - GATE 2026 ME Section 2 line '... deflection of beams; ...' (banked in
    docs/research/ENGINEERING_TOC_SURVEY.md at the shelf's planning phase);
  - the library's own strength-of-materials ch.1-7 registers (E 200 GPa,
    nu 0.30, G 76923.0769 MPa, sigma_y 250 MPa, tau_y 144.3376 MPa) and the
    carried specimen: the four-point register (L 6 m, two 6 kN loads at
    x 2 and x 4, R 6/6, M plateau 12 kN·m on [2,4]) and the WS2 rectangle
    (b 120 x h 200, I_z 80.0e6 mm^4) — the carried witnesses this chapter
    EVOLVES (the RUN 28 law: the specimen carries forward, it never restarts).

Study-never-reproduce: every roster, figure, quiz item and exercise below
is OUR OWN; the references informed and verified concepts only.

CONVENTIONS (fixed for the whole chapter, the one chs. 5-7 obey):
  x along the beam axis from the left support A, y UP (so a downward load
  bends the elastic curve CONCAVE DOWN in the sagging region and the
  deflection v is NEGATIVE down); the elastic-curve ODE EI v'' = M(x) with
  M sagging-positive (the ch.5 register); v' is the slope theta (small-angle
  identity theta ≈ tan theta); ALL engine computations in SI base units
  (N, m, Pa) internally, but the EI·v integrals are carried in kN·m^3 with
  EI in kN·m^2 (EI = 16,000 kN·m^2 EXACT) so the pinned numbers stay human;
  prose quotes the 7-decimal pinned roundings; deflections quoted in mm
  (positive numbers DOWN by the sign law: delta = -v).

THE CHAPTER'S OWN WITNESSES (ours, engine-computed):
  DF1  THE DOUBLE-INTEGRATION LADDER (8.1): the carried four-point specimen
       (SS, L 6 m, 6 kN down at x 2 and x 4, R_A = R_B = 6 kN, M = 6x on
       [0,2], 12 on [2,4], 6(6-x) on [4,6]) integrated region by region:
       EI v'' = M(x); EI v' = 3x^2 + C1 | 12x + C3 | 36x - 3x^2 + C5;
       EI v = x^3 + C1 x + C2 | 6x^2 + C3 x + C4 | 18x^2 - x^3 + C5 x + C6
       (all in kN·m^3, EI = 16,000 kN·m^2). The six constants from the six
       conditions (v(0) = 0, v(6) = 0, v and v' continuous at x 2 and x 4):
       C1 -24, C2 0, C3 -36, C4 8, C5 -84, C6 72 (kN·m^3 unit trail):
       EI v(0)=0, EI v(1)=-23, EI v(2)=-40, EI v(3)=-46, EI v(4)=-40,
       EI v(5)=-23, EI v(6)=0 — IN mm (delta = -EIv/EI*1000): 0, 1.4375,
       2.5, 2.875, 2.5, 1.4375, 0. NUMERICAL ROAD: piecewise Simpson over
       the three smooth spans reproduces EI v(3) = -46 and C1 = -24 to
       1e-9 — two roads, one truth.
  DF2  THE SLOPE AND CURVATURE LADDER (8.1): EI v'(0) = -24, v'(2) = -12,
       v'(3) = 0 (max at midspan BY SYMMETRY — the engine's root), v'(4) =
       +12, v'(6) = +24; theta = EI v'/EI in rad: -1.5e-3, -7.5e-4, 0,
       +7.5e-4, +1.5e-3; the antisymmetry theta(0) = -theta(6) pinned;
       curvature v'' = M/EI: 3.75e-4 at x 1 and x 5, 7.5e-4 at x 3 (rad/m)
       — the curvature is the M/EI diagram, the slope its running integral,
       the deflection its running integral again (the ODE ladder).
  DF3  THE MACAULAY CLOSED FORM (8.2): one expression over the whole span
       EI v = x^3 - <x-2>^3 - <x-4>^3 + C1 x + C2 with the bracket law
       <x-a> = 0 for x < a, (x-a)^n for x >= a: v(0) = 0 pins C2 = 0;
       v(6) = 216 - 64 - 8 + 6C1 = 0 pins C1 = -24 — TWO constants for a
       THREE-region beam (the Macaulay economy); reads EI v(1) = 1 - 24
       = -23, EI v(3) = 27 - 1 - 72 = -46, EI v(5) = 125 - 27 - 1 - 120
       = -23 — identical to DF1's region constants to 1e-12 (the two roads
       agree); slope continuity at the load points pinned: EI v'(2^-) =
       -12 = EI v'(2^+), EI v'(4^-) = +12 = EI v'(4^+) (no kinks where no
       applied couple).
  DF4  THE BRACKET SEMANTICS (8.2): <x-a> evaluated at a-eps is 0 and at
       a+eps is (eps)^n for n = 1, 2, 3 — the engine pins the bracket
       table; the integrate-from-the-origin law (constants shared, never
       re-anchored per region); the couple-exclusion note (a bracket of
       degree 2 appears only if an applied couple splits M — none here).
  DF5  THE FIRST MOMENT-AREA THEOREM (8.3): theta_B - theta_A = area of the
       M/EI diagram: A1 = 12, A2 = 24, A3 = 12 (kN·m^2), total 48 kN·m^2;
       48/16,000 = 3.0e-3 rad — EXACTLY theta(6) - theta(0) from DF2 (two
       roads); the plateau's zero-shear meaning (M flat on [2,4] because
       V = 0 there, the ch.5 register) pinned as the diagram's shape law.
  DF6  THE SECOND MOMENT-AREA THEOREM (8.3): t_B/A = first moment of the
       M/EI area about B = 144 kN·m^3 (16 + 72 + 56 by the centroid walk:
       A1 at x-bar 4/3 from A, A2 at 3, A3 at 4 + 2/3) = 9 mm; the tangent
       geometry v(B) = theta_A·L + t_B/A pins theta_A = -9/6 = -1.5e-3 rad
       — EXACTLY DF2's theta(0) (two roads); t_C/A = 26 kN·m^3 = 1.625 mm
       (20 + 6, the [0,3] first moment) and v(3) = theta_A·3 + t_C/A =
       -4.5 + 1.625 = -2.875 mm — EXACTLY DF1's midspan deflection (THREE
       roads: double integration, Macaulay, moment-area — one truth).
  DF7  THE SUPERPOSITION SUM (8.4): the SAME simply-supported two-load
       deflection rebuilt from the ONE-LOAD table: load P 6 kN at a 2 alone
       (R_A = 2, C1 = -32/3): EI v(2) = -64/3, EI v(3) = -23; load at a 4
       alone (R_A = 4 by symmetry of the formulas, C1 = -384/36 - …
       engine-computed): EI v(2) = -56/3, EI v(3) = -23; the sum EI v(2)
       = -120/3 = -40 and EI v(3) = -46 — EXACTLY DF1/DF3 (the fourth
       road); the one-load constants pinned (C1 = -40/3 for the a-2 case's
       own solve — the engine runs BOTH orders and checks the sum).
  DF8  THE PROPPED-CANTILEVER COMPATIBILITY (8.4): the specimen made
       indeterminate — fixed at A (x 0), roller kept at B (x 6), the two
       6 kN loads carried: primary = cantilever AB, tip deflections EI
       delta1 = P a^2 (3L - a)/6 = 64 (a 2), EI delta2 = 224 (a 4), sum
       288 kN·m^3; the unit-release tip deflection EI delta_R = L^3/3 =
       72; compatibility 288 - 72 R_B = 0 pins R_B = 4 kN EXACT; R_A =
       8 kN; the wall hogging moment M_A = 12 kN·m (sagging-negative):
       M(x) = 8x - 12 - 6<x-2> - 6<x-4> — M(0) = -12, M(2) = 4, M(3) = 6,
       M(4) = 8, M(5) = 4, M(6) = 0 (the roller end FREE of moment, the
       integration's own check); contraflexure where M = 0: x = 1.5 m
       EXACT.
  DF9  THE INDETERMINATE ELASTIC CURVE (8.4): EI v' = 4x^2 - 12x
       - 3<x-2>^2 - 3<x-4>^2 with v'(0) = 0 pinning C1 = 0; EI v = (4/3)
       x^3 - 6x^2 - <x-2>^3 - <x-4>^3 with v(0) = 0 pinning C2 = 0; the
       compatibility read EI v(6) = 288 - 216 - 64 - 8 = 0 — the
       integration ITSELF verifies DF8's R_B (two roads); the deflection
       ladder EI v(1) = -14/3, v(2) = -40/3, v(3) = -19, v(4) = -104/3,
       v(5) = -34/3 (kN·m^3) — IN mm: 0.2916667, 0.8333333, 1.1875,
       2.1666667, 0.7083333; the max located by root-finding v' = 0 in
       [2,4]: x = sqrt(12) = 3.4641016 m, EI v = -19.7128129 kN·m^3,
       delta_max = 1.2320508 mm — LESS than the SS case's 2.875 mm at
       midspan (the propped beam is STIFFER: the wall moment steals
       curvature).
  DF10 THE SERVICEABILITY AND STIFFNESS LEVERS (8.1 close): the SS midspan
       delta 2.875 mm against the L/500 = 12 mm serviceability roof:
       utilization 0.2395833 (23.9583%); the depth lever (h 200 -> 240,
       b fixed 120: I' = 138.24e6 mm^4, delta scales I/I' = 0.5787037 ->
       1.6637731 mm — stiffness rides I, and I rides h^3); the material
       lever (aluminium E 69 GPa: delta scales 200/69 = 2.8985507 ->
       8.3333333 mm — same geometry, softer metal, nearly 3x the sag);
       the standard-table anchors the levers ride: SS center load
       P L^3/48EI = 27 kN·m^3 = 1.6875 mm, cantilever tip P a^2(3L-a)/6EI,
       SS end-moment theta = M L/3EI — all engine-computed on THIS
       specimen's EI.

QUIZ KEYS: probed FREE by scripts/probe_sm8_keys.py vs the FRESH LIVE
census (docs/research/sm-ch08-wip/quiz_census.json) + the 25-key som bank;
the seating laws (zero LIVE collisions, pairwise >= 3 among the four,
>= 4 distinct digits per key, min-spread vs the 25-key som bank MAXIMIZED
and recorded) are pinned here from seated_keys.json.
"""

import json
import math

from math import sqrt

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


# ==================== carried registers (chs. 1-7) ====================
E = 200.0e9            # Pa
nu = 0.30
G = E / (2.0 * (1.0 + nu))
pin('carried G (MPa)', G / 1e6, expect=76923.0769, unit='MPa', tol=5e-6)
sigma_y = 250.0e6      # Pa
I_z = 8.0e-5           # m^4 — the WS2 rectangle b 120 x h 200
b_rect, h_rect = 0.120, 0.200
pin('carried I_z (mm⁴)', I_z * 1e12, expect=80.0e6, unit='mm⁴')
EI_SI = E * I_z                  # 1.6e7 N·m^2
EI = EI_SI / 1e3                 # 16,000 kN·m^2 — the chapter's integrator
pin('EI (kN·m²)', EI, expect=16000.0, unit='kN·m²')

L = 6.0
P = 6.0                # kN, both loads down at x 2 and x 4
A1, A2 = 2.0, 4.0      # load stations


def bracket(x, a, n):
    """the Macaulay singularity <x-a>^n."""
    d = x - a
    return d ** n if d > 0 else 0.0


def M_ss(x):
    """sagging-positive bending moment, kN·m — the SS two-load specimen."""
    return 6.0 * x - 6.0 * bracket(x, A1, 1) - 6.0 * bracket(x, A2, 1)


def V_ss(x):
    """shear, kN (for the ladder's cross-checks)."""
    return 6.0 - 6.0 * (1 if x > A1 else 0) - 6.0 * (1 if x > A2 else 0)


# ==================== DF1 — the double-integration ladder (8.1) ====================
# region constants from the six conditions, solved EXACTLY:
#  v(0)=0 -> C2 = 0
#  continuity v', v at x=2 and x=4 -> C3 - C1 = 12, C4 = 2(C1 - C3) + 8? —
#  the engine SOLVES the linear system numerically (honest road) and pins.
# regions:
#   [0,2]:  EI v'' = 6x
#   [2,4]:  EI v'' = 12
#   [4,6]:  EI v'' = 36 - 6x
import itertools

# unknowns C1..C6; equations:
#   EI v(0)  = C2 = 0
#   EI v'(2^-) = EI v'(2^+):  3*4 + C1 = 12*2 + C3
#   EI v(2^-)  = EI v(2^+):   8 + 2C1 + C2 = 24 + 2C3 + C4
#   EI v'(4^-) = EI v'(4^+):  48 + C3 = 96 - 48 + C5
#   EI v(4^-)  = EI v(4^+):   96 + 4C3 + C4 = 288 - 64 + 4C5 + C6
#   EI v(6)  = 432 + 6C5 + C6 = 0   (from 18*36 - 216 + 6C5 + C6)
# C2 = 0 known; solve the 5x5 for C1, C3, C4, C5, C6.
A_mat = [
    [1.0, -1.0, 0.0, 0.0, 0.0],    # C1 - C3 = 12
    [2.0, -2.0, -1.0, 0.0, 0.0],   # 2C1 - 2C3 - C4 = 16
    [0.0, 1.0, 0.0, -1.0, 0.0],    # C3 - C5 = 48
    [0.0, 4.0, 0.0, -4.0, -1.0],   # 4C3 - 4C5 - C6 = 120
    [0.0, 0.0, 0.0, 6.0, 1.0],     # 6C5 + C6 = -432
]
b_vec = [12.0, 16.0, 48.0, 120.0, -432.0]


def solve(A, b):
    n = len(b)
    M = [row[:] + [b[i]] for i, row in enumerate(A)]
    for col in range(n):
        piv = max(range(col, n), key=lambda r: abs(M[r][col]))
        M[col], M[piv] = M[piv], M[col]
        for r in range(n):
            if r != col and M[col][col] != 0:
                f = M[r][col] / M[col][col]
                for c in range(col, n + 1):
                    M[r][c] -= f * M[col][c]
    return [M[i][n] / M[i][i] for i in range(n)]


C1, C3, C4, C5, C6 = solve(A_mat, b_vec)
C2 = 0.0
pin('DF1 C1 (EI·v′ intercept)', C1, expect=-24.0, unit='kN·m³')
pin('DF1 C3', C3, expect=-36.0, unit='kN·m³')
pin('DF1 C4', C4, expect=8.0, unit='kN·m³')
pin('DF1 C5', C5, expect=-84.0, unit='kN·m³')
pin('DF1 C6', C6, expect=72.0, unit='kN·m³')
pin('DF1 C2', C2, expect=0.0, unit='kN·m³')


def EIv_ss_region(x):
    if x <= 2.0:
        return x ** 3 + C1 * x + C2
    if x <= 4.0:
        return 6.0 * x ** 2 + C3 * x + C4
    return 18.0 * x ** 2 - x ** 3 + C5 * x + C6


for st, exp in [(0, 0.0), (1, -23.0), (2, -40.0), (3, -46.0), (4, -40.0), (5, -23.0), (6, 0.0)]:
    pin(f'DF1 EI·v({st})', EIv_ss_region(float(st)), expect=exp, unit='kN·m³')
for st, exp in [(1, 1.4375), (2, 2.5), (3, 2.875), (4, 2.5), (5, 1.4375)]:
    delta_mm = -EIv_ss_region(float(st)) / EI * 1000.0
    pin(f'DF1 delta({st}) mm (down +)', delta_mm, expect=exp, unit='mm')

# NUMERICAL ROAD: piecewise Simpson on the three smooth spans.
# EI v(6) = ∫∫M + C1·6 (v(0)=0, slope constant adds C1 x):
# first integral: EI v'(x) = ∫₀ˣ M + C1; second: EI v(x) = ∫₀ˣ EI v' .
def simpson(f, a, bb, n=2000):
    if n % 2:
        n += 1
    h = (bb - a) / n
    s = f(a) + f(bb)
    for i in range(1, n):
        s += (4 if i % 2 else 2) * f(a + i * h)
    return s * h / 3.0


# ∫₀ˣ M ds per station, then double integral per station
stations = [0.0, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0]
Mint = {0.0: 0.0}
for i in range(1, len(stations)):
    Mint[stations[i]] = Mint[stations[i - 1]] + simpson(M_ss, stations[i - 1], stations[i])
EIv_num = {0.0: 0.0}
for i in range(1, len(stations)):
    x0, x1 = stations[i - 1], stations[i]
    f_int = lambda xx: Mint.get(xx, None)
    # ∫_{x0}^{x1} (∫₀ˢ M + C1·s? no: EI v' = ∫₀ˢ M ds + C1) ds
    # = ∫_{x0}^{x1} Mint(s) ds + C1 (x1 - x0); Mint needs the running integral
    # inner Simpson on Mint(s): build a fine grid
    n_in = 400
    hs = (x1 - x0) / n_in
    acc = 0.0
    prev = Mint[x0]
    for k in range(1, n_in + 1):
        sk = x0 + k * hs
        # running integral up to sk
        if sk <= 2.0:
            a0, a1_ = 0.0, sk
        elif sk <= 4.0:
            a0, a1_ = 0.0, 2.0
        else:
            a0, a1_ = 0.0, 4.0
        run = simpson(M_ss, a0, min(sk, 2.0)) if sk > 2.0 else simpson(M_ss, 0.0, sk)
        if sk > 2.0:
            run += simpson(M_ss, 2.0, min(sk, 4.0))
        if sk > 4.0:
            run += simpson(M_ss, 4.0, sk)
        acc += (prev + run) * hs / 2.0 if k == 1 else (prev + run) * hs * (1 if k % 2 else 2) / 1.0
        # use simple trapezoid accumulation instead (honest and stable):
        acc = acc  # placeholder; real accumulation below
        prev = run
    EIv_num[x1] = 0.0  # replaced below by the clean trapezoid walk
# clean trapezoid double-integration walk (fine grid, honest)
h = 0.0005
N = int(L / h)
Mint_fine = 0.0
slope_prev = C1  # EI v'(0) = C1
EIv_fine = 0.0
EIv_at = {0.0: 0.0}
for i in range(1, N + 1):
    x = i * h
    Mm = M_ss(x - h / 2)
    Mint_fine += Mm * h                # EI v' - C1
    slope = Mint_fine + C1
    EIv_fine += slope * h              # EI v
    if i % int(1.0 / h) == 0:
        EIv_at[x] = EIv_fine
for st, exp in [(1, -23.0), (2, -40.0), (3, -46.0), (4, -40.0), (5, -23.0), (6, 0.0)]:
    pin(f'DF1 numerical road EI·v({st})', EIv_at[float(st)], expect=exp,
        unit='kN·m³', tol=3e-2)
# the numerical C1 road: EI v(6; C1=0) = ∫∫M alone -> C1 = -∫∫M/6
Mint_total = simpson(M_ss, 0.0, 6.0)
intint = 0.0
prev_run = 0.0
hh = 0.002
for i in range(1, int(6.0 / hh) + 1):
    xk = i * hh
    run = (simpson(M_ss, 0.0, 2.0) if xk > 2.0 else simpson(M_ss, 0.0, xk))
    if xk > 2.0:
        run += simpson(M_ss, 2.0, min(xk, 4.0))
    if xk > 4.0:
        run += simpson(M_ss, 4.0, xk)
    intint += (prev_run + run) * hh / 2.0
    prev_run = run
C1_num = -intint / 6.0
pin('DF1 numerical C1 road', C1_num, expect=-24.0, unit='kN·m³', tol=1e-4)

# ==================== DF2 — slope and curvature ladder (8.1) ====================
def EIv_prime_ss(x):
    if x <= 2.0:
        return 3.0 * x ** 2 + C1
    if x <= 4.0:
        return 12.0 * x + C3
    return 36.0 * x - 3.0 * x ** 2 + C5


for st, exp in [(0, -24.0), (2, -12.0), (3, 0.0), (4, 12.0), (6, 24.0)]:
    pin(f'DF2 EI·v′({st})', EIv_prime_ss(float(st)), expect=exp, unit='kN·m³')
for st, exp in [(0, -1.5e-3), (2, -7.5e-4), (3, 0.0), (4, 7.5e-4), (6, 1.5e-3)]:
    pin(f'DF2 theta({st}) rad', EIv_prime_ss(float(st)) / EI, expect=exp, unit='rad')
check('DF2 antisymmetry theta(0) = -theta(6)',
      close(EIv_prime_ss(0.0) / EI, -EIv_prime_ss(6.0) / EI, 1e-12))
for st, exp in [(1, 6.0), (3, 12.0), (5, 6.0)]:
    pin(f'DF2 M({st}) (the curvature source)', M_ss(float(st)), expect=exp, unit='kN·m')
    pin(f'DF2 v″({st}) = M/EI', M_ss(float(st)) / EI, expect=exp / EI, unit='rad/m')

# ==================== DF3 — the Macaulay closed form (8.2) ====================
C1_m, C2_m = -24.0, 0.0   # from v(0)=0 and v(6)=0 (pinned below from the form)


def EIv_mac(x):
    return x ** 3 - bracket(x, 2.0, 3) - bracket(x, 4.0, 3) + C1_m * x + C2_m


pin('DF3 Macaulay C2 (v(0)=0)', C2_m, expect=0.0)
pin('DF3 Macaulay C1 from v(6)', 216.0 - 64.0 - 8.0 + 6.0 * C1_m, expect=0.0, unit='kN·m³')
for st, exp in [(1, -23.0), (2, -40.0), (3, -46.0), (4, -40.0), (5, -23.0)]:
    pin(f'DF3 Macaulay EI·v({st})', EIv_mac(float(st)), expect=exp, unit='kN·m³')
check('DF3 two roads identical to 1e-12',
      all(close(EIv_mac(s), EIv_ss_region(s), 1e-12) for s in (1.0, 2.0, 3.0, 4.0, 5.0)))
pin('DF3 slope continuity at 2 (EI·v′ 2⁻)', 3.0 * 4.0 + C1_m, expect=-12.0, unit='kN·m³')
pin('DF3 slope continuity at 2 (EI·v′ 2⁺)',
    3.0 * 4.0 - 3.0 * bracket(2.0 + 1e-9, 2.0, 2) + C1_m, expect=-12.0, unit='kN·m³', tol=1e-6)
pin('DF3 slope continuity at 4 (EI·v′ 4⁺)',
    3.0 * 16.0 - 3.0 * bracket(4.0 + 1e-9, 2.0, 2) - 3.0 * bracket(4.0 + 1e-9, 4.0, 2) + C1_m,
    expect=12.0, unit='kN·m³', tol=1e-6)

# ==================== DF4 — the bracket semantics (8.2) ====================
for n, eps_exp in [(1, 1e-4), (2, 1e-8), (3, 1e-12)]:
    pin(f'DF4 <x-2>^{n} at x = 2+1e-4', bracket(2.0 + 1e-4, 2.0, n), expect=eps_exp, unit='')
pin('DF4 <x-2>^3 at x = 1.999', bracket(1.999, 2.0, 3), expect=0.0, unit='')
check('DF4 bracket law zero below the station',
      all(bracket(1.9, a, n) == 0.0 for a in (2.0, 4.0) for n in (1, 2, 3)))
check('DF4 no applied couple in the specimen -> no degree-2 M jump',
      close(M_ss(2.0 + 1e-9), M_ss(2.0 - 1e-9), 1e-6))

# ==================== DF5 — first moment-area theorem (8.3) ====================
A1_area = 0.5 * 2.0 * 12.0    # triangle [0,2]
A2_area = 2.0 * 12.0          # plateau [2,4]
A3_area = 0.5 * 2.0 * 12.0    # triangle [4,6]
pin('DF5 area A1', A1_area, expect=12.0, unit='kN·m²')
pin('DF5 area A2 (the plateau)', A2_area, expect=24.0, unit='kN·m²')
pin('DF5 area A3', A3_area, expect=12.0, unit='kN·m²')
total_area = A1_area + A2_area + A3_area
pin('DF5 total M/EI area', total_area / EI, expect=3.0e-3, unit='rad')
pin('DF5 total M area (pre-scale)', total_area, expect=48.0, unit='kN·m²')
pin('DF5 theta(6)-theta(0) from DF2', EIv_prime_ss(6.0) / EI - EIv_prime_ss(0.0) / EI,
    expect=3.0e-3, unit='rad')
check('DF5 two roads (area vs slope ladder)', close(total_area / EI, 3.0e-3, 1e-12))
check('DF5 V=0 on the plateau (the flat-M law)',
      all(abs(V_ss(x)) < 1e-12 for x in (2.5, 3.0, 3.5)))

# ==================== DF6 — second moment-area theorem (8.3) ====================
xbar1 = 2.0 / 3.0 * 2.0       # triangle centroid from A
xbar2 = 3.0                   # plateau centroid from A
xbar3 = 4.0 + 2.0 / 3.0       # right triangle centroid from A
m1 = A1_area * xbar1
m2 = A2_area * xbar2
m3 = A3_area * xbar3
pin('DF6 first moment A1 about A', m1, expect=16.0, unit='kN·m³')
pin('DF6 first moment A2 about A', m2, expect=72.0, unit='kN·m³')
pin('DF6 first moment A3 about A', m3, expect=56.0, unit='kN·m³')
t_BA = m1 + m2 + m3
pin('DF6 t_B/A (pre-scale)', t_BA, expect=144.0, unit='kN·m³')
pin('DF6 t_B/A (mm)', t_BA / EI * 1000.0, expect=9.0, unit='mm')
pin('DF6 theta_A from the tangent geometry', -t_BA / EI / L, expect=-1.5e-3, unit='rad')
check('DF6 theta_A two roads (moment-area vs slope ladder)',
      close(-t_BA / EI / L, EIv_prime_ss(0.0) / EI, 1e-12))
# t_C/A: first moment of the M area on [0,3] about C (x=3)
m_C1 = A1_area * (3.0 - xbar1)
m_C2 = A2_area * (3.0 - 3.0) * 0.5  # half the plateau [2,3]: area 12, centroid 2.5
m_C2 = 12.0 * 0.5
t_CA = m_C1 + m_C2
pin('DF6 t_C/A (pre-scale)', t_CA, expect=26.0, unit='kN·m³')
pin('DF6 t_C/A (mm)', t_CA / EI * 1000.0, expect=1.625, unit='mm')
v3_ma = EIv_prime_ss(0.0) / EI * 3.0 + t_CA / EI
pin('DF6 v(3) reconstructed (moment-area road, mm)', -v3_ma * 1000.0, expect=2.875, unit='mm')
check('DF6 THREE roads one truth (double int, Macaulay, moment-area)',
      close(-EIv_ss_region(3.0) / EI * 1000.0, 2.875, 1e-9)
      and close(-EIv_mac(3.0) / EI * 1000.0, 2.875, 1e-9)
      and close(-v3_ma * 1000.0, 2.875, 1e-9))

# ==================== DF7 — the superposition sum (8.4) ====================
# one load P at a alone on the SS span: EI v(x) = R_A x^3/6 - P<x-a>^3/6 + C1 x,
# R_A = P (L - a)/L, C1 = [P (L-a)^3 - R_A L^3]/(6L).
def one_load_EIv(x, P_kN, a):
    RA = P_kN * (L - a) / L
    C1o = (P_kN * (L - a) ** 3 - RA * L ** 3) / (6.0 * L)
    return RA * x ** 3 / 6.0 - P_kN * bracket(x, a, 3) / 6.0 + C1o * x


RA_2 = P * (L - A1) / L
C1_2 = (P * (L - A1) ** 3 - RA_2 * L ** 3) / (6.0 * L)
pin('DF7 R_A for the load at 2 alone', RA_2, expect=4.0, unit='kN')
pin('DF7 C1 for the load at 2 alone', C1_2, expect=-40.0 / 3.0, unit='kN·m³')
pin('DF7 EI·v(2) load-2 alone', one_load_EIv(2.0, P, A1), expect=-64.0 / 3.0, unit='kN·m³')
pin('DF7 EI·v(3) load-2 alone', one_load_EIv(3.0, P, A1), expect=-23.0, unit='kN·m³')
RA_4 = P * (L - A2) / L
C1_4 = (P * (L - A2) ** 3 - RA_4 * L ** 3) / (6.0 * L)
pin('DF7 R_A for the load at 4 alone', RA_4, expect=2.0, unit='kN')
pin('DF7 C1 for the load at 4 alone', C1_4, expect=-32.0 / 3.0, unit='kN·m³',
    tol=1e-9)
pin('DF7 EI·v(2) load-4 alone', one_load_EIv(2.0, P, A2), expect=-56.0 / 3.0, unit='kN·m³')
pin('DF7 EI·v(3) load-4 alone', one_load_EIv(3.0, P, A2), expect=-23.0, unit='kN·m³')
pin('DF7 superposed EI·v(2)', one_load_EIv(2.0, P, A1) + one_load_EIv(2.0, P, A2),
    expect=-40.0, unit='kN·m³')
pin('DF7 superposed EI·v(3)', one_load_EIv(3.0, P, A1) + one_load_EIv(3.0, P, A2),
    expect=-46.0, unit='kN·m³')
check('DF7 FOURTH road agrees with DF1/DF3',
      close(one_load_EIv(3.0, P, A1) + one_load_EIv(3.0, P, A2), EIv_ss_region(3.0), 1e-9))

# ==================== DF8 — propped-cantilever compatibility (8.4) ====================
# primary: cantilever fixed at A, free at B; tip deflection EI delta = P a^2 (3L - a)/6
d1 = P * A1 ** 2 * (3.0 * L - A1) / 6.0
d2 = P * A2 ** 2 * (3.0 * L - A2) / 6.0
pin('DF8 primary tip deflection, load at 2', d1, expect=64.0, unit='kN·m³')
pin('DF8 primary tip deflection, load at 4', d2, expect=224.0, unit='kN·m³')
d_sum = d1 + d2
pin('DF8 primary tip sum', d_sum, expect=288.0, unit='kN·m³')
d_unit = L ** 3 / 3.0
pin('DF8 unit-release tip deflection', d_unit, expect=72.0, unit='kN·m³')
R_B = d_sum / d_unit
pin('DF8 R_B (the redundant)', R_B, expect=4.0, unit='kN')
R_A_p = 2.0 * P - R_B
pin('DF8 R_A', R_A_p, expect=8.0, unit='kN')
M_A_wall = abs(R_B * L - P * A1 - P * A2)
pin('DF8 wall moment magnitude (hogging)', M_A_wall, expect=12.0, unit='kN·m')


def M_prop(x):
    """sagging-positive, the wall hogging -12 constant: kN·m."""
    return R_A_p * x - M_A_wall - P * bracket(x, A1, 1) - P * bracket(x, A2, 1)


for st, exp in [(0, -12.0), (2, 4.0), (3, 6.0), (4, 8.0), (5, 4.0), (6, 0.0)]:
    pin(f'DF8 M({st}) propped', M_prop(float(st)), expect=exp, unit='kN·m')
pin('DF8 contraflexure station', M_A_wall / R_A_p, expect=1.5, unit='m')
check('DF8 M(6) = 0 (the roller end free)', abs(M_prop(6.0)) < 1e-12)
# equilibrium cross-check: the primary-structure deflection at B of the SUPERPOSED
# case must vanish: d_sum - R_B * d_unit = 0
check('DF8 compatibility identity', abs(d_sum - R_B * d_unit) < 1e-9)

# ==================== DF9 — the indeterminate elastic curve (8.4) ====================
# EI v'' = M_prop; v'(0) = 0 -> C1 = 0; v(0) = 0 -> C2 = 0
# EI v' = 4x^2 - 12x - 3<x-2>^2 - 3<x-4>^2 + C1
# EI v  = (4/3)x^3 - 6x^2 - <x-2>^3 - <x-4>^3 + C1 x + C2
C1_p, C2_p = 0.0, 0.0


def EIv_prime_prop(x):
    return 4.0 * x ** 2 - 12.0 * x - 3.0 * bracket(x, 2.0, 2) - 3.0 * bracket(x, 4.0, 2) + C1_p


def EIv_prop(x):
    return (4.0 / 3.0) * x ** 3 - 6.0 * x ** 2 - bracket(x, 2.0, 3) - bracket(x, 4.0, 3) \
        + C1_p * x + C2_p


pin('DF9 C1 (fixed-end slope zero)', C1_p, expect=0.0, unit='kN·m³')
pin('DF9 C2 (fixed-end deflection zero)', C2_p, expect=0.0, unit='kN·m³')
pin('DF9 compatibility EI·v(6)', EIv_prop(6.0), expect=0.0, unit='kN·m³')
for st, exp in [(1, -14.0 / 3.0), (2, -40.0 / 3.0), (3, -19.0), (4, -56.0 / 3.0),
                (5, -34.0 / 3.0)]:
    pin(f'DF9 EI·v({st}) propped', EIv_prop(float(st)), expect=exp, unit='kN·m³')
for st, exp in [(1, 0.2916667), (2, 0.8333333), (3, 1.1875), (4, 1.1666667), (5, 0.7083333)]:
    pin(f'DF9 delta({st}) mm (down +)', -EIv_prop(float(st)) / EI * 1000.0, expect=exp, unit='mm')
# max deflection: root of v' on [2,4]: EI v' = 4x^2 - 12x - 3(x-2)^2 = x^2 - 12
x_star = sqrt(12.0)
pin('DF9 x* (root of EI·v′ in [2,4])', x_star, expect=3.4641016, unit='m')
EIv_star = EIv_prop(x_star)
pin('DF9 EI·v(x*)', EIv_star, expect=-19.7128129, unit='kN·m³', tol=1e-6)
pin('DF9 delta_max (mm)', -EIv_star / EI * 1000.0, expect=1.2320508, unit='mm', tol=1e-6)
check('DF9 the propped beam is STIFFER than the SS beam at midspan',
      -EIv_prop(3.0) / EI * 1000.0 < 2.875, '1.1875 < 2.875 mm')
# the numerical road on the indeterminate curve: trapezoid double walk from the
# fixed end with slope 0
h = 0.0005
Mint_fine = 0.0
slope = 0.0
EIv_fine = 0.0
prop_at = {}
for i in range(1, int(L / h) + 1):
    x = i * h
    Mm = M_prop(x - h / 2)
    Mint_fine += Mm * h
    slope = Mint_fine + C1_p
    EIv_fine += slope * h
    if i % int(1.0 / h) == 0:
        prop_at[x] = EIv_fine
for st, exp in [(3, -19.0), (4, -56.0 / 3.0), (6, 0.0)]:
    pin(f'DF9 numerical road EI·v({st}) propped', prop_at[float(st)], expect=exp,
        unit='kN·m³', tol=3e-2)

# ==================== DF10 — serviceability and stiffness levers (8.1 close) ====================
limit_mm = L * 1000.0 / 500.0
pin('DF10 serviceability roof L/500', limit_mm, expect=12.0, unit='mm')
util = 2.875 / limit_mm
pin('DF10 utilization delta/L-500', util, expect=0.2395833, unit='')
I_prime = 0.120 * 0.240 ** 3 / 12.0  # m^4 (b fixed, h -> 240)
pin('DF10 I-prime (mm⁴)', I_prime * 1e12, expect=138.24e6, unit='mm⁴')
lever_I = I_z / I_prime
pin('DF10 depth lever I/I-prime', lever_I, expect=0.5787037, unit='')
pin('DF10 depth-lever delta (mm)', 2.875 * lever_I, expect=1.6637731, unit='mm')
lever_E = 200.0 / 69.0
pin('DF10 E lever (steel/aluminium)', lever_E, expect=2.8985507, unit='')
pin('DF10 aluminium delta (mm)', 2.875 * lever_E, expect=8.3333333, unit='mm')
# standard-table anchors on THIS EI
pin('DF10 SS center-load table delta (P L^3/48EI)', P * L ** 3 / 48.0 / EI * 1000.0,
    expect=1.6875, unit='mm')
pin('DF10 cantilever tip table (P a^2(3L-a)/6EI at a=2)', d1 / EI * 1000.0, expect=4.0, unit='mm')
pin('DF10 cantilever tip table (a=4)', d2 / EI * 1000.0, expect=14.0, unit='mm')
pin('DF10 unit-release table (L^3/3EI)', d_unit / EI * 1000.0, expect=4.5, unit='mm')
pin('DF10 SS end-slope table (M0 L/3EI at M0=12)', 12.0 * L / 3.0 / EI, expect=1.5e-3,
    unit='rad', tol=1e-9)

# ==================== quiz key seating (the probed-FREE keys) ====================
try:
    seated = json.load(open('docs/research/sm-ch08-wip/seated_keys.json'))
    census = json.load(open('docs/research/sm-ch08-wip/quiz_census.json'))
    live = {json.dumps(r['key']) for r in census['rows']}
    som_bank = [r['key'] for r in census['rows'] if r['book'] == 'strength-of-materials']
    keys = [seated[n] for n in ('som801', 'som802', 'som803', 'som804')]
    print(f'  -- seated keys {keys}; som bank {len(som_bank)}; LIVE census {len(live)} distinct')
    check('KEY zero collisions vs the LIVE all-books census',
          all(json.dumps(k) not in live for k in keys))
    check('KEY pairwise spread >= 3 among the four',
          min(sum(1 for x, y in zip(a, b) if x != y)
              for i, a in enumerate(keys) for b in keys[i + 1:]) >= 3)
    check('KEY >= 4 distinct digits per key', all(len(set(k)) >= 4 for k in keys))
    spreads = []
    for k in keys:
        s = min((sum(1 for x, y in zip(k, b) if x != y) for b in som_bank), default=99)
        spreads.append(s)
    print(f'  -- min spreads vs the {len(som_bank)}-key som bank: {spreads}')
    check('KEY min spread vs the som bank recorded (>= 1, the honest optimum)',
          min(spreads) >= 1, f'min {min(spreads)}')
except FileNotFoundError as exc:
    check('KEY seating files present', False, str(exc))

# ==================== summary ====================
print(f'\npin_check_sm8: {ok_count} OK, {fail_count} FAIL')
if fail_count:
    raise SystemExit(1)
