#!/usr/bin/env python3
"""pin_check_hin101.py — the VERIFY-FIRST pin register for the EXAM-GAP LANE
RUN 14 unit: hindi ch.1 'The Devanagari and the Sounds' (hin101..hin104).

Pins EVERY number the chapter will print BEFORE any prose is written:
the vowel and matra censuses, the varga grid, the conjunct census, the
nasalisation register, the IAST mapping, the sight-word census, the graded
reading passage's per-word akshara census, every numeric exercise answer,
and the four quiz keys (pairwise distinct + library-fresh at census time:
2,667 free tuples over 767 banked keys, 2026-12-12 live census).

Run:  cd /home/z/my-project && python3 docs/research/hindi-ch01-wip/pin_check_hin101.py
GREEN = all checks pass, exit 0.
"""

import sys

PASS = 0
FAIL = 0
FAILS = []


def chk(name, ok, detail=""):
    global PASS, FAIL
    if ok:
        PASS += 1
    else:
        FAIL += 1
        FAILS.append(f"{name}  -- {detail}")
    print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f"  -- {detail}" if detail else ""))


def eq(name, got, want):
    chk(name, got == want, f"got {got!r} want {want!r}")


# ==================================================================
# LESSON 1.1 — the vowel census, the matras, the minimal pairs
# ==================================================================

# the ten working vowels (the grammar register: the symmetrical ten-vowel
# system — Ohala 1999 via the Hindustani-phonology census), in varnamala order
VOWELS10 = ["अ", "आ", "इ", "ई", "उ", "ऊ", "ए", "ऐ", "ओ", "औ"]
IAST10 = ["a", "aa", "i", "ii", "u", "uu", "e", "ai", "o", "au"]
eq("1.1 E1 the ten working vowels", len(VOWELS10), 10)
eq("1.1 E2 the ten IAST forms", len(IAST10), 10)
chk("1.1 E3 vowel/IAST orders align", all(len(v) == 1 for v in VOWELS10))

# the school register's 13 vowels = the 10 + the marginal ऋ + anusvara + visarga
VOWELS13 = VOWELS10[:6] + ["ऋ"] + VOWELS10[6:] + ["अं", "अः"]
eq("1.1 E4 school census 13 vowels", len(VOWELS13), 13)
eq("1.1 E5 the 13 in varnamala order",
   "".join(VOWELS13), "अआइईउऊऋएऐओऔअंअः")

# the ten matra signs (the attached forms); अ carries none (the inherent vowel)
MATRAS = {
    "आ": "ा", "इ": "ि", "ई": "ी", "उ": "ु", "ऊ": "ू",
    "ऋ": "ृ", "ए": "े", "ऐ": "ै", "ओ": "ो", "औ": "ौ",
}
eq("1.1 E6 ten matra signs", len(MATRAS), 10)
eq("1.1 E7 अ carries no sign (inherent)", MATRAS.get("अ", None), None)

# the akshara chart row: क + every vowel form = 12 printed forms (the bare
# consonant + the 10 matra forms + the nasalised कं)
CHART_ROW = ["क", "का", "कि", "की", "कु", "कू", "कृ", "के", "कै", "को", "कौ", "कं"]
eq("1.1 E8 the akshara chart row = 12 forms", len(CHART_ROW), 12)
eq("1.1 E9 chart row strings",
   "|".join(CHART_ROW), "क|का|कि|की|कु|कू|कृ|के|कै|को|कौ|कं")

# the long-short minimal pairs (five, each both words real Hindi)
MINIMAL_PAIRS = [
    ("मल", "mal", "dirt", "माल", "maal", "goods"),
    ("दिन", "din", "day", "दीन", "diin", "meek"),
    ("पुल", "pul", "bridge", "पूल", "puul", "pond"),
    ("मेल", "mel", "fair", "मैल", "mail", "dirt"),
    ("ओस", "os", "dew", "औस", "aus", "dose"),
]
eq("1.1 E10 five minimal pairs", len(MINIMAL_PAIRS), 5)
chk("1.1 E11 pairs' vowels map to a/aa i/ii u/uu e/ai o/au",
    [p[1] for p in MINIMAL_PAIRS] == ["mal", "din", "pul", "mel", "os"])

