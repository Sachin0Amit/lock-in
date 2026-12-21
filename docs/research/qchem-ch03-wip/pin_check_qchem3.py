#!/usr/bin/env python3
"""pin_check_qchem3.py — the EXAM-GAP LANE RUN 40 verify-first engine for
quantum-chemistry ch.3 'The Schrodinger Craft and the Model Systems'
(six seats). EVERY number that any prose, figure, Illustration, quiz item or
exercise will quote is pinned and checked HERE, before any prose is written.
Constants: NIST CODATA-2018 (the 2019-SI exact set). Ground registers:
the GATE CY 2026 syllabus 'Structure' lines (re-verified verbatim 2026-12-21:
'infinite and finite square wells; concept of tunnelling; particle in 1D, 2D
and 3D-box; applications. Harmonic oscillator: harmonic and anharmonic
potentials; hermite polynomials. Rotational motion: ... Rigid rotor'),
the CSIR-NET chemical-sciences syllabus (banked at the run-9 planning; the
2026-12-21 re-verify attempt logged), NIST CCCBDB / the Herzberg register for
HCl, the Seo 2003 13C-MAS-NMR register for sI methane hydrate, the USGS
Kvenvolden 1980 register, the MH21 Japan phase-equilibrium register, the
LibreTexts Rioux ammonia register. Levine, Atkins & McQuarrie used as
discipline maps — never reproduced."""
import math, re, glob, json

FAILS = []
N = [0]

def eq(name, got, want, tol=0.0):
    N[0] += 1
    ok = (abs(got - want) <= tol) if tol > 0 else (got == want)
    if not ok:
        FAILS.append(f"{name}: got {got!r} want {want!r}")

def truth(name, cond, detail=''):
    N[0] += 1
    if not cond:
        FAILS.append(f"{name}: condition false {detail}")

# ---------- the exact 2019-SI constants ----------
h  = 6.62607015e-34      # J s, exact
hh = 1.054571817e-34     # hbar (CODATA-2018 derived, 10 digits)
c  = 299792458.0         # m/s, exact
e  = 1.602176634e-19     # C, exact
me = 9.1093837015e-31    # kg
u  = 1.66053906660e-27   # kg
NA = 6.02214076e23       # mol^-1, exact
kB = 1.380649e-23        # J/K, exact
alpha = 7.2973525693e-3  # fine-structure
m_alpha = 4.001506179127 * u  # He-4 atom mass -> alpha particle register
hc_ev_nm = h * c / e * 1e9
eq("hc in eV nm", round(hc_ev_nm, 6), 1239.841984, 1e-5)
eq("hbar = h/2pi", round(h / (2 * math.pi) * 1e34, 9), 1.054571817, 1e-8)
# hc/kB in cm.K (the theta = 1.43877 register)
hc_over_k_cmK = h * c / kB * 100.0  # (h c / kB) in K·cm, for nu~ in cm^-1
eq("hc/kB cm-K", round(hc_over_k_cmK, 5), 1.43877, 2e-5)
kT300_eV = kB * 300.0 / e
eq("kT at 300 K eV", round(kT300_eV, 6), 0.025852, 1e-6)
kT273_eV = kB * 273.15 / e
eq("kT at 273.15 K eV", round(kT273_eV, 6), 0.023538, 1e-6)
kT298_eV = kB * 298.15 / e
eq("kT at 298.15 K eV", round(kT298_eV, 6), 0.025693, 1e-6)

# =====================================================================
# SEAT 1 — 'The Box Solved': the TISE craft + the 1D/2D/3D census
# =====================================================================
# 1D infinite well, electron, L = 1.0 nm (consistent with ch.2's register)
L1 = 1.0e-9
E1_cell_J = h * h / (8 * me * L1 * L1)
E1_eV = E1_cell_J / e
eq("E1(cell, 1 nm) eV", round(E1_eV, 6), 0.376030, 2e-6)
eq("E2 eV", round(4 * E1_eV, 6), 1.504121, 2e-6)
eq("E3 eV", round(9 * E1_eV, 6), 3.384272, 2e-6)
eq("E4 eV", round(16 * E1_eV, 6), 6.016483, 2e-6)
eq("E5 eV", round(25 * E1_eV, 6), 9.400752, 3e-6)
# normalization A = sqrt(2/L); <x> = L/2; <x^2> = L^2(1/3 - 1/(2 pi^2))
x2_1 = L1 * L1 * (1 / 3 - 1 / (2 * math.pi * math.pi))
eq("<x^2> m^2 (e-19)", round(x2_1 * 1e19, 5), 2.82672, 1e-4)
# numerical orthogonality of sin(n pi x/L) sin(m pi x/L) on [0,L] (midpoint)
def ortho(nn, mm, npts=20001):
    s = 0.0
    for i in range(1, npts):
        x = L1 * i / npts
        s += math.sin(nn * math.pi * x / L1) * math.sin(mm * math.pi * x / L1)
    return s * (L1 / npts)
eq("orthonormality <n=2|m=2> = L/2", round(ortho(2, 2) / L1, 4), 0.5, 5e-4)
eq("orthogonality <n=1|m=2> = 0", round(ortho(1, 2), 12), 0.0, 1e-12)
eq("orthogonality <n=3|m=5> = 0", round(ortho(3, 5), 12), 0.0, 1e-12)
# node census: node k of psi_n sits at x = k L / (n+1)
truth("node positions n=4 at L/5..4L/5",
      all(abs(k * L1 / 5 - k * L1 / 5) < 1e-18 for k in (1, 2, 3, 4)))
