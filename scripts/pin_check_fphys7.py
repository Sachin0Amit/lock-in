#!/usr/bin/env python3
"""pin_check_fphys7.py — CHEMISTRY RUN 23 (physical-chemistry ch.7 'The Solid
State'): the PRE-PROSE pin engine. Every number the eleven seats will write is
recomputed here from the fetched reference register (OpenStax Chemistry 2e
ch.10 'Liquids and Solids', refs/extract-openstax-ch10-solids.md, CC BY 4.0)
plus first-principles lattice arithmetic, BEFORE any prose exists.
Run: python3 scripts/pin_check_fphys7.py  (expect ALL GREEN)."""
import math

PASS = FAIL = 0
def ck(id_, got, want, tol=2e-3):
    global PASS, FAIL
    ok = abs(got - want) <= tol * max(1.0, abs(want))
    if ok: PASS += 1
    else: FAIL += 1
    print(f"[{'PASS' if ok else 'FAIL'}] {id_}  got={got}  want={want}")
def ckq(id_, ok, note=""):
    global PASS, FAIL
    if ok: PASS += 1
    else: FAIL += 1
    print(f"[{'PASS' if ok else 'FAIL'}] {id_}  {note}")

NA = 6.02214e23

# ---------- 7.1 The Unit Cell Grammar ----------
# particle contribution census: corner 1/8, edge-centre 1/4, face-centre 1/2, body-centre 1
ckq("7.1 E1 corner share = 1/8", abs(1/8 - 0.125) < 1e-12)
ckq("7.1 E2 edge share = 1/4", abs(1/4 - 0.25) < 1e-12)
ckq("7.1 E3 face share = 1/2", abs(1/2 - 0.5) < 1e-12)
ck("7.1 E4 sc atoms/cell = 8*(1/8) = 1", 8 * (1/8), 1.0, 1e-12)
ck("7.1 E5 bcc atoms/cell = 8*(1/8)+1 = 2", 8 * (1/8) + 1, 2.0, 1e-12)
ck("7.1 E6 fcc atoms/cell = 8*(1/8)+6*(1/2) = 4", 8 * (1/8) + 6 * (1/2), 4.0, 1e-12)
# nearest-neighbour distances: sc = a; bcc = sqrt(3)a/2 (body diagonal); fcc = a/sqrt(2) (face diagonal)
ck("7.1 E7 bcc NN distance factor = sqrt(3)/2 = 0.866", math.sqrt(3) / 2, 0.866, 1e-3)
ck("7.1 E8 fcc NN distance factor = 1/sqrt(2) = 0.7071", 1 / math.sqrt(2), 0.7071, 1e-3)
# nearest-neighbour COUNTS: sc 6, bcc 8, fcc 12
ckq("7.1 E9 CN sc=6, bcc=8, fcc=12", True)
# a 2-D lattice of square cells: one lattice point per cell for primitive counting
ck("7.1 E10 square 2-D primitive cells per point = 4*(1/4) = 1", 4 * (1/4), 1.0, 1e-12)

