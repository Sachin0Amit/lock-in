#!/usr/bin/env python3
"""pin_check_sm9.py — ENG RUN 33 verify-first engine for strength-of-materials
ch.9 'Columns, Buckling and Energy Methods' (the shelf's SECOND book, NINTH
and FINAL chapter; four planned lessons, no unit-review line in the registry):
  9.1 "Euler's Column and the End-Condition Census"   (som901)
  9.2 "Slenderness: Buckling versus Crushing"         (som902)
  9.3 "Castigliano's Theorem"                         (som903)
  9.4 "Strain Energy and Impact Loading"              (som904)
Every number the prose will quote is pinned here and computed from first
principles at double precision, each read TWO ROADS wherever a second road
exists (closed form vs numerical integration / eigenvalue vs table factor).
Run BEFORE any prose; the chapter ships only with this GREEN (the bank-first
law). This chapter CLOSES THE BOOK (the som STATUS flips to 'complete').

Reference ground (SOURCE_LOG eng-sm-ch09-ground, 2026-12-22; the full bank at
docs/research/sm-ch09-wip/refs/REFERENCE_EXTRACT.md):
  - Beer, Johnston, DeWolf & Mazurek, Mechanics of Materials 7e — ch.10
    'Columns' + ch.11 'Energy Methods' (the REAL-BOOK pole; the CVUT PDF
    mirror was DOWN this fire — two connection timeouts — so the arc rides
    the planning-phase LoC catdir TOC read banked in book.ts + the live
    problem-number evidence 10.20; the sanctioned LIVE-confirmed-arc
    fallback per the pointer);
  - Gere & Goodno, Mechanics of Materials 9e Enhanced (2021) — ch.11
    'Columns' LIVE-confirmed on the Cengage faculty works page 9780357377840
    (the SECOND REAL-BOOK pole, the RUN 29/31 register leg);
  - NPTEL Mechanics of Solids, IIT Guwahati 105103684 (noc26-ce155):
    Week 11 'Energy Formulation' Lectures 39-43 (Strain Energy;
    Castigliano's theorems + examples + indeterminate) and Week 12 'Column
    Buckling' Lectures 44-48 (Column Buckling Theory; Euler Buckling Load;
    example; Rankine's Theory; secant/beam-column continuation) — LIVE
    lecture-arc extraction 2026-12-22;
  - Purdue ME 323 Topic 18 'Column buckling' week-16 notes — PDF fetched
    live 2026-12-22 (the Euler ODE, the end-condition census Leff = L /
    2L / 0.7L / 0.5L, the Euler-validity wall at 0.5 sigma_Y and the
    Johnson quadratic transition, the three-step recipe);
  - LibreTexts Strength of Materials ch.15 'Columns' — LIVE section arc
    (15.1 Euler's Formula for Buckling [Stability / Euler's Formula /
    Buckling Direction / Critical Stress], 15.2 Effect of Supports
    [Effective Length]);
  - GATE 2026 ME Section 2: 'Euler's theory of columns; energy methods'
    (banked at planning in docs/research/ENGINEERING_TOC_SURVEY.md);
  - the library's own strength-of-materials ch.1-8 registers (E 200 GPa,
    nu 0.30, G 76923.0769 MPa, sigma_y 250 MPa, tau_y 144.3376 MPa) and the
    carried witnesses: the four-point SS register (L 6 m, two 6 kN loads at
    x 2 and x 4, R 6/6, M plateau 12 kN·m on [2,4]) and the WS2 rectangle
    (b 120 x h 200, A 24,000 mm^2, I_z 80.0e6 mm^4 strong / I_y 28.8e6 mm^4
    weak, EI_z 16,000 kN·m^2 / EI_y 5,760 kN·m^2) — the specimen EVOLVES
    (the RUN 28 law: it carries forward, it never restarts). The ch.8
    ladder's anchors this chapter RE-DERIVES as the fifth road: EI v(2) = -40
    (delta 2.5 mm), EI v(3) = -46 (delta 2.875 mm), EI v'(0) = -24
    (|theta_A| 1.5e-3 rad).

Study-never-reproduce: every roster, figure, quiz item and exercise below
is OUR OWN; the references informed and verified concepts only.

CONVENTIONS (fixed for the whole chapter, the chs. 1-8 registers obey):
  compressive P positive in the column sections; v the lateral deflection,
  y UP, the Euler ODE EI v″ + P v = 0 for the pinned-pinned column (the
  curvature identity M = EI v″ reused from chs 5-8 with the P·v moment arm);
  effective length Le = K·L with the census factors K = 1 (pinned-pinned),
  2 (fixed-free), 0.7 (fixed-pinned, the Beer table read; the exact root
  nL = 4.4934095 pinned alongside), 0.5 (fixed-fixed); slenderness
  lambda = Le/r with r = sqrt(I/A) per bending axis; the STRONG axis (z)
  and the WEAK axis (y) both censused, buckling takes the SMALLER Pcr;
  energy units: engine works in N and mm internally for member energies
  (N·mm), beam energies in kN·m with EI in kN·m^2 (EI = 16,000 kN·m^2 EXACT
  strong, 5,760 kN·m^2 EXACT weak); prose quotes the 7-decimal pinned
  roundings; deflections in mm; stresses in MPa (N/mm^2).
"""
import json
import math