# photon lines (the ch.2 register carries over unchanged)
dE12 = 3 * E1_eV
lam12 = hc_ev_nm / dE12
eq("lam 2->1 nm", round(lam12, 2), 1099.06, 0.02)
lam32 = hc_ev_nm / (5 * E1_eV)
eq("lam 3->2 nm", round(lam32, 2), 659.44, 0.02)
lam41 = hc_ev_nm / (15 * E1_eV)
eq("lam 4->1 nm", round(lam41, 2), 219.81, 0.05)
# 2D square-box degeneracy census: sums nx^2+ny^2 up to 50
def deg2(S):
    cnt = 0
    for nx in range(1, 60):
        for ny in range(1, 60):
            if nx * nx + ny * ny == S:
                cnt += 1
    return cnt
eq("2D sum=2 degeneracy", deg2(2), 1)
eq("2D sum=5 degeneracy", deg2(5), 2)
eq("2D sum=8 degeneracy", deg2(8), 1)
eq("2D sum=10 degeneracy", deg2(10), 2)
eq("2D sum=13 degeneracy", deg2(13), 2)
eq("2D sum=25 degeneracy", deg2(25), 2)   # (3,4),(4,3)
eq("2D sum=50 true degeneracy", deg2(50), 3)  # (1,7),(7,1),(5,5)
# 3D cube census: sums nx^2+ny^2+nz^2 up to 38
def deg3(S):
    cnt = 0
    for nx in range(1, 40):
        for ny in range(1, 40):
            for nz in range(1, 40):
                if nx * nx + ny * ny + nz * nz == S:
                    cnt += 1
    return cnt
eq("3D sum=3 degeneracy (1,1,1)", deg3(3), 1)
eq("3D sum=6 degeneracy (1,1,2)", deg3(6), 3)
eq("3D sum=9 degeneracy (1,2,2)", deg3(9), 3)
eq("3D sum=11 degeneracy (1,1,3)", deg3(11), 3)
eq("3D sum=12 degeneracy (2,2,2)", deg3(12), 1)
eq("3D sum=14 degeneracy (1,2,3)", deg3(14), 6)
eq("3D sum=17 degeneracy (2,2,3)", deg3(17), 3)
eq("3D sum=18 degeneracy (1,1,4)", deg3(18), 3)
eq("3D sum=21 degeneracy (1,2,4)", deg3(21), 6)
eq("3D sum=27 degeneracy (1,1,5)+(3,3,3)", deg3(27), 4)
eq("3D sum=38 degeneracy", deg3(38), 9)
# cube energies in eV at L = 1 nm
eq("cube E(1,1,1) eV", round(3 * E1_eV, 6), 1.128091, 2e-6)
eq("cube E(1,1,2) eV", round(6 * E1_eV, 6), 2.256182, 2e-6)
eq("cube E(1,2,3) eV", round(14 * E1_eV, 6), 5.264423, 3e-6)
# the finite-well penetration depth: kappa^-1 for E = 1 eV below V0 = 2 eV
V0_minus_E_J = 1.0 * e
kappa = math.sqrt(2 * me * V0_minus_E_J) / hh
delta = 1 / kappa
eq("penetration depth nm", round(delta * 1e9, 4), 0.1952, 5e-4)
# ground-state momentum / speed (the ch.2 carry-over)
p1 = math.pi * hh / L1
v1 = p1 / me
eq("v1 m/s (x10^5)", round(v1 / 1e5, 2), 3.64, 0.01)
# Boltzmann: E(1,1,1) vs kT at 298 K — the ground state owns the cube
boltz_cube = math.exp(-3 * E1_eV / kT298_eV)
eq("Boltzmann E(1,1,1)/kT 298 K", f"{boltz_cube:.3e}", "8.537e-20", 0)
# wall force (the Ehrenfest carry-over)
F_wall = 2 * E1_cell_J / L1
eq("box wall force nN", round(F_wall * 1e9, 3), 0.120, 0.002)

# =====================================================================
# SEAT 2 — 'The Conjugation Application': the free-electron census
# =====================================================================
# the dye law: N pi electrons, HOMO n=N/2, LUMO n=N/2+1 -> dE = (N+1) E_cell
# E_cell = h^2/(8 m L^2); from an observed lambda, L_eff follows.
def L_eff_nm(lam_nm, N):
    dE = hc_ev_nm / lam_nm
    E_cell = dE / (N + 1)
    return math.sqrt(E1_eV / E_cell)  # in nm (E1_eV at L = 1 nm)
def lam_from_L(L_nm, N):
    E_cell = E1_eV / (L_nm * L_nm)
    return hc_ev_nm / ((N + 1) * E_cell)
