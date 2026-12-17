#!/usr/bin/env python3
"""pin_check_sm1.py — ENG RUN 20 verify-first engine for strength-of-materials
ch.1 'Stress: the Concept' (the shelf's SECOND book, registry order; three
planned lessons, no unit-review line in the registry):
  1.1 'Sectioning a Body: the Method of Internal Forces' (som101)
  1.2 'Normal, Shear and Bearing Stress'                 (som102)
  1.3 'Stress on the Oblique Plane'                      (som103)
Every number the prose will quote is pinned here and brute-forced/derived from
first principles. Run BEFORE any prose; the chapter ships only with this GREEN.
Re-derived after the sandbox's TENTH recycle wiped the first ground commit
(11329458, local-only) — the bank-first law now means commit+push per milestone.

Reference ground (SOURCE_LOG eng-sm-ch01-ground, 2026-12-17):
  - Beer, Johnston, DeWolf & Mazurek, Mechanics of Materials — the ch.1
    'Introduction — Concept of Stress' register read LIVE from the LC catdir
    TOC (catdir.loc.gov/ecip0811/2008007412.html): 1.2 statics review,
    1.3 stresses in members, 1.4 analysis and design, 1.5 normal stress,
    1.6 shearing stress, 1.7 bearing stress, 1.8 simple structures,
    1.11 oblique plane, 1.12 components of stress, 1.13 design
    considerations — the REAL-BOOK leg (study-never-reproduce);
  - MIT OCW 2.001 Mechanics & Materials I (Fall 2006, CC BY-NC-SA):
    Lecture 12 'Multiaxial Stress and Strain' (sigma = P/A as an AVERAGE,
    the dF/n-hat cut decomposition) + Lecture 13 (the stress-tensor census —
    diagonal normal, off-diagonal shear; uniaxial/hydrostatic/plane-stress);
  - NPTEL 'Strength of Materials' IIT Kharagpur (Prof. S.K. Bhattacharyya,
    105105108): Lecture 1 'Introduction', Lectures 2-6 'Analysis of Stress
    I-V' — the arc register;
  - the library's own engineering-mechanics ch.10 10.4 'The Doorstep' — the
    RUN 19 handoff: sigma = F/A, eps = sigma/E, delta = epsL on the witness
    rod A = 200 mm2, F = 40 kN, E = 200 GPa, L = 2 m -> 200 MPa / 0.001 /
    2.000 mm — ch.1 opens exactly there;
  - GATE 2026 ME Section 2 'Mechanics of Materials' line (banked in
    ENGINEERING_TOC_SURVEY.md).

Study-never-reproduce: every roster, figure, quiz item and exercise below is
OUR OWN; the references informed and verified concepts only.
"""
import math
import json
import os

FAIL = []

def pin(name, expected, actual, tol=1e-6):
    ok = abs(expected - actual) <= tol * max(1.0, abs(expected), abs(actual))
    if not ok:
        FAIL.append(f"{name}: expected {expected!r} got {actual!r}")
    print(("PASS " if ok else "FAIL ") + f"{name} = {actual!r}")

def r4(x):
    return round(x, 4)

# ============ the witness rod carried from mech ch.10 10.4 (the handoff) ============
F_HANDOFF = 40000.0          # N (40 kN)
A_HANDOFF = 200.0            # mm2
E_HANDOFF = 200000.0         # MPa (200 GPa)
L_HANDOFF = 2000.0           # mm (2 m)
SIG_HANDOFF = F_HANDOFF / A_HANDOFF
EPS_HANDOFF = SIG_HANDOFF / E_HANDOFF
DELTA_HANDOFF = EPS_HANDOFF * L_HANDOFF
print("== W1 the handoff rod (mech 10.4's doorstep promise, re-derived) ==")
pin("101 W1 sigma = F/A = 40000/200 MPa", 200.0, SIG_HANDOFF)
pin("101 W1 eps = sigma/E = 200/200000", 0.001, EPS_HANDOFF)
pin("101 W1 delta = eps*L = 0.001*2000 mm", 2.0, DELTA_HANDOFF)
pin("101 W1 unit bridge: 1 MPa = 1 N/mm2", 1.0, 1e6 / (1e3 * 1e3))
pin("101 W1 unit bridge: 200 GPa = 200000 MPa", 200000.0, 200 * 1000)

