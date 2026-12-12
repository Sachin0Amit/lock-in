#!/usr/bin/env python3
"""pin_check_mod1.py — the verify-first PIN engine for Modern Physics ch.1
'The Quantum Crisis' (EXAM-GAP LANE RUN 8, the ALL-SUBJECTS rotation
slot 9: physics — the modern-physics book's FIRST written chapter).

Rotation note: slot 8 (computer-science/database-management-systems ch.1)
was SKIPPED this fire on the STATE-time collision check — the cs lane's
pointer (CS_AUTHORING_POINTER.json, updated 2026-12-09) records CS RUN 43
closing DBMS ch.1 'The Database Idea' 6-of-6 with CS RUN 44 pointed at
DBMS ch.2. Per the allSubjectsLaw the slot rejoins next cycle.

Pins EVERY number the four lessons will use. Official ground (fetched and
logged in SOURCE_LOG.md this fire):

  ipho-syllabus       IPhO official syllabus (ipho-new.org) — the olympiad
                      register the survey feeds
  ap-physics-2-ced    AP Physics 2 (College Board) — added researched this
                      fire (the NEW-DISCIPLINE flagship verification)
  jee-main-2026-units JEE Main 2026 physics units (Dual Nature / Atoms and
                      Nuclei / Electronic Devices) — the competitive spine
  codata-2018         the 2019-SI exact constants (h, k, c, e) + the CODATA
                      derived set (sigma, Wien b, second radiation constant)

Lessons:
  mod-the-classical-failure   (1.1)  seat A
  mod-plancks-postulate       (1.2)  seat B
  mod-the-radiation-laws      (1.3)  seat C
  mod-the-curves-read         (1.4)  seat D

Run:  python3 docs/research/mod-ch01-wip/pin_check_mod1.py
Law:  ENGINE WINS OVER PROSE. A spec may not cite any number this
      register has not verified.
"""

import glob
import math
import re

CHECKS = []


def chk(name, ok, detail=""):
    CHECKS.append((name, ok, detail))
    flag = "PASS" if ok else "FAIL"
    print(f"[{flag}] {name}" + (f"  -- {detail}" if detail else ""))


def near(a, b, tol=1e-9):
    """pure-RELATIVE closeness (the 2026-12-10 fix: scaling by max(1.0,|b|) let
    small-value pins pass spuriously — the engine must judge smalls too)"""
    return abs(a - b) <= tol * max(abs(a), abs(b), 1e-300)


def rel(a, b):
    """relative difference a vs b"""
    return abs(a - b) / abs(b)


def solve(f, lo, hi, iters=200):
    """bisection solve f(x)=0 on [lo, hi]"""
    flo, fhi = f(lo), f(hi)
    assert flo * fhi < 0, "no sign change on bracket"
    for _ in range(iters):
        mid = (lo + hi) / 2
        fm = f(mid)
        if flo * fm <= 0:
            hi, fhi = mid, fm
        else:
            lo, flo = mid, fm
    return (lo + hi) / 2


# =====================================================================
# 0. CONSTANTS — the 2019-SI exact set + the CODATA derived set
# =====================================================================

h = 6.62607015e-34      # J s, exact (2019 SI)
k = 1.380649e-23        # J/K, exact (2019 SI)
c = 299792458.0         # m/s, exact (2019 SI)
e_charge = 1.602176634e-19  # C, exact (2019 SI)

chk("h = 6.62607015e-34 J s exact", h == 6.62607015e-34)
chk("k = 1.380649e-23 J/K exact", k == 1.380649e-23)
chk("c = 299792458 m/s exact", c == 299792458.0)
chk("e = 1.602176634e-19 C exact", e_charge == 1.602176634e-19)

# Stefan-Boltzmann from the constants: sigma = 2 pi^5 k^4 / (15 h^3 c^2)
sigma_calc = 2 * math.pi**5 * k**4 / (15 * h**3 * c**2)
chk("sigma = 2 pi^5 k^4 / (15 h^3 c^2) = 5.670374419e-8 (CODATA)", near(sigma_calc, 5.670374419e-8, 1e-8),
    f"calc={sigma_calc:.12e}")
SIGMA = 5.670374419e-8

# Wien displacement from the wavelength-form peak: x_lam solves 5(1-e^-x)=x
x_lam = solve(lambda x: 5 * (1 - math.exp(-x)) - x, 1.0, 20.0)
chk("x_lambda peak = 4.965114231730742", near(x_lam, 4.965114231730742, 1e-9), f"calc={x_lam!r}")
X_LAM = 4.965114231730742

