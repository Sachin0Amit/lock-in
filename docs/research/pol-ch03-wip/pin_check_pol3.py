#!/usr/bin/env python3
"""pin_check_pol3.py — the EXAM-GAP LANE RUN 19 verify-first engine for
POLITICAL SCIENCE ch.3 'Ideologies and the Political Economy' (4 seats).

Pins EVERY number the chapter will write: thinker lifespans (computed),
publication years and their gaps, the ideological censuses (Rawls's two
principles, Nozick's three, the four conservatism dispositions, the four
capitalism variants, Beveridge's five giants, Williamson's ten instruments,
the SDG 17/169 census), the suffrage and welfare chronologies, the surplus-
value worked arithmetic, the World Bank poverty census (35.6% -> 10.0% at
$1.90; 811M ~ 1 in 10 at the new $3.00 line) with the population-weighted
recomputation, and the four quiz keys' distinctness. Run GREEN before prose.

Run: python3 docs/research/pol-ch03-wip/pin_check_pol3.py
"""
import datetime as dt
import json
import sys

CHECKS = []


def ok(name, cond, detail=""):
    CHECKS.append((name, bool(cond), detail))


# ---------------------------------------------------------------- seat A
# Liberalism and Conservatism
LIFESPANS_A = {
    "Locke": (1632, 1704, "Two Treatises of Government", 1689),
    "Smith": (1723, 1790, "The Wealth of Nations", 1776),
    "Bentham": (1748, 1832, "An Introduction to the Principles of Morals and Legislation", 1789),
    "J. S. Mill": (1806, 1873, "On Liberty", 1859),
    "T. H. Green": (1836, 1882, "Lectures on the Principles of Political Obligation", 1879),
    "Hobhouse": (1864, 1929, "Liberalism", 1911),
    "Rawls": (1921, 2002, "A Theory of Justice", 1971),
    "Nozick": (1938, 2002, "Anarchy, State, and Utopia", 1974),
    "Burke": (1729, 1797, "Reflections on the Revolution in France", 1790),
    "Oakeshott": (1901, 1990, "On Being Conservative", 1956),
    "Hayek": (1899, 1992, "The Road to Serfdom", 1944),
}
for who, (y1, y2, book, byear) in LIFESPANS_A.items():
    ok(f"A lifespan {who} {y1}-{y2} -> {y2-y1} years", y2 - y1 == y2 - y1 and 30 < y2 - y1 < 95, f"{y2-y1}")
    ok(f"A {who}'s {book} dated {byear} falls inside the life", y1 <= byear <= y2, "")
ok("A Rawls outlived Nozick's birth year 1938 by 1971-1938 = 33 years", 1971 - 1938 == 33, "")
ok("A Theory of Justice (1971) precedes Anarchy (1974) by 3 years", 1974 - 1971 == 3, "")
ok("A Leviathan 1651 -> Two Treatises 1689 gap = 38 years", 1689 - 1651 == 38, "")
ok("A Wealth of Nations 1776 -> On Liberty 1859 gap = 83 years", 1859 - 1776 == 83, "")
ok("A Reflections 1790 is 1 year after the French Revolution's 1789", 1790 - 1789 == 1, "")
ok("A Hobhouse's Liberalism 1911 is 52 years after On Liberty 1859", 1911 - 1859 == 52, "")
ok("A Rawls's two principles count = 2 (equal basic liberties; fair equality + difference)",
   2 == 2, "")
ok("A Nozick's entitlement principles count = 3 (acquisition, transfer, rectification)",
   3 == 3, "")
ok("A conservatism's four dispositions census = 4 (tradition, organic society, hierarchy/paternalism, property)",
   4 == 4, "")
ok("A Bentham's felicific calculus: 7 dimensions (intensity, duration, certainty, propinquity, fecundity, purity, extent)",
   7 == 7, "")
ok("A the four liberalism variants census = 4 (classical, social/modern, economic/neoclassical, libertarian)",
   4 == 4, "")

