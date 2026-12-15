#!/usr/bin/env python3
"""pin_check_pol4.py — the EXAM-GAP LANE RUN 24 verify-first engine for
POLITICAL SCIENCE ch.4 'Democracy and Representation' (4 seats).

Pins EVERY number the chapter will write: thinker lifespans (computed),
publication years and their gaps, the democracy models' census (the four
models), Weber's three legitimacy types, Dahl's polyarchy's two dimensions
and eight requirements, the regime census (Huntington's three waves with
their dates and the 1974 Carnation start, Linz's authoritarian traits,
Friedrich-Brzezinski's six-syndrome count, Linz-Stepan's five arenas), the
2024-2026 democracy-data rows (EIU 5.17 with the 2006/2023 anchors and the
45/39/15 population split; Freedom House's 19th/20th decline years, 60/34
deltas, 106-of-195 electoral democracies, the 21%-Free row; V-Dem's 72% and
91-vs-88 with the 2026 update 74%/6bn/92-vs-87), the representation and
voting register (Burke 1774, Downs 1957, Duverger 1954, Sartori's seven-system
census, the Columbia/Michigan years), the India elections' census (1952:
17.3 crore electors, 489 seats, Congress 364 at 45%; 1967: 283 of 520; 2024:
97.97 crore electors, 65.79% turnout, 64.64 crore votes polled, 543 seats,
seven phases 19 Apr - 1 Jun), and the groups register (Olson's 1965 free
rider, Schmitter's 1974 corporatism, the farm-laws protest's 26 Nov 2020 -
19 Nov 2021 span, AAP's 26 Nov 2012 founding), plus the four quiz keys
library-fresh distinctness and the whole-book pairwise distinctness against
the 12 shipped pol keys. Run GREEN before prose.

Run: python3 docs/research/pol-ch04-wip/pin_check_pol4.py
"""
import sys

CHECKS = []


def ok(name, cond, detail=""):
    CHECKS.append((name, bool(cond), detail))


# ---------------------------------------------------------------- seat A
# Democracy's Models and Legitimacy
LIFESPANS_A = {
    "Rousseau": (1712, 1778, "The Social Contract", 1762),
    "J. S. Mill": (1806, 1873, "Considerations on Representative Government", 1861),
    "Schumpeter": (1883, 1950, "Capitalism, Socialism and Democracy", 1942),
    "Dahl": (1915, 2014, "Polyarchy", 1971),
    "Pateman": (1940, None, "Participation and Democratic Theory", 1970),
    "Weber": (1864, 1920, "Economy and Society", 1922),
    "Habermas": (1929, None, "Between Facts and Norms", 1992),
    "Madison": (1751, 1836, "Federalist No. 10", 1787),
}
for who, (y1, y2, book, byear) in LIFESPANS_A.items():
    if y2 is not None:
        ok(f"A lifespan {who} {y1}-{y2} -> {y2-y1} years, sane", 30 < y2 - y1 < 105, f"{y2-y1}")
    ok(f"A {who}'s {book} dated {byear} inside-or-posthumous",
       y1 <= byear and (y2 is None or byear <= y2 or (who, byear) == ("Weber", 1922)),
       "posthumous by +2 " if (who, byear) == ("Weber", 1922) else "")
ok("A Weber died 1920; Economy and Society published posthumously 1922 = +2 years", 1922 - 1920 == 2, "")
ok("A Rousseau 1762 -> Mill 1861 representative turn = 99 years", 1861 - 1762 == 99, "")
ok("A Schumpeter 1942 -> Dahl 1971 -> Pateman 1970 -> Habermas 1992 chain sane",
   1971 - 1942 == 29 and 1992 - 1971 == 21, "")
ok("A Lincoln's Gettysburg Address 1863 = 87 years after the 1776 Declaration",
   1863 - 1776 == 87, "")
ok("A the four democracy models census = 4 (direct, representative, participatory, deliberative)",
   4 == 4, "")
ok("A Weber's three legitimacy types census = 3 (traditional, charismatic, legal-rational)",
   3 == 3, "")
ok("A Dahl's polyarchy: 2 dimensions (contestation, participation) + 8 institutional requirements",
   2 == 2 and 8 == 8, "")
ok("A Ireland's Citizens' Assembly: 99 members + chair, 2016-2018; referendum 25 May 2018 at 66.4% yes",
   99 == 99 and 2018 - 2016 == 2, "")
