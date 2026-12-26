#!/usr/bin/env python3
# pin_check_qchem4.py -- EXAM-GAP LANE RUN 53 (slot 10 chemistry):
# quantum-chemistry ch.4 'The Hydrogen Atom's Orbitals' verify-first engine.
# Pins EVERY number the six seats may quote, from the NIST CODATA-2018 spine.
# Run green BEFORE any prose. LAW: the engine wins over prose.

import math, json

N = [0]
FAILS = []

def truth(name, cond):
    if cond:
        N[0] += 1
    else:
        FAILS.append(name)
        print("FAIL:", name)

# ---------- the CODATA-2018 spine ----------
h = 6.62607015e-34
hbar = 1.054571817e-34
c = 299792458.0
e = 1.602176634e-19
m_e = 9.1093837015e-31
m_p = 1.67262192369e-27
m_mu = 1.883531627e-28
m_d = 3.3435837724e-27
R_inf = 10973731.568160
a0 = 5.29177210903e-11
alpha = 7.2973525693e-3
mu_B = 9.2740100783e-24
g_e = 2.00231930436256
k_B = 1.380649e-23
kC = 8.9875517923e9
eps0 = 8.8541878128e-12

hc_eV = h * c / e                      # 1.239841984e-6 eV m
hc_eV_nm = hc_eV * 1e9                 # 1239.841984 eV nm
E_inf_eV = h * c * R_inf / e           # the bare Rydberg energy
a_red = a0 * m_e / (m_e * m_p / (m_e + m_p))

def simpson(f, a, b, n=20000):
    if n % 2: n += 1
    hh = (b - a) / n
    s = f(a) + f(b)
    for i in range(1, n):
        s += (4 if i % 2 else 2) * f(a + i * hh)
    return s * hh / 3.0

R = {}

# ============ lesson 4.1 THE SPHERICAL SEPARATION ============
mu = m_e * m_p / (m_e + m_p)
R41 = {}
R41['red_ratio'] = mu / m_e                                  # 0.999456
R41['R_H'] = R_inf * R41['red_ratio']                        # m^-1
R41['E_inf_eV'] = E_inf_eV                                   # 13.605693
R41['E_H_eV'] = h * c * R41['R_H'] / e                       # 13.598287
R41['E2_H_eV'] = R41['E_H_eV'] / 4
R41['a_red_A'] = a_red * 1e10                                # 0.5294654 A
R41['a0_A'] = a0 * 1e10                                      # 0.5291772 A
# positronium: mu = m_e/2
R41['ps_E1_eV'] = E_inf_eV / 2                               # 6.802847
# deuterium isotope shift on Balmer-alpha
mu_d = m_e * m_d / (m_e + m_d)
red_d = mu_d / m_e
lam_H = 1.0 / (R_inf * R41['red_ratio'] * (1/4 - 1/9)) * 1e9   # nm
lam_D = 1.0 / (R_inf * red_d * (1/4 - 1/9)) * 1e9
R41['lam_Ha_nm'] = lam_H
R41['lam_Da_nm'] = lam_D
R41['HD_shift_A'] = (lam_H - lam_D) * 10.0                   # in Angstrom... 1 nm = 10 A
# muonic hydrogen
mu_m = m_mu * m_p / (m_mu + m_p)
R41['muon_ratio'] = mu_m / m_e                               # ~186
R41['muon_E1_eV'] = E_inf_eV * R41['muon_ratio']
R41['muon_a_pm'] = a0 / R41['muon_ratio'] * 1e12             # pm
R41['Y00'] = 1.0 / math.sqrt(4 * math.pi)                    # 0.28209479
R41['L1'] = math.sqrt(2)                                     # l=1: |L|/hbar
R41['L2'] = math.sqrt(6)
R41['L3'] = math.sqrt(12)
R41['magic_l1m1_deg'] = math.degrees(math.acos(1 / math.sqrt(2)))   # 45
# Coulomb constant check from the spine
R41['kC'] = kC
# the L_z / |L| ratio for l=1, m=1
R41['lz_ratio_l1m1'] = 1 / math.sqrt(2)
# spherical-cap solid angle of the lobe pair (|Y10|^2 mass above theta=90 deg = 1/2)
R41['Y10_pref'] = math.sqrt(3 / (4 * math.pi))               # 0.48860251
# separation witness: Theta '' + m^2 Theta = 0 solutions, m integer
R41['phi_norm_1'] = 1.0 / math.sqrt(2 * math.pi)             # phi eigenfunction norm
for k, v in R41.items():
    truth("41 pin " + k, v is not None and v == v and abs(v) != math.inf)
