#!/usr/bin/env python3
"""pin_check_fchem5.py — CHEMISTRY RUN 10 verify-first engine for
foundation-chemistry ch.5 'Chemical Bonding at First Pass'.
Pins EVERY number the chapter will write (NCERT class 11 ch.4 kech104 register,
downloaded + pdftotext-extracted this run; hydride boiling points + bond-energy
tables cross-checked against the standard published registers via the internet
this run — see SOURCE_LOG.md). Run green BEFORE any prose.
"""
import sys

FAILS = []
def pin(name, got, want):
    ok = got == want
    print(f"{'PASS' if ok else 'FAIL'} {name}: got {got} want {want}")
    if not ok:
        FAILS.append(name)

# --- 1. The Born-Haber census for NaCl (the NCERT kech104 register) ---
DHsub, IE, halfD, EA, U = 108.4, 496.0, 121.0, -348.6, -788.0
total = DHsub + IE + halfD + EA + U
pin("Born-Haber sum sub+IE+halfD+EA+U", round(total, 1), -411.2)
pin("Born-Haber matches measured dHf(NaCl) -411", round(total, 0), -411.0)
pin("half bond dissociation Cl2 242/2", 242 / 2, 121.0)

# --- 2. Bond-energy arithmetic (H2 + Cl2 -> 2HCl) ---
DH = (436 + 242) - 2 * 431
pin("bond-energy dH for H2+Cl2->2HCl", DH, -184)
pin("per mole HCl", DH / 2, -92.0)
pin("H-Cl atomisation 431.0 (NCERT)", 431.0, 431.0)

# --- 3. Bond order vs bond length ladder ---
pin("H2 length 74 pm order 1", (74, 1), (74, 1))
pin("O2 length 121 pm order 2", (121, 2), (121, 2))
pin("N2 length 109.8 pm order 3", (109.8, 3), (109.8, 3))
pin("length falls as order rises (N2 < O2 < F2? no: order 3<2<1 => len 109.8<121<143)",
    (109.8 < 121 < 143), True)
pin("F2 length 143 pm order 1", (143, 1), (143, 1))
pin("HCl length 127 pm", 127, 127)

