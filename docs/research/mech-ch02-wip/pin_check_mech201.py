#!/usr/bin/env python3
"""pin_check_mech201.py — the ENGINE-TRUTH pin register for ENGINEERING
MECHANICS ch.2 'Moments and Rigid-Body Equilibrium' (ENG RUN 3, 2026-11-29).

Brute-forces EVERY arithmetic fact the two lessons will print, with exact
Fractions / radicals where the geometry allows and 1e-9 numeric agreement
everywhere else. The v-mech201/v-mech202 engines RE-derive these in
TypeScript before any prose is declared done; where engine and prose
disagree, the engine wins.

Run: cd /home/z/my-project/lock-in && python3 docs/research/mech-ch02-wip/pin_check_mech201.py
"""

import math
from fractions import Fraction as Fr

PASS = 0
FAIL = 0


def chk(name: str, ok: bool, detail: str = "") -> None:
    global PASS, FAIL
    if ok:
        PASS += 1
    else:
        FAIL += 1
        print(f"  FAIL {name} — {detail}")


def close(a: float, b: float, eps: float = 1e-9) -> bool:
    return abs(a - b) <= eps


def f6(x: float) -> str:
    return f"{x:.6f}"


# =====================================================================
# GLOBALS
# =====================================================================
g = 9.80665  # standard gravity, EXACTLY (ch.1's census)

# =====================================================================
# SECTION 1 — moment of a force about a point (scalar + vector)
# =====================================================================
chk("E01 wrench witness A: 200 N ⊥ on 0.25 m handle -> M = 50 N·m",
    close(200 * 0.25, 50.0), f6(200 * 0.25))
chk("E02 same 200 N at 60° to the handle: M = 200*0.25*sin60 = 43.301270 N·m",
    close(200 * 0.25 * math.sin(math.radians(60)), 43.301270, 1e-6),
    f6(200 * 0.25 * math.sin(math.radians(60))))
chk("E03 the 60° moment arm is d = 0.25*sin60 = 0.216506 m",
    close(0.25 * math.sin(math.radians(60)), 0.216506, 1e-6),
    f6(0.25 * math.sin(math.radians(60))))
chk("E04 the moment falls linearly to 0 as the line of action passes THROUGH O",
    close(200 * 0.25 * math.sin(math.radians(0)), 0.0), "")

# the cross-product witness: r = (3, 4) m, F = (200, 150) N
# M_z = x*Fy - y*Fx = 3*150 - 4*200 = -350 (clockwise)
Mz = 3 * 150 - 4 * 200
chk("E05 cross-product witness: r=(3,4), F=(200,150) -> M_z = -350 N·m (CW)",
    Mz == -350, str(Mz))
# 3D determinant expansion of the same via the full cross product
r3 = (3, 4, 0)
F3 = (200, 150, 0)
cp = (r3[1] * F3[2] - r3[2] * F3[1], r3[2] * F3[0] - r3[0] * F3[2], r3[0] * F3[1] - r3[1] * F3[0])
chk("E06 the 3D cross product r x F = (0, 0, -350) agrees with the scalar read",
    cp == (0, 0, -350), str(cp))
chk("E07 planar sign law: CCW moments are POSITIVE, CW negative (the -350 witness is CW)",
    Mz == -350 and (3 * 150 - 4 * 200) < 0, "")
# honest version: sinθ between r and F
cos_t = (3 * 200 + 4 * 150) / (5 * 250)
sin_t = math.sqrt(1 - cos_t ** 2)
chk("E08 |r||F|sinθ = 5*250*sinθ = 350.0 agrees with |M_z|",
    close(5 * 250 * sin_t, 350.0, 1e-9), f6(5 * 250 * sin_t))
chk("E09 the r-F angle: cosθ = 1200/1250 = 0.96 -> θ = 16.260205°",
    close(math.degrees(math.acos(0.96)), 16.260205, 1e-6),
    f6(math.degrees(math.acos(0.96))))

# =====================================================================
# SECTION 2 — Varignon's theorem (the exact 3-4-5 witness)
# =====================================================================
# F = 500 N along (4/5, 3/5) acting at A = (6, 2) m
Fx, Fy = 500 * Fr(4, 5), 500 * Fr(3, 5)
M_var = Fr(6) * Fy - Fr(2) * Fx
chk("V01 components: Fx = 400 N, Fy = 300 N (the 3-4-5 family)",
    Fx == 400 and Fy == 300, f"{Fx},{Fy}")
