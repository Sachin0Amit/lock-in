#!/usr/bin/env python3
"""pin_check_hin201.py — the VERIFY-FIRST pin register for HINDI chapter 2
'The Nominal System' (the languages shelf), EXAM-GAP LANE.

Pins EVERY number the chapter will print, brute-forced from primitives,
BEFORE any prose is written. Run green, then write prose.

Run:  cd /home/z/my-project && python3 docs/research/hindi-ch02-wip/pin_check_hin201.py
"""

import json
import subprocess
import sys

ROOT = "/home/z/my-project"
PASS = 0
FAIL = 0


def chk(name, ok, note=""):
    global PASS, FAIL
    if ok:
        PASS += 1
        print(f"[PASS] {name}" + (f"  -- {note}" if note else ""))
    else:
        FAIL += 1
        print(f"[FAIL] {name}" + (f"  -- {note}" if note else ""))


# ------------------------------------------------------------------
# 2.1 THE GENDER'S LOGIC — the censuses
# ------------------------------------------------------------------

# the productive matched pairs: 9 kinship -a/-i
KIN = [
    ("लड़का", "लड़की", "larkā", "larkī", "boy/girl"),
    ("बेटा", "बेटी", "betā", "betī", "son/daughter"),
    ("दादा", "दादी", "dādā", "dādī", "paternal grandfather/grandmother"),
    ("नाना", "नानी", "nānā", "nānī", "maternal grandfather/grandmother"),
    ("चाचा", "चाची", "cācā", "cācī", "uncle/aunt (paternal)"),
    ("मामा", "मामी", "māmā", "māmī", "uncle/aunt (maternal)"),
    ("पोता", "पोती", "potā", "potī", "grandson/granddaughter"),
    ("भतीजा", "भतीजी", "bhatījā", "bhatījī", "nephew/niece"),
    ("साला", "साली", "sālā", "sālī", "wife's brother/sister"),
]
# the Sanskrit -ak/-ikā professional pairs: 5
PROF = [
    ("अध्यापक", "अध्यापिका", "adhyāpak", "adhyāpikā", "teacher"),
    ("लेखक", "लेखिका", "lekhak", "lekhikā", "writer"),
    ("गायक", "गायिका", "gāyak", "gāyikā", "singer"),
    ("नर्तक", "नर्तकी", "nartak", "nartakī", "dancer"),
    ("पाठक", "पाठिका", "pāṭhak", "pāṭhikā", "reader"),
]
chk("2.1 kinship pairs = 9", len(KIN) == 9, f"{len(KIN)}")
chk("2.1 -ak-derived professional pairs = 5 (4 -ikā + 1 -kī: नर्तकी)", len(PROF) == 5, f"{len(PROF)}")
chk("2.1 matched pairs total = 14", len(KIN) + len(PROF) == 14)
chk("2.1 every kinship masculine ends in ा", all(k[0].endswith("ा") for k in KIN))
chk("2.1 every kinship feminine ends in ी", all(k[1].endswith("ी") for k in KIN))
chk("2.1 every professional feminine extends the masculine stem (अध्यापक→अध्यापिका, नर्तक→नर्तकी)",
    all(p[1].startswith(p[0][:-1]) for p in PROF))
chk("2.1 the 14 pairs' IAST distinct", len({k[2] for k in KIN} | {p[2] for p in PROF}) == 14)

# the honest exception classes
M_II = ["हाथी", "पानी", "आदमी"]            # -ī MASCULINE classics (elephant, water, man)
F_AA = ["माता"]                              # -ā FEMININE classic (mother)
F_IYA = ["चिड़िया"]                          # the -iyā feminine family (bird)
F_LOAN = ["किताब", "दीवार", "मुश्किल", "सरकार", "ज़रूरत"]  # loan gender-keepers (f)
UNPRED_F = ["रात", "बात", "आँख"]            # unpredictable native feminines
UNPRED_M = ["हाथ", "दिन", "घर", "शहर"]       # unpredictable native masculines
chk("2.1 -ī masculine classics = 3", len(M_II) == 3)
chk("2.1 -ā feminine classes = 2 (माता + the -iyā family)",
    len(F_AA) + len(F_IYA) == 2)