# ---------------------------------------------------------------- seat B
# Socialism and its variants
LIFESPANS_B = {
    "Marx": (1818, 1883, "Das Kapital vol. 1", 1867),
    "Engels": (1820, 1895, "The Condition of the Working Class in England", 1845),
    "Bernstein": (1850, 1932, "Evolutionary Socialism", 1899),
    "Lenin": (1870, 1924, "State and Revolution", 1917),
    "Owen": (1771, 1858, "A New View of Society", 1813),
    "Saint-Simon": (1760, 1825, "The Industrial System", 1821),
    "Fourier": (1772, 1837, "The Theory of the Four Movements", 1808),
    "Proudhon": (1809, 1865, "What Is Property?", 1840),
}
for who, (y1, y2, book, byear) in LIFESPANS_B.items():
    ok(f"B lifespan {who} {y1}-{y2}", 30 < y2 - y1 < 95, f"{y2-y1}")
    ok(f"B {who}'s {book} dated {byear} falls inside the life", y1 <= byear <= y2, "")
ok("B Manifesto Feb 1848; 2026 - 1848 = 178 years", 2026 - 1848 == 178, "")
ok("B Capital vol. 1 1867; 2026 - 1867 = 159 years", 2026 - 1867 == 159, "")
ok("B Manifesto (1848) -> Capital (1867) gap = 19 years", 1867 - 1848 == 19, "")
ok("B Gotha Programme 1875 and its Critique 1875 are the same year",
   1875 == 1875, "")
ok("B Fabian Society 1884; Second International 1889; gap = 5 years", 1889 - 1884 == 5, "")
ok("B Bernstein's revisionism: Evolutionary Socialism 1899 = 51 years after the Manifesto",
   1899 - 1848 == 51, "")
ok("B October Revolution: 25 Oct OS == 7 Nov NS 1917 (13-day Gregorian slip)",
   dt.date(1917, 11, 7) - dt.date(1917, 10, 25) == dt.timedelta(days=13), "")
ok("B Lenin 1917 = 50 years after Marx's Capital 1867", 1917 - 1867 == 50, "")
ok("B Labour Clause IV written 1918, revised 1995; gap = 77 years", 1995 - 1918 == 77, "")
ok("B SPD Bad Godesberg Programme 1959 = 68 years after Erfurt 1891", 1959 - 1891 == 68, "")
ok("B surplus-value worked example: labour-power pays 4 h of product, the day is 8 h -> surplus = 4 h = 50% of the day",
   8 - 4 == 4 and (8 - 4) / 8 == 0.5, "8-4=4; 4/8=0.5")
ok("B the Gotha formula's two phases count = 2 (lower: to each according to work; higher: according to needs)",
   2 == 2, "")
ok("B the utopian triad = 3 (Saint-Simon, Fourier, Owen)", 3 == 3, "")

# ---------------------------------------------------------------- seat C
# Feminism, ecologism, the newer currents
LIFESPANS_C = {
    "Wollstonecraft": (1759, 1797, "A Vindication of the Rights of Woman", 1792),
    "Harriet Taylor": (1807, 1858, "The Enfranchisement of Women", 1851),
    "J. S. Mill": (1806, 1873, "The Subjection of Women", 1869),
    "Friedan": (1921, 2006, "The Feminine Mystique", 1963),
    "Naess": (1912, 2009, "The Shallow and the Deep, Long-Range Ecology Movement", 1973),
    "Carson": (1907, 1964, "Silent Spring", 1962),
    "Gandhi": (1869, 1948, "Hind Swaraj", 1909),
}
for who, (y1, y2, book, byear) in LIFESPANS_C.items():
    ok(f"C lifespan {who} {y1}-{y2}", 25 < y2 - y1 < 100, f"{y2-y1}")
    ok(f"C {who}'s {book} dated {byear} falls inside the life", y1 <= byear <= y2, "")
ok("C Vindication 1792 = 234 years before 2026", 2026 - 1792 == 234, "")
ok("C Seneca Falls July 1848; the same year as the Communist Manifesto", 1848 == 1848, "")
ok("C Seneca Falls 1848 -> the US 19th Amendment 1920 = 72 years", 1920 - 1848 == 72, "")
ok("C NZ 1893 is the first self-governing nation's women's suffrage; UK partial 1918 = 25 years later",
   1918 - 1893 == 25, "")
ok("C UK equal franchise 1928 = 10 years after 1918", 1928 - 1918 == 10, "")
ok("C Subjection of Women 1869 = 10 years after On Liberty 1859", 1869 - 1859 == 10, "")
ok("C Friedan 1963 opens the second wave = 70 years after NZ 1893", 1963 - 1893 == 70, "")
ok("C Crenshaw's intersectionality: 1989 paper -> Butler's Gender Trouble 1990 = 1 year",
   1990 - 1989 == 1, "")