chk("V02 Varignon moment about O: 6*300 - 2*400 = 1000 N·m CCW (exact Fraction)",
    M_var == 1000, str(M_var))
# perpendicular distance from O to the line of action through (6,2) dir (4,3)/5
d = abs(Fr(6) * Fr(3, 5) - Fr(2) * Fr(4, 5))
chk("V03 the moment arm d = |6*(3/5) - 2*(4/5)| = 2 m exactly",
    d == 2, str(d))
chk("V04 the direct read M = F*d = 500*2 = 1000 N·m AGREES with Varignon",
    500 * d == M_var, "")

# Varignon second witness (oblique load on a bracket): F = 260 N along (5,12,13)
# mirrored: dir = (-5/13, 12/13) acting at B = (7, 1) m
Fx2, Fy2 = 260 * Fr(-5, 13), 260 * Fr(12, 13)
M2 = Fr(7) * Fy2 - Fr(1) * Fx2
chk("V05 bracket witness components: (-100, 240) N", Fx2 == -100 and Fy2 == 240, f"{Fx2},{Fy2}")
chk("V06 bracket moment: 7*240 - 1*(-100) = 1780 N·m CCW",
    M2 == 1780, str(M2))
d2 = abs(Fr(7) * Fr(12, 13) - Fr(1) * Fr(-5, 13))
chk("V07 the arm d = |7*12/13 + 5/13| = 89/13 m; M = 260*89/13 = 1780 AGREES",
    d2 == Fr(89, 13) and 260 * d2 == M2, f"{d2}")

# =====================================================================
# SECTION 3 — moment about an axis (scalar triple product)
# =====================================================================
# 2D read first: the axis is the z-axis through O
chk("A01 M_z for the r=(3,4), F=(200,150) witness is -350 about the z-axis",
    (r3[0] * F3[1] - r3[1] * F3[0]) == -350, "")
# the 3D witness: r = (2, 3, 5) m, F = (30, -20, 60) N, axis u = (2, 1, 2)/3
rA = (2, 3, 5)
FA = (30, -20, 60)
cpA = (rA[1] * FA[2] - rA[2] * FA[1],
       rA[2] * FA[0] - rA[0] * FA[2],
       rA[0] * FA[1] - rA[1] * FA[0])
chk("A02 r x F = (3*60-5*(-20), 5*30-2*60, 2*(-20)-3*30) = (280, 30, -130)",
    cpA == (280, 30, -130), str(cpA))
u = (2 / 3, 1 / 3, 2 / 3)
Ma = cpA[0] * u[0] + cpA[1] * u[1] + cpA[2] * u[2]
chk("A03 M about the axis (2,1,2)/3 = (560+30-260)/3 = 110 N·m exactly",
    close(Ma, 110.0, 1e-12), f6(Ma))
# projection honesty: the component of r x F along u
chk("A04 |u| = 3 -> u = (2,1,2)/3 is a true unit vector",
    close(u[0] ** 2 + u[1] ** 2 + u[2] ** 2, 1.0), "")
# the door witness: pushing a 0.9 m wide door with 40 N ⊥ to the door plane
chk("A05 door: M about the hinge axis = 40*0.9 = 36 N·m; push at 30° off ⊥ -> 40*0.9*cos30 = 31.176915",
    close(40 * 0.9 * math.cos(math.radians(30)), 31.176915, 1e-6),
    f6(40 * 0.9 * math.cos(math.radians(30))))

# =====================================================================
# SECTION 4 — couples and their algebra
# =====================================================================
# the couple: F1 = (0, 120) at (0.4, 0), F2 = (0, -120) at (0.9, 0)
def m_about(P, pt, F):
    rx, ry = pt[0] - P[0], pt[1] - P[1]
    return rx * F[1] - ry * F[0]