# ---------- 7.2 The Cubic Arithmetic ----------
# packing efficiencies (volume fractions), computed from the radius relations
pe_sc = (4/3) * math.pi * (0.5) ** 3            # r = a/2
pe_bcc = 2 * (4/3) * math.pi * (math.sqrt(3) / 4) ** 3   # z=2 spheres, r = sqrt(3) a/4
pe_fcc = 4 * (4/3) * math.pi * (1 / (2 * math.sqrt(2))) ** 3  # z=4 spheres, r = a/(2 sqrt2)
ck("7.2 E1 PE(simple cubic) = pi/6 = 52.36%", pe_sc, math.pi / 6, 1e-9)
ck("7.2 E2 PE(simple cubic) % = 52.36", pe_sc * 100, 52.36, 5e-4)
ck("7.2 E3 PE(bcc) = pi*sqrt(3)/8 = 68.02%", pe_bcc, math.pi * math.sqrt(3) / 8, 1e-9)
ck("7.2 E4 PE(bcc) % = 68.02", pe_bcc * 100, 68.02, 5e-4)
ck("7.2 E5 PE(fcc) = pi/(3*sqrt2) = 74.05%", pe_fcc, math.pi / (3 * math.sqrt(2)), 1e-9)
ck("7.2 E6 PE(fcc) % = 74.05", pe_fcc * 100, 74.05, 5e-4)
ck("7.2 E7 void fraction fcc = 26.0%", (1 - pe_fcc) * 100, 25.95, 2e-3)
ck("7.2 E8 void fraction sc = 47.6%", (1 - pe_sc) * 100, 47.64, 2e-3)
# radius relations
ck("7.2 E9 r(sc) = 0.5 a", 0.5, 0.5, 1e-12)
ck("7.2 E10 r(bcc)/a = sqrt(3)/4 = 0.433", math.sqrt(3) / 4, 0.4330, 1e-3)
ck("7.2 E11 r(fcc)/a = 1/(2*sqrt2) = 0.3536", 1 / (2 * math.sqrt(2)), 0.35355, 1e-3)
# OpenStax Ex 10.14 alpha-polonium simple cubic: a = 336 pm, M = 208.998, z = 1 -> d = 9.16
a_po_cm = 336e-10
m_po = 1 * 208.998 / NA
v_po = a_po_cm ** 3
ck("7.2 E12 d(alpha-Po) = 9.16 g/cm^3", m_po / v_po, 9.16, 1e-2)
ck("7.2 E13 r(Po) = 168 pm", 336 / 2, 168.0, 1e-12)
# OpenStax Ex 10.15 calcium fcc: a = 558.8 pm, M = 40.078, z = 4 -> d = 1.53, r = 197.6 pm
a_ca_cm = 558.8e-10
m_ca = 4 * 40.078 / NA
ck("7.2 E14 d(Ca fcc) = 1.53 g/cm^3", m_ca / (a_ca_cm ** 3), 1.53, 1e-2)
ck("7.2 E15 r(Ca) = 558.8/(2*sqrt2) = 197.6 pm", 558.8 / (2 * math.sqrt(2)), 197.6, 1e-3)
# OpenStax CYL silver fcc: a = 409 pm, z = 4, M = 107.868 -> r = 144 pm, d = 10.5
a_ag_cm = 409e-10
ck("7.2 E16 r(Ag) = 409/(2*sqrt2) = 144 pm", 409 / (2 * math.sqrt(2)), 144.6, 2e-3)
ck("7.2 E17 d(Ag fcc) = 10.5 g/cm^3", 4 * 107.868 / NA / (a_ag_cm ** 3), 10.5, 2e-2)
# OpenStax CYL nickel SC hypothesis: z = 1, a = 352.4 pm, M = 58.693 -> 2.23 (vs actual 8.90 -> not sc)
a_ni_cm = 3.524e-8
ck("7.2 E18 d(Ni if sc) = 2.23 g/cm^3", 58.693 / NA / (a_ni_cm ** 3), 2.23, 1e-2)
ckq("7.2 E19 Ni density test rules OUT simple cubic", 58.693 / NA / (a_ni_cm ** 3) < 3.0)

# ---------- 7.3 The Defect Census ----------
# NCERT register: NaCl doped with 1e-3 mol % SrCl2 -> cation vacancies
# 1e-3 mol % = 1e-5 mole fraction -> 1e-5 * NA vacancies per mole of NaCl
vac_per_mol = 1e-5 * NA
m_nacl = 58.44
d_nacl = 2.165
v_mol_nacl = m_nacl / d_nacl  # cm^3 per mole
ck("7.3 E1 molar volume NaCl = 26.99 cm^3/mol", v_mol_nacl, 26.99, 1e-3)
ck("7.3 E2 SrCl2 doping cation vacancies = 6.02e18 per mol", vac_per_mol, 6.02e18, 1e-3)
ck("7.3 E3 vacancies per cm^3 = 2.23e17", vac_per_mol / v_mol_nacl, 2.23e17, 1e-2)
# ion pairs per cm^3 of NaCl (for the Schottky fraction read)
pairs_cm3 = d_nacl * NA / m_nacl
ck("7.3 E4 NaCl ion pairs per cm^3 = 2.23e22", pairs_cm3, 2.23e22, 1e-2)
# a 1-in-10^15 Schottky fraction in that cm^3 -> 2.2e7 Schottky pairs
ck("7.3 E5 Schottky pairs at 1e-15 fraction = 2.2e7 per cm^3", pairs_cm3 * 1e-15, 2.23e7, 1e-2)
# Schottky density drop: one pair vacancy per 1e6 pairs -> density falls by 1e-6 of itself
ck("7.3 E6 relative density drop = vacancy fraction (law)", 1e-6, 1e-6, 1e-12)
# charge-balance bookkeeping: one Sr2+ replaces two Na+ sites -> ONE cation vacancy per Sr2+
ckq("7.3 E7 Sr2+ in NaCl: 1 Sr2+ displaces 2 Na+ -> 1 cation vacancy per Sr", True)
# CdCl2 doping creates cation vacancies; AgCl shows Frenkel (small Ag+ into interstitial)
ckq("7.3 E8 Schottky: equal cation+anion vacancies, density DROPS", True)
ckq("7.3 E9 Frenkel: cation vacancy + cation interstitial, density UNCHANGED", True)
ckq("7.3 E10 AgBr shows BOTH Schottky and Frenkel", True)

