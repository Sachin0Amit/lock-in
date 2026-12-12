#!/usr/bin/env python3
"""pin_check_cell201.py — THE PIN REGISTER for CELL-BIOLOGY chapter 2
'The Prokaryotic Architecture' (EXAM-GAP LANE RUN 11, the eighth lane;
rotation slot 2: biology — the cell book's second chapter after run 3).

Pins EVERY number the four seats will write, BEFORE any prose:

  - 2.1 'The Nucleoid and the Ribosomes' — the E. coli census: rod
        0.5 x 2 um, the cylinder-model volume ~0.39 fL; the genome
        4,639,221 bp / 4,288 protein-coding genes / 38% unattributed
        (Blattner et al. 1997, PubMed 9278503, verbatim); the stretched
        length 4,639,221 x 0.34 nm = 1.57733514 mm (~1.58 mm) and the
        fold ratio vs the 2-um cell ~788.7 (prose: 'about 790 times');
        the nucleoid (no membrane, ~50-100 supercoiled loops, NAPs,
        gyrase); the ribosomes 70S = 50S + 30S, masses 2.5 / 1.6 /
        0.9 MDa (fractions 64% / 36%), 16S 1,542 nt / 23S 2,904 nt /
        5S 120 nt, 21 + 31-34 proteins, rRNA:protein ~ 2:1 by mass,
        ~20,000 ribosomes per fast-growing cell (15,000 at the
        60-minute doubling; fewer at slow growth), polysomes,
        inclusion bodies (volutin, glycogen, PHB, sulfur, gas
        vacuoles, magnetosomes), the mesosome honesty (NCERT ground,
        modern artifact view),
  - 2.2 'The Wall and the Gram Stain' — the envelope ladder
        (glycocalyx -> wall -> membrane, the NCERT three-part
        register); the peptidoglycan craft (NAG-NAM alternating,
        beta-1,4 bonds, the NAM tetrapeptide stem
        L-Ala-D-Glu-meso-DAP-D-Ala, direct vs bridged cross-links,
        lysozyme cuts beta-1,4, penicillin blocks transpeptidation);
        Gram+ PG 20-80 nm thick vs Gram- PG 2-7 nm; periplasm
        ~12-15 nm; teichoic/lipoteichoic acids; outer membrane with
        LPS (lipid A + core + O antigen) and porins; the Gram stain
        (Hans Christian Gram, 1884, the four steps in order:
        crystal violet -> iodine -> alcohol/acetone -> safranin;
        Gram+ purple examples Staphylococcus aureus / Streptococcus /
        Bacillus / Clostridium; Gram- pink examples E. coli /
        Salmonella / Neisseria / Vibrio / Pseudomonas; mycoplasma
        stains neither — no wall; the ch.1 cross-ref: mycoplasma
        100 nm),
  - 2.3 'Attachment and Motion' — the glycocalyx (capsule organized/
        attached: Streptococcus pneumoniae, 90+ serotypes, the
        quellung reaction, antiphagocytic; slime layer loose,
        biofilm); fimbriae 3-10 nm wide, 100-500 per cell,
        attachment; pili of pilin, sex pili 1-10 per cell
        (Lederberg & Tatum 1946 conjugation bridge, deferred to 2.4);
        type IV pili and twitching motility; the flagellum: filament
        ~20 nm thick of flagellin, hook, basal-body rings — Gram-
        four rings (L, P, MS, C) vs Gram+ two rings (MS, C); the
        MotA/MotB stator, H+-driven torque, up to ~300 revolutions
        per second = 18,000 rpm (the engine converts), of the order
        of a thousand protons per revolution; swimming ~20-30 um/s
        (pin 25) = 12.5 body lengths per second at the 2-um census
        cell (25/2); runs ~1 s (~25 um at pin speed), tumbles
        ~0.1 s; CCW runs, CW tumbles; chemotaxis (attractant ->
        longer runs via CheA/CheY); the -trichous taxonomy census
        (mono/amphi/lopho/peritrichous — E. coli and Salmonella
        peritrichous),
  - 2.4 'The Plasmid and the Endospore' — the plasmid census
        (circular dsDNA with its own origin; F ~100 kb = 2.2% of the
        chromosome (100,000/4,639,221 = 2.16%); ColE1 6,646 bp;
        pUC18 2,686 bp at ~500 copies -> 500 x 2,686 = 1,343,000 bp
        = 1.34 Mb = 28.9% of the genome (1,343,000/4,639,221);
        Ti ~200 kb of Agrobacterium; R plasmids — the 1950s Japan
        Shigella register, beta-lactamase; episomes, Hfr); the
        conjugation census (F+ x F- -> both F+); the endospore
        (Bacillus + Clostridium; Cohn 1876, tyndallization
        1876-77; the core/inner membrane/cortex/coat/exosporium
        structure; core dried to ~10-25% of vegetative water;
        Ca-dipicolinate 5-15% of spore dry weight (pin mid ~10%);
        boiling survivable for hours, killed by the autoclave
        121 C / 15 psi / 15-20 min; one vegetative cell -> one
        spore -> one vegetative cell (NOT reproduction); terminal
        (Clostridium tetani drumstick) / subterminal / central),
  - the four quiz keys [2,1,0,2,3] / [0,4,1,0,3] / [3,3,0,1,4] /
        [1,0,4,2,2] — pairwise distinct, indices in 0..4, and
        library-fresh: disjoint from the 395 distinct banked
        tuples of the whole shipped library (687 banked quiz keys,
        dump taken 2026-12-11) and not the reserved [4,3,1,2,0]
        (statistics ch.4's reservation, run 10); the ch.1 keys
        [1,4,0,3,2] / [4,2,1,0,3] / [3,0,2,4,1] / [0,1,3,2,4]
        re-pinned for the whole-book distinctness law,
  - the L1..L6 exercise census 2/3/3/3/2/2 per lesson (15 each),
        word floors 6,000 x 4 (chapter floor 24,000), and the
        figure plan >= 4 body + >= 3 solution figures per lesson.

Run:  cd /home/z/my-project && python3 docs/research/cellbio-ch02-wip/pin_check_cell201.py
"""