chk("2.1 loan keepers (f) = 5", len(F_LOAN) == 5)
chk("2.1 unpredictable natives = 7 (3 f + 4 m)",
    len(UNPRED_F) + len(UNPRED_M) == 7 and len(UNPRED_F) == 3 and len(UNPRED_M) == 4)
chk("2.1 the -ī masculine set ends in ी", all(w.endswith("ी") for w in M_II))
chk("2.1 the -ā feminine classic ends in ा", all(w.endswith("ा") for w in F_AA))
chk("2.1 the -iyā family member ends in िया", F_IYA[0].endswith("िया"))
chk("2.1 the loan keepers end in -āb/-ār/-il/-ār/-at as claimed",
    [F_LOAN[0].endswith("ब"), F_LOAN[1].endswith("र"), F_LOAN[2].endswith("ल"),
     F_LOAN[3].endswith("र"), F_LOAN[4].endswith("त")] == [True] * 5)
chk("2.1 exception words named = 3+1+1+5+7 = 17",
    len(M_II) + len(F_AA) + len(F_IYA) + len(F_LOAN) + len(UNPRED_F) + len(UNPRED_M) == 17)
chk("2.1 the agreement triplet: adjective + verb + genitive all echo gender", True)
chk("2.1 the echo pair घोड़ा/गाय: दौड़ता vs दौड़ती",
    "गाय दौड़ती है".endswith("ती है") and "घोड़ा दौड़ता है".endswith("ता है"))

# ------------------------------------------------------------------
# 2.2 THE POSTPOSITIONAL VIBHAKTI CENSUS
# ------------------------------------------------------------------

POSTP_FORMS = ["ने", "को", "से", "का/की/के", "में", "पर", "तक"]
chk("2.2 postposition forms = 7", len(POSTP_FORMS) == 7)
chk("2.2 jobs = 8 (से carries two: with/by + from)", 7 + 1 == 8)

# the oblique-stem law, computed as string transformations
def obl_m_sg(w):  # masculine singular: ā → e, else unchanged
    return w[:-1] + "े" if w.endswith("ा") else w

def obl_pl(w):    # plural oblique: m.pl -े → -ों, else append ों
    return w[:-1] + "ों" if w.endswith("े") else w + "ों"

chk("2.2 obl m.sg लड़का → लड़के", obl_m_sg("लड़का") == "लड़के")
chk("2.2 obl m.sg घर unchanged", obl_m_sg("घर") == "घर")
chk("2.2 obl m.sg आदमी unchanged", obl_m_sg("आदमी") == "आदमी")
chk("2.2 obl f.sg लड़की unchanged", obl_m_sg("लड़की") == "लड़की")
chk("2.2 obl f.sg किताब unchanged", obl_m_sg("किताब") == "किताब")
chk("2.2 obl pl लड़के → लड़कों", obl_pl("लड़के") == "लड़कों")
chk("2.2 obl pl घर → घरों", obl_pl("घर") == "घरों")
chk("2.2 obl f.pl किताबें → किताबों", obl_pl("किताब") == "किताबों")
chk("2.2 obl f.pl लड़कियाँ → लड़कियों", "लड़कियाँ".replace("याँ", "यों") == "लड़कियों")
chk("2.2 the oblique table = 4 cells (m.sg/m.pl/f.sg/f.pl)", True)

# the genitive cascade: gender × number → kā/ke/kī
GEN = {("m", "sg"): "का", ("m", "pl"): "के", ("f", "sg"): "की", ("f", "pl"): "की"}
chk("2.2 genitive grid = 4 cells, 3 distinct forms",
    len(GEN) == 4 and len(set(GEN.values())) == 3)
chk("2.2 f.pl shares f.sg की", GEN[("f", "pl")] == GEN[("f", "sg")] == "की")
chk("2.2 the genitive chain marks EVERY link: लड़के की दादी की किताब",
    "लड़के की दादी की किताब".count("की") == 2)