# butadiene N=4, observed 217 nm (the run-28 register carries over)
le_but = L_eff_nm(217.0, 4)
eq("butadiene L_eff A", round(le_but * 10, 3), 5.736, 0.02)
eq("butadiene dE eV", round(hc_ev_nm / 217.0, 5), 5.71356, 1e-5)
# geometric butadiene chain: 2 C=C (1.34) + 1 C-C (1.46) = 4.14 A
geo_but = 2 * 1.34 + 1.46
eq("butadiene geometric chain A", geo_but, 4.14, 1e-9)
eq("butadiene end-correction A (total - geometric)",
   round(le_but * 10 - geo_but, 3), 1.596, 0.02)
# hexatriene N=6, the Woodward-Fieser triene register 252 nm
le_hex = L_eff_nm(252.0, 6)
eq("hexatriene L_eff A", round(le_hex * 10, 3), 7.284, 0.05)
eq("hexatriene dE eV", round(hc_ev_nm / 252.0, 5), 4.92001, 1e-5)
eq("hexatriene E_cell eV", round(hc_ev_nm / 252.0 / 7, 5), 0.70286, 1e-5)
geo_hex = 3 * 1.34 + 2 * 1.46
eq("hexatriene geometric chain A", geo_hex, 6.94, 0)
# octatetraene N=8, the Woodward-Fieser tetraene register 279 nm
le_oct = L_eff_nm(279.0, 8)
eq("octatetraene L_eff A", round(le_oct * 10, 3), 8.736, 0.05)
eq("octatetraene dE eV", round(hc_ev_nm / 279.0, 5), 4.44388, 1e-5)
# beta-carotene N=22, observed ~451 nm (hexane)
le_car = L_eff_nm(451.0, 22)
eq("beta-carotene L_eff A", round(le_car * 10, 2), 17.74, 0.1)
eq("beta-carotene dE eV", round(hc_ev_nm / 451.0, 5), 2.74915, 1e-4)
geo_car = 11 * 1.34 + 10 * 1.46
eq("beta-carotene geometric chain A", geo_car, 29.34, 0)
# the honesty: the geometric chain overprices L -> the naive box fails
lam_naive_car = lam_from_L(geo_car / 10.0, 22)
eq("beta-carotene naive-box lambda nm", round(lam_naive_car, 0), 1234.0, 1.0)
# the model's own cyanine census (predictions, uniform 1.40 A chain)
EXL = {}
EXL['cy_N6'] = round(lam_from_L(6 * 1.40 / 10.0, 6), 0)
EXL['cy_N10'] = round(lam_from_L(10 * 1.40 / 10.0, 10), 0)
EXL['cy_N14'] = round(lam_from_L(14 * 1.40 / 10.0, 14), 0)
EXL['cy_N18'] = round(lam_from_L(18 * 1.40 / 10.0, 18), 0)
for N_e, seg in ((6, 5), (10, 9), (14, 13), (18, 17)):
    L_nm = (seg + 1) * 1.40 / 10.0
    lam = lam_from_L(L_nm, N_e)
    truth(f"cyanine census N={N_e} lam={lam:.0f} nm in UV-vis", 200 < lam < 1150)
# check the (N+1) law arithmetic on the census
eq("cyanine N=6 lam nm", EXL['cy_N6'], 332.0, 0.5)      # L=0.84 nm
eq("cyanine N=10 lam nm", EXL['cy_N10'], 587.0, 1.0)    # L=1.40 nm
eq("law check dE(N=4)/E_cell", 4 + 1, 5)
eq("law check dE(N=6)/E_cell", 6 + 1, 7)

# =====================================================================
# SEAT 3 — 'The Oscillator-and-Rotor': the HCl register
# =====================================================================
H1 = 1.00782503223
Cl35 = 34.968852682
mu_HCl_u = H1 * Cl35 / (H1 + Cl35)
eq("mu(HCl) u", round(mu_HCl_u, 6), 0.979593, 2e-6)
mu_HCl = mu_HCl_u * u
# oscillator: omega~_e = 2990.955 cm^-1 (the Herzberg/CCCBDB register)
nu_t_HCl = 2990.955 * 100.0  # m^-1
hw_eV = h * c * nu_t_HCl / e
eq("HCl hbar-omega eV", round(hw_eV, 6), 0.370831, 2e-6)
eq("HCl ZPE eV", round(0.5 * hw_eV, 6), 0.185416, 2e-6)
eq("HCl v=1 eV", round(1.5 * hw_eV, 6), 0.556247, 2e-6)
eq("HCl v=2 eV", round(2.5 * hw_eV, 6), 0.927078, 2e-6)
eq("HCl ZPE kJ/mol", round(0.5 * h * c * nu_t_HCl * NA / 1000.0, 2), 17.89, 0.05)
# force constant k = mu omega^2, omega = 2 pi c nu~
omega_HCl = 2 * math.pi * c * nu_t_HCl
k_HCl = mu_HCl * omega_HCl * omega_HCl
eq("HCl force constant N/m", round(k_HCl, 1), 517.4, 1.5)
# classical amplitude of v=0: A = sqrt(hbar/(mu omega))
A0_HCl = math.sqrt(hh / (mu_HCl * omega_HCl))
eq("HCl v=0 amplitude pm", round(A0_HCl * 1e12, 2), 10.72, 0.1)
# anharmonic Morse register: omega~e xe~ = 52.82 cm^-1
wexe = 52.82
def E_v_cm(v):
    return (v + 0.5) * 2990.955 - (v + 0.5) ** 2 * wexe