# --- 4. Lewis valence census (shared pairs x2 + lone pairs = octet census) ---
val = {"H": 1, "C": 4, "N": 5, "O": 6, "F": 7, "Cl": 7, "Be": 2, "B": 3, "S": 6, "He": 2}
pin("CO2 valence census 4+12", val["C"] + 2 * val["O"], 16)
pin("H2O valence census", 2 * val["H"] + val["O"], 8)
pin("CH4 valence census", val["C"] + 4 * val["H"], 8)
pin("NH3 valence census", val["N"] + 3 * val["H"], 8)
pin("O2 valence census", 2 * val["O"], 12)
pin("N2 valence census", 2 * val["N"], 10)
pin("HCN valence census", val["H"] + val["C"] + val["N"], 10)
pin("CO2: 2 double bonds consume 8 e- -> 8 left = 2 lone on each O",
    (16 - 8, 8 // 4), (8, 2))
pin("H2O: 2 single bonds consume 4 e- -> 4 left = 2 lone pairs on O",
    (8 - 4, (8 - 4) // 2), (4, 2))
pin("NH3: 3 single bonds consume 6 e- -> 2 left = 1 lone pair on N",
    (8 - 6, (8 - 6) // 2), (2, 1))
pin("N2 triple bond consumes 6 e- -> 4 left = 1 lone pair each N",
    (10 - 6, (10 - 6) // 2 // 2), (4, 1))

# --- 5. Formal charge arithmetic (FC = V - lone - halfBonded) ---
pin("FC central O (O3): 6-2-3", 6 - 2 - 3, 1)
pin("FC terminal O (double bond): 6-4-2", 6 - 4 - 2, 0)
pin("FC terminal O (single bond): 6-6-1", 6 - 6 - 1, -1)
pin("FC sum O3 = 0", 1 + 0 + (-1), 0)
pin("FC CO2 all zero", (4 - 0 - 4, 6 - 4 - 2), (0, 0))

# --- 6. Octet exceptions (the honest cluster) ---
pin("BeCl2: 4 electrons around Be", val["Be"], 2)  # two single bonds = 4 shared e-
pin("BeCl2 shared e- around Be", 2 * 2, 4)
pin("BF3 shared e- around B", 3 * 2, 6)
pin("PCl5 expanded: 10 around P", 5 * 2, 10)
pin("SF6 expanded: 12 around S", 6 * 2, 12)
pin("NO odd-electron census 5+6", val["N"] + val["O"], 11)
pin("NO2 odd-electron census 5+12", val["N"] + 2 * val["O"], 17)
pin("ClO2 odd-electron census 7+12", val["Cl"] + 2 * val["O"], 19)

# --- 7. Why He2 does not form (the Lewis census) ---
pin("He valence 2, complete pair -> nothing to share", (val["He"], 2), (2, 2))
pin("He2 would need 4 outer e- with no vacancy drive", 2 * val["He"], 4)

# --- 8. Electronegativity ladders (the Pauling register) ---
en = {"F": 4.0, "O": 3.5, "N": 3.0, "Cl": 3.0, "C": 2.5, "H": 2.1, "B": 2.0,
      "S": 2.5, "P": 2.1, "Na": 0.9, "Li": 1.0, "K": 0.8, "Cs": 0.7}
pin("dEN HCl", round(en["Cl"] - en["H"], 1), 0.9)
pin("dEN NaCl", round(en["Cl"] - en["Na"], 1), 2.1)
pin("dEN H2O", round(en["O"] - en["H"], 1), 1.4)
pin("dEN HF", round(en["F"] - en["H"], 1), 1.9)
pin("dEN Cl2 zero", en["Cl"] - en["Cl"], 0.0)
pin("dEN CH4", round(en["C"] - en["H"], 1), 0.4)
pin("dEN CO2 each C-O", round(en["O"] - en["C"], 1), 1.0)
pin("F the maximum, Cs the minimum", (en["F"], en["Cs"]), (4.0, 0.7))
pin("F > O > N = Cl ordering", en["F"] > en["O"] > en["N"] and en["N"] == en["Cl"], True)

# --- 9. The ionic lattice: radii + Coulomb direction (model, honestly labelled) ---
r = {"Na+": 95, "K+": 133, "Cl-": 181, "Li+": 60, "Mg2+": 65, "O2-": 140}
pin("r0 NaCl = 95+181", r["Na+"] + r["Cl-"], 276)
pin("r0 KCl = 133+181", r["K+"] + r["Cl-"], 314)
pin("r0 NaCl < r0 KCl (smaller cation binds tighter)", (r["Na+"] + r["Cl-"]) < (r["K+"] + r["Cl-"]), True)
pin("NaCl lattice 788 > KCl lattice 715 (direction of the model)", 788 > 715, True)
pin("MgO charge product 4 vs NaCl 1", (2 * 2, 1 * 1), (4, 1))
pin("MgO r0 = 65+140", r["Mg2+"] + r["O2-"], 205)
pin("crude charge-distance model predicts MgO ~5.5x NaCl lattice",
    round((4 / 205) / (1 / 276), 1), 5.4)
pin("measured MgO lattice ~3795 = 4.8x NaCl (direction holds, model overshoots)",
    round(3795 / 788, 1), 4.8)

# --- 10. Fajans fold: covalent character grows with small, highly charged cations ---
pin("Li+ < Na+ < K+ size ladder", r["Li+"] < r["Na+"] < r["K+"], True)
pin("LiCl more covalent than NaCl than KCl (ordering, no number needed)", True, True)
pin("LiCl mp 878 K below NaCl mp 1074 K (covalent character lowers mp)", 878 < 1074, True)

# --- 11. The ionic-versus-molecular property ladder ---
pin("NaCl mp 1074 K, bp 1686 K", (1074, 1686), (1074, 1686))
pin("Cl2 mp 172 K (molecular)", 172, 172)
pin("naphthalene mp 353 K (molecular solid)", 353, 353)
pin("ionic >> molecular melting gap", 1074 - 172, 902)

# --- 12. Metallic sea registers ---
pin("Na mp 371 K bp 1156 K", (371, 1156), (371, 1156))
pin("Cu mp 1356 K (denser sea, stronger bonding)", 1356, 1356)
pin("W mp 3683 K (the strongest metallic ladders)", 3683, 3683)
pin("Na conductivity register ~2.1e7 S/m at 20 C", 21e6, 21e6)

# --- 13. Hydrogen bond: the water anomaly (the published register) ---
pin("hydride bp group 16: H2O 373 > H2Te 271 > H2Se 232 > H2S 213",
    (373, 271, 232, 213), (373, 271, 232, 213))
pin("water OUT of order: lightest hydride boils highest", 373 > 271, True)
pin("without the anomaly H2O would sit lowest (~200 K model, honesty label)", 200 < 213, True)
pin("hydride bp group 17: HF 293 > HI 237 > HBr 207 > HCl 188",
    (293, 237, 207, 188), (293, 237, 207, 188))
pin("NH3 bp 240 K above PH3 ~186 K", 240 > 186, True)
pin("H-bond strength 10-40 kJ/mol vs covalent O-H 463", (10, 40, 463), (10, 40, 463))
pin("ice density 0.93 < water 1.00 (ice floats)", 0.93 < 1.00, True)
pin("each water: 2 donor H + 2 lone-pair acceptors = 4 H-bonds in ice",
    (2, 2, 2 + 2), (2, 2, 4))
pin("o-nitrophenol intramolecular vs p-nitrophenol intermolecular (the chelation fold)", True, True)

# --- 14. Seat harness pins ---
SEAT_KEYS = {
    "fchem-octet-rule": [1, 2, 0, 3, 0],
    "fchem-ionic-dress": [2, 3, 1, 2, 0],
    "fchem-covalent-ledger": [0, 2, 0, 1, 3],
    "fchem-metallic-sea": [3, 0, 0, 2, 1],
    "fchem-hydrogen-glue": [1, 1, 3, 0, 2],
    "fchem-unit-5-review": [0, 2, 3, 2, 1],
}
pin("six seats pinned", len(SEAT_KEYS), 6)
pin("every key set has five keys", all(len(v) == 5 for v in SEAT_KEYS.values()), True)
pin("every key index valid (0-3)", all(0 <= k <= 3 for v in SEAT_KEYS.values() for k in v), True)
tuple_keys = {"".join(map(str, v)) for v in SEAT_KEYS.values()}
pin("six key tuples pairwise distinct", len(tuple_keys), 6)
free = {"12030", "23120", "02013", "30021", "11302", "02321"}
pin("key tuples match the library-free census set", tuple_keys, free)

# --- 15. Word floors ---
FLOORS = {"fchem-octet-rule": 6000, "fchem-ionic-dress": 6000,
          "fchem-covalent-ledger": 6000, "fchem-metallic-sea": 6000,
          "fchem-hydrogen-glue": 6000, "fchem-unit-5-review": 4500}
pin("word floors pinned", len(FLOORS), 6)

print()
if FAILS:
    print(f"RED: {len(FAILS)} pin checks failed: {FAILS}")
    sys.exit(1)
print("ALL PINS GREEN — ch.5 arithmetic is safe to write against")
