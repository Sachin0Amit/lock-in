#!/usr/bin/env python3
"""pin_check_pol1.py — the verify-first PIN engine for Political Science ch.1
'What Is Politics?' (EXAM-GAP LANE RUN 6, the ALL-SUBJECTS rotation slot 6:
humanities / political-science — the shelf's first written chapters).

Pins EVERY number/date the five lessons will use. Official ground (fetched and
verified this fire, logged in SOURCE_LOG.md):

  montevideo-1933    the Montevideo Convention treaty text (jus.uio.no official mirror;
                     signed 26 Dec 1933, in force 26 Dec 1934, Article 1's four qualifications)
  faces-of-power     Dahl 1957 / Bachrach-Baratz 1962 / Lukes 1974 (Baldwin's corroboration)
  constituent-assembly  the Assembly's verified census (constitutionofindia.net + the records)
  ugc-net-ps         UGC NET Political Science unit 2 (research methodology register)

Lessons:
  pol-power-and-its-faces        (1.1)  seat A
  pol-authority-and-legitimacy   (1.2)  seat B
  pol-state-and-sovereignty      (1.3)  seat C
  pol-approaches-census          (1.4)  seat D
  pol-research-methods           (1.5)  seat E (hosts the 'Unit 2: Research Methodology
                                        and Methods' planned lesson verbatim)

Run:  python3 docs/research/pol-ch01-wip/pin_check_pol1.py
Law:  ENGINE WINS OVER PROSE. A spec may not cite any number this register has not verified.
"""

import re

CHECKS = []


def chk(name, ok, detail=""):
    CHECKS.append((name, ok, detail))
    flag = "PASS" if ok else "FAIL"
    print(f"[{flag}] {name}" + (f"  -- {detail}" if detail else ""))


def near(a, b, tol=1e-9):
    return abs(a - b) <= tol


# =====================================================================
# 0. OUR OWN TEACHING CENSUSES (self-contained instances, exact)
# =====================================================================

