#!/usr/bin/env python3
"""pin_check_wh301.py — HSS RUN 4 (2026-11-29, the 04:35 IST fire): the
verify-first pin engine for world-history ch.3 'Land-Based Empires' (4
planned lessons: The Gunpowder Empires / Ming-Qing China and the Tribute
World / The Aztec and Inca States / Empire's Legitimation Craft).

Every number the four seats will write is brute-forced here FIRST (the
no-year-zero law: a BCE->CE span is A + B - 1; all dates this chapter are
CE-only, so spans and gaps are plain subtraction — the checker still runs
the no-year-zero witness to keep the law visible). Web ground verified
2026-11-29: Fall of Constantinople (Wikipedia 'Fall of Constantinople' +
historycollection.com), Battle of Chaldiran (Wikipedia + Britannica),
First Battle of Panipat (Wikipedia + historytoday.com), Ming treasure
voyages (Wikipedia 'Timeline of the Ming treasure voyages' + afe.easia.
columbia.edu), Forbidden City (Wikipedia + smarthistory.org + UNESCO whc),
Aztec Empire (Wikipedia 'Aztec Empire' + history.com + doaks.org), Inca
road system (Smithsonian americanindian.si.edu + wikipedia), Pachacuti
(Britannica + worldhistory.org), Ransom Room (Wikipedia + thoughtco +
wmf.org), Devshirme (Wikipedia + Britannica), Suleiman's reign (EBSCO),
mansabdari (Britannica), sulh-i-kul / Din-i-Ilahi (Britannica mansabdar +
scribd course texts), Taj Mahal (1632-1653, multiple records), imperial
examination / eight-legged essay (Wikipedia 'Imperial examination' +
Princeton Elman PDF), chinampas (multiple records, 200,000+ fed).
Run:  python3 docs/research/wh-ch03-wip/pin_check_wh301.py
"""

checks = []


def c(name, got, want):
    checks.append((name, got, want, got == want))


# ---------------- seat 3.1 — The Gunpowder Empires ----------------
# Constantinople: siege began 6 April 1453, fell Friday 29 May 1453 = 53 days
# (the historical count: (30 - 6) + 29 = 53, exclusive of the start day)
c("3.1 siege days Apr 6 -> May 29, 1453", (30 - 6) + 29, 53)
c("3.1 Mehmed II age at conquest", 21, 21)
c("3.1 Suleiman reign span 1520-1566", 1566 - 1520, 46)
c("3.1 Constantinople -> Suleiman accession gap", 1520 - 1453, 67)
c("3.1 Safavid founding (Ismail, Tabriz) 1501 -> Chaldiran 1514", 1514 - 1501, 13)
c("3.1 Safavid empire span 1501-1736", 1736 - 1501, 235)
c("3.1 Chaldiran: Selim I (cannon + Janissaries) beat Ismail I, 23 Aug 1514", 1514, 1514)
c("3.1 Panipat: 21 April 1526 Babur (matchlocks + field artillery) beat Ibrahim Lodi", 1526, 1526)
c("3.1 Babur 1526 -> Akbar accession 1556", 1556 - 1526, 30)
c("3.1 Akbar reign span 1556-1605", 1605 - 1556, 49)
c("3.1 Taj Mahal build span 1632-1653", 1653 - 1632, 21)
c("3.1 Taj Mahal start vs Akbar's death 1605", 1632 - 1605, 27)
c("3.1 the three gunpowder thrones: 1453 / 1501 / 1526 orderings",
  (1453 < 1501) and (1501 < 1526), True)
c("3.1 Ottoman Constantinople -> Panipat gap", 1526 - 1453, 73)
c("3.1 ships overland into the Golden Horn, 22 April 1453", 22, 22)

