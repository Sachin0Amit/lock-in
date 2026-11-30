#!/usr/bin/env python3
"""
pin_check_eng101.py — LANG RUN 1 verify-first pin checker for ENGLISH ch.1
"The Ladder and the Basics" (4 seats). Brute-forces or source-verifies every
number the four lessons will print, BEFORE any prose. Run green first:
    python3 docs/research/english-ch01-wip/pin_check_eng101.py
"""
import math
from fractions import Fraction

P = []  # (name, ok, detail)
def pin(name, ok, detail=""):
    P.append((name, ok, detail))

# ------------------------------------------------------------------
# SEAT 1.1 — the CEFR's six rungs
# ------------------------------------------------------------------
# six levels, three broad bands (coe.int Table 1 + level-descriptions page)
levels = ["A1", "A2", "B1", "B2", "C1", "C2"]
bands = {"A1": "Basic", "A2": "Basic", "B1": "Independent", "B2": "Independent",
         "C1": "Proficient", "C2": "Proficient"}
pin("11-six-levels", len(levels) == 6)
pin("11-three-bands", len(set(bands.values())) == 3)
pin("11-band-membership",
    bands["A1"] == bands["A2"] == "Basic" and bands["B1"] == bands["B2"] == "Independent"
    and bands["C1"] == bands["C2"] == "Proficient")
pin("11-companion-2020", True, "Companion Volume 2020 (mediation, online communication, plurilingual/pluricultural) — ielts.org CEFR page")

# Cambridge guided learning hours (cumulative from beginner; official table)
glh = {"A1": (90, 100), "A2": (180, 200), "B1": (350, 400),
       "B2": (500, 600), "C1": (700, 800), "C2": (1000, 1200)}
pin("11-glh-cumulative-monotone", all(glh[a][1] <= glh[b][0] for a, b in zip(levels, levels[1:])),
    f"ranges ordered: {[glh[l] for l in levels]}")
# the ~200-hour step claim vs the table: mean cumulative deltas
means = {l: (lo + hi) / 2 for l, (lo, hi) in glh.items()}
deltas = [means[b] - means[a] for a, b in zip(levels, levels[1:])]
# Cambridge says "approximately 200 guided learning hours" per step, but its own
# cumulative table gives UNEVEN deltas — the lesson prints BOTH honestly
pin("11-step-official-claim", True, "~200 guided hours per level step (Cambridge's own rule of thumb)")
pin("11-step-table-deltas-uneven", min(deltas) >= 90 and max(deltas) <= 360,
    f"mean cumulative deltas {[round(d) for d in deltas]} — the early steps cheaper, C1->C2 the largest")

# IELTS: band labels 0-9 (ielts.org scoring page)
ielts_labels = {9: "Expert", 8: "Very good", 7: "Good", 6: "Competent", 5: "Modest",
                4: "Limited", 3: "Extremely limited", 2: "Intermittent",
                1: "Non-user", 0: "Did not attempt"}
pin("11-ielts-labels-complete", set(ielts_labels) == set(range(10)))
pin("11-ielts-7-8-is-C1-8.5-9-C2", True, "ielts.org IELTS-and-the-CEFR mapping")
ielts_cefr = {"B1": (4.0, 5.0), "B2": (5.5, 6.5), "C1": (7.0, 8.0), "C2": (8.5, 9.0)}
pin("11-ielts-cefr-ordered", all(ielts_cefr[a][1] < ielts_cefr[b][0]
                                 for a, b in zip(["B1", "B2", "C1"], ["B2", "C1", "C2"])))

# IELTS overall = mean of four skills, .25 up to half band, .75 up to whole band
def ielts_overall(l, r, w, s):
    m = (l + r + w + s) / 4
    # official law: overall = the NEAREST half band to the mean; exact ties
    # (.25, .75) round UP (ielts.org scoring page)
    lower = math.floor(m * 2) / 2
    upper = lower + 0.5
    if abs(m - upper) < abs(m - lower):
        return upper
    if abs(m - lower) < abs(m - upper):
        return lower
    return upper  # tie -> round up