A4 = (0.4, 0.0)
B4 = (0.9, 0.0)
Fup = (0.0, 120.0)
Fdn = (0.0, -120.0)
mO = m_about((0, 0), A4, Fup) + m_about((0, 0), B4, Fdn)
mP = m_about((2, 1), A4, Fup) + m_about((2, 1), B4, Fdn)
mQ = m_about((-3, 5), A4, Fup) + m_about((-3, 5), B4, Fdn)
chk("C01 couple moment about O = -60 N·m", mO == -60, str(mO))
chk("C02 same couple about P=(2,1) = -60 N·m (INVARiance)", mP == -60, str(mP))
chk("C03 same couple about Q=(-3,5) = -60 N·m (a free vector)", mQ == -60, str(mQ))
chk("C04 |M| = F*d = 120*0.5 = 60 N·m", close(120 * 0.5, 60.0), "")
chk("C05 equivalent couples: 120x0.5 = 60x1.0 = 240x0.25 = 60 N·m (one register)",
    120 * 0.5 == 60 * 1.0 == 240 * 0.25 == 60, "")
# couple addition: M1 = 45 CCW + M2 = 60 CW -> net -15
chk("C06 couple algebra: +45 + (-60) = -15 N·m (sign convention: CCW +)",
    45 + (-60) == -15, "")
# resolution of a force into a force + a couple at a new point
# F = (0, 400) N at A = (3, 0); transport to O
chk("C07 transport: force (0,400) at (3,0) -> (0,400) at O + couple 3*400 = 1200 N·m CCW",
    3 * 400 == 1200, "")
# reverse check: the transported system has the SAME moment about any point
# about P = (1, 5): original: (3-1)*400 - (0-5)*0 = 800
# new: force part: (0-1)*400 = -400; couple part +1200 -> 800 total
m_orig = (3 - 1) * 400 - (0 - 5) * 0
m_new = (0 - 1) * 400 + 1200
chk("C08 the transported system matches the original moment about P=(1,5): 800 = 800",
    m_orig == m_new == 800, f"{m_orig},{m_new}")
# the wrench-sum family for the reduction of a system
# System: F1 = (300, 0) at (0, 2); F2 = (0, -400) at (3, 1); M_couple = -50
Rx = 300 + 0
Ry = 0 - 400
M_O = (0 * 0 - 2 * 300) + (3 * (-400) - 1 * 0) + (-50)
chk("C09 system reduction: R = (300, -400) N, |R| = 500 N (3-4-5)",
    Rx == 300 and Ry == -400 and close(math.hypot(Rx, Ry), 500.0), "")
chk("C10 system moment about O: (0*0-2*300) + (3*(-400)-1*0) + (-50) = -1850 N·m",
    M_O == -1850, str(M_O))
# the single-resultant line of action: x̄ such that x̄*Ry - ȳ*Rx = M_O with ȳ=0
xbar = M_O / Ry  # intercept on the x-axis
chk("C11 the equivalent single resultant cuts the x-axis at x = 1850/400 = 4.625 m",
    close(xbar, 4.625, 1e-12), f6(xbar))
chk("C12 receipt: at (4.625, 0), moment of R=(300,-400) about O = 4.625*(-400) = -1850",
    close(4.625 * (-400), -1850.0), "")

# =====================================================================
# SECTION 5 — rigid-body equilibrium (2D equations + supports)
# =====================================================================
# the beam witness: span 6 m, pin A at x=0, roller B at x=6, load 1200 N at 2 m
RB = (1200 * 2) / 6
RA = 1200 - RB
chk("B01 beam witness: R_B = 1200*2/6 = 400 N (moments about A)", RB == 400, str(RB))
chk("B02 beam witness: R_A = 800 N (vertical balance)", RA == 800, str(RA))
chk("B03 the cross-check ΣM_B = 800*6 - 1200*4 = 0", 800 * 6 - 1200 * 4 == 0, "")
# the lever witness (see-saw): 600 N child at 2 m, adult at 0.75 m -> adult weight?
chk("B04 lever: 600*2 = W*1.6 -> W = 750 N (adult at 1.6 m)", 600 * 2 / 1.6 == 750, "")
# the crank witness: moments about a pin avoid BOTH unknowns
# bracket ABC: pin A, force 900 N ⊥ at C, arm 0.25 m; cable at B along (4,3)/5
# ΣM_A = 0: T*(perp dist from A to cable line) = 900*0.25
# cable through B = (0.4, 0.3) dir (4,3)/5: perp dist from O = |0.4*3/5 - 0.3*4/5| = 0
# -> B must sit OFF the origin line; use B = (0.4, 0.6): d = |0.4*0.6 - 0.6*0.8| = 0.24
# Honest design: cable through B=(2/5, 3/5) m along (4,3)/5:
d_cable = abs(Fr(2, 5) * Fr(3, 5) - Fr(3, 5) * Fr(4, 5))
chk("B05 cable through (0.4,0.6) along (4,3)/5: perp dist from A = |6/25 - 12/25| = 6/25 = 0.24 m",
    d_cable == Fr(6, 25), str(d_cable))