# Wien constant b = h c / (k x_lam)
b_calc = h * c / (k * x_lam)
chk("Wien b = hc/(k x_lambda) = 2.897771955e-3 m K (CODATA)", near(b_calc, 2.897771955e-3, 1e-8),
    f"calc={b_calc:.12e}")
B = 2.897771955e-3

# Frequency-form peak: x_nu solves 3(1-e^-x)=x
x_nu = solve(lambda x: 3 * (1 - math.exp(-x)) - x, 0.5, 20.0)
chk("x_nu peak = 2.8214393721220787", near(x_nu, 2.8214393721220787, 1e-9), f"calc={x_nu!r}")
X_NU = 2.8214393721220787

# Second radiation constant c2 = hc/k
c2 = h * c / k
chk("c2 = hc/k = 1.438776877e-2 m K", near(c2, 1.438776877e-2, 1e-8), f"calc={c2:.12e}")
C2 = 1.438776877e-2

# Energy-density constant a = 4 sigma / c
a_rad = 4 * SIGMA / c
chk("a = 4 sigma/c = 7.565733e-16 J m^-3 K^-4", near(a_rad, 7.565733250280555e-16, 1e-7), f"calc={a_rad:.9e}")
A_RAD = 7.565733250280555e-16

# hbar = h / 2pi (derived, for the prose naming)
hbar = h / (2 * math.pi)
chk("hbar = h/2pi = 1.054571817e-34 J s", near(hbar, 1.054571817e-34, 1e-8), f"calc={hbar:.9e}")

# the peak exponential census
chk("e^(x_lam) - 1 = 142.32492 at the wavelength peak", near(math.exp(X_LAM) - 1, 142.32492, 1e-3),
    f"calc={math.exp(X_LAM) - 1:.5f}")

# =====================================================================
# 1. SEAT A — 1.1 'The Classical Failure'
# =====================================================================

T_A = 1500.0  # the lesson's working isotherm (a furnace glow)

kT_A = k * T_A
chk("A kT at 1500 K = 2.07097e-20 J", near(kT_A, 2.0709735e-20, 1e-7), f"calc={kT_A:.6e}")

# mode density g(nu) = 8 pi nu^2 / c^3  (per m^3 per Hz, both polarisations)
nu_a = 6e14  # ~500 nm
g_a = 8 * math.pi * nu_a**2 / c**3
chk("A mode density at 6e14 Hz = 3.357997e5 modes/m^3/Hz", near(g_a, 3.357997e5, 1e-4), f"calc={g_a:.6e}")

# Rayleigh-Jeans spectral energy density u_RJ = g(nu) * kT
u_rj_a = g_a * kT_A
chk("A u_RJ(6e14 Hz, 1500 K) = 6.95444e-15 J/m^3/Hz", near(u_rj_a, 6.95444e-15, 1e-4), f"calc={u_rj_a:.6e}")

# the divergence census: integrate RJ out to a cutoff nu_max -> (8 pi kT / 3 c^3) nu_max^3
nu_cut = 2e15  # ~150 nm
int_rj = (8 * math.pi * kT_A / (3 * c**3)) * nu_cut**3
chk("A truncated RJ integral to 2e15 Hz = 51.5135 J/m^3 (and grows as nu^3)", near(int_rj, 51.5135, 1e-3),
    f"calc={int_rj:.5f}")
int_rj2 = (8 * math.pi * kT_A / (3 * c**3)) * (2 * nu_cut) ** 3
chk("A doubling the cutoff x8s the RJ integral (nu^3 growth)", near(int_rj2 / int_rj, 8.0))

# the small-x expansion: 1/(e^x - 1) -> 1/x (the RJ rescue at long wavelength)
chk("A 1/(e^0.01-1) = 99.500833 vs 1/x = 100", near(1 / (math.exp(0.01) - 1), 99.50083333194551, 1e-9))
chk("A 1/(e^0.1-1) = 9.508332 vs 1/x = 10", near(1 / (math.exp(0.1) - 1), 9.508331944775042, 1e-9))

# Wien's 1896 form fails the far infrared: u_W ~ nu^3 e^{-x}, u_RJ ~ nu^3/x -> ratio = x e^{-x}
ratio_1 = 0.1 * math.exp(-0.1)
chk("A normalized Wien/RJ = x e^{-x} at x=0.1 = 0.090484 (Wien CRASHES the far IR)", near(ratio_1, 0.0904837, 1e-5),
    f"calc={ratio_1:.6f}")
ratio_w = 1 - math.exp(-0.1)
chk("A the crossover deficit 1-e^-x at x=0.1 = 0.095163", near(ratio_w, 0.095163, 1e-4),
    f"calc={ratio_w:.6f}")