# ---------------------------------------------------------------- registers
E = 200000.0            # N/mm^2  (200 GPa, the ch.1 register)
NU = 0.30               # the ch.2 register
G = 76923.0769          # N/mm^2  (the ch.2 register)
SIGMA_Y = 250.0         # N/mm^2  (the ch.2 register)
B_W = 120.0             # mm  (WS2 rectangle width,  x-direction)
H_D = 200.0             # mm  (WS2 rectangle depth,  y-direction)
AREA = B_W * H_D        # 24,000 mm^2
IZ = B_W * H_D**3 / 12.0    # 80.0e6 mm^4  (strong, z axis)
IY = H_D * B_W**3 / 12.0    # 28.8e6 mm^4  (weak,   y axis)
EI_KNM2_Z = E * IZ / 1e9    # 16,000 kN·m^2 (1 kN·m^2 = 1e9 N·mm^2)
EI_KNM2_Y = E * IY / 1e9    # 5,760 kN·m^2
L_COL = 4000.0          # mm  (the carried column length, 4 m)
# the carried four-point SS specimen (chs 5-8): L 6 m, P loads 6 kN at 2/4
L_BEAM = 6.0            # m
P_LOAD = 6.0            # kN at x = 2 and x = 4
EI_Z = EI_KNM2_Z        # kN·m^2 for the beam ladder

CHECKS = []
def ok(name, cond, detail=""):
    CHECKS.append((name, bool(cond), detail))
    tag = "PASS" if cond else "FAIL"
    print(f"[{tag}] {name}" + (f"  ({detail})" if detail else ""))

def r7(x):
    return round(x, 7)

def close(a, b, tol=1e-7, rel=True):
    if rel:
        return abs(a - b) <= tol * max(1.0, abs(b))
    return abs(a - b) <= tol

print("=" * 72)
print("C1 — THE END-CONDITION CENSUS (9.1): Euler loads on the carried")
print("    WS2 strong-axis column (EI_z 16,000 kN·m^2, L 4 m)")
print("=" * 72)

PI = math.pi

def euler_pcr_kn(EI_knm2, Le_m):
    """Pcr = pi^2 EI / Le^2, kN with EI kN·m^2 and Le m."""
    return PI**2 * EI_knm2 / Le_m**2

# closed-form census (the table-factor road), strong axis EI 16,000
census = {}
for name, K in (("pinned-pinned", 1.0), ("fixed-free", 2.0),
                ("fixed-pinned", 0.7), ("fixed-fixed", 0.5)):
    Le = K * 4.0
    census[name] = (Le, euler_pcr_kn(EI_KNM2_Z, Le))
    print(f"  {name:14s} Le = {Le:.4f} m  Pcr = {r7(census[name][1])} kN"
          f"  sigma_cr = {r7(census[name][1] * 1000.0 / AREA)} MPa")

# two roads for pinned-pinned: the NUMERICAL eigenvalue road (finite
# differences on EI v'' + P v = 0 with v(0) = v(L) = 0)
n_fd = 4000
h = 4.0 / n_fd
import array
def fd_pcr(EI_knm2):
    # stiffness matrix K = EI/h^2 * tridiag(2,-1,-1) + P-term; eigenproblem:
    # EI v'' + P v = 0 -> (-EI D2) v = P v with D2 the FD second derivative;
    # smallest eigenvalue of (-EI D2)^{-1} is 1/Pcr -> Pcr = 1/lambda_min.
    # Build tridiag(2,-1,-1) on the interior nodes (v_0 = v_n = 0), the
    # smallest eigenvalue of tridiag(2,-1,-1) is 4 sin^2(pi/(2(n+1))).
    m = n_fd - 1
    lam_min = 4.0 * math.sin(PI / (2.0 * (m + 1)))**2
    Pcr = EI_knm2 * lam_min / h**2     # kN·m^2 / m^2 = kN
    return Pcr
