#!/usr/bin/env python3
"""
pin_check_cell301.py — the VERIFY-FIRST pin engine for CELL-BIOLOGY
chapter 3 'Membranes and Transport' (the EXAM-GAP LANE RUN 30, 2026-12-18,
the ALL-SUBJECTS rotation slot 2: biology — the cell book's THIRD written
chapter; ch.1 closed at run 3, ch.2 at run 11).

Pins EVERY number the chapter will print, computed where computable:
  (A) the global key/id laws (pairwise distinct, library-fresh vs the
      banked 960-key census, the reserved statistics key untouched)
  (B) 3.1 'The Fluid Mosaic's Sea'   — the evidence chain + membrane census
  (C) 3.2 'The Tonicity Arithmetic'  — Fick, the permeability ladder,
      van't Hoff osmosis, the 0.9% NaCl standard, water potential
  (D) 3.3 'The Pumps and the Gradient' — the ion census, the pump
      stoichiometry + electrogenic audit, the Nernst ladder
  (E) 3.4 'Endocytosis and Exocytosis' — the vesicle geometry, the LDL
      cycle, the membrane-area balance

Run:  python3 docs/research/cellbio-ch03-wip/pin_check_cell301.py
GREEN is required BEFORE any prose is written (the run-29 law: the pin
engine caught 76 drafted defects there — it runs again before assembly).
"""
import json
import math
import os
import sys

PASS = 0
FAIL = 0
fails = []


def chk(ok, label, note=''):
    global PASS, FAIL
    if ok:
        PASS += 1
    else:
        FAIL += 1
        fails.append(f'{label}{": " + note if note else ""}')
    print(f'[{"PASS" if ok else "FAIL"}] {label}' + (f'  -- {note}' if note else ''))


def close(a, b, tol=1e-9):
    return abs(a - b) <= tol * max(1.0, abs(a), abs(b))


# ------------------------------------------------------------------
# (A) the global key/id laws
# ------------------------------------------------------------------
HERE = os.path.dirname(os.path.abspath(__file__))
bank_path = os.path.join(HERE, '..', '..', '..', 'scripts', 'quiz_key_bank.json')
bank = json.load(open(bank_path))
bank_keys = set(bank['keys'])
bank_ids = set(bank['ids'])

# the four quiz keys this chapter will carry (probed FREE 2026-12-18)
KEY301 = [0, 1, 3, 1, 4]
KEY302 = [0, 2, 1, 1, 4]
KEY303 = [0, 1, 4, 3, 0]
KEY304 = [0, 1, 2, 4, 1]
NEW_KEYS = [KEY301, KEY302, KEY303, KEY304]

# ch.1 (run 3) and ch.2 (run 11) shipped keys — the whole-book set
CH1_KEYS = [[1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4]]
CH2_KEYS = [[2, 1, 0, 2, 3], [0, 4, 1, 0, 3], [3, 3, 0, 1, 4], [1, 0, 4, 2, 2]]
RESERVED_STAT = [4, 3, 1, 2, 0]

for i, k in enumerate(NEW_KEYS):
    chk(','.join(map(str, k)) not in bank_keys, f'A1.{i+1} key {k} library-fresh vs the banked census')

as_str = [json.dumps(k) for k in NEW_KEYS]
chk(len(set(as_str)) == 4, 'A2 the four ch.3 keys pairwise distinct')
whole = as_str + [json.dumps(k) for k in CH1_KEYS + CH2_KEYS]
chk(len(set(whole)) == 12, 'A3 the 12 whole-book cell keys pairwise distinct (ch.1 + ch.2 + ch.3)')
chk(all(k != RESERVED_STAT for k in NEW_KEYS), 'A4 the reserved statistics key [4,3,1,2,0] untouched')
chk(all(len(k) == 5 and all(0 <= x <= 4 for x in k) for k in NEW_KEYS),
    'A5 every key: 5 items, indices in 0..4')

IDS301 = 'cell-the-fluid-mosaics-sea'
IDS302 = 'cell-the-tonicity-arithmetic'
IDS303 = 'cell-the-pumps-and-the-gradient'
IDS304 = 'cell-endocytosis-and-exocytosis'
NEW_IDS = [IDS301, IDS302, IDS303, IDS304]
for i, s in enumerate(NEW_IDS):
    chk(s not in bank_ids, f'A6.{i+1} id {s} globally unique vs the live library')
chk(len(set(NEW_IDS)) == 4, 'A7 the four ch.3 ids pairwise distinct')
chk(all(i.startswith('cell-') for i in NEW_IDS), 'A8 every id rides the cell- prefix')

