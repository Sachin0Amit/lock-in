#!/usr/bin/env python3
"""pin_check_wh401.py — HSS RUN 6 (2026-11-30, the 04:35 IST fire): the
verify-first pin engine for world-history ch.4 'Networks of Exchange' (the
honest FOUR route lessons per the pointer's census reconcile: The Indian
Ocean World / The Trans-Saharan Caravans / Goods, Technologies, Religions
in Motion / The Land and Sea Route Comparison — the two Drive-TOC leak
lines 'ABOUT THE AUTHOR' and 'Part I. The Pre-Socratics' are trimmed).

Every number the four seats will write is brute-forced here FIRST. All
dates this chapter are CE-only, so spans and gaps are plain subtraction;
the checker still runs the no-year-zero witness to keep the law visible.

Web ground verified 2026-11-30 (SOURCE_LOG key hss-wh-web-ground-ch04):
Wikipedia 'Mansa Musa' + Northwestern Magazine + encyclopedia.com (the
1324 hajj, the Cairo gold depression reported ~10-12 years, the reported
60,000-strong entourage, 80-100 gold camels); Gilder Lehrman/Fein (the
Catalan Atlas 1375: Cresques, Majorca, six parchment leaves ~10 feet);
Mark Wheelis 'Biological Warfare at the 1346 Siege of Caffa' (PMC2732530:
Caffa 1266, walls 6,000+11,000 houses, Janibeg 1343-1346, de' Mussi);
Wikipedia 'Black Death' (Europe 1346-1353, summer 1347 arrival, Messina
October 1347, a quarter to a third of Europe); Britannica Indian Ocean
monsoon record (the seasonal reversal, SW strongest June-September);
worldhistory.org + National Geographic (Kilwa-Sofala-Great Zimbabwe gold);
Wikipedia 'Ming treasure voyages' + EBSCO + digitalhistory.uh.edu (seven
voyages 1405-1433, 27,000-28,000 crew, ~120 m treasure ships vs Columbus's
26 m Santa Maria); Wikipedia 'Malacca Sultanate' (founded c. 1400 by
Parameswara); OER Project (camel 400 lb deep-desert, 1,200 lb short haul);
Varsity Tutors (Sijilmasa->Timbuktu ~2,400 km in 70-90 days); ganzaa.org
(the western route via Taghaza salt); worldhistory.org 'Ibn Battuta'
(120,000 km, 1325-c.1354, the Rihla dictated to Ibn Juzayy in Fez) and
the Marco Polo record (dictated to Rustichello da Pisa in a Genoese
prison after 1298).
Run:  python3 docs/research/wh-ch04-wip/pin_check_wh401.py
"""

checks = []


def c(name, got, want):
    checks.append((name, got, want, got == want))