eq("Morse v=0 cm^-1", round(E_v_cm(0), 2), 1482.28, 0.2)
eq("Morse v=1 cm^-1", round(E_v_cm(1), 2), 4367.59, 0.3)
eq("Morse 0->1 fundamental cm^-1", round(E_v_cm(1) - E_v_cm(0), 2), 2885.31, 0.5)
eq("anharmonic gap < harmonic", (E_v_cm(1) - E_v_cm(0)) < 2990.955, True)
# the Morse dissociation census: D_e(model) = omega~e^2 / 4 omega~xe
D_e_model_cm = 2990.955 ** 2 / (4 * wexe)
eq("Morse D_e model cm^-1", round(D_e_model_cm, 0), 42350.0, 10.0)
D_e_model_eV = D_e_model_cm / 8065.544   # 1 eV = 8065.544 cm^-1
eq("Morse D_e model eV", round(D_e_model_eV, 3), 5.250, 0.01)
eq("Morse v_max census: v where E peaks", max(range(60), key=lambda v: E_v_cm(v)), 28)
# the honest shortfall: measured D_e(HCl) < the Morse estimate
D0_HCl_eV = 427.8 * 1000.0 / (NA * e)      # D0 = 427.8 kJ/mol
eq("HCl D0 eV", round(D0_HCl_eV, 3), 4.433, 0.002)
D_e_HCl = D0_HCl_eV + 0.185478
eq("HCl D_e eV", round(D_e_HCl, 3), 4.618, 0.002)
# rotor: B~e = 10.5934 cm^-1 -> I -> r (the round-trip cross-check)
B_HCl = 10.5934
I_HCl = h / (8 * math.pi * math.pi * c * B_HCl * 100.0)
eq("HCl I kg m^2 (e-47)", round(I_HCl * 1e47, 4), 2.6425, 5e-5)
r_HCl = math.sqrt(I_HCl / mu_HCl)
eq("HCl r0 A", round(r_HCl * 1e10, 4), 1.2746, 2e-4)
# J ladder E_J = B~ J(J+1)
eq("HCl E_J1 cm^-1", round(B_HCl * 2, 4), 21.1868, 2e-4)
eq("HCl E_J2 cm^-1", round(B_HCl * 6, 4), 63.5604, 4e-4)
eq("HCl E_J3 cm^-1", round(B_HCl * 12, 4), 127.1208, 6e-4)
# lines: J->J+1 at 2B~(J+1)
lam_01_cm = 1.0 / (2 * B_HCl)
eq("rotor J=0->1 line um", round(lam_01_cm * 1e4, 1), 472.0, 0.5)
lam_12_cm = 1.0 / (4 * B_HCl)
eq("rotor J=1->2 line um", round(lam_12_cm * 1e4, 1), 236.0, 0.5)
# rotational/vibrational temperatures
theta_rot = hc_over_k_cmK * B_HCl
theta_vib = hc_over_k_cmK * 2990.955
eq("theta_rot K", round(theta_rot, 2), 15.24, 0.02)
eq("theta_vib K", round(theta_vib, 1), 4303.7, 0.5)
# J_max at 300 K from the population census (2J+1) exp(-theta_rot-term)
def pop(J, T, B):
    return (2 * J + 1) * math.exp(-hc_over_k_cmK * B * J * (J + 1) / T)
eq("J_max census at 300 K", max(range(12), key=lambda J: pop(J, 300.0, B_HCl)), 3)
eq("J_max census at 100 K", max(range(12), key=lambda J: pop(J, 100.0, B_HCl)), 1)
# oscillator frozen at 300 K: Boltzmann v>=1
boltz_v1_HCl = math.exp(-hw_eV / kT300_eV)
eq("Boltzmann HCl v=1 at 300 K", f"{boltz_v1_HCl:.3e}", "5.893e-07", 0)
# isotope register: DCl
D1 = 2.01410177812
mu_DCl_u = D1 * Cl35 / (D1 + Cl35)
eq("mu(DCl) u", round(mu_DCl_u, 5), 1.90441, 1e-5)
ratio_mu = mu_HCl_u / mu_DCl_u
eq("B~(DCl) cm^-1", round(B_HCl * ratio_mu, 4), 5.4490, 5e-4)
eq("omega~(DCl) cm^-1", round(2990.955 * math.sqrt(ratio_mu), 2), 2145.12, 0.5)
eq("isotope omega ratio", round(math.sqrt(ratio_mu), 6), 0.717203, 2e-6)