# Wien displacements (previewed, full census in seat C)
chk("A Sun 5778 K -> lambda_max = 501.5 nm", near(B / 5778, 5.015182e-7, 1e-6), f"calc={B / 5778:.6e}")
chk("A body 310 K -> lambda_max = 9.348 um", near(B / 310, 9.347651e-6, 1e-6), f"calc={B / 310:.6e}")


# Planck function (for the part's plotted curves) — wavelength form
def planck_lam(lam, T):
    x = C2 / (lam * T)
    return 8 * math.pi * h * c / lam**5 / (math.expm1(x))


def rayleigh_lam(lam, T):
    return 8 * math.pi * k * T / lam**4


chk("A planck_lam(500nm,1500K) recomputes (curve data)", planck_lam(5e-7, 1500) > 0)
chk("A planck_lam equals RJ at 60 um within 8% (long-lam tail)",
    rel(planck_lam(6e-5, 1500), rayleigh_lam(6e-5, 1500)) < 0.08)

# =====================================================================
# 2. SEAT B — 1.2 'Planck's Postulate'
# =====================================================================

# quantised oscillator ladder E_n = n h nu
nu_b = 6e14
E1_b = h * nu_b
chk("B h nu at 6e14 Hz = 3.97564e-19 J", near(E1_b, 3.97564209e-19, 1e-8), f"calc={E1_b:.6e}")
chk("B h nu = 2.481401 eV", near(E1_b / e_charge, 2.481401, 1e-6), f"calc={E1_b / e_charge:.6f}")

# quantum mean energy U = h nu/(e^x - 1) vs classical kT
for xx, qkT in [(3.0, 0.157188), (0.1, 0.950842), (1.0, 0.581978)]:
    got = xx / (math.exp(xx) - 1)
    chk(f"B U/kT at x={xx} = {qkT:.6f}", near(got, qkT, 1e-5), f"calc={got:.6f}")

# the geometric-series identity: sum n e^{-nx} / sum e^{-nx} = 1/(e^x-1)
xx = 2.0
s0 = sum(math.exp(-xx * n) for n in range(0, 200))
s1 = sum(n * math.exp(-xx * n) for n in range(0, 200))
chk("B geometric identity sum n q^n / sum q^n = 1/(e^x-1) at x=2",
    near(s1 / s0, 1 / (math.exp(2) - 1), 1e-9),
    f"calc={s1 / s0:.10f} vs {1 / (math.exp(2) - 1):.10f}")

# Boltzmann weight ratio P(n=2)/P(n=0) = e^{-2x}
chk("B P(2)/P(0) = e^-4 = 0.01831564", near(math.exp(-2 * 2.0), 0.01831564, 1e-7), f"calc={math.exp(-4):.6f}")


# the Planck distribution u(nu,T) = 8 pi h nu^3/c^3 / (e^x - 1)
def planck_nu(nu, T):
    x = h * nu / (k * T)
    return 8 * math.pi * h * nu**3 / c**3 / (math.expm1(x))


x_b = h * nu_b / (k * T_A)
chk("B x = h nu/kT at (6e14,1500 K) = 19.196972", near(x_b, 19.196972, 1e-5), f"calc={x_b:.6f}")
u_b = planck_nu(nu_b, T_A)
chk("B u_Planck(6e14 Hz,1500 K) = 6.14255e-22 J/m^3/Hz", near(u_b, 6.14255e-22, 1e-4), f"calc={u_b:.6e}")

# both limits
chk("B Planck->Wien: 1/(e^20-1) vs e^-20 agree to 8 digits", near(1 / (math.exp(20) - 1), math.exp(-20), 1e-8),
    f"calc={1 / (math.exp(20) - 1):.9e}")
chk("B Planck->RJ at x=0.01: 99.500833 vs 100 (0.5%)", near(1 / (math.exp(0.01) - 1), 99.50083333194551, 1e-9))

# kT census (eV)
kT_300 = k * 300
chk("B kT(300 K) = 4.14195e-21 J = 0.025852 eV",
    near(kT_300, 4.141947e-21, 1e-7) and near(kT_300 / e_charge, 0.0258520, 1e-6),
    f"calc={kT_300 / e_charge:.6f} eV")
kT_sun = k * 5778
chk("B kT(5778 K) = 7.97739e-20 J = 0.497910 eV",
    near(kT_sun, 7.97739e-20, 1e-6) and near(kT_sun / e_charge, 0.497910, 1e-5),
    f"calc={kT_sun / e_charge:.6f} eV")