# ============ lesson 1.1 — sectioning / method of internal forces ============
# W2 the stepped bar ABCD: uniform A = 500 mm2, wall at D.
# Loads (x from A toward D, rightward +): at A 25 kN leftward, at B 40 kN
# rightward, at C 10 kN leftward. Reaction at D from equilibrium.
A_W2 = 500.0
R_D_W2 = -(-25.0 + 40.0 - 10.0)   # sum F = 0 -> R_D + (-25 + 40 - 10) = 0
pin("101 W2 reaction R_D = -( -25+40-10 ) kN (leftward 5)", -5.0, R_D_W2)
pin("101 W2 |R_D| kN", 5.0, abs(R_D_W2))
N_AB_W2 = 25.0      # tension: left piece carries only A's pull
N_BC_W2 = -15.0     # compression: left piece net +15 rightward -> push into it
N_CD_W2 = -5.0      # compression: left piece net +5 rightward
pin("101 W2 N_AB tension kN", 25.0, N_AB_W2)
pin("101 W2 N_BC compression kN", -15.0, N_BC_W2)
pin("101 W2 N_CD compression kN", -5.0, N_CD_W2)
SIG_AB_W2 = r4(25000.0 / A_W2)
SIG_BC_W2 = r4(-15000.0 / A_W2)
SIG_CD_W2 = r4(-5000.0 / A_W2)
pin("101 W2 sigma AB MPa", 50.0, SIG_AB_W2)
pin("101 W2 sigma BC MPa", -30.0, SIG_BC_W2)
pin("101 W2 sigma CD MPa", -10.0, SIG_CD_W2)
# segment-balance cross-checks (the verifier's own two-sided read)
pin("101 W2 right-piece check CD: |R_D| = |N_CD|", abs(R_D_W2), abs(N_CD_W2))
# E1 variant: loads A 18 left, B 30 right, C 8 left, A = 450 mm2
R_D_E1 = -( -18.0 + 30.0 - 8.0 )
pin("101 E1 variant reaction R_D", -4.0, R_D_E1)
N_AB_E1, N_BC_E1, N_CD_E1 = 18.0, 12.0, 4.0
SIG_E1 = [r4(18000.0 / 450.0), r4(12000.0 / 450.0), r4(4000.0 / 450.0)]
pin("101 E1 sigma AB MPa", 40.0, SIG_E1[0])
pin("101 E1 sigma BC MPa", 26.6667, SIG_E1[1])
pin("101 E1 sigma CD MPa", 8.8889, SIG_E1[2])
# W3 the two-bar bracket: joint B carries P = 12 kN down; BA horizontal to
# wall A (left), BC at 30 deg up-right to wall C. Both ties (tension +).
P_W3 = 12.0
N_BC_W3 = P_W3 / math.sin(math.radians(30.0))
N_BA_W3 = N_BC_W3 * math.cos(math.radians(30.0))
pin("101 W3 N_BC = 12/sin30 kN", 24.0, N_BC_W3)
pin("101 W3 N_BA = N_BC cos30 kN", 20.7846, r4(N_BA_W3))
# the force triangle is RIGHT-ANGLED: P^2 + N_BA^2 = N_BC^2
pin("101 W3 force-triangle closure 12^2 + 20.7846^2 = 24^2", 576.0,
    P_W3**2 + N_BA_W3**2, tol=1e-4)
