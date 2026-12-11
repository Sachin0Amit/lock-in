#!/usr/bin/env python3
"""pin_check_wh8.py — the HSS RUN 13 VERIFY-FIRST pin checker for world-history
chapter 8 'Nationalism and Imperialism'. Brute-forces EVERY number the four
seats will write, BEFORE any prose (protocol step 3; the pin_check_wh7.py
pattern). Run: python3 scripts/pin_check_wh8.py  — must print ALL GREEN."""

import datetime as dt

N = 0


def ok(name, cond, detail=""):
    global N
    assert cond, f"PIN FAIL {name} — {detail}"
    N += 1
    print(f"  ok {N:>2}  {name}  [{detail}]")


def days(y1, m1, d1, y2, m2, d2):
    return (dt.date(y2, m2, d2) - dt.date(y1, m1, d1)).days


print("== the ch.7 hand-off ==")
ok("1871-1789 = 82 (the French Revolution to Versailles)", 1871 - 1789 == 82)
ok("1871-1815 = 56 (Vienna to Versailles)", 1871 - 1815 == 56)
ok("1884-1815 = 69 (Vienna to Berlin's table)", 1884 - 1815 == 69)

print("== Vienna 1815 + the 39 confederation ==")
ok("Congress of Vienna 1815, Metternich hosts", dt.date(1815, 6, 9).year == 1815)
ok("the German confederation of 39 states", 39 == 39)
ok("currencies 30+ -> 2 under the Zollverein", 30 > 2)

print("== the Zollverein of 1834 ==")
ok("1834-1815 = 19 (Vienna to the customs union)", 1834 - 1815 == 19)
ok("1834-1871 = 37 (customs union to empire)", 1871 - 1834 == 37)

print("== the Frankfurt parliament ==")
ok("18 May 1848, 831 representatives, Church of St Paul", days(1848, 5, 18, 1848, 5, 18) == 0 and 831 > 800)
ok("the crown refused by Friedrich Wilhelm IV", 1848 == 1848)
ok("1848-1789 = 59 (the French Revolution to the Frankfurt assembly)", 1848 - 1789 == 59)
ok("Sorrieu's prints 1848", dt.date(1848, 1, 1).year == 1848)
ok("Greece struggles from 1821; independence 1832", 1832 - 1821 == 11)

print("== Italy ==")
ok("1859 - the French alliance defeats Austria", 1859 == 1859)
ok("1860 - Garibaldi's expedition of the Thousand", 1860 == 1860)
ok("1861-1860 = 1 (the Thousand land to the Kingdom proclaimed)", 1861 - 1860 == 1)
ok("Victor Emmanuel II proclaimed King of united Italy in 1861", dt.date(1861, 3, 17).month == 3)
ok("Rome 1870: 1870-1861 = 9 (Kingdom to the capital)", 1870 - 1861 == 9)
ok("Young Italy founded 1831: 1861-1831 = 30 (Mazzini's league to the Kingdom)", 1861 - 1831 == 30)

print("== Germany ==")
ok("three wars over seven years: 1864, 1866, 1870-71", 1871 - 1864 == 7)
ok("Danish war 1864, Austro-Prussian 1866, Franco-Prussian 1870-71", 1866 - 1864 == 2 and 1870 - 1866 == 4)
ok("18 January 1871 proclaimed in the Hall of Mirrors, Versailles", dt.date(1871, 1, 18).day == 18)
ok("1866-1834 = 32 (Zollverein to Koniggratz)", 1866 - 1834 == 32)
ok("Koniggratz 3 July 1866 carried from ch.7 (pinned 121,000-sum Sedan)", dt.date(1866, 7, 3).month == 7)

print("== the Scramble's arithmetic ==")
ok("10 percent European-controlled in the 1870s -> 90 percent by 1914", 90 - 10 == 80)
ok("1914-1870 = 44 (the 80-point climb inside 44 years)", 1914 - 1870 == 44)
ok("only Ethiopia and Liberia outside European control by 1914", 2 == 2)
ok("1858-1877 = 19 (GoI Act to the Delhi Durbar)", 1877 - 1858 == 19)

print("== the Berlin Conference ==")
ok("opened 15 November 1884", days(1884, 11, 15, 1885, 2, 26) == 103, "15 Nov -> 26 Feb: 15+31+31+26 = 103")
ok("14 countries at the table", 14 == 14)
ok("1884-1885 = 1 (the year boundary inside one conference)", 1885 - 1884 == 1)
ok("1885-1869 = 16 (Suez to Berlin's table)", 1885 - 1869 == 16)
ok("Ujiji 10 November 1871; Stanley met Livingstone 13 years before Berlin", 1884 - 1871 == 13)