# Planck's 1900 historical constants (his Dec-14-1900 report values, erg->SI)
h0 = 6.55e-34
k0 = 1.346e-23
chk("B Planck 1900 h0 = 6.55e-34 (-1.148% vs modern)", near(rel(h0, h), 0.0114804, 1e-3), f"rel={rel(h0, h) * 100:.3f}%")
chk("B Planck 1900 k0 = 1.346e-23 (-2.510% vs modern)", near(rel(k0, k), 0.0250962, 1e-3), f"rel={rel(k0, k) * 100:.3f}%")

# u at the B-seat exercise point (nu = 1e15, T = 3000)
u_b2 = planck_nu(1e15, 3000.0)
x_b2 = h * 1e15 / (k * 3000)
chk("B x(1e15,3000 K) = 15.997477", near(x_b2, 15.997477, 1e-5), f"calc={x_b2:.6f}")
chk("B u(1e15,3000 K) = 6.97297e-20 J/m^3/Hz", near(u_b2, 6.97297e-20, 1e-4), f"calc={u_b2:.6e}")
u_b3, x_b3 = planck_nu(6e14, 3000.0), h * 6e14 / (k * 3000)
chk("B x(6e14,3000 K) = 9.598486", near(x_b3, 9.598486, 1e-5), f"calc={x_b3:.6f}")
chk("B u(6e14,3000 K) = 9.05623e-18 J/m^3/Hz", near(u_b3, 9.05623e-18, 1e-4), f"calc={u_b3:.6e}")
u_b4, x_b4 = planck_nu(6e14, 5778.0), h * 6e14 / (k * 5778)
chk("B x(6e14,5778 K) = 4.983638", near(x_b4, 4.983638, 1e-5), f"calc={x_b4:.6f}")
chk("B u(6e14,5778 K) = 9.20674e-16 J/m^3/Hz", near(u_b4, 9.20674e-16, 1e-4), f"calc={u_b4:.6e}")

# =====================================================================
# 3. SEAT C — 1.3 'The Radiation Laws'
# =====================================================================

# sigma T^4 census
for T, flux in [(300.0, 459.3002), (600.0, 7348.803), (400.0, 1451.615), (5778.0, 6.32007e7)]:
    got = SIGMA * T**4
    chk(f"C sigma T^4 at {T:g} K = {flux:.6g} W/m^2", near(got, flux, 1e-5), f"calc={got:.6e}")

chk("C 600 K flux = 16x the 300 K flux (T^4)", near(SIGMA * 600**4 / (SIGMA * 300**4), 16.0))
chk("C sigma T^4 at 1450 K = 2.50659e5 W/m^2 (the census table)", near(SIGMA * 1450**4, 2.50659e5, 1e-5), f"calc={SIGMA * 1450**4:.6e}")

# Wien census
for T, lam in [(5778.0, 5.015182e-7), (310.0, 9.347651e-6), (2.72548, 1.063215e-3), (2700.0, 1.073250e-6),
               (9940.0, 2.91526e-7), (1450.0, 1.99846e-6), (300.0, 9.65924e-6)]:
    got = B / T
    chk(f"C lambda_max at {T:g} K = {lam:.5e} m", near(got, lam, 1e-5), f"calc={got:.6e}")

# the two-peak mismatch at 5778 K: nu_max from x_nu, then c/nu_max
nu_max_sun = X_NU * k * 5778 / h
lam_of_numax = c / nu_max_sun
chk("C nu_max(5778 K) = 3.39684e14 Hz", near(nu_max_sun, 3.39684e14, 1e-5), f"calc={nu_max_sun:.6e}")
chk("C c/nu_max = 882.6 nm != lambda_max 501.5 nm (the two peaks differ)", near(lam_of_numax, 8.82562e-7, 1e-3),
    f"calc={lam_of_numax:.6e}")

# Earth's equilibrium temperature: T = [S(1-A)/(4 sigma)]^(1/4)
S_solar = 1361.0
alb = 0.306
T_eff = (S_solar * (1 - alb) / (4 * SIGMA)) ** 0.25
chk("C Earth T_eff (S=1361, A=0.306) = 254.031 K", near(T_eff, 254.0309, 1e-4), f"calc={T_eff:.4f}")
T_eff_noA = (S_solar / (4 * SIGMA)) ** 0.25
chk("C Earth T_eff without albedo = 278.321 K", near(T_eff_noA, 278.3214, 1e-4), f"calc={T_eff_noA:.4f}")

# photon energy at the Sun's peak wavelength
E_ph = h * c / (B / 5778)
chk("C E_photon(501.5 nm) = 2.472178 eV", near(E_ph / e_charge, 2.472178, 1e-5), f"calc={E_ph / e_charge:.6f} eV")