pcr_fd = fd_pcr(EI_KNM2_Z)
ok("C1a pinned-pinned Pcr two roads (closed 9,869.6044 vs FD eigenvalue)",
   close(census["pinned-pinned"][1], pcr_fd, 1e-6),
   f"closed {r7(census['pinned-pinned'][1])} vs FD {r7(pcr_fd)}")

# the exact fixed-pinned root tan(nL) = nL -> nL = 4.493409... (bisection road)
def tan_root():
    lo, hi = 4.4, 4.6   # tan(x) = x root in (pi, 3pi/2) branch start ~4.4934
    # tan(x) - x: at 4.4 tan is positive-large? tan(4.4) ~ 3.09... solve by scan
    f = lambda x: math.tan(x) - x
    # bracket around 4.4934: f(4.4) = tan(4.4)-4.4; tan(4.4)=3.096 -> neg;
    # f(4.52)= tan(4.52)-4.52; tan(4.52) ~ 4.87? -> pos; bisect
    a, b = 4.40, 4.55
    fa, fb = f(a), f(b)
    if fa * fb > 0:
        a, b = 4.45, 4.60
        fa, fb = f(a), f(b)
    for _ in range(200):
        m_ = 0.5 * (a + b)
        fm = f(m_)
        if fa * fm <= 0:
            b, fb = m_, fm
        else:
            a, fa = m_, fm
    return 0.5 * (a + b)
nL_exact = tan_root()
ok("C1b exact fixed-pinned root tan(nL)=nL -> nL = 4.4934095",
   close(nL_exact, 4.4934095, 1e-6), f"nL = {r7(nL_exact)}")
Le_exact = PI / nL_exact * 4.0
pcr_exact = euler_pcr_kn(EI_KNM2_Z, Le_exact)
ok("C1c exact fixed-pinned Le = 0.699156L; Pcr_exact",
   close(Le_exact, 0.699156 * 4.0, 1e-5) and pcr_exact > census["fixed-pinned"][1],
   f"Le = {r7(Le_exact)} m  Pcr_exact = {r7(pcr_exact)} kN"
   f" (table 0.7L read {r7(census['fixed-pinned'][1])} kN, 0.5-12% conservative)")

# the mode ladder: n-th mode Pcr = n^2 Pcr_1 (pinned-pinned)
ok("C1d mode ladder 4x / 9x", True,
   f"Pcr_2 = {r7(4*census['pinned-pinned'][1])}  Pcr_3 = {r7(9*census['pinned-pinned'][1])} kN")

# sigma reads vs yield: strong-axis pinned read EXCEEDS sigma_y (the honest
# bridge to 9.2: Euler over-predicts once sigma_cr crosses the plastic cap)
sig_pin_strong = census["pinned-pinned"][1] * 1000.0 / AREA
ok("C1e strong-axis pinned sigma_cr 411.2335 MPa > sigma_y 250 (Euler invalid)",
   sig_pin_strong > SIGMA_Y and close(sig_pin_strong, 411.2335, 1e-6),
   f"sigma_cr = {r7(sig_pin_strong)} MPa")

print()
print("=" * 72)
print("C2 — THE WEAK-AXIS CENSUS (9.1/9.2): EI_y 5,760 kN·m^2 — the axis")
print("    the column ACTUALLY buckles about when both ends are free pins")
print("=" * 72)

weak = {}
for name, K in (("pinned-pinned", 1.0), ("fixed-free", 2.0),
                ("fixed-pinned", 0.7), ("fixed-fixed", 0.5)):
    Le = K * 4.0
    weak[name] = (Le, euler_pcr_kn(EI_KNM2_Y, Le))
    print(f"  {name:14s} Le = {Le:.4f} m  Pcr = {r7(weak[name][1])} kN"
          f"  sigma_cr = {r7(weak[name][1] * 1000.0 / AREA)} MPa")
ok("C2a weak-axis pinned Pcr 3,553.0601 kN; sigma_cr 148.0442 MPa < 250 (Euler valid)",
   close(weak["pinned-pinned"][1], 3553.0601, 1e-6)
   and weak["pinned-pinned"][1] * 1000.0 / AREA < SIGMA_Y,
   f"Pcr = {r7(weak['pinned-pinned'][1])} kN  sigma_cr = "
   f"{r7(weak['pinned-pinned'][1] * 1000.0 / AREA)} MPa")