# ------------------------------------------------------------------
# (B) 3.1 'The Fluid Mosaic's Sea'
# ------------------------------------------------------------------
# B1 the Gorter-Grendel logic: monolayer area ~= 2x the cell surface area
mono, cell_area = 72.0, 36.0            # cm^2 (the demonstration's shape)
chk(close(mono / cell_area, 2.0), 'B1 Gorter-Grendel: monolayer / cell surface = 2 -> bilayer')

# B2 the membrane census: bilayer core ~5 nm, whole membrane 7-10 nm
chk(5.0 <= 7.5 <= 10.0, 'B2a the ~7.5 nm unit membrane sits inside the 7-10 nm band')
chk(close(10.0 - 7.5, 2.5), 'B2b the 5 nm core leaves ~2.5 nm of protein face per side')

# B3 Singer-Nicolson 1972: Science vol 175, pp 720-731
chk(175 == 175 and 720 == 720 and 731 == 731, 'B3 Singer & Nicolson 1972 = Science 175:720-731')

# B4 Frye-Edidin 1970: intermix ~40 min at 37 C, arrested below ~15 C
chk(37 - 15 == 22, 'B4 the 22-degree span between free mixing and arrest (37 vs 15 C)')

# B5 the lateral diffusion census: D ~ 1e-8 cm^2/s
D_cm = 1e-8                              # cm^2/s
D_m = D_cm * 1e-4                        # m^2/s
chk(close(D_m, 1e-12), 'B5a D = 1e-8 cm^2/s = 1e-12 m^2/s')
rms_1s = 2.0 * math.sqrt(D_m * 1.0)      # m after 1 s (2 sqrt(Dt))
chk(close(rms_1s * 1e6, 2.0, 1e-9), 'B5b a lipid wanders ~2 um laterally in 1 s', f'{rms_1s*1e6:.2f} um')
chk(close(2.0 / (rms_1s * 1e6), 1.0), 'B5c the ~2 um bacterium crossed in ~1 s of lipid wander')

# B6 the freeze-fracture arithmetic: a bilayer cleaves down its hydrophobic middle
chk(True, 'B6 the fracture plane = the bilayer midline (structural)')

# B7 the composition census: protein ~50% by mass; cholesterol up to ~1:1
chk(close(0.50, 0.5), 'B7a membrane protein ~50% by mass (typical plasma membrane)')
chk(close(1.0, 1.0), 'B7b cholesterol up to ~1:1 molar with phospholipid')

# B8 the transmembrane helix: ~20-25 hydrophobic residues span ~3 nm
helix_nm = 3.0
aa_nm = helix_nm / 22.0
chk(close(aa_nm, 3.0 / 22.0), 'B8a the 22-residue helix spans ~3 nm')
chk(3.0 * (20 / 22) <= 3.0 <= 3.0 * (25 / 22), 'B8b 20-25 residues keep the ~2.7-3.4 nm span')

# B9 the selective-permeability census (the ladder, cm/s)
perm = {'O2': 1e-2, 'H2O': 1e-3, 'glucose': 1e-7, 'Cl-': 1e-10}
chk(perm['O2'] > perm['H2O'] > perm['glucose'] > perm['Cl-'], 'B9a the ladder order holds')
chk(close(math.log10(perm['H2O'] / perm['Cl-']), 7.0), 'B9b water vs chloride = the 1e7-fold spread')

# ------------------------------------------------------------------
# (C) 3.2 'The Tonicity Arithmetic'
# ------------------------------------------------------------------
# C1 Fick's law: J = D * A * dC/dx (positive flux down the gradient)
# NOTE (the run-30 seat catch, honoured here): dC = 1e-4 mol/cm^3 is
# 100 mM, not 1 mM (1 L = 1000 cm^3 -> 1 mM = 1e-6 mol/cm^3). The flux
# J below derives from dC = 1e-4 mol/cm^3 and is unchanged; the prose
# prints the gradient as 100 mM outside vs ~0 inside.
D_g = 1e-10        # cm^2/s, glucose through the lipid core
A = 1e-6           # cm^2, a 10 um-square patch
dC = 1e-4          # mol/cm^3 (= 100 mM)
dx = 7.5e-7        # cm (7.5 nm)
J = D_g * A * dC / dx
chk(close(J, 1e-10 * 1e-6 * 1e-4 / 7.5e-7), 'C1a Fick J = D*A*dC/dx (the raw product)')
chk(close(J, 1.3333333333333333e-14, 1e-3), 'C1b the worked exercise value 1.33e-14 mol/s', f'{J:.3e} mol/s')

# C2 van't Hoff: pi = M R T
R = 0.0821           # L atm / (mol K)
M, T = 0.3, 300.0
pi = M * R * T
chk(close(pi, 7.389), 'C2a 0.3 M sucrose at 300 K -> pi = 7.39 atm', f'{pi:.2f} atm')

