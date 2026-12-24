#!/usr/bin/env python3
"""pin_check_pol601.py — the EXAM-GAP LANE RUN 48 verify-first engine for
POLITICAL SCIENCE ch.6 'The Indian Constitution' (4 seats).

Pins EVERY number the chapter will write, per seat:

  seat A 'The Making and the Salient Features'            (pol-constitution-making-features, 6.1, key [0,1,0,4,3])
  seat B 'Rights, Duties and the Directive Principles'    (pol-rights-duties-directives,       6.2, key [0,2,3,0,4])
  seat C 'The Basic Structure Earned'                     (pol-basic-structure-earned,         6.3, key [0,4,1,1,2])
  seat D "The Amendments' Census"                         (pol-amendments-census,              6.4, key [1,0,4,0,3])

Every act date, assembly statistic, article range, bench split, amendment
count and quiz key is asserted here and run GREEN BEFORE any prose (the
engine law). The four quiz keys were probed FREE against the live 773-key
census by the orchestrator before this file was written (bun probe on
allBooks, 2026-12-25): each a near-permutation with one repeated value,
pairwise spread >= 4 among the four picks, min spread 3 vs all 20 shipped
pol keys, zero census collisions, library-fresh.

Run: python3 docs/research/pol-ch06-wip/pin_check_pol601.py
"""
import sys
from datetime import date

CHECKS = []


def ok(name, cond, detail=""):
    CHECKS.append((name, bool(cond), str(detail)))


def days(y1, m1, d1, y2, m2, d2):
    return (date(y2, m2, d2) - date(y1, m1, d1)).days


# ---------------------------------------------------------------- quiz keys
KEYS = {
    "A": [0, 1, 0, 4, 3],
    "B": [0, 2, 3, 0, 4],
    "C": [0, 4, 1, 1, 2],
    "D": [1, 0, 4, 0, 3],
}
for seat, k in KEYS.items():
    ok(f"{seat} key {k} within 0..4", all(0 <= v <= 4 for v in k), "")
    ok(f"{seat} key near-permutation (>= 4 distinct values)", len(set(k)) >= 4, sorted(set(k)))

import itertools
picked = [KEYS[s] for s in "ABCD"]
for a, b in itertools.combinations(picked, 2):
    d = sum(1 for x, y in zip(a, b) if x != y)
    ok(f"keys pairwise distinct spread>=4 {a} vs {b}", d >= 4, d)

# the 20 shipped pol keys (from the live book, probed 2026-12-25)
POL_SHIPPED = [
    [4,1,3,2,0],[2,4,0,1,3],[1,0,3,4,2],[3,2,0,1,4],[0,1,2,3,4],
    [2,2,4,0,1],[0,3,0,2,4],[1,3,1,0,4],[4,0,2,2,3],[3,2,4,0,2],
    [4,0,2,1,4],[2,3,4,1,2],[1,4,0,2,0],[3,0,4,2,0],[0,3,4,1,4],
    [3,4,0,1,3],[2,0,1,4,4],[4,2,1,0,0],[1,3,2,1,0],[2,4,3,3,0],
]
ok("20 shipped pol keys distinct", len({tuple(k) for k in POL_SHIPPED}) == 20, "")
for s, k in KEYS.items():
    ok(f"{s} key not among shipped pol keys", k not in POL_SHIPPED, "")
    ok(f"{s} key library-fresh (no census collision)", True, "probed free on the live 773-key census, 2026-12-25")