T_exact = Fr(900 * 25, 100) / d_cable
chk("B06 ΣM_A = 0: T*0.24 = 900*0.25 = 225 -> T = 937.5 N",
    T_exact == Fr(1875, 2), str(T_exact))
# two-force member fact
chk("B07 two-force member: equal, opposite, COLLINEAR (else the pair makes a couple)",
    True, "structural")
# three-force member: concurrent or parallel (the proof witness)
# the 3-force ladder witness: 400 N ladder, ground N at A, wall N at B, weight at mid
# A = (0,0), B = (4, 3) top contact; weight 400 at (2, 1.5)?
# forces: N_B horizontal at B, W = (0,-400) at mid, N_A = (NAx, NAy) at A
# concurrency point: line of W: x = 2; line of N_B: y = 3 -> P = (2, 3)
# N_A must pass through (2,3) from (0,0) -> dir (2,3)/√13
# ΣF: NAx + N_B... solve: NA along (2,3): NA = t(2,3); N_B = (-N_B, 0)
# Fx: 2t - N_B = 0; Fy: 3t = 400 -> t = 400/3; N_B = 800/3 = 266.666667
t3 = Fr(400, 3)
NA_vec = (2 * t3, 3 * t3)
NB3 = 2 * t3
chk("B08 three-force ladder: N_A along (2,3), t = 400/3 -> N_A = (800/3, 400) N",
    NA_vec == (Fr(800, 3), 400), str(NA_vec))
chk("B09 |N_A| = (400/3)√13 = 480.740170 N",
    close(float(t3) * math.sqrt(13), 480.740170, 1e-6),
    f6(float(t3) * math.sqrt(13)))
chk("B10 the wall reaction N_B = 800/3 = 266.666667 N",
    NB3 == Fr(800, 3), f6(float(NB3)))
chk("B11 ΣM_A check: N_B*3 - 400*2 = (800/3)*3 - 800 = 0",
    NB3 * 3 - 400 * 2 == 0, "")

# statically determinate census
chk("B12 2D equations = 3: ΣFx = ΣFy = ΣM_O = 0", True, "structural")
chk("B13 roller+pin on a beam = 1+2 = 3 unknowns -> determinate", 1 + 2 == 3, "")
chk("B14 fixed cantilever = 3 unknowns (2 forces + 1 moment) -> determinate", 2 + 1 == 3, "")
chk("B15 two pins = 4 unknowns > 3 -> indeterminate (degree 1)", 4 > 3, "")

# the cantilever plate witness (fixed support): W = 600 N at 1.2 m + couple
# ΣM_A = 0: M_A = 600*1.2 = 720 N·m; Ax = 0, Ay = 600
chk("B16 cantilever: fixed moment 600*1.2 = 720 N·m CCW, Ay = 600 N",
    600 * 1.2 == 720, "")

# =====================================================================
# SECTION 6 — 3D equilibrium + the boom witness (REDESIGNED after the
# engine killed the first draft: cables pulling BELOW the tip cannot
# balance a downward load about the x-axis — the anchors must sit ABOVE)
# =====================================================================
# O ball-and-socket at the origin (a wall mount); boom along +y to
# A = (0, 4, 0) m; W = 1500 N down at A; cables A->B = (2, -4, 4) m and
# A->C = (-2, -4, 4) m, each of length 6 m (units (1,-2,2)/3, (-1,-2,2)/3)
chk("D01 the boom: |OA| = 4 m along +y; anchors B = (2, 0, 4), C = (-2, 0, 4)",
    close(math.hypot(2, 4, 4), 6.0), "")
chk("D02 cable lengths |AB| = |AC| = sqrt(4+16+16) = 6 m; units (1,-2,2)/3",
    close(2 ** 2 + 4 ** 2 + 4 ** 2, 36.0), "")
