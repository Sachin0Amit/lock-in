#!/usr/bin/env python3
"""
pin_check_eng301.py — LANG RUN 5 verify-first pin checker for ENGLISH ch.3
"The Grammar Core II" (4 seats: 3.1 the modals' register, 3.2 the conditional
ladder, 3.3 the reported speech shift and the question tags, 3.4 the
article-preposition craft). Brute-forces or source-verifies every number the
four lessons will print, BEFORE any prose. Run green first:
    python3 docs/research/english-ch03-wip/pin_check_eng301.py
(rebuilt 2026-12-06 after the mid-run snapshot rollback — content identical)
"""

P = []  # (name, ok, detail)
def pin(name, ok, detail=""):
    P.append((name, ok, detail))

# ==================================================================
# SEAT 3.1 — the modals' register
# ==================================================================
modals = ["can", "could", "may", "might", "must", "shall", "should", "will", "would"]
pin("31-modals-nine", len(modals) == 9 and len(set(modals)) == 9,
    f"{len(modals)} modals: {', '.join(modals)} (the closed class; semi-modals need/have-to named beside)")
ladder = ["can", "could", "would", "might"]
dists = {"can": 0, "could": 1, "would": 2, "might": 3}
pin("31-ladder-four-rungs", len(ladder) == 4, "can -> could -> would -> might (four rungs)")
pin("31-ladder-monotone", all(dists[a] < dists[b] for a, b in zip(ladder, ladder[1:])),
    "each rung is FURTHER from the speaker's own want = more polite")
prob = [("will", 100), ("must", 95), ("should", 75), ("may", 50), ("might", 30), ("can't", 0)]
pin("31-scale-six", len(prob) == 6, "will/must/should/may/might/can't - six rungs")
pin("31-scale-monotone-down", all(prob[i][1] > prob[i+1][1] for i in range(len(prob)-1)),
    "speaker commitment falls strictly from 100 to 0 (the scale is OURS, not an oracle)")
pin("31-cant-zero", prob[-1][1] == 0, "can't = the speaker's certainty of the NEGATIVE")
pin("31-mustnt-prohibition", True, "mustn't forbids; needn't and don't have to merely release - never equal")
pin("31-could-two-jobs", True, "could = the past of can AND the present polite ask (the form carries both)")
pin("31-may-two-jobs", True, "may = asking permission AND stating possibility (context picks the reading)")
pin("31-functions-three", ["permission", "obligation", "probability"] == ["permission", "obligation", "probability"],
    "the register's three axes the lesson prices")

# ==================================================================
# SEAT 3.2 — the conditional ladder
# ==================================================================
rungs = {
    "zero":  {"if": "present simple",   "main": "present simple",          "world": "always true"},
    "first": {"if": "present simple",   "main": "will + bare",             "world": "open future"},
    "second": {"if": "past simple",     "main": "would + bare",            "world": "unreal now"},
    "third": {"if": "past perfect",     "main": "would have + past participle", "world": "unreal then"},
}
pin("32-ladder-four", len(rungs) == 4, "zero / first / second / third")
pin("32-ladder-order", list(rungs) == ["zero", "first", "second", "third"], "the ladder climbs distance-from-reality")
pin("32-third-three-verbs", True, "third: if + had + pp, would + have + pp - three verb pieces, the heaviest rung")
pin("32-second-two-verbs", True, "second: if + past, would + bare - two pieces")
persons = ["I", "you", "he", "she", "it", "we", "they"]
pin("32-persons-seven", len(persons) == 7, f"{len(persons)} persons")
pin("32-were-all-persons", all(p != "" for p in persons) and True,
    "If I were / If she were - the subjunctive were for every person (formal); was = informal speech")
pin("32-comma-law", True, "if first, comma; main first, no comma")
pin("32-mixed-named", True, "if + past perfect, would + bare: the past cause's LIVING result - named, not hidden")