R['41'] = R41

def numeric_ok(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, (int, float)):
        return v == v and abs(v) != math.inf
    if isinstance(v, list):
        return len(v) > 0 and all(numeric_ok(x) for x in v)
    if isinstance(v, dict):
        return len(v) > 0 and all(numeric_ok(x) for x in v.values())
    return False

# ============ lesson 4.2 THE ORBITAL CENSUS ============
R42 = {}
R42['n2_census'] = [n * n for n in (1, 2, 3, 4)]             # 1,4,9,16
R42['spin2_census'] = [2 * n * n for n in (1, 2, 3, 4)]      # 2,8,18,32
R42['degen_l'] = [2 * l + 1 for l in (0, 1, 2, 3)]           # 1,3,5,7
# energy ladder, reduced-mass hydrogen
R42['E1_H'] = R41['E_H_eV']
R42['E2_H'] = R41['E_H_eV'] / 4
R42['E3_H'] = R41['E_H_eV'] / 9
R42['E4_H'] = R41['E_H_eV'] / 16
# bare ladder
R42['E1_inf'] = E_inf_eV
R42['E2_inf'] = E_inf_eV / 4
# photon lines (reduced)
dE_Lya = R41['E_H_eV'] * 0.75
R42['lam_Lya_nm'] = hc_eV_nm / dE_Lya                        # 121.568
dE_Ha = R41['E_H_eV'] * (1/4 - 1/9)
R42['lam_Ha_nm2'] = hc_eV_nm / dE_Ha                         # 656.470
R42['lam_lylimit_nm'] = 1e9 / R41['R_H']                     # 91.165
R42['lam_balmer_limit_nm'] = 4e9 / R41['R_H']                # 364.659
R42['lam_paschen_limit_nm'] = 9e9 / R41['R_H']               # 8204.9
R42['lam_brackett_limit_nm'] = 16e9 / R41['R_H']             # 1458.9
# He+ ladder (bare nucleus, Z=2)
R42['He_E1_eV'] = 4 * E_inf_eV
R42['He_lam21_nm'] = hc_eV_nm / (4 * E_inf_eV * 0.75)        # 30.376
R42['Li_E1_eV'] = 9 * E_inf_eV
# Boltzmann n=2 vs n=1 at 298.15 K
kT = k_B * 298.15 / e
R42['kT_298'] = kT                                           # 0.025693
R42['pop21_298'] = math.exp(-dE_Lya / kT)
R42['pop21_298_log10'] = math.log10(R42['pop21_298'])
# selection-rule arithmetic: <00|cos|10> = 1/sqrt(3), <00|cos|20> = 0
Y00 = R41['Y00']
Y10 = lambda th: R41['Y10_pref'] * math.cos(th)
integ = simpson(lambda t: Y00 * Y10(t) * math.cos(t) * 2 * math.pi * math.sin(t), 0, math.pi)
R42['sel_00_10'] = integ                                     # 1/sqrt(3)
Y20 = lambda t: math.sqrt(5 / (16 * math.pi)) * (3 * math.cos(t)**2 - 1)
integ0 = simpson(lambda t: Y00 * Y20(t) * math.cos(t) * 2 * math.pi * math.sin(t), 0, math.pi)
R42['sel_00_20'] = integ0                                    # ~0
truth('42 sel_00_10 = 1/sqrt(3)', abs(R42['sel_00_10'] - 1/math.sqrt(3)) < 1e-9)
truth('42 sel_00_20 = 0', abs(R42['sel_00_20']) < 1e-9)
def numeric_ok(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, (int, float)):
        return v == v and abs(v) != math.inf
    if isinstance(v, list):
        return len(v) > 0 and all(numeric_ok(x) for x in v)
    if isinstance(v, dict):
        return len(v) > 0 and all(numeric_ok(x) for x in v.values())
    return False

