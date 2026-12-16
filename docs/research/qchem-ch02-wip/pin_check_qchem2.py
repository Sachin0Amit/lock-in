#!/usr/bin/env python3
"""pin_check_qchem2.py — the EXAM-GAP LANE RUN 28 verify-first engine for
quantum-chemistry ch.2 'Postulates and Operators'. EVERY number that any
prose, figure, Illustration, quiz item or exercise will quote is pinned and
checked HERE, before any prose is written. Constants: NIST CODATA-2018
(the 2019-SI exact set). Ground registers: the GATE CY 2026 syllabus quantum
section and the CSIR-NET chemical-sciences syllabus (both read at the run-9
planning and re-verified since), Levine's operator arc, Atkins' postulate
chapter — used as discipline maps, never reproduced."""
import math, re, glob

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
hh = 1.054571817e-34     # hbar = h/2pi (CODATA-2018 derived, 7 digits quoted)
c  = 299792458.0         # m/s, exact
e  = 1.602176634e-19     # C, exact
me = 9.1093837015e-31    # kg
u  = 1.66053906660e-27   # kg
hc_ev_nm = h * c / e * 1e9
eq("hc in eV nm", round(hc_ev_nm, 6), 1239.841984, 1e-5)
eq("hbar = h/2pi", round(h / (2 * math.pi) * 1e34, 9), 1.054571817, 1e-8)

# ---------- 2.1 the operator craft: the box census ----------
# E_n = n^2 h^2 / (8 m L^2) for an electron in L = 1.0 nm
L1 = 1.0e-9
E1_J = h * h / (8 * me * L1 * L1)
E1_eV = E1_J / e
eq("E1(box, 1 nm) eV", round(E1_eV, 6), 0.376030, 2e-6)
eq("E2 eV", round(4 * E1_eV, 6), 1.504121, 2e-6)
eq("E3 eV", round(9 * E1_eV, 6), 3.384272, 2e-6)
eq("E4 eV", round(16 * E1_eV, 6), 6.016483, 2e-6)
dE12 = 3 * E1_eV
eq("dE 1->2 eV", round(dE12, 6), 1.128091, 2e-6)
lam12 = hc_ev_nm / dE12
eq("lam 1->2 nm", round(lam12, 2), 1099.06, 0.02)
dE34 = 7 * E1_eV
eq("dE 3->4 eV", round(dE34, 6), 2.632212, 2e-6)
eq("lam 3->4 nm", round(hc_ev_nm / dE34, 2), 471.03, 0.02)
# the ground-state momentum and the de Broglie fit: p1 = pi hbar / L
p1 = math.pi * hh / L1
eq("p1 kg m/s", f"{p1:.4e}", "3.3130e-25")
lam_db = h / p1 * 1e9
eq("de Broglie lambda = 2L (nm)", round(lam_db, 3), 2.0, 1e-3)
# classical-vs-quantum speed in the box: v1 = p1/m
v1 = p1 / me
eq("v1 m/s (x10^5)", round(v1 / 1e5, 2), 3.64, 0.01)
# <x> = L/2, <x^2> = L^2(1/3 - 1/(2 pi^2)) -> <x^2> for n=1
x2_1 = L1 * L1 * (1 / 3 - 1 / (2 * math.pi * math.pi))
eq("<x^2> m^2 (e-19)", round(x2_1 * 1e19, 5), 2.82672, 1e-4)
# photon count: how many 1099 nm photons carry 1.0 pJ?
E_ph12 = dE12 * e
eq("photon count per pJ at 1099 nm (millions)", round(1e-12 / E_ph12 / 1e6, 3), 5.533, 1e-2)

# butadiene's effective box length from lambda_obs = 217 nm (4 pi electrons)
lam_obs = 217.0
dE_but = hc_ev_nm / lam_obs * e
L_eff = math.sqrt(5 * h * h / (8 * me * dE_but))
eq("butadiene L_eff A", round(L_eff * 1e10, 3), 5.736, 0.002)
eq("butadiene dE eV", round(hc_ev_nm / lam_obs, 5), 5.71356, 1e-5)