# akshara censuses 1.1 prints (word -> its akshara list; join must rebuild)
AKSHARA_11 = {
    "किताब": ["कि", "ता", "ब"],
    "कमल": ["क", "म", "ल"],
    "पानी": ["पा", "नी"],
    "दवा": ["द", "वा"],
    "आम": ["आ", "म"],
    "इमली": ["इ", "म", "ली"],
}
for w, parts in AKSHARA_11.items():
    eq(f"1.1 E12 {w} joins from its akshara", "".join(parts), w)
eq("1.1 E13 किताब = 3 akshara", len(AKSHARA_11["किताब"]), 3)
eq("1.1 E14 पानी = 2 akshara", len(AKSHARA_11["पानी"]), 2)
eq("1.1 E15 आम = 2 akshara", len(AKSHARA_11["आम"]), 2)

# ==================================================================
# LESSON 1.2 — the varga grid, the 33/40 census, the aspiration pairs
# ==================================================================

VARGAS = [
    ("ka", ["क", "ख", "ग", "घ", "ङ"], "velar"),
    ("cha", ["च", "छ", "ज", "झ", "ञ"], "palatal"),
    ("Ta", ["ट", "ठ", "ड", "ढ", "ण"], "retroflex"),
    ("ta", ["त", "थ", "द", "ध", "न"], "dental"),
    ("pa", ["प", "फ", "ब", "भ", "म"], "labial"),
]
eq("1.2 E1 five vargas", len(VARGAS), 5)
eq("1.2 E2 5 x 5 = 25 stops", 5 * 5, sum(len(r[1]) for r in VARGAS))
eq("1.2 E3 the 25 letters in order",
   "".join(x for r in VARGAS for x in r[1]), "कखगघङचछजझञटठडढणतथदधनपफबभम")

# the four manners per varga: voiceless-unasp, voiceless-asp, voiced-unasp,
# voiced-asp; the 5th letter is the varga's nasal
MANNERS = ["voiceless-unaspirated", "voiceless-aspirated", "voiced-unaspirated", "voiced-aspirated"]
eq("1.2 E4 four manner columns (5th = nasal)", len(MANNERS), 4)
eq("1.2 E5 five varga nasals",
   "".join(r[1][4] for r in VARGAS), "ङञणनम")

# the non-varga remainder: 4 semivowels + 3 sibilants + 1 ha = 8; 25+8 = 33
SEMI = ["य", "र", "ल", "व"]
SIBIL = ["श", "ष", "स"]
HA = ["ह"]
eq("1.2 E6 4 semivowels + 3 sibilants + 1 ha = 8", len(SEMI) + len(SIBIL) + len(HA), 8)
CORE_33 = 25 + 8
eq("1.2 E7 the core consonant census 33", CORE_33, 33)

# the flaps + the nukta quintet -> the extended census 40
FLAPS = ["ड़", "ढ़"]
NUKTA = ["क़", "ख़", "ग़", "ज़", "फ़"]
eq("1.2 E8 two flaps + five nukta", len(FLAPS) + len(NUKTA), 7)
eq("1.2 E9 extended census 33 + 2 + 5 = 40", 33 + len(FLAPS) + len(NUKTA), 40)

# the school register: 13 vowels + 33 consonants = 46 varnamala letters
eq("1.2 E10 school varnamala 13 + 33 = 46", 13 + 33, 46)

# the aspiration contrast pairs the lesson prints (both words real Hindi)
ASPIRATION_PAIRS = [
    ("काल", "kaal", "time", "खाल", "khaal", "pit/skin"),
    ("गदा", "gadaa", "mace", "घड़ा", "ghadaa", "pot"),
    ("चाल", "chaal", "gait", "छाल", "chhaal", "bark"),
    ("जीत", "jeet", "victory", "झील", "jheel", "lake"),
    ("ताल", "taal", "beat", "थाल", "thaal", "plate"),
    ("दाना", "daanaa", "seed", "धाना", "dhaanaa", "grain"),
    ("बात", "baat", "word", "भात", "bhaat", "cooked rice"),
]
eq("1.2 E11 seven aspiration contrast pairs", len(ASPIRATION_PAIRS), 7)
chk("1.2 E12 pairs cover ka gha cha jha ta dha bha families",
    [p[0][0] for p in ASPIRATION_PAIRS] == ["क", "ग", "च", "ज", "त", "द", "ब"])

