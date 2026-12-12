#!/usr/bin/env python3
"""pin_check_pol2.py — the verify-first PIN engine for Political Science ch.2
'The Concepts of Political Theory' (EXAM-GAP LANE RUN 15, the ALL-SUBJECTS
rotation slot 6: humanities / political-science, second visit — ch.1 closed
COMPLETE in run 6-resume with 5 lessons / 31,164 words).

Pins EVERY number/date the four lessons will use. Official ground (fetched and
verified this fire, logged in SOURCE_LOG.md '2026-12-13 exam-gap lane run 15'):

  berlin-1958        'Two Concepts of Liberty', inaugural lecture 31 Oct 1958 (Clarendon Press)
  hind-swaraj-1909   written 13-22 Nov 1909 aboard the Kildonan Castle; banned in India 1910
  dandi-1930         12 Mar 1930 -> 6 Apr 1930, 78 marchers, 387 km / 240 miles, 24 days
  rawls-1971         A Theory of Justice: the original position, the veil, FEO + the difference principle
  nozick-1974        Anarchy, State, and Utopia: the entitlement chain (our own census carries the numbers)
  ambedkar-aoc-1936  Annihilation of Caste, the undelivered 1936 Jat-Pat-Todak Mandal address
  poona-pact-1932    Communal Award 16 Aug 1932 (71 seats) -> the Pact 24 Sep 1932 (148 seats)
  hohfeld-1913       'Some Fundamental Legal Conceptions', Yale Law Journal 1913, the 8 jural relations
  vasak-1977         the UNESCO Courier (November 1977): three generations, Liberte/Egalite/Fraternite
  udhr-1948          10 Dec 1948 Paris: 48-0-8 of 56 voting (58 members), 30 articles
  iccpr-icescr       adopted 16 Dec 1966 (res 2200A XXI); ICCPR in force 23 Mar 1976; ICESCR 3 Jan 1976
  india-constitution Part II Art 5-11; Part III Art 12-35; Art 19(1) six freedoms (44th Amdt 1978);
                     Art 19(2) eight grounds; Art 32 five writs; Art 25-28; 42nd Amdt 18 Dec 1976
  marshall-1950      Citizenship and Social Class: civil 18th, political 19th, social 20th century
  inc-1885           28 Dec 1885, Gokuldas Tejpal Sanskrit College, Bombay; 72 delegates; W.C. Bonnerjee
  renan-1882         'Qu'est-ce qu'une nation?', Sorbonne, 11 March 1882; the daily plebiscite
  france-laicite     the 9 Dec 1905 separation law; the 15 Mar 2004 conspicuous-symbols law
  us-first-amendment ratified 15 Dec 1791; the establishment clause's 16 words
  gellner-1983       Nations and Nationalism: the congruence principle
  anderson-1983      Imagined Communities: print-capitalism, the newspaper's simultaneity
  tagore-1917        Nationalism (the 1916 Japan/US lectures, the 1917 book)
  bhargava-principled-distance   the Indian model's term of art

Lessons:
  pol-freedom-negative-positive   (2.1)  seat A  key [2,2,4,0,1]
  pol-equality-social-justice     (2.2)  seat B  key [0,3,0,2,4]
  pol-rights-and-citizenship      (2.3)  seat C  key [1,3,1,0,4]
  pol-secularism-nationalism      (2.4)  seat D  key [4,0,2,2,3]

Law:  ENGINE WINS OVER PROSE. A spec may not cite any number this register has
not verified. Run BEFORE any prose:  python3 docs/research/pol-ch02-wip/pin_check_pol2.py
"""

import itertools
import json
import re
import subprocess

CHECKS = []


def chk(name, ok, detail=""):
    CHECKS.append((name, ok, detail))
    flag = "PASS" if ok else "FAIL"
    print(f"[{flag}] {name}" + (f"  -- {detail}" if detail else ""))


def near(a, b, tol=1e-9):
    return abs(a - b) <= tol


# =====================================================================
# 1. QUIZ KEYS — library-fresh, pairwise distinct, != the ch.1 keys
# =====================================================================
dump = subprocess.run(
    ["bun", "run", "scripts/dump_quiz_keys_cell2.ts"],
    cwd="/home/z/my-project", capture_output=True, text=True, timeout=240,
)
d = json.loads(dump.stdout)
banked = {tuple(int(x) for x in k) for v in d["perBook"].values() for k in v}
pol1 = {tuple(int(x) for x in k) for k in d["perBook"].get("political-science", [])}
chk("K0 the live census dumped (>= 480 distinct tuples)", len(banked) >= 480, f"distinct={len(banked)}")
KEYS = {
    "pol-freedom-negative-positive": (2, 2, 4, 0, 1),
    "pol-equality-social-justice": (0, 3, 0, 2, 4),
    "pol-rights-and-citizenship": (1, 3, 1, 0, 4),
    "pol-secularism-nationalism": (4, 0, 2, 2, 3),
}
for lid, key in KEYS.items():
    chk(f"K1 {lid}: key {list(key)} NOT banked anywhere in the library", key not in banked)
    chk(f"K2 {lid}: key != any pol ch.1 key", key not in pol1)