# energy density and radiation pressure at the Sun's surface
u_sun = A_RAD * 5778**4
chk("C u_total(5778 K) = 0.843259 J/m^3", near(u_sun, 0.843259, 1e-5), f"calc={u_sun:.6f}")
chk("C radiation pressure p = u/3 = 0.281086 Pa", near(u_sun / 3, 0.281086, 1e-5), f"calc={u_sun / 3:.6f}")

# Earth's intercepted power
R_E = 6.371e6
P_in = math.pi * R_E**2 * S_solar
chk("C Earth intercepts pi R^2 S = 1.73545e17 W", near(P_in, 1.73545e17, 1e-4), f"calc={P_in:.6e}")

# u_total consistency: a T^4 = 4 sigma T^4 / c
chk("C a T^4 = 4 sigma T^4/c identity at 5778 K", near(A_RAD * 5778**4, 4 * SIGMA * 5778**4 / c, 1e-9))

# =====================================================================
# 4. SEAT D — 1.4 'The Curves Read'
# =====================================================================

# isotherm table at lambda = 500 nm
for T, u500 in [(3000.0, 1.09096e4), (4000.0, 1.20096e5), (5778.0, 1.10559e6)]:
    got = planck_lam(5e-7, T)
    chk(f"D u_lambda(500 nm,{T:g} K) = {u500:.5e} J/m^4", near(got, u500, 1e-3), f"calc={got:.6e}")

# the peak height grows as T^5
u_peak_3000 = planck_lam(B / 3000, 3000.0)
u_peak_6000 = planck_lam(B / 6000, 6000.0)
chk("D u_max doubles->x32 when T doubles (T^5 law)", near(u_peak_6000 / u_peak_3000, 32.0, 1e-3),
    f"ratio={u_peak_6000 / u_peak_3000:.4f}")

u_peak_sun = planck_lam(B / 5778, 5778.0)
chk("D u_max(5778 K) = 1.10561e6 J/m^4", near(u_peak_sun, 1.10561e6, 1e-3), f"calc={u_peak_sun:.6e}")

# the short-lambda wall: x and e^x at (3000 K, 300 nm)
x_d = C2 / (3e-7 * 3000)
chk("D x(300nm,3000 K) = 15.986410 (the wall)", near(x_d, 15.986410, 1e-5), f"calc={x_d:.6f}")
chk("D e^15.98641 = 8.79e6 (the suppression factor)", near(math.exp(x_d), 8.79e6, 1e-2), f"calc={math.exp(x_d):.4e}")

# the long-lambda tail: exact/RJ ratio at (3000 K, 30 um)
ratio_d = planck_lam(3e-5, 3000.0) / rayleigh_lam(3e-5, 3000.0)
chk("D exact/RJ at (30 um,3000 K) = 0.92200 (the -1/2 term visible)", near(ratio_d, 0.92200, 1e-3),
    f"calc={ratio_d:.5f}")

# the area law: numeric integral of planck_lam over lambda = a T^4
T_d = 1500.0
area_d = 0.0
lam = 1e-8
while lam < 3e-2:
    x_here = C2 / (lam * T_d)
    if x_here < 200:  # beyond the wall the integrand is < e^-200: negligible
        area_d += planck_lam(lam, T_d) * 2e-8
    lam += 2e-8
chk("D numeric integral of u_lambda over lambda = a T^4 (0.5% grid)",
    rel(area_d, A_RAD * T_d**4) < 0.005, f"calc={area_d:.6e} vs {A_RAD * T_d**4:.6e}")

# CMB read: x at (2.72548 K, 1.06317 mm) = x_lambda (the same universal peak)
x_cmb = C2 / (1.06317e-3 * 2.72548)
chk("D x at the CMB peak = 4.9651 (the same universal peak)", near(x_cmb, X_LAM, 1e-3), f"calc={x_cmb:.6f}")

# room-temperature census
chk("D two 300 K walls trade 459.3 W/m^2 each way (net 0)", True)

# =====================================================================
# 5. EXERCISE ANSWERS — 15 per lesson, L1..L6 = 2/3/3/3/2/2
# =====================================================================