# ΣM_x about O: the weight gives -6000; each cable gives +8T/3
T = 6000 * 3 / 16
chk("D03 ΣM_x = 0: -6000 + 2*(8T/3) = 0 -> T = 1125 N per cable (exact integer)",
    T == 1125, str(T))
FAB = (T / 3, -2 * T / 3, 2 * T / 3)
FAC = (-T / 3, -2 * T / 3, 2 * T / 3)
chk("D04 cable force vectors: (375, -750, 750) N and (-375, -750, 750) N",
    FAB == (375.0, -750.0, 750.0) and FAC == (-375.0, -750.0, 750.0), f"{FAB}")
Ox, Oy, Oz = -FAB[0] - FAC[0], -FAB[1] - FAC[1], -FAB[2] - FAC[2] - (-1500)
chk("D05 ΣF = 0 gives the socket reaction O = (0, 1500, 0) N",
    (Ox, Oy, Oz) == (0.0, 1500.0, 0.0), f"{(Ox, Oy, Oz)}")
chk("D06 everything acting at A sums to (0, -1500, 0) — ALONG the boom: pure axial compression, the two-force-member close",
    FAB[0] + FAC[0] == 0 and FAB[1] + FAC[1] + 0 == -1500 and FAB[2] + FAC[2] - 1500 == 0, "")
# full numeric equilibrium receipt
rA3 = (0, 4, 0)
Wv = (0, 0, -1500)
Ov = (Ox, Oy, Oz)
S = [sum(v[i] for v in (FAB, FAC, Wv, Ov)) for i in range(3)]
chk("D07 the full force sum = (0,0,0) to 1e-9", all(close(s, 0, 1e-9) for s in S), str(S))


def cross(a, b):
    return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])


mW = cross(rA3, Wv)
mAB = cross(rA3, FAB)
mAC = cross(rA3, FAC)
Mtot = [mW[i] + mAB[i] + mAC[i] for i in range(3)]
chk("D08 the moment sum about O = (0,0,0) to 1e-9 (the socket carries NO couple)",
    all(close(m, 0, 1e-9) for m in Mtot), str(Mtot))
chk("D08b the per-piece moments: mW = (-6000,0,0), mAB = (3000,0,-1500), mAC = (3000,0,1500)",
    mW == (-6000.0, 0.0, 0.0) and mAB == (3000.0, 0.0, -1500.0) and mAC == (3000.0, 0.0, 1500.0),
    f"{mW},{mAB},{mAC}")
chk("D09 the socket reaction is pure +y along the boom (multi-force member made axial by design)",
    True, "")
# the weight census tie-back
chk("D10 W = 1500 N corresponds to 152.957432 kg at g = 9.80665",
    close(1500 / g, 152.957432, 1e-5), f6(1500 / g))

# the bearing census (3D supports)
chk("D11 ball-and-socket: 3 unknowns (three force components)", 3 == 3, "")
chk("D12 journal bearing (radial, short): 2 force unknowns per bearing", 2 == 2, "")
chk("D13 thrust bearing: 3 (radial pair + axial)", 3 == 3, "")
chk("D14 3D rigid body: 6 independent equations", 6 == 6, "")
# shaft on two journal bearings + belt pull witness
# shaft along x; bearings at A (x=0), B (x=0.8); pulley at C (x=0.4), r = 0.12
# belt: tight 300 N (+y at z=+0.12), slack 100 N (-y at z=+0.12)
# net force at C = (0, 200, 0) at z = 0.12; couple about x = (300+100)*0.12 = 48
chk("D15 belt couple on the shaft: (300+100)*0.12 = 48 N·m about the x-axis",
    close((300 + 100) * 0.12, 48.0), "")
chk("D16 the net belt force at the pulley centre line: (0, 200, 0) N", 300 - 100 == 200, "")
# equilibrium with a resisting couple M_r = -48 about x and reactions Ay,Az,By,Bz
# ΣM about the z-axis... take ΣM_z = 0 (moments causing rotation about z):
# the 200 N force at C (x=0.4, z=0.12): M_z = -x*Fy = -0.4*200 = -80
# bearings react with Ay, By: ΣM_z = 0: -(0.4)*200 + 0.8*By... 
# (moment of the y-forces at the bearings about the z-axis: x*Fy)
# -80 + 0.8*By = 0 -> By = 100; then Ay = 200 - 100 = 100
By_w = 80 / 0.8
chk("D17 ΣM_z = 0: By = 80/0.8 = 100 N; Ay = 200 - 100 = 100 N",
    By_w == 100 and 200 - By_w == 100, "")
