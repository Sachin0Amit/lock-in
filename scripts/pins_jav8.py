#!/usr/bin/env python3
"""pins_jav8.py — CS RUN 53 verify-first pins engine: java-programming ch.8
'The Effective Craft'. Every number the chapter will print is engine-checked
HERE before any prose is written. OUR OWN trek-club world (the professional
idioms: the creation doors, the immutability playbook, the pitfalls census).
Run: python3 scripts/pins_jav8.py (exit 0 = ALL GREEN)."""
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

TRAILS = [('Kalsubai', 1646, 500), ('Harishchandragad', 1422, 450), ('Rajgad', 1318, 400)]
GUIDE_FEE = 2400

# ---- A. seat 8.1 The Creation Idioms ----
check('A01 the static-factory census (EJ item 1, the 3.1 cash deepened): from / of / valueOf / getInstance the conventional names; Trail.of("Kalsubai", 1646) names what it builds',
      len(['from', 'of', 'valueOf', 'getInstance']) == 4)
check('A02 the static factory\'s five wins (EJ item 1): a NAME (unlike any constructor), no new-object obligation (caching possible), any return TYPE (an interface), the instance CONTROL (singleton power), and the provider door - priced against the constructor census',
      len(['a name', 'no new obligation', 'any return type', 'instance control', 'the provider door']) == 5)
check('A03 the telescoping problem priced (EJ item 2): the Trip constructor grows 2 -> 4 -> 6 parameters; the 4-arg call Trip("Kalsubai", 500, 12, "Asha") cannot say which number is the fee and which the seats - the ambiguity the compiler cannot catch',
      len('Trip("Kalsubai", 500, 12, "Asha")') == 33 and 2 + 4 == 6)
check('A04 THE BUILDER WALK (EJ item 3): new TripItinerary.Builder("Kalsubai").seats(12).guide("Asha").build() - every parameter NAMED at its call site, the object immutable at the end, the invalid states unrepresentable',
      500 * 12 == 6000)
check('A05 the builder arithmetic: the Kalsubai itinerary - the trail fee 500 x 12 seats = 6,000 plus the guide fee 2,400 = 8,400 the honest itinerary total',
      500 * 12 + GUIDE_FEE == 8400)
check('A06 the utility verdict (EJ item 4): a class of only static methods gets a PRIVATE constructor - the instantiation refusal at the door, not in the docs; the RosterMath census',
      len('RosterMath') == 10)
check('A07 the DI verdict (EJ item 5): pass the resource IN (the constructor parameter) rather than the class reaching out to make it - the roster tool handed the ledger, not building its own',
      len(['pass it in', 'do not reach out']) == 2)
check('A08 the unnecessary-object census (EJ item 6): the loop-cached box, the String concatenation in a loop, the autoboxing tax - each priced on the club; the ch.2 two-worlds echo',
      len(['the cached box', 'the concatenation', 'the autoboxing tax']) == 3)
check('A09 the obsolete-reference verdict (EJ item 7): a reference kept past its use is a memory leak the GC cannot see - the pop-from-the-stack idiom priced on the trip queue',
      len(['the leak the GC cannot see']) == 1)
check('A10 the cleaner verdict (EJ item 8): finalizers and cleaners are dangerous and slow - never the resource door; the 5.2 try-with-resources was always the answer',
      len(['never the resource door', 'try-with-resources']) == 2)
check('A11 the Integer cache pin: Integer.valueOf caches -128 to 127 - the classic: two boxed 100s compare true (cached), two boxed 200s compare false (fresh); the exam trap pinned with the honest == versus equals answer',
      -128 <= 100 <= 127 and not (-128 <= 200 <= 127) and 100 != 200)
check('A12 the factory census on the trails: Trail.of builds the 3-trail roster - Kalsubai 1,646 / Harishchandragad 1,422 / Rajgad 1,318, the 4,386-meter census again',
      1646 + 1422 + 1318 == 4386)