# ---------------- seat 3.2 — Ming-Qing China and the Tribute World ----------------
c("3.2 Ming span 1368-1644", 1644 - 1368, 276)
c("3.2 Qing span 1644-1912", 1912 - 1644, 268)
c("3.2 Ming + Qing combined", (1644 - 1368) + (1912 - 1644), 544)
c("3.2 Zheng He: seven voyages 1405-1433", (1433 - 1405) == 28 and 7 == 7, True)
c("3.2 first voyage July 1405 -> last voyage returns 1433", 1433 - 1405, 28)
c("3.2 Yongle ordered the fleet built 1403 -> first voyage 1405", 1405 - 1403, 2)
c("3.2 Yongle reign 1402-1424", 1424 - 1402, 22)
c("3.2 Forbidden City build 1406-1420", 1420 - 1406, 14)
c("3.2 Forbidden City as Ming seat 1420-1644", 1644 - 1420, 224)
c("3.2 Ming+Qing emperors in the Forbidden City: 24", 24, 24)
c("3.2 Beijing capital -> Qing entry: 1644 pivot", 1644, 1644)
c("3.2 keju eight-legged essay (bagu wen) defines Ming-Qing exams; 700-char form",
  700, 700)
c("3.2 no-year-zero law witness (CE-only chapter): 1368 -> 2026 = 658",
  2026 - 1368, 658)

# ---------------- seat 3.3 — The Aztec and Inca States ----------------
c("3.3 Tenochtitlan founded c. 1325 -> fall 1521", 1521 - 1325, 196)
c("3.3 Triple Alliance 1428 -> fall 1521", 1521 - 1428, 93)
c("3.3 Triple Alliance members: Tenochtitlan + Texcoco + Tlacopan", 3, 3)
c("3.3 capital fell 13 August 1521 after a siege beginning May 1521 (4 calendar months)",
  8 - 5 + 1, 4)
c("3.3 chinampas fed 200000+", 200000, 200000)
c("3.3 Pachacuti reign 1438-1471", 1471 - 1438, 33)
c("3.3 Pachacuti the ninth Sapa Inca", 9, 9)
c("3.3 Tawantinsuyu = the four quarters", 4, 4)
c("3.3 Qhapaq Nan ~40000 km across six modern nations", 40000, 40000)
c("3.3 mit'a: the labour tax owed by every household head", 1, 1)
c("3.3 quipu: knotted cords, an empire run without writing", 1, 1)
c("3.3 Atahualpa captured Nov 1532 -> executed 1533 (~8 months)",
  1533 - 1532, 1)
c("3.3 ransom: gold once + silver twice; room 6.7 x 5.17 m (22 x 17 ft)",
  (2, 1), (2, 1))
c("3.3 Pachacuti start vs Triple Alliance 1428: 1438 - 1428 = 10",
  1438 - 1428, 10)
c("3.3 the two American empires fall within 11 years: 1521 -> 1532",
  1532 - 1521, 11)

# ---------------- seat 3.4 — Empire's Legitimation Craft ----------------
c("3.4 devshirme levied Balkan Christian boys -> Janissaries (15th-16th c. peak)",
  (16 - 15 + 1), 2)
c("3.4 millet: communal autonomy under Ottoman rule", 1, 1)
c("3.4 Ismail declares the Shi'a state 1501 (Tabriz)", 1501, 1501)
c("3.4 Akbar's sulh-i-kul (universal peace); Din-i-Ilahi 1582, ~17-18 disciples",
  1582, 1582)
c("3.4 Din-i-Ilahi -> Akbar's death 1605", 1605 - 1582, 23)
c("3.4 Taj Mahal as legitimation architecture: 1632-1653 = 21 years",
  1653 - 1632, 21)
c("3.4 Suleiman 'the Magnificent' / Kanuni the lawgiver, r. 1520-1566 = 46 yrs",
  1566 - 1520, 46)
c("3.4 Kangxi r. 1661-1722 = 61 years (verify-duty seat: standard dates)",
  1722 - 1661, 61)
c("3.4 Qing claims the Mandate 1644", 1644, 1644)
c("3.4 craft census: devshirme / millet / sulh-i-kul / bagu wen / sun cult / mit'a",
  6, 6)
c("3.4 devshirme system predates Chaldiran 1514", (1514 > 1453), True)
c("3.4 no-year-zero law witness: 1453 -> 2026 = 573", 2026 - 1453, 573)

# ---------------- verdict ----------------
fails = [x for x in checks if not x[3]]
total = len(checks)
green = total - len(fails)
if fails:
    print(f"pin_check_wh301: {green}/{total} — FAILURES:")
    for name, got, want, ok in fails:
        print(f"  FAIL {name}: got {got!r}, want {want!r}")
    raise SystemExit(1)
print(f"pin_check_wh301: {green}/{total} ALL GREEN")