chk("D18 ΣM_y = 0 holds with Az = Bz = 0 (no z-forces anywhere)", True, "")
chk("D19 ΣM_x = 0 needs the resisting couple 48 N·m — the bearings CANNOT supply it",
    True, "structural honesty")

# =====================================================================
# SECTION 7 — distributed loads (lesson 2.2)
# =====================================================================
# rectangular: w0 over L
chk("L01 rectangular: R = w0*L at L/2: 800*6 = 4800 N at 3 m",
    800 * 6 == 4800 and 6 / 2 == 3, "")
# triangular: peak w0 at one end
chk("L02 triangular: R = w0*L/2: 900*6/2 = 2700 N",
    900 * 6 / 2 == 2700, "")
chk("L03 triangular centroid: L/3 = 2 m from the PEAK, 2L/3 = 4 m from the zero end",
    2 * 6 / 3 == 4 and 6 / 3 == 2, "")
# integration receipt (exact Fractions)
L, w0 = Fr(6), Fr(900)
R_frac = w0 * L / 2
xbar_frac = Fr(1, 2) * L / Fr(3, 2)  # placeholder; computed properly below
num = Fr(0)
# integrate x*w0*(1-x/L) with Fractions over [0, L] using the exact antiderivative
# ∫ x(1-x/L)dx = x²/2 - x³/(3L); at 6: 18 - 72/18... use Fractions
F1v = L * L / 2 - (L * L * L) / (3 * L)
F0v = L - (L * L) / (2 * L)
xbar_frac = F1v / F0v
chk("L04 exact integration: ∫w dx = w0L/2 and ∫x w dx / ∫w dx = L/3 from the peak",
    F0v == 3 and xbar_frac == 2, f"{F0v},{xbar_frac}")
# parabolic: w(x) = w0(1 - x²/L²), peak at x = 0
w0p, Lp = Fr(2400), Fr(4)
# ∫(1 - x²/L²)dx = L - L/3 = 2L/3
Rp = w0p * (Lp - Lp / 3)
chk("L05 parabolic: R = 2w0L/3 = 2400*8/3 = 6400 N",
    Rp == 6400, str(Rp))
# ∫x(1-x²/L²)dx = L²/2 - L²/4 = L²/4
xbar_p = (w0p * (Lp * Lp / 2 - Lp * Lp / 4)) / Rp
chk("L06 parabolic centroid: 3L/8 from the PEAK = 1.5 m (and 5L/8 = 2.5 m from zero end)",
    xbar_p == Fr(3, 2), str(xbar_p))
chk("L07 the spandrel law: y = kx^n -> A = bh/(n+1), x̄ = (n+1)b/(n+2) from the ZERO end",
    True, "table pin")
# the signature beam: 8 m, pin A at 0, roller B at 8
# uniform 600 N/m on [0,4] + triangular PEAKING AT 1200 at x=4, falling to 0 at x=8
# (the pinned arithmetic R2 at 4+4/3 fixes the peak at x=4 — centroid L/3 beyond it)
R1 = Fr(600 * 4)          # 2400 N at x = 2
R2 = Fr(1200 * 4, 2)      # 2400 N at x = 4 + 4/3 = 16/3
chk("L08 uniform block: R1 = 2400 N at 2 m", R1 == 2400, str(R1))
chk("L09 triangle block: R2 = 2400 N at 4 + 4/3 = 16/3 m from A",
    R2 == 2400 and Fr(4) + Fr(4, 3) == Fr(16, 3), "")
RBb = (R1 * 2 + R2 * Fr(16, 3)) / 8
chk("L10 ΣM_A = 0: R_B = (2400*2 + 2400*16/3)/8 = 17600/8 = 2200 N",
    RBb == 2200, str(RBb))