# ---------- 2.2 the postulates read: CO harmonic oscillator ----------
# E_v = (v + 1/2) h nu, nu = c * nu-tilde; CO nu-tilde = 2169.8 cm^-1
nu_t = 2169.8 * 100.0  # m^-1
hnu_J = h * c * nu_t
hnu_eV = hnu_J / e
eq("CO hnu eV", round(hnu_eV, 6), 0.269021, 2e-6)
eq("CO zero-point eV", round(0.5 * hnu_eV, 6), 0.134510, 2e-6)
eq("CO v=3 level eV", round(3.5 * hnu_eV, 6), 0.941573, 2e-6)
eq("CO level spacing cm^-1", round(nu_t / 100.0, 1), 2169.8, 0.05)
# the classical turning point of v=0: A = sqrt(hbar / (m omega)); CO mu
mu_CO = 12.0 * 15.9949 / 27.9949
eq("CO mu u", round(mu_CO, 5), 6.85621, 1e-5)
mu_kg = mu_CO * u
omega = 2 * math.pi * c * nu_t
A0 = math.sqrt(hh / (mu_kg * omega))
eq("CO v=0 amplitude pm", round(A0 * 1e12, 2), 4.76, 0.02)
# photon wavelength for the v=0->1 line
lam_v01 = hc_ev_nm / hnu_eV
eq("CO 0->1 lambda nm", round(lam_v01, 1), 4609.1, 0.5)
# stationary-state phase clock: T = 2 pi hbar / E for the box ground state
T1 = 2 * math.pi * hh / E1_J
eq("box T1 s (e-15)", round(T1 * 1e15, 3), 11.007, 0.01)
# superposition beat: nu_21 = dE12*e/h
nu21 = dE12 * e / h
eq("beat frequency Hz (e14)", round(nu21 / 1e14, 4), 2.7277, 1e-3)
eq("beat period fs", round(1 / nu21 * 1e15, 3), 3.666, 0.003)

# the thermal census (run-28 G-lesson table read)
kT300 = 8.617333262e-5 * 300.0            # eV, kB CODATA-2018
eq("kT at 300 K eV", round(kT300, 6), 0.025852, 1e-6)
boltz01 = math.exp(-hnu_eV / kT300)
eq("Boltzmann v=1 at 300 K", f"{boltz01:.3e}", "3.024e-05")
lam02 = hc_ev_nm / (2 * hnu_eV)
eq("CO 0->2 lambda nm", round(lam02, 1), 2304.5, 0.3)

# ---------- 2.3 the uncertainty applied: the CO rotor + the spreads ----------
r_CO = 1.1283e-10
I_CO = mu_kg * r_CO * r_CO
eq("CO I kg m^2 (e-46)", round(I_CO * 1e46, 5), 1.44934, 1e-4)
B_cm = h / (8 * math.pi * math.pi * c * 100.0 * I_CO)  # c in cm/s
eq("CO B~ cm^-1", round(B_cm, 4), 1.9314, 2e-4)
eq("CO 2B~ cm^-1", round(2 * B_cm, 4), 3.8627, 4e-4)
eq("CO J=3 energy cm^-1", round(12 * B_cm, 4), 23.1763, 4e-4)
lam_rot = 1.0 / (2 * B_cm)  # cm
eq("J 0->1 line mm", round(lam_rot * 10.0, 3), 2.589, 0.002)
# the uncertainty census: electron squeezed to dx = 1.0 A
dx = 1.0e-10
dp_min = hh / (2 * dx)
eq("dp_min kg m/s", f"{dp_min:.4e}", "5.2729e-25")
KE_min_J = dp_min * dp_min / (2 * me)
eq("KE floor eV", round(KE_min_J / e, 6), 0.952496, 2e-6)
# the box ground state's honest spreads: <x^2> - <x>^2
dx2 = L1 * L1 * (1 / 3 - 1 / (2 * math.pi * math.pi) - 0.25)
dx1 = math.sqrt(dx2)
eq("box dx/L n=1", round(dx1 / L1, 6), 0.180755, 2e-6)
dp1 = p1  # <p^2> = (pi hbar/L)^2, <p> = 0
prod = dx1 * dp1 / hh
eq("dx*dp in units of hbar", round(prod, 5), 0.56786, 2e-5)
truth("product beats hbar/2", prod > 0.5)
eq("margin over hbar/2 (%)", round((prod / 0.5 - 1) * 100, 2), 13.57, 0.05)
# photon-position trade: a slit of dx = 1 mm
dpx = hh / (2 * 1.0e-3)
eq("slit dp_min (e-32)", round(dpx * 1e32, 4), 5.2729, 2e-4)
# gamma-ray microscope: theta = 60 deg, dp_x = 2 h sin(theta) / lambda
lam_g = 1.0e-12
dpx_micro = 2 * h * math.sin(math.pi / 3) / lam_g
eq("microscope dp_x (e-22)", round(dpx_micro * 1e22, 4), 11.4767, 2e-4)

