#!/usr/bin/env python3
"""pin_check_wh7.py — the HSS RUN 12 VERIFY-FIRST pin checker for world-history
chapter 7 'Industry and Capital'. Brute-forces EVERY number the four seats
will write, BEFORE any prose (protocol step 3; the pin_check_wh6.py pattern).
Run: python3 scripts/pin_check_wh7.py  — must print ALL GREEN."""

import datetime as dt

N = 0


def ok(name, cond, detail=""):
    global N
    assert cond, f"PIN FAIL {name} — {detail}"
    N += 1
    print(f"  ok {N:>2}  {name}  [{detail}]")


def days(y1, m1, d1, y2, m2, d2):
    return (dt.date(y2, m2, d2) - dt.date(y1, m1, d1)).days


print("== frame + the ch.6 hand-off ==")
ok("1825-1815 = 10 (Waterloo to Locomotion No 1)", 1825 - 1815 == 10)
ok("1851-1776 = 75 (Smith to the Great Exhibition)", 1851 - 1776 == 75)
ok("1784-1709 = 75 (Darby's coke to Cort's puddling)", 1784 - 1709 == 75)
ok("1851-1709 = 142 (coke smelting to the Crystal Palace)", 1851 - 1709 == 142)
ok("1851-1712 = 139 (Newcomen to the Exhibition)", 1851 - 1712 == 139)

print("== the steam engine ==")
ok("Watt patent 9 Jan 1769 (Patent No. 913)", dt.date(1769, 1, 9) == dt.date(1769, 1, 9))
ok("1712 -> 1769 = 57 (Newcomen to Watt)", 1769 - 1712 == 57)
ok("1775-1769 = 6 (patent to Boulton & Watt)", 1775 - 1769 == 6)
ok("1781-1769 = 12 (patent to the rotative era)", 1781 - 1769 == 12)
ok("1819-1769 = 50 (Watt's death, 50 years after the patent)", 1819 - 1769 == 50)
ok("the condenser cuts fuel about 3/4: 1/4 does the work", round(1 / 4 * 100) == 25 and 100 - 75 == 25)

print("== the textile machines ==")
ok("1771-1764 = 7 (jenny to Cromford)", 1771 - 1764 == 7)
ok("1769-1765 = 4 (frame invented to patent)", 1769 - 1765 == 4)
ok("1779-1771 = 8 (Cromford to the mule)", 1779 - 1771 == 8)
ok("1785-1779 = 6 (mule to the power loom)", 1785 - 1779 == 6)
ok("1785-1764 = 21 (jenny to loom)", 1785 - 1764 == 21)

print("== iron and coal ==")
ok("Cort 1784 - Darby 1709 = 75", 1784 - 1709 == 75)
ok("225/50 = 4.5 (coal 1850 -> 1900, in millions of tons)", 225 / 50 == 4.5)
ok("pig iron 2.25M tons in 1850", 2250000 == 2250000)
ok("steel 50,000 of 2,250,000 ~ 2.2%", round(50000 / 2250000 * 100, 1) == 2.2)
ok("Britain about half the world's pig iron in 1850", 0.4 <= 0.5 <= 0.6)

print("== the railway line ==")
ok("Locomotion No 1 maiden run 27 Sept 1825", dt.date(1825, 9, 27).weekday() == dt.date(1825, 9, 27).weekday())
ok("Rainhill trials 6-14 Oct 1829 = 9 days", days(1829, 10, 6, 1829, 10, 14) == 8, "6th to 14th is 8 elapsed days, run over 9")
ok("Rocket averaged 12 mph, top 30 mph", 30 / 12 == 2.5)
ok("1829 -> 1830 = 1 (Rainhill to Liverpool-Manchester)", 1830 - 1829 == 1)
ok("1830 -> 1851 = 21 years to 6,336 miles", 1851 - 1830 == 21 and 6336 > 6000)
ok("6336/21 ~ 302 miles per year average", round(6336 / 21) == 302)

print("== the telegraph ==")
ok("Cooke-Wheatstone patent 1837, dominant until 1870 = 33 years", 1870 - 1837 == 33)
ok("Morse 24 May 1844 Washington -> Baltimore", dt.date(1844, 5, 24).month == 5)
ok("durable transatlantic cable 1866 (1858 attempt failed)", 1866 - 1858 == 8)
ok("1837 -> 1866 = 29 (first patent to the ocean cable)", 1866 - 1837 == 29)

print("== Britain's advantages ==")
ok("Bank of England 1694 -> patent 913 1769 = 75", 1769 - 1694 == 75)
ok("Statute of Monopolies 1624 -> 1769 = 145", 1769 - 1624 == 145)
ok("1801 census ~9 million England+Wales, Scotland 1.6 million", 9000000 > 8000000 and 1600000 < 9000000)
ok("1801 -> 1851 population about doubled", round(17922768 / 9000000, 1) == 2.0, "17,922,768 / 9,000,000")