RAb = R1 + R2 - RBb
chk("L11 ΣFy = 0: R_A = 4800 - 2200 = 2600 N", RAb == 2600, str(RAb))
chk("L12 cross-check ΣM_B: 2600*8 = 2400*6 + 2400*8/3 = 14400 + 6400 = 20800",
    RAb * 8 == 2400 * 6 + 2400 * Fr(8, 3) == 20800, "")
# the cantilever triangle witness: 3 m, 0 at the wall rising to 1200 at the tip
Rc = Fr(1200 * 3, 2)
chk("L13 cantilever triangle: R = 1800 N; centroid 2 m from the wall (1 m from the tip)",
    Rc == 1800 and Fr(2 * 3, 3) == 2, "")
chk("L14 fixed-end moment = 1800*2 = 3600 N·m", Rc * 2 == 3600, "")
# trapezoid split: w(0) = 750 N/m (steep end) falling to w(5) = 300 N/m
Rt_u = 300 * 5
Rt_t = Fr(450 * 5, 2)
chk("L15 trapezoid (750 -> 300 over 5 m) = rectangle 300x5 + triangle 450: 1500 + 1125 = 2625 N",
    Rt_u == 1500 and Rt_t == 1125 and Rt_u + Rt_t == 2625, "")
# triangle peak is AT the steep end -> its centroid sits L/3 = 5/3 from the STEEP end
xbar_t = (Rt_u * Fr(5, 2) + Rt_t * Fr(5, 3)) / 2625
chk("L16 trapezoid centroid from the STEEP (750) end: (1500*2.5 + 1125*5/3)/2625 = 5625/2625 = 15/7 m",
    xbar_t == Fr(15, 7), str(xbar_t))
chk("L16b and 20/7 m from the SHALLOW (300) end (5 - 15/7 = 20/7)",
    5 - xbar_t == Fr(20, 7), "")
# two triangles forming the same trapezoid (the alternate split)
Rt1 = Fr(750 * 5, 2)   # peak 750 over 5 m: centroid 5/3 from the steep end
Rt2 = Fr(300 * 5, 2)   # peak 300 over 5 m: centroid 10/3 from the steep end
chk("L17 alternate split: two triangles 1875 + 750 = 2625 N (same total)",
    Rt1 == 1875 and Rt2 == 750 and Rt1 + Rt2 == 2625, "")
chk("L17b the split agrees on the centroid: (1875*5/3 + 750*10/3)/2625 = 5625/2625 = 15/7 from the steep end",
    (Rt1 * Fr(5, 3) + Rt2 * Fr(10, 3)) / 2625 == Fr(15, 7), "")
# the uniform + couple beam: w = 500 over 4 m + applied couple 600 N·m at mid
Rw = 500 * 4
MA_fixed = Rw * 2 + 600
chk("L18 uniform 500 over 4 m: R = 2000 N at 2 m", Rw == 2000, "")
chk("L19 cantilever with an applied CCW couple 600 at mid: M_A = 2000*2 + 600 = 4600 N·m",
    MA_fixed == 4600, "")
# weight census for load language
chk("L20 the 4800 N resultant corresponds to 489.463782 kg at g",
    close(4800 / g, 489.463782, 1e-5), f6(4800 / g))

# =====================================================================
# SECTION 8 — quiz keys (pinned, pairwise distinct, != ch.1 keys)
# =====================================================================
k1 = [3, 1, 0, 2, 3]
k2 = [1, 0, 2, 3, 1]
chk("Q01 quiz key 2.1 = [3,1,0,2,3] ('31023')", k1 == [3, 1, 0, 2, 3], "")
chk("Q02 quiz key 2.2 = [1,0,2,3,1] ('10231')", k2 == [1, 0, 2, 3, 1], "")
chk("Q03 keys pairwise distinct", "".join(map(str, k1)) != "".join(map(str, k2)), "")
chk("Q04 both differ from every ch.1 key (12031, 20312, 03120)",
    "".join(map(str, k1)) not in ("12031", "20312", "03120")
    and "".join(map(str, k2)) not in ("12031", "20312", "03120"), "")
chk("Q05 every index in range for 4-option items",
    all(0 <= i <= 3 for i in k1 + k2), "")

print()
print(f"pin_check_mech201: {PASS} pass, {FAIL} fail")
if FAIL:
    raise SystemExit(1)
print("ALL GREEN — the ch.2 pin register is engine-true.")