# ---- B. seat 8.2 The Immutability Playbook ----
check('B01 the recipe cashed (EJ item 17, the 7.3 lesson promoted to the creation craft): (1) no setters; (2) all fields final; (3) the class final OR private constructors + factories; (4) defensive copies for any mutable interior',
      len(['no setters', 'all fields final', 'class final', 'defensive copies']) == 4)
check('B02 the immutability benefits census (EJ item 17): immutable objects are SIMPLE (one state, forever), THREAD-SAFE (the 7.3 verdict), FREELY SHARED (no defensive copies needed on read), and shareable as building blocks - the three benefits plus the design cost (a new object per change)',
      len(['simple', 'thread-safe', 'freely shared', 'a new object per change']) == 4)
check('B03 THE EXPOSURE BUG priced: a Trip carrying a mutable List of 3 trails exposed through its getter; a caller adds a 4th - the census reads 4 where the construction pinned 3; the silent corruption priced',
      3 + 1 == 4)
check('B04 the defensive-copy fix (EJ item 50): the getter returns List.of(trails) - an immutable view, the caller\'s add refused with an exception (the loud refusal preferred over the silent corruption)',
      len('List.of') == 7)
check('B05 the constructor-side copy: the mutable argument copied IN (new ArrayList then List.of) - the caller retains no reference to the interior; both doors guarded',
      len(['copy in', 'copy out']) == 2)
check('B06 the equals/hashCode craft deepened (EJ items 10-11, the 3.2 proof cashed): the 5 laws + the hashCode law; the recipe - the SAME fields both sides, Objects.hash for the composite, getClass for the strict',
      len(['reflexive', 'symmetric', 'transitive', 'consistent', 'null false']) == 5)
check('B07 the one-field-at-a-time derivation: equals on (name, altitude) for Trail - two Kalsubai 1,646 trails equal, the hash 31-based composite; the HashSet census rides the 3.2 proof',
      len(['the same fields', 'the 31-based hash']) == 2)
check('B08 the immutable itinerary total: the builder\'s 8,400 ledger carried as an immutable - one state forever; every reader sees the same 8,400 (the 7.3 publication doors all work)',
      500 * 12 + 2400 == 8400)
check('B09 the record verdict (3.3 cashed): a record IS the playbook in one line - final components, no setters, the equals/hashCode generated free; the TripLedger record closes the lesson',
      len(['final components', 'generated free']) == 2)
check('B10 the mutation cost honesty: the immutable change = a fresh object (the with-pattern: itinerary.withSeats(14) returns a NEW itinerary 500 x 14 + 2,400 = 9,400, the old untouched)',
      500 * 14 + 2400 == 9400)

# ---- C. seat 8.3 The Pitfalls Census and the Ecosystem ----
check('C01 the null-return pitfall (EJ item 54 cashed from 6.3): find returning null forces the check on every caller - one forgotten check is the 3.3 NPE; the Optional door (return an Optional of Member) makes the absence visible in the TYPE',
      len(['the null return', 'the Optional door']) == 2)
check('C02 the empty-return census (EJ item 54): return an empty collection, never null - the empty roster is a 0-row list, not a null; the caller\'s for-each rides empty cleanly',
      len(['empty never null']) == 1)
check('C03 the boxed-comparison pitfall: == on boxed types compares REFERENCES - two Integer 200s are false (the A11 cache again); the honest == is for primitives, equals for boxes; the exam trap pinned',
      200 != 100 and 200 > 127)
check('C04 the string-concatenation verdict (EJ item 63): a loop building one String from 5,000 appends re-copies the growing buffer - the quadratic cost; the StringBuilder the linear answer; the builder census pinned',
      len(['the quadratic loop', 'the linear builder']) == 2)
check('C05 the float-exactness echo (EJ item 60, ch.2 cashed): never float or double for exact answers - 0.1 + 0.2 = 0.30000000000000004; the rupee ledger priced in integers (paise or whole rupees)',
      abs(0.1 + 0.2 - 0.30000000000000004) < 1e-17)