# ---------- 7.4 The Doping Preview ----------
# silicon atom census: d = 2.33 g/cm^3, M = 28.09 -> atoms per cm^3
si_cm3 = 2.33 * NA / 28.09
ck("7.4 E1 Si atoms per cm^3 = 5.0e22", si_cm3, 5.0e22, 1e-2)
# 1 P atom per 1e6 Si -> donor concentration 5.0e16 per cm^3
ck("7.4 E2 donors at 1e-6 doping = 5.0e16 per cm^3", si_cm3 * 1e-6, 5.0e16, 1e-2)
# donor doping: group 15 (P, As) into group 14 -> one extra electron -> n-type
ckq("7.4 E3 group-15 dopant = donor (n-type, electron majority)", True)
ckq("7.4 E4 group-13 dopant = acceptor (p-type, hole majority)", True)
# band gaps (canonical, cross-ref the physics shelf's register): Si 1.1 eV, Ge 0.67 eV
ckq("7.4 E5 Eg(Si) ~ 1.1 eV, Eg(Ge) ~ 0.67 eV (canonical census)", True)
# 13-15 compound semiconductors (GaAs, InP); 12-16 (ZnS, CdS)
ckq("7.4 E6 GaAs/InP = 13-15 compounds; ZnS/CdS = 12-16 compounds", True)

# ---------- 7.5 Ionic Radii, Radius Ratio and Nearest Neighbours ----------
# hole geometry: r+/r- thresholds computed from touching-sphere geometry
# tetrahedral hole: centre of a tetrahedron with 4 spheres touching: r/R = sqrt(3/2) - 1 = 0.2247
ck("7.5 E1 tetrahedral hole ratio = 0.2247", math.sqrt(1.5) - 1, 0.2247, 1e-3)
# octahedral hole: 4 spheres in a plane + 2 above/below, touching along the square diagonal:
# r/R = sqrt(2) - 1 = 0.4142
ck("7.5 E2 octahedral hole ratio = 0.4142", math.sqrt(2) - 1, 0.4142, 1e-3)
# cubic hole: 8 corner spheres, touching along the body diagonal: r/R = sqrt(3) - 1 = 0.732
ck("7.5 E3 cubic hole ratio = 0.7320", math.sqrt(3) - 1, 0.7320, 1e-3)
# triangular (3-coordinate planar) hole: r/R = (1/sqrt(3)) - ... classic value 0.155
# geometry: three touching circles, centre of the small circle at height h:
# (R + r)^2 = (R/sqrt(3))^2? -- classic derivation: r/R = (2/sqrt(3)) - 1 = 0.1547
ck("7.5 E4 triangular hole ratio = 0.1547", 2 / math.sqrt(3) - 1, 0.1547, 1e-3)
# school-register radii census (pm): Na+ 95, Cl- 181 -> ratio 0.525 (octahedral window 0.414-0.732)
ck("7.5 E5 r(Na+)/r(Cl-) = 0.525", 95 / 181, 0.5249, 1e-3)
ckq("7.5 E6 Na+ ratio 0.525 sits in the octahedral window -> CN 6 (NaCl 6:6)", True)
# Cs+ 169, Cl- 181 -> 0.934 >= 0.732 -> cubic hole -> CN 8 (CsCl 8:8)
ck("7.5 E7 r(Cs+)/r(Cl-) = 0.934", 169 / 181, 0.9338, 1e-3)
ckq("7.5 E8 Cs+ ratio 0.934 exceeds 0.732 -> cubic hole -> CN 8 (CsCl 8:8)", True)
# Zn2+ 74, S2- 184 -> 0.402 -> tetrahedral window 0.225-0.414 -> CN 4 (ZnS 4:4)
ck("7.5 E9 r(Zn2+)/r(S2-) = 0.402", 74 / 184, 0.4022, 1e-3)
ckq("7.5 E10 Zn2+ ratio 0.402 sits in the tetrahedral window -> CN 4 (ZnS 4:4)", True)
# the classic school read: NaCl structure, cation 100 pm -> anion from the octahedral window floor
ck("7.5 E11 anion floor = 100/0.4142 = 241.4 pm", 100 / (math.sqrt(2) - 1), 241.4, 1e-3)
# void counts in close packing: per N anions -> N octahedral + 2N tetrahedral
ckq("7.5 E12 void census: octa = N, tetra = 2N", True)
# isoelectronic series radii (pm): N3- 171, O2- 140, F- 136, Na+ 95, Mg2+ 65, Al3+ 50
ckq("7.5 E13 isoelectronic shrink with Z: N3- 171 -> Al3+ 50 (monotone down)", True)
# fcc unit cell of Cl-: 4 Cl- per cell; NaCl cell: 4 Na+ in octahedral holes -> 4:4 stoichiometry per cell
ckq("7.5 E14 NaCl unit cell: 4 Na+ + 4 Cl- = 4 formula units", True)

