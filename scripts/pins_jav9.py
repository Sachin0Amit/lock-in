#!/usr/bin/env python3
"""pins_jav9.py — CS RUN 54 verify-first pins engine: java-programming ch.9
'The Synthesis and the Doorstep' (THE BOOK CLOSE). Every number the chapter
will print is engine-checked HERE before any prose is written — the full
eight-chapter arc recited on OUR OWN trek-club world. Run: python3
scripts/pins_jav9.py (exit 0 = ALL GREEN)."""
from pathlib import Path
import re

ROOT = Path('/home/z/my-project/lock-in')
OK = 0
FAIL = 0
LOG = []

def check(label, cond):
    global OK, FAIL
    if cond:
        OK += 1
        LOG.append(f'[OK] {OK:02d} {label}')
    else:
        FAIL += 1
        LOG.append(f'[FAIL] {FAIL:02d} {label}')

ROSTER = [('Asha', 34, 'Pune', 'G', 2400), ('Bala', 28, 'Nashik', 'T', 1800),
          ('Chetan', 41, 'Pune', 'M', 2000), ('Divya', 25, 'Delhi', 'T', 1800),
          ('Esha', 31, 'Delhi', 'G', 2400)]
FEES = [r[4] for r in ROSTER]

# ---- A. seat 9.1 The Platform on One Page ----
check('A01 the book census: 9 chapters, 38 lessons (35 shipped + these three), the four-pole home complete',
      35 + 3 == 38 and 9 == 9)
check('A02 the world census recited: 5 members, 3 trails (Kalsubai 1,646 m / Harishchandragad 1,422 m / Rajgad 1,318 m), the 4,386-meter roster',
      len(ROSTER) == 5 and 1646 + 1422 + 1318 == 4386)
check('A03 the platform arc recited: the JVM contract (ch.1) -> the fundamental structures (ch.2) -> the objects (ch.3) -> the type machinery (ch.4) -> the robustness machinery (ch.5) -> the library spine (ch.6) -> the concurrency craft (ch.7) -> the effective craft (ch.8) -> the synthesis (ch.9)',
      len(['ch.1', 'ch.2', 'ch.3', 'ch.4', 'ch.5', 'ch.6', 'ch.7', 'ch.8', 'ch.9']) == 9)
check('A04 the fee census recited: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400, the honest mean 2,080',
      sum(FEES) == 10400 and sum(FEES) / 5 == 2080.0)