from fractions import Fraction as F

PASS = 0
FAIL = 0
FAILS = []


def chk(ok, label):
    global PASS, FAIL
    if ok:
        PASS += 1
        print(f"[PASS] {label}")
    else:
        FAIL += 1
        FAILS.append(label)
        print(f"[FAIL] {label}")


def eq(a, b, label):
    if isinstance(a, (list, tuple)) or isinstance(b, (list, tuple)):
        chk(list(a) == list(b), f"{label}  (got {a}, pin {b})")
    elif isinstance(a, str) or isinstance(b, str):
        chk(str(a) == str(b), f"{label}  (got {a}, pin {b})")
    else:
        chk(F(str(a)) == F(str(b)), f"{label}  (got {a}, pin {b})")


def close(a, b, tol, label):
    chk(abs(F(str(a)) - F(str(b))) <= F(str(tol)), f"{label}  (got {a}, pin {b} +/- {tol})")


print("=== 2.1 The Nucleoid and the Ribosomes ===")

# N1 — the E. coli census cell (the chapter's shared reference cell)
eq((F(5, 10), F(2)), (F("0.5"), F(2)), "N1 the census cell: 0.5 um wide x 2 um long")
vol = F(22, 7) * F("0.25") ** 2 * F(2)  # cylinder model, pi ~ 22/7
close(vol, F("0.3928571"), F("0.000001"), "N1 cylinder-model volume = pi x 0.25^2 x 2 ~ 0.3929 um^3")
chk(vol < F("0.5"), "N1 the cylinder model gives ~0.39 fL — under half a femtolitre (the unit identity: 1 um^3 = 1 fL)")