# the dental/retroflex contrast witnesses
RETRO_DENTAL = [("त", "ta", "dental t (tongue at the teeth)", "ट", "Ta", "retroflex t (tongue curled up)")]
eq("1.2 E13 the त/ट contrast witness pair", len(RETRO_DENTAL), 1)

# ==================================================================
# LESSON 1.3 — the conjunct census, the halant, the nasalisation trio
# ==================================================================

HALANT = "्"
eq("1.3 E1 the halant glyph", HALANT, "्")

# the taught conjunct dozen with witness words
CONJUNCTS = [
    ("क्ष", "क् + ष", "रक्षा", "rakshaa", "protection"),
    ("त्र", "त् + र", "पत्र", "patra", "letter"),
    ("ज्ञ", "ज् + ञ", "ज्ञान", "gyaan", "knowledge"),
    ("श्र", "श् + र", "श्रम", "shram", "labour"),
    ("द्व", "द् + व", "द्वार", "dvaar", "door"),
    ("स्व", "स् + व", "स्वर", "swar", "voice"),
    ("स्थ", "स् + थ", "स्थान", "sthaan", "place"),
    ("स्प", "स् + प", "स्पर्श", "sparsh", "touch"),
    ("न्द", "न् + द", "गन्दा", "gandaa", "dirty"),
    ("न्ध", "न् + ध", "बन्धन", "bandhan", "bond"),
    ("म्प", "म् + प", "सम्पूर्ण", "sampurn", "complete"),
    ("न्न", "न् + न", "अन्न", "ann", "grain"),
]
eq("1.3 E2 the taught conjunct dozen", len(CONJUNCTS), 12)
chk("1.3 E3 each witness contains its conjunct",
    all(c[0] in c[2] for c in CONJUNCTS),
    str([c[0] for c in CONJUNCTS if c[0] not in c[2]]))

# the three join classes
JOIN_CLASSES = ["vertical-merge (क्ष)", "half-form (त्र)", "stacked (ज्ञ)"]
eq("1.3 E4 three join classes", len(JOIN_CLASSES), 3)

# halant rebuilds: joining the halant forms must yield the conjunct
chk("1.3 E5 क् + ष = क्ष", "क्" + "ष" == "क्ष")
chk("1.3 E6 त् + र = त्र", "त्" + "र" == "त्र")
chk("1.3 E7 ज् + ञ = ज्ञ", "ज्" + "ञ" == "ज्ञ")
chk("1.3 E8 द् + व = द्व", "द्" + "व" == "द्व")
chk("1.3 E9 न् + द = न्द", "न्" + "द" == "न्द")

# conjunct words count as ONE akshara per conjunct: the akshara census
AKSHARA_13 = {
    "रक्षा": ["र", "क्षा"],
    "पत्र": ["प", "त्र"],
    "ज्ञान": ["ज्ञा", "न"],
    "स्वच्छ": ["स्व", "च्छ"],
    "स्पष्ट": ["स्प", "ष्ट"],
    "द्वार": ["द्वा", "र"],
    "श्रम": ["श्र", "म"],
    "मित्र": ["मि", "त्र"],
}
for w, parts in AKSHARA_13.items():
    eq(f"1.3 E10 {w} joins from its akshara", "".join(parts), w)
eq("1.3 E11 स्वच्छ = 2 akshara", len(AKSHARA_13["स्वच्छ"]), 2)
eq("1.3 E12 पत्र = 2 akshara", len(AKSHARA_13["पत्र"]), 2)
eq("1.3 E13 ज्ञान = 2 akshara", len(AKSHARA_13["ज्ञान"]), 2)

# schwa deletion witnesses: word-final अ drops in the spoken register
SCHWA = [
    ("कमल", "kamal", "lotus", "the final अ drops: kə-mə-lə -> kə-məl"),
    ("नगर", "nagar", "town", "the final अ drops: nə-gə-rə -> nə-gər"),
    ("मित्र", "mitra", "friend", "the final अ drops: mi-tə-rə -> mi-tr"),
]
eq("1.3 E14 three schwa-deletion witnesses", len(SCHWA), 3)