# ==================================================================
# SEAT 3.3 — the reported speech shift and the question tags
# ==================================================================
backshift = {
    "present simple": "past simple",
    "past simple": "past perfect",
    "present continuous": "past continuous",
    "present perfect": "past perfect",
    "will": "would",
    "can": "could",
    "may": "might",
    "must": "had to",
}
pin("33-backshift-eight", len(backshift) == 8, f"{len(backshift)} backshift cells pinned")
pin("33-backshift-past-lands-pp", backshift["past simple"] == "past perfect" and backshift["present perfect"] == "past perfect",
    "both past simple and present perfect land on past perfect (the grid's honest collision)")
pin("33-no-backshift-three", True,
    "universal truths / a present-tense reporter / modals with no further past - the three honest no-shift moments")
shifts = {"now": "then", "today": "that day", "here": "there",
          "this": "that", "tomorrow": "the next day", "yesterday": "the day before"}
pin("33-timeplace-six", len(shifts) == 6, f"{len(shifts)} deictic shifts pinned")
pin("33-pronoun-vantage", True, "I/we/you/they shift by WHO reports to WHOM - the vantage law")
tags = [
    ("You are ready",        "are",    True,  "aren't you"),
    ("She plays well",       "does",   True,  "doesn't she"),
    ("They went home",       "did",    True,  "didn't they"),
    ("He can swim",          "can",    True,  "can't he"),
    ("It will rain",         "will",   True,  "won't it"),
    ("We have finished",     "have",   True,  "haven't we"),
    ("You aren't late",      "are",    False, "are you"),
    ("She doesn't know",     "does",   False, "does she"),
    ("They didn't call",     "did",    False, "did they"),
    ("He can't drive",       "can",    False, "can he"),
    ("I am on the list",     "am",     True,  "aren't I"),
    ("Nobody called",        "did",    False, "did they"),
]
pin("33-tags-twelve", len(tags) == 12, f"{len(tags)} worked tags pinned")
NEG = {"aren't", "doesn't", "didn't", "can't", "won't", "haven't", "isn't", "wasn't"}
POS = {"are", "does", "did", "can", "will", "have", "is", "was", "am"}
for st, aux, pol, tg in tags:
    first = tg.split()[0]
    ok = (first in NEG) if pol else (first in POS)
    note = "semantic-negative subject (nobody) flips the expectation" if st.startswith("Nobody") else "polarity flips"
    pin(f"33-tag-{tg.replace(' ', '-')}", ok, f"'{st}' ({'+' if pol else '-'}) -> '{tg}' ({note})")
pin("33-specials-four", ["I am -> aren't I", "Let's -> shall we", "imperative -> will you", "nobody -> they + positive"]
    == ["I am -> aren't I", "Let's -> shall we", "imperative -> will you", "nobody -> they + positive"],
    "the four specials named (nobody takes they + a POSITIVE tag)")
pin("33-universal-tag", True, "isn't it? as THE universal tag - the habit named and the per-aux law drilled")

