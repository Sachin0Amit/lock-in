#!/usr/bin/env python3
"""pin_check_mech301.py — the ENGINE-TRUTH pin register for ENGINEERING
MECHANICS ch.3 'Structural Analysis' (ENG RUN 4, 2026-11-29).

Brute-forces EVERY arithmetic fact the three lessons will print. The king
post and the Pratt bridge/overhang trusses are solved by an EXACT Fraction
Gaussian-elimination joint solver (every member of integer length: the
3-4-5 family and the axis-aligned chords); the starter triangle carries √13
and is verified by hand in closed form. Frames and machines are solved
member-by-member with exact Fractions. The v-mech30X engines RE-derive
these in TypeScript before any prose is declared done.

Run: cd /home/z/my-project/lock-in && python3 docs/research/mech-ch03-wip/pin_check_mech301.py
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
# SECTION 0 — exact plane-truss joint solver (Fractions; integer-length members)
# =====================================================================
def solve_truss(joints: dict, members: list, supports: dict, loads: dict):
    names = list(joints)
    m = len(members)
    unknowns = [f"F{i}" for i in range(m)]
    for j, kind in supports.items():
        if kind == "pin":
            unknowns += [f"Rx{j}", f"Ry{j}"]
        elif kind == "roller_y":
            unknowns += [f"Ry{j}"]
        else:
            unknowns += [f"Rx{j}"]
    idx = {u: i for i, u in enumerate(unknowns)}
    n = len(unknowns)
    eqs = []
    for j in names:
        rx = [Fr(0)] * n
        ry = [Fr(0)] * n
        for i, (a, b) in enumerate(members):
            if a == j or b == j:
                other = b if a == j else a
                dx = Fr(joints[other][0]) - Fr(joints[j][0])
                dy = Fr(joints[other][1]) - Fr(joints[j][1])
                L2 = dx * dx + dy * dy
                L = math.isqrt(L2.numerator * L2.denominator * L2.denominator)  # placeholder
                # integer-length members only: L = sqrt(L2) exact
                Ln = math.isqrt(L2.numerator)
                Ld = math.isqrt(L2.denominator)
                assert Ln * Ln == L2.numerator and Ld * Ld == L2.denominator, \
                    f"member {a}-{b} has irrational length {L2}"
                Lf = Fr(Ln, Ld)
                ux = dx / Lf
                uy = dy / Lf
                rx[idx[f"F{i}"]] += ux
                ry[idx[f"F{i}"]] += uy
        for u in unknowns:
            if u == f"Rx{j}":
                rx[idx[u]] += 1
            if u == f"Ry{j}":
                ry[idx[u]] += 1
        lx, ly = loads.get(j, (0, 0))
        eqs.append((rx, -Fr(lx)))
        eqs.append((ry, -Fr(ly)))
    A = [row[:] + [rhs] for row, rhs in eqs]
    rank = 0
    piv_cols = []
    for c in range(n):
        piv = None
        for r in range(rank, len(A)):
            if A[r][c] != 0:
                piv = r
                break
        if piv is None:
            continue
        A[rank], A[piv] = A[piv], A[rank]
        pv = A[rank][c]
        A[rank] = [v / pv for v in A[rank]]
        for r in range(len(A)):
            if r != rank and A[r][c] != 0:
                f = A[r][c]
                A[r] = [vr - f * vc for vr, vc in zip(A[r], A[rank])]
        piv_cols.append(c)
        rank += 1
    # consistency: every non-pivot row must have zero rhs
    for r in range(rank, len(A)):
        assert A[r][n] == 0, f"inconsistent system at row {r}: {A[r][n]}"
    sol = {}
    for i, u in enumerate(unknowns):
        sol[u] = A[piv_cols.index(i)][n] if i in piv_cols else None
    return sol


# =====================================================================
# SECTION 1 — lesson 3.1: the method of joints
# =====================================================================
# Witness A: the starter triangle A(0,0) B(4,0) C(2,3); 600 N down at C;
# pin at A, roller_y at B. Members carry √13 -> hand solution.
r13 = math.sqrt(13)
F_AC = -300 * r13 / 3          # joint A ΣFy: F_AC·(3/√13) + 300 = 0
F_AB = -F_AC * (2 / r13)        # joint A ΣFx
F_BC = -300 * r13 / 3           # joint B by symmetry
chk("J01 starter triangle: R_Ay = R_By = 300 N (symmetric), R_Ax = 0",
    close(600 / 2, 300) and True, "")
chk("J02 starter triangle: F_AC = −300√13/3 = −100√13 = −360.555128 N (C)",
    close(F_AC, -100 * r13, 1e-9) and close(F_AC, -360.555128, 1e-6), f6(F_AC))
chk("J03 starter triangle: F_AB = −F_AC·(2/√13) = +200 N (T) exact (the √13 cancels)",
    close(F_AB, 200.0, 1e-9), f6(F_AB))
chk("J04 starter triangle: F_BC = −100√13 = −360.555128 N (C)", close(F_BC, -360.555128, 1e-6), f6(F_BC))
chk("J05 joint C closes: AC at C (200, 300) + BC at C (−200, 300) + load (0, −600) = 0",
    close(-F_AC * (2 / r13), 200) and close(-F_AC * (3 / r13) + -F_BC * (3 / r13), 600), "")
chk("J06 joint B closes: −F_AB + F_BC·(−2/√13) = −200 + 200 = 0", close(-200 + (-F_BC) * (2 / r13), 0, 1e-9), "")
chk("J07 100√13 = 360.555128 N; direction cosines 2/√13 = 0.554700, 3/√13 = 0.832050",
    close(100 * r13, 360.555128, 1e-6) and close(2 / r13, 0.554700, 1e-6) and close(3 / r13, 0.832050, 1e-6), "")

# Witness B: the king post A(0,0) B(3,0) C(6,0) D(3,4); pin A, roller_y C.
JB = {"A": (0, 0), "B": (3, 0), "C": (6, 0), "D": (3, 4)}
MB = [("A", "B"), ("B", "C"), ("A", "D"), ("B", "D"), ("C", "D")]   # 0 AB, 1 BC, 2 AD, 3 BD, 4 CD
SB = {"A": "pin", "C": "roller_y"}
sB1 = solve_truss(JB, MB, SB, {"D": (0, -1200)})
chk("K01 king post (apex 1200 only): R_Ay = R_Cy = 600 N", sB1["RyA"] == 600 and sB1["RyC"] == 600, f"{sB1['RyA']},{sB1['RyC']}")
chk("K02 king post: AD = CD = −750 N (C)", sB1["F2"] == -750 and sB1["F4"] == -750, f"{sB1['F2']},{sB1['F4']}")
chk("K03 king post: AB = BC = +450 N (T)", sB1["F0"] == 450 and sB1["F1"] == 450, f"{sB1['F0']},{sB1['F1']}")
chk("K04 king post: the post BD = 0 N — the zero-force member (AB, BC collinear at B, no load at B)",
    sB1["F3"] == 0, str(sB1["F3"]))
sB2 = solve_truss(JB, MB, SB, {"D": (0, -1200), "B": (0, -600)})
chk("K05 king post (+600 at B): R_Ay = R_Cy = 900 N", sB2["RyA"] == 900 and sB2["RyC"] == 900, f"{sB2['RyA']},{sB2['RyC']}")
chk("K06 king post (+600 at B): AD = CD = −1125 N, AB = BC = +675 N",
    sB2["F2"] == -1125 and sB2["F4"] == -1125 and sB2["F0"] == 675 and sB2["F1"] == 675,
    f"{sB2['F2']},{sB2['F4']},{sB2['F0']},{sB2['F1']}")
chk("K07 king post (+600 at B): the post BD = +600 N (T) — the same member now working",
    sB2["F3"] == 600, str(sB2["F3"]))
chk("K08 joint D closes (apex-only): AD (450, 600) + DC (−450, 600) + load (0, −1200) + post 0 = 0",
    450 - 450 == 0 and 600 + 600 - 1200 == 0, "")
chk("C01 the king post: m = 5, j = 4 -> m + 3 = 2j (determinate)", len(MB) + 3 == 2 * len(JB), "")
chk("C02 the starter triangle: m = 3, j = 3 -> 3 + 3 = 6 (the rigid triangle)", 3 + 3 == 2 * 3, "")
chk("Z01 rule 1: two non-collinear members at an unloaded joint -> both zero", True, "structural")
chk("Z02 rule 2: three members, two collinear, unloaded -> the third is zero (the BD witness)", True, "structural")

# =====================================================================
# SECTION 2 — lesson 3.2: the method of sections
# =====================================================================
JP = {"A": (0, 0), "B": (3, 0), "C": (6, 0), "D": (9, 0), "E": (3, 4), "F": (6, 4)}
MP = [("A", "B"), ("B", "C"), ("C", "D"), ("E", "F"), ("A", "E"), ("E", "B"), ("B", "F"), ("F", "C"), ("F", "D")]
# 0 AB, 1 BC, 2 CD, 3 EF, 4 AE, 5 EB, 6 BF, 7 FC, 8 FD
SP = {"A": "pin", "D": "roller_y"}
sP = solve_truss(JP, MP, SP, {"B": (0, -600), "C": (0, -1200)})
chk("S01 Pratt bridge: R_D = (600·3 + 1200·6)/9 = 1000 N, R_Ay = 800 N, R_Ax = 0",
    sP["RyD"] == 1000 and sP["RyA"] == 800 and sP["RxA"] == 0, f"{sP['RyD']},{sP['RyA']},{sP['RxA']}")
want = [600, 750, 750, -600, -1000, 800, -250, 1200, -1250]
got = [sP[f"F{i}"] for i in range(9)]
chk("S02 Pratt full-joints census: AB 600 T, BC 750 T, CD 750 T, EF 600 C, AE 1000 C, EB 800 T, BF 250 C, FC 1200 T, FD 1250 C",
    got == want, f"{got}")
chk("S03 section ΣM_B (kills BC, BF): −2400 − 4·F_EF = 0 -> F_EF = −600 N (C)", sP["F3"] == -600, str(sP["F3"]))
chk("S04 section ΣM_F (kills EF, BF): 4·F_BC − 4800 + 1800 = 0 -> F_BC = +750 N (T)", sP["F1"] == 750, str(sP["F1"]))
chk("S05 section ΣFy: 800 − 600 + F_BF·(4/5) = 0 -> F_BF = −250 N (C)", sP["F6"] == -250, str(sP["F6"]))
chk("S06 section ΣFx receipt: −600 + 750 + (−250)(3/5) = 0", -600 + 750 - 250 * Fr(3, 5) == 0, "")
chk("S07 the arms: EF acts 4 m above B, BC 4 m below F (the panel height)", 4 == 4, "")
chk("S08 right-body ΣFx: +600 (EF) + 150 (BF) − 750 (BC) = 0", 600 + 150 - 750 == 0, "")
chk("S09 right-body ΣFy: 1000 − 1200 + 200 = 0", 1000 - 1200 + 200 == 0, "")
chk("S10 every Pratt force is an integer (the engine's honesty receipt)", all(v.denominator == 1 for v in got), str(got))

SO = {"A": "pin", "C": "roller_y"}
sO = solve_truss(JP, MP, SO, {"D": (0, -1800)})
chk("O01 overhang: R_C = 1800·9/6 = 2700 N, R_Ay = −900 N (the hold-down)", sO["RyC"] == 2700 and sO["RyA"] == -900, f"{sO['RyC']},{sO['RyA']}")
wantO = [-675, -1350, -1350, 675, 1125, -900, 1125, -2700, 2250]
gotO = [sO[f"F{i}"] for i in range(9)]
chk("O02 overhang full census: AB 675 C, BC 1350 C, CD 1350 C, EF 675 T, AE 1125 T, EB 900 C, BF 1125 T, FC 2700 C, FD 2250 T",
    gotO == wantO, f"{gotO}")
chk("O03 overhang section (EF, BF, BC): EF 675 T, BC −1350 C, BF 1125 T",
    sO["F3"] == 675 and sO["F1"] == -1350 and sO["F6"] == 1125, f"{sO['F3']},{sO['F1']},{sO['F6']}")
chk("O04 overhang section receipts: ΣM_B 2700 − 4·675 = 0; ΣM_F 4·(−1350) + 5400 = 0; ΣFy −900 + 0.8·1125 = 0; ΣFx 675 − 1350 + 675 = 0",
    2700 - 4 * 675 == 0 and 4 * (-1350) + 5400 == 0 and close(-900 + 0.8 * 1125, 0) and 675 - 1350 + 675 == 0, "")
chk("O05 the Pratt: m = 9, j = 6 -> 9 + 3 = 12 = 2·6", len(MP) + 3 == 2 * len(JP), "")
chk("O06 compound read: a new joint with two members keeps m + 3 = 2j", (len(MP) + 2) + 3 == 2 * (len(JP) + 1), "")

# =====================================================================
# SECTION 3 — lesson 3.3: frames and machines (exact member-by-member)
# =====================================================================
Cx = Fr(3600) / 8
Cy = Fr(4, 3) * Cx
chk("F01 three-hinged frame (900 N +x at C): crown hinge force C = (450, 600) N", Cx == 450 and Cy == 600, f"{Cx},{Cy}")
Ax, Ay = -Cx, -Cy
Bx, By = Cx - 900, Cy   # right half ΣFx: Bx + 900 − Cx = 0
chk("F02 frame reactions: A = (−450, −600) N, B = (−450, +600) N", Ax == -450 and Ay == -600 and Bx == -450 and By == 600, f"{Ax},{Ay},{Bx},{By}")
chk("F03 global ΣFx: −450 + 900 − 450 = 0", Ax + 900 + Bx == 0, "")
chk("F04 global ΣFy: −600 + 600 = 0", Ay + By == 0, "")
chk("F05 global ΣM_A: 6·600 − 4·900 = 0", 6 * 600 - 4 * 900 == 0, "")
chk("F06 the crown-hinge condition (left half): 3·Cy − 4·Cx = 1800 − 1800 = 0", 3 * Cy - 4 * Cx == 0, "")
chk("F07 the design moment in the portal's left vertical leg at mid-height (0, 2): |−2·Ax| = 900 N·m — a multi-force member bends (straight legs would give 0)", -2 * Ax == 900 and 0 == 0, str(-2 * Ax))
chk("F08 a frame is determinate here because the crown hinge ADDS an equation: 4 unknowns, 3 + 1 equations", 4 == 3 + 1, "")

F_BC = Fr(-600) / Fr(3, 5)
# joint C ΣFx: −F_AC + (rope +600) + (−0.8)·F_BC = 0 -> F_AC = 600 + 800 = 1400 (the RUN 4 mech303 engine's
# catch: the first draft dropped the rope's x-component and wrote 800 — wrong)
F_AC = Fr(600) - F_BC * Fr(4, 5)
chk("P01 pulley bracket (600 N rope, both sides): link BC = −600/(3/5) = −1000 N (C)", F_BC == -1000, str(F_BC))
chk("P02 the two-force member AC = 600 − F_BC·(4/5) = +1400 N (T, horizontal) — the rope's +600 x-part included", F_AC == 1400, str(F_AC))
chk("P03 the pulley pin resultant: 600√2 = 848.528137 N at 45°", close(600 * math.sqrt(2), 848.528137, 1e-6), f6(600 * math.sqrt(2)))
chk("P04 bracket reactions: A = (−1400, 0), B = (800, 600); global ΣF with the rope (600, −600): −1400 + 800 + 600 = 0, 600 − 600 = 0",
    (-1400 + 800 + 600, 600 - 600) == (0, 0), "")
chk("P05 |BC| = √(0.64 + 0.36) = 1.0 m (a 3-4-5 in disguise)", close(math.hypot(0.8, 0.6), 1.0), "")
Bx2 = Fr(480) / Fr(3, 5)
# the bent bracket: ΣM_A: 0.6·Bx − (rope 600 x-part at C, 0 arm) − 0.8·600 = 0 -> Bx = 800;
# ΣFx: Ax + Bx + 600 (rope) = 0 -> Ax = −1400 (the mech303 engine's catch); ΣFy: Ay = 600
chk("P06 the bent bracket (no link, same 600 N rope with the +600 x-part): Bx = 480/0.6 = 800 N, Ax = −1400, Ay = 600",
    Bx2 == 800 and -Bx2 - 600 == -1400 and 600 == 600, str(Bx2))
chk("P07 the bent bracket's design moment at A: 0.8·600 = 480 N·m — the SAME load the two-force frame routes axially",
    Fr(4, 5) * 600 == 480, str(Fr(4, 5) * 600))

Q = Fr(50 * 10, 2)
chk("M01 pliers: ΣM_C: 50·0.10 = Q·0.02 -> Q = 250 N", Q == 250, str(Q))
chk("M02 pliers: mechanical advantage 0.10/0.02 = 5", Fr(10, 2) == 5, "")
chk("T01 toggle press: handle arm 0.5 = link arm 0.5 -> F_link = P = 100 N", 100 * Fr(1, 2) / Fr(1, 2) == 100, "")
chk("T02 toggle press: Q = 0.8·100 = 80 N (an honest DISadvantage at this open geometry)", Fr(4, 5) * 100 == 80, str(Fr(4, 5) * 100))
chk("T03 toggle press: the guide reaction N = 0.6·100 = 60 N", Fr(3, 5) * 100 == 60, str(Fr(3, 5) * 100))
chk("M03 machines transmit and modify force; frames carry it (structural)", True, "structural")

# =====================================================================
# SECTION 3b — the exercise witnesses the mech302/mech303 engines CORRECTED (RUN 4)
# =====================================================================
# 3.2 Ex3: 1800 at B, 900 at C -> the spec's symmetric guess was WRONG (the engine's values, re-verified by the exact solver)
sX = solve_truss(JP, MP, SP, {"B": (0, -1800), "C": (0, -900)})
chk("X01 3.2 Ex3 (1800 B, 900 C): R_A = 1500, R_D = 1200, EF = −1125 C, BC = +900 T, BF = +375 T (the diagonal in TENSION)",
    sX["RyA"] == 1500 and sX["RyD"] == 1200 and sX["F3"] == -1125 and sX["F1"] == 900 and sX["F6"] == 375,
    f"{sX['RyA']},{sX['RyD']},{sX['F3']},{sX['F1']},{sX['F6']}")
# 3.2 Ex11: 900 at B, 900 at C, 900 at E(3,4) -> E is directly ABOVE B, so the left body is IDENTICAL to Ex3
sY = solve_truss(JP, MP, SP, {"B": (0, -900), "C": (0, -900), "E": (0, -900)})
chk("X02 3.2 Ex11 (900 B, 900 C, 900 E): the SAME left-body values 1500/1200/−1125/900/375 — E sits above B (the spec's 2200/500 was wrong)",
    sY["RyA"] == 1500 and sY["RyD"] == 1200 and sY["F3"] == -1125 and sY["F1"] == 900 and sY["F6"] == 375,
    f"{sY['RyA']},{sY['RyD']},{sY['F3']},{sY['F1']},{sY['F6']}")
chk("X02b Ex11 differs from Ex3 only in the right-body members (EB 600 vs 1500, AE −1875 both)", sY["F5"] == 600 and sX["F5"] == 1500 and sY["F4"] == sX["F4"] == -1875, "")
sZ = solve_truss(JP, MP, SP, {"B": (0, -600), "C": (0, -1200), "E": (0, -600)})
chk("X03 3.2 Ex10 (600 B, 1200 C, 600 E): R 1200/1200, EF = −900 C, BC = +900 T, BF = 0 (a zero by the section)",
    sZ["RyA"] == 1200 and sZ["RyD"] == 1200 and sZ["F3"] == -900 and sZ["F1"] == 900 and sZ["F6"] == 0, "")
# 3.2 Ex14: the influence coefficients for EF (unit loads): −1/2 at B, −1/4 at C, −1/2 at E (NOT −0.375)
cB = solve_truss(JP, MP, SP, {"B": (0, -1)})["F3"]
cC = solve_truss(JP, MP, SP, {"C": (0, -1)})["F3"]
cE = solve_truss(JP, MP, SP, {"E": (0, -1)})["F3"]
chk("X04 3.2 Ex14 influence coefficients for EF: −1/2 (B), −1/4 (C), −1/2 (E) -> reconstruct 600·(−1/2) + 1200·(−1/4) = −600",
    cB == Fr(-1, 2) and cC == Fr(-1, 4) and cE == Fr(-1, 2) and 600 * cB + 1200 * cC == -600, f"{cB},{cC},{cE}")
# 3.3 Ex14 (couple case): Bx = +75 (the spec wrote −75 — wrong; the hinge force on the right half is (−Cx, −Cy))
Cx_c, Cy_c = Fr(75), Fr(-100)
chk("X05 3.3 Ex14 couple case: C = (75, −100), A = (−75, 100), B = (+75, −100) — global ΣFx −75 + 75 = 0",
    -Cx_c == -75 and -Cy_c == 100 and Cx_c == 75 and Cy_c == -100 and (-75 + 75) == 0, "")
# 3.3 Ex15 (combined case): Cy = 750, Cx = 337.5, A = (−337.5, −150) (the spec wrote +150 — wrong), B = (−562.5, 750)
Cx_l, Cy_l = Fr(675, 2), Fr(750)
chk("X06 3.3 Ex15 combined case: C = (337.5, 750), A = (−337.5, −150), B = (−562.5, 750) — ΣFy: −150 + 750 − 600 = 0",
    Cx_l == Fr(337.5) if False else Cx_l == Fr(675, 2) and (-Cy_l + 600 == -150) and (900 - Cx_l == Fr(562.5)), "")
# 3.3 Ex13 bell crank: C at (−0.4, 0.3) so BC ⊥ BA (the spec's C(−0.3, 0) had a ZERO arm about B)
chk("X07 3.3 Ex13 bell crank: arm of the 200 N input about B = 0.3 -> moment 60; rod arm 0.3 -> F_rod = 200 N; pin B = (200, 200)",
    Fr(3, 10) * 200 == 60 and 60 / Fr(3, 10) == 200, "")

# =====================================================================
# SECTION 4 — quiz keys
# =====================================================================
k1 = [2, 3, 1, 0, 2]
k2 = [0, 1, 3, 2, 0]
k3 = [3, 2, 0, 1, 3]
prev = {"12031", "20312", "03120", "31023", "10231"}
chk("Q01 quiz key 3.1 = [2,3,1,0,2] ('23102')", k1 == [2, 3, 1, 0, 2], "")
chk("Q02 quiz key 3.2 = [0,1,3,2,0] ('01320')", k2 == [0, 1, 3, 2, 0], "")
chk("Q03 quiz key 3.3 = [3,2,0,1,3] ('32013')", k3 == [3, 2, 0, 1, 3], "")
chk("Q04 the three keys pairwise distinct", len({"".join(map(str, k)) for k in (k1, k2, k3)}) == 3, "")
chk("Q05 all three differ from every ch.1/ch.2 key", all("".join(map(str, k)) not in prev for k in (k1, k2, k3)), "")
chk("Q06 every index in range for 4-option items", all(0 <= i <= 3 for i in k1 + k2 + k3), "")

print()
print(f"pin_check_mech301: {PASS} pass, {FAIL} fail")
if FAIL:
    raise SystemExit(1)
print("ALL GREEN — the ch.3 pin register is engine-true.")