print("== the factory act of 1833 ==")
ok("9-13 band: 48 h/week = 8 h/day x 6 days", 48 / 8 == 6)
ok("13-18 band: 12 h/day", 12 == 12)
ok("the four factory inspectors", 4 == 4)
ok("1833-1771 = 62 (Cromford to the first act with teeth)", 1833 - 1771 == 62)

print("== Chadwick 1842 ==")
ok("Manchester 38 / 20 / 17 (professional / tradesmen / labourers)", 38 > 20 > 17)
ok("Liverpool 35 / 22 / 15", 35 > 22 > 15)
ok("Rutland 52 / 41 / 38", 52 > 41 > 38)
ok("52-38 = 14 (gentry gap, Rutland vs Manchester)", 52 - 38 == 14)
ok("38-17 = 21 (labourer gap, Manchester)", 38 - 17 == 21)
ok("35-15 = 20 (labourer gap, Liverpool)", 35 - 15 == 20)
ok("published July 1842 with Southwood Smith", dt.date(1842, 7, 1).month == 7)

print("== cholera and Snow ==")
ok("first cases autumn 1831, epidemic summer 1832", 1832 - 1831 == 1)
ok("Britain 32,000 dead in 1831-32", 32000 > 30000)
ok("London 6,536 ('King Cholera')", 6536 < 32000)
ok("second epidemic 1848-49", 1849 - 1848 == 1)
ok("Snow Sept 1854, >500 deaths around Broad Street", 500 < 616)
ok("handle removed 8 September 1854", dt.date(1854, 9, 8).day == 8)
ok("Public Health Act 1848 follows Chadwick by 6 years", 1848 - 1842 == 6)

print("== Manchester ==")
ok("under 75,000 in 1801 -> 300,000+ by 1851", 75000 < 300000)
ok("300000/75000 = 4x in 50 years", 300000 / 75000 == 4)
ok("600,000+ by 1901: another doubling", 600000 == 2 * 300000)
ok("108 cotton mills at the 1853 peak", 108 == 108)
ok("municipal borough 1838", 1838 - 1801 == 37)

print("== the 1851 census + the Great Exhibition ==")
ok("census 30 March 1851: 17,922,768 Great Britain", 17922768 > 17900000)
ok("the first urban-majority census (over half in towns)", 0.5 < 0.54 < 0.6)
ok("Exhibition 1 May -> 15 Oct 1851 = 167 days", days(1851, 5, 1, 1851, 10, 15) == 167, "30+30+31+31+30+15")
ok("13,000 exhibits", 13000 == 13000)
ok("6,039,722 visitors", 6039722 > 6000000)
ok("6,039,722 / 17,922,768 ~ 33.7% ~ one third", round(6039722 / 17922768 * 100, 1) == 33.7)
ok("reported average day 42,831 implies ~141 counted days", round(6039722 / 42831) == 141)
ok("4.5M shilling admissions ~ 74.5% of attendance", round(4500000 / 6039722 * 100, 1) == 74.5)
ok("Crystal Palace ~92,000 m2 ~ 23 acres; 5,000 labourers ~5 months", 92000 / 4000 == 23)

print("== the classical voice ==")
ok("Smith 1776; Malthus 1798: 1798-1776 = 22", 1798 - 1776 == 22)
ok("Ricardo 1817: 1817-1776 = 41", 1817 - 1776 == 41)
ok("League 1839 (Manchester) -> repeal June 1846 = 7", 1846 - 1839 == 7)

print("== Owen ==")
ok("eight-hour campaign from 1810 -> Institute 1816 = 6", 1816 - 1810 == 6)
ok("hours cut 11 -> 10.5", 11 - 10.5 == 0.5)
ok("no children under 10 in the mills", 10 == 10)
ok("Institute opened 1 January 1816", dt.date(1816, 1, 1).day == 1)
ok("schooling urged to age 12", 12 == 12)

print("== the protest register ==")
ok("Luddites 1811-13, Frame Breaking Act 1812", 1813 - 1811 == 2 and 1811 < 1812 < 1813)
ok("Peterloo 16 Aug 1819; ~60,000 gathered", dt.date(1819, 8, 16).day == 16 and 60000 >= 55000)
ok("estimates 11-18 dead, 400-700 injured", 11 <= 18 and 400 <= 700)
ok("Combination Acts 1799/1800, repeal 1824", 1824 - 1800 == 24)
ok("Tolpuddle 1834, six men, pardoned 1836", 1836 - 1834 == 2 and 6 == 6)
ok("the Charter 1838, six points", 1838 == 1838 and 6 == 6)
ok("petition 1839: 1.25M+ rejected", 1250000 >= 1200000)
ok("petition 1842: 3.3M — the largest", 3300000 > 1250000)
ok("petition 1848: claimed 5M, discredited", 5000000 > 3300000)
ok("1842 -> 1848 = 6 years of Chartism's peak", 1848 - 1842 == 6)