# ---------- 2.4 the commutator pair: the algebra census ----------
k_CO = mu_kg * omega * omega
eq("CO force constant N/m", round(k_CO, 1), 1901.6, 1.0)
eq("hbar J s", hh, 1.054571817e-34, 0)
F_wall = 2 * E1_J / L1
eq("box wall force nN", round(F_wall * 1e9, 3), 0.120, 0.002)
p2_n1 = (math.pi * hh / L1) ** 2
eq("<p^2> n=1 (e-49)", round(p2_n1 * 1e49, 4), 1.0976, 2e-4)
phase = E1_J * 1e-15 / hh
eq("phase after 1 fs rad", round(phase, 4), 0.5713, 2e-4)
cross = math.sin(math.pi / 4) * math.sin(math.pi / 2)
eq("cross term at L/4", round(cross, 6), 0.707107, 1e-5)

# run-28 prose additions (the expansion numbers)
lam32 = hc_ev_nm / (5 * E1_eV)          # box n=3->2 emission: 5 E1
eq("box lam 3->2 nm", round(lam32, 2), 659.44, 0.02)
post_v1 = 1.5 * hnu_eV                  # CO v=1 rung
eq("CO v=1 eV", round(post_v1, 6), 0.403532, 2e-6)
lam12r = 1.0 / (4 * B_cm)               # CO rotor J=1->2 line in cm
eq("rotor J=1->2 mm", round(lam12r * 10.0, 4), 1.2943, 0.0005)
drift = 2 * math.pi * nu21              # phase drift rate rad/s
eq("drift rad/s (e15)", round(drift / 1e15, 4), 1.7139, 1e-4)
B12 = 4 * B_cm
eq("rotor 4B~ cm^-1", round(B12, 4), 7.7256, 8e-4)
# the naive-doubling halo check used in an L4 exercise (butadiene crude)

# ---------- the four quiz keys: fresh vs the WHOLE BOOK + the LIVE bank ----------
KEYS2 = {
    'qchem-operator-craft': [2, 0, 1, 4, 2],
    'qchem-postulates-read': [1, 4, 0, 3, 1],
    'qchem-uncertainty-applied': [1, 3, 1, 0, 1],
    'qchem-commutator-pair': [3, 0, 0, 1, 1],
}
KEYS1 = [
    [1, 3, 2, 0, 4], [3, 1, 2, 4, 0], [0, 4, 1, 3, 2],
    [4, 2, 0, 3, 1], [2, 4, 1, 0, 3],
]
seen = {}
for k in list(KEYS2.values()) + KEYS1:
    truth(f"key {k} shape", len(k) == 5 and all(0 <= v <= 4 for v in k))
    seen[str(k)] = seen.get(str(k), 0) + 1
truth("all 9 book keys pairwise distinct", all(v == 1 for v in seen.values()) and len(seen) == 9)

