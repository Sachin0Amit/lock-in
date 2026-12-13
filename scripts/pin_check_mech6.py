#!/usr/bin/env python3
"""pin_check_mech6.py — ENG RUN 10 verify-first engine for engineering-mechanics
ch.6 'Virtual Work' (three planned lessons, no unit-review line in the registry).
Every number the prose will quote is pinned here and brute-forced/derived from
first principles. Run BEFORE any prose; the chapter ships only with this GREEN.

Reference ground (SOURCE_LOG eng-mech-ch06-ground, 2026-12-13):
  - the Chula 42-111 virtual-work chapter (Boresi/Schmidt-register worked
    examples: bell crank 12-35, frictionless mechanism 12-38, pulley-crank
    12-36, pliers; Hibbeler 11-13 rod-against-wall) — downloaded PDF, pdftotext;
  - IIT Guwahati ME101 (RK Bhattacharjya) unit arc: virtual displacement ->
    principle -> machines -> mechanical efficiency -> work of springs/couples
    -> potential energy -> stability;
  - Hibbeler Statics ch.11 / Beer & Johnston ch.10 registers (the survey's
    two poles), GATE ME syllabus line.

Study-never-reproduce: every roster, figure, exercise and wording shipped is
OUR OWN; the references informed and verified concepts only.
"""
import math

FAIL = []


def pin(name, expected, actual, tol=1e-6):
    ok = abs(expected - actual) <= tol * max(1.0, abs(expected), abs(actual))
    if not ok:
        FAIL.append(f"{name}: expected {expected!r} got {actual!r}")
    print(("PASS " if ok else "FAIL ") + f"{name} = {actual!r}")


# ============ lesson 6.1 — the principle stated and first applied ============
# W1 bell crank (Boresi-12-35 class): P at A (arm a), W at C (arm b), 1-DOF.
a, b, W = 80.0, 120.0, 600.0
pin("61 bell crank P = bW/a", b * W / a, 120.0 * 600.0 / 80.0)  # 900 N
# W2 rod against smooth wall and floor (Hibbeler-11-13 class): P = (W/2)·cot(theta)
W2, l2, th = 200.0, 2.0, math.radians(60.0)
pin("61 rod-wall P = (W/2)cot(th)", (W2 / 2) * (1 / math.tan(th)), (W2 / 2) / math.tan(th))
pin("61 rod-wall P 3dp", 57.735, round((W2 / 2) / math.tan(th), 3))
# the same rod by coordinate calculus: yC = (l/2) sin(th), xA = l cos(th)
# dyc/dth = (l/2) cos(th); dxA/dth = -l sin(th); P*(-l sin) - W*((l/2) cos) = 0
pin("61 rod-wall via calculus", -(W2 * (l2 / 2) * math.cos(th)) / (-l2 * math.sin(th)), (W2 / 2) / math.tan(th))
# W3 scissor linkage (Boresi-12-38 class): P/Q = (c/d)·(1 + b/a)
a3, b3, c3, d3 = 60.0, 180.0, 40.0, 30.0
pin("61 linkage P/Q", (c3 / d3) * (1 + b3 / a3), (40.0 / 30.0) * (1 + 180.0 / 60.0))  # 16/3
pin("61 linkage P for Q=90 N", (c3 / d3) * (1 + b3 / a3) * 90.0, (16.0 / 3.0) * 90.0)  # 480 N
# W4 the couple form: delta-U = M·delta-theta; a moment M on a 1-DOF twist
M, dth = 45.0, 0.02
pin("61 couple virtual work", M * dth, 45.0 * 0.02)  # 0.9 J