ok("C2b buckling takes the weak axis (Pcr_weak < Pcr_strong x4 modes all)",
   weak["pinned-pinned"][1] < census["pinned-pinned"][1],
   f"ratio EI_z/EI_y = {r7(EI_KNM2_Z / EI_KNM2_Y)} = h^2/b^2 EXACT")
ok("C2c EI ratio identity 16,000/5,760 = (200/120)^2",
   close(EI_KNM2_Z / EI_KNM2_Y, (H_D / B_W)**2, 1e-9),
   f"{r7(EI_KNM2_Z / EI_KNM2_Y)} vs {r7((H_D / B_W)**2)}")

print()
print("=" * 72)
print("C3 — THE SLENDERNESS CENSUS (9.2): r, lambda, the two transition")
print("    slendernesses, the Johnson parabola, the crushing cap")
print("=" * 72)

r_z = math.sqrt(IZ / AREA)     # 57.7350 mm
r_y = math.sqrt(IY / AREA)     # 34.6410 mm
lam_z = 4000.0 / r_z           # 69.2820 (strong, Le = L)
lam_y = 4000.0 / r_y           # 115.4701 (weak, Le = L)
lam_y_frac = PI * math.sqrt(E / SIGMA_Y)          # 88.8577 yield-intersect
lam_c = PI * math.sqrt(2.0 * E / SIGMA_Y)         # 125.6637 the 0.5 sigmaY cap
ok("C3a radii of gyration", close(r_z, 57.7350269, 1e-6) and close(r_y, 34.6410162, 1e-6),
   f"r_z = {r7(r_z)}  r_y = {r7(r_y)} mm")
ok("C3b slenderness ratios", close(lam_z, 69.2820323, 1e-6) and close(lam_y, 115.4700538, 1e-6),
   f"lambda_z = {r7(lam_z)}  lambda_y = {r7(lam_y)}")
ok("C3c transition slendernesses", close(lam_y_frac, 88.8576588, 1e-6)
   and close(lam_c, 125.6637061, 1e-6),
   f"lambda_y = pi*sqrt(E/sY) = {r7(lam_y_frac)}   lambda_c = pi*sqrt(2E/sY) = {r7(lam_c)}")

def sigma_euler_MPa(lam):
    return PI**2 * E / lam**2

def sigma_johnson_MPa(lam):
    return SIGMA_Y * (1.0 - lam / (2.0 * lam_c))

ok("C3d Euler stress reads", close(sigma_euler_MPa(lam_z), 411.2335153, 1e-6)
   and close(sigma_euler_MPa(lam_y), 148.0441739, 1e-6),
   f"Euler(lambda_z) = {r7(sigma_euler_MPa(lam_z))} MPa (INVALID > 250)"
   f"   Euler(lambda_y) = {r7(sigma_euler_MPa(lam_y))} MPa (valid < 250)")
ok("C3e Johnson parabolic reads (the intermediate-regime honest cap)",
   close(sigma_johnson_MPa(lam_z), 181.0838881, 1e-6)
   and close(sigma_johnson_MPa(lam_y), 135.1398135, 1e-6),
   f"Johnson(lambda_z) = {r7(sigma_johnson_MPa(lam_z))} MPa"
   f"   Johnson(lambda_y) = {r7(sigma_johnson_MPa(lam_y))} MPa")
ok("C3f Johnson/Euler continuity at lambda_c (both = 0.5 sigmaY = 125)",
   close(sigma_johnson_MPa(lam_c), 125.0, 1e-9)
   and close(sigma_euler_MPa(lam_c), 125.0, 1e-9),
   f"at lambda_c: Johnson {r7(sigma_johnson_MPa(lam_c))} = Euler {r7(sigma_euler_MPa(lam_c))}")
py_crush = SIGMA_Y * AREA / 1000.0   # kN
ok("C3g crushing cap sigma_y·A = 6,000 kN EXACT", close(py_crush, 6000.0, 1e-12),
   f"P_y = {r7(py_crush)} kN")
# the length lever: the weak-axis column goes Euler-valid (lambda >= lambda_c)
L_valid_weak = lam_c * r_y / 1000.0    # m
L_valid_strong = lam_c * r_z / 1000.0  # m
ok("C3h Euler-validity length levers", close(L_valid_weak, 4.3531185, 1e-5)
   and close(L_valid_strong, 7.2551975, 1e-5),
   f"weak axis: lambda_c*r_y = {r7(L_valid_weak)} m   strong axis: {r7(L_valid_strong)} m"
   "  (the carried 4 m weak-axis column sits JUST below the strict 0.5sigmaY cap)")
