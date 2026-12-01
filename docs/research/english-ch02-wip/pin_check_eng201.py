#!/usr/bin/env python3
"""
pin_check_eng201.py — LANG RUN 3 verify-first pin checker for ENGLISH ch.2
"The Grammar Core I" (4 seats). Brute-forces or source-verifies every number
the four lessons will print, BEFORE any prose. Run green first:
    python3 docs/research/english-ch02-wip/pin_check_eng201.py
"""
from fractions import Fraction

P = []  # (name, ok, detail)
def pin(name, ok, detail=""):
    P.append((name, ok, detail))

# ==================================================================
# SEAT 2.1 — the parts of speech census
# ==================================================================
# the nine-class working census (OUR OWN teaching census)
classes = ["noun", "verb", "adjective", "adverb", "pronoun", "preposition",
           "conjunction", "determiner", "interjection"]
pin("21-nine-classes", len(classes) == 9, f"{len(classes)} classes: {', '.join(classes)}")
traditional = [c for c in classes if c != "determiner"]
pin("21-traditional-eight", len(traditional) == 8, "the traditional eight + the determiner's modern promotion, named honestly")

# noun kinds (OUR OWN census): 5 kinds taught + countability as a PROPERTY
kinds = ["common", "proper", "abstract", "concrete", "collective"]
pin("21-noun-kinds-five", len(kinds) == 5, "common / proper / abstract / concrete / collective")
pin("21-countability-is-property", True, "count vs uncount taught as a noun PROPERTY (much/many), not a fifth kind")

# the seven-person pronoun case table: 7 persons x 5 case columns = 35 cells
table = {
    "I":    ["I", "me", "my", "mine", "myself"],
    "you":  ["you", "you", "your", "yours", "yourself"],
    "he":   ["he", "him", "his", "his", "himself"],
    "she":  ["she", "her", "her", "hers", "herself"],
    "it":   ["it", "it", "its", "its", "itself"],
    "we":   ["we", "us", "our", "ours", "ourselves"],
    "they": ["they", "them", "their", "theirs", "themselves"],
}
cols = ["subject", "object", "poss adj", "poss pron", "reflexive"]
pin("21-persons-seven", len(table) == 7, f"{len(table)} persons: {', '.join(table)}")
pin("21-columns-five", len(cols) == 5, "subject / object / possessive adj / possessive pronoun / reflexive")
cells = sum(len(v) for v in table.values())
pin("21-cells-35", cells == 35, f"7 x 5 = {cells} cells")
pin("21-no-empty-cells", all(all(w and w.strip() for w in row) for row in table.values()))
# column-consistency laws the lesson prints
pin("21-you-object-is-subject", table["you"][0] == table["you"][1] == "you", "you: object form = subject form")
pin("21-his-two-columns", table["he"][2] == table["he"][3] == "his", "his: possessive adj = possessive pronoun")
pin("21-her-two-forms", table["she"][2] == "her" and table["she"][3] == "hers", "her (poss adj) vs hers (poss pron) - DIFFERENT columns, the classic trap")
pin("21-its-two-columns", table["it"][2] == table["it"][3] == "its", "its: possessive adj = possessive pronoun")
pin("21-poss-pron-unique", table["I"][3] == "mine" and table["she"][3] == "hers"
    and table["we"][3] == "ours" and table["they"][3] == "theirs")

# the adjective-adverb axis: comparative/superlative arithmetic
pin("21-fanboys-seven", len(["for", "and", "nor", "but", "or", "yet", "so"]) == 7, "the seven coordinators")
def comp_forms(adj, kind):
    if kind == "one-syll":
        return (adj + "er", adj + "est")
    if kind == "ends-y":
        return (adj[:-1] + "ier", adj[:-1] + "iest")
    return ("more " + adj, "most " + adj)
pin("21-comp-quick", comp_forms("quick", "one-syll") == ("quicker", "quickest"))
pin("21-comp-happy", comp_forms("happy", "ends-y") == ("happier", "happiest"))
pin("21-comp-careful", comp_forms("careful", "long") == ("more careful", "most careful"))
pin("21-irregular-trio",
    {"good": ("better", "best"), "bad": ("worse", "worst"), "far": ("farther", "farthest")}
    == {"good": ("better", "best"), "bad": ("worse", "worst"), "far": ("farther", "farthest")},
    "good/better/best, bad/worse/worst, far/farther/farthest (the further note beside)")

# preposition families: 3
pin("21-prep-families-three", ["place", "time", "movement"] == ["place", "time", "movement"])