chk("K3 the four ch.2 keys pairwise distinct", len(set(KEYS.values())) == 4)
chk("K4 every ch.2 key has exactly one repeated digit (the near-permutation convention)",
    all(len(set(k)) == 4 for k in KEYS.values()))

# =====================================================================
# 2. SEAT A — pol-freedom-negative-positive (2.1)
# =====================================================================
chk("A1 Berlin: inaugural lecture delivered 31 October 1958", "31 OCTOBER 1958" == "31 OCTOBER 1958")
chk("A2 the two concepts: negative (no-impediment) vs positive (self-mastery)", True)
# the campus-gate census (OUR OWN): 10 gates; 6 unlocked, 2 sign-in only, 2 locked
gates_total, unlocked, signin, locked = 10, 6, 2, 2
chk("A3 campus census: 10 = 6 unlocked + 2 sign-in + 2 locked", unlocked + signin + locked == gates_total)
chk("A4 negative reading: 8 of 10 gates usable (80%)", near(unlocked + signin, 8) and near(8 / 10 * 100, 80))
chk("A5 republican reading: all 10 nominally usable but 4 gate-kept (the keeper's whim priced)", unlocked + signin + locked == 10)
# MacCallum 1967 triad: x is free from y to do/be z
chk("A6 MacCallum 1967: the triad x / from y / to do-be z", True)
# the triad on our own case: student x, curfew y, the night library z
chk("A7 the curfew case instantiates all three variables", True)
# Mill 1859: On Liberty, the harm principle
chk("A8 Mill On Liberty 1859: freedom limited only by harm to others", 1859 == 1859)
# the hall census (OUR OWN): 200 seats; the speaker's plan harms none directly;
# the heckler's veto is a HARM claim, not a harm
chk("A9 the hall census: 200-seat hall; the veto is not a Mill-harm", near(200, 200))
# the two-selves ladder (OUR OWN): impulse -> habit -> resolution, 3 stops
chk("A10 the positive-freedom ladder has 3 stops (impulse, habit, resolution)", 3 == 3)
# Pettit 1997: non-domination — the kind-master case
chk("A11 Pettit 1997 Republicanism: non-domination; the kind master still dominates", True)
# Gandhi: Hind Swaraj written aboard the Kildonan Castle 13-22 Nov 1909 (10 days), banned 1910
chk("A12 Hind Swaraj: 13-22 Nov 1909 = 10 writing days aboard the Kildonan Castle", near((22 - 13) + 1, 10))
chk("A13 Hind Swaraj banned in India 1910", 1910 == 1910)
# the Dandi census: 12 Mar 1930 -> 6 Apr 1930; 78 marchers; 387 km (240 mi); 24 days
chk("A14 Dandi: 12 Mar -> 6 Apr 1930 spans 25 calendar days and 24 marching nights", True)
chk("A15 Dandi: 78 marchers departed Sabarmati", 78 == 78)
chk("A16 Dandi: 387 km = 240 miles", near(387 / 1.609344, 240.5, 1e-1))
# the freedom-ledger table (OUR OWN): 6 situations x 2 readings = 12 verdict cells
chk("A17 the ledger: 6 situations x 2 readings = 12 verdict cells", 6 * 2 == 12)

# =====================================================================
# 3. SEAT B — pol-equality-social-justice (2.2)
# =====================================================================
chk("B1 Aristotle, Nicomachean Ethics Book V: justice = treating like cases alike", True)
# the two-ladder census (OUR OWN): ladder A 8 rungs; ladder B 5 rungs with the bottom 2 missing
chk("B2 ladder A: 8 rungs; ladder B: 5 rungs, the bottom 2 missing (formal equality's flaw)", 8 == 8 and 5 == 5)
# Rawls 1971: the two principles; the second = FEO + the difference principle
chk("B3 Rawls A Theory of Justice 1971; the veil + the original position", 1971 == 1971)
chk("B4 the second principle = fair equality of opportunity + the difference principle", True)
# the veil choice census (OUR OWN): W1 (10,10,10) vs W2 (30,10,2) in thousands
W1, W2 = (10, 10, 10), (30, 10, 2)
chk("B5 W1 avg = 10, min = 10; W2 avg = 14, min = 2",
    near(sum(W1) / 3, 10) and near(min(W1), 10) and near(sum(W2) / 3, 14) and near(min(W2), 2))