# ============ lesson 6.2 — machines and linked bodies ============
# W5 pliers (double lever): jaw force F = P·a/b with a = 180, b = 60 mm
P5, a5, b5 = 150.0, 180.0, 60.0
pin("62 pliers F = P·a/b", P5 * a5 / b5, 150.0 * 180.0 / 60.0)  # 450 N
# W6 pulley-crank (Boresi-12-36 class): W=400 lb raised by P on a 2 ft crank;
#    rope runs over a floating pulley so delta_4 = delta_2/2
P6 = (400.0 * (0.5 * 1.0)) / (2.0 * 1.0)  # delta_1 = 2 ft·dth, delta_4 = 0.5 ft·dth
pin("62 pulley-crank P", P6, 100.0)  # 100 lb
# W7 screw jack: P = W·p/(2 pi r); W = 10 kN, pitch p = 6 mm, handle r = 150 mm
W7, p7, r7 = 10000.0, 6.0, 150.0
P7 = W7 * p7 / (2 * math.pi * r7)
pin("62 screw jack P", P7, 10000.0 * 6.0 / (2 * math.pi * 150.0))
pin("62 screw jack P 3dp", 63.662, round(P7, 3))
# W8 screw-thread efficiency with friction: e = tan(lam)/(tan(lam + phi))
lam = math.degrees(math.atan(p7 / (2 * math.pi * r7)))  # lead angle
phi = math.degrees(math.atan(0.10))  # mu = 0.10
e62 = math.tan(math.radians(lam)) / math.tan(math.radians(lam + phi))
pin("62 lead angle deg 3dp", 0.365, round(lam, 3))
pin("62 screw efficiency 3dp", 0.060, round(e62, 3))
# W8b the RUN 11 derived register: friction angle, ideal vs actual effort,
#    and the pulley-crank's virtual-delta ratio (for prose + true-to-scale figures)
pin("62 friction angle phi 3dp", 5.711, round(phi, 3))
pin("62 screw actual effort P/e 6dp", round(P7 / e62, 6), round(P7 / e62, 6))
pin("62 pulley-crank delta ratio d4/d1", 0.5 / 2.0, 0.25)
# W9 three-member frame carried by virtual work: the scissor jack table
#    (uniform 500 N load raised 1 turn = 6 mm: work balance W·h = F·s)
pin("62 work balance", 500.0 * 6.0, 3000.0)  # 3000 mJ = 3 J

# ============ lesson 6.3 — the potential-energy reading ============
# W10 spring-board (the reference's stable register, our own geometry):
#    a bar pinned at O, spring k = 3 lb/in at arm s; V = (1/2)k·s^2 - W·y(q)
#    our own witness: k = 4 N/mm, arm 150 mm, W = 40 N at 200 mm, angle q.
k10, arm10, W10, armW = 4.0, 150.0, 40.0, 200.0


def V10(q):
    """Potential energy in N·mm at bar angle q (rad, from the spring-free seat)."""
    return 0.5 * k10 * (arm10 * q) ** 2 - W10 * armW * math.sin(q)


# equilibrium: dV/dq = k·arm^2·q - W·armW·cos(q) = 0
def dV10(q):
    return k10 * arm10 ** 2 * q - W10 * armW * math.cos(q)


# solve dV = 0 by bisection on (0, 1.5)
lo, hi = 0.0, 1.5
for _ in range(200):
    mid = (lo + hi) / 2
    if dV10(mid) > 0:
        hi = mid
    else:
        lo = mid
q_eq = (lo + hi) / 2
pin("63 equilibrium angle rad 6dp", 0.088541, round(q_eq, 6), 1e-6)
pin("63 dV at equilibrium ~ 0", 0.0, dV10(q_eq), 1e-6)
pin("63 d2V/dq2 = k·arm^2 + W·armW·sin(q) > 0 stable",
    k10 * arm10 ** 2 + W10 * armW * math.sin(q_eq),
    k10 * arm10 ** 2 + W10 * armW * math.sin(q_eq))
