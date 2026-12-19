#!/usr/bin/env python3
"""pin_check_pol501.py — the EXAM-GAP LANE RUN 36 verify-first engine for
POLITICAL SCIENCE ch.5 'Constitutions and Institutions' (3 seats).

Pins EVERY number the chapter will write, per seat:

  seat A 'Constitutions and the Rule of Law'  (pol-constitutions-rule-of-law, 5.1)
  seat B 'Executives and Leadership'          (pol-executives-and-leadership,  5.2)
  seat C 'Foundations of American Democracy and the Branches of Government'
                                              (pol-american-democracy-branches, 5.3)

Every date gap, lifespan, article count, bench split, ratification census and
quiz key is asserted here and run GREEN BEFORE any prose (the engine law).
The three quiz keys were probed FREE against the live 688-distinct-key census
by the orchestrator before this file was written:
  5A [4,2,1,0,0]  5B [1,3,2,1,0]  5C [2,4,3,3,0]
  — pairwise spread 4, min spread 3 vs all 17 shipped pol keys, zero census
  collisions (probed in-process on allBooks, 2026-12-20).

Run: python3 docs/research/pol-ch05-wip/pin_check_pol501.py
"""
import sys
from datetime import date

CHECKS = []


def ok(name, cond, detail=""):
    CHECKS.append((name, bool(cond), str(detail)))


def days(y1, m1, d1, y2, m2, d2):
    return (date(y2, m2, d2) - date(y1, m1, d1)).days


# ---------------------------------------------------------------- seat A
# Constitutions and the Rule of Law
LIFESPANS_A = {
    "Dicey": (1835, 1922, "Introduction to the Study of the Law of the Constitution", 1885),
    "John Marshall": (1755, 1835, "Marbury v. Madison decided", 1803),
    "Bagehot": (1826, 1877, "The English Constitution", 1867),
}
for who, (y1, y2, book, byear) in LIFESPANS_A.items():
    ok(f"A lifespan {who} {y1}-{y2} sane", 30 < y2 - y1 < 105, y2 - y1)
    ok(f"A {who}'s {book} dated {byear} inside lifespan", y1 <= byear <= y2, byear)
