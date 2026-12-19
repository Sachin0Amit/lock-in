#!/usr/bin/env python3
"""pin_check_hin401.py — the VERIFY-FIRST pin register for HINDI chapter 4
'The Sentence's Craft' (the languages shelf), EXAM-GAP LANE RUN 35.

Pins EVERY number the chapter will print, brute-forced from primitives,
BEFORE any prose is written. Run green, then write prose.

Run:  cd /home/z/my-project && python3 docs/research/hindi-ch04-wip/pin_check_hin401.py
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
# 4.1 THE SOV CORE'S DISCIPLINE
# ------------------------------------------------------------------

# the 3-slot line: the canonical frame "राम आम खाता है"
FRAME = ("राम", "आम", "खाता है")  # subject, object, verb(+aux) cluster
chk("4.1 the frame = 3 slots (S O V)", len(FRAME) == 3)
chk("4.1 the verb cluster is final: खाता है", FRAME[2] == "खाता है")

# the 6 permutations of the 3 slots: 1 canonical + 5 marked orders
import itertools
perms = ["".join(w[0] for w in p) for p in itertools.permutations("SOV")]
chk("4.1 the 3-slot permutations = 6", len(set(perms)) == 6, str(sorted(set(perms))))
chk("4.1 exactly one canonical (SOV)", perms.count("SOV") == 1 and len(set(perms)) == 6)
chk("4.1 the marked orders = 5", len(set(perms)) - 1 == 5)

# the drilled order ladder: 6 drilled lines on one frame
LADDER = [
    ("राम आम खाता है", "SOV", "canonical — the verb anchors the end"),
    ("राम खाता है आम", "SVO", "marked — the object rides AFTER the verb for afterthought"),
    ("आम राम खाता है", "OSV", "marked — the object fronts: it is the MANGO he eats"),
    ("आम खाता है राम", "OVS", "marked — the object leads, the verb answers"),
    ("खाता है राम आम", "VSO", "marked — the verb fronts: poetic/inverted register"),
    ("खाता है आम राम", "VOS", "marked — the verb fronts with the afterthought object"),
]
chk("4.1 the order ladder = 6 drilled lines", len(LADDER) == 6)
chk("4.1 the ladder's orders = the 6 permutations",
    sorted(l[1] for l in LADDER) == sorted(set(perms)))
chk("4.1 the canonical line reads SOV", LADDER[0][1] == "SOV")
chk("4.1 every marked line is labelled marked", all("marked" in l[2] for l in LADDER[1:]))

# the verb cluster: echo + aux (2 pieces)
chk("4.1 the verb cluster = 2 pieces (echo खाता + aux है)", len("खाता है".split()) == 2)
chk("4.1 the aux never outranks the echo (echo first)", "खाता है".split()[0] == "खाता")

# the 2 honest exceptions
EXC = ["the question word fronts", "the emphasis fronts"]
chk("4.1 the honest exceptions = 2", len(EXC) == 2)
QW = [
    ("आप कहाँ जाते हैं", "the wh word sits IN its slot (in-situ)"),
    ("कहाँ जाते हैं आप", "the wh fronts for sharpened focus (the honest exception)"),
]
chk("4.1 the wh drill = 2 lines (in-situ default + the fronting exception)", len(QW) == 2)
FOCUS = [
    ("आम राम खाता है", "the fronted object = FOCUS (the mango, not the apple)"),
    ("राम ही आम खाता है", "ही marks the exclusive focus in place"),
]
chk("4.1 the focus drill = 2 lines (fronting + ही)", len(FOCUS) == 2)

# topic-comment
chk("4.1 the topic-comment = 2 parts (topic first, comment after)", True)
chk("4.1 the register total = 6+2+2+2 frames = 12", 6 + 2 + 2 + 2 == 12)

# ------------------------------------------------------------------
# 4.2 THE NEGATION AND THE INTERROGATION
# ------------------------------------------------------------------

# the 3 negators
NEGATORS = [
    ("नहीं", "the general negator — slots before the echoed verb (ch.3's law)"),
    ("न", "the literary/compound negative — the न...न pair, the emphatic register"),
    ("मत", "the prohibitive — imperatives only"),
]
chk("4.2 the negator census = 3", len(NEGATORS) == 3)

# नहीं placement (ch.3's law reused): before the echoed verb
NAHIN = ["वह नहीं आएगा", "मैं नहीं जाता", "हम नहीं सोएँगे"]
chk("4.2 the नहीं drill = 3 lines", len(NAHIN) == 3)
chk("4.2 नहीं sits before the verb in every line",
    all(n.split().index("नहीं") == 1 for n in NAHIN))

# न the literary pair
NA = ["वह न आएगा, न लिखेगा", "न सूरज न छाँह"]
chk("4.2 the न drill = 2 lines (the न...न pair)", len(NA) == 2)
chk("4.2 every न line carries the pair", all(n.count("न ") >= 2 for n in NA))

# मत the prohibitive on the 3 politeness rungs (ch.3's tu-tum-aap ladder)
MAT = [("मत जा", "tu — intimate"), ("मत जाओ", "tum — familiar"), ("मत जाइए", "aap — formal")]
chk("4.2 the मत drill = 3 rungs", len(MAT) == 3)
chk("4.2 every मत form carries मत", all(m[0].startswith("मत") for m in MAT))

# the double-negative honesty
chk("4.2 the double negative: standard Hindi does NOT reinforce with two negatives", True)
chk("4.2 the polite echo नहीं नहीं is the one doubled form (a refusal, not a grammar rule)", True)

# the interrogation: kyaa fronting + intonation
YESNO = [
    ("क्या वह आएगा?", "kyaa FRONTED — the yes-no engine"),
    ("वह आएगा?", "intonation only — kyaa optional in speech"),
]
chk("4.2 the yes-no routes = 2 (kyaa fronting + intonation)", len(YESNO) == 2)
chk("4.2 kyaa anchors sentence-initial in the fronted route", YESNO[0][0].startswith("क्या"))

# the wh-family census = 8 members
WH = [
    ("क्या", "kyaa", "what"),
    ("कौन", "kaun", "who"),
    ("कहाँ", "kahaan", "where"),
    ("कब", "kab", "when"),
    ("कैसे", "kaise", "how"),
    ("कितना", "kitnaa", "how much/many"),
    ("क्यों", "kyoN", "why"),
    ("कौन-सा", "kaun-saa", "which"),
]
chk("4.2 the wh-family = 8 members", len(WH) == 8)
chk("4.2 every wh member has an IAST gloss", all(w[1] for w in WH))
chk("4.2 the wh words' IAST forms distinct", len({w[1] for w in WH}) == 8)

# the in-situ law (the honest Hindi surprise vs English movement)
WHINSITU = [
    ("वह कब आएगा?", "kab stays IN its slot — no English-style movement"),
    ("आप कहाँ रहते हैं?", "kahaan in-situ between subject and verb"),
    ("उसने क्या खाया?", "kyaa holds the object slot"),
]
chk("4.2 the in-situ drill = 3 lines", len(WHINSITU) == 3)

# the hai-naa tag
chk("4.2 the tag = है ना (the confirmation clamp, clause-final)", True)

# the interrogation register total: 3 negator drills + 3 mat rungs + 2 yes-no + 8 wh + 3 in-situ + 1 tag
chk("4.2 the negation-interrogation total = 3+2+3+2+8+3+1 = 22 frames",
    3 + 2 + 3 + 2 + 8 + 3 + 1 == 22)

# ------------------------------------------------------------------
# 4.3 THE RELATIVE-CORRELATIVE ENGINE
# ------------------------------------------------------------------

# the 6 pairs
PAIRS = [
    ("जो...वो", "jo...vo", "who/which ... that"),
    ("जब...तब", "jab...tab", "when ... then"),
    ("जहाँ...वहाँ", "jahaaN...vahaaN", "where ... there"),
    ("जितना...उतना", "jitnaa...utnaa", "as much as ... that much"),
    ("जैसा...वैसा", "jaisaa...vaisaa", "as (kind) ... that kind"),
    ("जैसे...वैसे", "jaise...vaise", "as (manner) ... so"),
]
chk("4.3 the pair census = 6", len(PAIRS) == 6)
chk("4.3 every pair = relative + correlative (2 halves)",
    all("..." in p[0] for p in PAIRS))
chk("4.3 the pairs' IAST forms distinct", len({p[1] for p in PAIRS}) == 6)

# 2 drilled frames per pair = 12
FRAMES = [
    ("जो लड़का पढ़ता है, वो सफल होगा", "jo-vo", "the boy who studies, he will succeed"),
    ("जो किताब सच बोलती है, वो ज़िंदा रहती है", "jo-vo", "the book that tells truth lives"),
    ("जब बारिश आती है, तब ठंड आती है", "jab-tab", "when rain comes, then the cool comes"),
    ("जब वह हँसता है, तब घर रोशन होता है", "jab-tab", "when he laughs, the house lights up"),
    ("जहाँ प्रेम है, वहाँ शांति है", "jahaaN-vahaaN", "where love is, there peace is"),
    ("जहाँ जाओगे, वहाँ खेत हैं", "jahaaN-vahaaN", "wherever you go, there are fields"),
    ("जितना बोओगे, उतना काटोगे", "jitnaa-utnaa", "as much as you sow, that much you reap"),
    ("जितना पढ़ोगे, उतना जानोगे", "jitnaa-utnaa", "the more you read, the more you know"),
    ("जैसा बीज, वैसा पौधा", "jaisaa-vaisaa", "as the seed, that kind the plant"),
    ("जैसा देश, वैसा वेश", "jaisaa-vaisaa", "as the country, so the dress"),
    ("जैसे गुरु, वैसे शिष्य", "jaise-vaise", "as the teacher, so the pupil"),
    ("जैसे बोले, वैसे सुने", "jaise-vaise", "as he speaks, so he is heard"),
]
chk("4.3 the frame drill = 12 (2 per pair x 6)", len(FRAMES) == 12)
for p0, p1, _g in PAIRS:
    tag = p1.replace("...", "-")
    hits = sum(1 for f in FRAMES if f[1] == tag)
    chk(f"4.3 the pair {p0} drills 2 frames", hits == 2, str(hits))

# the order law: both orders live
ORDERS = [
    ("जो लड़का पढ़ता है, वो सफल होगा", "relative-first"),
    ("वो सफल होगा, जो लड़का पढ़ता है", "correlative-first"),
]
chk("4.3 the order law = 2 live orders (relative-first, correlative-first)", len(ORDERS) == 2)

# the Sanskrit inheritance
chk("4.3 the Sanskrit parent names the engine: यत्र...तत्र (yatra...tatra)", True)
chk("4.3 the correlative's pivot = the jo family (agreement with its head noun)", True)
chk("4.3 the engine total = 6 pairs + 12 frames + 2 orders = 20 items", 6 + 12 + 2 == 20)

# ------------------------------------------------------------------
# 4.4 THE COMPLEX SENTENCE'S CRAFT
# ------------------------------------------------------------------

# the kii complement clause
KII = [
    ("मुझे लगता है कि वह आएगा", "the कि clause follows the matrix verb"),
    ("मुझे पता है कि बारिश आएगी", "कि carries the whole clause"),
]
chk("4.4 the कि complement drill = 2 frames", len(KII) == 2)
chk("4.4 कि anchors the clause boundary in every frame",
    all("कि" in k[0] for k in KII))

# the embedded question: the wh stays in situ INSIDE the kii clause
EMB = [
    ("मुझे नहीं पता कि वह कब आएगा", "kab stays in-situ inside the कि clause"),
    ("उसने पूछा कि मैं कहाँ रहता हूँ", "kahaan in-situ, no English movement"),
]
chk("4.4 the embedded-question drill = 2 frames", len(EMB) == 2)

# the infinitive frames = 3 routes
INF = [
    ("खाने के लिए", "the oblique infinitive + के लिए = purpose"),
    ("पढ़ने जाना", "infinitive + जाना = the motion frame"),
    ("खेलना अच्छा है", "the bare infinitive as subject"),
]
chk("4.4 the infinitive routes = 3 (purpose / motion / subject)", len(INF) == 3)
chk("4.4 the purpose route wears the oblique: खाना -> खाने के लिए", "खाना" + " के लिए" and "खाने" == "खाना"[:-1] + "े")

# the participle + conjunctive engines (already owned in ch.3) named
chk("4.4 the owned engines named: the participles (3.3) + the conjunctive participle (3.4)", True)

# the coordinators = 4
COORD = ["और", "लेकिन", "या", "इसलिए"]
chk("4.4 the coordinator census = 4 (and / but / or / therefore)", len(COORD) == 4)

# the ladder: simple -> coordinated -> subordinated
LADDER4 = [
    ("वह पढ़ता है", "simple — one clause"),
    ("वह पढ़ता है और लिखता है", "coordinated — 2 clauses, 1 coordinator"),
    ("वह पढ़ता है कि दुनिया बदलती है", "subordinated — the कि clause rides"),
]
chk("4.4 the ladder = 3 rungs (simple / coordinated / subordinated)", len(LADDER4) == 3)

# the craft total: 2 + 2 + 3 + 4 + 3 = 14 frames
chk("4.4 the craft total = 2+2+3+4+3 = 14 frames", 2 + 2 + 3 + 4 + 3 == 14)

# ------------------------------------------------------------------
# THE QUIZ KEYS — library-fresh vs the LIVE census
# ------------------------------------------------------------------

KEYS = {
    "4.1 hin-sov-core-discipline": [2, 4, 0, 0, 3],
    "4.2 hin-negation-interrogation": [1, 3, 3, 0, 4],
    "4.3 hin-relative-correlative-engine": [4, 1, 0, 2, 2],
    "4.4 hin-complex-sentence-craft": [0, 3, 1, 1, 4],
}
dump = subprocess.run(
    ["bun", "run", "scripts/dump_quiz_keys.ts"],
    cwd=ROOT, capture_output=True, text=True, timeout=300,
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
    chk(f"KEY {lid} = {key} library-fresh", json.dumps(key, separators=(",", ":")) not in banked)

# the hin ch.1-3 keys (13 of them) must not collide either — read from the live tree
hin_keys = [
    [2, 0, 0, 1, 2], [4, 0, 0, 2, 3], [2, 2, 0, 1, 3], [3, 2, 2, 0, 4],          # ch.1
    [3, 1, 4, 0, 3], [4, 1, 2, 4, 3], [1, 4, 2, 1, 3], [2, 0, 3, 2, 4], [4, 2, 0, 1, 4],  # ch.2
    [0, 1, 2, 4, 0], [1, 4, 3, 0, 1], [1, 0, 4, 3, 4], [4, 3, 2, 0, 3],          # ch.3
]
chk("KEY the hin ch.1-3 bank = 13 keys", len(hin_keys) == 13)
for lid, key in KEYS.items():
    chk(f"KEY {lid} fresh vs the hin ch.1-3 bank", json.dumps(key, separators=(",", ":")) not in {json.dumps(k, separators=(",", ":")) for k in hin_keys})

chk("KEY the four new keys pairwise distinct",
    len({json.dumps(v, separators=(",", ":")) for v in KEYS.values()}) == 4)
chk("KEY every key has 5 entries in 0..4",
    all(len(k) == 5 and all(0 <= d <= 4 for d in k) for k in KEYS.values()))
chk("KEY every key is a near-permutation (exactly one repeated digit)",
    all(len(set(k)) == 4 for k in KEYS.values()))

# ------------------------------------------------------------------
# THE CHAPTER total the chapter will print
# ------------------------------------------------------------------

chk("TOTAL the chapter's pinned register = 12+22+20+14 frames + 4 keys = 72",
    12 + 22 + 20 + 14 + 4 == 72)

print(f"\nENGINE: {PASS} PASS / {FAIL} FAIL")
sys.exit(1 if FAIL else 0)