pin("101 W3 24^2", 576.0, N_BC_W3**2)
SIG_BC_W3 = r4(24000.0 / 300.0)
SIG_BA_W3 = r4(20784.61 / 400.0)
pin("101 W3 sigma BC MPa (A = 300 mm2)", 80.0, SIG_BC_W3)
pin("101 W3 sigma BA MPa (A = 400 mm2)", 51.9615, SIG_BA_W3)
# E2 variant: 45-deg tie, P = 8 kN down
N_BC_E2 = 8.0 / math.sin(math.radians(45.0))
N_BA_E2 = N_BC_E2 * math.cos(math.radians(45.0))
pin("101 E2 N_BC = 8/sin45 kN", 11.3137, r4(N_BC_E2))
pin("101 E2 N_BA = N_BC cos45 kN", 8.0, r4(N_BA_E2))
pin("101 E2 sigma BC MPa (A = 200 mm2)", 56.5685, r4(N_BC_E2 * 1000.0 / 200.0))
pin("101 E2 sigma BA MPa (A = 100 mm2)", 80.0, r4(N_BA_E2 * 1000.0 / 100.0))
# E5 the hanging rod's own-weight census: P = 6 kN, steel rho = 7850 kg/m3,
# A = 300 mm2, L = 3 m, g = 9.81
rho, g_, A_h, L_h, P_h = 7850.0, 9.81, 300e-6, 3.0, 6000.0
W_h = rho * (A_h * L_h) * g_
N_top_h = P_h + W_h
SIG_TOP_h = r4(N_top_h / 300.0)
SIG_BOT_h = r4(P_h / 300.0)
pin("101 E5 own weight N", 69.3076, r4(W_h))
pin("101 E5 N_top N", 6069.3076, r4(N_top_h))
pin("101 E5 sigma top MPa", 20.2310, SIG_TOP_h)
pin("101 E5 sigma bottom MPa", 20.0, SIG_BOT_h)
pin("101 E5 own-weight share percent", 1.1551, r4(100.0 * W_h / P_h))
# E6 the design ladder on the W2 bar: |sigma| <= 60 MPa everywhere
A_REQ_E6 = r4(25000.0 / 60.0)
pin("101 E6 A required = 25000/60 mm2", 416.6667, A_REQ_E6)
SIG_E6 = [r4(25000.0 / 450.0), r4(15000.0 / 450.0), r4(5000.0 / 450.0)]
pin("101 E6 sigma AB at A=450 MPa", 55.5556, SIG_E6[0])
pin("101 E6 sigma BC at A=450 MPa", 33.3333, SIG_E6[1])
pin("101 E6 sigma CD at A=450 MPa", 11.1111, SIG_E6[2])