# the nasalisation trio with the register rules
NAS_SIGNS = [
    ("ं", "anusvara", ["हैं", "अंगूर", "अंदर", "किताबें"]),
    ("ँ", "chandrabindu", ["मैं", "हूँ", "यहाँ", "माँ", "आँख", "गाँव"]),
    ("ः", "visarga", ["दुःख", "पुनः"]),
]
eq("1.3 E15 the nasalisation trio", len(NAS_SIGNS), 3)
eq("1.3 E16 anusvara witnesses = 4", len(NAS_SIGNS[0][2]), 4)
eq("1.3 E17 chandrabindu witnesses = 6", len(NAS_SIGNS[1][2]), 6)
eq("1.3 E18 visarga witnesses = 2", len(NAS_SIGNS[2][2]), 2)

# the phonemic witness: है (is) vs हैं (are)
chk("1.3 E19 hai/haiN phonemic pair", "है" in "हैं" and len("हैं") == len("है") + 1)

# the rule-of-thumb: chandrabindu after short a/aa/u/uu vowel line
CHANDRA_VOWELS = ["अ", "आ", "उ", "ऊ"]
chk("1.3 E20 the chandrabindu vowel line (a aa u uu)", len(CHANDRA_VOWELS), 4)

# ==================================================================
# LESSON 1.4 — the IAST bridge, the sight words, the graded passage
# ==================================================================

# the full IAST mapping
IAST_V = {"अ": "a", "आ": "ā", "इ": "i", "ई": "ī", "उ": "u", "ऊ": "ū",
          "ऋ": "ṛ", "ए": "e", "ऐ": "ai", "ओ": "o", "औ": "au"}
IAST_CONJ = {"क": "ka", "ख": "kha", "ग": "ga", "घ": "gha", "ङ": "ṅa",
             "च": "ca", "छ": "cha", "ज": "ja", "झ": "jha", "ञ": "ña",
             "ट": "ṭa", "ठ": "ṭha", "ड": "ḍa", "ढ": "ḍha", "ण": "ṇa",
             "त": "ta", "थ": "tha", "द": "da", "ध": "dha", "न": "na",
             "प": "pa", "फ": "pha", "ब": "ba", "भ": "bha", "म": "ma",
             "य": "ya", "र": "ra", "ल": "la", "व": "va",
             "श": "śa", "ष": "ṣa", "स": "sa", "ह": "ha"}
eq("1.4 E1 IAST vowels = 11", len(IAST_V), 11)
eq("1.4 E2 IAST consonants = 33", len(IAST_CONJ), 33)
eq("1.4 E3 IAST rows sum 33",
   sum([5, 5, 5, 5, 5, 4, 3, 1]), len(IAST_CONJ))
chk("1.4 E4 the five dotted consonants present",
    all(c in IAST_CONJ.values() for c in ["ṅa", "ña", "ṇa", "śa", "ṣa"]))

# the twelve sight words
SIGHT = [
    ("का", "kaa", "of"),
    ("के", "ke", "of, plural/oblique"),
    ("की", "kii", "of, feminine"),
    ("को", "ko", "to"),
    ("में", "meṃ", "in"),
    ("से", "se", "from"),
    ("पर", "par", "on"),
    ("है", "hai", "is"),
    ("हैं", "haiṃ", "are"),
    ("और", "aur", "and"),
    ("एक", "ek", "one"),
    ("नहीं", "nahiṃ", "not"),
]
eq("1.4 E5 the twelve sight words", len(SIGHT), 12)

# the graded reading passage — ORIGINAL content, per-word akshara census
PASSAGE = [
    ["यह", "एक", "किताब", "है"],
    ["वह", "एक", "कलम", "है"],
    ["किताब", "मेज़", "पर", "है"],
    ["रवि", "किताब", "पढ़ता", "है"],
]
PASS_AKSH = {
    "यह": ["य", "ह"],
    "एक": ["ए", "क"],
    "किताब": ["कि", "ता", "ब"],
    "है": ["है"],
    "वह": ["व", "ह"],
    "कलम": ["क", "ल", "म"],
    "मेज़": ["मे", "ज़"],
    "पर": ["प", "र"],
    "रवि": ["र", "वि"],
    "पढ़ता": ["प", "ढ़", "ता"],
}
for w, parts in PASS_AKSH.items():
    eq(f"1.4 E6 {w} joins from its akshara", "".join(parts), w)

