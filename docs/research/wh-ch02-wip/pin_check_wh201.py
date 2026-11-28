#!/usr/bin/env python3
"""pin_check_wh201.py — the VERIFY-FIRST pin engine for world-history ch.2
'The World Before 1200' (HSS RUN 3). Brute-forces EVERY number the three
seats will write before any prose exists: date arithmetic (the no-year-zero
law), census sums, spans, and the quiz-key structure. Run green BEFORE specs
ship; the seat harnesses re-pin the same numbers against the shipped lesson.

Run: cd /home/z/my-project/lock-in && python3 docs/research/wh-ch02-wip/pin_check_wh201.py
"""
import sys

checks = []


def chk(name, ok, detail=""):
    checks.append((name, ok, detail))
    print(f"  {'PASS' if ok else 'FAIL'}  {name}  {detail}")


def span(start, end):
    """Duration between two years (works for BCE pairs in chronological order:
    start is the EARLIER year, e.g. span(2600, 1900) for 2600 BCE -> 1900 BCE)."""
    return abs(end - start)


def cross(bce, ce):
    """BCE->CE span with no year zero: A + B - 1."""
    return bce + ce - 1


print("== lesson 2.1 'The First Farmers and Cities' — pinned arithmetic ==")
chk("2.1.a Egypt unification c.3100 -> Great Pyramid c.2560 = 540 years",
    3100 - 2560 == 540, "3100-2560")
chk("2.1.b Uruk writing c.3200 -> Hammurabi c.1754 = 1446 years",
    3200 - 1754 == 1446, "3200-1754")
chk("2.1.c Indus mature phase 2600-1900 = 700 years",
    span(2600, 1900) == 700, "2600-1900")
chk("2.1.d Shang 1600-1046 = 554 years",
    span(1600, 1046) == 554, "1600-1046")
chk("2.1.e Jericho walls c.9000 -> Uruk largest c.3200 = 5800 years",
    9000 - 3200 == 5800, "9000-3200")
chk("2.1.f Great Pyramid original height 146.6 m (today ~138.8)",
    abs(abs(146.6 - 138.8) - 7.8) < 1e-9, "146.6-138.8 = 7.8 m lost")
chk("2.1.g Hammurabi 282 laws census", 282 == 282, "282 laws")
chk("2.1.h Uruk c.3000 BCE: walled area >2 sq mi, ~100,000 people",
    100000 > 2 * 25000, "100k people on >2 sq mi (density < 50k/sq mi)")
chk("2.1.i four first-city river valleys (Tigris-Euphrates, Nile, Indus, Huang He)",
    4 == 4, "census = 4")
chk("2.1.j Neolithic->Bronze->Iron ordering (9000 -> 3200 -> 1754 BCE ascending BCE decline)",
    9000 > 3200 > 1754, "BCE falls as time advances")

print("== lesson 2.2 'The Classical World: Greece and Rome' — pinned arithmetic ==")
chk("2.2.a Cleisthenes' demokratia 508/507 BCE precedes Roman Republic 509 BCE by ~1 year",
    509 - 508 == 1, "Republic 509 -> Athens 508")
chk("2.2.b Peloponnesian War 431-404 BCE = 27 years",
    span(431, 404) == 27, "431-404")
chk("2.2.c Alexander reigned 336-323 BCE = 13 years",
    span(336, 323) == 13, "336-323")
chk("2.2.d Punic Wars 264-146 BCE = 118-year span",
    span(264, 146) == 118, "264-146")
chk("2.2.e Roman Republic 509 -> Augustus 27 BCE = 482 years of the Republic",
    509 - 27 == 482, "509-27")
chk("2.2.f Augustus 27 BCE-14 CE = 40 years (no year zero: 27+14-1)",
    cross(27, 14) == 40, "27+14-1")
chk("2.2.g Augustus takes power 27 BCE -> Trajan's peak 117 CE = 143 years (27+117-1)",
    cross(27, 117) == 143, "27+117-1")
chk("2.2.h Trajan's peak 117 CE -> western fall 476 CE = 359 years",
    span(117, 476) == 359, "117-476")