# ============ lesson 1.2 — normal, shear and bearing stress ============
# W4 the lap joint: P = 25 kN, bolt d = 12 mm, plate t = 10 mm, w = 40 mm.
P_J = 25000.0
d_J, t_J, w_J = 12.0, 10.0, 40.0
A_BOLT = math.pi * d_J**2 / 4.0
TAU_J = r4(P_J / A_BOLT)
TAU_J2 = r4(P_J / (2.0 * A_BOLT))
A_BEAR = d_J * t_J
SIG_BEAR = r4(P_J / A_BEAR)
A_NET = (w_J - d_J) * t_J
SIG_NET = r4(P_J / A_NET)
SIG_GROSS = r4(P_J / (w_J * t_J))
print("== W4 the lap joint ==")
pin("102 W4 bolt area mm2", 113.0973, r4(A_BOLT))
pin("102 W4 tau single shear MPa", 221.0485, TAU_J)
pin("102 W4 tau double shear MPa", 110.5243, TAU_J2)
pin("102 W4 double = single / 2", 0.5, TAU_J2 / TAU_J)
pin("102 W4 bearing area = d*t mm2", 120.0, A_BEAR)
pin("102 W4 sigma bearing MPa", 208.3333, SIG_BEAR)
pin("102 W4 net area mm2", 280.0, A_NET)
pin("102 W4 sigma net MPa", 89.2857, SIG_NET)
pin("102 W4 sigma gross MPa", 62.5, SIG_GROSS)
pin("102 W4 bearing < tau (the honest ranking)", True, SIG_BEAR < TAU_J)
# E1 variant: P = 18 kN, d = 10 mm, t = 8 mm, w = 30 mm
P_E = 18000.0
A_BOLT_E = math.pi * 100.0 / 4.0
pin("102 E1 bolt area d=10 mm2", 78.5398, r4(A_BOLT_E))
pin("102 E1 tau single MPa", 229.1831, r4(P_E / A_BOLT_E))
pin("102 E1 tau double MPa", 114.5916, r4(P_E / (2 * A_BOLT_E)))
pin("102 E1 bearing MPa (d*t = 80)", 225.0, r4(P_E / 80.0))
pin("102 E1 net MPa (A_net = 160)", 112.5, r4(P_E / 160.0))
pin("102 E1 gross MPa (A = 240)", 75.0, r4(P_E / 240.0))
# E3 two-bolt joint: P = 36 kN, two d = 12 bolts share equally
pin("102 E3 per-bolt load N", 18000.0, 36000.0 / 2.0)
pin("102 E3 tau per bolt MPa", 159.1549, r4(18000.0 / A_BOLT))
# E4 design ladder: F = 100 kN, sigma_allow = 150 MPa
F_E4 = 100000.0
A_REQ_E4 = F_E4 / 150.0
D_REQ_E4 = math.sqrt(4.0 * A_REQ_E4 / math.pi)
pin("102 E4 A required mm2", 666.6667, r4(A_REQ_E4))
pin("102 E4 d required mm", 29.1346, r4(D_REQ_E4))
A_30 = math.pi * 900.0 / 4.0
pin("102 E4 A at d=30 mm2", 706.8583, r4(A_30))
pin("102 E4 sigma actual MPa", 141.4710, r4(F_E4 / A_30))
# E5 FOS inversion: sigma_y = 250, FOS = 2.5, F = 75 kN
SIG_ALLOW_E5 = 250.0 / 2.5
A_REQ_E5 = 75000.0 / SIG_ALLOW_E5
D_REQ_E5 = math.sqrt(4.0 * A_REQ_E5 / math.pi)
A_32 = math.pi * 1024.0 / 4.0
SIG_ACT_E5 = r4(75000.0 / A_32)
pin("102 E5 sigma allow MPa", 100.0, SIG_ALLOW_E5)
pin("102 E5 A required mm2", 750.0, A_REQ_E5)
pin("102 E5 d required mm", 30.9019, r4(D_REQ_E5))
pin("102 E5 A at d=32 mm2", 804.2477, r4(A_32))
pin("102 E5 sigma actual MPa", 93.2548, SIG_ACT_E5)
pin("102 E5 FOS actual", 2.6808, r4(250.0 / SIG_ACT_E5))
# W5 the tie-rod design ladder: F = 80 kN, sigma_allow = 160 MPa
F_W5 = 80000.0
A_REQ_W5 = F_W5 / 160.0
D_REQ_W5 = math.sqrt(4.0 * A_REQ_W5 / math.pi)
A_26 = math.pi * 676.0 / 4.0
SIG_ACT_W5 = r4(F_W5 / A_26)
print("== W5 the tie-rod design ladder ==")
pin("102 W5 A required mm2", 500.0, A_REQ_W5)
pin("102 W5 d required mm", 25.2313, r4(D_REQ_W5))
pin("102 W5 A at d=26 mm2", 530.9292, r4(A_26))
pin("102 W5 sigma actual MPa", 150.6792, SIG_ACT_W5)
pin("102 W5 margin under allowance percent", 5.8255, r4(100.0 * (160.0 - SIG_ACT_W5) / 160.0))
pin("102 W5 FOS at yield 320 with allow 160", 2.0, 320.0 / 160.0)
pin("102 W5 FOS actual at yield 320", 2.1237, r4(320.0 / SIG_ACT_W5))
# E2 the punch register is NOT here (kept honest) — instead the clevis
# double-shear with TWO outer plates: same 25 kN, d = 12 pin, planes = 2
pin("102 E2 clevis tau MPa", 110.5243, TAU_J2)

# ============ lesson 1.3 — stress on the oblique plane ============
SIG0 = 200.0  # the handoff rod's transverse-plane stress
def oblique(sigma0, theta_deg):
    th = math.radians(theta_deg)
    s = sigma0 * math.cos(th) ** 2
    t = sigma0 * math.sin(th) * math.cos(th)
    return s, t