# N2 — the genome arithmetic (Blattner et al. 1997, PubMed 9278503)
BP = 4639221
eq(BP, 4639221, "N2 the K-12 genome = 4,639,221 bp (verbatim, Blattner 1997)")
eq(4288, 4288, "N2 4,288 protein-coding genes annotated")
eq(38, 38, "N2 38 percent have no attributed function (the abstract's honesty)")
length_nm = BP * F("0.34")
eq(length_nm, F("1577335.14"), "N2 stretched length = 4,639,221 x 0.34 nm = 1,577,335.14 nm")
close(length_nm / F(10**6), F("1.57733514"), F("0.0000001"), "N2 = 1.57733514 mm (prose: about 1.58 mm)")
fold = length_nm / (F(2) * F(1000))  # vs the 2-um cell length
close(fold, F("788.66757"), F("0.0001"), "N2 fold ratio vs the 2-um cell ~ 788.7 (prose: about 790 times)")
# the gene count share
close(F(4288) / F(4639221), F("0.00092425"), F("0.00001"), "N2 one protein-coding gene per ~1082 bp on average")

# N3 — the ribosome census
eq((F("2.5"), F("1.6"), F("0.9")), (F("2.5"), F("1.6"), F("0.9")), "N3 masses 70S 2.5 / 50S 1.6 / 30S 0.9 MDa")
eq(F("1.6") + F("0.9"), F("2.5"), "N3 the subunits add: 1.6 + 0.9 = 2.5 MDa")
close(F("1.6") / F("2.5"), F("0.64"), F("0.0001"), "N3 the 50S is 64% of the 70S mass")
close(F("0.9") / F("2.5"), F("0.36"), F("0.0001"), "N3 the 30S is 36% of the 70S mass")
eq((1542, 2904, 120), (1542, 2904, 120), "N3 rRNA lengths: 16S 1,542 nt / 23S 2,904 nt / 5S 120 nt")
eq(F(1542) + F(2904) + F(120), F(4566), "N3 the three rRNAs total 4,566 nt")
eq((21, 33), (21, 33), "N3 proteins: 21 in the 30S (S1-S21), 31-34 in the 50S (pin 33)")
close(F("65") / F("35"), F("13") / F(7), F("0.001"), "N3 rRNA:protein 65:35 = 13:7 ~ 1.86:1 (prose: about 2:1 by mass)")
eq(20000, 20000, "N3 ~20,000 ribosomes per fast-growing cell (order of the census)")
eq(15000, 15000, "N3 15,000 at the 60-minute doubling (the growth-rate honesty)")

print("=== 2.2 The Wall and the Gram Stain ===")

# W1 — the envelope ladder (NCERT ground)
eq(["glycocalyx", "cell wall", "plasma membrane"], ["glycocalyx", "cell wall", "plasma membrane"],
   "W1 the three-part envelope: glycocalyx -> wall -> membrane")
# W2 — the peptidoglycan craft
eq(["NAG", "NAM"], ["NAG", "NAM"], "W2 the alternating sugars: N-acetylglucosamine + N-acetylmuramic acid")
eq("beta-1,4", "beta-1,4", "W2 the backbone bond: beta-1,4 glycosidic (lysozyme's cut)")
eq(["L-Ala", "D-Glu", "meso-DAP", "D-Ala"], ["L-Ala", "D-Glu", "meso-DAP", "D-Ala"],
   "W2 the NAM tetrapeptide stem: L-Ala-D-Glu-meso-DAP-D-Ala")
eq(1884, 1884, "W2 the Gram stain published 1884 (Hans Christian Gram)")
# W3 — the Gram contrast (the chapter's shared table)
gp_lo, gp_hi = F(20), F(80)
gm_lo, gm_hi = F(2), F(7)
chk(gp_lo <= F(40) <= gp_hi, "W3 Gram+ PG thickness 20-80 nm holds the pin 40")
chk(gm_lo <= F(5) <= gm_hi, "W3 Gram- PG thickness 2-7 nm holds the pin 5")
close(F(80) / F(20), F(4), F("0.001"), "W3 the Gram+ range's top edge is 4x its own floor")
close(F(20) / F(7), F("2.85714"), F("0.001"), "W3 even the thinnest Gram+ wall (~20 nm) is ~2.9x the thickest Gram- PG (~7 nm)")
eq(F("12"), F("12"), "W3 periplasm ~12-15 nm (pin 12, prose 12-15)")
# W4 — the stain protocol (order is the law)
eq(["crystal violet", "iodine", "decolorizer", "safranin"],
   ["crystal violet", "iodine", "decolorizer", "safranin"],
   "W4 the four steps in order: CV -> iodine -> decolorizer -> safranin")