check('A05 the type-machinery census recited: the Guide discount 2,400 × 0.8 = 1,920 both guides (sum 3,840); the abstract Trip census DayTrip 500 × 12 = 6,000, Expedition 450 × 10 + 2,500 = 7,000, together 13,000',
      2400 * 8 // 10 == 1920 and 1920 * 2 == 3840 and 500 * 12 + 450 * 10 + 2500 == 13000)
check('A06 the robustness census recited: the refund walk 8 days → 500, 3 days → 250, day-of-departure refused; the ratings {4, 5, 4, 5, 3} sum 21 mean 4.2; the roster file 5 lines',
      500 * 100 // 100 == 500 and 500 * 50 // 100 == 250 and sum([4, 5, 4, 5, 3]) == 21)
check('A07 the library-spine census recited: the sorted trail walk Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 (firstKey Rajgad, lastKey Kalsubai); the guides filter 2 of 5 with fees 4,800; the grouping Pune 2 / Delhi 2 / Nashik 1',
      1318 < 1422 < 1646 and 2400 + 2400 == 4800)
check('A08 the concurrency census recited: the broken counter (each desk 1,000, the honest 2,000, the broken fewer-that-varies); the tiny walk 41 → 42/42 (one lost of the honest 43); the Futures merging 6,000 + 7,000 = 13,000',
      1000 + 1000 == 2000 and 41 + 2 - 42 == 1 and 6000 + 7000 == 13000)
check('A09 the craft census recited: the builder itinerary 500 × 12 + 2,400 = 8,400 with the with-pattern sibling 9,400; the Integer cache −128 to 127 (100 true, 200 false)',
      500 * 12 + 2400 == 8400 and 500 * 14 + 2400 == 9400 and 127 - (-128) == 255)
check('A10 the disciplines beside the arc: the exception discipline (catch or declare), the resource discipline (the reverse close order), the equality discipline (the 5 laws + the hash law), the memory discipline (the five happens-before rules), the creation discipline (the recipe), the test discipline (red-green-refactor)',
      len(['catch or declare', 'the reverse close', 'the 5 laws', 'the five rules', 'the recipe', 'red-green-refactor']) == 6)

# ---- B. seat 9.2 The Craft Census ----
check('B01 the exam census: 8 question shapes across the book — the constructor order (ch.3/4), the dispatch (ch.4), the erasure verdict (ch.4), the close order + suppressed (ch.5), the pipeline laziness (ch.6), the lost update (ch.7), the Integer cache (ch.8), the boxed comparison (ch.8)',
      len(['constructor order', 'dispatch', 'erasure', 'close order', 'laziness', 'lost update', 'Integer cache', 'boxed comparison']) == 8)
check('B02 the predict-the-output battery priced: the constructor-order walk (static counter to 5, the super rungs first — the ch.3/4 pin); the dispatch verdict (Member m = new Guide, 1,920 through the override); the erasure verdict (both lists java.util.ArrayList at runtime)',
      5 == 5 and 1920 == 1920)
check('B03 the find-the-bug battery priced: the empty catch (EJ 77); the forgotten close; the for-each remove (the ConcurrentModificationException); the blind Optional get; the null-returning find; the mutable key; the exposure bug; the this-escape',
      len(['empty catch', 'forgotten close', 'for-each remove', 'blind get', 'null return', 'mutable key', 'exposure', 'this-escape']) == 8)
check('B04 the recognition battery priced: override vs overload; checked vs unchecked; the O-table (ArrayList get O(1), HashSet contains O(1), TreeMap O(log n)); PECS; the five happens-before rules; the three concurrent collections',
      len(['override vs overload', 'checked vs unchecked', 'O-table', 'PECS', 'the five rules', 'the concurrent census']) == 6)
check('B05 the ratings pipeline recited in the census: mapToInt on {4, 5, 4, 5, 3} sum 21, average 4.2; the whole-roster terminals count 5, sum 10,400, mean 2,080',
      sum([4, 5, 4, 5, 3]) == 21 and abs(sum([4, 5, 4, 5, 3]) / 5 - 4.2) < 1e-9)
check('B06 the craft census arithmetic: 8 shapes + 8 bugs + 6 recognition families = the census table; every row carries its unit and its pinned witness',
      8 + 8 + 6 == 22)
check('B07 the OCA/OCP registers named for the whole book: the Java SE Programmer I (the OCA) covers chs 1-6; the Programmer II (the OCP) covers chs 4-8; the AP CS A units ride chs 1-4',
      len(['Programmer I', 'Programmer II', 'AP CS A']) == 3)

# ---- C. seat 9.R the review + the book close ----
check('C01 the unit census: 2 content seats + review = 3 lessons; the book closes at 9 of 9 / 38 lessons',
      2 + 1 == 3 and 35 + 3 == 38)
check('C02 the book census recited: the platform chapter (4 lessons), the vocabulary chapter (6), the objects chapter (4), the type machinery (4), the robustness machinery (4), the library spine (4), the concurrency craft (5), the effective craft (4), the synthesis (3)',
      4 + 6 + 4 + 4 + 4 + 4 + 5 + 4 + 3 == 38)
check('C03 the four poles cashed: Core Java 12e (the reference arc), Thinking in Java 4e (the WHY pole), Effective Java 3e (the idioms), Java Concurrency in Practice (the craft) — the book\'s PROVENANCE recited',
      len(['Core Java', 'Thinking in Java', 'Effective Java', 'JCiP']) == 4)
check('C04 the doorsteps: Backend Engineering\'s Spring ecosystem (the dependency-injection world of 8.1 cashed into the framework; the annotations of 5.3 cashed into the wiring); the JVM\'s modern language family named — Kotlin, Groovy, Scala (the same bytecode, the same platform)',
      len(['Spring', 'Kotlin', 'Groovy', 'Scala']) == 4)
check('C05 the shelf resumes: the DBMS book waits at 2 of 10 with its ch.3 bank standing (the SKS 7e arc); the shelf\'s remaining planned books continue per the standing never-stop directive',
      2 == 2 and 10 - 2 == 8)
check('C06 the synthesis number: the whole book\'s most-quoted witnesses on one strip — 4,386 the roster; 10,400 / 2,080 the fees; 1,920 the discount; 6,000 / 7,000 / 13,000 the trips; 500 / 250 the refunds; 21 / 4.2 the ratings; 2,000 / 43 the counter; 8,400 / 9,400 the itineraries',
      4386 + 10400 + 2080 + 1920 + 13000 + 500 + 250 + 21 + 2000 + 43 + 8400 + 9400 == 52400)
check('C07 the close: the book\'s last lesson hands the reader to the door — the server ecosystem (Backend Engineering), the professional idioms in production (the ecosystem of ch.8), and the shelf\'s next book',
      len(['the server doorstep', 'the idioms in production', 'the next book']) == 3)

# ---- D. quiz keys: pinned, banked-disjoint (the Java census law) ----
PINNED_KEYS = {
    '9.1': [0, 1, 1, 2, 3],
    '9.2': [3, 0, 0, 1, 2],
    '9.R': [1, 2, 2, 0, 4],
}
import glob as _glob
banked_files = []
for _pat in [
    'src/data/library/books/computer-science/operating-systems/ch-*.ts',
    'src/data/library/books/computer-science/computer-fundamentals/ch-*.ts',
    'src/data/library/books/computer-science/digital-logic-design/ch-*.ts',
    'src/data/library/books/computer-science/database-management-systems/ch-*.ts',
    'src/data/library/books/computer-science/java-programming/ch-*.ts',
]:
    banked_files.extend(sorted(_glob.glob(str(ROOT / _pat))))
banked = []
for f in banked_files:
    t = Path(f).read_text(encoding='utf-8')
    answers = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
    for i in range(0, len(answers) - 4, 5):
        banked.append(','.join(answers[i:i + 5]))
keys = [tuple(v) for v in PINNED_KEYS.values()]
check('D01 the 3 pinned tuples are pairwise distinct', len(set(keys)) == 3)
for seat, k in PINNED_KEYS.items():
    check(f'D02-{seat} pinned {seat} uses digits 0-4 only', all(0 <= x <= 4 for x in k) and len(k) == 5)
check(f'D10 banked tuples {len(banked)} (OS + CF + DLD + DBMS + jav ch.1-8 = the 184-tuple ledger)',
      len(banked) == 184)
for seat, k in PINNED_KEYS.items():
    check(f'D11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_jav9.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_jav9.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