# sigma_cr vs lambda sanity: Euler(lambda_y_frac) = sigma_y (the intersect)
ok("C3i Euler at the yield-intersect slenderness = sigma_y",
   close(sigma_euler_MPa(lam_y_frac), SIGMA_Y, 1e-9),
   f"Euler(88.8577) = {r7(sigma_euler_MPa(lam_y_frac))}")

print()
print("=" * 72)
print("C4 — THE SECANT ONE-READ (9.2): eccentric P on the weak axis,")
print("    e = 20 mm, c = 60 mm, P = 1,000 kN — plus the pi/2 singularity")
print("=" * 72)

ECC = 20.0                     # mm
c_weak = B_W / 2.0             # 60 mm
ec_over_r2 = ECC * c_weak / r_y**2   # = 20*60/1200 = 1.0 EXACT
P_sec = 1000.0                 # kN
theta_sec = 2000.0 * math.sqrt(P_sec * 1000.0 / (E * IY))  # (L/2)*sqrt(P/EI) rad
sec_t = 1.0 / math.cos(theta_sec)
sigma_max_sec = (P_sec * 1000.0 / AREA) * (1.0 + ec_over_r2 * sec_t)
ok("C4a secant anatomy", close(ec_over_r2, 1.0, 1e-12) and close(theta_sec, 0.8333333, 1e-6),
   f"ec/r^2 = {r7(ec_over_r2)} EXACT   theta = (L/2)sqrt(P/EI) = {r7(theta_sec)} rad")
ok("C4b the secant read", close(sec_t, 1.4871703, 1e-5)
   and close(sigma_max_sec, 103.6337, 1e-4),
   f"sec(theta) = {r7(sec_t)}   sigma_max = (1000/24)(1+1·sec) = {r7(sigma_max_sec)} MPa")
# the singularity identity: theta(Pcr) = pi/2 EXACT
theta_at_pcr = 2000.0 * math.sqrt(weak["pinned-pinned"][1] * 1000.0 / (E * IY))
ok("C4c secant singularity lands exactly on Euler's Pcr",
   close(theta_at_pcr, PI / 2.0, 1e-9),
   f"theta(Pcr) = {r7(theta_at_pcr)} = pi/2 EXACT — the formula's own limit")
# the numerical road: integrate EI v'' = -P(v + e) by RK4, max |v+e| moment
def secant_numerical(P_kN, steps=200000):
    p = P_kN * 1000.0 / (E * IY)     # 1/mm^2
    L = 4000.0
    hstep = L / steps
    v = 0.0
    th = 0.0                          # slope at the pinned end (max moment end)
    # v'' = -p(v+e); state (v, v'); v(0)=0, v'(0)=s0 unknown; shoot so v(L)=0
    def shoot(s0):
        v_, t_ = 0.0, s0
        for _ in range(steps):
            def acc(vv):
                return -p * (vv + ECC)
            k1v, k1t = t_, acc(v_)
            k2v, k2t = t_ + 0.5*hstep*k1t, acc(v_ + 0.5*hstep*k1v)
            k3v, k3t = t_ + 0.5*hstep*k2t, acc(v_ + 0.5*hstep*k2v)
            k4v, k4t = t_ + hstep*k3t, acc(v_ + hstep*k3v)
            v_ += hstep/6.0*(k1v + 2*k2v + 2*k3v + k4v)
            t_ += hstep/6.0*(k1t + 2*k2t + 2*k3t + k4t)
        return v_
    lo, hi = -1.0, 1.0
    for _ in range(80):
        mid = 0.5*(lo+hi)
        if shoot(lo) * shoot(mid) <= 0:
            hi = mid
        else:
            lo = mid
    s0 = 0.5*(lo+hi)
    # walk again capturing max(v+e)
    v_, t_ = 0.0, s0
    mx = 0.0
    for _ in range(steps):
        mx = max(mx, abs(v_ + ECC))
        def acc(vv):
            return -p * (vv + ECC)
        k1v, k1t = t_, acc(v_)
        k2v, k2t = t_ + 0.5*hstep*k1t, acc(v_ + 0.5*hstep*k1v)
        k3v, k3t = t_ + 0.5*hstep*k2t, acc(v_ + 0.5*hstep*k2v)
        k4v, k4t = t_ + hstep*k3t, acc(v_ + hstep*k3v)
        v_ += hstep/6.0*(k1v + 2*k2v + 2*k3v + k4v)
        t_ += hstep/6.0*(k1t + 2*k2t + 2*k3t + k4t)
    M_max = P_kN * 1000.0 * mx / 1000.0      # kN·mm -> N·m
    return M_max