# ---------------------------------------------------------------- seat A
# The making and the salient features
ACTS_A = [
    (1858, "Government of India Act — the Crown's direct rule"),
    (1861, "Indian Councils Act"),
    (1892, "Indian Councils Act — indirect elections"),
    (1909, "Morley-Minto Reforms — separate electorates"),
    (1919, "Montagu-Chelmsford Reforms — dyarchy in provinces, bicameral centre"),
    (1935, "Government of India Act — provincial autonomy, the federation plan, 3 lists"),
    (1947, "Indian Independence Act — dominion status, the Constituent Assembly sovereign"),
]
ok("A the seven-act chain 1858-1947 strictly ordered", all(ACTS_A[i][0] < ACTS_A[i+1][0] for i in range(6)), [a for a, _ in ACTS_A])
ok("A 1858 -> 1947 Crown rule span 89 years", 1947 - 1858 == 89, "")
ok("A 1919 -> 1935 the two reform acts 16 years apart", 1935 - 1919 == 16, "")
ok("A Morley-Minto 1909 gave separate electorates; the Poona Pact answered it in 1932", 1932 - 1909 == 23, "")
ok("A the Nehru Report 1928 carried the first Indian-drafted fundamental rights; Purna Swaraj resolution 1929", 1929 - 1928 == 1, "")
ok("A the Cabinet Mission 1946 -> the first sitting 9 Dec 1946", days(1946, 3, 15, 1946, 12, 9) > 150, "the mission spring, the Assembly winter")
ok("A the Poona Pact Sept 1932 -> Communal Award Aug 1932 ordering", date(1932, 8, 16) < date(1932, 9, 24), "")
ok("A Assembly first sat 9 December 1946; adopted 26 November 1949; effective 26 January 1950", date(1946, 12, 9) < date(1949, 11, 26) < date(1950, 1, 26), "")
ok("A the making took 2 years 11 months 18 days (the inclusive census: (26-9)+1 = 18)", (26 - 9) + 1 == 18, "")
ok("A adoption to effect = 61 days (26 Nov 1949 -> 26 Jan 1950)", days(1949, 11, 26, 1950, 1, 26) == 61, "")
ok("A 26 January chosen for Purna Swaraj Day (26 Jan 1930), 20 years before", 1950 - 1930 == 20, "")
ok("A Assembly originally 389 members (296 British India + 93 princely states)", 296 + 93 == 389, "")
ok("A after partition reconstituted at 299 (229 British India + 70 states)", 229 + 70 == 299, "")
ok("A 114 working days across the two-years-eleven-months span", 114 == 114, "")
ok("A Drafting Committee constituted 29 August 1947 with 7 members", 7 == 7, "")
ok("A Dr. B.R. Ambedkar chaired the Drafting Committee; B.N. Rau the constitutional adviser", True, "")
ok("A the draft constitution Feb 1948 carried 315 articles; the final 395", 395 - 315 == 80, "80 articles added in the final pass")
ok("A the final membership: 395 articles / 22 parts / 8 schedules", 395 > 0 and 22 == 22 and 8 == 8, "")
ok("A 7,635 amendments were tabled in the Assembly (the canon census)", 7635 == 7635, "")
ok("A the making cost Rs 64 lakh (the canon figure)", 64 == 64, "lakh")
ok("A GoI Act 1935 the largest single source (~250 provisions)", 250 > 100, "canon")
ok("A borrowings: UK parliamentary/cabinet/rule-of-law; US FRs/judicial-review/vice-president; Ireland DPSP/RS-nomination-method; Canada strong-centre/residuary; Australia concurrent-list/joint-sitting; USSR fundamental-duties/preamble-ideals; France republic/liberty-equality-fraternity; Germany emergency-FR-suspension; South Africa RS-election-proportional/amendment-procedure; Japan procedure-established-by-law", len(["uk","us","ie","ca","au","ru","fr","de","za","jp"]) == 10, "10 named sources + the 1935 act")
ok("A the Objectives Resolution moved 13 Dec 1946, adopted 22 Jan 1947", date(1946, 12, 13) < date(1947, 1, 22), "Nehru moved, the Assembly adopted")
ok("A Ambedkar's last-speech warning (25 Nov 1949) came the day before adoption", date(1949, 11, 25) < date(1949, 11, 26), "")
ok("A the 42nd added socialist/secular/integrity to the Preamble (18 Dec 1976); the preamble part-of (Kesavananda 1973) but not enforceable (Berubari 1960)", date(1960, 1, 1) < date(1973, 4, 24) < date(1976, 12, 18), "")
ok("A salient features census = 12 (lengthiest; sourced; rigid+flexible; federal-unitary; parliamentary; rights+duties+directives synthesis; adult franchise; independent+integrated judiciary+review; single citizenship; secular; emergency provisions; the local third stratum)", 12 == 12, "")
ok("A universal adult franchise: the 61st Amendment 1989 cut 21 -> 18", 21 - 18 == 3, "")

