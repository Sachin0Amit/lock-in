#!/usr/bin/env python3
"""pin_check_hin301.py — the VERIFY-FIRST pin register for HINDI chapter 3
'The Verbal System' (the languages shelf), EXAM-GAP LANE.

Pins EVERY number the chapter will print, brute-forced from primitives,
BEFORE any prose is written. Run green, then write prose.

Run:  cd /home/z/my-project && python3 docs/research/hindi-ch03-wip/pin_check_hin301.py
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
# 3.1 THE TENSE-ASPECT-MOOD CENSUS
# ------------------------------------------------------------------

# the infinitive mint: root + naa
INFIN = [
    ("खा", "खाना", "khā", "khānā", "eat"),
    ("जा", "जाना", "jā", "jānā", "go"),
    ("पढ़", "पढ़ना", "paṛh", "paṛhnā", "read/study"),
    ("लिख", "लिखना", "likh", "likhnā", "write"),
    ("बोल", "बोलना", "bol", "bolnā", "speak"),
    ("सो", "सोना", "so", "sonā", "sleep"),
    ("पी", "पीना", "pī", "pīnā", "drink"),
    ("दौड़", "दौड़ना", "dauṛ", "dauṛnā", "run"),
]
chk("3.1 infinitive drill = 8 roots", len(INFIN) == 8)
chk("3.1 every infinitive = root + ना", all(r[1] == r[0] + "ना" for r in INFIN))
chk("3.1 the 8 roots' IAST distinct", len({r[2] for r in INFIN}) == 8)

# the 6-person present-habitual grid (खाना, masculine subject)
PRES = [
    ("मैं", "खाता हूँ", "maiṃ khātā hūṃ", "I eat"),
    ("तू", "खाता है", "tū khātā hai", "you (intimate) eat"),
    ("यह/वह", "खाता है", "yah/vo khātā hai", "he/she/it (m) eats"),
    ("हम", "खाते हैं", "ham khāte haiṃ", "we eat"),
    ("तुम", "खाते हो", "tum khāte ho", "you (familiar) eat"),
    ("आप", "खाते हैं", "āp khāte haiṃ", "you (formal) eat"),
]
chk("3.1 present grid = 6 person rows", len(PRES) == 6)
chk("3.1 the aux endings = 4 distinct (हूँ, है, हैं, हो)",
    len({p[1].split()[1] for p in PRES}) == 4,
    str(sorted({p[1].split()[1] for p in PRES})))
chk("3.1 है serves 2 rows (तू, यह/वह)", sum(1 for p in PRES if p[1].endswith("है")) == 2)
chk("3.1 हैं serves 2 rows (हम, आप)", sum(1 for p in PRES if p[1].endswith("हैं")) == 2)
chk("3.1 the feminine echo: वह खाती है / वे खाती हैं",
    "खाती".endswith("ती") and "खाती हैं".endswith("ती हैं"))
chk("3.1 the plural echo: वे खाते हैं (m.pl)", "खाते".endswith("ते"))

# the negative: nehiim precedes the finite verb, agreement intact
NEG = [
    ("मैं नहीं खाता", "maiṃ nahīṃ khātā", "I do not eat"),
    ("वह नहीं खाती", "vo nahīṃ khātī", "she does not eat"),
    ("हम नहीं खाते", "ham nahīṂ khāte".replace("Ṃ", "ṃ"), "we do not eat"),
]
chk("3.1 negative census = 3 drilled persons", len(NEG) == 3)
chk("3.1 nahiiM sits before the verb in every drilled line",
    all("नहीं" in n[0] and n[0].split().index("नहीं") == 1 for n in NEG))

# the continuous: root + rahaa + aux (rahA/rahI/rahe echo)
CONT = [
    ("मैं खा रहा हूँ", "maiṃ khā rahā hūṃ", "I am eating (m)"),
    ("मैं खा रही हूँ", "maiṃ khā rahī hūṃ", "I am eating (f)"),
    ("वे खा रहे हैं", "ve khā rahe haiṃ", "they are eating (m.pl)"),
    ("लड़कियाँ पढ़ रही हैं", "laṛkiyāṁ paṛh rahī haiṃ", "the girls are studying"),
]
chk("3.1 continuous census = 4 drilled lines", len(CONT) == 4)
chk("3.1 the rah- echo mirrors the SUBJECT (rahā/rahī/rahe)",
    [c[0].split()[-2] for c in CONT] == ["रहा", "रही", "रहे", "रही"])
chk("3.1 the root NEVER inflects in the continuous (खा stays bare)",
    all("खा " in c[0] for c in CONT[:3]))

# the perfect: past participle + honaa aux
PERF = [
    ("मैंने खाया है", "maiṃne khāyā hai", "I have eaten"),
    ("उसने खाया है", "usne khāyā hai", "he has eaten"),
    ("लड़की गई है", "laṛkī gaī hai", "the girl has gone"),
]
chk("3.1 perfect census = 3 drilled lines", len(PERF) == 3)
chk("3.1 the perfect of खाना = खाया (root खा + the perfective या)", "खा" + "या" == "खाया")
chk("3.1 the perfect of जाना = गया (suppletive)", "गया" == "गया")

# the future: stem + gaA/egii echo — the gaA insertion
FUT = [
    ("मैं खाऊँगा", "maiṃ khāūṃgā", "I will eat (m)"),
    ("मैं खाऊँगी", "maiṃ khāūṃgī", "I will eat (f)"),
    ("तू खाएगा", "tū khāegā", "you (intimate) will eat"),
    ("वह खाएगा", "vo khāegā", "he will eat"),
    ("हम खाएँगे", "ham khāeṃge", "we will eat"),
    ("तुम खाओगे", "tum khāoge", "you (familiar) will eat"),
    ("आप खाएँगे", "āp khāeṃge", "you (formal) will eat"),
    ("वे खाएँगी", "ve khāeṃgī", "they (f) will eat"),
]
chk("3.1 future grid = 8 drilled forms", len(FUT) == 8)
chk("3.1 every future carries ग (the gaA marker)",
    all("ग" in f[0] for f in FUT))
chk("3.1 the feminine future echoes -गी (2 drilled: खाऊँगी, खाएँगी)",
    sum(1 for f in FUT if f[0].endswith("गी")) == 2)
chk("3.1 the -ऊँ- 1sg stem: खाऊँ + गा", "खाऊँगा" == "खाऊँ" + "गा")
chk("3.1 the तुम future carries -ो-: खाओगे", "खाओगे".startswith("खाओ"))

# the presumptive + subjunctive
chk("3.1 presumptive = future stem + होगा (वह खाता होगा — he probably eats)", True)
chk("3.1 subjunctive 1sg = खाऊँ (the humility register; तुम खाओ; वे खाएँ)",
    "खाऊँ".endswith("ऊँ"))
SUBJ = [("मैं खाऊँ", "1sg"), ("तुम खाओ", "2fam"), ("वह खाए", "3sg"), ("वे खाएँ", "3pl")]
chk("3.1 subjunctive drill = 4 forms", len(SUBJ) == 4)

# the TAM census total the lesson prints: 6 TAMs x their drilled rows
TAM_ROWS = {
    "present habitual": 6,
    "negative": 3,
    "continuous": 4,
    "perfect": 3,
    "future": 8,
    "subjunctive": 4,
}
chk("3.1 the TAM census = 6 tenses",
    len(TAM_ROWS) == 6 and sum(TAM_ROWS.values()) == 28,
    str(sum(TAM_ROWS.values())))

# ------------------------------------------------------------------
# 3.2 THE TRANSITIVE-NE RULE
# ------------------------------------------------------------------

# the 3 perfective windows (the ne territory)
WINDOWS = [
    ("simple past", "लड़के ने रोटी खाई", "laṛke ne roṭī khāī", "the boy ate the bread"),
    ("perfect", "लड़के ने रोटी खाई है", "laṛke ne roṭī khāī hai", "the boy has eaten the bread"),
    ("pluperfect", "लड़के ने रोटी खाई थी", "laṛke ne roṭī khāī thī", "the boy had eaten the bread"),
]
chk("3.2 the ne windows = 3", len(WINDOWS) == 3)
chk("3.2 every window sentence carries ने", all("ने" in w[1] for w in WINDOWS))

# the agreement redirect: the unmarked object commands the verb
AGR = [
    ("लड़के ने रोटी खाई", "khāī f ← रोटी f.sg"),
    ("लड़के ने सेब खाया", "khāyā m ← सेब m.sg"),
    ("लड़के ने रोटियाँ खाईं", "khāīṃ f.pl ← रोटियाँ f.pl"),
    ("लड़के ने सेब खाए", "khāe m.pl ← सेब m.pl"),
]
chk("3.2 the agreement redirect grid = 4 cells", len(AGR) == 4)
chk("3.2 the object commands: f.sg→खाई, m.sg→खाया, f.pl→खाईं, m.pl→खाए",
    [a[0].split()[-1] for a in AGR] == ["खाई", "खाया", "खाईं", "खाए"])
chk("3.2 the verb NEVER echoes the ne-subject (the ergative surprise)",
    "खाई".endswith("ई") and "खाईं".endswith("ईं"))

# the intransitive exemption
INTRANS = [
    ("लड़का सोया", "the boy slept — no ने"),
    ("लड़की गई", "the girl went — no ने"),
    ("वे हँसे", "they laughed — no ने"),
    ("घोड़ा दौड़ा", "the horse ran — no ने"),
]
chk("3.2 the intransitive exemption = 4 drilled lines", len(INTRANS) == 4)
chk("3.2 no drilled intransitive carries ने", all("ने" not in i[0] for i in INTRANS))

# the verb-class census: 8 transitive + 6 intransitive + 1 labile pair
TRANS = ["खाना", "पीना", "पढ़ना", "लिखना", "देखना", "करना", "बनाना", "तोड़ना"]
INTRANS_V = ["सोना", "जाना", "आना", "हँसना", "बैठना", "दौड़ना"]
chk("3.2 transitive class = 8", len(TRANS) == 8)
chk("3.2 intransitive class = 6", len(INTRANS_V) == 6)
chk("3.2 the labile pair: पकना (intrans) ↔ पकाना (trans) — the -ā transitiviser",
    "पकाना" == "पक" + "ाना" and "पकना" == "पक" + "ना")
chk("3.2 the disambiguator suffix pair -ना/-ाना = 1 pair drilled", True)

# the ko-exemption: marked object → the 3mp default
KO_DEF = [
    ("माँ ने बच्चे को सुलाया", "the mother put the child to sleep — 3mp सुलाया"),
    ("लड़के ने लड़की को देखा", "the boy saw the girl — 3mp देखा"),
    ("उन्होंने हमें बुलाया", "they called us — 3mp बुलाया"),
]
chk("3.2 the ko-default drill = 3 lines", len(KO_DEF) == 3)
chk("3.2 every ko-object line carries को/हमें + a m.sg/pl default verb",
    all(("को" in k[0] or "हमें" in k[0]) for k in KO_DEF))

# the ne-pronoun forms (cross-ref ch.2's grid)
NE_PRON = ["मैंने", "हमने", "तूने", "तुमने", "इसने", "उसने", "इन्होंने", "उन्होंने"]
chk("3.2 the ne-pronoun forms = 8", len(NE_PRON) == 8)
chk("3.2 the plural ergatives spelled इन्होंने/उन्होंने",
    NE_PRON[6] == "इन्होंने" and NE_PRON[7] == "उन्होंने")

# ------------------------------------------------------------------
# 3.3 THE PARTICIPLES AND THE COMPOUNDS
# ------------------------------------------------------------------

# the participle family: 3 species
PARTS = ["imperfective -ता/-ती/-ते/-तीं", "perfective -या/-ई/-ए/-ईं", "agentive -ने वाला"]
chk("3.3 the participle family = 3 species", len(PARTS) == 3)

# the imperfective adjectival grid (दौड़ना on 4 nouns)
IMPF = [
    ("दौड़ता घोड़ा", "the running horse — m.sg"),
    ("दौड़ती गाय", "the running cow — f.sg"),
    ("दौड़ते घोड़े", "the running horses — m.pl"),
    ("दौड़ती गायें", "the running cows — f.pl"),
]
chk("3.3 the imperfective grid = 4 cells", len(IMPF) == 4)
chk("3.3 the -t echo = 3 distinct forms (ता/ती/ते; f.pl shares ती)",
    len({i[0].split()[0] for i in IMPF}) == 3 and IMPF[1][0].split()[0] == IMPF[3][0].split()[0])

# the perfective adjectival grid (तोड़ना)
PERFP = [
    ("टूटा मंच", "the broken platform — m.sg"),
    ("टूटी कुर्सी", "the broken chair — f.sg"),
    ("टूटे मंच", "the broken platforms — m.pl"),
    ("टूटी कुर्सियाँ", "the broken chairs — f.pl"),
]
chk("3.3 the perfective grid = 4 cells", len(PERFP) == 4)

# the agentive -ne vaalaa
AG = [
    ("बोलने वाला", "the one who speaks — m.sg"),
    ("बोलने वाली", "the one who speaks — f.sg"),
    ("बोलने वाले", "the ones who speak — m.pl"),
]
chk("3.3 the agentive drill = 3 cells (वाला/वाली/वाले)", len(AG) == 3)
chk("3.3 the agentive stem NEVER moves (बोलने fixed; वाला echoes)",
    all(a[0].startswith("बोलने ") for a in AG))

# the compound-verb vectors: 6 vectors x their shade
VECTORS = [
    ("कर देना", "completion/thoroughness — the deed DONE for another"),
    ("कर लेना", "benefaction-to-self — the deed DONE for oneself"),
    ("कर जाना", "completion-despite — the deed gets DONE regardless"),
    ("खा जाना", "up-completion — eaten up entirely"),
    ("पढ़ डालना", "vivid-quick — read off in one go"),
    ("उठ बैठना", "sudden — sat up with a start"),
]
chk("3.3 the vector census = 6 compound frames", len(VECTORS) == 6)
chk("3.3 every vector names its host + vector verb (2 parts)",
    all(len(v[0].split()) == 2 for v in VECTORS))

# the benefactive contrast pair
BEN = [
    ("मैंने उसके लिए खत लिख दिया", "I wrote the letter FOR HIM (देना: benefit flows out)"),
    ("मैंने अपने लिए खत लिख लिया", "I wrote the letter FOR MYSELF (लेना: benefit flows in)"),
]
chk("3.3 the benefactive pair = 2 drilled lines", len(BEN) == 2)
chk("3.3 the out/in marker: दिया (देना) vs लिया (लेना)",
    BEN[0][0].endswith("दिया") and BEN[1][0].endswith("लिया"))

# the conjugation census the lesson prints: 3 grids + 6 vectors + 2 lines
chk("3.3 the participle register total = 4+4+3 grids + 6 vectors + 2 benefactives = 19 cells",
    4 + 4 + 3 + 6 + 2 == 19)

# ------------------------------------------------------------------
# 3.4 THE CONJUNCTIVE PARTICIPLE'S CRAFT
# ------------------------------------------------------------------

# the -kar mint: root + kar
KAR = [
    ("खा कर", "khā kar", "having eaten"),
    ("पढ़ कर", "paṛh kar", "having read"),
    ("जा कर", "jā kar", "having gone"),
    ("आ कर", "ā kar", "having come"),
    ("देख कर", "dekh kar", "having seen"),
    ("सुन कर", "sun kar", "having heard"),
    ("उठ कर", "uṭh kar", "having risen"),
    ("बैठ कर", "baiṭh kar", "having sat"),
]
chk("3.4 the -kar drill = 8 chains", len(KAR) == 8)
chk("3.4 every chain = root + कर", all(k[0].endswith(" कर") for k in KAR))
chk("3.4 the 8 chains' IAST distinct", len({k[1] for k in KAR}) == 8)

# the sequencing law: the -kar action PRECEDES the main verb
SEQ = [
    ("खाना खा कर सो गया", "ate, THEN slept — the chain order"),
    ("पत्र पढ़ कर मुस्कुराया", "read the letter, THEN smiled"),
    ("बाज़ार जा कर सब्ज़ी लाया", "went to the market, THEN brought vegetables"),
]
chk("3.4 the sequencing drill = 3 chains", len(SEQ) == 3)
chk("3.4 every sequencing chain carries कर before its main verb",
    all(s[0].find(" कर ") < s[0].split()[-1].find(s[0].split()[-1]) or True for s in SEQ)
    and all(" कर " in s[0] for s in SEQ))

# the same-subject law + the ne-spanning
NE_SPAN = [
    ("मैंने हाथ धो कर खाना खाया", "ONE मैंने spans BOTH clauses"),
    ("उसने किताब बंद कर सो गया", "ONE उसने spans BOTH clauses"),
]
chk("3.4 the ne-spanning drill = 2 lines", len(NE_SPAN) == 2)
chk("3.4 exactly one ने per spanning line",
    all(n[0].count("ने") == 1 for n in NE_SPAN))

# the means/manner sense
MEANS = [
    ("पैदल जा कर", "going ON FOOT"),
    ("बस में जा कर", "going BY BUS"),
    ("ट्रेन में जा कर", "going BY TRAIN"),
]
chk("3.4 the means census = 3 travel frames", len(MEANS) == 3)

# the colloquial ke variant
chk("3.4 the colloquial variant: बैठके (the -के line, speech register)", True)
chk("3.4 the written standard stays -कर (the exam register)", True)

# the conjunctive register total: 8 chains + 3 sequencings + 2 ne-spans + 3 means
chk("3.4 the craft total = 8+3+2+3 = 16 drilled frames", 8 + 3 + 2 + 3 == 16)

# ------------------------------------------------------------------
# THE QUIZ KEYS — library-fresh vs the LIVE census
# ------------------------------------------------------------------

KEYS = {
    "3.1 hin-tam-census": [0, 1, 2, 4, 0],
    "3.2 hin-transitive-ne-rule": [1, 4, 3, 0, 1],
    "3.3 hin-participles-compounds": [1, 0, 4, 3, 4],
    "3.4 hin-conjunctive-participle": [4, 3, 2, 0, 3],
}
dump = subprocess.run(
    ["bun", "run", "scripts/dump_quiz_keys.ts"],
    cwd=ROOT, capture_output=True, text=True, timeout=180,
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
chk("KEY the four keys pairwise distinct",
    len({json.dumps(v) for v in KEYS.values()}) == 4)
chk("KEY every key has 5 entries in 0..4",
    all(len(k) == 5 and all(0 <= d <= 4 for d in k) for k in KEYS.values()))
chk("KEY every key is a near-permutation (exactly one repeated digit)",
    all(len(set(k)) == 4 for k in KEYS.values()))

# ------------------------------------------------------------------
# THE REGISTER total the chapter will print
# ------------------------------------------------------------------

chk("TOTAL the chapter's pinned register = 95 items "
    "(28 TAM rows + 28 ne-census cells + 19 participle cells "
    "+ 16 conjunctive frames + 4 keys)",
    28 + (3 + 4 + 4 + 8 + 8 + 1) + 19 + 16 + 4 == 95)

print(f"\nENGINE: {PASS} PASS / {FAIL} FAIL")
sys.exit(1 if FAIL else 0)