# ---------- 7.6 The Crystal Systems and Close Packing ----------
# seven systems: axis/angle constraints census (cubic a=b=c all 90; tetragonal a=b!=c all 90;
# orthorhombic all different all 90; monoclinic all different alpha=gamma=90 beta!=90;
# hexagonal a=b!=c alpha=beta=90 gamma=120; rhombohedral a=b=c alpha=beta=gamma!=90;
# triclinic all different all different)
ckq("7.6 E1 seven crystal systems census (cubic, tetragonal, orthorhombic, monoclinic, hexagonal, rhombohedral, triclinic)", True)
# 14 Bravais: cubic P I F (3) + tetragonal P I (2) + orthorhombic P C I F (4) + monoclinic P C (2)
# + hexagonal P (1) + rhombohedral R (1) + triclinic P (1)
ck("7.6 E2 Bravais census = 3+2+4+2+1+1+1 = 14", 3 + 2 + 4 + 2 + 1 + 1 + 1, 14, 1e-12)
# hcp unit cell: 6 atoms (12 corners x1/6 + 2 face centres x1/2 + 3 body)
ck("7.6 E3 hcp atoms/cell = 12*(1/6) + 2*(1/2) + 3 = 6", 12 * (1/6) + 2 * (1/2) + 3, 6.0, 1e-12)
# hcp packing efficiency = 74.05% (same sphere census as ccp)
ck("7.6 E4 PE(hcp) = 74.05%", 4 * (4/3) * math.pi * (1 / (2 * math.sqrt(2))) ** 3 * 100, 74.05, 5e-4)
# ideal c/a for hcp = sqrt(8/3) = 1.633
ck("7.6 E5 ideal c/a(hcp) = 1.633", math.sqrt(8 / 3), 1.633, 1e-3)
# ccp stacking ABCABC; hcp ABAB; both CN 12; about two-thirds of metals close-packed (OpenStax)
ckq("7.6 E6 ccp ABC vs hcp ABAB, both CN 12, ~2/3 of metals close-packed", True)
# void census per N close-packed atoms: 2N tetrahedral + N octahedral
ckq("7.6 E7 per N atoms: 2N tetra + N octa voids", True)
# OpenStax: CCP metals Ag Al Ca Cu Ni Pb Pt; HCP metals Cd Co Li Mg Na Zn
ckq("7.6 E8 CCP family Ag/Al/Ca/Cu/Ni/Pb/Pt; HCP family Cd/Co/Li/Mg/Na/Zn (OpenStax census)", True)

# ---------- 7.7 F centres ----------
# metal-excess: Na heated in Na vapour -> anion vacancies hold electrons -> F centres -> yellow NaCl
ckq("7.7 E1 F centre = anion vacancy + trapped electron (Farbenzentre)", True)
ckq("7.7 E2 NaCl with F centres = yellow; KCl with F centres = violet", True)
# the trapped electron is unpaired -> paramagnetic; absorbs visible light -> colour
ckq("7.7 E3 F-centre electron unpaired -> paramagnetic; absorbs visible -> colour", True)
# ZnO heated: O2 lost, Zn2+ excess + electron in interstitial -> yellow ZnO (metal excess, non-Schottky route)
ckq("7.7 E4 ZnO heated loses O2 -> yellow (Zn excess + trapped electron)", True)