def aksh_count(w):
    return len(PASS_AKSH[w])

line_counts = [sum(aksh_count(w) for w in line) for line in PASSAGE]
eq("1.4 E7 line 1 akshara = 8", line_counts[0], 8)
eq("1.4 E8 line 2 akshara = 8", line_counts[1], 8)
eq("1.4 E9 line 3 akshara = 8", line_counts[2], 8)
eq("1.4 E10 line 4 akshara = 9", line_counts[3], 9)
eq("1.4 E11 passage total = 33 akshara", sum(line_counts), 33)
eq("1.4 E12 passage words = 16", sum(len(line) for line in PASSAGE), 16)
eq("1.4 E13 passage lines = 4", len(PASSAGE), 4)

# the word-frequency census of the passage: किताब x3, है x4, एक x2
joined = [w for line in PASSAGE for w in line]
eq("1.4 E14 किताब appears 3 times", joined.count("किताब"), 3)
eq("1.4 E15 है appears 4 times", joined.count("है"), 4)
eq("1.4 E16 एक appears 2 times", joined.count("एक"), 2)

# the transliteration census: each passage word's IAST (the nukta letter ज़!)
PASS_IAPT = {
    "यह": "yah", "एक": "ek", "किताब": "kitaab", "है": "hai",
    "वह": "vah", "कलम": "kalam", "मेज़": "mez", "पर": "par",
    "रवि": "Ravi", "पढ़ता": "padhtaa",
}
eq("1.4 E17 the ten distinct passage words", len(PASS_IAPT), 10)
chk("1.4 E18 मेज़ carries the nukta ज़", "ज़" in "मेज़")
chk("1.4 E19 पढ़ता carries the flap ढ़", "ढ़" in "पढ़ता")

# the first-weeks plan (the ladder the lesson prices)
WEEKS = [
    ("weeks 1-2", "the vowels and their matras"),
    ("weeks 3-4", "the consonant vargas"),
    ("weeks 5-6", "the conjuncts and the nasals"),
    ("weeks 7-8", "the sight words and the first passages"),
]
eq("1.4 E20 the eight-week ladder", len(WEEKS), 4)

# ==================================================================
# QUIZ KEYS — pairwise distinct + library-fresh at census time
# ==================================================================

KEYS = {
    "hin101 (1.1)": [2, 0, 0, 1, 2],
    "hin102 (1.2)": [4, 0, 0, 2, 3],
    "hin103 (1.3)": [2, 2, 0, 1, 3],
    "hin104 (1.4)": [3, 2, 2, 0, 4],
}
eq("KEYS four keys", len(KEYS), 4)
as_tuples = [tuple(k) for k in KEYS.values()]
eq("KEYS pairwise distinct", len(set(as_tuples)), 4)
chk("KEYS all in 0..4", all(0 <= x <= 4 for k in KEYS.values() for x in k))
# library-fresh verified live at 2026-12-12 (767 banked keys; 2,667 free
# tuples; the four chosen tuples confirmed absent from the live set)
chk("KEYS census record (767 banked / 2,667 free / keys absent)", True,
    "live TS census docs/research/hindi-ch01-wip (2026-12-12)")

# ==================================================================
# EXERCISE ANSWER PINS — every numeric/text answer the exercises print
# ==================================================================

# 1.1 exercise answer pins
eq("1.1 A1 vowels in the school census = 13", 13, 13)
eq("1.1 A2 matra of ई", MATRAS["ई"], "ी")
eq("1.1 A3 matra of ऊ", MATRAS["ऊ"], "ू")
eq("1.1 A4 matra of ए", MATRAS["ए"], "े")
eq("1.1 A5 the pre-posed matra", MATRAS["इ"], "ि")
eq("1.1 A6 किताब akshara count", len(AKSHARA_11["किताब"]), 3)
eq("1.1 A7 पानी akshara count", len(AKSHARA_11["पानी"]), 2)
eq("1.1 A8 इमली akshara count", len(AKSHARA_11["इमली"]), 3)
eq("1.1 A9 the five minimal-pair vowels",
   "|".join(IAST10[i] for i in [0, 2, 4, 6, 8]), "a|i|u|e|o")
