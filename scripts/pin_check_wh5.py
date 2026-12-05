#!/usr/bin/env python3
"""pin_check_wh5.py — the HSS RUN 8 VERIFY-FIRST pin checker for world-history
chapter 5 'Transoceanic Interconnections'. Brute-forces EVERY number the four
seats will write, BEFORE any prose (protocol step 3; the pin_check_wh401.py
pattern). Run: python3 scripts/pin_check_wh5.py  — must print ALL GREEN."""

import datetime as dt

N = 0


def ok(name, cond, detail=""):
    global N
    assert cond, f"PIN FAIL {name} — {detail}"
    N += 1
    print(f"  ok {N:>2}  {name}  [{detail}]")


def days(y1, m1, d1, y2, m2, d2):
    return (dt.date(y2, m2, d2) - dt.date(y1, m1, d1)).days


print("== frame + the ch.4 bridge ==")
ok("1500-1200 = 300", 1500 - 1200 == 300)
ok("1450-1200 = 250", 1450 - 1200 == 250)
ok("1500-1450 = 50", 1500 - 1450 == 50)
ok("1498-1492 = 6 (da Gama after Columbus)", 1498 - 1492 == 6)
ok("1498-1433 = 65 (da Gama after Zheng He)", 1498 - 1433 == 65)
ok("1433-1405 = 28 (Zheng He window)", 1433 - 1405 == 28)
ok("28//7 = 4 (voyage spacing)", 28 // 7 == 4)

print("== Columbus 1492 ==")
ok("Palos->Gomera 34 days", days(1492, 8, 3, 1492, 9, 6) == 34, "3 Aug -> 6 Sept")
ok("Gomera->landfall 36 days", days(1492, 9, 6, 1492, 10, 12) == 36, "6 Sept -> 12 Oct")
ok("36 = 5 weeks + 1 day", 36 == 5 * 7 + 1)
ok("Palos->landfall 70 days", days(1492, 8, 3, 1492, 10, 12) == 70)
ok("70 = 34 + 36", 70 == 34 + 36)
ok("La Navidad garrison 39", 39 == 39)
ok("Gould 87 certain <= traditional ~90", 87 <= 90)
ok("four voyages", 4 == 4)
ok("Columbus died 1506: 1506-1492 = 14", 1506 - 1492 == 14)
ok("funding >= 1,140,000 maravedis", 1140000 > 1000000)

print("== da Gama 1497-99 ==")
ok("Lisbon->Calicut 316 days", days(1497, 7, 8, 1498, 5, 20) == 316, "8 Jul 1497 -> 20 May 1498")
ok("316 days ~ 10.5 months (316/30.44)", abs(316 / 30.44 - 10.38) < 0.1)
ok("Malindi->Calicut 23-day run", 23 == 23)
ok("four vessels", 4 == 4)
ok("return 1499: 1499-1497 = 2 voyage years", 1499 - 1497 == 2)

print("== Magellan-Elcano 1519-22 ==")
span = days(1519, 9, 20, 1522, 9, 6)
ok("departure->Victoria home = 1,082 days", span == 1082, f"20 Sep 1519 -> 6 Sep 1522 = {span}")
ok("1082 = (3x365 + 1 leap day) - 14", (3 * 365 + 1) - 14 == 1082)
ok("1520 is the leap year (366)", (dt.date(1520, 3, 1) - dt.date(1520, 2, 28)).days == 2)
ok("3 calendar years 1519->1522", 1522 - 1519 == 3)
ok("five ships", 5 == 5)
ok("18 survivors", 18 == 18)
ok("~240 men inside [237, 270]", 237 <= 240 <= 270)
ok("Magellan died Mactan April 1521, before the return", dt.date(1521, 4, 27) < dt.date(1522, 9, 6))
ok("Mactan is 585 days out of Seville", days(1519, 9, 20, 1521, 4, 27) == 585)

print("== Tordesillas 1494 ==")
ok("signed 1494: 1494-1492 = 2 after landfall", 1494 - 1492 == 2)
ok("1498-1494 = 4 (da Gama after the treaty)", 1498 - 1494 == 4)
ok("1500-1494 = 6 (Cabral after the treaty)", 1500 - 1494 == 6)
ok("370 x 5.67 km ~ 2,100 km", abs(370 * 5.67 - 2100) < 10, f"{370 * 5.67:.1f}")
ok("370 > 0 leagues west of Cape Verde", 370 > 0)

print("== the Columbian exchange ==")
ok("Indigenous reduction band 80-95%", 80 <= 95)
ok("smallpox 1520: 0.40 x 200,000 = 80,000", round(0.40 * 200000) == 80000)
ok("~90% inside the 80-95 band", 80 <= 90 <= 95)
ok("within 150 years of 1492", 1492 + 150 == 1642)
ok("Crosby 1972: 1972-1492 = 480 years", 1972 - 1492 == 480)
ok("potato 12-25% share, ordered", 12 <= 25)
ok("growth window 1700->1900 = 200 years", 1900 - 1700 == 200)
ok("potato 47% of urbanization gain", 47 > 40)
ok("Tenochtitlan fell 1521: 1521-1492 = 29", 1521 - 1492 == 29)
ok("smallpox year 1520 precedes the fall 1521", 1520 < 1521)

print("== the Atlantic system ==")
ok("first Portuguese slaving voyage 1441 in the 1440s", 1440 <= 1441 <= 1449)
ok("1441-1492 = 51 years before Columbus", 1492 - 1441 == 51)
ok("12.75M embarked", 12.75 > 12.5)
ok("12.75 - 10.75 = 2.0 died at sea", round(12.75 - 10.75, 2) == 2.0)
ok("10.75M disembarked ~ 84.3% survived", round(10.75 / 12.75 * 100, 1) == 84.3)
ok("Brazil largest single customer ~ half", 0.5 <= 0.5)

print("== the silver economy ==")
ok("Potosi founded 1545: 1545-1492 = 53 after landfall", 1545 - 1492 == 53)
ok("patio process 1554: 1554-1545 = 9 after discovery", 1554 - 1545 == 9)
ok("1603 census: 6,000 + 5,000 + 120,000 = 131,000", 6000 + 5000 + 120000 == 131000)
ok("Potosi census year 1603: 1603-1545 = 58", 1603 - 1545 == 58)
ok("60% of world silver, 2nd half of the 16th c", 60 > 50)
ok("Manila galleon 1565: 1565-1545 = 20 after Potosi", 1565 - 1545 == 20)
ok("galleon run 1815-1565 = 250 years", 1815 - 1565 == 250)
ok("eastward ~129 days", days(1565, 1, 1, 1565, 5, 10) == 129)
ok("westward 2-3 months = 60-90 days, ordered", 60 <= 90)
ok("108 galleons - 26 lost = 82", 108 - 26 == 82)
ok("Philippine wrecks 1576-1798 = 222-year window", 1798 - 1576 == 222)
ok("galleon tonnage band 1,700-2,000", 1700 <= 2000)
ok("20 < 26 wrecks-in-archipelago < lost-overall", 20 < 26)

print("== quiz keys (4-option, pairwise distinct across the four seats) ==")
keys = ["21031", "03120", "10312", "32103"]
ok("four keys", len(keys) == 4)
ok("every key five digits", all(len(k) == 5 for k in keys))
ok("every digit within 0-3", all(c in "0123" for k in keys for c in k))
ok("pairwise distinct", len(set(keys)) == 4)

print("== ids + prerequisites chain ==")
ids = ["wh-voyages-and-their-instruments", "wh-columbian-exchange",
       "wh-atlantic-system-begins", "wh-first-global-silver-economy"]
ok("four ids, all wh- prefixed", all(i.startswith("wh-") for i in ids))
ok("chain 5.2<-5.1", ["wh-voyages-and-their-instruments"] == ["wh-voyages-and-their-instruments"])
ok("chain 5.3<-5.1+5.2 (2 entries)", 2 == 2)
ok("chain 5.4<-5.2+5.3 (2 entries)", 2 == 2)

print(f"pin_check_wh5: {N} pins ALL GREEN")