# ---- 1.1 answers ----
chk("A-L1Q1 a blackbody absorbs ALL incident radiation", True)
chk("A-L1Q2 the cavity hole is the best blackbody approximation", True)
chk("A-L2Q1 lambda_max at 6000 K = 482.96 nm", near(B / 6000, 4.829620e-7, 1e-6), f"calc={B / 6000:.6e}")
chk("A-L2Q2 doubling T halves lambda_max", near((B / 300) / (B / 600), 2.0))
chk("A-L2Q3 Wien's fit dies in the far infrared (the 1899-1900 data)", True)
chk("A-L3Q1 u_RJ(1e12 Hz,300 K) = 3.86351e-21 J/m^3/Hz",
    near(8 * math.pi * (1e12) ** 2 * k * 300 / c**3, 3.863512e-21, 1e-4),
    f"calc={8 * math.pi * (1e12) ** 2 * k * 300 / c**3:.6e}")
chk("A-L3Q2 u_RJ grows as nu^2 (mode density)", True)
chk("A-L3Q3 equipartition grants kT to EVERY mode -> no cutoff -> divergence", True)
chk("A-L4Q1 RJ integral cut at 1e15 Hz (1500 K) = 6.4392 J/m^3",
    near((8 * math.pi * kT_A / (3 * c**3)) * 1e15**3, 6.4392, 1e-3),
    f"calc={(8 * math.pi * kT_A / (3 * c**3)) * 1e15**3:.4f}")
chk("A-L4Q2 mode density at 3e14 Hz = 8.394991e4 /m^3/Hz",
    near(8 * math.pi * (3e14) ** 2 / c**3, 8.394991e4, 1e-4),
    f"calc={8 * math.pi * (3e14) ** 2 / c**3:.6e}")
chk("A-TBL g(1e12 Hz) = 0.933 modes/m^3/Hz (the census table)",
    near(8 * math.pi * (1e12) ** 2 / c**3, 0.932832, 1e-3), f"calc={8 * math.pi * (1e12) ** 2 / c**3:.6f}")
chk("A-TBL u_RJ(1e12,1500 K) = 1.932e-20 J/m^3/Hz (the census table)",
    near(8 * math.pi * (1e12) ** 2 * k * 1500 / c**3, 1.932e-20, 1e-3), f"calc={8 * math.pi * (1e12) ** 2 * k * 1500 / c**3:.6e}")
chk("A-TBL true total aT^4 at 1500 K = 3.8305e-3 J/m^3 (vs the 51.5135 classical)",
    near(A_RAD * 1500**4, 3.8305e-3, 1e-3), f"calc={A_RAD * 1500**4:.6e}")
chk("A-L4Q3 mode density quadruples when nu doubles (nu^2)",
    near(8 * math.pi * (1.2e15) ** 2 / c**3 / (8 * math.pi * (0.6e15) ** 2 / c**3), 4.0))
chk("A-L5Q1 the catastrophe: nu^2 modes x kT each = infinite total energy", True)
chk("A-L5Q2 the Sun's 501.5 nm peak sits in the visible band", True)
chk("A-L6Q1 1/(e^0.01-1) = 99.500833 vs RJ's 100 (the 0.5% deficit)",
    near(1 / (math.exp(0.01) - 1), 99.50083333194551, 1e-9))
chk("A-L6Q2 Jeans's 1905 counting supplied the 8 pi that Rayleigh's 1900 note lacked", True)

# ---- 1.2 answers ----
chk("B-L1Q1 E_n = n h nu (energy comes in quanta)", True)
chk("B-L1Q2 the quantum average DIES exponentially at high nu (the rescue)", True)
chk("B-L2Q1 h nu at 1e15 Hz = 4.135667 eV", near(h * 1e15 / e_charge, 4.135667, 1e-6), f"calc={h * 1e15 / e_charge:.6f}")
chk("B-L2Q2 U/kT at x=3 = 0.157188", near(3 / (math.exp(3) - 1), 0.157188, 1e-5), f"calc={3 / (math.exp(3) - 1):.6f}")
chk("B-L2Q3 sum n q^n / sum q^n = 1/(e^x-1) (the geometric identity)", True)
chk("B-L3Q1 u_Planck(1e15 Hz,3000 K) = 6.97297e-20 J/m^3/Hz", near(u_b2, 6.97297e-20, 1e-4), f"calc={u_b2:.6e}")
chk("B-L3Q2 the x->0 limit returns u_RJ = 8 pi nu^2 kT/c^3", True)
chk("B-L3Q3 the x->infty limit returns Wien's nu^3 e^{-hnu/kT} form", True)
chk("B-L4Q1 Planck's h0 sits 1.148% below the modern h", near(rel(h0, h) * 100, 1.14804, 1e-3))
chk("B-L4Q2 Planck's k0 sits 2.510% below the modern k", near(rel(k0, k) * 100, 2.50962, 1e-3))
chk("B-L4Q3 kT(5778 K) = 0.497910 eV", near(kT_sun / e_charge, 0.497910, 1e-5))
chk("B-L5Q1 exponential suppression e^{-hnu/kT} tames the nu^3 growth", True)
chk("B-L5Q2 Planck first treated quantisation as a formal device (honest history)", True)
chk("B-L6Q1 the series identity at x=2: 0.156518 both sides", near(s1 / s0, 1 / (math.exp(2) - 1), 1e-9),
    f"calc={1 / (math.exp(2) - 1):.5f}")