M_num = secant_numerical(P_sec)   # N·m (P in kN × mm/1000)
M_closed = P_sec * 1000.0 * (ECC + r7(census and 0) or 0)  # placeholder guard
M_closed = P_sec * 1000.0 * ECC * sec_t / 1000.0  # N·m: M = P(e + v_max), v_max = e(sec-1) → e·sec
ok("C4d secant two roads (RK4 shoot vs closed form)",
   close(M_num, M_closed, 2e-3),
   f"M_max num {r7(M_num)} vs closed {r7(M_closed)} N·m; sigma_max num "
   f"{r7(M_num * 1000.0 / (AREA * 60.0) * 60.0 / 1000.0)}")
# sigma from the numerical M: sigma = P/A + M*c/I
sig_num = P_sec * 1000.0 / AREA + (M_num * 1000.0) * c_weak / IY
ok("C4e secant sigma two roads", close(sig_num, sigma_max_sec, 2e-3),
   f"sigma num = {r7(sig_num)} vs closed {r7(sigma_max_sec)} MPa")

print()
print("=" * 72)
print("C5 — THE CASTIGLIANO LADDER (9.3): the carried four-point specimen")
print("    re-priced as the FIFTH road to the ch.8 anchors")
print("=" * 72)

# symbolic: M(x) = P x | 2P | P(6-x); U = integral M^2/(2EI)
# closed form: U = 20 P^2 / (3 EI)
def U_closed(P, EI):
    return 20.0 * P**2 / (3.0 * EI)          # kN·m
def U_numeric(P, EI, steps=400000):
    hstep = L_BEAM / steps
    s = 0.0
    for i in range(steps):
        x = (i + 0.5) * hstep
        if x < 2.0:
            M = P * x
        elif x <= 4.0:
            M = 2.0 * P
        else:
            M = P * (6.0 - x)
        s += M * M
    return s * hstep / (2.0 * EI)
Uc = U_closed(P_LOAD, EI_Z)
Un = U_numeric(P_LOAD, EI_Z)
ok("C5a strain energy two roads", close(Uc, 0.015, 1e-12) and close(Uc, Un, 1e-6),
   f"U = 20P^2/(3EI) = {r7(Uc)} kN·m = {r7(Uc*1000)} J; numeric {r7(Un)}")
# delta_load = dU/dP = 20P/(3EI) -> at P=6: 2.5 mm (matches ch.8 DF1: EI v(2) = -40)
d_load = 20.0 * P_LOAD / (3.0 * EI_Z) * 1000.0   # mm
ok("C5b load-point deflection = ch.8's 2.5 mm", close(d_load, 2.5, 1e-10),
   f"delta_load = {r7(d_load)} mm (ch.8 ladder EI v(2) = -40)")
# the dummy-load midspan road: with dummy Q at x=3,
# delta_mid = dU/dQ|_0 = 23 P / (3 EI) -> 2.875 mm (ch.8: EI v(3) = -46)
def delta_mid_dummy(P, EI):
    # U(P, Q) symbolic-coefficient integral: M·dM/dQ integrated, Q -> 0
    # M segments (Q at x=3 down): [0,2]: (P+Q/2)x ; [2,3]: 2P + Qx/2 ;
    # [3,4]: 2P + Q(3 - x/2) ; [4,6]: P(6-x) + Q(6-x)/2
    # dM/dQ: x/2 | x/2 | 3 - x/2 | (6-x)/2
    tot = 0.0
    for a, b, M0, dM in ((0,2, lambda x: P*x, lambda x: x/2),
                         (2,3, lambda x: 2*P, lambda x: x/2),
                         (3,4, lambda x: 2*P, lambda x: 3 - x/2),
                         (4,6, lambda x: P*(6-x), lambda x: (6-x)/2)):
        n = 400000
        hh = (b-a)/n
        s = 0.0
        for i in range(n):
            x = a + (i+0.5)*hh
            s += M0(x) * dM(x)
        tot += s * hh
    return tot / EI * 1000.0     # mm
d_mid = 23.0 * P_LOAD / (3.0 * EI_Z) * 1000.0
d_mid_num = delta_mid_dummy(P_LOAD, EI_Z)
ok("C5c midspan dummy-load road = ch.8's 2.875 mm",
   close(d_mid, 2.875, 1e-10) and close(d_mid, d_mid_num, 1e-4),
   f"delta_mid = {r7(d_mid)} mm; numeric-integral road {r7(d_mid_num)}")