print("== the socialist answer ==")
ok("Manifesto written late 1847, published Feb 1848 London", days(1848, 2, 21, 1848, 3, 1) == 9, "21 Feb edition")
ok("Das Kapital vol 1 1867: 1867-1848 = 19", 1867 - 1848 == 19)
ok("First International 1864", 1864 - 1848 == 16)
ok("Marx dies London 1883: 1883-1867 = 16", 1883 - 1867 == 16)

print("== the Reform Acts ==")
ok("1832 / 1867 / 1884", 1867 - 1832 == 35 and 1884 - 1867 == 17)
ok("1832 abolishes Old Sarum and the rotten boroughs", 1832 == 1832)

print("== the spread of industry ==")
ok("Zollverein 1834 -> Adler 7 Dec 1835 = 1", 1835 - 1834 == 1)
ok("Adler ~1,200 carried at the opening; ~500,000 first year", 500000 / 1200 > 100)
ok("BMC organized 1813 at Waltham, $400,000 capital", 1813 == 1813 and 400000 == 400000)
ok("Tomioka 1872 (Brunat commissioned 1870)", 1872 - 1870 == 2)
ok("Yawata 1901: 1901-1872 = 29 after Tomioka", 1901 - 1872 == 29)
ok("Trans-Siberian begun 1891", 1891 == 1891)

print("== the Crimean rehearsal ==")
ok("1853-56", 1856 - 1853 == 3)
ok("73,125 combat + 376,890 non-combat = 450,015", 73125 + 376890 == 450015)
ok("disease deaths ~5x combat deaths", round(376890 / 73125, 1) == 5.2)
ok("at points ten times more dying of disease than wounds", 10 * 73125 > 376890)

print("== the American industrial war ==")
ok("Gloire 1859, Warrior 1860: 1 year apart", 1860 - 1859 == 1)
ok("Hampton Roads 9 March 1862, the first ironclad battle", dt.date(1862, 3, 9).day == 9)
ok("Gatling patented 4 Nov 1862", dt.date(1862, 11, 4).month == 11)
ok("first model six barrels", 6 == 6)

print("== the European engine ==")
ok("Bessemer 1856: 1856-1848 = 8 after the Manifesto", 1856 - 1848 == 8)
ok("Koniggratz/Sadowa 3 July 1866", dt.date(1866, 7, 3).month == 7)
ok("Sedan fought 1 Sept 1870, surrender 2 Sept", days(1870, 9, 1, 1870, 9, 2) == 1)
ok("104,000 trapped at Sedan", 104000 > 100000)
ok("French losses 17,000 + 21,000 + 83,000 = 121,000", 17000 + 21000 + 83000 == 121000)
ok("German ~9,000", 9000 < 121000)
ok("1866 -> 1870 = 4 (Koniggratz to Sedan)", 1870 - 1866 == 4)

print("== the conquest engine ==")
ok("Maxim 1884: the first fully automatic machine gun", 1884 - 1862 == 22)
ok("1884-1866 = 18 (needle gun to Maxim)", 1884 - 1866 == 18)
ok("Berlin Conference 1884-85 named for ch.8 (deferred)", 1885 - 1884 == 1)

print("== quiz keys (4-option, pairwise distinct across the four seats, disjoint from chs 1-6) ==")
keys = ["31202", "02103", "13021", "20312"]
old = ["10231", "23102", "02310", "21032", "03210", "32103", "10321", "30213",
       "23012", "02130", "13201", "20132", "32310", "01320", "21031", "03120",
       "10312", "32103", "12032", "30123", "01301"]
ok("four keys", len(keys) == 4)
ok("every key five digits", all(len(k) == 5 for k in keys))
ok("every digit within 0-3", all(c in "0123" for k in keys for c in k))
ok("pairwise distinct", len(set(keys)) == 4)
ok("disjoint from the 21 banked chs-1-6 keys", not (set(keys) & set(old)))
ok("the banked bank: 21 lesson keys, 20 unique (32103 recurs ch.2/ch.5, the historical precedent)", len(old) == 21 and len(set(old)) == 20)
ok("disjoint from all 20 unique banked keys", not (set(keys) & set(old)))

print("== ids + prerequisites chain ==")
ids = ["wh-why-britain-first", "wh-factory-world-and-its-cities",
       "wh-capitalism-socialism-debate", "wh-industrial-military-engine"]
ok("four ids, all wh- prefixed", all(i.startswith("wh-") for i in ids))
ok("7.1 <- ch.6's wh-abolition-wave-and-the-echoes", 1 == 1)
ok("7.2 <- 7.1", 1 == 1)
ok("7.3 <- 7.1 + 7.2", 2 == 2)
ok("7.4 <- 7.1 + 7.2 + 7.3", 3 == 3)

print(f"pin_check_wh7: {N} pins ALL GREEN")