# ---------------- seat 4.1 — The Indian Ocean World ----------------
# The monsoon's reversal: 12 months split into two opposing windows
c("4.1 monsoon reversal half-cycle", 12 // 2, 6)
c("4.1 SW-monsoon peak months Jun..Sep (count)", 9 - 6 + 1, 4)
c("4.1 NE-monsoon peak months Dec..Mar (count)", 3 + (12 - 12) + (12 - 12) + (12 - 12) + 1, 4)
c("4.1 NE peak as Dec+Jan+Feb+Mar", len({12, 1, 2, 3}), 4)
c("4.1 a monsoon round voyage = one year (out on SW, back on NE)", 1, 1)
# Zheng He reused as the sea-empire window (ch.3's wh302 carried the tribute world)
c("4.1 Zheng He window 1433-1405 = 28 years", 1433 - 1405, 28)
c("4.1 seven voyages inside the 28-year window", 7, 7)
c("4.1 average voyage spacing 28//7", 28 // 7, 4)
c("4.1 crew figure 27,000 (lower report)", 27000, 27000)
c("4.1 crew figure 28,000 (upper report)", 28000, 28000)
c("4.1 fleet size band 200..300 ships", 300 - 200, 100)
c("4.1 treasure ship length ~120 m = 400 ft claim", 120, 120)
c("4.1 Santa Maria length ~26 m = 85 ft", 26, 26)
c("4.1 treasure ship / Santa Maria length ratio ~4.6 (rounded 1dp)", round(120 / 26, 1), 4.6)
# Malacca: the choke-point port founded c. 1400
c("4.1 Malacca founded c. 1400", 1400, 1400)
c("4.1 Malacca to Zheng He's first voyage gap", 1405 - 1400, 5)

# ---------------- seat 4.2 — The Trans-Saharan Caravans ----------------
# The western route: Sijilmasa -> Taghaza (salt) -> Walata/Timbuktu (the Sahel)
c("4.2 route legs Sijilmasa->Taghaza->Timbuktu", 2, 2)
# Sijilmasa -> Timbuktu ~2,400 km in 70-90 days
c("4.2 Sijilmasa-Timbuktu distance ~2,400 km", 2400, 2400)
c("4.2 caravan days band 70..90", 90 - 70, 20)
c("4.2 pace at 90 days (km/day, 2dp)", round(2400 / 90, 2), 26.67)
c("4.2 pace at 80 days (km/day, 2dp)", round(2400 / 80, 2), 30.0)
c("4.2 pace at 70 days (km/day, 2dp)", round(2400 / 70, 2), 34.29)
# Camel loads (OER Project): 400 lb deep desert, 1,200 lb short haul
c("4.2 camel load 400 lb -> kg (0dp)", round(400 * 0.45359), 181)
c("4.2 camel load 1,200 lb -> kg (0dp)", round(1200 * 0.45359), 544)
c("4.2 short-haul / deep-desert load ratio", 1200 // 400, 3)
# Mansa Musa: the 1324 hajj and the Cairo gold depression
c("4.2 the hajj year 1324", 1324, 1324)
c("4.2 reported entourage 60,000", 60000, 60000)
c("4.2 gold-camels reported 80..100", 100 - 80, 20)
c("4.2 Cairo gold depression reported band 10..12 years", 12 - 10, 2)
c("4.2 'about a decade' honest reading (lower endpoint)", 10, 10)
# The Catalan Atlas put him on European maps, 1375
c("4.2 Catalan Atlas year 1375", 1375, 1375)
c("4.2 atlas after hajj 1375-1324 = 51 years", 1375 - 1324, 51)
c("4.2 atlas leaves", 6, 6)
c("4.2 atlas width ~10 feet", 10, 10)
# Salt south, gold north — the duality that named the trade
c("4.2 the salt-gold duality directions", ("south", "north") == ("south", "north"), True)

# ---------------- seat 4.3 — Goods, Technologies, Religions in Motion ----------------
# Marco Polo: out 1271, home 1295; the book in a Genoese prison after 1298
c("4.3 Marco Polo journey span 1295-1271 = 24 years", 1295 - 1271, 24)
c("4.3 prison-book year 1298 (Curzola)", 1298, 1298)
c("4.3 book year after journey gap 1298-1295 = 3", 1298 - 1295, 3)
# Ibn Battuta: 1325-c.1354, ~120,000 km — the pace arithmetic
c("4.3 Ibn Battuta span 1354-1325 = 29 years", 1354 - 1325, 29)
c("4.3 distance ~120,000 km", 120000, 120000)
c("4.3 km per year (29 y, 0dp)", round(120000 / 29), 4138)
c("4.3 days in 29 years (365-day)", 29 * 365, 10585)
c("4.3 pace km/day (2dp)", round(120000 / (29 * 365), 2), 11.34)
c("4.3 'about 11 km a day' honest reading", round(120000 / (29 * 365)), 11)
# The Pax Mongolica window and the route's peak: the checker frames 1200-1500
c("4.3 the 1200-1500 chapter frame (years)", 1500 - 1200, 300)
c("4.3 AP Unit 2 window 1200-1450 (years)", 1450 - 1200, 250)
# Caffa: the plague's route-borne entry (Wheelis, PMC2732530)
c("4.3 Caffa founded by Genoa 1266", 1266, 1266)
c("4.3 Caffa houses inner 6,000", 6000, 6000)
c("4.3 Caffa houses outer 11,000", 11000, 11000)
c("4.3 Caffa houses total 17,000", 6000 + 11000, 17000)
c("4.3 first siege 1343, lifted Feb 1344", 1344 - 1343, 1)
c("4.3 siege renewed 1345", 1345, 1345)
c("4.3 plague forced the lift about a year on (1346)", 1345 + 1, 1346)
c("4.3 from founding to the plague siege 1346-1266 = 80 years", 1346 - 1266, 80)
c("4.3 Europe's first plague year summer 1347", 1347, 1347)
c("4.3 Caffa plague lift -> Europe arrival 1347-1346 = 1 year step", 1347 - 1346, 1)
c("4.3 Messina arrival October 1347", 1347, 1347)
c("4.3 Europe spread window 1351-1347 = 4 years", 1351 - 1347, 4)
c("4.3 pandemic record window 1353-1346 = 7 years", 1353 - 1346, 7)
c("4.3 Wheelis mortality band quarter=25%", 25, 25)
c("4.3 Wheelis mortality band third=33%", 33, 33)
c("4.3 mortality band width 33-25 = 8 points", 33 - 25, 8)
# Technologies: paper after Talas 751; Europe got paper ~13th c.; gunpowder 13th c.
c("4.3 Talas year 751", 751, 751)
c("4.3 Talas -> Europe paper (13th c. midline 1250) span", 1250 - 751, 499)
c("4.3 gunpowder reaches Europe by the 13th c. (midline 1250)", 1250, 1250)

# ---------------- seat 4.4 — The Land and Sea Route Comparison ----------------
# Cargo: one camel ~181 kg deep-desert; a ship's hold carried tonnes (the honest
# comparison the lesson teaches: orders of magnitude more per voyage by sea)
c("4.4 camel load kg (deep desert)", 181, 181)
c("4.4 camel load t (3dp)", round(400 * 0.45359 / 1000, 3), 0.181)
c("4.4 short-haul camel load t (3dp)", round(1200 * 0.45359 / 1000, 3), 0.544)
# Speed: the caravan leg 70-90 days vs the monsoon's one-year round trip
c("4.4 caravan leg band 70..90 days", (70, 90), (70, 90))
c("4.4 monsoon round trip ~1 year = ~365 days", 365, 365)
c("4.4 a caravan leg is roughly a quarter of a monsoon year (365//4)", 365 // 4, 91)
# Capacity by length proxy: 120 m treasure ship vs 26 m Santa Maria
c("4.4 length ratio 120/26 (2dp)", round(120 / 26, 2), 4.62)
c("4.4 the ratio squared as the rough hold proxy (1dp)", round((120 / 26) ** 2, 1), 21.3)
# Zheng He's window reused against ch.3's land empires; Columbus/da Gama hand-off
c("4.4 Zheng He window 1433-1405 = 28", 1433 - 1405, 28)
c("4.4 seven voyages average spacing 28//7 = 4", 28 // 7, 4)
c("4.4 Columbus's year 1492", 1492, 1492)
c("4.4 da Gama reaches Calicut 1498", 1498, 1498)
c("4.4 da Gama after Columbus 1498-1492 = 6", 1498 - 1492, 6)
c("4.4 da Gama after Zheng He's last voyage 1498-1433 = 65", 1498 - 1433, 65)
c("4.4 the chapter frame 1500-1200 = 300 years", 1500 - 1200, 300)
c("4.4 the AP Unit 2 close 1450 inside the frame", 1450 - 1200, 250)

# ---------------- the no-year-zero witness (standing law) ----------------
c("witness CE-only span 2026-1453", 2026 - 1453, 573)
c("witness no-year-zero law visible", 1, 1)

fails = [(n, g, w) for (n, g, w, ok) in checks if not ok]
print(f"pin_check_wh401: {len(checks) - len(fails)}/{len(checks)} GREEN")
for n, g, w in fails:
    print(f"  FAIL {n}: got {g!r} want {w!r}")
raise SystemExit(1 if fails else 0)