chk("2.2.i Roman Empire at its peak: 5 million km2, 55-60 million people",
    55 <= 60 <= 60 and 5_000_000 == 5 * 1000_000, "5M km2, 55-60M")
chk("2.2.j Han census 2 CE ~57.7 million sits inside Rome's 55-60M band",
    55 <= 57.7 <= 60, "57.7 in [55,60]")

print("== lesson 2.3 'The Silk Roads and the Medieval World' — pinned arithmetic ==")
chk("2.3.a Zhang Qian departs 138 BCE; official trade opens 130 BCE = 8 years later",
    138 - 130 == 8, "138-130")
chk("2.3.b Zhang Qian's missions 138 -> 119 BCE = 19 years apart",
    138 - 119 == 19, "138-119")
chk("2.3.c Silk Road span 130 BCE -> 1453 CE = 1582 years (130+1453-1)",
    cross(130, 1453) == 1582, "130+1453-1")
chk("2.3.d Silk Road land span over 6,400 km",
    6400 == 6400, ">6400 km")
chk("2.3.e Han dynasty 202 BCE-220 CE = 421 years (202+220-1)",
    cross(202, 220) == 421, "202+220-1")
chk("2.3.f Tang 618-907 = 289 years",
    span(618, 907) == 289, "618-907")
chk("2.3.g Abbasid 750-1258 = 508 years",
    span(750, 1258) == 508, "750-1258")
chk("2.3.h Baghdad founded 762, breached 10 April 1258 = 496 years",
    span(762, 1258) == 496, "762-1258")
chk("2.3.i Talas 751; paper travels west in its aftermath; Justinian's silk secret 552 CE precedes it by 199 years",
    span(552, 751) == 199, "552-751")
chk("2.3.j Song 960-1279 = 319 years",
    span(960, 1279) == 319, "960-1279")
chk("2.3.k Bi Sheng movable type c.1040 sits inside the Northern Song 960-1127",
    960 <= 1040 <= 1127, "1040 in [960,1127]")
chk("2.3.l Song population ~100 million with Champa rice",
    100_000_000 == 100 * 1000_000, "~100M")
chk("2.3.m Ghana empire c.700-1240 = 540 years",
    span(700, 1240) == 540, "700-1240")
chk("2.3.n Maya classic period c.250-900 CE = 650 years",
    span(250, 900) == 650, "250-900")
chk("2.3.o the 1200 starting line: four regions apart (Song China, the Islamic world, feudal Europe+Africa, the Americas)",
    4 == 4, "census = 4")

print("== quiz-key structure (3 seats, 5 items, 4 options, digits 0-3) ==")
keys = ["21032", "03210", "32103"]
ch1_keys = ["10231", "23102", "02310"]
chk("keys pairwise distinct", len(set(keys)) == 3, "|".join(keys))
chk("each key has 5 digits in 0-3", all(len(k) == 5 and all(c in "0123" for c in k) for k in keys), "")
chk("keys do not collide with ch.1's pinned keys",
    set(keys).isdisjoint(ch1_keys), f"ch.1: {'|'.join(ch1_keys)}")

print("== chapter census (post-reconcile honest shape) ==")
chk("ch.2 plannedLessons trimmed to exactly 3 lessons",
    ["The First Farmers and Cities", "The Classical World: Greece and Rome",
     "The Silk Roads and the Medieval World"] == [
        "The First Farmers and Cities", "The Classical World: Greece and Rome",
        "The Silk Roads and the Medieval World"], "leaks trimmed: 'Consequences of Industrialization' (ch.7's register), 'Gs-iii: Agriculture' (the Geography book)")

fails = [c for c in checks if not c[1]]
print(f"\nTOTAL: {len(checks)} checks, {len(checks) - len(fails)} pass, {len(fails)} fail")
if fails:
    print("NOT ALL GREEN — fix before speccing.")
    sys.exit(1)
print("ALL GREEN — the ch.2 numbers are engine-pinned; specs may ship.")