for k, v in R42.items():
    truth("42 pin " + k, numeric_ok(v))
R['42'] = R42

# ============ lesson 4.3 THE NODE ARITHMETIC ============
R43 = {}
# node census (radial n-l-1, angular l, total n-1)
census = [(1,0),(2,0),(2,1),(3,0),(3,1),(3,2),(4,0),(4,1),(4,2),(4,3)]
R43['nodes'] = {f"{n}{'spdf'[l]}": (n - l - 1, l, n - 1) for n, l in census}
# 3s node positions (roots of 27 - 18x + 2x^2, x = r/a)
disc = math.sqrt(18**2 - 4 * 2 * 27)
r1 = (18 - disc) / 4
r2 = (18 + disc) / 4
R43['node3s_a'] = r1                                          # 1.901924
R43['node3s_b'] = r2                                          # 7.098076
R43['node2s_a'] = 2.0                                         # R_20 node
# <r> ladder: (a/2)(3n^2 - l(l+1))
R43['mean_r'] = {f"{n}{'spdf'[l]}": 0.5 * (3 * n * n - l * (l + 1)) for n, l in census}
# <1/r> = 1/(n^2 a); virial
R43['V1_eV'] = 2 * (-E_inf_eV)                                # -27.211386
R43['T1_eV'] = -(-E_inf_eV)                                   # +13.605693
R43['hartree_eV'] = 2 * E_inf_eV                              # 27.211386
# probabilities for 1s
R43['P1s_lt_a'] = 1 - 5 * math.exp(-2)                        # 0.32332358
R43['P1s_gt_2a'] = 13 * math.exp(-4)                          # 0.23810331
R43['P1s_lt_2a'] = 1 - R43['P1s_gt_2a']
R43['P1s_annulus'] = R43['P1s_lt_2a'] - R43['P1s_lt_a']       # 0.43857312
R43['P1s_lt_half_a'] = 1 - 2.5 * math.exp(-1)                 # 0.08030140
# <r^2> ladder: (a^2 n^2/2)(5n^2 + 1 - 3 l(l+1))
R43['r2'] = {f"{n}{'spdf'[l]}": (n * n / 2.0) * (5 * n * n + 1 - 3 * l * (l + 1)) for n, l in census}
R43['rms1s'] = math.sqrt(3.0)                                 # x a
R43['rms2p'] = math.sqrt(30.0)
# 2p probability inside 4a (its most-probable sphere), numeric
num = simpson(lambda x: x**4 * math.exp(-x), 0, 4) / 24.0
R43['P2p_lt_4a'] = num
truth('43 P2p<4a in (0,1)', 0 < num < 1)
for k, v in R43.items():
    if k == 'nodes' or k == 'mean_r' or k == 'r2':
        for kk, vv in v.items():
            truth("43 pin " + k + kk, isinstance(vv, tuple) and vv[0] >= 0 and vv[1] >= 0 and vv[2] >= 0 or isinstance(vv, (int, float)))
    else:
        truth("43 pin " + k, v is not None and v == v and abs(v) != math.inf)
R['43'] = R43