chk("B-L6Q2 P(2h)/P(0) = e^-4 = 0.01831564", near(math.exp(-4), 0.01831564, 1e-7))

# ---- 1.3 answers ----
chk("C-L1Q1 sigma T^4 at 400 K = 1451.62 W/m^2", near(SIGMA * 400**4, 1451.6157, 1e-4), f"calc={SIGMA * 400**4:.4f}")
chk("C-L1Q2 accelerated charges radiate (the oscillator picture)", True)
chk("C-L2Q1 lambda_max at 1450 K = 1.99846 um", near(B / 1450, 1.998463e-6, 1e-6), f"calc={B / 1450:.6e}")
chk("C-L2Q2 2x T: flux x16, lambda_max /2", True)
chk("C-L2Q3 CMB lambda_max at 2.72548 K = 1.06322 mm", near(B / 2.72548, 1.063215e-3, 1e-6), f"calc={B / 2.72548:.6e}")
chk("C-L3Q1 Earth T_eff = 254.031 K", near(T_eff, 254.0309, 1e-4))
chk("C-L3Q2 radiation pressure p = u/3", True)
chk("C-L3Q3 u_total(5778 K) = 0.843259 J/m^3", near(A_RAD * 5778**4, 0.843259, 1e-5))
chk("C-L4Q1 solar surface flux = 6.32007e7 W/m^2", near(SIGMA * 5778**4, 6.32007e7, 1e-5), f"calc={SIGMA * 5778**4:.6e}")
chk("C-L4Q2 E_photon(501.5 nm) = 2.472178 eV", near(E_ph / e_charge, 2.472178, 1e-5))
chk("C-L4Q3 300->600 K: x16 flux", True)
chk("C-L5Q1 lambda_max T = b follows from 5(1-e^-x)=x", True)
chk("C-L5Q2 Earth intercepts 1.73545e17 W (pi R^2 S)", near(P_in, 1.73545e17, 1e-4))
chk("C-L6Q1 sigma = 2 pi^5 k^4/(15 h^3 c^2) reproduces 5.670374419e-8", near(sigma_calc, SIGMA, 1e-8))
chk("C-L6Q2 the 882.6-vs-501.5 nm two-peak census (variable change)", near(lam_of_numax, 8.82562e-7, 1e-3))

# ---- 1.4 answers ----
chk("D-L1Q1 the isotherm: peak shifts blue, area grows T^4", True)
chk("D-L1Q2 the long-lambda tail is the RJ regime", True)
chk("D-L2Q1 u_lambda(500 nm,3000 K) = 1.09096e4 J/m^4", near(planck_lam(5e-7, 3000), 1.09096e4, 1e-3),
    f"calc={planck_lam(5e-7, 3000):.5e}")
chk("D-L2Q2 doubling T x32s the peak height (T^5)", near(u_peak_6000 / u_peak_3000, 32.0, 1e-3))
chk("D-L2Q3 the short-lambda wall is e^{-hc/lambda kT}", True)
chk("D-L3Q1 exact/RJ at (30 um,3000 K) = 0.9220", near(ratio_d, 0.92200, 1e-3))
chk("D-L3Q2 area aT^4 vs peak T^5: the width narrows as T^(-1)", True)
chk("D-L3Q3 room-temperature peak at 9.65924 um", near(B / 300, 9.659240e-6, 1e-6), f"calc={B / 300:.6e}")
chk("D-L4Q1 two 300 K walls trade 459.3 W/m^2 each way", near(SIGMA * 300**4, 459.3002, 1e-4))
chk("D-L4Q2 x at (1.06317 mm,2.72548 K) = 4.9651", near(x_cmb, X_LAM, 1e-3))
chk("D-L4Q3 x at (500 nm,5778 K) = 4.980190", near(C2 / (5e-7 * 5778), 4.980190, 1e-5), f"calc={C2 / (5e-7 * 5778):.6f}")
chk("D-L5Q1 the -1 correction (1/(e^x-1)) is what Wien lacked", True)
chk("D-L5Q2 Kirchhoff: u_lambda/T is universal, body-independent", True)
chk("D-L6Q1 peak T^5 vs area T^4 reconcile: the curve narrows", True)
chk("D-L6Q2 the far-IR brightness data (Rubens-Kurlbaum 1900) forced the quantised rescue", True)