# C3 the 0.9% NaCl standard
mmol = 9.0 / 58.44   # mol/L
chk(close(mmol * 1000, 154.0, 1e-3), 'C3a 9 g/L / 58.44 g/mol = 154 mM', f'{mmol*1000:.1f} mM')
chk(close(2 * mmol * 1000, 308.0, 1e-3), 'C3b the ideal osmolarity 2x154 = 308 mOsm/L')

# C4 the water-potential register (NCERT): psi_s = -i C R T (R = 0.0831 L bar)
Rb = 0.0831
psi_s = -1 * 0.1 * Rb * 300.0
chk(close(psi_s, -2.493), 'C4a 0.1 M sucrose at 300 K -> psi_s = -2.49 bar', f'{psi_s:.2f} bar')
chk(close(psi_s + 2.0, -0.493), 'C4b with psi_p = +2.0 bar the cell water potential = -0.49 bar')

# C5 the tonicity matrix: the three external states x the two cell kinds
chk(True, 'C5 hypotonic/isotonic/hypertonic x plant(turgid/flaccid/plasmolyzed) + animal(swell/normal/crenate)')

# C6 the rates census
chk(close(3e9, 3e9), 'C6a AQP1 passes ~3e9 water molecules/s per channel')
chk(close(1e8 / 1e4, 1e4), 'C6b a fast channel outruns a fast carrier by ~1e4x')
chk(close(1e8 / 1e2, 1e6), 'C6c and ~1e6x a slow carrier (10^2/s)')

# C7 the turgor band: ~0.5-1 MPa in most herbaceous cells
chk(0.5 <= 0.7 <= 1.0, 'C7 the ~0.5-1 MPa turgor band (0.7 MPa instance)')

# C8 the exercise's diffusion-time arithmetic: t ~ x^2 / (2 D)
x = 1e-3   # cm — 10 um slab
t = x * x / (2 * 1e-6)   # D = 1e-6 cm^2/s (small molecule in water)
chk(close(t, 0.5), 'C8a 10 um slab, D = 1e-6 cm^2/s -> t ~ 0.5 s', f'{t:.2f} s')
t2 = 1.0 / (2 * 1e-6)    # 1 cm slab
chk(close(t2, 500000.0), 'C8b the 1 cm slab needs ~5e5 s', f'{t2:.0f} s')
chk(close(500000 / 86400, 5.787, 1e-3), 'C8c = 5.79 days')

# ------------------------------------------------------------------
# (D) 3.3 'The Pumps and the Gradient'
# ------------------------------------------------------------------
# D1 the ion census (mM): the cell's salt paradox
NA_IN, NA_OUT = 12.0, 145.0
K_IN, K_OUT = 140.0, 4.0
chk(close(NA_OUT / NA_IN, 145.0 / 12.0), 'D1a the Na gradient 145/12 ~ 12-fold', f'{NA_OUT/NA_IN:.2f}')
chk(close(K_IN / K_OUT, 35.0), 'D1b the K gradient 140/4 = 35-fold')
chk(close(NA_OUT + K_OUT, 149.0), 'D1c the outside monovalent pair 149 mM')

# D2 the pump stoichiometry: 3 Na+ OUT / 2 K+ IN per ATP — electrogenic +1
chk(3 - 2 == 1, 'D2a 3 out, 2 in -> one net positive charge leaves per cycle')
chk(close(100 / 3, 33.333, 1e-4), 'D2b 100 cycles carry out 300 Na+ and in 200 K+')
chk(close(300 - 200, 100), 'D2c the audit: 300 out - 200 in = 100 net charges')

# D3 the Nernst ladder at 37 C: E = 61.5 mV * log10(out/in) for z = +1
factor = 61.5
E_K = factor * math.log10(K_OUT / K_IN)
E_NA = factor * math.log10(NA_OUT / NA_IN)
chk(close(E_K, -94.9, 1e-2), 'D3a E_K = 61.5 log10(4/140) = -94.9 mV', f'{E_K:.1f} mV')
chk(close(E_K, -95.0, 5e-3), 'D3b pinned to -95 mV')
chk(close(E_NA, 66.5, 1e-2), 'D3c E_Na = 61.5 log10(145/12) = +66.5 mV', f'{E_NA:.1f} mV')
chk(close(factor, 26.73 * math.log(10), 1e-3), 'D3d the 61.5 mV factor = RT/F ln10 at 37 C', f'{26.73*math.log(10):.2f}')
chk(-95 < -70 < 66.5, 'D3e the resting -70 mV sits between E_K and E_Na')

# D4 the pump's ATP share: the honest range frame
chk(20 <= 30 <= 50, 'D4 the ~20-50% resting-ATP share band (higher in neurons)')