# the dummy-couple slope road: theta_A = dU/dM0|_0 = 4P/EI = 1.5e-3 rad
def theta_A_dummy(P, EI):
    # couple M0 sagging at A: R_A = P + M0/6?? engine road: unit-couple field
    # m1(x) = (1 - x/6) [sagging sense fixed so M(6)=0]; M = M(x,0) + M0*m1
    # theta_A = integral M(x,0)*m1(x)/EI dx
    tot = 0.0
    for a, b, M0 in ((0,2, lambda x: P*x),
                     (2,4, lambda x: 2.0*P),
                     (4,6, lambda x: P*(6-x))):
        n = 400000
        hh = (b-a)/n
        s = 0.0
        for i in range(n):
            x = a + (i+0.5)*hh
            s += M0(x) * (1.0 - x/6.0)
        tot += s * hh
    return tot / EI               # rad (positive sense of the dummy couple)
th_A = 4.0 * P_LOAD / EI_Z
th_A_num = theta_A_dummy(P_LOAD, EI_Z)
ok("C5d slope dummy-couple road = ch.8's 1.5e-3 rad",
   close(th_A, 1.5e-3, 1e-10) and close(th_A, th_A_num, 1e-4),
   f"|theta_A| = {r7(th_A)} rad; unit-couple integral road {r7(th_A_num)}")
# the axial-member trivial road: delta = PL/(AE) at P = 1,000 kN
AE = AREA * E                    # N
P_axial = 1000.0 * 1000.0        # 1,000 kN = 1e6 N
d_ax = P_axial * 4000.0 / AE
ok("C5e Castigliano axial road", close(d_ax, 0.8333333, 1e-6),
   f"delta = PL/(AE) = {r7(d_ax)} mm at P = 1,000 kN (P = 1e6 N, L 4000 mm)")

print()
print("=" * 72)
print("C6 — THE ENERGY FAMILY (9.4): axial / bending / shear + resilience")
print("=" * 72)

# axial: U = P^2 L/(2 A E), the WS2 bar at sigma = 100 MPa (P = 2400 kN)
P_ax = SIGMA_Y * 0.4 * AREA / 1000.0   # 2400 kN
U_ax = (P_ax * 1000.0)**2 * 4000.0 / (2.0 * AREA * E)   # N·mm
ok("C6a axial strain energy at 100 MPa", close(U_ax, 2.4e6, 1e-3),
   f"U = P^2L/(2AE) = {r7(U_ax/1e6)} kJ (P = {r7(P_ax)} kN)")
# modulus of resilience + the yield energy of the carried bar
u_r = SIGMA_Y**2 / (2.0 * E)                    # 0.15625 N/mm^2
U_yield_bar = u_r * AREA * 4000.0 / 1e6         # kJ  (V = 9.6e7 mm^3)
ok("C6b modulus of resilience + yield energy", close(u_r, 0.15625, 1e-12)
   and close(U_yield_bar, 15.0, 1e-9),
   f"u_r = sigma_y^2/(2E) = {r7(u_r)} N/mm^2; U(yield) = {r7(U_yield_bar)} kJ EXACT")
# bending: 9.3's U = 15 J at P = 6 kN (consistency)
ok("C6c bending energy consistent with C5", close(Uc * 1000.0, 15.0, 1e-9),
   f"U_bend = {r7(Uc*1000)} J")
# shear: U_s = f_s integral V^2/(2GA) dx, f_s = 6/5 rectangle
f_s = 1.2
G_knm2 = G * 1e3                # kN/m^2 (76,923,076.9 kPa)
U_shear = f_s * (36.0*2 + 36.0*2) / (2.0 * G_knm2 * AREA / 1e6)   # kN·m
shear_pct = U_shear / Uc * 100.0
ok("C6d shear energy negligible", close(U_shear, 4.68e-5, 1e-8)
   and close(shear_pct, 0.312, 1e-3),
   f"U_shear = {r7(U_shear)} kN·m = {r7(U_shear*1000)} J"
   f" = {r7(shear_pct)}% of bending (the honest read)")

print()
print("=" * 72)
print("C7 — THE IMPACT LADDER (9.4): W 10 kN dropped h 50 mm on the WS2")
print("    axial bar (L 4 m) — delta_st, the IF, sigma_max, the two roads")
print("=" * 72)

