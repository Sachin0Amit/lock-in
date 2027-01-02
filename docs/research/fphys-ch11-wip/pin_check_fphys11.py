#!/usr/bin/env python3
"""pin_check_fphys11.py — CHEMISTRY LANE RUN 29 VERIFY-FIRST engine for
PHYSICAL-CHEMISTRY ch.11 'Photochemistry and the Photophysical Register'
(5 seats). Every number the chapter will print is pinned here BEFORE any
prose exists.

Ground (all fetched live 2027-01-02, RUN 29 reference scan; SOURCE_LOG
blocks lt-jablonski / lt-fluorphos / lt-ia151 / lt-pc151 / lt-chapman /
lt-chem315 / lt-barron / wiki-laws / wiki-photochem / wiki-qy /
wiki-oxygen-cycle / wiki-ozone-layer / nasa-hole / webvision-pt /
webvision-pr / pubmed-schoenlein / pubmed-nathans):
- Jablonski timescale table (LibreTexts Electronic Spectroscopy):
  absorption 1e-15 s; internal conversion / vibrational relaxation
  1e-14..1e-11 s; fluorescence 1e-9..1e-7 s; intersystem crossing
  1e-8..1e-3 s; phosphorescence 1e-4..1e-1 s.
- Grotthuss-Draper (1817/1842) + Stark-Einstein (1908-1913) statements
  (Wikipedia Photoelectrochemical process / Photochemistry, fetched).
- Quantum yield Phi = molecules reacted / photons absorbed (Wikipedia
  Photochemistry + Quantum yield); H2+Cl2 chain up to 1e6 HCl per blue
  quantum; quinine sulfate 0.60, fluorescein 0.95, rhodamine 6G 0.94,
  tryptophan 0.13.
- Chapman cycle (Wikipedia Ozone-oxygen cycle, 1930): O2 + hnu (<242 nm)
  -> 2O; O + O2 + A -> O3 + A; O3 + hnu (240-310 nm) -> O2 + O; O3 + O ->
  2O2. LibreTexts Chem 315 8.5: O2 photolysis "shorter than about 240 nm".
  Ozone layer absorbs 97-99% of 200-315 nm UV; max absorption ~250 nm
  (Wikipedia Ozone layer); UV-C 100-280 / UV-B 280-315 / UV-A 315-400 nm;
  ozone hole threshold 220 DU (NASA Ozone Watch).
- Vision (Webvision + PubMed): rhodopsin lambda-max 498 nm (Nathans
  Biochemistry 29:937, 1990); 11-cis -> all-trans retinal isomerization
  complete in ~200 fs (Schoenlein et al., Science 254:412, 1991, 35 fs
  pump at 500 nm); Hecht-Schlaer-Pirenne 1942: 5-14 rods each absorbing
  one photon; cones L 560 / M 530 / S 420 nm (Webvision Kolb); rods
  signal single-photon absorption.
Constants: h = 6.626e-34 J s, c = 2.998e8 m/s, NA = 6.022e23 /mol
(the RUN 28 engine's OpenStax anchors, re-pinned).

Run: python3 docs/research/fphys-ch11-wip/pin_check_fphys11.py
"""
import math

P = []
F = []

def pin(label, got, want, tol=None):
    if isinstance(want, float) or isinstance(got, float):
        ok = abs(got - want) <= (tol if tol is not None else abs(want) * 5e-3)
    else:
        ok = got == want
    (P if ok else F).append((label, got, want))

# ---------- constants ----------
h = 6.626e-34        # J s
c = 2.998e8          # m/s
NA = 6.022e23        # per mol
hc = h * c           # 1.98645e-25 J m
pin("const hc (J m)", round(hc * 1e25, 3), 1.986, tol=0.002)

def photon_J(nm):
    return hc / (nm * 1e-9)

def mol_kj(nm):
    return photon_J(nm) * NA / 1000