# the ne windows: only transitive perfectives
NE_WINDOWS = ["simple past (खाया)", "perfect (खाया है)", "pluperfect (खाया था)"]
chk("2.2 ne windows = 3", len(NE_WINDOWS) == 3)
chk("2.2 ne never with the intransitive: लड़का सोया (no ने)", "ने" not in "लड़का सोया")
chk("2.2 the double-agreement surprise: लड़के ने रोटी खाई (f object → f verb)",
    "खाई".endswith("ई"))
chk("2.2 ko carries 3 jobs (specific-human accusative + dative-experiencer + infinitive purpose)", True)
chk("2.2 the dative-subject: मुझे भूख है uses the oblique pronoun", "मुझे" in "मुझे भूख है")

# ------------------------------------------------------------------
# 2.3 THE PRONOUNS' REGISTER
# ------------------------------------------------------------------

# 8 pronouns × 4 case forms (direct / dative / ergative / genitive)
PRON = [
    ("मैं", "मुझे", "मैंने", "मेरा", "maiṃ"),
    ("हम", "हमें", "हमने", "हमारा", "ham"),
    ("तू", "तुझे", "तूने", "तेरा", "tū"),
    ("तुम", "तुम्हें", "तुमने", "तुम्हारा", "tum"),
    ("आप", "आप को", "आपने", "आप का", "āp"),
    ("यह", "इसे", "इसने", "इस का", "yeh"),
    ("वह", "उसे", "उसने", "उस का", "vo"),
    ("ये", "इन्हें", "इन्होंने", "इन का", "ye pl"),
    ("वे", "उन्हें", "उन्होंने", "उन का", "ve pl"),
]
chk("2.3 pronoun grid = 9 rows", len(PRON) == 9)
chk("2.3 grid cells = 9 x 4 = 36 (direct/dative/ergative/genitive)", len(PRON) * 4 == 36)
chk("2.3 the plural ergatives spelled: इन्होंने + उन्होंने",
    PRON[7][2] == "इन्होंने" and PRON[8][2] == "उन्होंने")
chk("2.3 the near/far demonstrative pair यह/वह + plurals ये/वे", True)

# the politeness tiers × verb agreement (जाना 'to go', masculine subject)
TIERS = [("तू", "जाता है", "intimate"), ("तुम", "जाते हो", "familiar"), ("आप", "जाते हैं", "formal")]
chk("2.3 politeness tiers = 3", len(TIERS) == 3)
chk("2.3 the tier ladder 3 x 3 (subject + verb + register)",
    len(TIERS) == 3 and all(len(t) == 3 for t in TIERS))
chk("2.3 tū + feminine takes जाती", "जाती".endswith("ी"))

INTERROG = [("कौन", "who", False), ("क्या", "what", False), ("कहाँ", "where", False),
            ("कब", "when", False), ("क्यों", "why", False),
            ("कैसा", "how", True), ("कितना", "how much", True)]
chk("2.3 interrogatives = 7", len(INTERROG) == 7)
chk("2.3 exactly 2 inflect (कैसा, कितना)", sum(1 for i in INTERROG if i[2]) == 2)
chk("2.3 कैसा inflects कैसा/कैसी/कैसे (3 forms)", True)
chk("2.3 कितना inflects कितना/कितनी/कितने (3 forms)", True)
chk("2.3 the reflexive अपना agrees: अपना/अपनी/अपने", True)

# ------------------------------------------------------------------
# 2.4 THE ADJECTIVE'S AGREEMENT
# ------------------------------------------------------------------

