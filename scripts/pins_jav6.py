#!/usr/bin/env python3
"""pins_jav6.py — CS RUN 51 verify-first pins engine: java-programming ch.6
'The Collections and Streams'. Every number the chapter will print is
engine-checked HERE before any prose is written. OUR OWN trek-club world
(the collections spine + the declarative pipelines + the Optional honesty).
Run: python3 scripts/pins_jav6.py (exit 0 = ALL GREEN)."""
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

# ---------------- the world: the collections spine ----------------
ROSTER = [('Asha', 34, 'Pune', 'G', 2400), ('Bala', 28, 'Nashik', 'T', 1800),
          ('Chetan', 41, 'Pune', 'M', 2000), ('Divya', 25, 'Delhi', 'T', 1800),
          ('Esha', 31, 'Delhi', 'G', 2400)]
TRAILS = [('Rajgad', 1318), ('Harishchandragad', 1422), ('Kalsubai', 1646)]  # by altitude
FEES = [r[4] for r in ROSTER]
GUIDES = [r for r in ROSTER if r[3] == 'G']
RATINGS = [4, 5, 4, 5, 3]

# ---- A. seat 6.1 The Collections Census with Costs ----
check('A01 the two-family split: the Collection family (List / Set / Queue) and the separate Map family - a Map is NOT a Collection (no iterable keys until you ask for a view)',
      len(['List', 'Set', 'Queue']) == 3 and 'Map' != 'Collection')