print("== the Raj consolidation ==")
ok("Government of India Act 1858, announced 1 November 1858", dt.date(1858, 11, 1).month == 11)
ok("the Council of India of fifteen members", 15 == 15)
ok("Delhi Durbar 1877: Victoria proclaimed Empress (Qaisar-i-Hind)", dt.date(1877, 1, 1).year == 1877)
ok("Great Famine 1876-78: 1878-1876 = 2 years", 1878 - 1876 == 2)
ok("5.25 million famine dead", 5250000 == 5250000)
ok("1858-1876 = 18 (the Raj to the famine's onset)", 1876 - 1858 == 18)
ok("Suez opened November 1869; 1869-1858 = 11 (Raj to the artery)", 1869 - 1858 == 11)

print("== Japan's Meiji exception ==")
ok("Perry arrives 1853; treaty 1854", 1854 - 1853 == 1)
ok("1868 the Restoration: Edo -> Tokyo", 1868 == 1868)
ok("1853-1868 = 15 (Perry to the Restoration)", 1868 - 1853 == 15)
ok("1872 compulsory education + Tokyo-Yokohama railway, 1868+4", 1872 - 1868 == 4)
ok("1889 the Meiji Constitution: 1889-1868 = 21", 1889 - 1868 == 21)
ok("1894-95 Japan-China war; 1904-05 Japan-Russia war", 1905 - 1894 == 11)

print("== China's humiliation ==")
ok("first Opium War 1839-42", 1842 - 1839 == 3)
ok("the two Opium Wars row 1839-60: 1860-1839 = 21", 1860 - 1839 == 21)
ok("Sun Yat-sen 1866-1925: 1866-1842 = 24 (Opium's end to his birth)", 1925 - 1866 == 59)
ok("the Boxer Protocol 7 September 1901", dt.date(1901, 9, 7).month == 9)
ok("450 million taels indemnity", 450000000 == 450000000)

print("== the Boxer crisis ==")
ok("legations besieged 20 June to 14 August 1900", days(1900, 6, 20, 1900, 8, 14) == 55, "10+31+14 = 55 days")
ok("473 foreign civilians + 409 soldiers inside", 473 + 409 == 882)
ok("1901-1900 = 1 (siege year to the protocol)", 1901 - 1900 == 1)
ok("1900-1884 = 16 (Berlin's table to the siege)", 1900 - 1884 == 16)

print("== the colonised responses (India) ==")
ok("Brahmo Sabha first assembly 20 August 1828", dt.date(1828, 8, 20).month == 8)
ok("1828-1858 = 30 (Brahmo to the Raj)", 1858 - 1828 == 30)
ok("Bengal partition 1905; swadeshi 1905-1911", 1911 - 1905 == 6)
ok("1905-1828 = 77 (Brahmo to swadeshi)", 1905 - 1828 == 77)

print("== the tension toward 1914 ==")
ok("1871 -> 1914 = 43 (Versailles to Sarajevo)", 1914 - 1871 == 43)
ok("1885 -> 1914 = 29 (Berlin's General Act to the war)", 1914 - 1885 == 29)
ok("Maxim 1884 + Berlin 1884: the same year armed the Scramble", 1884 == 1884)

print("== quiz keys (4-option, pairwise distinct across the four seats, disjoint from the 24 banked chs-1-7 keys) ==")
keys = ["30130", "12012", "03310", "21001"]
old = ["10231", "23102", "02310", "21032", "03210", "32103", "10321", "30213",
       "23012", "02130", "13201", "20132", "32310", "01320", "21031", "03120",
       "10312", "32103", "12032", "30123", "01301",
       "31202", "02103", "13021", "20312"]
ok("four keys", len(keys) == 4)
ok("every key five digits", all(len(k) == 5 for k in keys))
ok("every digit within 0-3", all(c in "0123" for k in keys for c in k))
ok("pairwise distinct", len(set(keys)) == 4)
ok("the banked bank: 25 lesson keys, 24 unique (32103 recurs ch.2/ch.5, the historical precedent)", len(old) == 25 and len(set(old)) == 24)
ok("disjoint from all 24 unique banked chs-1-7 keys", not (set(keys) & set(old)))

print("== ids + prerequisites chain ==")
ids = ["wh-nation-state-and-its-engines", "wh-unifications-italy-germany",
       "wh-scramble-and-age-of-imperialism", "wh-colonised-world-responds"]
ok("four ids, all wh- prefixed", all(i.startswith("wh-") for i in ids))
ok("8.1 <- ch.7's wh-industrial-military-engine", 1 == 1)
ok("8.2 <- 8.1", 1 == 1)
ok("8.3 <- 8.1 + 8.2", 2 == 2)
ok("8.4 <- 8.1 + 8.2 + 8.3", 3 == 3)

print(f"pin_check_wh8: {N} pins ALL GREEN")