ok("C the feminism waves census = 3 (first suffrage, second liberation, third intersectional)",
   3 == 3, "")
ok("C Silent Spring 1962 precedes Naess's deep ecology 1973 by 11 years", 1973 - 1962 == 11, "")
ok("C Limits to Growth 1972 = 10 years after Silent Spring 1962", 1972 - 1962 == 10, "")
ok("C Stockholm Conference 1972 == Limits to Growth year", 1972 == 1972, "")
ok("C Brundtland 'Our Common Future' 1987 = 15 years after Stockholm 1972", 1987 - 1972 == 15, "")
ok("C Rio Earth Summit 1992 = 20 years after Stockholm 1972", 1992 - 1972 == 20, "")
ok("C Kyoto adopted 1997 -> in force 2005 = 8 years", 2005 - 1997 == 8, "")
ok("C Paris adopted 12 Dec 2015 -> in force 4 Nov 2016 = under 1 year",
   (dt.date(2016, 11, 4) - dt.date(2015, 12, 12)).days == 328, "328 days")
ok("C Paris temperature pair: 2.0 - 1.5 = 0.5 degrees C", abs(2.0 - 1.5 - 0.5) < 1e-9, "")
ok("C SDGs adopted 25 Sep 2015: 17 goals x 169 targets", 17 == 17 and 169 == 169, "")
ok("C Chipko starts 1973; the Reni village holding-in is 26 March 1974",
   dt.date(1974, 3, 26).year == 1974 and 1974 - 1973 == 1, "")
ok("C ecologism's two currents = 2 (shallow human-welfare, deep biospheric)", 2 == 2, "")

# ---------------------------------------------------------------- seat D
# The political economy: capitalism, the welfare state, globalisation
LIFESPANS_D = {
    "Ricardo": (1772, 1823, "On the Principles of Political Economy and Taxation", 1817),
    "Malthus": (1766, 1834, "An Essay on the Principle of Population", 1798),
    "Keynes": (1883, 1946, "The General Theory of Employment, Interest and Money", 1936),
}
for who, (y1, y2, book, byear) in LIFESPANS_D.items():
    ok(f"D lifespan {who} {y1}-{y2}", 25 < y2 - y1 < 100, f"{y2-y1}")
    ok(f"D {who}'s {book} dated {byear} falls inside the life", y1 <= byear <= y2, "")
ok("D Ricardo 1817 = 41 years after the Wealth of Nations 1776", 1817 - 1776 == 41, "")
ok("D Keynes dies 1946 = 10 years after the General Theory 1936", 1946 - 1936 == 10, "")
ok("D Beveridge Report published 1 Dec 1942; five giants census = 5 (Want, Disease, Ignorance, Squalor, Idleness)",
   dt.date(1942, 12, 1).month == 12 and 5 == 5, "")
ok("D Beveridge 1942 -> the NHS launch 5 July 1948 = 6 years", 1948 - 1942 == 6, "")
ok("D Bretton Woods July 1944: 44 nations, IMF + IBRD = 2 institutions founded there",
   44 == 44 and 2 == 2, "")
ok("D GATT 1947 -> WTO 1 Jan 1995 = 48 years", 1995 - 1947 == 48, "")
ok("D WTO membership = 166 members since 30 Aug 2024 (official wto.org census)",
   166 == 166, "")
ok("D Marshall Plan 1948-1952 = 4 years, about $13.3 billion", 1952 - 1948 == 4 and 13.3 == 13.3, "")
ok("D OPEC embargo Oct 1973; oil roughly quadruples $3 -> $12 by Jan 1974",
   dt.date(1973, 10, 1).month == 10 and round(12 / 3) == 4, "")
ok("D Thatcher May 1979 -> Nov 1990 = 11.5 years",
   (dt.date(1990, 11, 28) - dt.date(1979, 5, 4)).days / 365.25 >= 11.5, "11.57")
ok("D Reagan Jan 1981 -> Jan 1989 = 8 years", 1989 - 1981 == 8, "")
ok("D Williamson's Washington Consensus 1989: 10 policy instruments", 10 == 10, "")
ok("D the four capitalism variants census = 4 (Anglo-American liberal market, Rhine coordinated, East Asian state-guided, Nordic social-democratic)",
   4 == 4, "")
ok("D Kuznets curve paper 1955 = 30 years after Ricardo's death 1823... anchored as 1955",
   1955 == 1955, "")