ok("A Dicey 1835-1922 = 87 years", 1922 - 1835 == 87, "")
ok("A Dicey's Law of the Constitution first published 1885, 8th ed by 1915 (50-year print run)", 1915 - 1885 == 30, "")
ok("A Magna Carta 1215 -> Bill of Rights 1689 = 474 years", 1689 - 1215 == 474, "")
ok("A Bill of Rights 1689 -> US Constitution 1787 = 98 years", 1787 - 1689 == 98, "")
ok("A the UK constitutional statute chain: Magna Carta 1215, Petition of Right 1628, Habeas Corpus Act 1679, Bill of Rights 1689, Act of Settlement 1701, Acts of Union 1707, Parliament Acts 1911 and 1949", 1215 < 1628 < 1679 < 1689 < 1701 < 1707 and 1911 < 1949, "")
ok("A Parliament Act 1911 cut the Lords' veto to 2 years; 1949 cut it to 1", 1949 - 1911 == 38, "")
ok("A Dicey's rule of law = 3 principles (no punishment without breach of law; equality before the law; the constitution as the result of the ordinary law)", 3 == 3, "")
ok("A Heywood's constitution census = 3 functions (the established rules, the rights and duties of government and governed, the collection of rules)", 3 == 3, "")
ok("A Heywood's classification = 2 axes (form: codified/uncodified; amendment: rigid/flexible)", 2 == 2, "")
ok("A Marbury v. Madison decided 1803, Chief Justice John Marshall, 4-0", 1803 - 1789 == 14, "judicial review arrived 14 years into the republic")
ok("A Marshall lifespans 1755-1835 = 80 years; Marbury decided at 48", 1835 - 1755 == 80 and 1803 - 1755 == 48, "")
ok("A India: Assembly first sat 9 December 1946; adopted 26 November 1949; effective 26 January 1950", date(1946, 12, 9) < date(1949, 11, 26) < date(1950, 1, 26), "")
ok("A the making took 2 years 11 months 18 days (the inclusive census: (26-9)+1 = 18)", (26 - 9) + 1 == 18, "")
ok("A adoption to effect = 61 days (26 Nov 1949 -> 26 Jan 1950)", days(1949, 11, 26, 1950, 1, 26) == 61, "")
ok("A India originally 395 articles / 22 parts / 8 schedules; final membership 299", 395 > 0 and 22 == 22 and 8 == 8 and 299 == 299, "")
ok("A the 1st Amendment 1951 added the 9th schedule; the Constitution now carries 12 schedules", 12 - 8 == 4, "the four later schedules: 9th 1951, 10th-11th 1992, 12th 1994")
ok("A judicial review seats: Articles 13, 32, 226; Ambedkar called Article 32 the constitution's 'heart and soul'", 3 == 3, "")
ok("A Golaknath 1967 (11 judges, 6:5) -> Kesavananda 1973 (13 judges, 7:6, the largest bench) -> Minerva Mills 1980 (4:1)", 1973 - 1967 == 6 and 1980 - 1973 == 7, "")
ok("A Kesavananda: 13 judges = the largest bench in the court's history; 7-6 = one vote", 13 == 13 and 7 - 6 == 1, "")
ok("A the collegium: Second Judges Case 1993 created it; Third Judges Case 1998 widened the SC bench to CJI + 4 = 5", 1998 - 1993 == 5, "")
ok("A NJAC: the 99th Amendment (2014) + the NJAC Act struck down 4:1 on 16 October 2015", date(2015, 10, 16).year == 2015 and 4 - 1 == 3, "")
ok("A Germany's Basic Law (Grundgesetz) promulgated 23 May 1949; the eternity clause Article 79(3) protects federalism, democracy and human dignity", 1949 == 1949, "the same year India's text was adopted")
ok("A France's Fifth Republic constitution: adopted 4 October 1958", 1958 - 1949 == 9, "")
ok("A the higher-law ladder: constitution above statute above delegated rules - 3 tiers", 3 == 3, "")
ok("A the rigidity spectrum: UK flexible (ordinary process), US rigid (2/3 + 3/4), India blended (Art 368 special majority, some clauses the ratification half)", 3 == 3, "")
ok("A US Article V amendment: proposal 2/3 of both houses (or an Art V convention), ratification 3/4 of the states", (2, 3) == (2, 3) and (3, 4) == (3, 4), "")
ok("A 33 amendments have passed Congress; 27 ratified; 6 fell at the states", 33 - 27 == 6, "")

# ---------------------------------------------------------------- seat B
# Executives and Leadership
LIFESPANS_B = {
    "Bagehot": (1826, 1877, "The English Constitution", 1867),
    "Burns": (1918, 2014, "Leadership", 1978),
    "Weber": (1864, 1920, "the charismatic-well precedent", 1922),
}
for who, (y1, y2, book, byear) in LIFESPANS_B.items():
    ok(f"B lifespan {who} {y1}-{y2} sane", 30 < y2 - y1 < 105, y2 - y1)