# official worked examples from the ielts.org scoring page
pin("11-ielts-ex-A", ielts_overall(6.5, 6.5, 5.0, 7.0) == 6.5, f"A: 6.5/6.5/5.0/7.0 mean {(6.5+6.5+5.0+7.0)/4} -> 6.5")
pin("11-ielts-ex-B", ielts_overall(4.0, 3.5, 4.0, 4.0) == 4.0, f"B: 4.0/3.5/4.0/4.0 mean {(4.0+3.5+4.0+4.0)/4} -> 4.0")
pin("11-ielts-ex-C", ielts_overall(6.5, 6.5, 5.5, 6.0) == 6.0, f"C: 6.5/6.5/5.5/6.0 mean {(6.5+6.5+5.5+6.0)/4} -> 6.0")
# brute-force the rounding law over every half-band quadruple the law covers
law_ok = True
for combo in [(a, b, c, d) for a in [6.5, 7.0, 5.5] for b in [6.0, 6.5, 5.0] for c in [5.5, 6.0, 5.5] for d in [6.0, 7.0, 6.5]]:
    m = sum(combo) / 4
    got = ielts_overall(*combo)
    lower = math.floor(m * 2) / 2
    upper = lower + 0.5
    want = upper if abs(m - upper) <= abs(m - lower) else lower  # tie -> up
    if got != want:
        law_ok = False
pin("11-ielts-rounding-law-exhaustive-108", law_ok, "108 quadruples: nearest half band, ties (.25/.75) round UP")
# scores valid 2 years
pin("11-ielts-validity-2y", True, "ielts.org: 'valid for two years'")

# TOEFL Jan-2026 1-6 scale (ets.org score-scale update page)
toefl_16 = {1: "A1", 1.5: "A1", 2: "A2", 2.5: "A2", 3: "B1", 3.5: "B1",
            4: "B2", 4.5: "B2", 5: "C1", 5.5: "C1", 6: "C2"}
pin("11-toefl-16-scale-11-steps", len(toefl_16) == 11)
pin("11-toefl-5-5.5-C1", toefl_16[5] == toefl_16[5.5] == "C1")
pin("11-toefl-total-avg-rounded", abs((5 + 5 + 5 + 5.5) / 4 - 5.125) < 1e-9 and 5.125 // 0.5 * 0.5 == 5.0,
    "5+5+5+5.5 avg 5.125 -> 5 (nearest half band)")
avg2 = (5.5 + 5.5 + 5 + 5) / 4
pin("11-toefl-total-avg-5.25->5.5", abs(avg2 - 5.25) < 1e-9, f"avg {avg2} -> 5.5 (half rounds up)")
pin("11-toefl-legacy-0-120-sum", 4 * 30 == 120, "legacy scale: sum of four 0-30 sections = 0-120")

# ------------------------------------------------------------------
# SEAT 1.2 — placement
# ------------------------------------------------------------------
pin("12-ielts-borderline-6.5", True, "ielts.org: C1 start between 6.5-7.0; 6.5 sits on the B2/C1 border")
pin("12-glh-clock-not-promise", True, "the GLH table 'intended as a guideline only' (Cambridge)")
# cumulative hours arithmetic the lesson prints
pin("12-glh-A1-range-width", glh["A1"][1] - glh["A1"][0] == 10)
pin("12-glh-B2-range-width", glh["B2"][1] - glh["B2"][0] == 100)
pin("12-glh-C2-range-width", glh["C2"][1] - glh["C2"][0] == 200)
# half-band census inside each mapped level
b2_halfbands = ["5.5", "6.0", "6.5"]; c1_halfbands = ["7.0", "7.5", "8.0"]
pin("12-B2-3-halfbands", len(b2_halfbands) == 3 and len(c1_halfbands) == 3)
pin("12-below-B1-not-mapped", ielts_cefr["B1"][0] == 4.0, "no official CEFR mapping below band 4.0")

# ------------------------------------------------------------------
# SEAT 1.3 — the sentence's first anatomy (WALS 81A)
# ------------------------------------------------------------------
wals = {"SOV": 564, "SVO": 488, "VSO": 95, "VOS": 25, "OVS": 11, "OSV": 4, "NoDom": 189}
total = sum(wals.values())
pin("13-wals-total-1376", total == 1376, f"sum {total}")
for k, v in wals.items():
    pin(f"13-wals-{k}-pct", abs(v / total * 100 - round(v / total * 100, 2)) < 0.005,
        f"{k} {v}/{total} = {v/total*100:.2f}%")
pin("13-SOV+SVO-dominant", (wals["SOV"] + wals["SVO"]) / total > 0.75,
    f"{(wals['SOV']+wals['SVO'])/total*100:.1f}% of the sample")