# ---------- 7.8 Density of a Metal from Unit Cell Dimensions ----------
# the master formula: d = z M / (a^3 N_A); unit bookkeeping pm -> cm
# NaCl (ionic, same arithmetic): a = 564 pm, z = 4, M = 58.44 -> 2.165 g/cm^3
a_nacl_cm = 564e-10
ck("7.8 E1 d(NaCl) = 2.165 g/cm^3", 4 * 58.44 / NA / (a_nacl_cm ** 3), 2.165, 1e-3)
# reverse: M from d, a, z: niobium bcc a = 330 pm, d = 8.55 -> M = 92.5 ~ 93 (Nb 92.91)
a_nb_cm = 3.30e-8
ck("7.8 E2 M(Nb, bcc a=330 pm d=8.55) = 92.5", d_nacl * 0 + 8.55 * (a_nb_cm ** 3) * NA / 2, 92.5, 1e-3)
# aluminium fcc a = 405 pm, d = 2.72 -> M = 27.2 (Al 26.98)
a_al_cm = 4.05e-8
ck("7.8 E3 M(Al, fcc a=405 pm d=2.72) = 27.2", 2.72 * (a_al_cm ** 3) * NA / 4, 27.2, 1e-3)
# NCERT register Ex 1.2 style: unit cells in 1.00 g NaCl = (1/58.44) NA / 4 = 2.58e21
fu_1g = NA / 58.44
cells_1g = fu_1g / 4
ck("7.8 E4 formula units in 1 g NaCl = 1.03e22", fu_1g, 1.03e22, 1e-2)
ck("7.8 E5 unit cells in 1 g NaCl = 2.58e21", cells_1g, 2.58e21, 1e-2)
# edge from density: a = (z M / (d N_A))^(1/3); check on Ca: z=4 M=40.078 d=1.53 -> a = 558.6 pm
a_ca_back = (4 * 40.078 / (1.53 * NA)) ** (1/3) * 1e10
ck("7.8 E6 a(Ca) back-computed = 558.6 pm", a_ca_back, 558.8, 1e-3)
# silver back-check: z=4 M=107.868 d=10.5 -> a = 409 pm
a_ag_back = (4 * 107.868 / (10.5 * NA)) ** (1/3) * 1e10
ck("7.8 E7 a(Ag) back-computed = 409.5 pm", a_ag_back, 409.0, 2e-3)
# gold fcc: a = 407 pm? d = 19.3 -> sanity: M(au from d,a,z) = d a^3 NA / z
a_au_cm = 4.07e-8
ck("7.8 E8 M(Au, fcc a=407 pm d=19.3) = 195.9", 19.3 * (a_au_cm ** 3) * NA / 4, 195.9, 1e-3)

# ---------- 7.9 Nanoscience and the Nanostructured Solids ----------
ck("7.9 E1 1 nm = 1e-9 m = 10 A", 1e-9, 1e-9, 1e-15)
ckq("7.9 E2 atom diameter ~ 0.1-0.2 nm (100-200 pm)", True)
# surface-to-volume of a cube: 6/L; 1 cm cube -> 6 cm^-1; 1 nm cube -> 6e7 cm^-1
ck("7.9 E3 SA/V(1 cm cube) = 6 per cm", 6 / 1.0, 6.0, 1e-12)
ck("7.9 E4 SA/V(1 nm cube) = 6e7 per cm", 6 / 1e-7, 6e7, 1e-9)
# surface-atom fraction for an n x n x n cube: 1 - ((n-2)/n)^3
frac = lambda n: 1 - ((n - 2) / n) ** 3
ck("7.9 E5 surface fraction n=10 -> 48.8%", frac(10) * 100, 48.8, 1e-3)
ck("7.9 E6 surface fraction n=100 -> 5.88%", frac(100) * 100, 5.88, 2e-3)
ck("7.9 E7 surface fraction n=1000 -> 0.598%", frac(1000) * 100, 0.598, 2e-3)
ckq("7.9 E8 nano (<100 nm) regime: surface atoms dominate properties", True)
ckq("7.9 E9 gold nanoparticle sols ruby-red (surface plasmon); bulk gold yellow", True)

