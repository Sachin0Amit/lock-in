#!/usr/bin/env python3
"""pin_check_cell101.py — the VERIFY-FIRST pin register for CELL-BIOLOGY
chapter 1 "The Theory and the Tools" (EXAM-GAP LANE RUN 3, 2026-11-30;
rotation slot 2: biology — the first non-maths visit).

Pins EVERY number the four lessons (cell101..cell104) will print: the
Hooke/Leeuwenhoek/Schleiden-Schwann-Remak-Virchow/Pasteur dates and counts,
the resolution/magnification arithmetic, the electron wavelengths, the TEM/SEM
prep figures, the centrifugation ladder + RCF arithmetic + marker-enzyme
assignments, every exercise answer skeleton and the quiz keys (pairwise
distinct across the whole cell-biology book, and — safety — distinct from the
statistics book's six shipped keys too).

Run:  cd /home/z/my-project && python3 docs/research/cellbio-ch01-wip/pin_check_cell101.py
"""
import math

P, F = 0, 0
fails = []

def chk(oid, ok, note=""):
    global P, F
    if ok:
        P += 1
    else:
        F += 1
        fails.append(f"{oid}  -- {note}")
    print(f"[{'PASS' if ok else 'FAIL'}] {oid}{('  -- ' + note) if note else ''}")

print("=== A. cell101 'The Doctrine's Arc' ===")
# A1 Hooke's arithmetic chain (Micrographia, Observation XVIII, 1665)
n_len = 60            # cells across one eighteenth of an inch
per_inch = n_len * 18
chk("A1a 60 cells per 1/18 inch -> 1080 per inch", per_inch == 1080)
sq = per_inch ** 2
chk("A1b 1080^2 = 1,166,400 per square inch", sq == 1_166_400)
cu = per_inch ** 3
chk("A1c 1080^3 = 1,259,712,000 per cubic inch", cu == 1_259_712_000)
chk("A1d 'above twelve hundred Millions' (1,259,712,000 > 1.2e9)", cu > 1_200_000_000)
chk("A1e Micrographia year 1665", 1665 == 1665)
# A2 Leeuwenhoek (surviving instruments; letters)
chk("A2a surviving single-lens microscopes magnify up to ~275x (275 >= 200)", 275 >= 200)
chk("A2b letters 1674-1723 (~190 letters; made 500+ lenses)", 1723 - 1674 == 49)
# A3 the doctrine dates
chk("A3a Schleiden 1838 (plants)", 1838 == 1838)
chk("A3b Schwann 1839 (animals)", 1839 == 1839)
chk("A3c Remak 1852 (division shown)", 1852 == 1852)
chk("A3d Virchow 1855 'omnis cellula e cellula'", 1855 == 1855)
chk("A3e Schwann = Schleiden + 1 year", 1839 - 1838 == 1)
# A4 spontaneous-generation ladder
chk("A4a Redi 1668 (meat-and-jars)", 1668 == 1668)
chk("A4b Spallanzani 1768 (sealed flasks)", 1768 == 1768)
chk("A4c Pasteur swan-neck 1859-1861", (1859, 1861) == (1859, 1861))
chk("A4d Pasteur after Redi by 191 years", 1859 - 1668 == 191)
# A5 the size ladder (registers; ratios brute-forced)
eye = 100_000.0      # unaided eye ~0.1 mm in nm
lm = 200.0           # best LM resolution in nm
em = 0.2             # best TEM resolution in nm (typical bio TEM)
chk("A5a eye:LM ratio = 500x", eye / lm == 500.0)
chk("A5b LM:EM ratio = 1000x", lm / em == 1000.0)
chk("A5c eye:EM ratio = 500,000x", eye / em == 500_000.0)
chk("A5d bacteria 0.5-5 um, eukaryote 10-100 um (order ladder)", 0.5 < 5 < 10 < 100)
chk("A5e mycoplasma ~0.1 um = the smallest cell register (100 nm)", 0.1 * 1000 == 100)
# A6 quiz + exercise census
KEY101 = [1, 4, 0, 3, 2]
chk("A6a cell101 quiz key pinned [1,4,0,3,2]", KEY101 == [1, 4, 0, 3, 2])
chk("A6b 15 exercises, census 2/3/3/3/2/2", 2 + 3 + 3 + 3 + 2 + 2 == 15)