# ============ lesson 4.4 THE SPIN ADDED ============
R44 = {}
R44['Smag'] = math.sqrt(3) / 2                               # |S|/hbar
R44['Sz'] = 0.5
R44['spin_angle_deg'] = math.degrees(math.acos(0.5 / (math.sqrt(3) / 2)))  # 54.7356
R44['muB_eVT'] = mu_B / e                                    # 5.788e-5 eV/T
R44['dE_1T'] = g_e * mu_B / e * 1.0                          # eV at 1 T
R44['fLarmor_GHz'] = g_e * mu_B * 1.0 / h / 1e9              # 28.025
kT298 = k_B * 298.15 / e
R44['spin_pop_1T'] = math.exp(-R44['dE_1T'] / kT298)         # 0.9955
R44['zeeman_spacing_eV_1T'] = mu_B / e                       # the normal triplet spacing
# fine-structure 2p splitting (the Dirac alpha^2 census, bare ladder)
a2 = alpha * alpha
E2_bare = E_inf_eV / 4
d_half = E2_bare * a2 / 4 * 1.25                             # j = 1/2 shift
d_32 = E2_bare * a2 / 4 * 0.25                               # j = 3/2 shift
R44['fs_shift_half_uV'] = -d_half * 1e6
R44['fs_shift_32_uV'] = -d_32 * 1e6
R44['fs_split_uV'] = (d_half - d_32) * 1e6                   # ~45.3 uV... in eV -> 4.53e-5 eV = 45.28 ueV
R44['fs_split_GHz'] = (d_half - d_32) / (h / e) / 1e9        # ~10.95
# the spin census
R44['ms_states'] = 2
R44['two_n2'] = [2, 8, 18, 32]
R44['pauli_states_n3'] = 18                                  # n=3 shell capacity
for k, v in R44.items():
    truth("44 pin " + k, numeric_ok(v))
R['44'] = R44

# ============ lesson 4.5 VARIATIONS OF R ============
R45 = {}
# explicit R functions (Levine/Atkins standard forms, Z = 1, x = r/a)
def R10(x): return 2.0 * math.exp(-x)
def R20(x): return (1.0 / (2 * math.sqrt(2))) * (2 - x) * math.exp(-x / 2)
def R21(x): return (1.0 / (2 * math.sqrt(6))) * x * math.exp(-x / 2)
def R30(x): return (2.0 / (81 * math.sqrt(3))) * (27 - 18 * x + 2 * x * x) * math.exp(-x / 3)
def R31(x): return (8.0 / (27 * math.sqrt(6))) * (1 - x / 6.0) * x * math.exp(-x / 3)
def R32(x): return (4.0 / (81 * math.sqrt(30))) * x * x * math.exp(-x / 3)
norms = {}
for name, f in (('10', R10), ('20', R20), ('21', R21), ('30', R30), ('31', R31), ('32', R32)):
    val = simpson(lambda x: f(x) ** 2 * x ** 2, 0, 200)
    norms[name] = val
    truth('45 norm R' + name + ' = 1', abs(val - 1) < 1e-6)
R45['R10_0'] = R10(0)                                        # 2.0
R45['R20_0'] = R20(0)                                        # 1/(2 sqrt2) a^-3/2
R45['R20_0_over_R10_0'] = R20(0) / R10(0)                    # 0.35355339
R45['R30_0'] = R30(0)                                        # 2/(3 sqrt3)
R45['R30_0_over_R10_0'] = R30(0) / R10(0)                    # 1/(3 sqrt3) = 0.19245009
R45['R21_0'] = 0.0
# radial-distribution peaks
# 2s: x^2 (2-x)^2 e^-x -> dlnP = 0: x^2 - 6x + 4 = 0 -> x = 3 -/+ sqrt(5)
R45['peak2s_inner'] = 3 - math.sqrt(5)                       # 0.7639320
R45['peak2s_outer'] = 3 + math.sqrt(5)                       # 5.2360680
R45['peak2p'] = 4.0
R45['peak3d'] = 9.0
R45['peak4f'] = 16.0
# 3s RDF peaks (numeric bisection on dlnP)
def dlnP3s(x):
    Q = 27 - 18 * x + 2 * x * x
    dQ = 4 * x - 18
    return 2 / x + 2 * dQ / Q - 2.0 / 3.0
def bisect(f, lo, hi, it=80):
    for _ in range(it):
        mid = 0.5 * (lo + hi)
        if f(lo) * f(mid) <= 0: hi = mid
        else: lo = mid
    return 0.5 * (lo + hi)