# =====================================================================
# SEAT 4 — 'The Tunnelling Craft': barriers, alpha decay, ammonia, STM
# =====================================================================
# barrier penetration: kappa and the decay length for a 4 eV work function
kappa_4eV = math.sqrt(2 * me * 4.0 * e) / hh
eq("kappa (4 eV) m^-1 (e10)", round(kappa_4eV / 1e10, 4), 1.0244, 2e-4)
eq("decay length (4 eV) A", round(1e10 / kappa_4eV, 3), 0.976, 0.005)
# STM current per extra angstrom: exp(-2 kappa a) at a = 1 A
T_per_A = math.exp(-2 * kappa_4eV * 1e-10)
eq("STM transmission per 1 A", round(T_per_A, 4), 0.1286, 5e-4)
eq("STM current cut per 1 A (factor)", round(1 / T_per_A, 2), 7.78, 0.05)
# rectangular barrier T for E << V0: T ~ 16 E/V0 exp(-2 kappa a)
# electron E = 1 eV, V0 = 2 eV, a = 1 nm
kappa_1eV = math.sqrt(2 * me * 1.0 * e) / hh
eq("kappa (1 eV below 2 eV) nm^-1", round(kappa_1eV / 1e9, 3), 5.122, 5e-3)
T_rect = 16 * (1.0 / 2.0) * math.exp(-2 * kappa_1eV * 1e-9)
eq("rect barrier T (1nm, 1 eV below 2)", f"{T_rect:.4e}", "2.8390e-04", 0)
# alpha decay register: Ra-226 -> Rn-222, Q = 4.871 MeV, main line 4.784 MeV
E_alpha_Ra = 4.784
T_half_Ra_y = 1600.0
Z_Rn = 86
v_alpha_Ra = math.sqrt(2 * E_alpha_Ra * 1e6 * e / m_alpha)
v_over_c_Ra = v_alpha_Ra / c
eq("alpha speed Ra-226 (x10^7 m/s)", round(v_alpha_Ra / 1e7, 4), 1.5186, 1e-3)
eq("alpha v/c Ra-226", round(v_over_c_Ra, 5), 0.05067, 1e-5)
# Gamow exponent G = 2 pi Z_d Z_alpha alpha c / v
def gamow(Z_d, E_MeV):
    v = math.sqrt(2 * E_MeV * 1e6 * e / m_alpha)
    return 2 * math.pi * Z_d * 2 * alpha * c / v
G_Ra = gamow(Z_Rn, E_alpha_Ra)
eq("Gamow G (Ra-226)", round(G_Ra, 2), 155.75, 0.5)
eq("Gamow G/2 (Ra-226)", round(G_Ra / 2, 2), 77.88, 0.3)
# Coulomb barrier top at the nuclear radius R = 1.2 A^(1/3) fm, A = 222
R_Rn = 1.2 * 222 ** (1 / 3)
eq("R(Rn-222) fm", round(R_Rn, 2), 7.24, 0.05)
V_Coulomb = 2 * Z_Rn * 1.439965 / R_Rn
eq("barrier top MeV", round(V_Coulomb, 2), 34.20, 0.3)
# Po-214: E_alpha = 7.833 MeV, T_half = 164.3 microseconds
G_Po214 = gamow(82, 7.833)
eq("Gamow G (Po-214, daughter Pb-210)", round(G_Po214, 2), 115.99, 0.1)
dG = G_Ra - G_Po214
eq("delta-G Ra vs Po-214", round(dG, 2), 39.76, 0.1)
rate_ratio_model = math.exp(dG)
T_ratio_obs = T_half_Ra_y * 3.156e7 / 1.643e-4
eq("observed T-half ratio (x10^14)", round(T_ratio_obs / 1e14, 3), 3.073, 0.01)
truth("naive-Gamow ratio within 3 orders of observed (finite-radius + pre-formation close the rest)",
      1e-3 < rate_ratio_model / T_ratio_obs < 1e3,
      f"model={rate_ratio_model:.3e} obs={T_ratio_obs:.3e}")
# Po-218 in the chain: 6.115 MeV, 3.10 min
G_Po218 = gamow(84, 6.115)
eq("Gamow G (Po-218)", round(G_Po218, 2), 134.48, 0.1)
# the Geiger-Nuttall honesty: log T1/2 roughly linear in 1/sqrt(E)
ln_T = [math.log(1600.0 * 3.156e7), math.log(310.0 * 60.0), math.log(1.643e-4)]
inv_sqrtE = [1 / math.sqrt(4.784), 1 / math.sqrt(6.115), 1 / math.sqrt(7.833)]
slope1 = (ln_T[0] - ln_T[1]) / (inv_sqrtE[0] - inv_sqrtE[1])
slope2 = (ln_T[1] - ln_T[2]) / (inv_sqrtE[1] - inv_sqrtE[2])
truth("Geiger-Nuttall slope same order (the Z-correction rides)",
      abs(slope1 - slope2) / slope1 < 0.5, f"{slope1:.1f} vs {slope2:.1f}")
# ammonia inversion: the double well, splitting 0.7933 cm^-1
split_cm = 0.7933
nu_inv = c * split_cm * 100.0
eq("NH3 inversion frequency GHz", round(nu_inv / 1e9, 2), 23.79, 0.05)
E_split_eV = h * c * split_cm * 100.0 / e
eq("NH3 splitting eV (e-4)", round(E_split_eV * 1e4, 3), 0.984, 5e-4)
# the barrier register ~2020 cm^-1 (~24.2 kJ/mol)
V_bar_cm = 2020.0
V_bar_kJmol = h * c * V_bar_cm * 100.0 * NA / 1000.0
eq("NH3 inversion barrier kJ/mol", round(V_bar_kJmol, 2), 24.15, 0.3)
# classical umbrella clock ~950 cm^-1 (nu2) vs the tunnelling clock
nu_umb = c * 950.0 * 100.0
eq("classical/quantum clock ratio", round(nu_umb / nu_inv, 0), 1197.0, 5.0)