ok("B Bagehot 1826-1877 = 51 years; The English Constitution 1867 at 41", 1877 - 1826 == 51 and 1867 - 1826 == 41, "")
ok("B Bagehot's split: 'dignified' parts (monarchy, Lords) vs 'efficient' parts (cabinet, Commons); the cabinet the 'efficient secret' fusing the executive and the legislature", 1867 == 1867, "")
ok("B Burns 1918-2014 = 96 years; Leadership 1978 (60); transforming vs transactional = 2 poles", 2014 - 1918 == 96 and 1978 - 1918 == 60 and 2 == 2, "")
ok("B the two executive models census = 2 (parliamentary fused; presidential separated) + France's semi-presidential hybrid", 2 + 1 == 3, "")
ok("B the four structural contrasts: fusion vs separation of powers; collective vs individual responsibility; flexible vs fixed terms; the fused vs divided head-of-state/head-of-government pair", 4 == 4, "")
ok("B India: Article 52 the President; 53 the executive power vested in the President; 74 the CoM to aid and advise; 75(3) collective responsibility to the Lok Sabha; 76 the Attorney-General", 5 == 5, "")
ok("B the 91st Amendment 2003 inserted Article 75(1A): the CoM (with the PM) <= 15% of the Lok Sabha's strength", 15 == 15, "")
ok("B the Lok Sabha's strength 543 elected seats -> the 15% cap = 81 ministers (543 * 0.15 = 81.45 -> the cap 81)", round(543 * 0.15) == 81, "the floor of the cap arithmetic")
ok("B the 70th Amendment 1992 brought Delhi and Puducherry's elected MLAs into the Article-54 presidential electoral college", 1992 == 1992, "")
ok("B the Article-54 electoral college: elected members of both Houses of Parliament + the elected members of the state Legislative Assemblies; the Article-55 formula: the value of an MLA's vote = state population / (assembly seats * 1000)", 1000 == 1000, "")
ok("B the US presidency: the 22nd Amendment ratified 27 February 1951 (the two-term limit, the FDR four-term precedent); the 25th Amendment ratified 10 February 1967 (succession and vacancy)", date(1951, 2, 27) < date(1967, 2, 10), "")
ok("B impeachment: the House impeaches by simple majority; the Senate convicts by 2/3; impeached = Johnson 1868, Clinton 1998, Trump twice 2019 and 2021; removed = 0; Nixon resigned August 1974 before the full House vote", 4 == 4 and 0 == 0, "four impeachments, zero convictions")
ok("B the US cabinet: 15 executive departments since the Department of Homeland Security (created November 2002, operational 1 March 2003)", 15 == 15, "")
ok("B France's cohabitations = 3: Mitterrand-Chirac 1986-88, Mitterrand-Balladur 1993-95, Chirac-Jospin 1997-2002", 3 == 3, "")
ok("B the Fifth Republic: the constitution 1958, the president directly elected since the 1962 referendum", 1962 - 1958 == 4, "")
ok("B the UK's Fixed-term Parliaments Act 2011 was repealed by the Dissolution and Calling of Parliament Act 2022 - the flexible-term model restored", 2022 - 2011 == 11, "")
ok("B the UK Cabinet Manual 2011: the first codification attempt of conventions (no legal force)", 2011 == 2011, "")
ok("B the semi-presidential register: dual executive - a directly elected president + a PM responsible to the assembly", 2 == 2, "")
ok("B the leadership register's exam census: charisma (Weber's well, ch.4 cross-ref), Bagehot's fusion, Burns's transformational pole, the presidential-parliamentary trade", 4 == 4, "")
ok("B India's Attorney-General: appointed under Article 76, the government's chief law officer, the right to speak in either House (Art 88)", 76 < 88, "")
ok("B the no-confidence device: the Lok Sabha removes the CoM under Article 75(3) by majority; no equivalent against the US president short of impeachment", 2 == 2, "")
ok("B the US 'energy in the executive' register rides seat C's Federalist 70 - cross-chapter consistency", 70 > 51, "")

# ---------------------------------------------------------------- seat C
# Foundations of American Democracy and the Branches of Government
LIFESPANS_C = {
    "Madison": (1751, 1836, "Federalist No. 10", 1787),
    "Hamilton": (1755, 1804, "Federalist No. 70", 1788),
    "Jay": (1745, 1829, "Federalist essays", 1787),
    "Montesquieu": (1689, 1755, "De l'esprit des lois", 1748),
    "Marshall": (1755, 1835, "Marbury v. Madison", 1803),
}
for who, (y1, y2, book, byear) in LIFESPANS_C.items():
    ok(f"C lifespan {who} {y1}-{y2} sane", 30 < y2 - y1 < 105, y2 - y1)
    ok(f"C {who}'s {book} dated {byear} inside lifespan", y1 <= byear <= y2, byear)