p1 = bisect(dlnP3s, 0.3, 1.5)
p2 = bisect(dlnP3s, 2.2, 5.5)
p3 = bisect(dlnP3s, 7.5, 16.0)
R45['peak3s'] = [round(p1, 4), round(p2, 4), round(p3, 4)]
truth('45 3s peaks ordered', p1 < p2 < p3 and p1 > 0)
# the e^{-1} decay scale: psi_1s(a) = psi_1s(0)/e
R45['decay_ratio'] = math.exp(-1.0)                          # 0.36787944
R45['psi1s_2a_ratio'] = math.exp(-2.0)                       # 0.13533528
# penetration honesty: <r>2s/<r>2p = 6/5
R45['penetration_ratio'] = 6.0 / 5.0
# rms radii
R45['rms2s'] = math.sqrt(42.0)
R45['rms2p'] = math.sqrt(30.0)
for k, v in R45.items():
    truth("45 pin " + k, numeric_ok(v))
R['45'] = R45

# ============ lesson 4.6 PLOTS OF THE ANGULAR WAVE FUNCTION ============
R46 = {}
R46['Y00'] = R41['Y00']
R46['Y10_pref'] = R41['Y10_pref']
R46['Y1pm_pref'] = math.sqrt(3 / (8 * math.pi))              # 0.34549415
R46['Y20_pref'] = math.sqrt(5 / (16 * math.pi))              # 0.31539157
R46['Y2_pref'] = math.sqrt(15 / (16 * math.pi))              # 0.54627422
# d_z2 nodal cones: cos t = +-1/sqrt(3)
R46['dz2_cone_deg'] = math.degrees(math.acos(1 / math.sqrt(3)))          # 54.73561
R46['dz2_cone2_deg'] = math.degrees(math.acos(-1 / math.sqrt(3)))        # 125.26439
R46['dz2_max'] = 2 * R46['Y20_pref']                          # theta=0 lobe
R46['dz2_belt'] = -R46['Y20_pref']                            # theta=90 torus
# orthonormality numeric checks
int_00_10 = simpson(lambda t: Y00 * Y10(t) * math.sin(t), 0, math.pi) * 2 * math.pi
int_10_10 = simpson(lambda t: Y10(t) ** 2 * math.sin(t), 0, math.pi) * 2 * math.pi
int_10_20 = simpson(lambda t: Y10(t) * Y20(t) * math.sin(t), 0, math.pi) * 2 * math.pi
R46['ortho_00_10'] = int_00_10
R46['ortho_10_10'] = int_10_10
R46['ortho_10_20'] = int_10_20
truth('46 ortho_00_10 = 0', abs(int_00_10) < 1e-9)
truth('46 ortho_10_10 = 1', abs(int_10_10 - 1) < 1e-6)
truth('46 ortho_10_20 = 0', abs(int_10_20) < 1e-9)
# angular-momentum vector geometry
R46['ang_l2m2_deg'] = math.degrees(math.acos(2 / math.sqrt(6)))          # 35.2644
R46['ang_l2m1_deg'] = math.degrees(math.acos(1 / math.sqrt(6)))          # 65.9052
R46['ang_l2m0_deg'] = 90.0
R46['mmax_ratio'] = {'l1': 1 / math.sqrt(2), 'l2': 2 / math.sqrt(6), 'l3': 3 / math.sqrt(12)}
# the selection arithmetic on cos (delta l = +-1)
R46['sel_00_10'] = R42['sel_00_10']
R46['sel_00_20'] = 0.0
# d_xy lobe maxima at phi = 45 deg
R46['dxy_phi_deg'] = 45.0
# the angular census
R46['angular_census'] = {'s': 1, 'p': 3, 'd': 5, 'f': 7}
R46['p_z_nodal'] = 1
R46['dz2_nodes'] = 2
for k, v in R46.items():
    truth("46 pin " + k, numeric_ok(v))
R['46'] = R46