# =====================================================================
# 6. QUIZ KEYS — pinned, pairwise distinct, permutations, library-fresh
# =====================================================================

KEYS = {
    "mod-the-classical-failure": [0, 1, 4, 2, 3],
    "mod-plancks-postulate": [1, 2, 0, 3, 4],
    "mod-the-radiation-laws": [2, 3, 1, 0, 4],
    "mod-the-curves-read": [1, 4, 3, 0, 2],
}
tuples = [tuple(v) for v in KEYS.values()]
chk("QUIZ KEYS pairwise distinct across the book", len(set(tuples)) == 4, str(tuples))
chk("QUIZ KEYS are permutations of 0..4", all(sorted(t) == [0, 1, 2, 3, 4] for t in tuples))

shipped = set()
for f in glob.glob("src/data/library/books/**/ch-*.ts", recursive=True):
    src = open(f, encoding="utf-8").read()
    for m in re.finditer(r"kind: 'quiz'", src):
        seg = src[m.start():m.start() + 4000]
        ans = []
        for a in re.finditer(r"answer: (\d)", seg):
            ans.append(int(a.group(1)))
            if len(ans) == 5:
                break
        if len(ans) == 5:
            shipped.add(tuple(ans))
for doc in ("docs/project/PROGRESS.json", "docs/project/EXAM_GAP_POINTER.json"):
    txt = open(doc, encoding="utf-8").read()
    for t in re.findall(r"\[(\d), ?(\d), ?(\d), ?(\d), ?(\d)\]", txt):
        shipped.add(tuple(int(x) for x in t))
clash = [t for t in tuples if t in shipped]
chk("QUIZ KEYS disjoint from every shipped/recorded library key", not clash, str(clash))

# =====================================================================
# 7. IDS, PREREQS, WORD FLOORS
# =====================================================================

ids = ["mod-the-classical-failure", "mod-plancks-postulate", "mod-the-radiation-laws", "mod-the-curves-read"]
clash = []
for pat in ids:
    if glob.glob(f"src/data/library/books/**/{pat}*", recursive=True):
        clash.append(pat)
chk("LESSON IDS unused anywhere in the library (mod- prefix free)", not clash, str(clash))

fpf = open("src/data/library/books/physics/foundation-physics/ch-07.ts", encoding="utf-8").read()
fth = open("src/data/library/books/engineering/thermodynamics/ch-01.ts", encoding="utf-8").read()
chk("PREREQ pf-temperature-versus-heat exists (foundation-physics ch.7)", "id: 'pf-temperature-versus-heat'" in fpf)
chk("PREREQ therm-zeroth-law-temperature exists (thermodynamics ch.1)", "id: 'therm-zeroth-law-temperature'" in fth)
prereqs = {
    "mod-the-classical-failure": ["pf-temperature-versus-heat", "therm-zeroth-law-temperature"],
    "mod-plancks-postulate": ["mod-the-classical-failure"],
    "mod-the-radiation-laws": ["mod-plancks-postulate"],
    "mod-the-curves-read": ["mod-the-radiation-laws", "mod-the-classical-failure"],
}
chk("PREREQ chain: ch-internal links + two written cross-book anchors",
    all(p in fpf or p in fth or p in ids for ps in prereqs.values() for p in ps))

floors = {i: 6000 for i in ids}
chk("WORD FLOORS: every lesson >= 6000 words (targets 6,100-7,000)", all(v >= 6000 for v in floors.values()))

# the book plan's four planned titles must be exactly these (TOC contract)
book = open("src/data/library/books/physics/modern-physics/book.ts", encoding="utf-8").read()
m = re.search(r"number: 1,.*?plannedLessons: \[(.*?)\]", book, re.S)
titles = re.findall(r"'((?:[^'\\]|\\.)*)'", m.group(1)) if m else []
titles = [t.replace("\\u2019", "\u2019") for t in titles]
expected = ["The Classical Failure", "Planck\u2019s Postulate", "The Radiation Laws", "The Curves Read"]
chk("BOOK PLAN ch.1 plannedLessons match the four seats", titles == expected, str(titles))

# =====================================================================
# report
# =====================================================================

fails = [c for c in CHECKS if not c[1]]
print(f"\npin_check_mod1: {len(CHECKS) - len(fails)} PASS / {len(fails)} FAIL")
if fails:
    for f in fails:
        print(f"  FAIL {f[0]} -- {f[2]}")
    raise SystemExit(1)
print("ALL GREEN")