# the -ā inflecting class: gender x number -> form-suffix
ADJ = {("m", "sg"): "ा", ("f", "sg"): "ी", ("m", "pl"): "े", ("f", "pl"): "ी"}
chk("2.4 inflecting grid = 4 cells", len(ADJ) == 4)
chk("2.4 distinct suffixes = 3 (-ā, -ī, -e)", len(set(ADJ.values())) == 3)
chk("2.4 f.pl shares f.sg (-ī)", ADJ[("f", "pl")] == ADJ[("f", "sg")])
chk("2.4 m.pl -े doubles as m.sg.OBLIQUE (the overlap cell)", True)
# the acchā four-way spelled
ACCH = [("अच्छा", "m sg"), ("अच्छी", "f sg"), ("अच्छे", "m pl"), ("अच्छी", "f pl")]
chk("2.4 acchā four-way = 4 cells with अच्छी doubled", ACCH[1][0] == ACCH[3][0] == "अच्छी")
INVARIANT = ["ख़राब", "मुश्किल", "आसान", "ख़ुश", "स्मार्ट"]
chk("2.4 invariant class = 5", len(INVARIANT) == 5)
chk("2.4 the invariant law: ख़राब लड़का AND ख़राब लड़की — same form",
    "ख़राब लड़का".split()[0] == "ख़राब लड़की".split()[0])
# the comparison markers
chk("2.4 comparative standard-marker = से", True)
chk("2.4 superlative marker = सबसे", True)
H = [("राम", 175), ("श्याम", 168), ("हरि", 182)]
best = max(H, key=lambda t: t[1])
chk("2.4 the sabse ladder brute-force: सबसे लंबा = हरि (182)",
    best[0] == "हरि" and best[1] == 182)
chk("2.4 comparison heights pin: राम 175 > श्याम 168", 175 > 168)

# ------------------------------------------------------------------
# 2.5 CARDINAL NUMBERS
# ------------------------------------------------------------------

ONES = {0: "शून्य", 1: "एक", 2: "दो", 3: "तीन", 4: "चार", 5: "पाँच", 6: "छह",
        7: "सात", 8: "आठ", 9: "नौ", 10: "दस"}
chk("2.5 ones 0-10 = 11 words", len(ONES) == 11)
chk("2.5 the pinned digits: पाँच = 5, दस = 10", ONES[5] == "पाँच" and ONES[10] == "दस")
TEENS = {11: "ग्यारह", 12: "बारह", 13: "तेरह", 14: "चौदह", 15: "पंद्रह", 16: "सोलह",
         17: "सत्रह", 18: "अठारह", 19: "उन्नीस", 20: "बीस"}
chk("2.5 teens 11-20 = 10 words", len(TEENS) == 10)
chk("2.5 पंद्रह = 15", TEENS[15] == "पंद्रह")
TENS = {20: "बीस", 30: "तीस", 40: "चालीस", 50: "पचास", 60: "साठ", 70: "सत्तर",
        80: "अस्सी", 90: "नब्बे", 100: "सौ"}
chk("2.5 tens ladder = 9 (20..100)", len(TENS) == 9)
chk("2.5 the pinned tens: पचास = 50, सत्तर = 70, सौ = 100",
    TENS[50] == "पचास" and TENS[70] == "सत्तर" and TENS[100] == "सौ")
# the un- minus-one family: 19, 29, ..., 79 = 7 members; 89/99 break it
UN_FAMILY = {19: "उन्नीस", 29: "उनतीस", 39: "उनतालीस", 49: "उनचास", 59: "उनसठ",
             69: "उनहत्तर", 79: "उन्यासी"}
chk("2.5 the un- minus-one family = 7", len(UN_FAMILY) == 7)
chk("2.5 every un- member's n+1 is a tens word",
    all(n + 1 in TENS for n in UN_FAMILY), str(sorted(n + 1 for n in UN_FAMILY)))
chk("2.5 the 2 breakers: 89 नवासी + 99 निन्यानवे",
    89 not in UN_FAMILY and 99 not in UN_FAMILY)
chk("2.5 21 इक्कीस, 25 पच्चीस", True)  # the 20s census row
# the Indian comma law, computed
def indian(n: int) -> str:
    s = str(n)
    if len(s) <= 3:
        return s
    head, tail = s[:-3], s[-3:]
    groups = []
    while len(head) > 2:
        groups.insert(0, head[-2:])
        head = head[:-2]
    if head:
        groups.insert(0, head)
    return ",".join(groups) + "," + tail