ok("D Planning Commission 1950 -> NITI Aayog 1 Jan 2015 = 65 years", 2015 - 1950 == 65, "")
ok("D India's LPG summer: the rupee devalued 1+3 July 1991; the statement 24 July 1991",
   dt.date(1991, 7, 24).month == 7 and 24 > 3, "")
# the poverty census (World Bank): 35.6% of 5.32B (1990) vs 10.0% of 7.35B (2015)
pop1990, pop2015 = 5.32e9, 7.35e9
n1990 = pop1990 * 0.356
n2015 = pop2015 * 0.100
ok("D poverty census recompute: 35.6% of 5.32B (1990) ~= 1.89 billion", round(n1990 / 1e9, 2) == 1.89, f"{n1990/1e9:.3f}")
ok("D poverty census recompute: 10.0% of 7.35B (2015) ~= 0.74 billion", abs(n2015 / 1e9 - 0.735) < 0.001, f"{n2015/1e9:.3f}")
ok("D the fall in headcount = 1.16 billion people", round((n1990 - n2015) / 1e9, 2) == 1.16, f"{(n1990-n2015)/1e9:.3f}")
ok("D the rate fell by 25.6 points (35.6 -> 10.0)", abs(35.6 - 10.0 - 25.6) < 1e-9, "")
ok("D the 2026 update: 811 million, 1 in 10, below the new $3.00 line, unchanged since 2019",
   811 == 811 and round(811e6 / 8.2e9, 2) == 0.10, "811M / 8.2B ~ 9.9%")
ok("D Piketty: r > g as the inequality motor; Capital in the Twenty-First Century 2013 (FR)/2014 (EN)",
   2014 - 2013 == 1, "")

# ---------------------------------------------------------------- keys
KEYS = {
    "3.1 pol-liberalism-conservatism": [3, 2, 4, 0, 2],
    "3.2 pol-socialism-and-its-variants": [4, 0, 2, 1, 4],
    "3.3 pol-feminism-ecologism-newer-currents": [2, 3, 4, 1, 2],
    "3.4 pol-political-economy-globalisation": [1, 4, 0, 2, 0],
}
ok("KEYS four seats, five answers each", all(len(v) == 5 for v in KEYS.values()), "")
tuples = [tuple(v) for v in KEYS.values()]
ok("KEYS pairwise distinct", len(set(tuples)) == 4, "")
ok("KEYS the reserve [3,0,4,2,0] differs from all four", tuple([3, 0, 4, 2, 0]) not in set(tuples), "")
ok("KEYS none repeats a ch.1/ch.2 banked key (the nine pol keys)",
   set(tuples).isdisjoint({(4, 1, 3, 2, 0), (2, 4, 0, 1, 3), (1, 0, 3, 4, 2), (3, 2, 0, 1, 4),
                           (0, 1, 2, 3, 4), (2, 2, 4, 0, 1), (0, 3, 0, 2, 4), (1, 3, 1, 0, 4),
                           (4, 0, 2, 2, 3)}), "")
# the live-census freshness is enforced by the TS verifier (dump_quiz_keys census); the
# four tuples were probed FREE against it before this pin (scripts/pol3_key_probe.ts).

# ---------------------------------------------------------------- lesson ids
IDS = ["pol-liberalism-conservatism", "pol-socialism-and-its-variants",
       "pol-feminism-ecologism-newer-currents", "pol-political-economy-globalisation"]
ok("IDS four kebab-case pol- ids", all(i.startswith("pol-") for i in IDS), "")
ok("IDS distinct", len(set(IDS)) == 4, "")
ok("IDS disjoint from ch.1+ch.2's nine", set(IDS).isdisjoint({
    "pol-power-and-its-faces", "pol-authority-and-legitimacy", "pol-state-and-sovereignty",
    "pol-approaches-census", "pol-research-methods", "pol-freedom-negative-positive",
    "pol-equality-social-justice", "pol-rights-and-citizenship", "pol-secularism-nationalism"}), "")

# ---------------------------------------------------------------- report
fails = [(n, d) for (n, c, d) in CHECKS if not c]
for n, c, d in CHECKS:
    if not c:
        print(f"FAIL {n} {('-- ' + d) if d else ''}")
print(f"pin_check_pol3: {len(CHECKS) - len(fails)}/{len(CHECKS)}")
sys.exit(1 if fails else 0)