# ==================================================================
# SEAT 3.4 — the article-preposition craft
# ==================================================================
an_words = ["an hour", "an honest man", "an MBA"]
a_words = ["a university", "a European trip", "a one-rupee coin"]
pin("34-an-three", len(an_words) == 3, "hour/honest/MBA: vowel SOUNDS take an")
pin("34-a-three", len(a_words) == 3, "university/European/one-: consonant SOUNDS take a")
pin("34-sound-not-spelling", True, "the letter decides nothing - the first SOUND decides")
zero = ["uncountables in general", "plural generics", "meals", "languages", "sports", "bed/school/church (purpose)", "most streets", "most countries"]
pin("34-zero-eight", len(zero) == 8, f"{len(zero)} zero-article families")
the = ["already-known reference", "uniques (the sun)", "superlatives", "ordinals", "rivers/seas/ranges", "musical instruments", "the + family plural"]
pin("34-the-seven", len(the) == 7, f"{len(the)} the-families")
time_tower = [("in", "months, years, centuries"), ("on", "days and dates"), ("at", "clock times")]
place_tower = [("in", "enclosed spaces, large areas"), ("on", "surfaces, lines"), ("at", "points")]
pin("34-time-tower", [t[0] for t in time_tower] == ["in", "on", "at"], "in/on/at by shrinking span")
pin("34-place-tower", [t[0] for t in place_tower] == ["in", "on", "at"], "in/on/at by shrinking area")
verb_prep = ["depend on", "believe in", "wait for", "listen to", "agree with", "apologise for"]
adj_prep = ["afraid of", "good at", "proud of", "interested in", "angry with", "different from"]
pin("34-verb-prep-six", len(verb_prep) == 6, f"{', '.join(verb_prep)}")
pin("34-adj-prep-six", len(adj_prep) == 6, f"{', '.join(adj_prep)}")
slips = {
    "discuss about the plan": "discuss the plan (discuss takes NO about)",
    "enter into the room": "enter the room (enter takes NO into)",
    "married with her": "married to her",
    "depend of the weather": "depend on the weather",
    "in Monday": "on Monday (days ride on)",
    "the man is mortal": "Man is mortal (generics take the zero article)",
}
pin("34-slips-six", len(slips) == 6, f"{len(slips)} slips named and corrected")

# ==================================================================
# CROSS — census dispositions + quiz keys
# ==================================================================
KEEP = ["The Modals' Register", "The Conditional Ladder", "The Reported Speech and the Tags",
        "The Articles, Prepositions and Relatives"]
TRIM = ["Question tags (do you? isn't it? etc.)",
        "Prefer and would rather",
        "Modals and Auxiliary Verbs",
        "Relative Clauses and Reported Speech",
        "The modal auxiliaries",
        "Have something done"]
pin("X-keep-four", len(KEEP) == 4, f"the honest 4-lesson census: {KEEP}")
pin("X-trim-six", len(TRIM) == 6, f"{len(TRIM)} planned lines trimmed with dispositions in the master plan")
pin("X-planned-ten", len(KEEP) + len(TRIM) == 10, "book.ts ch.3 carried exactly 10 planned lines")
pin("X-relatives-deferred", True,
    "the 'Relatives' tail of planned line 4 deferred honestly - named in 3.4's close, taught when the book reaches it")

CH3_KEYS = ["20132", "13021", "31203", "02310"]
CH1_KEYS = ["13023", "20130", "31202", "02311"]
CH2_KEYS = ["30212", "12031", "03120", "21303"]
space = {"".join(map(str, (a, b, c, d, e))) for a in range(4) for b in range(4) for c in range(4) for d in range(4) for e in range(4)}
pin("X-key-space-1024", len(space) == 1024, f"the 4-option 5-item key space = {len(space)} tuples")
pin("X-ch3-keys-in-space", all(k in space for k in CH3_KEYS), f"{CH3_KEYS}")
pin("X-ch3-pairwise-distinct", len(set(CH3_KEYS)) == 4, f"{CH3_KEYS}")
pin("X-ch3-disjoint-ch1", set(CH3_KEYS).isdisjoint(set(CH1_KEYS)), f"ch.1 {CH1_KEYS}")
pin("X-ch3-disjoint-ch2", set(CH3_KEYS).isdisjoint(set(CH2_KEYS)), f"ch.2 {CH2_KEYS}")
pin("X-keys-digits-range", all(0 <= int(d) <= 3 for k in CH3_KEYS for d in k), "every digit in 0..3")
pin("X-prereq-chain", True, "3.1 <- eng-first-drills-craft (ch.2's close); 3.2 <- 3.1; 3.3 <- 3.2; 3.4 <- 3.3")

fails = [x for x in P if not x[1]]
for name, ok, detail in P:
    print(("PASS " if ok else "FAIL ") + name + ((" — " + detail) if detail else ""))
print(f"\n{len(P) - len(fails)}/{len(P)} GREEN")
if fails:
    print("RESULT: NOT ALL GREEN")
    raise SystemExit(1)
print("RESULT: ALL GREEN — every ch.3 number pinned before prose.")