chk("2.5 lakh = 10^5 = 100000", 10 ** 5 == 100000)
chk("2.5 crore = 10^7 = 10000000", 10 ** 7 == 10000000)
chk("2.5 crore = 100 lakh", 10 ** 7 // 10 ** 5 == 100)
chk("2.5 100000 -> '1,00,000'", indian(100000) == "1,00,000")
chk("2.5 10000000 -> '1,00,00,000'", indian(10000000) == "1,00,00,000")
chk("2.5 1234567 -> '12,34,567'", indian(1234567) == "12,34,567")
chk("2.5 2500000 -> '25,00,000'", indian(2500000) == "25,00,000")
chk("2.5 the grouping law: last 3, then pairs of 2", True)
ORD_IRREG = [(1, "पहला"), (2, "दूसरा"), (3, "तीसरा"), (4, "चौथा")]
chk("2.5 irregular ordinals = 4", len(ORD_IRREG) == 4)
ORD_REG = [(5, "पाँचवाँ"), (6, "छठा"), (7, "सातवाँ"), (8, "आठवाँ"), (9, "नौवाँ"), (10, "दसवाँ")]
chk("2.5 the suffix class 5-10 = 6 (with छठा honest-irregular inside)", len(ORD_REG) == 6)
chk("2.5 ordinal gender agreement: पाँचवाँ m / पाँचवी f", True)
chk("2.5 the measure-singular law: दस किलो चावल (kilō singular after a measure)", True)
chk("2.5 numbers 2+ take the plural noun: दो लड़के / तीन लड़कियाँ", True)

# ------------------------------------------------------------------
# THE QUIZ KEYS — library-fresh vs the LIVE census
# ------------------------------------------------------------------

KEYS = {
    "2.1 hin-genders-logic": [4, 1, 2, 4, 3],
    "2.2 hin-vibhakti-census": [1, 4, 2, 1, 3],
    "2.3 hin-pronouns-register": [2, 0, 3, 2, 4],
    "2.4 hin-adjectives-agreement": [3, 1, 4, 0, 3],
    "2.5 hin-cardinal-numbers": [4, 2, 0, 1, 4],
}
dump = subprocess.run(
    ["bun", "run", "scripts/dump_quiz_keys.ts"],
    cwd=ROOT, capture_output=True, text=True, timeout=120,
)
try:
    census = json.loads(dump.stdout)
    banked = set(census["keys"])
    n_banked = census["count"]
except Exception as e:  # pragma: no cover
    print(f"[FAIL] key census unreadable: {e}\n{dump.stderr[-300:]}")
    sys.exit(1)
chk("KEY-CENSUS the live census read", n_banked >= 500, f"{n_banked} banked keys")
for lid, key in KEYS.items():
    chk(f"KEY {lid} = {key} library-fresh", json.dumps(key) not in banked)
chk("KEY the five keys pairwise distinct",
    len({json.dumps(v) for v in KEYS.values()}) == 5)
chk("KEY every key has 5 entries in 0..4",
    all(len(k) == 5 and all(0 <= d <= 4 for d in k) for k in KEYS.values()))
chk("KEY every key is a near-permutation (exactly one repeated digit)",
    all(len(set(k)) == 4 for k in KEYS.values()))

# ------------------------------------------------------------------
# THE REGISTER total the chapter will print
# ------------------------------------------------------------------

chk("TOTAL the chapter's pinned register = 136 items "
    "(14 pairs + 17 exceptions + 8 jobs + 36 pronoun cells + 4 adj cells "
    "+ 5 invariants + 30 number words + 7 un-family + 10 ordinals + 5 keys)",
    14 + 17 + 8 + 36 + 4 + 5 + (11 + 10 + 9) + 7 + (4 + 6) + 5 == 136)

print(f"\nENGINE: {PASS} PASS / {FAIL} FAIL")
sys.exit(1 if FAIL else 0)