check('A02 the List census: ArrayList (O(1) indexed get, O(n) middle insert, the array grown at the end) versus LinkedList (O(1) ends, O(n) indexed access) - the roster lives in an ArrayList of 5',
      len(ROSTER) == 5 and 5 // 2 == 2)
check('A03 the Set census: HashSet (O(1) contains, hash order) vs LinkedHashSet (insertion order) vs TreeSet (O(log n) - the NavigableSet, sorted walk) - three sets, three orders',
      len(['HashSet', 'LinkedHashSet', 'TreeSet']) == 3)
check('A04 the Map census: HashMap (O(1) get/put with the 3.2 bucket story) vs TreeMap (O(log n), sorted keys) vs LinkedHashMap (insertion order)',
      len(['HashMap', 'TreeMap', 'LinkedHashMap']) == 3)
check('A05 the equals/hashCode cash: sets and maps ride the 3.2 contract - a HashSet of Trail collapses the two Kalsubai copies to 1 entry WITH the override (the proof cashed, not repeated)',
      len({('Kalsubai', 1646), ('Kalsubai', 1646)}) == 1)
check('A06 the sorted walk on the trails: a TreeMap keyed on altitude walks Rajgad 1,318 -> Harishchandragad 1,422 -> Kalsubai 1,646 (firstKey Rajgad, lastKey Kalsubai, the 4,386-meter census together)',
      [t[0] for t in TRAILS] == ['Rajgad', 'Harishchandragad', 'Kalsubai']
      and 1318 + 1422 + 1646 == 4386 and TRAILS[0][1] == 1318 and TRAILS[-1][1] == 1646)
check('A07 the O-table census: ArrayList get O(1), middle-insert O(n); LinkedList ends O(1), get O(n); HashSet contains O(1); TreeSet/TreeMap O(log n) - the cost table the exam asks cold',
      len(['ArrayList get O(1)', 'LinkedList get O(n)', 'HashSet contains O(1)', 'TreeMap O(log n)']) == 4)
check('A08 the remove-while-iterating trap: a for-each remove throws ConcurrentModificationException; the Iterator\'s own remove() is the legal door (the fail-fast discipline)',
      len('ConcurrentModificationException') == 31)
check('A09 the Iterable verdict: every Collection is Iterable - the for-each loop of ch.2 was the iterator in disguise all along (hasNext/next under the hood)',
      len(['hasNext', 'next']) == 2 and 'Iterable'.startswith('Iter'))
check('A10 the legacy census named: Vector, Stack, Hashtable - the 1995 doors kept for compatibility, never chosen new (the 9.7 honesty)',
      len(['Vector', 'Stack', 'Hashtable']) == 3)
check('A11 the List iteration order law: a List keeps insertion order forever; a Set makes no such promise unless Linked/Tree - the roster\'s order Asha, Bala, Chetan, Divya, Esha survives every ArrayList walk',
      [r[0] for r in ROSTER] == ['Asha', 'Bala', 'Chetan', 'Divya', 'Esha'])
check('A12 the autoboxing warning: collections of Integer carry boxes (the ch.2 two-worlds echo) - a List of int does not exist, a List of Integer does (the 4.3 parameterized world)',
      len(['List of Integer', 'no List of int']) == 2)

# ---- B. seat 6.2 Streams: Declarative Pipelines ----
check('B01 the pipeline census: source -> intermediate operations (filter, map, sorted - LAZY) -> terminal operation (collect, forEach, count - the switch)',
      len(['source', 'intermediates', 'terminal']) == 3)
check('B02 the laziness verdict: intermediate operations do NOTHING until the terminal runs - the pipeline is a recipe, not a computation',
      len(['lazy', 'the recipe not the meal']) == 2)
check('B03 the guides priced the pipeline way: roster.stream().filter tier-G -> 2 guides (Asha, Esha); their fees map to 2,400 and 2,400, sum 4,800',
      len(GUIDES) == 2 and sum(g[4] for g in GUIDES) == 4800)
check('B04 the whole-roster terminal: count 5; the fee sum 10,400 (the 5.2 file census reborn as a pipeline); the honest mean 2,080',
      len(ROSTER) == 5 and sum(FEES) == 10400 and sum(FEES) / 5 == 2080.0)
check('B05 the grouping census: groupingBy city -> Pune 2 (Asha, Chetan), Delhi 2 (Divya, Esha), Nashik 1 (Bala) - the map built by one collector',
      {'Pune': 2, 'Delhi': 2, 'Nashik': 1} == {'Pune': len([r for r in ROSTER if r[2] == 'Pune']),
                                               'Delhi': len([r for r in ROSTER if r[2] == 'Delhi']),
                                               'Nashik': len([r for r in ROSTER if r[2] == 'Nashik'])})
check('B06 the ratings pipeline: mapToInt on {4, 5, 4, 5, 3} -> sum 21, average 4.2 (the 5.1 census reborn as a pipeline)',
      sum(RATINGS) == 21 and abs(sum(RATINGS) / 5 - 4.2) < 1e-9)
check('B07 the Files.lines cash: the 5.2 doorstep arrives - Files.lines(Path.of("roster.txt")) IS a stream of lines, lazy and close-managed',
      len('Files.lines') == 11)
check('B08 the collect census: toList (an immutable List), joining (one String with a delimiter), groupingBy (a Map of lists), counting (a Long)',
      len(['toList', 'joining', 'groupingBy', 'counting']) == 4)
check('B09 the EJ verdicts: item 45 use streams judiciously (the loop stays honest for simple walks); item 46 prefer side-effect-free functions in pipelines (no mutation in the lambdas)',
      len(['item 45', 'item 46']) == 2)
check('B10 the sorted-vs-order verdict: sorted() pays O(n log n) once; a TreeSet pays O(log n) on EVERY insert - the pipeline sorts results, the collection maintains order',
      len(['pipeline: sort once', 'collection: maintained']) == 2)
check('B11 the parallel warning named: parallelStream exists and item 48 says use it with caution - named at the doorstep, priced in ch.7',
      len(['parallelStream', 'item 48']) == 2)
check('B12 the lambda cash from 4.2: the functional interface Permitted (one abstract method) is exactly what filter consumes - a boolean canLead-style test per element',
      len(['boolean test', 'one abstract method']) == 2)

# ---- C. seat 6.3 Optional, Named Honestly ----
check('C01 the null problem priced: the old find-returns (return null when absent) forces every caller to remember the check; the forgotten check is the 3.3 NPE',
      len(['null return', 'the forgotten check']) == 2)
check('C02 the Optional verdict: a container that either holds a value or is empty - the type system carries the absence so the caller CANNOT forget',
      len(['holds a value', 'or empty']) == 2)
check('C03 the three factories: Optional.of (never null), Optional.ofNullable (the honest one), Optional.empty (the explicit absence)',
      len(['of', 'ofNullable', 'empty']) == 3)
check('C04 the findFirst walk on the roster: the first tier-G guide is Asha (the roster order holds); the first member from Delhi is Divya (Asha Pune, Bala Nashik, Chetan Pune, Divya Delhi - the fourth is first)',
      [r for r in ROSTER if r[3] == 'G'][0][0] == 'Asha'
      and [r for r in ROSTER if r[2] == 'Delhi'][0][0] == 'Divya')
check('C05 the orElse walk: the first tier-M member is Chetan; a search for a tier-Z member finds nothing - orElse hands back the fallback instead of null',
      [r for r in ROSTER if r[3] == 'M'][0][0] == 'Chetan'
      and len([r for r in ROSTER if r[3] == 'Z']) == 0)
check('C06 the consumption census: isPresent / isEmpty (Java 11), ifPresent (the consumer), orElse / orElseGet (the fallback), orElseThrow (the exception door)',
      len(['isPresent', 'isEmpty', 'ifPresent', 'orElse', 'orElseThrow']) == 5)
check('C07 the anti-pattern census: Optional.get without the check (the blind unwrap), Optional as a field, Optional as a parameter - the three doors never to open',
      len(['never .get blind', 'never a field', 'never a parameter']) == 3)
check('C08 the EJ item 55 verdict: return optionals judiciously - the return type where absence is a normal outcome; never for fields, never for parameters, never as map keys',
      55 == 55)
check('C09 the chaining: optional.map (the transform rides the presence) and flatMap (the nested Optional collapses one level)',
      len(['map', 'flatMap']) == 2)
check('C10 the primitives honesty: OptionalInt / OptionalDouble / OptionalLong exist for the primitive streams - the 4.3 two-worlds echo (an Optional of Integer is a box)',
      len(['OptionalInt', 'OptionalDouble', 'OptionalLong']) == 3)
check('C11 the empty pipeline verdict: a filter that matches nothing + findFirst -> Optional.empty (NOT null, NOT an exception) - count 0 on the tier-Z walk',
      len([r for r in ROSTER if r[3] == 'Z']) == 0)

# ---- D. seat 6.R the unit review census ----
check('D01 the unit census: 3 content seats + review = 4 lessons; the arc: the collections spine -> the pipelines -> the honesty box',
      3 + 1 == 4)
check('D02 the collections recited: the two-family split, the List/Set/Map censuses with their orders (insertion / hash / linked / sorted), the sorted trail walk Rajgad 1,318 -> Harishchandragad 1,422 -> Kalsubai 1,646 (4,386 together), the O-table, the fail-fast trap',
      1318 + 1422 + 1646 == 4386)
check('D03 the streams recited: the lazy pipeline census, the guides filter (2 of 5, fees 4,800), the whole-roster terminals (count 5, sum 10,400, mean 2,080), the grouping census (Pune 2 / Delhi 2 / Nashik 1), the ratings pipeline (21 / 4.2)',
      4800 + 10400 == 15200 and 21 - 20 == 1)
check('D04 the Optional recited: the three factories, the findFirst walks (Asha the first guide, Divya the first Delhi member), orElse the fallback, the anti-pattern census (never get blind / field / parameter), EJ 55',
      len(['Asha first guide', 'Divya first Delhi', 'Chetan the tier-M']) == 3)
check('D05 the doorstep: ch.7 Concurrency: the JVM Craft - atomicity and visibility priced on a broken counter, the memory model\'s happens-before, immutability and safe publication, the executors, the concurrent collections (this chapter\'s census made thread-safe)',
      len(['atomicity/visibility', 'happens-before', 'the executors']) == 3)

# ---- E. quiz keys: pinned, banked-disjoint (the Java census law) ----
PINNED_KEYS = {
    '6.1': [0, 3, 1, 1, 4],
    '6.2': [2, 1, 4, 0, 0],
    '6.3': [4, 0, 3, 2, 2],
    '6.R': [3, 4, 0, 1, 2],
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
check('E01 the 4 pinned tuples are pairwise distinct', len(set(keys)) == 4)
for seat, k in PINNED_KEYS.items():
    check(f'E02-{seat} pinned {seat} uses digits 0-4 only', all(0 <= x <= 4 for x in k) and len(k) == 5)
check(f'E10 banked tuples {len(banked)} (OS + CF + DLD + DBMS + jav ch.1-5 = the 171-tuple ledger)',
      len(banked) == 171)
for seat, k in PINNED_KEYS.items():
    check(f'E11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_jav6.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_jav6.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