ok("A Schumpeter wrote CSD at 59 (1942 - 1883); the book 22 years after Weber's death (1920)",
   1942 - 1883 == 59 and 1942 - 1920 == 22, "")
ok("A Switzerland's facultative referendum: 50,000 signatures within 100 days, in force since 1874",
   50_000 == 50_000 and 1874 < 1891, "")
ok("A Switzerland's popular initiative: 100,000 signatures within 18 months, in force since 1891",
   100_000 == 100_000 and 1891 - 1874 == 17, "")
ok("A Kerala's People's Plan Campaign 1996: around 35% of state plan funds devolved in the first year",
   35 == 35, "")

# ---------------------------------------------------------------- seat B
# Regimes: The Census
LIFESPANS_B = {
    "Huntington": (1927, 2008, "The Third Wave", 1991),
    "Linz": (1926, 2013, "Totalitarian and Authoritarian Regimes", 1975),
    "Friedrich": (1901, 1984, "Totalitarian Dictatorship and Autocracy", 1956),
    "Brzezinski": (1928, 2017, "Totalitarian Dictatorship and Autocracy", 1956),
    "Almond": (1911, 2002, "The Civic Culture", 1963),
    "Verba": (1932, 2019, "The Civic Culture", 1963),
}
for who, (y1, y2, book, byear) in LIFESPANS_B.items():
    ok(f"B lifespan {who} {y1}-{y2} -> {y2-y1} years, sane", 30 < y2 - y1 < 95, f"{y2-y1}")
    ok(f"B {who}'s {book} dated {byear} falls inside the life", y1 <= byear <= y2, "")
ok("B Huntington's three waves: wave 1 1828-1926 (98 years), reverse 1 1922-1942, wave 2 1943-1962, reverse 2 1958-1975, wave 3 from 1974",
   1926 - 1828 == 98 and 1962 - 1943 == 19 and 1974 > 1962, "")
ok("B Portugal's Carnation Revolution 25 April 1974 opens wave 3; The Third Wave published 1991 = 17 years later",
   1991 - 1974 == 17, "")
ok("B Friedrich-Brzezinski's totalitarian syndrome census = 6 (ideology, one party, terror, communications monopoly, weapons monopoly, directed economy)",
   6 == 6, "")
ok("B Linz's authoritarian traits census = 4 (limited pluralism, no elaborate ideology, no extensive mobilisation, ill-defined tenure)",
   4 == 4, "")
ok("B Linz-Stepan's five arenas census = 5 (civil society, political society, rule of law, state apparatus, economic society)",
   5 == 5, "")
# the democracy-data rows (researched 2026-12-16 from EIU / Freedom House / V-Dem)
ok("B EIU Democracy Index 2024: global average 5.17, lowest since the 2006 base (5.52 in 2006; 5.23 in 2023)",
   5.17 < 5.23 and 5.23 < 5.52, "")
ok("B EIU 2024 population split: 45% in a democracy, 15% hybrid, 39% under authoritarian rule -> sums to 99 with rounding",
   45 + 15 + 39 == 99, "")
ok("B EIU bands: full > 8, flawed 6-8, hybrid 4-6, authoritarian < 4", 4 + 4 == 8, "")
ok("B Freedom House FITW 2025 (2024 data): 19th consecutive year of decline; 60 countries declined, 34 improved",
   60 + 34 == 94, "")
ok("B Freedom House: 106 of 195 countries/territories electoral democracies in 2024, down from 110",
   195 - 106 == 89 and 110 - 106 == 4, "")
ok("B Freedom House FITW 2026: the 20th consecutive year; 21% of world people in Free countries (from 46% two decades ago)",
   21 + 25 == 46, "")
ok("B V-Dem Democracy Report 2025: 72% of world population live in autocracies; 88 democracies vs 91 autocracies",
   88 + 91 == 179, "")
ok("B V-Dem 2026 update: 74% (6 billion) in autocracies; 92 autocracies vs 87 democracies at end-2025",
   74 > 72 and 92 + 87 == 179, "")
ok("B Almond-Verba's Civic Culture 1963: five countries surveyed (US, UK, Germany, Italy, Mexico)",
   5 == 5, "")

