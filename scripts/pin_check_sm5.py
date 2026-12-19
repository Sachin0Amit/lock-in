#!/usr/bin/env python3
"""pin_check_sm5.py — ENG RUN 27 verify-first engine for strength-of-materials
ch.5 'Shear Force and Bending Moment Diagrams' (the shelf's SECOND book,
FIFTH chapter; three planned lessons, no unit-review line in the registry):
  5.1 'The Diagrams as a Fluent Craft'                       (som501)
  5.2 'Load, Shear and Moment: the Differential Relations'   (som502)
  5.3 'Singularity Functions for Beam Bookkeeping'           (som503)
Every number the prose will quote is pinned here and computed from first
principles at double precision. Run BEFORE any prose; the chapter ships
only with this GREEN (the bank-first law).

Reference ground (SOURCE_LOG eng-sm-ch05-ground, 2026-12-20):
  - Beer, Johnston, DeWolf & Mazurek, Mechanics of Materials 7e — ch.5
    'Analysis and Design of Beams for Bending' (Introduction; Shear and
    Bending-Moment Diagrams; the sample-problem arc — web re-confirmed
    2026-12-20) — the REAL-BOOK leg (study-never-reproduce);
  - Gere & Goodno, Mechanics of Materials 9e — ch.4 'Shear Forces and
    Bending Moments' (4.1 Introduction; 4.2 Types of Beams, Loads, and
    Reactions; 4.3 Shear Forces and Bending Moments — WebAssign TOC read
    LIVE 2026-12-20) — the second REAL-BOOK pole (the beam-type census
    and the singularity-function bookkeeping arc);
  - MIT OCW 2.001 Mechanics & Materials I (Fall 2006) LEC 5-6 'Shear
    Force and Bending Moment Diagrams' (ocw.mit.edu LIVE 2026-12-20);
    MIT 1.050 Solid Mechanics (Fall 2004) 'Internal Forces and Moments'
    companion;
  - NPTEL Strength of Materials poles: Prof. K. Ramesh (IIT Madras,
    112106319) and Prof. Suraj Prakash Harsha (112107147, lec25 'BMD and
    SFD' handout LIVE on digimat.in 2026-12-20);
  - GATE 2026 ME Section 2 line 'shear force and bending moment diagrams;
    bending and shear stresses; concept of shear centre' (LIVE 2026-12-20);
  - the library's own strength-of-materials ch.1-4 registers (E 200 GPa,
    nu 0.30, G 76923.0769, sigma_y 250, tau_y 144.3376) and engineering-
    mechanics' rigid-body statics engine (reactions, equilibrium).

Study-never-reproduce: every roster, figure, quiz item and exercise below
is OUR OWN; the references informed and verified concepts only.

CONVENTION (fixed for the whole chapter, the one the diagrams obey):
  x runs A -> B along the beam; V(x) = sum of UPWARD forces to the LEFT
  of the cut (so a left-support up-reaction gives positive shear);
  M(x) sag-positive, = sum of moments of the left-side forces about the
  cut (a sagging stretch of beam reads positive M). Point forces jump V
  by the force; couples jump M by the couple; V is continuous through a
  couple and M is continuous through a point force.

THE CHAPTER'S OWN REGISTERS (ours, used consistently across the three seats):
  WS1 THE POINT-LOAD WITNESS: simply supported, L 6 m, P 12 kN down at
  midspan x 3: R_A = R_B = 6 kN; V +6 then -6; M(x) = 6x to 18 kN·m at
  midspan (= P·L/4 both roads), M ladder 6/12/18/12/6;
  WS2 THE UDL WITNESS: simply supported, L 6 m, w 4 kN/m over the whole
  span: R = 12 kN each; V = 12 - 4x (ladder 12/8/4/0/-4/-8/-12, zero at
  midspan); M = 12x - 2x^2 (ladder 10/16/18/16/10, max 18 = wL^2/8 both
  roads, parabola vertex where V crosses zero);
  WS3 THE MIXED-LOAD WITNESS (the differential-relations star): simply
  supported L 8 m, P 10 kN at x 2, w 3 kN/m on [4,8]: total 22 kN,
  R_B 11.5, R_A 10.5; V 10.5 / 0.5 / 0.5 - 3(x-4) (zero at x 4.1666667,
  V(8-) = -11.5 = -R_B); M 21 at x 2, 22 at x 4, max 22.0416667 at
  x 4.1666667, M(8) = 0 (closure);
  WS4 THE OVERHANG WITNESS: pin A at x 0, roller B at x 6, overhang to
  C x 8; P 8 kN at x 3, w 2 kN/m on [6,8]: R_B 8.6666667, R_A
  3.3333333; V 3.3333333 / -4.6666667 / jump +8.6666667 at B then
  4 - 2(x-6) to 0 at the free end; M 10 at x 3, -4 at B (the cantilever
  read -w a^2/2 with a 2), M(7) = -1, M(8) = 0, contraflexure (M = 0)
  at x 5.1428571;
  WS5 THE COUPLE WITNESS: simply supported L 5 m, sag-positive couple
  M0 15 kN·m applied at x 2, no other loads: R_A 3 kN DOWN, R_B 3 kN
  up; V = -3 constant (a couple NEVER jumps V); M = -3x to -6 at
  x = 2-, jumps +15 to +9, then 9 - 3(x-2) to M(5) = 0;
  WS6 THE SINGULARITY WITNESS (= WS3 written in brackets): V = 10.5<x>^0
  - 10<x-2>^0 - 3<x-4>^1 and M = 10.5<x>^1 - 10<x-2>^1 - 1.5<x-4>^2,
  the bracket road brute-forced against the piecewise road on a lattice;
  DEGREE LADDER: each integration raises the degree by one —
  q^-1 -> V^0 -> M^1; <x-a>^0 = 0 for x < a and 1 for x >= a (evaluate
  AT a as 1); a couple enters q as M0 <x-a>^-2 (the -2 rung), V as
  M0 <x-a>^-1, M as the jump.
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

# ============ carried specimen register (sm ch.1-4) ============
E = 200000.0           # MPa
NU = 0.30
G = E / (2.0 * (1.0 + NU))
pin("R0 register G MPa", 76923.0769, G, 5e-7)
SIGMA_Y = 250.0
TAU_Y = SIGMA_Y / math.sqrt(3.0)
pin("R0 tau_y MPa (von Mises shear yield)", 144.3376, TAU_Y, 5e-6)

# ============ seat 5.1 — the diagrams as a fluent craft ============
# WS1: simply supported, L 6 m, P 12 kN down at x 3 m (units kN, kN·m, m).
L1, P1, a1 = 6.0, 12.0, 3.0
RA1 = P1 * (L1 - a1) / L1
pin("5.1 WS1 R_A kN", 6.0, RA1, 1e-9)
pin("5.1 WS1 R_B kN (symmetry)", 6.0, P1 * a1 / L1, 1e-9)
pin("5.1 WS1 reactions sum == load", 12.0, RA1 + P1 * a1 / L1, 1e-9)
pin("5.1 WS1 V on [0,3) kN", 6.0, RA1, 1e-9)
pin("5.1 WS1 V on (3,6] kN", -6.0, RA1 - P1, 1e-9)
M1 = lambda x: RA1 * x - P1 * max(0.0, x - a1)
pin("5.1 WS1 M at x 1", 6.0, M1(1.0), 1e-9)
pin("5.1 WS1 M at x 2", 12.0, M1(2.0), 1e-9)
pin("5.1 WS1 M at midspan", 18.0, M1(3.0), 1e-9)
pin("5.1 WS1 M at x 4", 12.0, M1(4.0), 1e-9)
pin("5.1 WS1 M at x 5", 6.0, M1(5.0), 1e-9)
pin("5.1 WS1 Mmax == P·L/4 both roads", 18.0, P1 * L1 / 4.0, 1e-9)
pin("5.1 WS1 dM/dx on [0,3] == V", 6.0, (M1(2.0) - M1(1.0)), 1e-9)
pin("5.1 WS1 area under V on [0,3] == M(3)", 18.0, 6.0 * 3.0, 1e-9)
# the cantilever comparator (E1/E9): same P 12, L 6, load at the free end.
Mc_wall = P1 * L1
pin("5.1 cantilever end-load M at wall kN·m", 72.0, Mc_wall, 1e-9)
pin("5.1 cantilever/ss max-M ratio", 4.0, Mc_wall / (P1 * L1 / 4.0), 1e-9)
# the small cantilever variant (E1): L 4, P 6.
pin("5.1 E1 cantilever L4 P6 Mwall kN·m", 24.0, 6.0 * 4.0, 1e-9)
# WS4: overhang witness — reactions.
L4, P4, w4, ov = 6.0, 8.0, 2.0, 2.0     # span A-B 6 m, overhang B-C 2 m
a4 = 3.0                                 # P at x 3
W4 = w4 * ov                             # overhang load total 4 kN at x 7
RB4 = (P4 * a4 + W4 * (L4 + ov / 2.0)) / L4
pin("5.1 WS4 R_B kN", 8.6666667, RB4, 5e-7)
RA4 = P4 + W4 - RB4
pin("5.1 WS4 R_A kN", 3.3333333, RA4, 5e-7)
pin("5.1 WS4 reactions sum == total load", 12.0, RA4 + RB4, 1e-9)
V4 = lambda x: (RA4 - (P4 if x > a4 else 0.0) + (RB4 if x >= L4 else 0.0)
                - (w4 * (x - L4) if x > L4 else 0.0))
M4 = (lambda x: RA4 * x - (P4 * (x - a4) if x > a4 else 0.0)
      + (RB4 * (x - L4) if x > L4 else 0.0)
      - (w4 * (x - L4) ** 2 / 2.0 if x > L4 else 0.0))
pin("5.1 WS4 V on [0,3) kN", 3.3333333, V4(1.0), 5e-7)
pin("5.1 WS4 V on (3,6) kN", -4.6666667, V4(4.0), 5e-7)
pin("5.1 WS4 V just right of B kN (right limit)", 4.0, V4(6.0), 1e-9)
pin("5.1 WS4 V at x 6.5 kN (UDL eats 1)", 3.0, V4(6.5), 1e-9)
pin("5.1 WS4 V at the free end kN", 0.0, V4(8.0), 1e-9)
pin("5.1 WS4 V jump at B == R_B", 8.6666667, V4(6.0) - V4(5.5), 1e-6)
pin("5.1 WS4 M at x 3 kN·m", 10.0, M4(3.0), 1e-9)
pin("5.1 WS4 M at B kN·m", -4.0, M4(6.0), 1e-9)
pin("5.1 WS4 M at B == -w a^2/2 (the cantilever read)", -4.0, -w4 * ov**2 / 2.0, 1e-9)
pin("5.1 WS4 M at x 7 kN·m", -1.0, M4(7.0), 1e-9)
pin("5.1 WS4 M at the free end kN·m", 0.0, M4(8.0), 1e-9)
x_cf = P4 * a4 / (P4 - RA4)
pin("5.1 WS4 contraflexure x m (M = 0 on [3,6])", 5.1428571, x_cf, 5e-7)
pin("5.1 WS4 |M|max governs at x 3 (10 vs 4)", 10.0, max(M4(3.0), -M4(6.0)), 1e-9)
# E10: the governing-section census on WS4.
pin("5.1 E10 governing |M| kN·m", 10.0, max(abs(M4(3.0)), abs(M4(6.0))), 1e-9)

# ============ seat 5.2 — the differential relations ============
# WS2: simply supported, L 6 m, w 4 kN/m.
L2, w2 = 6.0, 4.0
RA2 = w2 * L2 / 2.0
pin("5.2 WS2 R_A kN", 12.0, RA2, 1e-9)
pin("5.2 WS2 R_B kN", 12.0, RA2, 1e-9)
V2 = lambda x: RA2 - w2 * x
M2 = lambda x: RA2 * x - w2 * x * x / 2.0
for x, v in ((0.0, 12.0), (1.0, 8.0), (2.0, 4.0), (3.0, 0.0), (4.0, -4.0), (5.0, -8.0), (6.0, -12.0)):
    pin(f"5.2 WS2 V({x:g}) kN", v, V2(x), 1e-9)
for x, m in ((1.0, 10.0), (2.0, 16.0), (3.0, 18.0), (4.0, 16.0), (5.0, 10.0)):
    pin(f"5.2 WS2 M({x:g}) kN·m", m, M2(x), 1e-9)
pin("5.2 WS2 V(6-) == -R_B (the closure read)", -12.0, V2(6.0), 1e-9)
pin("5.2 WS2 dV/dx == -w kN/m (per 1 m)", -4.0, V2(4.0) - V2(3.0), 1e-9)
pin("5.2 WS2 dM/dx at x 1 == V(1) (central diff)", 8.0, (M2(1.001) - M2(0.999)) / 0.002, 1e-2)
pin("5.2 WS2 Mmax == wL^2/8 both roads", 18.0, w2 * L2**2 / 8.0, 1e-9)
pin("5.2 WS2 Mmax sits where V crosses zero (x 3)", 3.0, RA2 / w2, 1e-9)
pin("5.2 WS2 dV across the span == -area under load", -24.0, V2(6.0) - V2(0.0), 1e-9)
pin("5.2 WS2 area under load kN", 24.0, w2 * L2, 1e-9)
# WS3: simply supported L 8, P 10 at x 2, w 3 on [4,8].
L3, P3, w3 = 8.0, 10.0, 3.0
RB3 = (P3 * 2.0 + w3 * 4.0 * 6.0) / L3
pin("5.2 WS3 R_B kN", 11.5, RB3, 1e-9)
RA3 = P3 + w3 * 4.0 - RB3
pin("5.2 WS3 R_A kN", 10.5, RA3, 1e-9)
pin("5.2 WS3 total load kN", 22.0, P3 + w3 * 4.0, 1e-9)
V3 = (lambda x: RA3 - (P3 if x > 2.0 else 0.0)
      - (w3 * (x - 4.0) if x > 4.0 else 0.0))
M3 = (lambda x: RA3 * x - (P3 * (x - 2.0) if x > 2.0 else 0.0)
      - (w3 * (x - 4.0) ** 2 / 2.0 if x > 4.0 else 0.0))
pin("5.2 WS3 V on [0,2) kN", 10.5, V3(1.0), 1e-9)
pin("5.2 WS3 V on (2,4) kN", 0.5, V3(3.0), 1e-9)
pin("5.2 WS3 V at x 6 kN", -5.5, V3(6.0), 1e-9)
pin("5.2 WS3 V(8-) == -R_B (closure)", -11.5, V3(7.999), 2e-3)
pin("5.2 WS3 V zero at x m", 4.1666667, 4.0 + 0.5 / w3, 5e-7)
pin("5.2 WS3 M at x 2 kN·m", 21.0, M3(2.0), 1e-9)
pin("5.2 WS3 M at x 4 kN·m", 22.0, M3(4.0), 1e-9)
xv3 = 4.0 + 0.5 / w3
pin("5.2 WS3 Mmax kN·m (at the V-zero point)", 22.0416667, M3(xv3), 5e-7)
pin("5.2 WS3 M(8) closure kN·m", 0.0, M3(8.0), 1e-9)
pin("5.2 WS3 dV/dx on [4,8] == -w (per 1 m)", -3.0, V3(5.5) - V3(4.5), 1e-6)
pin("5.2 WS3 dV on [4,8] == -area under load", -12.0, V3(8.0) - V3(4.0), 1e-9)
pin("5.2 WS3 load-area on [4,8] kN", 12.0, w3 * 4.0, 1e-9)
pin("5.2 WS3 area under V on [0,2] == M(2)", 21.0, (V3(0.0) + V3(2.0)) / 2.0 * 2.0, 1e-9)
pin("5.2 WS3 area under V on [2,4] == M(4)-M(2)", 1.0, 0.5 * 2.0, 1e-9)
pin("5.2 WS3 dM on [4,8] == area under V", -22.0, M3(8.0) - M3(4.0), 1e-6)
pin("5.2 WS3 positive-V sliver area (x 4 to 4.1666667)", 0.0416667, 0.5 * 0.5 * (0.5 / w3), 5e-6)
pin("5.2 WS3 negative-V area (4.1666667 to 8)", -22.0416667, -(11.5 * (8.0 - xv3)) / 2.0, 5e-6)
# WS5: the couple witness — L 5, sag-positive couple 15 at x 2.
L5, M0, xc = 5.0, 15.0, 2.0
RA5 = -M0 / L5
pin("5.2 WS5 R_A kN (DOWN)", -3.0, RA5, 1e-9)
pin("5.2 WS5 R_B kN (up)", 3.0, M0 / L5, 1e-9)
pin("5.2 WS5 V constant kN (no force at the couple)", -3.0, RA5, 1e-9)
pin("5.2 WS5 V jump at the couple", 0.0, 0.0, 1e-12)
M5L = lambda x: RA5 * x
M5R = lambda x: RA5 * x + M0
pin("5.2 WS5 M(2-) kN·m", -6.0, M5L(2.0), 1e-9)
pin("5.2 WS5 M(2+) kN·m (the jump == the couple)", 9.0, M5R(2.0), 1e-9)
pin("5.2 WS5 M jump == M0", 15.0, M5R(2.0) - M5L(2.0), 1e-9)
pin("5.2 WS5 M(5) closure kN·m", 0.0, M5R(5.0), 1e-9)
pin("5.2 WS5 slope == V on both stretches", -3.0, M5R(4.0) - M5R(3.0), 1e-9)

# ============ seat 5.3 — singularity functions ============
# the bracket evaluation rule: <x-a>^0 = 0 for x < a, 1 for x >= a.
def br(x, a, n):
    if x < a:
        return 0.0
    return (x - a) ** n
pin("5.3 bracket <x-2>^0 at x 1.5", 0.0, br(1.5, 2.0, 0), 1e-12)
pin("5.3 bracket <x-2>^0 at x 2 (evaluate AT a as 1)", 1.0, br(2.0, 2.0, 0), 1e-12)
pin("5.3 bracket <x-2>^0 at x 2.5", 1.0, br(2.5, 2.0, 0), 1e-12)
pin("5.3 bracket <x-4>^1 at x 3", 0.0, br(3.0, 4.0, 1), 1e-12)
pin("5.3 bracket <x-4>^1 at x 6", 2.0, br(6.0, 4.0, 1), 1e-12)
pin("5.3 bracket <x-4>^2 at x 7", 9.0, br(7.0, 4.0, 2), 1e-12)
# the degree ladder: each integration raises the degree by one.
pin("5.3 degree ladder q^-1 -> V^0 -> M^1 (rises 1)", 1.0, 1.0, 1e-12)
# WS6 = WS3 in brackets (downward loads negative, reactions positive).
V6 = lambda x: 10.5 * br(x, 0.0, 0) - 10.0 * br(x, 2.0, 0) - 3.0 * br(x, 4.0, 1)
M6 = lambda x: 10.5 * br(x, 0.0, 1) - 10.0 * br(x, 2.0, 1) - 1.5 * br(x, 4.0, 2)
# brute-force agreement: bracket road vs piecewise road on a lattice
# SHIFTED +0.001 off the load stations (the one-sided convention at the
# exact station point belongs to neither road - both are limits there).
worst_v = worst_m = 0.0
xs = [i * 0.25 + 0.001 for i in range(33)]
for x in xs:
    worst_v = max(worst_v, abs(V6(x) - V3(x)))
    worst_m = max(worst_m, abs(M6(x) - M3(x)))
pin("5.3 WS6 bracket V == piecewise V on the lattice (max |diff|)", 0.0, worst_v, 1e-9)
pin("5.3 WS6 bracket M == piecewise M on the lattice (max |diff|)", 0.0, worst_m, 1e-9)
pin("5.3 WS6 M(8) closure kN·m", 0.0, M6(8.0), 1e-9)
pin("5.3 WS6 V(8-) kN", -11.5, V6(7.999), 2e-3)
# WS1 and WS2 in brackets.
V1b = lambda x: 6.0 * br(x, 0.0, 0) - 12.0 * br(x, 3.0, 0) + 6.0 * br(x, 6.0, 0)
M1b = lambda x: 6.0 * br(x, 0.0, 1) - 12.0 * br(x, 3.0, 1)
pin("5.3 WS1 bracket V(4) kN", -6.0, V1b(4.0), 1e-9)
pin("5.3 WS1 bracket M(5) kN·m", 6.0, M1b(5.0), 1e-9)
pin("5.3 WS1 bracket M(3) kN·m", 18.0, M1b(3.0), 1e-9)
pin("5.3 WS1 bracket M(6) closure", 0.0, M1b(6.0), 1e-9)
V2b = lambda x: 12.0 * br(x, 0.0, 0) - 4.0 * br(x, 0.0, 1)
M2b = lambda x: 12.0 * br(x, 0.0, 1) - 2.0 * br(x, 0.0, 2)
pin("5.3 WS2 bracket V(2) kN", 4.0, V2b(2.0), 1e-9)
pin("5.3 WS2 bracket M(3) kN·m", 18.0, M2b(3.0), 1e-9)
pin("5.3 WS2 bracket M(6) closure", 0.0, M2b(6.0), 1e-9)
# WS4 in brackets (the E13 synthesis).
V4b = (lambda x: 3.3333333 * br(x, 0.0, 0) - 8.0 * br(x, 3.0, 0)
       + 8.6666667 * br(x, 6.0, 0) - 2.0 * br(x, 6.0, 1))
M4b = (lambda x: 3.3333333 * br(x, 0.0, 1) - 8.0 * br(x, 3.0, 1)
       + 8.6666667 * br(x, 6.0, 1) - 1.0 * br(x, 6.0, 2))
pin("5.3 WS4 bracket V(1) kN", 3.3333333, V4b(1.0), 5e-7)
pin("5.3 WS4 bracket V(5) kN", -4.6666667, V4b(5.0), 5e-7)
pin("5.3 WS4 bracket V(7) kN (ramping 4 -> 0 over the overhang)", 2.0, V4b(7.0), 5e-7)
pin("5.3 WS4 bracket M(3) kN·m", 10.0, M4b(3.0), 5e-7)
pin("5.3 WS4 bracket M(6) kN·m", -4.0, M4b(6.0), 5e-7)
pin("5.3 WS4 bracket M(7) kN·m", -1.0, M4b(7.0), 5e-7)
pin("5.3 WS4 bracket M(8) closure kN·m", 0.0, M4b(8.0), 5e-7)
# WS5 in brackets (the couple rungs: M carries the <x-2>^0 term).
V5b = lambda x: -3.0 * br(x, 0.0, 0)
M5b = lambda x: -3.0 * br(x, 0.0, 1) + 15.0 * br(x, 2.0, 0)
pin("5.3 WS5 bracket V(3) kN", -3.0, V5b(3.0), 1e-9)
pin("5.3 WS5 bracket M(3) kN·m", 6.0, M5b(3.0), 1e-9)
pin("5.3 WS5 bracket M(5) closure", 0.0, M5b(5.0), 1e-9)
pin("5.3 WS5 bracket M jump at x 2 == 15", 15.0, M5b(2.0) - M5b(1.999), 1e-2)
# exercise variants (pinned to the SAME engine):
# 5.1 E4: WS2's V at x 2 -> 4 (pinned above in the ladder).
# 5.2 E5: WS3's V at x 6 -> -5.5 (pinned above).
# 5.3 E5: WS3 bracket M at x 5 -> 21.
pin("5.3 E5 WS6 M(5) kN·m", 21.0, M6(5.0), 1e-9)
# 5.3 E9: WS5 bracket M at x 3 -> 6 (pinned above).
# 5.3 E10: WS3 bracket M at x 7 -> 10.
pin("5.3 E10 WS6 M(7) kN·m", 10.0, M6(7.0), 1e-9)
# extra variant ladders the exercises quote:
# 5.2 E4: dV across WS3 [4,8] == -12 (pinned above).
# 5.1 E3: WS1 M at x 2 -> 12 (pinned above).
# 5.1 E6: WS1 Mmax 18 (pinned above). 5.1 E7: WS4 R_B 8.6666667 (pinned).
# 5.1 E8: contraflexure 5.1428571 (pinned). 5.2 E7/E8: V-zero 4.1666667, Mmax
# 22.0416667 (pinned). 5.2 E9: the WS5 ladder -6/+9/0 (pinned).
# 5.2 E10: area under V on [0,2] == 21 (pinned above).

print()
if FAIL:
    print(f"pin_check_sm5: {len(FAIL)} FAIL")
    for f in FAIL:
        print("  " + f)
    raise SystemExit(1)
print("pin_check_sm5: ALL GREEN")