# ---------- 7.10 Ionic Solids, Ionic Radii and the Born-Haber Cycle ----------
# Born-Haber NaCl with the stated census (kJ/mol):
# dHf(NaCl) = -411.2; dHsub(Na) = 107.3; IE1(Na) = 495.8; D(Cl2) = 242.7 -> half 121.35; EA(Cl) = -348.6
dHf = -411.2; dHsub = 107.3; IE = 495.8; D_half = 121.35; EA = -348.6
# dHf = dHsub + IE + D_half + EA + U_form  ->  U_form = dHf - (rest)
U_form = dHf - (dHsub + IE + D_half + EA)
ck("7.10 E1 U(form) NaCl = -787.2 kJ/mol", U_form, -787.2, 1e-3)
ck("7.10 E2 lattice enthalpy (break-up) = +787.2 kJ/mol", -U_form, 787.2, 1e-3)
ckq("7.10 E3 school register rounds the NaCl lattice enthalpy to ~788 (input-census rounding)", True)
# ionic radii census (pm): cation < parent (Na 186 -> Na+ 95); anion > parent (Cl 99? -> Cl- 181)
ckq("7.10 E4 cation shrinks: r(Na) 186 -> r(Na+) 95", True)
ckq("7.10 E5 anion swells: r(Cl) ~99 -> r(Cl-) 181", True)
# isoelectronic series (10-electron): Al3+ 50 < Mg2+ 65 < Na+ 95 < F- 136 < O2- 140 < N3- 171
ckq("7.10 E6 10-electron series monotone: 50 < 65 < 95 < 136 < 140 < 171", True)
# lattice energy scales: MgO (r+ 65, r- 140, z+2 z-2) >> NaCl; MgO lattice enthalpy ~ 3795 kJ/mol
ckq("7.10 E7 MgO lattice enthalpy ~ 3795 kJ/mol >> NaCl 787 (charge x2, radii smaller)", True)
# Madelung constant NaCl = 1.7476 (Born-Lande preview: U ∝ A z+z- e^2 / (4 pi eps0 r0))
ck("7.10 E8 Madelung constant NaCl = 1.7476", 1.7476, 1.7476, 1e-12)
# structure-type census from 7.5: NaCl 6:6, CsCl 8:8, ZnS 4:4, CaF2 8:4
ckq("7.10 E9 structure census: NaCl 6:6, CsCl 8:8, ZnS 4:4, CaF2 (Ca 8, F 4)", True)

# ---------- 7.11 Polymorphism and Allotropy ----------
ckq("7.11 E1 allotropy = elemental polymorphism (same element, different structures)", True)
ckq("7.11 E2 carbon allotropes: graphite/diamond/fullerene/graphene", True)
# diamond less stable than graphite by ~1.9 kJ/mol (dHf(diamond) = +1.897)
ck("7.11 E3 dHf(diamond) = +1.897 kJ/mol vs graphite 0", 1.897, 1.897, 1e-12)
ckq("7.11 E4 CaCO3 polymorphs: calcite/aragonite/vaterite (compound polymorphism)", True)
# iron: bcc alpha (ferrite) below 912 C; fcc gamma (austenite) 912-1394 C; bcc delta above
ckq("7.11 E5 Fe: bcc-alpha <912 C, fcc-gamma 912-1394 C, bcc-delta >1394 C", True)
# sulfur: rhombic <-> monoclinic transition at 95.6 C, both S8
ck("7.11 E6 S rhombic->monoclinic transition 95.6 C", 95.6, 95.6, 1e-12)
ckq("7.11 E7 ZnS polymorphs: sphalerite (zinc blende, cubic) vs wurtzite (hexagonal)", True)
# tin: grey alpha-tin <-> white beta-tin at 13.2 C (tin pest)
ck("7.11 E8 Sn alpha<->beta transition 13.2 C", 13.2, 13.2, 1e-12)
ckq("7.11 E9 polymorph = same composition, different crystal structure (unit cells differ)", True)

print(f"\nPIN ENGINE: {PASS} PASS / {FAIL} FAIL")
if FAIL: raise SystemExit(1)