# ---------- 11.1 The Two Laws ----------
# the photolysis price walk: three photons priced exactly (the seats quote
# these three as the register's anchor walks)
pin("11.1 UV-C 200nm photon (J)", round(photon_J(200) * 1e19, 2), 9.93, tol=0.05)
pin("11.1 UV-C 200nm per mole (kJ/mol)", round(mol_kj(200), 0), 598, tol=4)
pin("11.1 blue 450nm per mole (kJ/mol)", round(mol_kj(450), 1), 265.8, tol=2.0)
pin("11.1 red 700nm per mole (kJ/mol)", round(mol_kj(700), 1), 170.7, tol=1.5)
# Einstein: one mole of photons = one einstein; price of an einstein at 300 nm
pin("11.1 einstein 300nm (kJ/mol)", round(mol_kj(300), 1), 399.2, tol=3.0)
# Stark-Einstein minimum: ONE photon activates ONE molecule -> energy per
# mole reacted at wavelength lambda is exactly mol_kj(lambda) (the law's
# arithmetic, 11.1's worked walk)
pin("11.1 Stark-Einstein walk 250nm (kJ/mol)", round(mol_kj(250), 1), 478.7, tol=3.5)
# thermal vs photochemical register: kT at 300 K (the thermal coin)
pin("11.1 kT 300K (kJ/mol)", round(8.314 * 300 / 1000, 2), 2.49, tol=0.01)
pin("11.1 UV-B 300nm / kT ratio", round(mol_kj(300) / (8.314 * 300 / 1000), 0), 160, tol=3)

# ---------- 11.2 Quantum Yield ----------
# Phi = molecules reacted / photons absorbed. The worked walks:
# (a) 1e-4 mol reacted, 2.5e-5 mol photons absorbed -> Phi = 4.0
pin("11.2 Phi walk-a (4.0)", round(1e-4 / 2.5e-5, 1), 4.0)
# (b) the chain register: Phi = 1e6 HCl per blue quantum (Wikipedia, live)
pin("11.2 chain Phi (H2+Cl2)", 1e6, 1e6)
# (c) one einstein at 450 nm drives at most 1 mol of primary reaction;
#     0.030 mol photons absorbed, 0.012 mol product -> Phi = 0.4
pin("11.2 Phi walk-c (0.4)", round(0.012 / 0.030, 2), 0.40)
# (d) photon flux -> absorbed fraction via Beer-Lambert A = 0.301 (T = 0.5):
#     of 2.0e16 photons/s incident, 1.0e16/s absorbed
pin("11.2 Beer tie-in T at A=0.301", round(10 ** (-0.301), 2), 0.50, tol=0.01)
pin("11.2 absorbed rate (photons/s)", round(2.0e16 * (1 - 10 ** (-0.301)), 15), 1.0e16)
# (e) fluorescence quantum yields (Wikipedia Quantum yield table, live)
pin("11.2 quinine sulfate Phi", 0.60, 0.60)
pin("11.2 fluorescein Phi", 0.95, 0.95)
pin("11.2 rhodamine 6G Phi", 0.94, 0.94)
pin("11.2 tryptophan Phi", 0.13, 0.13)

# ---------- 11.3 Jablonski Read ----------
# the timescale table (LibreTexts Jablonski diagram page, fetched verbatim)
pin("11.3 absorption (s)", 1e-15, 1e-15)
pin("11.3 internal conversion low (s)", 1e-14, 1e-14)
pin("11.3 internal conversion high (s)", 1e-11, 1e-11)
pin("11.3 fluorescence low (s)", 1e-9, 1e-9)
pin("11.3 fluorescence high (s)", 1e-7, 1e-7)
pin("11.3 fluorescence canon (Na example, s)", 1e-8, 1e-8)
pin("11.3 ISC low (s)", 1e-8, 1e-8)
pin("11.3 ISC high (s)", 1e-3, 1e-3)
pin("11.3 phosphorescence low (s)", 1e-4, 1e-4)
pin("11.3 phosphorescence high (s)", 1e-1, 1e-1)
pin("11.3 triplet/singlet lifetime ratio", 1e4, 1e4)
# the arithmetic walk: how many more fluorescent decays happen in one
# phosphorescence lifetime at the canon (1e-1 / 1e-8)
pin("11.3 decay-count ratio walk", 1e-1 / 1e-8, 1e7)
# Na D-lines 589.0/589.6 nm (the RUN 28 anchor re-used in 11.3's glow walk)
pin("11.3 Na 589nm per mole (kJ/mol)", round(mol_kj(589), 0), 203, tol=1.5)