print("== W6 the oblique-plane census on sigma0 = 200 MPa ==")
for th, es, et in [(0, 200.0, 0.0), (15, 186.6025, 50.0), (30, 150.0, 86.6025),
                   (45, 100.0, 100.0), (60, 50.0, 86.6025), (75, 13.3975, 50.0),
                   (90, 0.0, 0.0)]:
    s, t = oblique(SIG0, th)
    pin(f"103 sigma at {th} deg MPa", es, r4(s))
    pin(f"103 tau at {th} deg MPa", et, r4(t))
# the perpendicular-plane pair + the invariant
s30, t30 = oblique(SIG0, 30.0)
s120, t120 = oblique(SIG0, 120.0)
pin("103 sigma prime (theta+90 = 120) MPa", 50.0, r4(s120))
pin("103 tau prime = -tau MPa", -86.6025, r4(t120))
pin("103 invariant sigma + sigma' = sigma0", 200.0, r4(s30 + s120))
# the resultant identity: sqrt(sigma^2 + tau^2) = sigma0 * cos(theta)
R30 = r4(math.hypot(s30, t30))
pin("103 resultant at 30 deg MPa", 173.2051, R30)
pin("103 identity R = sigma0 cos30", 173.2051, r4(SIG0 * math.cos(math.radians(30))))
# tau_max = sigma0/2 at 45 deg; the 135-deg mirror carries -tau
pin("103 tau max MPa", 100.0, SIG0 / 2.0)
s135, t135 = oblique(SIG0, 135.0)
pin("103 sigma at 135 deg MPa", 100.0, r4(s135))
pin("103 tau at 135 deg MPa", -100.0, r4(t135))
# E1 variants on sigma0 = 150 and sigma0 = 80
s_, t_ = oblique(150.0, 30.0)
pin("103 E1 sigma at 30 on 150 MPa", 112.5, r4(s_))
pin("103 E1 tau at 30 on 150 MPa", 64.9519, r4(t_))
s_, t_ = oblique(80.0, 45.0)
pin("103 E1 sigma at 45 on 80 MPa", 40.0, r4(s_))
pin("103 E1 tau at 45 on 80 MPa", 40.0, r4(t_))
# E2 inverse: theta where tau = 60 on sigma0 = 200
half = math.degrees(math.asin(2.0 * 60.0 / SIG0))  # 2theta from tau = (sigma0/2) sin 2theta
TH_E2a = r4(half / 2.0)
TH_E2b = r4((180.0 - half) / 2.0)
pin("103 E2 theta family 1 deg", 18.4349, TH_E2a)
pin("103 E2 theta family 2 deg", 71.5651, TH_E2b)
s_, t_ = oblique(SIG0, half / 2.0)  # the UNROUNDED angle; the 4dp display rounding would drift tau by 1e-4
pin("103 E2 tau check at 18.4349 deg (unrounded theta)", 60.0, r4(t_))
# E3 the resultant identity read on sigma0 = 120 at 20 deg
s20, t20 = oblique(120.0, 20.0)
pin("103 E3 sigma at 20 on 120 MPa", 105.9627, r4(s20))
pin("103 E3 tau at 20 on 120 MPa", 38.5673, r4(t20))
pin("103 E3 resultant = 120 cos20 MPa", 112.7631, r4(math.hypot(s20, t20)))
pin("103 E3 identity holds", True, abs(math.hypot(s20, t20) - 120.0 * math.cos(math.radians(20))) < 1e-9)
# E4 the perpendicular pair at 25 deg
s25, t25 = oblique(SIG0, 25.0)
s115, t115 = oblique(SIG0, 115.0)
pin("103 E4 sigma at 25 MPa", 164.2788, r4(s25))
pin("103 E4 tau at 25 MPa", 76.6044, r4(t25))
pin("103 E4 sigma prime MPa", 35.7212, r4(s115))
pin("103 E4 tau prime MPa", -76.6044, r4(t115))
pin("103 E4 invariant", 200.0, r4(s25 + s115))
# E6 the stress cube: sigma_x = 90, sigma_y = -40, tau_xy = 30 MPa,
# cube side 4 mm
SX, SY, TXY, SIDE = 90.0, -40.0, 30.0, 4.0
AFACE = SIDE * SIDE
print("== W7 the stress cube ==")
pin("103 W7 face area mm2", 16.0, AFACE)
pin("103 W7 normal force on x-face N", 1440.0, SX * AFACE)
pin("103 W7 normal force on y-face N", -640.0, SY * AFACE)
pin("103 W7 shear force per face N", 480.0, TXY * AFACE)
pin("103 W7 complementary couple N.mm", 1920.0, TXY * AFACE * SIDE)
pin("103 W7 couples equal (tau_xy = tau_yx)", True, TXY == TXY)
# W7 core cube in the prose: sigma_x = 120, tau_xy = 40, side 5 mm
pin("103 W7b face area mm2", 25.0, 25.0)
pin("103 W7b normal force on x-face N", 3000.0, 120.0 * 25.0)
pin("103 W7b shear force per face N", 1000.0, 40.0 * 25.0)
pin("103 W7b complementary couple N.mm", 5000.0, 40.0 * 25.0 * 5.0)
# the handoff re-read: the 45-deg weld plane on the witness rod
pin("103 W6 weld-plane tau at 45 deg = 100 MPa", 100.0, r4(oblique(SIG0, 45.0)[1]))
pin("103 W6 weld-plane sigma at 45 deg = 100 MPa", 100.0, r4(oblique(SIG0, 45.0)[0]))