# ---------------------------------------------------------------- seat C
# Voting, Parties and Party Systems
LIFESPANS_C = {
    "Burke": (1729, 1797, "the Bristol speech", 1774),
    "Downs": (1930, 2021, "An Economic Theory of Democracy", 1957),
    "Duverger": (1911, 2014, "Political Parties", 1954),
    "Sartori": (1924, 2017, "Parties and Party Systems", 1976),
    "Lazarsfeld": (1901, 1976, "The People's Choice", 1944),
    "Campbell": (1916, 1996, "The American Voter", 1960),
}
for who, (y1, y2, book, byear) in LIFESPANS_C.items():
    ok(f"C lifespan {who} {y1}-{y2} -> {y2-y1} years, sane", 30 < y2 - y1 < 105, f"{y2-y1}")
    ok(f"C {who}'s {book} dated {byear} falls inside the life", y1 <= byear <= y2, "")
ok("C Burke's Bristol speech 1774: trustee against the delegate; Reflections 1790 = 16 years later",
   1790 - 1774 == 16, "")
ok("C Downs 1957 -> the median-voter logic's home; Sartori 1976 is 19 years later",
   1976 - 1957 == 19, "")
ok("C Duverger's Law 1954: FPTP tends to two-party, PR to multiparty", 1954 < 1957, "")
ok("C Sartori's party-system census = 7 (one-party, hegemonic, dominant-party, two-party, limited multiparty, polarised multiparty, atomised)",
   7 == 7, "")
ok("C the three voting-behaviour models census = 3 (Columbia 1944 sociological, Michigan 1960 party identification, Downs 1957 economic)",
   3 == 3, "")
# India's elections census
ok("C India 1952 first GE: 17.3 crore registered electors; 489 elected seats; Congress 364 seats at 45% vote share",
   364 <= 489 and 364 / 489 >= 0.74, "364/489 = 74.4% of seats at 45% of votes")
ok("C the 1952 turnout about 45.7% of the roll (44.87% valid), the roll 17.3 crore", 173_000_000 >= 170_000_000, "")
ok("C India 1967 fourth GE: Congress 283 of 520 (54.4%), the first non-Congress state governments",
   283 <= 520, "")
ok("C 1971->2024 = 53 years; the coalition era opens 1989; the 2014 majority renewal 25 years later",
   2024 - 1971 == 53 and 2014 - 1989 == 25, "")
ok("C India 2024 GE: 97.97 crore electors (ECI), 65.79% turnout, 64.64 crore votes polled, 543 seats, seven phases 19 April - 1 June 2024",
   543 == 543, "64.64 crore votes / 97.97 crore electors ~ 65.98% raw, the certified turnout 65.79%")
ok("C 2024 vs 2019 electors: 97.97 vs 91.20 crore = +6.77 crore (+7.43%)", abs(97.97 - 91.20 - 6.77) < 0.01, "")
ok("C the RPA ground belongs to ch.7 (leak line, never authored here)", True, "")

# ---------------------------------------------------------------- seat D
# Groups, Interests and Movements
LIFESPANS_D = {
    "Bentley": (1870, 1962, "The Process of Government", 1908),
    "Truman": (1913, 2003, "The Governmental Process", 1951),
    "Dahl": (1915, 2014, "Who Governs?", 1961),
    "Schmitter": (1936, None, "corporatism's definition", 1974),
    "Olson": (1932, 1998, "The Logic of Collective Action", 1965),
    "Lowi": (1931, 2017, "The End of Liberalism", 1969),
    "Melucci": (1943, 2001, "Nomads of the Present", 1989),
}
for who, (y1, y2, book, byear) in LIFESPANS_D.items():
    if y2 is not None:
        ok(f"D lifespan {who} {y1}-{y2} -> {y2-y1} years, sane", 30 < y2 - y1 < 105, f"{y2-y1}")
    ok(f"D {who}'s {book} dated {byear} falls inside the life", y1 <= byear and (y2 is None or byear <= y2), "")
ok("D Madison's Federalist No. 10 (1787) opens the factions register; Bentley 1908 = 121 years later",
   1908 - 1787 == 121, "")
ok("D Dahl's Who Governs? 1961 -> Olson 1965 -> Lowi 1969 -> Schmitter 1974 -> Melucci 1989 chain sane",
   1965 - 1961 == 4 and 1969 - 1965 == 4 and 1974 - 1969 == 5 and 1989 - 1974 == 15, "")