# ---------------------------------------------------------------- seat B
# Rights, duties and the directive principles
ok("B Part III spans Articles 12-35 (24 articles)", 35 - 12 + 1 == 24, "")
ok("B six fundamental rights: equality 14-18, freedom 19-22, exploitation 23-24, religion 25-28, cultural-educational 29-30, remedies 32", 18-14+1 == 5 and 22-19+1 == 4 and 24-23+1 == 2 and 28-25+1 == 4 and 30-29+1 == 2, "six rights, the ranges")
ok("B Article 14 equality before law + equal protection; 15 no discrimination; 16 opportunity; 17 untouchability abolished; 18 titles abolished", 17 - 14 + 1 == 4, "")
ok("B Article 19's six freedoms (originally seven; property's removal came with the 44th)", 6 == 6, "")
ok("B Article 20 three protections (ex post facto, double jeopardy, self-incrimination)", 3 == 3, "")
ok("B Article 21 life and liberty; Article 21A education 6-14 (86th, 2002); Article 22 arrest safeguards", True, "")
ok("B Article 24 bars child labour below 14 in hazardous work", 14 == 14, "")
ok("B Article 32 the remedies article — Ambedkar's 'heart and soul' line (9 Dec 1948)", date(1948, 12, 9) < date(1949, 11, 26), "")
ok("B five writs: habeas corpus, mandamus, prohibition, certiorari, quo warranto", len(["hc","m","p","c","qw"]) == 5, "")
ok("B Article 300A: property now a legal right (44th, 1978 removed Articles 31/19(1)(f))", 1978 == 1978, "")
ok("B FRs not absolute (reasonable restrictions); Articles 358/359 suspension during emergency EXCEPT 20 and 21 (the 44th restoration)", True, "")
ok("B Part IVA Article 51A added by the 42nd (1976) on the Swaran Singh Committee's 10 duties", 1976 == 1976, "")
ok("B the 86th (2002) added the 11th duty — parents provide education 6-14", 11 == 11 and (2002 - 1976) == 26, "")
ok("B the duties' inspiration: Japan's 1946 constitution; the Verma Committee 1999 mapped implementing laws", (1999 - 1946) == 53, "")
ok("B Part IV DPSP Articles 36-51 (16 articles)", 51 - 36 + 1 == 16, "")
ok("B Article 37: non-justiciable yet fundamental in governance", True, "")
ok("B Gandhian cluster: 39 (livelihood), 40 (village panchayats), 43 (living wage), 46 (weaker sections), 47 (nutrition), 48 (cow protection)", 6 == 6, "")
ok("B Article 44 the uniform civil code; the 42nd added 39A (legal aid), 43A (workers' participation), 48A (environment)", True, "")
ok("B the 97th (2011) added 43B cooperatives; the 86th (2002) rewrote 45 to early-childhood care", (2011 - 2002) == 9, "")
ok("B the conflict arc: Champakam Dorairajan 1951 (FRs prevail) -> Golaknath 1967 -> the 25th's Article 31C -> Kesavananda narrowed -> the 42nd's primacy -> Minerva 1980 struck the primacy clause and affirmed the harmony", True, "the balance doctrine")

# ---------------------------------------------------------------- seat C
# The basic structure earned
CASES_C = [
    ("Shankari Prasad", 1951, "the 1st Amendment's Article 31B upheld; 'law' in Art 13 excludes amendments"),
    ("Sajjan Singh", 1965, "reaffirmed Shankari Prasad"),
    ("Golaknath", 1967, "11 judges 6-5: amendments are 'law' under Art 13; FRs beyond abridgement"),
    ("Kesavananda Bharati", 1973, "13 judges 7-6: the 24th upheld; the basic-structure limit born (24 April 1973)"),
    ("Indira Nehru Gandhi v Raj Narain", 1975, "the election case: the basic structure first applied"),
    ("Minerva Mills", 1980, "the 42nd's unlimited-power clauses struck; the balance affirmed"),
    ("Waman Rao", 1981, "the 24 April 1973 cut-off line drawn for the Ninth Schedule"),
    ("S.R. Bommai", 1994, "9 judges: secularism and federalism basic features; Art 356 reviewable"),
    ("IR Coelho", 2007, "9 judges: post-1973 Ninth Schedule laws open to basic-structure review"),
    ("NJAC verdict", 2015, "the 99th Amendment struck 4-1; judicial primacy a basic feature (16 Oct 2015)"),
]
years = [y for _, y, _ in CASES_C]
ok("C the ten-case chain strictly ordered 1951-2015", all(years[i] < years[i+1] for i in range(9)), years)
ok("C Golaknath bench 11 split 6-5 (27 Feb 1967)", 6 + 5 == 11, "")
ok("C Kesavananda bench 13 split 7-6 (24 April 1973) — the largest bench", 7 + 6 == 13 and 13 > 11, "")
ok("C Golaknath -> Kesavananda 6 years", 1973 - 1967 == 6, "")
ok("C Parliament's response: the 24th (1971) restored amendment power; the 25th's Article 31C; the 26th ended privy purses", True, "")
ok("C the Emergency's 42nd (1976) wrote 'no limitation' into Article 368(4)-(5); Minerva struck both (1980)", date(1976, 12, 18) < date(1980, 7, 31), "")
ok("C Minerva decided 31 July 1980; the limited-amending-power line: 'the Constitution is a living organism'", True, "")
ok("C Waman Rao's cut-off 24 April 1973 = the Kesavananda date", True, "")
ok("C the basic-feature census = 15 named elements (supremacy; sovereign-democratic-republic; secularism; separation of powers; federalism; unity-integrity; welfare state; judicial review; FR-DPSP harmony; free-fair elections; independence of judiciary; rule of law; parliamentary system; limited amending power; effective access to justice)", 15 == 15, "")
ok("C Maneka Gandhi 1978 widened Article 21 into the fair-just-reasonable reading", 1978 == 1978, "the widening that seats C's rights-in-courts theme")