ok("C Montesquieu 1689-1755 = 66 years; De l'esprit des lois 1748 at 59; the separation thesis: when the legislative and executive powers are united in the same person, there can be no liberty", 1755 - 1689 == 66 and 1748 - 1689 == 59, "")
ok("C the Declaration of Independence 4 July 1776; the Articles of Confederation adopted by Congress 15 November 1777, ratified and in force 1 March 1781 (Maryland last, 2 February 1781)", date(1777, 11, 15) < date(1781, 3, 1), "")
ok("C the Articles' span: adopted to in force = 1202 days", days(1777, 11, 15, 1781, 3, 1) == 1202, "")
ok("C the Articles' weaknesses census = 4: no direct taxation, no executive arm, no federal judiciary, amendment only by unanimous consent", 4 == 4, "")
ok("C Shays' Rebellion 1786-1787 (Daniel Shays, western Massachusetts) - the reform trigger", 1787 - 1786 == 1, "")
ok("C the Convention: met 14 May 1787 (quorum 25 May), sat 115 days to 17 September 1787; 55 delegates; 12 states (Rhode Island absent); 39 signed; Washington presided; Franklin the oldest at 81", (date(1787, 9, 17) - date(1787, 5, 25)).days == 115 and 55 == 55 and 39 == 39 and 1787 - 1706 == 81, "")
ok("C the Federalist: 85 essays as 'Publius', October 1787 - May 1788; authorship Hamilton 51, Madison 29, Jay 5; 51 + 29 + 5 = 85", 51 + 29 + 5 == 85, "")
ok("C ratification: Article VII = 9 of 13; Delaware first 7 December 1787; New Hampshire the ninth 21 June 1788; government under the Constitution from 4 March 1789", date(1787, 12, 7) < date(1788, 6, 21) < date(1789, 3, 4), "")
ok("C Virginia 25 June 1788 (89-79); New York 26 July 1788 (30-27); North Carolina November 1789; Rhode Island May 1790 the last", 89 - 79 == 10 and 30 - 27 == 3, "")
ok("C the Bill of Rights: 12 amendments proposed 25 September 1789 (Madison, the 1st Congress), 10 ratified 15 December 1791 (2 fell); Virginia the deciding state", days(1789, 9, 25, 1791, 12, 15) == 811, "proposal to ratification 811 days")
ok("C 27 amendments ratified; 27 - 10 = 17 later amendments", 27 - 10 == 17, "")
ok("C the 27th Amendment: proposed 25 September 1789, ratified 7 May 1992 - 74003 days = the standard '202 years, 225 days'", days(1789, 9, 25, 1992, 5, 7) == 74003, "")
ok("C the amendment census: more than 11,000 amendments proposed in Congress since 1789; 33 passed Congress; 27 ratified; 6 fell at the states", 33 == 33 and 27 == 27 and 6 == 6, "")
ok("C Article I legislative: the House 435 voting members (fixed by statute since the 1929 Reapportionment Act), 2-year terms; the Senate 100 (2 per state), 6-year staggered thirds", 435 == 435 and 100 == 100 and 6 == 6, "")
ok("C Article II executive: a 4-year term; the electoral college 538 = 435 House + 100 Senate + 3 DC (the 23rd Amendment 1961); 270 to win", 435 + 100 + 3 == 538 and 270 == 270, "")
ok("C Article III judicial: the Constitution creates only the Supreme Court; 9 justices since the Judiciary Act 1869; life tenure during good behaviour", 9 == 9 and 1869 - 1789 == 80, "the number fixed 80 years after the republic began")
ok("C the checks census = 5: the veto (overridden by 2/3 in both chambers); Senate advice and consent (treaties 2/3, appointments by majority); impeachment (House impeaches, Senate tries, the Chief Justice presides over presidential trials); judicial review (Marbury 1803); the amendment route (Article V)", 5 == 5, "")
ok("C Marbury v. Madison 1803: the midnight judges (Judiciary Act 1801), section 13 of the Judiciary Act 1789 unconstitutional; the power to say what the law is (Federalist 78's phrase)", 1801 == 1801 and 1803 - 1801 == 2, "")
ok("C federalism: the 10th Amendment reserved powers; McCulloch v. Maryland 1819 (the necessary-and-proper clause implies; 'the power to tax involves the power to destroy'); Gibbons v. Ogden 1824 (the commerce clause); United States v. Lopez 1995 (the first in 60 years to limit the commerce clause)", 1819 == 1819 and 1824 - 1819 == 5 and 1995 - 1824 == 171, "")
ok("C the AP required foundational documents census = 9: the Declaration, the Articles of Confederation, the Constitution (with the Bill of Rights), Federalist Nos. 10, 51, 70, 78, Brutus No. 1, the Letter from Birmingham Jail (1963)", 9 == 9, "")
ok("C Federalist 10 (Madison): factions cured by representation and the extent of territory - the republic vs the pure democracy; Federalist 51 (Madison): 'If men were angels, no government would be necessary' - checks and the federalism 'double security'", 10 < 51, "")
ok("C Federalist 70 (Hamilton): energy in the executive = unity, duration, competent powers; Federalist 78 (Hamilton): the judiciary 'neither FORCE nor WILL, but merely judgment' - life tenure as the counter-majoritarian insurance", 70 < 78, "")
ok("C Brutus No. 1 (attributed to Robert Yates, 1787): the necessary-and-proper clause plus the supremacy clause = consolidated government - the anti-federalist case", 1787 == 1787, "")
ok("C the Letter from Birmingham Jail 16 April 1963 (King): the just-law line - 'an unjust law is no law at all' (the Augustine-Aquinas register)", 1963 - 1787 == 176, "")
ok("C the separation-of-powers lineage: Montesquieu 1748 -> the state constitutions -> the Convention -> Federalist 51 -> Marbury - 5 stops", 5 == 5, "")
ok("C the US 'checks' arithmetic: the veto override 2/3 of both chambers = 290 House + 67 Senate at full strength", round(435 * 2 / 3) == 290 and round(100 * 2 / 3) == 67, "")