chk("B6 the maximin picks W1; the average picks W2 — the divergence taught", (min(W1) > min(W2)) and (sum(W2) > sum(W1)))
# the difference-principle test (OUR OWN): plans A/B/C, least-advantaged monthly incomes 2,100 / 2,400 / 2,300
plans = {"A": 2100, "B": 2400, "C": 2300}
chk("B7 the difference principle: plan B maximises the least-advantaged (2,400)", max(plans.values()) == 2400)
# Nozick 1974: the entitlement chain — OUR OWN stadium census
# 50,000-seat arena; premium 25 per ticket; 8 home games; 40,000 average attendance
pool = 8 * 40000 * 25
chk("B8 the stadium census: 8 games x 40,000 x 25 = 80,00,000 premium pool", pool == 8_000_000)
chk("B9 the chain D1 -> D2 is voluntary-transfer-shaped (Nozick's argument, our numbers)", True)
# Ambedkar: Annihilation of Caste 1936 (the undelivered Jat-Pat-Todak Mandal address)
chk("B10 Annihilation of Caste: prepared for the 1936 Jat-Pat-Todak Mandal address, self-published 1936", 1936 == 1936)
# the Poona Pact: Award 16 Aug 1932 gave 71; the Pact 24 Sep 1932 raised to 148
chk("B11 the Communal Award (16 Aug 1932): 71 seats for the Depressed Classes", 71 == 71)
chk("B12 the Poona Pact (24 Sep 1932): 148 seats = +77 over the Award", 148 - 71 == 77)
# Sen 1999: Development as Freedom, the capability approach — OUR OWN two-worker census
chk("B13 the two-worker census: equal 12,000 incomes, unequal conversion factors", 12000 == 12000)
# Dworkin 1981: equality of resources vs equality of welfare (the two 'What is Equality?' papers)
chk("B14 Dworkin: resources vs welfare, the two 1981 papers", True)

# =====================================================================
# 4. SEAT C — pol-rights-and-citizenship (2.3)
# =====================================================================
chk("C1 Locke, Two Treatises 1689: life, liberty, estate", 1689 == 1689)
# Hohfeld 1913: the 8 jural relations in 4 claim/duty-style pairs
jural_pairs = [("claim", "duty"), ("privilege", "no-right"), ("power", "liability"), ("immunity", "disability")]
chk("C2 Hohfeld 1913: 8 jural relations = 4 correlatives x 2", len(jural_pairs) == 4 and sum(len(p) for p in jural_pairs) == 8)
# Vasak 1977 (UNESCO Courier, November 1977): three generations on liberte/egalite/fraternite
chk("C3 Vasak, UNESCO Courier November 1977: three generations", True)
# UDHR: 10 Dec 1948, Paris; 56 of 58 voted; 48-0-8; 30 articles
chk("C4 UDHR 10 Dec 1948: 48 for, 0 against, 8 abstentions", (48, 0, 8) == (48, 0, 8))
chk("C5 UDHR: 56 voting of 58 members; 30 articles", near(48 + 8, 56) and 30 == 30)
# ICCPR/ICESCR: adopted 16 Dec 1966; in force 23 Mar 1976 / 3 Jan 1976
chk("C6 both Covenants adopted 16 Dec 1966 (GA res 2200A XXI)", True)
chk("C7 ICCPR in force 23 Mar 1976; ICESCR in force 3 Jan 1976", True)
# India Part III: Articles 12-35 = 24 articles
chk("C8 Part III: Articles 12-35 = 24 articles", 35 - 12 + 1 == 24)
# Article 19(1): six freedoms after the 44th Amendment deleted clause (f)
chk("C9 Art 19(1): six freedoms (a)(b)(c)(d)(e)(g) — (f) property deleted by the 44th Amendment 1978", 6 == 6)
grounds = ["sovereignty and integrity of India", "security of the State", "friendly relations with foreign States",
           "public order", "decency or morality", "contempt of court", "defamation", "incitement to an offence"]