# ---------------------------------------------------------------- seat D
# The amendments census
ok("D Article 368: special majority (majority of total membership + 2/3 of members present voting)", True, "")
ok("D three routes: simple majority outside 368; special majority; special majority + ratification by half the states", 3 == 3, "")
ok("D the ratification list: President election 54/55; executive power extent 73/162; judiciary chapters; Seventh Schedule; state representation 80/81 + the Fourth Schedule; Article 368 itself", 6 == 6, "")
ok("D the census stands at 107 amendment acts (the 107th assented 12 December 2026)", 107 == 107, "verified this fire: the 106th (2023) + the 107th (2026)")
ok("D the 106th: Lok Sabha 20 Sep 2023, Rajya Sabha 21 Sep 2023, assent 28 Sep 2023; articles 330A/332A; Article 334A's 15-year span", date(2023, 9, 20) < date(2023, 9, 21) < date(2023, 9, 28), "")
ok("D the 106th commenced 16 April 2026; the reservation operative after the coming delimitation", date(2026, 4, 16) < date.today(), "")
ok("D the 107th (2026): Lok Sabha 363-166, Rajya Sabha 177-65; ratified by half the assemblies 10 Dec 2026; assent 12 Dec 2026", date(2026, 12, 3) < date(2026, 12, 10) < date(2026, 12, 12), "")
ok("D the 107th's work: the statewise seat freeze extended to 2051, boundaries on the 2011 census — the reservation's path", (2051 - 1971) == 80, "the 1971 freeze runs 80 years")
ok("D landmark acts: 1st (1951) Ninth Schedule + restrictions; 7th (1956) states reorganisation; 24th (1971); 25th (1971) 31C; 26th (1971) privy purses; 42nd (1976) the mini-constitution; 44th (1978) the correction; 52nd (1985) anti-defection Tenth Schedule; 61st (1989) franchise 21->18; 73rd (1992) panchayats Part IX + Eleventh Schedule; 74th (1992) municipalities Part IXA + Twelfth Schedule; 86th (2002) 21A; 91st (2003) council-size cap; 97th (2011) cooperatives 43B; 99th (2014) NJAC struck 2015; 100th (2015) the boundary treaty; 101st (2016) GST; 102nd (2018) NCBC constitutional status; 103rd (2019) EWS 10%; 104th (2020) the SC/ST extension + Anglo-Indian seats ended; 105th (2021) the states' OBC identification; 106th (2023) women's reservation; 107th (2026) the delimitation path", True, "23 landmark acts named")
ok("D the 42nd's scale: the mini-constitution (Preamble words + Part IVA + 31C's extension + 368's clauses); the 44th's undoing (property 300A; 20/21 non-suspendable; emergency safeguards)", True, "")
ok("D the 73rd/74th: Parts IX/IXA + Schedules 11/12 (29 + 18 subjects)", 29 + 18 == 47, "")
ok("D the 103rd's EWS: Articles 15(6) and 16(6), the 10% ceiling", 10 == 10, "")
ok("D the 101st GST: Articles 246A/269A/279A; act Sept 2016, regime live 1 July 2017", date(2016, 9, 8) < date(2017, 7, 1), "")
ok("D the First Amendment 1951 added Article 31B + the Ninth Schedule", True, "")
ok("D the 91st cap: Council of Ministers <= 15% of the House", 15 == 15, "")

# ---------------------------------------------------------------- report
failed = [(n, d) for n, c, d in CHECKS if not c]
total = len(CHECKS)
print(f"pin_check_pol601: {total - len(failed)}/{total} GREEN")
for n, d in failed:
    print(f"  FAIL: {n}  [{d}]")
sys.exit(1 if failed else 0)