shipped = set()
root = '/home/z/my-project/src/data/library/books'
for f in glob.glob(root + '/**/ch-*.ts', recursive=True):
    if f.endswith('chemistry/quantum-chemistry/ch-02.ts'):
        continue
    srcf = open(f, encoding='utf-8').read()
    for chunk in re.split(r"kind:\s*'quiz'", srcf)[1:]:
        clipped = chunk.split('kind:')[0]
        ans = re.findall(r"answer:\s*(\d)", clipped)
        if len(ans) >= 5:
            shipped.add(str([int(a) for a in ans[:5]]))
truth("live bank >= 600 distinct tuples", len(shipped) >= 600, f"bank={len(shipped)}")
coll = [str(k) for k in KEYS2.values() if str(k) in shipped]
truth("all four keys FREE across the live bank", not coll, f"coll={coll}")

# ---------- every exercise answer's number, pinned before prose ----------
EX = {}
EX['op_E1_meV'] = round(E1_eV * 1000, 1)
EX['op_E2_eV'] = round(4 * E1_eV, 4)
EX['op_lam12'] = round(lam12, 1)
EX['op_lam34'] = round(hc_ev_nm / dE34, 1)
EX['op_E2_ratio'] = 4
EX['op_x_mean'] = 0.5
EX['op_butadiene'] = round(L_eff * 1e10, 2)
EX['op_photon_count'] = round(1e-12 / E_ph12 / 1e6, 3)
EX['op_v1'] = round(v1 / 1e5, 2)
EX['op_x2'] = round(x2_1 * 1e19, 3)
EX['post_zpe'] = round(0.5 * hnu_eV, 5)
EX['post_v3'] = round(3.5 * hnu_eV, 5)
EX['post_A0'] = round(A0 * 1e12, 2)
EX['post_lam01'] = round(lam_v01, 0)
EX['post_T1'] = round(T1 * 1e15, 2)
EX['post_beat'] = round(nu21 / 1e14, 3)
EX['post_beat_fs'] = round(1 / nu21 * 1e15, 3)
EX['unc_dpmin'] = float(f"{dp_min:.3e}")
EX['unc_KEfloor'] = round(KE_min_J / e, 4)
EX['unc_dx_A'] = round(dx1 * 1e10, 3)
EX['unc_prod'] = round(prod, 5)
EX['unc_margin'] = round((prod / 0.5 - 1) * 100, 2)
EX['unc_B'] = round(B_cm, 4)
EX['unc_J3'] = round(12 * B_cm, 4)
EX['unc_rot_mm'] = round(lam_rot * 10.0, 3)
EX['unc_micro'] = round(dpx_micro * 1e22, 4)
EX['unc_slit'] = float(f"{dpx:.3e}")
EX['com_k'] = round(k_CO, 0)
EX['com_Fwall'] = round(F_wall * 1e9, 3)
EX['com_phase'] = round(phase, 3)
EX['com_cross'] = round(cross, 4)
EX['com_x2'] = round(x2_1 * 1e19, 3)
EX['com_dp2'] = round(p2_n1 * 1e49, 3)
EX['com_nu'] = round(nu_t / 100.0, 1)
EX['com_mu'] = round(mu_CO, 3)
EX['post_kT300'] = round(kT300, 6)
EX['post_boltz'] = float(f"{boltz01:.3e}")
EX['post_lam02'] = round(lam02, 1)
EX['op_lam32'] = round(lam32, 2)
EX['post_v1'] = round(post_v1, 5)
EX['unc_rot12_mm'] = round(lam12r * 10.0, 4)
EX['com_drift'] = round(drift / 1e15, 4)
EX['unc_4B'] = round(B12, 4)
EX['op_hc'] = round(hc_ev_nm, 6)
for name, v in EX.items():
    truth(f"exercise pin {name}", v is not None and v == v and abs(v) != math.inf)

import json
print(json.dumps(EX, sort_keys=True))
print(f"{N[0]} pass, {len(FAILS)} fail")
if FAILS:
    for f in FAILS:
        print('FAIL:', f)
    raise SystemExit(1)