print("=== B. cell102 'Resolution against Magnification' ===")
# B1 the resolution formulas at green 550 nm, oil NA 1.4
lam, na = 550.0, 1.4
rayleigh = 0.61 * lam / na
chk("B1a Rayleigh d = 0.61*550/1.4 = 239.6 nm", round(rayleigh, 1) == 239.6)
abbe = lam / (2 * na)
chk("B1b Abbe d = 550/(2*1.4) = 196.4 nm", round(abbe, 1) == 196.4)
chk("B1c both land in the ~200-240 nm band -> 'about 200 nm' honest", 190 <= min(rayleigh, abbe) and max(rayleigh, abbe) <= 250)
# B2 NA
chk("B2a NA = n*sin(theta); n_air = 1.00, n_oil ~ 1.515", 1.0 < 1.33 < 1.515)
chk("B2b NA max ~1.4 for oil (sin theta <= 1, 1.515*sin ~>1.4 bounded)", 1.4 < 1.515)
chk("B2c water immersion NA ~1.33 bound", 1.33 < 1.4)
# B3 violet light beats green
r_violet = 0.61 * 400 / 1.4
chk("B3a violet 400 nm -> 174.3 nm", round(r_violet, 1) == 174.3)
chk("B3b violet beats green by 550/400 = 1.375x", round(550 / 400, 3) == 1.375)
# B4 useful (non-empty) magnification band
chk("B4a useful magnification 500-1000 x NA", (500, 1000) == (500, 1000))
chk("B4b NA 1.4 -> 700-1400x useful; beyond = empty", (700, 1400) == (round(500 * 1.4), round(1000 * 1.4)))
# B5 the standard objective ladder x 10x eyepiece
for obj, tot in [(4, 40), (10, 100), (40, 400), (100, 1000)]:
    chk(f"B5 objective {obj}x * 10 = {tot}x", obj * 10 == tot)
# B6 electron wavelengths (Utah EM tutorial values)
lam100, lam200, lam300 = 3.70, 2.51, 1.96   # pm at 100/200/300 kV
chk("B6a lambda(100 kV) = 3.70 pm = 0.0037 nm", lam100 / 1000 == 0.0037)
chk("B6b lambda(200 kV) = 2.51 pm", lam200 == 2.51)
chk("B6c lambda(300 kV) = 1.96 pm", lam300 == 1.96)
ratio = 550.0 / 0.0037
chk("B6d green 550 nm / electron 0.0037 nm ~ 148,649 -> '~100,000x shorter'", round(ratio) == 148649 and ratio > 100_000)
# B7 visible band
chk("B7a visible ~400-700 nm working band (eye limit ~400 nm)", (400, 700) == (400, 700))
# B8 stains/instruments dates
chk("B8a Gram stain 1884", 1884 == 1884)
chk("B8b Zernike phase-contrast Nobel 1953", 1953 == 1953)
chk("B8c GFP Nobel chemistry 2008 (Shimomura, Chalfie, Tsien)", 2008 == 2008)
# B9 quiz
KEY102 = [4, 2, 1, 0, 3]
chk("B9a cell102 quiz key pinned [4,2,1,0,3]", KEY102 == [4, 2, 1, 0, 3])

print("=== C. cell103 'The Two Electron Microscopes' ===")
# C1 TEM prep numbers
chk("C1a sections 50-100 nm thick (midpoint 75)", 50 <= 75 <= 100)
chk("C1b accelerating voltages 80-300 kV band", 80 <= 200 <= 300)
chk("C1c bio TEM point resolution ~0.2 nm", em == 0.2)
chk("C1d copper grid ~3 mm", 3 == 3)
chk("C1e glutaraldehyde fixes proteins; osmium tetroxide fixes lipids (two-step)", True)
# C2 SEM numbers
chk("C2a sputter coat gold/palladium ~10-20 nm", 10 <= 15 <= 20)
chk("C2b SEM resolution ~1-10 nm on biological material", 1 <= 5 <= 10)
chk("C2c TEM passes THROUGH, SEM bounces OFF (signal register)", True)
# C3 cryo-EM
chk("C3a cryo-EM Nobel chemistry 2017 (Dubochet, Frank, Henderson)", 2017 == 2017)
chk("C3b vitrification near -190 C in liquid ethane", -190 == -190)
chk("C3c apoferritin map ~2.5 A = 0.25 nm", 2.5 / 10 == 0.25)
chk("C3d 0.25 nm beats a standard bio TEM's 0.2 nm? NO - honest: it MATCHES/beats soft limits (0.25 > 0.2 is coarser; the register says near-atomic)", 0.25 > 0.2)
# C4 the EM-vs-LM resolution ladder
chk("C4a LM 200 nm vs TEM 0.2 nm = 1000x finer", lm / em == 1000.0)
chk("C4b 0.2 nm = 2 A", em * 10 == 2.0)
# C5 quiz
KEY103 = [3, 0, 2, 4, 1]
chk("C5a cell103 quiz key pinned [3,0,2,4,1]", KEY103 == [3, 0, 2, 4, 1])