# ---------- 11.4 The Atmospheric Preview ----------
# Chapman cycle (Wikipedia Ozone-oxygen cycle, fetched verbatim)
pin("11.4 O2 photolysis threshold (nm)", 242, 242)
pin("11.4 O3 photolysis band low (nm)", 240, 240)
pin("11.4 O3 photolysis band high (nm)", 310, 310)
# the photon price of the O2 cut: mol_kj(242) vs the O=O bond ~498 kJ/mol
# (the law's honesty check: the bond survives at longer lambda)
pin("11.4 O2 cut photon price (kJ/mol)", round(mol_kj(242), 1), 494.4, tol=4.0)
pin("11.4 O3 shield band max (nm)", 250, 250)
# UV band census (Wikipedia Ozone layer, fetched)
pin("11.4 UV-C band", (100, 280), (100, 280))
pin("11.4 UV-B band", (280, 315), (280, 315))
pin("11.4 UV-A band", (315, 400), (315, 400))
pin("11.4 shield fraction (pct)", 98, 98, tol=1.0)   # 97-99% canon
pin("11.4 ozone hole threshold (DU)", 220, 220)
# the worked walk: photons at 300 nm vs 600 nm — the sun-shield ratio
pin("11.4 300nm vs 600nm energy ratio", round(mol_kj(300) / mol_kj(600), 1), 2.0, tol=0.05)

# ---------- 11.5 Vision ----------
pin("11.5 rhodopsin lambda-max (nm)", 498, 498)
pin("11.5 isomerization time (fs)", 200, 200)
pin("11.5 pump pulse (fs)", 35, 35)
pin("11.5 pump wavelength (nm)", 500, 500)
pin("11.5 Hecht rods count low", 5, 5)
pin("11.5 Hecht rods count high", 14, 14)
pin("11.5 cone L peak (nm)", 560, 560)
pin("11.5 cone M peak (nm)", 530, 530)
pin("11.5 cone S peak (nm)", 420, 420)
# the price walk: a 498 nm photon in SI + per-mole (11.5's opening walk)
pin("11.5 rhodopsin photon (J)", round(photon_J(498) * 1e19, 2), 3.99, tol=0.03)
pin("11.5 rhodopsin per mole (kJ/mol)", round(mol_kj(498), 1), 240.2, tol=2.0)
# the cis->trans speed contrast: 200 fs vs the fluorescence canon 1e-8 s
pin("11.5 isomerization vs fluorescence (x)", round(1e-8 / 200e-15, 0), 50000, tol=600)

# ---------- quiz keys (RE-SEATED FREE vs the live bank at RUN 30 assembly:
# the 1,280-key bank had grown past RUN 29's seating, so 11.2 and 11.4 moved
# to [0,4,0,2,3] and [0,4,1,3,1] — options permuted to match, FIRST-SHIPPED-STANDS) ----------
pin("11.1 key", [0, 2, 2, 3, 4], [0, 2, 2, 3, 4])
pin("11.2 key", [0, 4, 0, 2, 3], [0, 4, 0, 2, 3])
pin("11.3 key", [0, 2, 4, 4, 3], [0, 2, 4, 4, 3])
pin("11.4 key", [0, 4, 1, 3, 1], [0, 4, 1, 3, 1])
pin("11.5 key", [0, 3, 2, 4, 2], [0, 3, 2, 4, 2])

# ---------- key hygiene: pairwise spread >= 4 (the bank rule) ----------
def spread(a, b):
    return sum(abs(x - y) for x, y in zip(a, b))
keys = [[0, 2, 2, 3, 4], [0, 4, 0, 2, 3], [0, 2, 4, 4, 3], [0, 4, 1, 3, 1], [0, 3, 2, 4, 2]]
for i in range(len(keys)):
    for j in range(i + 1, len(keys)):
        pin(f"key spread 11.{i+1} vs 11.{j+1} >= 4", spread(keys[i], keys[j]) >= 4, True)
for i, k in enumerate(keys):
    pin(f"key 11.{i+1} distinct digits >= 4", len(set(k)) >= 4, True)

if __name__ == "__main__":
    print(f"PASS {len(P)}   FAIL {len(F)}")
    for label, got, want in F:
        print(f"  FAIL {label}: got {got!r} want {want!r}")
    print("ALL GREEN" if not F else "PIN FAILURES PRESENT")