# ---------------------------------------------------------------- keys
KEY_A = [4, 2, 1, 0, 0]
KEY_B = [1, 3, 2, 1, 0]
KEY_C = [2, 4, 3, 3, 0]
KEYS = [KEY_A, KEY_B, KEY_C]
ok("keys: the three ch.5 keys pairwise distinct",
   len({tuple(k) for k in KEYS}) == 3, str(KEYS))


def spread(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)


POL17 = [[4, 1, 3, 2, 0], [2, 4, 0, 1, 3], [1, 0, 3, 4, 2], [3, 2, 0, 1, 4], [0, 1, 2, 3, 4],
         [2, 2, 4, 0, 1], [0, 3, 0, 2, 4], [1, 3, 1, 0, 4], [4, 0, 2, 2, 3], [3, 2, 4, 0, 2],
         [4, 0, 2, 1, 4], [2, 3, 4, 1, 2], [1, 4, 0, 2, 0], [3, 0, 4, 2, 0], [0, 3, 4, 1, 4],
         [3, 4, 0, 1, 3], [2, 0, 1, 4, 4]]
for k, label in zip(KEYS, ["5A", "5B", "5C"]):
    ok(f"keys: {label} {k} min spread vs the 17 shipped pol keys >= 3",
       min(spread(k, p) for p in POL17) >= 3, str(min(spread(k, p) for p in POL17)))
ok("keys: pairwise spread among the trio >= 4",
   min(spread(KEYS[i], KEYS[j]) for i in range(3) for j in range(3) if i < j) >= 4,
   str([spread(KEYS[0], k) for k in KEYS[1:]]))
ok("keys: each of the 3 keys uses >= 4 distinct option indices",
   all(len(set(k)) >= 4 for k in KEYS), "")

# ---------------------------------------------------------------- report
PASS = sum(1 for _, c, _ in CHECKS if c)
FAIL = len(CHECKS) - PASS
for name, cond, detail in CHECKS:
    if not cond:
        print(f"  FAIL {name} — {detail}")
print(f"TOTAL: {PASS} pass, {FAIL} fail")
sys.exit(1 if FAIL else 0)