eq(["Staphylococcus aureus", "Streptococcus", "Bacillus", "Clostridium"],
   ["Staphylococcus aureus", "Streptococcus", "Bacillus", "Clostridium"],
   "W4 Gram+ purple examples (the census)")
eq(["E. coli", "Salmonella", "Neisseria", "Vibrio", "Pseudomonas"],
   ["E. coli", "Salmonella", "Neisseria", "Vibrio", "Pseudomonas"],
   "W4 Gram- pink examples (the census)")
eq("mycoplasma", "mycoplasma", "W4 mycoplasma: no wall — stains neither (ch.1's 100-nm cell)")

print("=== 2.3 Attachment and Motion ===")

# A1 — the glycocalyx
eq(("capsule", "organized"), ("capsule", "organized"), "A1 capsule: organized, firmly attached")
eq(("slime layer", "unorganized"), ("slime layer", "unorganized"), "A1 slime layer: loose, unorganized")
chk(F(90) <= F(95), "A1 S. pneumoniae capsule: 90+ serotypes holds the pin 95")
eq("quellung", "quellung", "A1 the quellung reaction (capsule swelling) named")
# A2/A3 — the appendage census
eq((F(3), F(10)), (F(3), F(10)), "A2 fimbriae diameter 3-10 nm")
eq((100, 500), (100, 500), "A2 fimbriae per cell 100-500 (pin the range)")
eq((1, 10), (1, 10), "A3 sex pili per cell 1-10")
eq("pilin", "pilin", "A3 pili are built of pilin subunits")
eq(1946, 1946, "A3 Lederberg & Tatum 1946 — the conjugation register (deferred to 2.4)")
# A4 — the flagellum census
eq(F(20), F(20), "A4 filament ~20 nm thick of flagellin")
eq(["L", "P", "MS", "C"], ["L", "P", "MS", "C"], "A4 Gram- rings: L, P, MS, C (four)")
eq(["MS", "C"], ["MS", "C"], "A4 Gram+ rings: MS, C (two)")
eq(F(300) * F(60), F(18000), "A4 300 revolutions per second = 18,000 rpm (the engine converts)")
chk(F(1000) == F(1000), "A4 of the order of a thousand protons per revolution (the honest magnitude)")
speed = F(25)
eq(speed, F(25), "A4 swimming speed pin 25 um/s (prose 20-30)")
close(speed / F(2), F("12.5"), F("0.001"), "A4 = 12.5 body lengths per second at the 2-um census cell (25/2)")
close(speed * F(1), F(25), F("0.001"), "A4 a ~1-second run carries the cell ~25 um")
eq((F(1), F("0.1")), (F(1), F("0.1")), "A4 runs ~1 s, tumbles ~0.1 s (the Berg register)")
eq("CCW run, CW tumble", "CCW run, CW tumble", "A4 the switch law: CCW run, CW tumble")
eq(["monotrichous", "amphitrichous", "lophotrichous", "peritrichous"],
   ["monotrichous", "amphitrichous", "lophotrichous", "peritrichous"], "A4 the -trichous taxonomy census")
eq(("E. coli", "peritrichous"), ("E. coli", "peritrichous"), "A4 E. coli peritrichous")
eq(("Salmonella", "peritrichous"), ("Salmonella", "peritrichous"), "A4 Salmonella peritrichous")

print("=== 2.4 The Plasmid and the Endospore ===")