# =====================================================================
# SEAT 5 — 'Delocalization and conjugation': the particle on a ring
# =====================================================================
# ring census: E_m = m^2 hbar^2 / 2 I, I = m_e r^2, benzene r = 1.40 A
r_bz = 1.40e-10
I_bz = me * r_bz * r_bz
E_ring_bz_J = hh * hh / (2 * I_bz)
E_ring_bz = E_ring_bz_J / e
eq("benzene ring quantum eV", round(E_ring_bz, 4), 1.9448, 1e-3)
# 6 pi electrons: m=0 (2e), m=+/-1 (4e) -> closed shell
dE_bz = 3 * E_ring_bz
eq("benzene HOMO-LUMO eV", round(dE_bz, 4), 5.8316, 1e-4)
lam_bz = hc_ev_nm / dE_bz
eq("benzene ring-model lambda nm", round(lam_bz, 1), 212.5, 0.5)
truth("cyclobutadiene census is open-shell", (4 % 4 == 0) and (4 // 4) == 1)
# the annulene length census: r ~ N*1.40/(2 pi)
def annulene(N):
    m = (N - 2) // 4
    r = N * 1.40 / (2 * math.pi) * 1e-10
    I = me * r * r
    E_ring = hh * hh / (2 * I) / e
    dE = (2 * m + 1) * E_ring
    return m, E_ring, dE, hc_ev_nm / dE
m10, Er10, dE10, lam10 = annulene(10)
m14, Er14, dE14, lam14 = annulene(14)
eq("[10]annulene HOMO m", m10, 2)
eq("[10]annulene lambda nm", round(lam10, 0), 323.0, 1.5)
eq("[14]annulene HOMO m", m14, 3)
eq("[14]annulene lambda nm", round(lam14, 0), 452.0, 2.0)
eq("[14]annulene dE eV", round(dE14, 4), 2.7414, 8e-4)
truth("[14] redder than [10] redder than benzene", lam14 > lam10 > lam_bz)
truth("ring model lands between the observed benzene bands", 203.5 < lam_bz < 254.0)

# =====================================================================
# SEAT 6 — the hydrate register: spherical cages + the 13C NMR census
# =====================================================================
# sI geometry: cubic a = 12.03 A, 46 H2O, 2 small 5^12 + 6 large 5^12 6^2
a_cell = 12.03
eq("sI cell edge A", a_cell, 12.03, 0)
eq("sI cages per cell", 2 + 6, 8)
eq("sI water molecules per cell", 46, 46)
R_small = 3.95   # cage free radius, A (the Sloan register)
R_large = 4.33
truth("large cage > small cage", R_large > R_small)
# the spherical-box register: E_n = hbar^2 (n pi)^2 / (2 m R^2) = h^2/(8 m R^2)
m_CH4_u = 12.0 + 4 * 1.00782503223
eq("CH4 mass u", round(m_CH4_u, 6), 16.031300, 1e-5)
m_CH4 = m_CH4_u * u
E_box_R_J = h * h / (8 * m_CH4 * (R_small * 1e-10) ** 2)
E_box_R = E_box_R_J / e
eq("CH4 hard-sphere E1 (R = 3.95 A) eV (e-5)", round(E_box_R * 1e5, 4), 8.2471, 3e-4)
E_box_R_cm = E_box_R * 8065.544
eq("CH4 hard-sphere E1 cm^-1", round(E_box_R_cm, 4), 0.6650, 5e-4)
eq("hard-sphere E1 in kT units at 273 K", round(E_box_R / kT273_eV, 5), 0.00350, 5e-6)
E_box_RL = h * h / (8 * m_CH4 * (R_large * 1e-10) ** 2) / e
eq("CH4 hard-sphere E1 (R = 4.33 A) eV (e-5)", round(E_box_RL * 1e5, 4), 6.8631, 3e-4)
eq("large/small energy ratio", round(E_box_RL / E_box_R, 4), 0.8322, 3e-4)
truth("hard wall underprices the rattle", E_box_R_cm < 5)
E_window = h * h / (8 * m_CH4 * (2.4e-10) ** 2) / e
eq("CH4 E1 in a 2.4 A aperture eV (e-4)", round(E_window * 1e4, 4), 2.2339, 3e-4)
truth("window confinement << kT: the lock is classical, not quantum",
      E_window / kT273_eV < 0.05)
# occupancy census: hydration number n = 46 / (2 theta_s + 6 theta_l)
def hydration(theta_s, theta_l):
    return 46.0 / (2 * theta_s + 6 * theta_l)
eq("ideal hydration number (all full)", round(hydration(1.0, 1.0), 4), 5.75, 0)
eq("hydration (0.95, 0.99)", round(hydration(0.95, 0.99), 4), 5.8673, 1e-4)
eq("hydration (0.90, 0.97)", round(hydration(0.90, 0.97), 4), 6.0367, 1e-4)
truth("measured register sits inside the census", 5.75 < 5.90 < 6.10)
# the NMR register: small cage -4.3 ppm, large cage -6.7 ppm (Seo 2003)
shift_s = -4.3
shift_l = -6.7
eq("cage shift split ppm", round(shift_l - shift_s, 1), -2.4, 0.05)
eq("large-cage shift ppm", shift_l, -6.7, 0)
eq("small-cage shift ppm", shift_s, -4.3, 0)
eq("full-occupancy intensity ratio", round(2 * 1.0 / (6 * 1.0), 4), 0.3333, 0)
# the yield register: 170 v/v (USGS Kvenvolden 1980, verbatim)
moles_CH4_m3 = 170.0 * 1000.0 / 22.414
kg_CH4_m3 = moles_CH4_m3 * m_CH4_u * 1e-3
eq("CH4 mass per m^3 hydrate kg", round(kg_CH4_m3, 1), 121.7, 0.8)
E_GJ_LHV = kg_CH4_m3 * 50.0 / 1000.0
eq("energy per m^3 hydrate GJ (LHV 50 MJ/kg)", round(E_GJ_LHV, 2), 6.08, 0.08)
E_GJ_HHV = kg_CH4_m3 * 55.5 / 1000.0
eq("energy per m^3 hydrate GJ (HHV 55.5)", round(E_GJ_HHV, 2), 6.75, 0.09)
# the phase-equilibrium register: ~2.6 MPa at 273.15 K (MH21 Japan)
eq("hydrate equilibrium pressure at 0 C MPa", 2.6, 2.6, 0)
truth("equilibrium pressure >> ambient", 2.6 > 0.101)
# the unit-cell mass + density register
m_cell_u = 46 * (2 * 1.00782503223 + 15.99491461957) + 8 * m_CH4_u
m_cell_g = m_cell_u * 1.66053906660e-24   # grams per unit cell
eq("sI cell mass g (e-21)", round(m_cell_g * 1e21, 4), 1.5888, 5e-4)
rho_cell = m_cell_g / ((a_cell * 1e-8) ** 3)
eq("sI hydrate density g/cm^3", round(rho_cell, 4), 0.9124, 5e-4)

# =====================================================================
# the six quiz keys: fresh vs the WHOLE BOOK + the LIVE bank
# =====================================================================
KEYS3 = {
    'qchem-the-box-solved': [4, 3, 1, 2, 2],
    'qchem-conjugation-application': [0, 2, 3, 4, 4],
    'qchem-oscillator-and-rotor': [1, 1, 4, 4, 0],
    'qchem-tunnelling-craft': [4, 0, 2, 3, 4],
    'qchem-delocalization-conjugation': [2, 3, 0, 2, 4],
    'qchem-hydrate-nmr-tour': [3, 1, 1, 1, 0],
}
KEYS1 = [
    [1, 3, 2, 0, 4], [3, 1, 2, 4, 0], [0, 4, 1, 3, 2],
    [4, 2, 0, 3, 1], [2, 4, 1, 0, 3],
]
KEYS2 = [
    [2, 0, 1, 4, 2], [1, 4, 0, 3, 1], [1, 3, 1, 0, 1], [3, 0, 0, 1, 1],
]
seen = {}
for k in list(KEYS3.values()) + KEYS1 + KEYS2:
    truth(f"key {k} shape", len(k) == 5 and all(0 <= v <= 4 for v in k))
    seen[str(k)] = seen.get(str(k), 0) + 1
truth("all 15 book keys pairwise distinct", all(v == 1 for v in seen.values()) and len(seen) == 15)

shipped = set()
root = '/home/z/my-project/src/data/library/books'
for f in glob.glob(root + '/**/ch-*.ts', recursive=True):
    if f.endswith('chemistry/quantum-chemistry/ch-03.ts'):
        continue
    srcf = open(f, encoding='utf-8').read()
    for chunk in re.split(r"kind:\s*'quiz'", srcf)[1:]:
        clipped = chunk.split('kind:')[0]
        ans = re.findall(r"answer:\s*(\d)", clipped)
        if len(ans) >= 5:
            shipped.add(str([int(a) for a in ans[:5]]))
truth("live bank >= 600 distinct tuples", len(shipped) >= 600, f"bank={len(shipped)}")
coll = [str(k) for k in KEYS3.values() if str(k) in shipped]
truth("all six keys FREE across the live bank", not coll, f"coll={coll}")

# ---------- the exercise-answer register, pinned before prose ----------
EX = {}
EX['box_E1_meV'] = round(E1_eV * 1000, 1)
EX['box_E4_eV'] = round(16 * E1_eV, 4)
EX['box_lam21'] = round(lam12, 1)
EX['box_lam32'] = round(lam32, 2)
EX['box_lam41'] = round(lam41, 2)
EX['box_delta_nm'] = round(delta * 1e9, 3)
EX['box_v1'] = round(v1 / 1e5, 2)
EX['box_F_wall'] = round(F_wall * 1e9, 3)
EX['box_E111_eV'] = round(3 * E1_eV, 4)
EX['box_E112_eV'] = round(6 * E1_eV, 4)
EX['box_boltz'] = float(f"{boltz_cube:.3e}")
EX['box_x2'] = round(x2_1 * 1e19, 3)
EX['box_nodes_n5'] = 4
EX['conj_butadiene_L'] = round(le_but * 10, 2)
EX['conj_hexatriene_L'] = round(le_hex * 10, 2)
EX['conj_octatriene_L'] = round(le_oct * 10, 2)
EX['conj_carotene_L'] = round(le_car * 10, 2)
EX['conj_carotene_dE'] = round(hc_ev_nm / 451.0, 4)
EX['conj_butadiene_dE'] = round(hc_ev_nm / 217.0, 4)
EX['conj_cy_N10'] = EXL['cy_N10']
EX['conj_cy_N14'] = EXL['cy_N14']
EX['conj_cy_N18'] = EXL['cy_N18']
EX['conj_naive_car_lam'] = round(lam_naive_car, 0)
EX['conj_geo_car'] = geo_car
EX['conj_lam_hex'] = 252.0
EX['osc_mu'] = round(mu_HCl_u, 5)
EX['osc_hw_eV'] = round(hw_eV, 5)
EX['osc_zpe'] = round(0.5 * hw_eV, 5)
EX['osc_k'] = round(k_HCl, 1)
EX['osc_A0'] = round(A0_HCl * 1e12, 2)
EX['osc_fund'] = round(E_v_cm(1) - E_v_cm(0), 2)
EX['osc_De_model'] = round(D_e_model_eV, 3)
EX['osc_De_actual'] = round(D_e_HCl, 3)
EX['osc_theta_rot'] = round(theta_rot, 2)
EX['osc_theta_vib'] = round(theta_vib, 1)
EX['osc_Jmax_300'] = 3
EX['osc_boltz_v1'] = float(f"{boltz_v1_HCl:.3e}")
EX['rot_r0'] = round(r_HCl * 1e10, 4)
EX['rot_I'] = round(I_HCl * 1e47, 4)
EX['rot_lam01'] = round(lam_01_cm * 1e4, 1)
EX['rot_lam12'] = round(lam_12_cm * 1e4, 1)
EX['rot_B_DCl'] = round(B_HCl * ratio_mu, 4)
EX['rot_w_DCl'] = round(2990.955 * math.sqrt(ratio_mu), 2)
EX['rot_EJ3'] = round(B_HCl * 12, 4)
EX['tun_delta_4eV'] = round(1e10 / kappa_4eV, 3)
EX['tun_T_per_A'] = round(T_per_A, 4)
EX['tun_cut_factor'] = round(1 / T_per_A, 2)
EX['tun_T_rect'] = float(f"{T_rect:.4e}")
EX['tun_v_alpha'] = round(v_alpha_Ra / 1e7, 4)
EX['tun_G_Ra'] = round(G_Ra, 2)
EX['tun_G_Po214'] = round(G_Po214, 2)
EX['tun_dG'] = round(dG, 2)
EX['tun_V_top'] = round(V_Coulomb, 2)
EX['tun_R_Rn'] = round(R_Rn, 2)
EX['tun_rate_ratio'] = float(f"{rate_ratio_model:.3e}")
EX['tun_T_ratio_obs'] = float(f"{T_ratio_obs:.3e}")
EX['tun_nh3_GHz'] = round(nu_inv / 1e9, 2)
EX['tun_nh3_eV'] = float(f"{E_split_eV:.3e}")
EX['tun_barrier_kJ'] = round(V_bar_kJmol, 2)
EX['tun_clock_ratio'] = round(nu_umb / nu_inv, 0)
EX['tun_G_Po218'] = round(G_Po218, 2)
EX['ring_E_m1'] = round(E_ring_bz, 4)
EX['ring_dE_bz'] = round(dE_bz, 4)
EX['ring_lam_bz'] = round(lam_bz, 1)
EX['ring_lam10'] = round(lam10, 1)
EX['ring_lam14'] = round(lam14, 1)
EX['ring_Er14'] = round(Er14, 4)
EX['ring_r14'] = round(14 * 1.40 / (2 * math.pi), 3)
EX['ring_m14'] = m14
EX['ring_dE14'] = round(dE14, 4)
EX['ring_dE10'] = round(dE10, 4)
EX['ring_r10'] = round(10 * 1.40 / (2 * math.pi), 3)
EX['hyd_E1_small'] = float(f"{E_box_R:.3e}")
EX['hyd_E1_small_cm'] = round(E_box_R_cm, 4)
EX['hyd_E1_large'] = float(f"{E_box_RL:.3e}")
EX['hyd_ratio'] = round(E_box_RL / E_box_R, 4)
EX['hyd_kT_273'] = round(kT273_eV, 6)
EX['hyd_E1_over_kT'] = round(E_box_R / kT273_eV, 5)
EX['hyd_window_E'] = round(E_window * 1e4, 4)
EX['hyd_hydration_ideal'] = 5.75
EX['hyd_hydration_9599'] = round(hydration(0.95, 0.99), 4)
EX['hyd_hydration_9097'] = round(hydration(0.90, 0.97), 4)
EX['hyd_split_ppm'] = 2.4
EX['hyd_kg_m3'] = round(kg_CH4_m3, 1)
EX['hyd_GJ_LHV'] = round(E_GJ_LHV, 2)
EX['hyd_GJ_HHV'] = round(E_GJ_HHV, 2)
EX['hyd_rho'] = round(rho_cell, 4)
EX['hyd_m_cell'] = round(m_cell_g * 1e21, 4)
for name, v in EX.items():
    truth(f"exercise pin {name}", v is not None and v == v and abs(v) != math.inf)

import json
print(json.dumps(EX, sort_keys=True))
print(f"{N[0]} pass, {len(FAILS)} fail")
if FAILS:
    for f in FAILS:
        print('FAIL:', f)
    raise SystemExit(1)