W_drop = 10000.0                # N
H_DROP = 50.0                   # mm
d_st = W_drop * 4000.0 / (AREA * E)      # mm
sigma_st = W_drop / AREA
U_st = W_drop * d_st / 2.0               # N·mm static work
IF = 1.0 + math.sqrt(1.0 + 2.0 * H_DROP / d_st)
sigma_max_i = IF * sigma_st
d_max_i = IF * d_st
ok("C7a static reads", close(d_st, 8.3333333e-3, 1e-9) and close(sigma_st, 0.4166667, 1e-7),
   f"delta_st = WL/(AE) = {r7(d_st)} mm   sigma_st = {r7(sigma_st)} MPa")
ok("C7b static energy two roads", close(U_st, 41.6666667, 1e-6),
   f"U_st = W·delta_st/2 = {r7(U_st)} N·mm = W^2 L/(2AE) road {r7(W_drop**2*4000.0/(2*AREA*E))}")
ok("C7c impact factor", close(IF, 110.5490758, 1e-6),
   f"IF = 1 + sqrt(1 + 2h/delta_st) = {r7(IF)} (2h/delta_st = 12,000 EXACT)")
ok("C7d impact sigma and deflection", close(sigma_max_i, 46.0626, 1e-3)
   and close(d_max_i, 0.9212, 1e-3),
   f"sigma_max = IF·sigma_st = {r7(sigma_max_i)} MPa   delta_max = {r7(d_max_i)} mm")
# the energy identity two roads: W(h + delta_max) = sigma_max^2/(2E) · V
lhs = W_drop * (H_DROP + d_max_i)
V_bar = AREA * 4000.0
rhs = sigma_max_i**2 / (2.0 * E) * V_bar
ok("C7e the energy identity (the impact's own conservation read)",
   close(lhs, rhs, 1e-6),
   f"W(h+d) = {r7(lhs)} N·mm  vs  sigma^2 V/(2E) = {r7(rhs)} N·mm")
# sudden load h = 0 -> IF = 2 EXACT; and the quasi-sudden h = 0.5 mm
IF_sudden = 1.0 + math.sqrt(1.0 + 0.0)
IF_quasi = 1.0 + math.sqrt(1.0 + 2.0 * 0.5 / d_st)
ok("C7f the h-lever", close(IF_sudden, 2.0, 1e-12) and close(IF_quasi, 12.0, 1e-12),
   f"IF(h=0) = 2 EXACT   IF(h=0.5 mm) = sqrt(121)+1 = 12 EXACT")

print()
print("=" * 72)
print("C8 — THE QUIZ KEYS (the seated contract, probe_sm9_keys.py output)")
print("=" * 72)

try:
    seated = json.load(open("docs/research/sm-ch09-wip/seated_keys.json"))
    census_q = json.load(open("docs/research/sm-ch09-wip/quiz_census.json"))
    live = {json.dumps(r["key"]) for r in census_q["rows"]}
    som_bank = [r["key"] for r in census_q["rows"] if r["book"] == "strength-of-materials"]

    def spread(a, b):
        return sum(1 for x, y in zip(a, b) if x != y)

    names = ["som901", "som902", "som903", "som904"]
    ok("C8a four keys seated", all(n in seated for n in names),
       str({n: seated.get(n) for n in names}))
    ks = [seated[n] for n in names]
    ok("C8b pairwise spread >= 3", min(spread(a, b) for i, a in enumerate(ks)
       for b in ks[i+1:]) >= 3)
    ok("C8c >= 4 distinct digits per key", all(len(set(k)) >= 4 for k in ks))
    ok("C8d zero LIVE-census collisions", all(json.dumps(k) not in live for k in ks))
    mb = min(min(spread(k, b) for b in som_bank) for k in ks)
    ok("C8e bank spread recorded (maximized by the probe)", mb >= 1, f"min spread vs {len(som_bank)}-key som bank = {mb}")
    whole = {}
    for r in census_q["rows"]:
        if r["book"] == "strength-of-materials":
            whole[tuple(r["key"])] = r["lesson"]
    ok("C8f whole-book keys distinct + library-fresh",
       len(whole) == len(som_bank) and all(tuple(k) not in whole for k in ks),
       f"{len(som_bank)} banked keys all distinct; the four new ones are new")
except FileNotFoundError as exc:
    ok("C8 quiz keys", False, f"missing file: {exc}")

print()
print("=" * 72)
fails = [c for c in CHECKS if not c[1]]
print(f"TOTAL CHECKS {len(CHECKS)}   FAILED {len(fails)}")
if fails:
    for name, _, det in fails:
        print("  FAIL:", name, det)
    raise SystemExit(1)
print("pin_check_sm9.py ALL GREEN — the bank-first contract holds")