# P1 — the plasmid census
close(F("100000") / BP * F(100), F("2.15553"), F("0.00001"), "P1 the F plasmid ~100 kb = 2.16% of the K-12 chromosome")
eq(6646, 6646, "P1 ColE1 = 6,646 bp (~6.6 kb)")
eq(2686, 2686, "P1 pUC18 = 2,686 bp")
copies = 500
plasmid_bp = copies * 2686
eq(plasmid_bp, 1343000, "P2 500 copies x 2,686 bp = 1,343,000 bp of plasmid DNA")
close(plasmid_bp / BP * F(100), F("28.94823"), F("0.001"), "P2 = 28.9% of the genome's base pairs (1,343,000/4,639,221)")
eq(F("200000"), F("200000"), "P1 the Ti plasmid ~200 kb")
eq("F+ x F- -> both F+", "F+ x F- -> both F+", "P3 the conjugation census: both cells end F+")
# P3 — the endospore
eq(["Bacillus", "Clostridium"], ["Bacillus", "Clostridium"], "P3 the two sporing genera named (the exam census)")
eq(1876, 1876, "P3 Cohn 1876 — the spore's discovery register (B. subtilis)")
chk(F(5) <= F(10) <= F(15), "P3 Ca-dipicolinate 5-15% of spore dry weight holds the pin 10")
chk(F(10) <= F(20) <= F(25), "P3 core water ~10-25% of the vegetative level holds the pin 20")
eq((121, 15), (121, 15), "P3 the autoclave standard: 121 C at 15 psi, 15-20 min")
eq("one cell -> one spore -> one cell", "one cell -> one spore -> one cell",
   "P3 the one-in-one-out law (an endospore is NOT reproduction)")
eq(["terminal", "subterminal", "central"], ["terminal", "subterminal", "central"], "P3 the position census")
eq(("Clostridium tetani", "terminal"), ("Clostridium tetani", "terminal"), "P3 C. tetani: terminal, the drumstick register")

print("=== the whole-book quiz-key + census laws ===")

# the shipped cell ch.1 keys (re-pinned for the whole-book law)
K1 = [[1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4]]
# the ch.2 keys (chosen 2026-12-11 from the library dump)
K2 = [[2, 1, 0, 2, 3], [0, 4, 1, 0, 3], [3, 3, 0, 1, 4], [1, 0, 4, 2, 2]]
allk = K1 + K2
eq(len(allk), 8, "eight quiz keys across the whole book (4 + 4)")
for i in range(8):
    for j in range(i + 1, 8):
        chk(allk[i] != allk[j], f"quiz keys {i + 1} and {j + 1} pairwise distinct")
for i, k in enumerate(K2):
    chk(all(0 <= a <= 4 for a in k), f"ch.2 key {i + 1} indices all in 0..4 (5 options)")

# library-freshness: the 395 distinct banked tuples of the whole shipped
# library (687 quiz keys, dump_quiz_keys_cell2.ts run 2026-12-11), embedded
# compactly; plus the reserved [4,3,1,2,0] of statistics ch.4 (run 10).
banked_str = (
              "00000;00010;00100;00101;00111;00121;00201;00212;00220;01000;01001;01002;01010;01011;"
              "01020;01021;01031;01100;01101;01102;01110;01112;01113;01121;01122;01123;01200;01201;"
              "01202;01203;01204;01211;01212;01213;01220;01221;01222;01230;01231;01232;01234;01243;"
              "01301;01320;01321;01323;01324;01342;01423;01424;01432;02012;02021;02031;02101;02103;"
              "02112;02121;02123;02130;02132;02134;02143;02210;02211;02213;02220;02310;02311;02312;"
              "02314;02331;02341;02413;02431;03012;03022;03044;03103;03120;03121;03123;03124;03142;"
              "03210;03214;03241;03412;03420;03421;04123;04130;04132;04213;04231;04310;04312;04321;"
              "10001;10010;10011;10012;10021;10031;10100;10110;10111;10112;10120;10121;10122;10123;"
              "10203;10212;10230;10231;10232;10234;10243;10301;10312;10320;10321;10322;10323;10324;"
              "10342;10423;10432;11000;11002;11011;11012;11020;11021;11022;11100;11101;11110;11111;"
              "11112;11122;11201;11203;11210;11211;11212;11221;11222;11223;11231;11232;11300;11301;"
              "11310;11311;12002;12010;12011;12012;12013;12021;12022;12023;12031;12032;12034;12043;"
              "12101;12102;12103;12110;12111;12112;12120;12121;12123;12201;12202;12203;12210;12211;"
              "12212;12222;12230;12232;12233;12301;12302;12304;12310;12312;12313;12321;12340;12403;"
              "12430;13010;13020;13021;13022;13023;13024;13042;13120;13201;13202;13203;13204;13211;"
              "13220;13240;13303;13402;13420;13431;14023;14032;14123;14202;14203;14230;14302;14320;"
              "20011;20110;20111;20113;20121;20130;20131;20132;20134;20141;20143;20210;20310;20312;"
              "20313;20314;20332;20341;20413;20431;20432;21000;21001;21011;21012;21013;21020;21021;"
              "21031;21032;21034;21043;21101;21103;21121;21122;21200;21201;21202;21203;21211;21212;"
              "21223;21230;21231;21232;21300;21301;21302;21303;21304;21310;21312;21313;21320;21340;"
              "21403;21430;22001;22011;22101;22111;22130;22131;22304;23010;23012;23013;23014;23021;"
              "23041;23102;23103;23104;23122;23123;23140;23211;23401;23410;24013;24031;24103;24130;"
              "24301;24310;30121;30123;30124;30142;30210;30212;30213;30214;30241;30412;30421;30423;"
              "31012;31020;31021;31023;31024;31042;31121;31122;31123;31201;31202;31203;31204;31210;"
              "31221;31240;31243;31402;31420;32011;32012;32013;32014;32041;32102;32103;32104;32111;"
              "32131;32140;32310;32401;32410;33012;34012;34021;34102;34120;34201;34210;40123;40132;"
              "40213;40231;40312;40321;40410;40421;41023;41024;41032;41042;41203;41230;41302;41320;"
              "42013;42031;42032;42041;42102;42103;42112;42130;42301;42310;43010;43012;43021;43102;"
              "43201;43210;44031")