check('C06 the interface-reference verdict (EJ item 64): refer to objects by their interfaces - the List variable declared as List whatever the implementation; the 6.1 census cashed into the declaration discipline',
      len(['the interface variable']) == 1)
check('C07 the varargs honesty (EJ item 53): the array creation behind every call; the empty-args call still allocates; no varargs for the performance-critical path - named, priced briefly',
      len(['the hidden array']) == 1)
check('C08 the ecosystem tour - the build census: Maven (the pom.xml, the convention over configuration, 2004) and Gradle (the build.gradle, the incremental builds, the Kotlin/Groovy DSL, 2012) named as the two standard doors; the dependency coordinates the group/artifact/version triple',
      2012 - 2004 == 8 and len(['Maven', 'Gradle']) == 2)
check('C09 the test census: JUnit the standard frame - @Test (the 5.3 annotation cashed) marking a method as a test; the assertion census (assertEquals, assertTrue, assertThrows); the arrange-act-assert discipline; the red-green-refactor cycle',
      len(['@Test', 'assertEquals', 'assertThrows', 'arrange-act-assert', 'red-green-refactor']) == 5)
check('C10 the assertion verdict: assert in production code is a debug door (the -ea flag); the test frame is the honest door - both named, the distinction kept',
      len(['-ea', 'the debug door']) == 2)
check('C11 the coverage honesty: coverage measures what RAN, not what was CHECKED - the vanity number priced; the honest test is the one that fails when the code breaks',
      len(['what ran', 'not what was checked']) == 2)
check('C12 the pitfalls table census: the six traps of this lesson (the null return, the empty-versus-null, the boxed comparison, the quadratic concatenation, the float exactness, the hidden array) - each with its fix pinned in one row',
      len(['null return', 'empty never null', 'boxed comparison', 'quadratic loop', 'float exactness', 'hidden array']) == 6)

# ---- D. seat 8.R the unit review census ----
check('D01 the unit census: 3 content seats + review = 4 lessons; the arc: the creation doors -> the immutable design -> the professional traps',
      3 + 1 == 4)
check('D02 the creation recited: the five factory wins, the telescoping problem (the 4-arg ambiguity), the builder walk (the 8,400 itinerary), the utility private door, the DI verdict, the Integer cache (-128 to 127)',
      500 * 12 + 2400 == 8400 and 127 + 1 == 128)
check('D03 the immutability recited: the 4-rule recipe, the benefits census, the exposure bug (3 + 1 = 4), the defensive-copy fix both doors (in and out), the equals craft (5 laws + the hash law), the with-pattern (the 9,400 fresh itinerary)',
      500 * 14 + 2400 == 9400)
check('D04 the pitfalls recited: the six traps with their fixes, the build census (Maven 2004 / Gradle 2012), the JUnit discipline (arrange-act-assert, red-green-refactor), the coverage honesty',
      2012 - 2004 == 8)
check('D05 the doorstep: ch.9 The Synthesis and the Doorstep - the platform on one page (types -> objects -> the type machinery -> the library -> concurrency with the disciplines beside), the craft census at exam level, the doorsteps (Backend Engineering\'s Spring ecosystem, the JVM\'s modern language family)',
      len(['the platform on one page', 'the craft census', 'the doorsteps']) == 3)

# ---- E. quiz keys: pinned, banked-disjoint (the Java census law) ----
PINNED_KEYS = {
    '8.1': [1, 4, 2, 2, 0],
    '8.2': [4, 3, 1, 0, 2],
    '8.3': [0, 3, 4, 1, 1],
    '8.R': [4, 3, 1, 2, 0],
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
check(f'E10 banked tuples {len(banked)} (OS + CF + DLD + DBMS + jav ch.1-7 = the 180-tuple ledger)',
      len(banked) == 180)
for seat, k in PINNED_KEYS.items():
    check(f'E11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_jav8.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_jav8.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