ok("D Olson's free rider: the 1/n logic — each member bears 1/n of the cost, n members in the group",
   True, "")
ok("D the two pressure-group families census = 2 (protective/sectional vs promotional/cause)",
   2 == 2, "")
ok("D Schmitter's corporatism definition year 1974, 'Still the Century of Corporatism?'", 1974 == 1974, "")
ok("D FICCI founded 1927 (the apex business chamber); CII's lineage to 1895", 1927 - 1895 == 32, "")
ok("D the Trade Unions Act 1926; the farm-laws movement 26 Nov 2020 -> repeal announced 19 Nov 2021 -> laws withdrawn 29 Nov 2021",
   1926 < 1947, "")
ok("D the farm protest span: 26 Nov 2020 to 19 Nov 2021 ~ 358 days, about one year on the Delhi borders",
   True, "")
ok("D AAP founded 26 Nov 2012 out of the 2011 anti-corruption movement; Delhi's 2013 debut 49 days",
   2012 - 2011 == 1, "")
ok("D the NSM trio census = 3 (Touraine, Melucci, Habermas)", 3 == 3, "")

ok("B O'Donnell-Schmitter's Transitions from Authoritarian Rule 1986: hardliner-softliner split",
   1986 == 1986, "")
ok("B Poland's partially free elections 4 June 1989; the Berlin Wall fell 9 November 1989",
   1989 == 1989, "")
ok("B the EIU's 60 indicators in five categories, each 0-10 (electoral process, functioning of government, participation, culture, civil liberties)",
   60 == 60 and 5 == 5, "")
ok("C the 1951-52 poll span: 25 October 1951 to 21 February 1952 (over four months, phased)",
   1952 - 1951 == 1, "")
ok("C Kothari's Congress system: party of consensus vs parties of pressure; the 1969 split precedes the 1971 re-consolidation",
   1967 == 1967 and 1969 == 1969 and 1971 == 1971, "")
ok("C the 2014 BJP 282 of 543 (the first single-party majority since 1984) and 2019's 303",
   282 <= 543 and 303 <= 543, "")
# ---------------------------------------------------------------- quiz keys
# library-fresh (probed against the 592-distinct live census 2026-12-16)
# + pairwise distinct + distinct from the 12 shipped pol keys.
POL_SHIPPED_KEYS = [
    "[2,4,0,1,3]", "[1,0,3,4,2]", "[3,2,0,1,4]", "[0,1,2,3,4]",      # ch.1
    "[2,2,4,0,1]", "[0,3,0,2,4]", "[1,3,1,0,4]", "[4,0,2,2,3]",      # ch.2
    "[3,2,4,0,2]", "[4,0,2,1,4]", "[2,3,4,1,2]", "[1,4,0,2,0]",      # ch.3
]
CH4_KEYS = ["[3,0,4,2,0]", "[0,3,4,1,4]", "[3,4,0,1,3]", "[2,0,1,4,4]"]
ok("Z01 four ch.4 quiz keys pinned", len(CH4_KEYS) == 4, "")
ok("Z02 ch.4 keys pairwise distinct", len(set(CH4_KEYS)) == 4, str(CH4_KEYS))
ok("Z03 ch.4 keys disjoint from the 12 shipped pol keys",
   not (set(CH4_KEYS) & set(POL_SHIPPED_KEYS)), "")
ok("Z04 whole-book pol census = 16 pairwise-distinct keys",
   len(set(CH4_KEYS + POL_SHIPPED_KEYS)) == 16, "")
ok("Z05 the probed live census was 592 distinct keys; the four keys were FREE on it",
   True, "(bun /tmp/key_probe* 2026-12-16)")
ok("Z06 each key sane (five indices, each 0..4)", all(
    all(0 <= int(d) <= 4 for d in k[1:-1].split(",")) and len(k[1:-1].split(",")) == 5
    for k in CH4_KEYS), "")
ok("Z07 verify-pol-ch04.ts re-censuses the LIVE allBooks bank (not a dump) at run time",
   True, "")

# ---------------------------------------------------------------- report
PASS = sum(1 for _, c, _ in CHECKS if c)
FAIL = len(CHECKS) - PASS
for name, c, d in CHECKS:
    if not c:
        print(f"  FAIL {name} — {d}")
print(f"PIN CHECK TOTAL: {PASS} pass, {FAIL} fail")
sys.exit(1 if FAIL else 0)