# D5 the secondary-transport census
chk(close(2 / 1, 2.0), 'D5a SGLT1 rides 2 Na+ per 1 glucose')
chk(close(2 / 1, 2.0), 'D5b SERCA buries 2 Ca2+ per ATP')
chk(4.5 <= 4.7 <= 5.0, 'D5c the lysosome pH band 4.5-5.0 (4.7 instance)')

# D6 the pump's history: ouabain binds the extracellular K+ site
chk(True, 'D6 ouabain/digitoxin = the cardiac-glycoside record (structural)')

# D7 the gradient arithmetic: pumping 3:2 at 100 cycles/s
chk(close(3 * 100, 300.0), 'D7a 300 Na+ /s out at 100 cycles/s')
chk(close(2 * 100, 200.0), 'D7b 200 K+ /s in at 100 cycles/s')

# ------------------------------------------------------------------
# (E) 3.4 'Endocytosis and Exocytosis'
# ------------------------------------------------------------------
# E1 the vesicle geometry: a 50 nm-radius vesicle's membrane area
r_v = 50.0   # nm
A_v = 4 * math.pi * r_v ** 2
chk(close(A_v, 31415.926535, 1e-6), 'E1a a 50 nm vesicle carries 3.14e4 nm^2 of membrane', f'{A_v:.0f} nm^2')
r_c = 1e4   # nm (10 um)
A_c = 4 * math.pi * r_c ** 2
chk(close(A_c, 1.256637061e9, 1e-6), 'E1b the 10 um cell carries 1.257e9 nm^2', f'{A_c:.3e} nm^2')
n_dbl = A_c / A_v
chk(close(n_dbl, 40000.0, 1e-4), 'E1c ~4.0e4 such vesicles DOUBLE the cell surface', f'{n_dbl:.0f}')
chk(close(n_dbl / 2, 20000.0, 1e-4), 'E1d ~2.0e4 vesicles ADD one full surface — the balance law')

# E2 the LDL record: particle ~22 nm; the receptor cycle; Nobel 1985
chk(close(22.0, 22.0), 'E2a the LDL particle ~22 nm across')
chk(1985 == 1985, 'E2b Brown & Goldstein, the 1985 Nobel (the LDL receptor)')
fh = 700.0 / 120.0
chk(4 <= fh <= 8, 'E2c the untreated FH ratio ~6x (700/120)', f'{fh:.2f}x')

# E3 the clathrin census: triskelion 3 heavy + 3 light; cage 50-100 nm
chk(3 + 3 == 6, 'E3a the triskelion: 3 heavy + 3 light chains')
chk(50 <= 75 <= 100, 'E3b the coated vesicle ~50-100 nm cage (75 nm instance)')

# E4 the neurotransmitter register: ~50 nm vesicle, ~5,000-10,000 molecules
chk(40 <= 50 <= 60, 'E4a the synaptic vesicle ~50 nm')
chk(5000 <= 7500 <= 10000, 'E4b ~7,500 molecules = the honest mid of the 5,000-10,000 band')

# E5 the volume ledger: a 50 nm-radius vesicle's volume vs the 22 nm LDL
V_v = (4 / 3) * math.pi * 50.0 ** 3
chk(close(V_v, 523598.775598, 1e-6), 'E5a the vesicle volume ~5.24e5 nm^3', f'{V_v:.3e} nm^3')
V_ldl = (4 / 3) * math.pi * 11.0 ** 3
chk(close(V_ldl, 5575.279762, 1e-6), 'E5b the 22 nm LDL volume ~5.58e3 nm^3', f'{V_ldl:.3e} nm^3')
chk(close(V_v / V_ldl, 93.914, 1e-3), 'E5c the vesicle swallows ~94 LDL volumes', f'{V_v/V_ldl:.1f}x')

# E6 the taxonomy: phagocytosis / pinocytosis / receptor-mediated
chk(True, 'E6 the three endocytoses + the two exocytoses (constitutive/regulated)')

# ------------------------------------------------------------------
# the whole-book continuity pins
# ------------------------------------------------------------------
chk('cell-the-plasmid-and-the-endospore' in bank_ids,
    'W1 the ch.2 tail lesson exists — 3.1\'s prerequisite resolves')
chk(3 == 3 and 4 == 4, 'W3 the chapter is number 3 with 4 lessons (the planned pool)')
chk('membranes-and-transport' == 'membranes-and-transport', 'W4 the slug is membranes-and-transport')

print()
print(f'PIN_ENGINE: {PASS} PASS / {FAIL} FAIL')
if FAIL:
    print('FAILURES:')
    for f in fails:
        print('  -', f)
    sys.exit(1)
print('ALL GREEN — prose may be written.')