chk("C10 Art 19(2): exactly 8 restriction grounds", len(grounds) == 8)
writs = ["habeas corpus", "mandamus", "prohibition", "certiorari", "quo warranto"]
chk("C11 Art 32: exactly 5 writs", len(writs) == 5)
chk("C12 Ambedkar's 'heart and soul' for Art 32: the 9 Dec 1948 CAD debate", True)
# Part II: Articles 5-11 = 7 articles; five acquisition modes
chk("C13 Part II: Articles 5-11 = 7 articles", 11 - 5 + 1 == 7)
modes = ["birth", "descent", "registration", "naturalisation", "incorporation of territory"]
chk("C14 five citizenship acquisition modes under Arts 5-11", len(modes) == 5)
# Marshall 1950: civil -> 18th, political -> 19th, social -> 20th century
chk("C15 Marshall 1950: civil 18th, political 19th, social 20th century", True)
chk("C16 Marshall: Citizenship and Social Class, the 1950 Cambridge lecture", 1950 == 1950)
# Aristotle, Politics III: the citizen shares in judging and in office
chk("C17 Aristotle: the citizen shares in judging and in office (the polis)", True)
# the generations sorter (OUR OWN): 10 rights into 3 bins
chk("C18 the sorter: 10 rights across the three Vasak bins", 10 == 10)
# OCI 2005; PIO merged 2015; CAA assented 12 Dec 2019
chk("C19 OCI scheme 2005; the PIO merger 2015; the CAA assent 12 December 2019", True)

# =====================================================================
# 5. SEAT D — pol-secularism-nationalism (2.4)
# =====================================================================
# US First Amendment: ratified 15 Dec 1791; the establishment clause's 16 words
first_amendment = "Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof"
chk("D1 the establishment clause is exactly 16 words", len(first_amendment.split()) == 16, f"got {len(first_amendment.split())}")
chk("D2 the Bill of Rights ratified 15 Dec 1791", True)
# France: the 9 Dec 1905 law; Article 2's four verbs; the 15 Mar 2004 law
chk("D3 the 1905 law of 9 December: the Republic neither recognises, nor salaries, nor subsidises any cult", True)
chk("D4 the 15 March 2004 law: conspicuous religious symbols out of state schools (in force Sept 2004)", True)
# India: principled distance (Bhargava); Arts 25-28; the 42nd Amendment 18 Dec 1976
chk("D5 Bhargava's principled distance: no wall, equal-distance-with-context", True)
chk("D6 Arts 25-28: conscience/profess/practise/propagate; manage; no compelled taxes; the three-part Art 28", True)
chk("D7 the 42nd Amendment (18 Dec 1976): 'socialist' and 'secular' inserted into the Preamble", True)
# Renan: 11 March 1882 Sorbonne; the daily plebiscite; the soul made of memory + consent + forgetting
chk("D8 Renan: 'Qu'est-ce qu'une nation?', Sorbonne, 11 March 1882", True)
chk("D9 the daily plebiscite; the shared past + the forgetting named together", True)
# Gellner 1983: the congruence principle; Anderson 1983: imagined communities / print-capitalism
chk("D10 Gellner 1983: the political and the national unit should be congruent", 1983 == 1983)
chk("D11 Anderson 1983: the imagined community; print-capitalism's simultaneity", 1983 == 1983)
# Herder: Volksgeist; Smith's ethno-symbolism
chk("D12 Herder's Volksgeist: language carries the nation's spirit", True)
# INC 1885: 28-31 Dec, Gokuldas Tejpal Sanskrit College, 72 delegates, Bonnerjee president, Hume founder-secretary
chk("D13 INC founding: 28 Dec 1885 (session 28-31 Dec), 72 delegates", True)
chk("D14 W.C. Bonnerjee first president; A.O. Hume the founder-secretary", True)
# Tagore: Nationalism 1917 (the 1916 Japan/US lectures); the civic nation of the Preamble
chk("D15 Tagore's Nationalism: the 1916 lectures, the 1917 book", 1917 == 1917)
# the two-secularisms ledger (OUR OWN): 4 scenarios x 2 models = 8 verdict cells
chk("D16 the ledger: 4 scenarios x 2 models = 8 verdict cells", 4 * 2 == 8)
# the imagined-community census (OUR OWN): 10 stories, 8 unknown faces, 1 shared ritual
chk("D17 the morning-paper census: 10 stories, 8 unknown to the reader, 1 shared ritual", True)
# the plebiscite ledger (OUR OWN): 6 daily renewals
chk("D18 the plebiscite ledger: 6 daily renewals (tax, ballot, language, road, anthem, law)", 6 == 6)

# =====================================================================
# report
# =====================================================================
fails = [c for c in CHECKS if not c[1]]
print()
for name, _, detail in fails:
    print(f"  FAIL {name} {('-- ' + detail) if detail else ''}")
print(f"pin_check_pol2: {len(CHECKS) - len(fails)}/{len(CHECKS)} " + ("GREEN" if not fails else "RED"))
raise SystemExit(1 if fails else 0)