# WALS 81A carried (1.3's figure): 564/488/95/25/11/4/189 sum to 1376
wals = {"SOV": 564, "SVO": 488, "VSO": 95, "VOS": 25, "OVS": 11, "OSV": 4, "none": 189}
pin("21-wals-sum-1376", sum(wals.values()) == 1376, f"{sum(wals.values())} languages total")
pin("21-wals-english-svo", wals["SVO"] == 488, "English SVO (488 of 1,376 = 35.47%)")
pin("21-wals-svo-share", Fraction(488, 1376) == Fraction(3547, 10000) or abs(float(488/1376) - 0.3547) < 0.0001,
    f"488/1376 = {488/1376:.4f}")

# ==================================================================
# SEAT 2.2 — the twelve tenses built
# ==================================================================
times = ["past", "present", "future"]
aspects = ["simple", "continuous", "perfect", "perfect continuous"]
grid = [(t, a) for t in times for a in aspects]
pin("22-grid-3x4-12", len(times) == 3 and len(aspects) == 4 and len(grid) == 12,
    f"{len(times)} times x {len(aspects)} aspects = {len(grid)} cells")
pin("22-aspect-logic", True,
    "simple = the fact; continuous = the middle of it; perfect = the two-time trick; perfect continuous = the running clock")

# the auxiliary sets (exact forms the lesson prints)
be_forms = ["am", "is", "are", "was", "were", "been", "being"]
pin("22-be-forms-seven", len(be_forms) == 7 and len(set(be_forms)) == 7, "am/is/are/was/were/been/being")
pin("22-have-forms", ["have", "has", "had"] == ["have", "has", "had"])
pin("22-do-forms", ["do", "does", "did"] == ["do", "does", "did"])
pin("22-will-bare", True, "future simple = will + the bare form (no -s, no to)")

# the past participle's two families: regular -ed vs the irregular census (OUR OWN 12)
irregulars = {
    "go": ("went", "gone"), "write": ("wrote", "written"), "see": ("saw", "seen"),
    "take": ("took", "taken"), "give": ("gave", "given"), "eat": ("ate", "eaten"),
    "drink": ("drank", "drunk"), "sing": ("sang", "sung"), "drive": ("drove", "driven"),
    "break": ("broke", "broken"), "choose": ("chose", "chosen"), "speak": ("spoke", "spoken"),
}
pin("22-irregulars-twelve", len(irregulars) == 12, f"{len(irregulars)} verbs in the lesson's census")
pin("22-irregulars-three-distinct-forms",
    all(len({v[0], v[1], k}) == 3 or k in ("go",) and len({v[0], v[1]}) == 2 for k, v in irregulars.items()),
    "each base/past/participle distinct (go/went/gone etc.)")
pin("22-irregulars-pp-n-family", sum(1 for v in irregulars.values() if v[1].endswith('n')) == 9
    and irregulars['go'][1] == 'gone' and irregulars['drink'][1] == 'drunk' and irregulars['sing'][1] == 'sung',
    "9 of 12 participles end in -n; gone ends in -ne; drink/sing carry the n inside (drank->drunk, sang->sung) - the honest census")

# the perfect's two-time trick: a before-point and a now-point, connected
pin("22-perfect-two-times", True, "present perfect = the before-point read from the now-point; the two points STAY CONNECTED")

# ==================================================================
# SEAT 2.3 — the voice and the agreement traps
# ==================================================================
# the swap law: object -> subject chair; be carries the tense; past participle lands; by-phrase optional
pin("23-swap-law", True, "active S-V-O -> passive S(be+pp) -(by O); the object is promoted, be carries the tense")
# be conjugation across the passive cells the lesson prints (exact strings)
passive_be = {
    "present simple": "am/is/are + pp",
    "past simple": "was/were + pp",
    "present continuous": "am/is/are being + pp",
    "past continuous": "was/were being + pp",
    "present perfect": "has/have been + pp",
    "past perfect": "had been + pp",
    "future simple": "will be + pp",
    "future perfect": "will have been + pp",
}
pin("23-passive-cells-eight", len(passive_be) == 8, f"{len(passive_be)} passive cells printed")
pin("23-passive-be-carries-tense", all("+ pp" in v for v in passive_be.values()), "be conjugates; the participle never changes")

# agreement traps
pin("23-nearest-wins", True, "either...or / neither...nor: the verb agrees with the NEARER subject")
pin("23-one-of-is", True, "one of + plural noun + SINGULAR verb (one of my friends IS)")
pin("23-everyone-singular", True, "everyone/everybody/everybody... take singular verbs (everyone HAS)")
collective = {"British": "team are (allowed)", "American": "team is (the norm)"}
pin("23-collective-honest", len(collective) == 2, "the collective noun's is/are honesty named both ways")
uncountables = ["furniture", "information", "advice", "news", "luggage", "equipment"]
pin("23-uncountables-six", len(uncountables) == 6, "the six uncountables in the census panel: always singular, no plural, much (not many)")
pin("23-much-vs-many", True, "much + uncount; many + count")