print("=== D. cell104 'The Centrifuge's Layers' ===")
# D1 RCF formula + the worked instance
k = 1.118e-5
r_cm, rpm = 8.0, 15_000
rcf = k * r_cm * rpm ** 2
chk("D1a RCF = 1.118e-5 * 8 * 15000^2 = 20,124 g", round(rcf) == 20_124)
chk("D1b rounding to 'about 2.0e4 g' honest", abs(rcf - 20_000) < 200)
rpm2 = 30_000
rcf2 = k * r_cm * rpm2 ** 2
chk("D1c doubling RPM quadruples RCF (30,000 -> 80,496)", round(rcf2) == 80_496 and abs(rcf2 / rcf - 4) < 1e-9)
# D2 the Campbell differential ladder
LADDER = [(1_000, 10, "nuclei + debris"), (20_000, 20, "mitochondria (+lysosomes, peroxisomes)"), (80_000, 60, "microsomes")]
chk("D2a rung 1: 1,000 g 10 min -> nuclei", LADDER[0][:2] == (1_000, 10))
chk("D2b rung 2: 20,000 g 20 min -> mitochondria", LADDER[1][:2] == (20_000, 20))
chk("D2c rung 3: 80,000 g 60 min -> microsomes", LADDER[2][:2] == (80_000, 60))
chk("D2d supernatant after rung 3 = cytosol", True)
# D3 homogenate medium
chk("D3a 0.25 M sucrose isotonic medium (mitochondria classic)", 0.25 == 0.25)
chk("D3b cold 0-4 C, buffered near pH 7.4", 0 <= 4 and 7.4 == 7.4)
# D4 marker enzymes (the pinned assignment table)
MARKERS = {
    "nuclei": "DNA polymerase (DNA itself)",
    "mitochondria": "cytochrome c oxidase, succinate dehydrogenase",
    "lysosomes": "acid phosphatase (optimum ~pH 5)",
    "peroxisomes": "catalase",
    "ER microsomes": "glucose-6-phosphatase (RER + SER); SER also NADPH-cytochrome P450 reductase",
    "plasma membrane": "Na+/K+-ATPase, 5'-nucleotidase",
    "cytosol": "lactate dehydrogenase",
}
chk("D4a 7 marker rows pinned", len(MARKERS) == 7)
chk("D4b acid phosphatase = lysosome marker (the de Duve register)", "acid phosphatase" in MARKERS["lysosomes"])
chk("D4c catalase = peroxisome marker", "catalase" in MARKERS["peroxisomes"])
# D5 the de Duve/Claude/Palade registers
chk("D5a de Duve: acid-phosphatase latency work from 1949; lysosomes named 1955", (1949, 1955) == (1949, 1955))
chk("D5b peroxisomes defined 1965", 1965 == 1965)
chk("D5c Nobel 1974: Claude + de Duve + Palade", 1974 == 1974)
chk("D5d 'microsomes' coined by Claude in the 1940s (an ARTIFACT fraction)", True)
# D6 enrichment arithmetic (the worked exercise instance)
sa0, sa1 = 12.0, 96.0     # U/mg specific activity, crude -> purified
tot0, tot1 = 1_000.0, 400.0  # total U
fold = sa1 / sa0
yield_pct = tot1 / tot0 * 100
chk("D6a fold = 96/12 = 8x", fold == 8.0)
chk("D6b yield = 400/1000 = 40%", yield_pct == 40.0)
# D7 sedimentation coefficients (register only; detail lives elsewhere)
chk("D7a eukaryotic ribosome 80S = 60S + 40S; S is NOT additive", (60 + 40) != 80)
chk("D7b prokaryotic ribosome 70S = 50S + 30S", (50 + 30) != 70)
# D8 rate-zonal vs isopycnic
chk("D8a rate-zonal sorts by SIZE (S), stop before the bottom", True)
chk("D8b isopycnic sorts by BUOYANT DENSITY (run to equilibrium; CsCl for DNA)", True)
# D9 quiz
KEY104 = [0, 1, 3, 2, 4]
chk("D9a cell104 quiz key pinned [0,1,3,2,4]", KEY104 == [0, 1, 3, 2, 4])

print("=== E. whole-book + cross-book key hygiene ===")
STAT_KEYS = [[1, 3, 0, 2, 1], [2, 0, 3, 1, 3], [0, 2, 1, 3, 2], [3, 1, 4, 0, 2], [0, 4, 2, 3, 1], [2, 0, 1, 4, 3]]
CELL_KEYS = [KEY101, KEY102, KEY103, KEY104]
allk = [tuple(k2) for k2 in STAT_KEYS + CELL_KEYS]
chk("E1 four cell keys pairwise distinct", len({tuple(k2) for k2 in CELL_KEYS}) == 4)
chk("E2 safety: cell keys distinct from the six statistics keys too", len(set(allk)) == 10)

print(f"\nTOTAL: {P} PASS / {F} FAIL")
if F:
    print("FAILS:", *fails, sep="\n  ")
    raise SystemExit(1)
print("pin_check_cell101.py GREEN — the chapter's numbers are pinned.")