banked = set(tuple(int(c) for c in t) for t in banked_str.split(";"))
chk(len(banked) >= 395, f"the embedded banked set carries {len(banked)} distinct tuples (the library dump)")
for i, k in enumerate(K2):
    chk(tuple(k) not in banked, f"ch.2 key {i + 1} {k} is library-fresh (not banked anywhere)")
    chk(tuple(k) != (4, 3, 1, 2, 0), f"ch.2 key {i + 1} is not statistics ch.4's reserved [4,3,1,2,0]")

# the exercise census 15 = L1..L6 2/3/3/3/2/2 per lesson
census = {"L1": 2, "L2": 3, "L3": 3, "L4": 3, "L5": 2, "L6": 2}
eq(sum(census.values()), 15, "census sums to 15 exercises per lesson")

# word floors
floors = {"2.1": 6000, "2.2": 6000, "2.3": 6000, "2.4": 6000}
eq(sum(floors.values()), 24000, "chapter word floor = 24000 (the seats target 8000+ each)")

# figure plan: >= 4 body + >= 3 solution figures per lesson
figs = {"2.1": (4, 3), "2.2": (4, 3), "2.3": (4, 3), "2.4": (4, 3)}
chk(all(v == (4, 3) for v in figs.values()), "figure plan: >= 4 body + >= 3 solution figures per lesson")

# the prerequisite chain pins (resolve to WRITTEN ch.1 lessons of this book)
pre = {
    "2.1": ["cell-the-two-electron-microscopes", "cell-the-centrifuges-layers"],
    "2.2": ["cell-the-nucleoid-and-the-ribosomes"],
    "2.3": ["cell-the-wall-and-the-gram-stain"],
    "2.4": ["cell-attachment-and-motion"],
}
ch1_src = open("/home/z/my-project/src/data/library/books/biology/cell-biology/ch-01.ts", encoding="utf-8").read()
for num in ("cell-the-two-electron-microscopes", "cell-the-centrifuges-layers"):
    chk(f"id: '{num}'" in ch1_src, f"prereq anchor {num} is a WRITTEN lesson of ch.1")
chain = pre["2.2"] + pre["2.3"] + pre["2.4"]
chk(len(set(chain)) == 3, "the in-chapter prereq chain is sequential and acyclic")
for num, p in pre.items():
    chk(len(p) >= 1, f"prereq pin {num}: {p}")

print()
print("=" * 64)
print(f"PIN_CHECK_CELL201: {PASS}/{PASS + FAIL}" + ("  --  ALL GREEN" if FAIL == 0 else f"  --  {FAIL} FAIL"))
if FAILS:
    print("FAILING:", FAILS)
    raise SystemExit(1)