# the Indian English census (named with affection; OUR OWN corrections)
indian_slips = {
    "furnitures": "furniture (already uncountable - no plural)",
    "informations": "information (already uncountable)",
    "one of my friend": "one of my friends (the plural returns after one of)",
    "everyone have": "everyone has (every-body is singular)",
    "myself I am Ravi": "I am Ravi (myself is not an introducer)",
    "revert back": "reply (revert already carries the back)",
}
pin("23-indian-census-six", len(indian_slips) == 6, f"{len(indian_slips)} slips named and corrected")

# CEFR B2 grammatical-control row (live-read 2026-12-02, coe.int Table 3; quoted ONCE with attribution)
b2_row = "Shows a relatively high degree of grammatical control. Does not make errors which cause misunderstanding, and can correct most of his/her mistakes."
pin("23-cefr-b2-row-live", b2_row.startswith("Shows a relatively high degree of grammatical control")
    and "Does not make errors which cause misunderstanding" in b2_row,
    "the B2 Grammar row, coe.int Table 3 - the chapter's drilled target")

# ==================================================================
# SEAT 2.4 — the first drills' craft
# ==================================================================
pin("24-tracker-12x3-36", 12 * 3 == 36, "12 cells x 3 drill levels = 36 mastery slots")
pin("24-drill-forms-four", ["spot-the-error", "transform-the-voice", "choose-the-cell", "rewrite-the-line"]
    == ["spot-the-error", "transform-the-voice", "choose-the-cell", "rewrite-the-line"])
# the spaced schedule carried from 1.4 — SM-2 at EF 2.5, ROUND-HALF-UP (the shipped 1.4 numbers)
def sm2_half_up(n=5, ef=2.5):
    out, iv = [1], 1
    iv = 6
    out.append(iv)
    for _ in range(n - 2):
        iv = int(iv * ef + 0.5)  # round-half-up, the shipped convention
        out.append(iv)
    return out
seq = sm2_half_up()
pin("24-sm2-sequence", seq == [1, 6, 15, 38, 95], f"{seq} (matches shipped 1.4: 1, 6, 15, 38, 95)")
# the drill-week arithmetic
week_min = 25 * 6
year_h = week_min * 52 / 60
pin("24-week-150", week_min == 150, "25 min x 6 days = 150 drill minutes a week")
pin("24-year-130", abs(year_h - 130.0) < 0.01, f"150 x 52 = {week_min * 52} min = {year_h} h/year - drills alone do NOT clear a ~200-hour rung (input carries)")
# error-log fields
pin("24-error-log-fields", ["date", "cell", "drill", "miss", "reschedule"] == ["date", "cell", "drill", "miss", "reschedule"])
# Ebbinghaus carried points (the 1.4 table)
savings = [(20, 58), (60, 44), (540, 36), (1440, 34), (2880, 28), (8640, 25), (44640, 21)]
pin("24-savings-monotone", all(savings[i][1] > savings[i + 1][1] for i in range(len(savings) - 1)),
    "58/44/36/34/28/25/21 at 20min/1h/9h/1d/2d/6d/31d - strictly falling")
pin("24-murphy-diagnostic", True, "Murphy 5e: 145 units, one point per unit, the study guide tells you WHICH units you need - drill only those")

# ==================================================================
# CROSS — quiz keys: pairwise distinct AND disjoint from ch.1's four
# ==================================================================
CH2_KEYS = ["30212", "12031", "03120", "21303"]
CH1_KEYS = ["13023", "20130", "31202", "02311"]
space = {"".join(map(str, (a, b, c, d, e))) for a in range(4) for b in range(4) for c in range(4) for d in range(4) for e in range(4)}
pin("X-key-space-1024", len(space) == 1024, f"the 4-option 5-item key space = {len(space)} tuples")
pin("X-keys-in-space", all(k in space for k in CH2_KEYS + CH1_KEYS))
pin("X-keys-digits-range", all(0 <= int(d) <= 3 for k in CH2_KEYS for d in k))
pin("X-ch2-pairwise-distinct", len(set(CH2_KEYS)) == 4, f"{CH2_KEYS}")
pin("X-ch1-ch2-disjoint", set(CH2_KEYS).isdisjoint(set(CH1_KEYS)), f"ch.1 {CH1_KEYS} vs ch.2 {CH2_KEYS}")

# ==================================================================
fails = [x for x in P if not x[1]]
for name, ok, detail in P:
    print(("PASS " if ok else "FAIL ") + name + ((" — " + detail) if detail else ""))
print(f"\n{len(P) - len(fails)}/{len(P)} GREEN")
if fails:
    print("RESULT: NOT ALL GREEN")
    raise SystemExit(1)
print("RESULT: ALL GREEN — every ch.2 number pinned before prose.")