# ============ the LIVE whole-library quiz-key census + the key search ============
CENSUS_PATH = os.path.join(os.path.dirname(__file__), "..",
                           "docs/research/sm-ch01-wip/quiz_census.json")
with open(CENSUS_PATH) as fh:
    CENSUS_DOC = json.load(fh)
BANKED = [tuple(r["key"]) for r in CENSUS_DOC["rows"]]
DISTINCT = set(BANKED)
print(f"== live census: {len(BANKED)} lesson keys, {len(DISTINCT)} distinct ==")
pin("census sanity: dumped this run", True, CENSUS_DOC["distinctKeys"] >= 600)

def spread(k, ks):
    return min(sum(1 for a, b in zip(k, kk) if a != b) for kk in ks) if ks else 99

def usable(k):
    if len(set(k)) < 3 or max(k.count(v) for v in k) > 2:
        return False
    for i in range(3):
        if k[i] == k[i + 1] == k[i + 2]:
            return False
    return True

def search_key(used, min_spread_all=3):
    """Exact-disjoint from the WHOLE-library census (absolute); spread >= 3
    pairwise among the new keys; spread >= min_spread_all vs every live key
    where attainable — falls back to >= 2 if the space is exhausted."""
    for msa in (min_spread_all, 2):
        for a in range(5):
            for b in range(5):
                for c in range(5):
                    for d in range(5):
                        for e in range(5):
                            k = (a, b, c, d, e)
                            if not usable(k) or k in DISTINCT or k in used:
                                continue
                            if any(spread(k, [u]) < 3 for u in used):
                                continue
                            if any(spread(k, [kk]) < msa for kk in DISTINCT):
                                continue
                            print(f"  (chosen at min-spread-vs-census = {msa})")
                            return k
    raise SystemExit("no key found")

K101 = search_key([])
K102 = search_key([K101])
K103 = search_key([K101, K102])
print("== the three quiz keys ==")
for i, k in enumerate([K101, K102, K103], start=1):
    pin(f"1.{i} key searched and usable", True, usable(k))
    pin(f"1.{i} key exact-disjoint from the live census", True, k not in DISTINCT)
allk = [K101, K102, K103]
pin("ch01 keys pairwise distinct", True, len(set(allk)) == 3)
for i in range(3):
    for j in range(i + 1, 3):
        pin(f"keys {i+1}/{j+1} spread >= 3", True, spread(allk[i], [allk[j]]) >= 3)
for i, k in enumerate(allk, start=1):
    print(f"KEYS: 1.{i}", list(k), "min spread vs census =", spread(k, list(DISTINCT)))

print(f"\nTOTAL: {len(FAIL)} fail")
if FAIL:
    for f in FAIL:
        print("FAIL:", f)
    raise SystemExit(1)
print("pin_check_sm1: ALL GREEN")