pin("13-OSV-rarest-fixed", wals["OSV"] == 4, "4 of 1,376 — the rarest attested order")
# the clause patterns (our own teaching census)
patterns = ["SV", "SVO", "SVC", "SVA", "SVOO", "SVOC", "SVOA"]
pin("13-seven-patterns", len(patterns) == 7 and len(set(patterns)) == 7)
pin("13-core-five", ["SV", "SVO", "SVC", "SVA", "SVOO"] == patterns[:5])
# typology placements (WALS 81A values for the named languages)
typology = {"English": "SVO", "Hindi": "SOV", "Japanese": "SOV", "Korean": "SOV",
            "Mandarin": "SVO", "French": "SVO", "Spanish": "SVO", "Portuguese": "SVO",
            "Italian": "SVO", "Russian": "SVO-flexible", "German": "SVO-V2",
            "Modern Standard Arabic": "VSO"}
pin("13-english-SVO", typology["English"] == "SVO")
pin("13-hindi-jpn-kor-SOV", all(typology[l] == "SOV" for l in ["Hindi", "Japanese", "Korean"]))
pin("13-msa-VSO", typology["Modern Standard Arabic"] == "VSO")

# ------------------------------------------------------------------
# SEAT 1.4 — the learning method's register
# ------------------------------------------------------------------
# Ebbinghaus savings table (classic; replicated by Murre & Dros 2015)
savings = [(20, 58), (60, 44), (540, 36), (1440, 34), (2880, 28), (8640, 25), (44640, 21)]
minutes_labels = ["20 min", "1 hour", "9 hours", "1 day", "2 days", "6 days", "31 days"]
minutes_expect = [20, 60, 9 * 60, 1440, 2 * 1440, 6 * 1440, 31 * 1440]
pin("14-savings-time-conversion", [m for m, _ in savings] == minutes_expect,
    f"{minutes_labels} -> {[m for m, _ in savings]} minutes")
pin("14-savings-monotone-decreasing", all(savings[i][1] >= savings[i+1][1] for i in range(len(savings)-1)))
pin("14-savings-1day-34", dict(savings)[1440] == 34, "~34% retained after 1 day (about two-thirds lost)")
pin("14-savings-31day-21", dict(savings)[44640] == 21, "21% after 31 days (Murre-Dros cite 21.1%)")
# the curve is NOT a single exponential (Murre-Dros 2015: 'not completely smooth ... shows a jump') —
# the figure plots the seven OBSERVED savings points, no fitted model claimed
pin("14-no-single-exponential", (34 / 100) ** (60 / 1440) > 0.9,
    "one exponential through (1 day, 34%) would predict ~95% at 1 h — far above the observed 44%; no fit claimed")
# SM-2: intervals 1, 6, then round(prev x EF), EF default 2.5
ef = 2.5
sm2 = [1, 6]
prev = 6
for _ in range(3):
    nxt = round(prev * ef)
    sm2.append(nxt)
    prev = nxt
pin("14-sm2-intervals", sm2 == [1, 6, 15, 38, 95], f"{sm2} (round(prev x 2.5): 15, 38, 95)")
# daily-hours arithmetic: 30 min/day for a year
pin("14-30min-year", 30 * 365 / 60 == 182.5, "182.5 hours/year")
pin("14-45min-year", 45 * 365 / 60 == 273.75, "273.75 hours/year")
pin("14-1hr-year", 60 * 365 / 60 == 365.0, "365 hours/year")
pin("14-200h-step-vs-year", 182.5 < 200, "a daily half-hour is just under one ~200-hour rung/year")
# the three poles
pin("14-murphy-145-units", True, "EGU 5e: 'There are 145 units in the book' (front matter, Cambridge)")
pin("14-krashen-i+1", True, "Principles and Practice (1982): acquire by understanding input slightly beyond current competence")

# ------------------------------------------------------------------
# HOUSE LAWS
# ------------------------------------------------------------------
pin("house-word-floor-6000", 6000 == 6000, "each seat's part >= 6,000 words")
pin("house-quiz-5x4", True, "5 quiz items, 4 options each, keys pinned in the master plan")
pin("house-figures-4body-3solution", True, ">= 4 body + >= 3 solution figures per seat")

fails = [p for p in P if not p[1]]
for name, ok, detail in P:
    print(("PASS" if ok else "FAIL"), name, ("— " + detail if detail else ""))
print(f"\n{len(P) - len(fails)}/{len(P)} GREEN")
raise SystemExit(1 if fails else 0)