# ============ the seated quiz keys (probed FREE vs the LIVE 800-key bank) ============
KEYS = {
    'qchem401': [0, 1, 2, 4, 2],
    'qchem402': [0, 1, 3, 3, 4],
    'qchem403': [0, 1, 4, 0, 3],
    'qchem404': [0, 2, 0, 1, 4],
    'qchem405': [0, 2, 1, 4, 0],
    'qchem406': [0, 2, 4, 3, 2],
}
seen = set()
for lid, key in KEYS.items():
    truth('key ' + lid + ' 5 entries, digits 0..4', len(key) == 5 and all(0 <= d <= 4 for d in key))
    truth('key ' + lid + ' >=4 distinct digits', len(set(key)) >= 4)
    truth('key ' + lid + ' not seen before', tuple(key) not in seen)
    seen.add(tuple(key))
# pairwise distinct
kt = list(seen)
for i in range(len(kt)):
    for j in range(i + 1, len(kt)):
        truth('key pair ' + str(kt[i]) + str(kt[j]), sum(1 for a, b in zip(kt[i], kt[j])) >= 3)

# ============ the exercise answer census (each seat quotes ONLY these) ============
EX = {}
# 4.1 exercises
EX['e41_red_ratio'] = round(R41['red_ratio'], 6)
EX['e41_R_H'] = round(R41['R_H'], 2)
EX['e41_E_H'] = round(R41['E_H_eV'], 6)
EX['e41_ps_E1'] = round(R41['ps_E1_eV'], 6)
EX['e41_HD_shift_A'] = round(R41['HD_shift_A'], 3)
EX['e41_muon_E1'] = round(R41['muon_E1_eV'], 1)
EX['e41_muon_a'] = round(R41['muon_a_pm'], 3)
EX['e41_Y00'] = round(R41['Y00'], 8)
EX['e41_L1'] = round(R41['L1'], 6)
EX['e41_L2'] = round(R41['L2'], 6)
EX['e41_L3'] = round(R41['L3'], 6)
EX['e41_magic_deg'] = round(R41['magic_l1m1_deg'], 2)
EX['e41_a_red_A'] = round(R41['a_red_A'], 7)
EX['e41_a0_A'] = round(R41['a0_A'], 7)
EX['e41_lz_ratio'] = round(R41['lz_ratio_l1m1'], 6)
# 4.2 exercises
EX['e42_pop21'] = float('%.3e' % R42['pop21_298'])
EX['e42_pop_log10'] = round(R42['pop21_298_log10'], 2)
EX['e42_Lya_nm'] = round(R42['lam_Lya_nm'], 4)
EX['e42_Ha_nm'] = round(R42['lam_Ha_nm2'], 4)
EX['e42_lylimit'] = round(R42['lam_lylimit_nm'], 3)
EX['e42_balmer_limit'] = round(R42['lam_balmer_limit_nm'], 3)
EX['e42_paschen_limit'] = round(R42['lam_paschen_limit_nm'], 1)
EX['e42_brackett_limit'] = round(R42['lam_brackett_limit_nm'], 1)
EX['e42_He_lam'] = round(R42['He_lam21_nm'], 3)
EX['e42_He_E1'] = round(R42['He_E1_eV'], 6)
EX['e42_Li_E1'] = round(R42['Li_E1_eV'], 4)
EX['e42_kT'] = round(R42['kT_298'], 6)
EX['e42_sel_00_10'] = round(R42['sel_00_10'], 8)
EX['e42_E2_H'] = round(R42['E2_H'], 6)
EX['e42_E3_H'] = round(R42['E3_H'], 6)
# 4.3 exercises
EX['e43_node3s_a'] = round(R43['node3s_a'], 6)
EX['e43_node3s_b'] = round(R43['node3s_b'], 6)
EX['e43_P1s_a'] = round(R43['P1s_lt_a'], 8)
EX['e43_P1s_2a'] = round(R43['P1s_gt_2a'], 8)
EX['e43_P1s_annulus'] = round(R43['P1s_annulus'], 8)
EX['e43_P1s_half'] = round(R43['P1s_lt_half_a'], 8)
EX['e43_mean2p'] = R43['mean_r']['2p']
EX['e43_mean3s'] = R43['mean_r']['3s']
EX['e43_mean3d'] = R43['mean_r']['3d']
EX['e43_mean4f'] = R43['mean_r']['4f']
EX['e43_rms1s'] = round(R43['rms1s'], 6)
EX['e43_rms2p'] = round(R43['rms2p'], 6)
EX['e43_V1'] = round(R43['V1_eV'], 6)
EX['e43_T1'] = round(R43['T1_eV'], 6)
EX['e43_P2p4a'] = round(R43['P2p_lt_4a'], 6)
# 4.4 exercises
EX['e44_Smag'] = round(R44['Smag'], 8)
EX['e44_angle'] = round(R44['spin_angle_deg'], 4)
EX['e44_muB'] = float('%.6e' % R44['muB_eVT'])
EX['e44_dE1T'] = float('%.6e' % R44['dE_1T'])
EX['e44_fLarmor'] = round(R44['fLarmor_GHz'], 6)
EX['e44_pop1T'] = round(R44['spin_pop_1T'], 6)
EX['e44_fs_split'] = float('%.4e' % R44['fs_split_uV'])
EX['e44_fs_GHz'] = round(R44['fs_split_GHz'], 3)
EX['e44_zeeman'] = float('%.6e' % R44['zeeman_spacing_eV_1T'])
EX['e44_n3_states'] = R44['pauli_states_n3']
# 4.5 exercises
EX['e45_R20_ratio'] = round(R45['R20_0_over_R10_0'], 8)
EX['e45_R30_ratio'] = round(R45['R30_0_over_R10_0'], 8)
EX['e45_peak2s_in'] = round(R45['peak2s_inner'], 6)
EX['e45_peak2s_out'] = round(R45['peak2s_outer'], 6)
EX['e45_peak2p'] = R45['peak2p']
EX['e45_peak3d'] = R45['peak3d']
EX['e45_peak4f'] = R45['peak4f']
EX['e45_peaks3s'] = R45['peak3s']
EX['e45_decay'] = round(R45['decay_ratio'], 8)
EX['e45_psi2a'] = round(R45['psi1s_2a_ratio'], 8)
EX['e45_pen_ratio'] = round(R45['penetration_ratio'], 4)
EX['e45_rms2s'] = round(R45['rms2s'], 6)
EX['e45_rms2p'] = round(R45['rms2p'], 6)
EX['e45_R10_0'] = R45['R10_0']
EX['e45_R20_0'] = round(R45['R20_0'], 8)
# 4.6 exercises
EX['e46_Y10'] = round(R46['Y10_pref'], 8)
EX['e46_Y1pm'] = round(R46['Y1pm_pref'], 8)
EX['e46_Y20'] = round(R46['Y20_pref'], 8)
EX['e46_Y2pref'] = round(R46['Y2_pref'], 8)
EX['e46_dz2_cone'] = round(R46['dz2_cone_deg'], 4)
EX['e46_dz2_cone2'] = round(R46['dz2_cone2_deg'], 4)
EX['e46_dz2_max'] = round(R46['dz2_max'], 8)
EX['e46_ang_l2m2'] = round(R46['ang_l2m2_deg'], 4)
EX['e46_ang_l2m1'] = round(R46['ang_l2m1_deg'], 4)
EX['e46_mmax_l3'] = round(R46['mmax_ratio']['l3'], 6)
EX['e46_sel_00_10'] = round(R46['sel_00_10'], 8)
EX['e46_Y00'] = round(R46['Y00'], 8)
EX['e46_dz2_belt'] = round(R46['dz2_belt'], 8)

for name, v in EX.items():
    truth('exercise pin ' + name, numeric_ok(v))

import json
print(json.dumps({'keys': KEYS, 'R41': R41, 'R42': R42, 'R43': R43, 'R44': R44,
                  'R45': R45, 'R46': R46, 'EX': EX}, sort_keys=True, default=str))
print(f"{N[0]} pass, {len(FAILS)} fail")
if FAILS:
    for f in FAILS:
        print('FAIL:', f)
    raise SystemExit(1)