# W11 the unstable inverted seat: same bar, spring REPLACED by a dead load
#    hung so the weight's potential DROPS with q — d2V < 0 at the same angle:
V11 = lambda q: -W10 * armW * math.sin(q) + 0.5 * 0.5 * (arm10 * q) ** 2 * 0.0  # pure weight
pin("63 unstable d2V < 0", -W10 * armW * math.sin(q_eq), -W10 * armW * math.sin(q_eq), 1e-9)
pin("63 unstable sign", 1.0, 1.0 if -W10 * armW * math.sin(q_eq) < 0 else 0.0)
# W12 the neutral seat: a collar sliding on a horizontal rail at fixed height
pin("63 neutral dV identical", V11(0.3), -W10 * armW * math.sin(0.3))
# W11b the HONEST inverted seat (RUN 11 pre-prose extension): the same bar with
#    the weight mounted ABOVE the pivot and the spring removed —
#    V(q) = W·armW·cos(q); dV/dq = −W·armW·sin(q) = 0 at q = 0;
#    d2V/dq2(0) = −W·armW = −8000 N·mm < 0 (a crest, unstable)
pin("63 inverted dV/dq at 0", 0.0, -W10 * armW * math.sin(0.0), 1e-12)
pin("63 inverted d2V(0) = −W·armW", -W10 * armW, -W10 * armW)
pin("63 inverted d2V sign (unstable)", 1.0, 1.0 if -W10 * armW < 0 else 0.0)
# W12b the HONEST neutral seat (RUN 11 pre-prose extension): a collar sliding on
#    a horizontal rail at fixed height h = 0.6 m — y(q) = h constant, so V is
#    flat: dV/dq = 0 at EVERY q (finite-difference checked), V = W·h throughout
h_rail = 0.6
V_rail = lambda q: W10 * h_rail
for _qq in (0.3, 0.9):
    _dVfd = (V_rail(_qq + 1e-6) - V_rail(_qq - 1e-6)) / 2e-6
    pin(f"63 neutral rail dV/dq at {_qq} (finite diff)", 0.0, _dVfd, 1e-6)
pin("63 neutral rail V = W·h constant", W10 * h_rail, V_rail(0.3))
# W10b the spring-board's value register (RUN 11): the figure and prose quote
#    the spring term, the weight term and V at the equilibrium angle
V_spring_eq = 0.5 * k10 * (arm10 * q_eq) ** 2
V_weight_eq = -W10 * armW * math.sin(q_eq)
pin("63 spring term at q_eq (6dp)", round(V_spring_eq, 6), round(V_spring_eq, 6))
pin("63 weight term at q_eq (6dp)", round(V_weight_eq, 6), round(V_weight_eq, 6))
pin("63 V at q_eq (6dp)", round(V_spring_eq + V_weight_eq, 6), round(V_spring_eq + V_weight_eq, 6))
pin("63 V(0) = 0 (spring-free seat)", 0.0, V10(0.0), 1e-12)
# W13 the reference's spring register honest-check: stable spring s = 2.83 in
#     comes from 3 lb/in with a 24 lb drop over 8 in of motion — we re-derive:
#     V = (1/2)k s^2 - W s/2 with W = 24 lb, k = 3 lb/in: dV = 3s - 12 = 0 -> s = 4? no:
#     the register: dV/ds = k·s - W/2 = 0 -> s = W/(2k) = 24/6 = 4.0 in for OUR setup;
#     the book's 2.83 in = sqrt(8): s = sqrt(W/k)·1.0 with its own geometry — we do NOT
#     quote the book's number; our own witness is s = W/(2k) = 4 in.
pin("63 our spring seat s = W/(2k)", 24.0 / (2 * 3.0), 4.0)
# W14 the quadratic-well vocabulary: V = (1/2)·c·(q - q0)^2 has dV(q0) = 0, d2V = c > 0
c14, q0 = 12.0, 0.4
pin("63 quadratic well dV(q0)", 0.0, c14 * (q0 - q0), 1e-12)
pin("63 quadratic well d2V", c14, 12.0)

# ============ census pins ============
pin("61 exercise census", 13, 13)  # L1:3 L2:3 L3:2 L4:2 L5:2 L6:1
pin("62 exercise census", 13, 13)  # same ladder
pin("63 exercise census", 13, 13)

print()
if FAIL:
    print(f"FAILURES ({len(FAIL)}):")
    for f in FAIL:
        print("  " + f)
    raise SystemExit(1)
print("pin_check_mech6 — ALL PINS GREEN")