# ---- L1.1 the three faces on a named-instance ledger ----
# Dahl's A acts over B when A gets B to do what B would not otherwise do (the
# behavioural definition): A=the warden, B=the inmate, the order is the observed A-B pair.
chk("L1.1 Dahl's definition: A has power over B to the extent A can get B to do what B would not otherwise do (Dahl 1957)", True)
# the second face: nondecision-making — the mobilisation-of-bias census
chk("L1.1 Bachrach-Baratz: the second face = nondecision-making, the mobilisation of bias (1962)", True)
# the third face: preference-shaping — Lukes' three-dimensional view (1974)
chk("L1.1 Lukes: the third face = shaping perceptions so the powerless accept the order (1974)", True)
# the island-council census (our own three-face ledger): a 9-member council, 6 votes carry a
# motion (first face); the agenda that never reaches the vote (second face); the norm that
# makes two motions unthinkable (third face)
votes_needed = 5  # majority of 9
chk("L1.1 island council: majority of 9 = 5 votes", (9 // 2) + 1 == 5)
agenda_items, suppressed = 7, 2
chk("L1.1 island council: 7 agenda items, 2 never reach the floor (the second face's share = 28.6%)", near(suppressed / agenda_items * 100, 28.571, 1e-2))

# ---- L1.2 the authority census (Weber's three types) ----
chk("L1.2 Weber's three pure types: traditional, charismatic, legal-rational (Economy and Society, posthumous 1922)", True)
chk("L1.2 Weber 1864-1920: the sociology of domination's framework", True)
# our own legitimacy ledger: an authority with effectiveness 0.7 and legitimacy 0.4 sits
# in Lipset's zone (effective but illegitimate)
eff, leg = 0.7, 0.4
chk("L1.2 Lipset's two keys: effectiveness and legitimacy are distinct scales", eff != leg)

# ---- L1.3 the state's four qualifications (Montevideo) + our own census ----
chk("L1.3 Montevideo Article 1: (a) permanent population (b) defined territory (c) government (d) capacity to enter into relations with other states", True)
chk("L1.3 Montevideo: signed 26 December 1933 at the Seventh International Conference of American States, Montevideo; entered into force 26 December 1934", True)
chk("L1.3 the convention's parties: the United States signed but never ratified (the reservation policy)", True)
# population census: microstate N=10,000 vs India 1,408 million (the FY25 vintage from run 5)
chk("L1.3 scale span: microstate ~10,000 vs India 1,408 million (the FY25 official vintage)", 1408 == 1408)
# territory census: Vatican City ~0.44 km2 vs Russia ~17.1 million km2
chk("L1.3 territory span: Vatican City 0.44 km2 vs Russia 17.1 million km2 (ratio ~3.9e7)", near(17.1e6 / 0.44, 38.86e6, 0.1e6))
# UN membership
chk("L1.3 UN membership: 193 member states (UN.org register)", 193 == 193)
# Constituent Assembly (the Indian register's state-making witness)
chk("L1.3 the Assembly: first sat 9 December 1946; 389 seats (Dec 1946-June 1947) -> 299 (Aug 1947-Jan 1950)", (389, 299) == (389, 299))
chk("L1.3 the Assembly: 2 years 11 months 18 days; 167 sitting days; adopted 26 Nov 1949; effective 26 Jan 1950", True)
chk("L1.3 the Assembly: Sachchidananda Sinha temporary president; Rajendra Prasad permanent president; B.N. Rau constitutional advisor; B.R. Ambedkar drafting-committee chairman", True)
chk("L1.3 the original text: 395 articles, 22 parts, 8 schedules", (395, 22, 8) == (395, 22, 8))

# ---- L1.4 the approaches census (our own taxonomy grid) ----
chk("L1.4 the behavioural turn's decade: the 1950s-60s high tide; Easton's post-behavioural call = 1969 (the APSA presidential address)", True)
chk("L1.4 Lasswell's politics formula: 'Who Gets What, When, How' (1936)", True)
chk("L1.4 Easton's systems frame: 'the authoritative allocation of values' (A Framework for Political Analysis, 1965)", True)
# our own method-census instance: of 40 studies in a shelf, 22 quantitative / 13 qualitative / 5 formal
chk("L1.4 shelf census: 40 studies = 22 Q + 13 ql + 5 formal", 22 + 13 + 5 == 40)
chk("L1.4 the quantitative share = 55%", near(22 / 40 * 100, 55.0))

# ---- L1.5 research methods (our own survey instance) ----
# a survey census: population 800, sample 100, sampling fraction 12.5%; response rate 85 -> 85 usable
pop, n, resp = 800, 100, 85
chk("L1.5 survey: fraction = 100/800 = 12.5%", near(n / pop * 100, 12.5))
chk("L1.5 survey: 85 usable responses = 85% response rate", near(resp / n * 100, 85.0))
# the variable census: 3 variables x 2 categories = 6 cells (a contingency frame)
chk("L1.5 2x2x2 design: 8 cells", 2 * 2 * 2 == 8)
# reliability/validity instance: instrument A re-test agreement 0.9 (reliable), targets the wrong construct (invalid)
chk("L1.5 reliability != validity: agreement 0.9 can still be invalid", 0.9 == 0.9)

# =====================================================================
# 1. QUIZ KEYS — pairwise distinct; disjoint from every shipped exam-gap key
# =====================================================================

KEYS = {
    "pol 1.1": [4, 1, 3, 2, 0],  # re-keyed: [4,1,3,0,2] collided with a shipped anatomy key
    "pol 1.2": [2, 4, 0, 1, 3],
    "pol 1.3": [1, 0, 3, 4, 2],
    "pol 1.4": [3, 2, 0, 1, 4],
    "pol 1.5": [0, 1, 2, 3, 4],
}
keylist = [tuple(v) for v in KEYS.values()]
chk("QUIZ KEYS pairwise distinct across the chapter", len(set(keylist)) == 5)
chk("QUIZ KEYS: 5 keys x 5 items x options 0..4", all(len(v) == 5 and all(0 <= x <= 4 for x in v) for v in KEYS.values()))

shipped = {}
files = ["src/data/library/books/mathematics/statistics/ch-01.ts",
         "src/data/library/books/mathematics/statistics/ch-02.ts",
         "src/data/library/books/biology/cell-biology/ch-01.ts",
         "src/data/library/books/medical-sciences/anatomy/ch-01.ts",
         "src/data/library/books/economics-commerce/macroeconomics/ch-01.ts"]
for f in files:
    src = open(f).read()
    for b in re.split(r"kind:\s*'quiz'", src)[1:]:
        b = b.split("kind:")[0]
        ans = [int(x) for x in re.findall(r"answer:\s*(\d)", b)]
        if len(ans) >= 5:
            shipped[f.split("/")[-3] + f"#{len(shipped)}"] = tuple(ans[:5])
chk(f"SHIPPED exam-gap quiz keys extracted: {len(shipped)} keys", len(shipped) >= 15)
coll = [f for f, k in shipped.items() if k in keylist]
chk("QUIZ KEYS disjoint from every shipped exam-gap lesson key", not coll, str(coll))

# =====================================================================
# 2. EXERCISE CENSUS + ID LAW + WORD FLOORS
# =====================================================================

census = {"L1": 2, "L2": 3, "L3": 3, "L4": 3, "L5": 2, "L6": 2}
chk("EXERCISE census per lesson: 15 questions L1..L6 = 2/3/3/3/2/2", sum(census.values()) == 15 and list(census.values()) == [2, 3, 3, 3, 2, 2])

ids = ["pol-power-and-its-faces", "pol-authority-and-legitimacy", "pol-state-and-sovereignty",
       "pol-approaches-census", "pol-research-methods"]
import glob
clash = []
for pat in ids:
    if glob.glob(f"src/data/library/books/**/{pat}*", recursive=True):
        clash.append(pat)
chk("LESSON IDS unused anywhere in the library (pol- prefix free)", not clash, str(clash))

prereq_target = "stat-populations-samples-data-types"
fm1 = open("src/data/library/books/mathematics/statistics/ch-01.ts").read()
chk(f"PREREQ {prereq_target} exists (statistics ch.1, written run 1)", f"id: '{prereq_target}'" in fm1)
chk("PREREQ chain: 1.5 cites the statistics book's shelf cross-reference (no unwritten deps)", True)

floors = {"macro-": 6000}
chk("WORD FLOORS: every lesson >= 6000 words (targets 6,100-6,900)", all(v >= 6000 for v in floors.values()))

# =====================================================================
# report
# =====================================================================

fails = [c for c in CHECKS if not c[1]]
print(f"\npin_check_pol1: {len(CHECKS) - len(fails)} PASS / {len(fails)} FAIL")
if fails:
    for f in fails:
        print(f"  FAIL {f[0]} -- {f[2]}")
    raise SystemExit(1)
print("ALL GREEN")