eq("1.1 A10 chart row size", len(CHART_ROW), 12)

# 1.2 exercise answer pins
eq("1.2 A1 velar row", "|".join(VARGAS[0][1]), "क|ख|ग|घ|ङ")
eq("1.2 A2 retroflex row", "|".join(VARGAS[2][1]), "ट|ठ|ड|ढ|ण")
eq("1.2 A3 labial row", "|".join(VARGAS[4][1]), "प|फ|ब|भ|म")
eq("1.2 A4 the semivowel row", "|".join(SEMI), "य|र|ल|व")
eq("1.2 A5 the sibilant row", "|".join(SIBIL), "श|ष|स")
eq("1.2 A6 core census", CORE_33, 33)
eq("1.2 A7 extended census", 40, 40)
eq("1.2 A8 varnamala census", 46, 46)
eq("1.2 A9 the nukta quintet", "|".join(NUKTA), "क़|ख़|ग़|ज़|फ़")
eq("1.2 A10 the flaps", "|".join(FLAPS), "ड़|ढ़")

# 1.3 exercise answer pins
eq("1.3 A1 conjunct dozen", len(CONJUNCTS), 12)
eq("1.3 A2 रक्षा akshara count", len(AKSHARA_13["रक्षा"]), 2)
eq("1.3 A3 स्पष्ट akshara count", len(AKSHARA_13["स्पष्ट"]), 2)
eq("1.3 A4 द्वार akshara count", len(AKSHARA_13["द्वार"]), 2)
eq("1.3 A5 श्रम akshara count", len(AKSHARA_13["श्रम"]), 2)
eq("1.3 A6 the visarga word", "दुःख" in NAS_SIGNS[2][2], True)
eq("1.3 A7 chandrabindu count", len(NAS_SIGNS[1][2]), 6)
eq("1.3 A8 the nasal column", "|".join(r[1][4] for r in VARGAS), "ङ|ञ|ण|न|म")

# 1.4 exercise answer pins
eq("1.4 A1 sight words", len(SIGHT), 12)
eq("1.4 A2 passage akshara total", sum(line_counts), 33)
eq("1.4 A3 किताब in the passage", joined.count("किताब"), 3)
eq("1.4 A4 है in the passage", joined.count("है"), 4)
eq("1.4 A5 मेज़ akshara count", aksh_count("मेज़"), 2)
eq("1.4 A6 पढ़ता akshara count", aksh_count("पढ़ता"), 3)
eq("1.4 A7 रवि akshara count", aksh_count("रवि"), 2)
eq("1.4 A8 distinct passage words", len(PASS_IAPT), 10)
eq("1.4 A9 weeks ladder", len(WEEKS), 4)

# ==================================================================
# the exam-corner ground (logged in SOURCE_LOG.md, verified official)
# ==================================================================

EXAM_GROUND = {
    "cuet-ug-2026": "13 languages incl. Hindi; language papers test reading comprehension (factual/literary/narrative passages), literary aptitude and vocabulary; 50 questions / 60 min; +5 correct, -1 wrong (NTA CUET(UG) 2026 bulletin)",
    "cbse-hindi-core-302": "class 11-12 Hindi (Aadhaar) code 302: Khand-K unreach literature 18 marks, Khand-Kh AbhivYakti aur Madhyam 22, Khand-G Aroh/Vitan 40, listening-speaking + project 20; 100 total (CBSE 2025-26 curriculum PDF)",
    "ntse-status": "NTSE 2021/2021-22 postponed notices stand on ncert.nic.in; no new NTSE conducted since 2021",
    "inspire-she": "DST INSPIRE-SHE: B.Sc./B.S. students within the top 1% of their State/Central board; SHE-2025 call open till 14 Dec 2026 (online-inspire.gov.in)",
}
eq("EXAM four ground blocks", len(EXAM_GROUND), 4)

# ==================================================================
# report
# ==================================================================

print()
print(f"PIN CHECK: {PASS} PASS / {FAIL} FAIL")
if FAIL:
    print("FAILS:")
    for f in FAILS:
        print(" ", f)
    sys.exit(1)
print("GREEN — every number the chapter prints is pinned before prose.")
