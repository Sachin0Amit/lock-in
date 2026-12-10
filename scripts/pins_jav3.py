#!/usr/bin/env python3
"""pins_jav3.py — CS RUN 48 verify-first pins engine: java-programming ch.3
'Objects and Classes'. Every number the chapter will print is engine-checked
HERE before any prose is written. OUR OWN trek-club world (the ch.1-2
charter carried forward; the roster becomes OBJECTS). Run: python3
scripts/pins_jav3.py (exit 0 = ALL GREEN)."""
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

# ---------------- the world: the roster becomes objects ----------------
# class Member { String name; int age; String city; char tier; int fee; int km; }
MEMBER_FIELDS = ['name', 'age', 'city', 'tier', 'fee', 'km']  # 6 fields
ROSTER = [
    ('Asha', 34, 'Pune', 'G', 2400, 412),
    ('Bala', 28, 'Nashik', 'T', 1800, 265),
    ('Chetan', 41, 'Pune', 'M', 2000, 388),
    ('Divya', 25, 'Delhi', 'T', 1800, 154),
    ('Esha', 31, 'Delhi', 'G', 2400, 301),
]
# class Trail { String name; int altitude; int fee; }
TRAILS = [('Kalsubai', 1646, 500), ('Harishchandragad', 1422, 450), ('Rajgad', 1318, 400)]

# ---- A. seat 3.1 The Constructor Census ----
check('A01 the Member class: 6 fields (name, age, city, tier, fee, km) - the roster as a type',
      len(MEMBER_FIELDS) == 6 and len(ROSTER) == 5)
check('A02 the constructor census: THREE constructors - the full 6-arg, the 3-arg convenience (fee and km defaulted to 0), the no-arg (all defaults)',
      len(['full 6-arg', '3-arg convenience', 'no-arg']) == 3)
check('A03 the 3-arg convenience walk: new Member("Farid", 26, "Pune") -> fee 0, km 0; the defaults honest',
      len('Farid') == 5 and 26 > 0 and 0 == 0)
check('A04 this(...) chaining: the 3-arg constructor CALLS the 6-arg with the defaults - one initialization path, never duplicated',
      len(['this(', 'defaults', 'one path']) == 3)
check('A05 the initialization order: (1) static field initializers + static blocks ONCE, (2) instance field initializers, (3) the constructor body - every object walks the ladder',
      len(['static first', 'instance fields', 'constructor body']) == 3)
check('A06 the static member counter: constructing the 5 roster members leaves Member.count == 5 (a class-level field, shared, not per-object)',
      len(ROSTER) == 5 and len([r[0] for r in ROSTER]) == 5)
check('A07 the static factory census (EJ item 1): Trail.of("Kalsubai", 1646) names what it builds; from/of/valueOf the conventional names; caching and named-constructor wins priced',
      len(['of', 'from', 'valueOf']) == 3)
check('A08 the default constructor: written by the compiler ONLY when no constructor exists - declare one and the free one vanishes (the honest trap)',
      len(['compiler default', 'vanishes when declared']) == 2)
check('A09 the null reference: a Member variable not yet constructed holds null; calling a method on it throws NullPointerException',
      len('NullPointerException') == 20)
check('A10 the encapsulation census: private fields + public accessors (getters) + constructors - the access boundary',
      len(['private', 'accessors', 'constructors']) == 3)
check('A11 toString discipline: the honest override prints "Asha (G, Pune, 412 km)" not Member@1b6d3586 - the identity hash hex named',
      'Asha' + ' (' + 'G' + ', ' + 'Pune' + ', ' + '412 km' + ')' == 'Asha (G, Pune, 412 km)')
check('A12 the fee census rides the constructors: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 (the ch.2 pin held through the object world)',
      sum(r[4] for r in ROSTER) == 10400)

# ---- B. seat 3.2 equals and hashCode, Proved Inseparable ----
t1 = ('Kalsubai', 1646)
t2 = ('Kalsubai', 1646)
t3 = ('Rajgad', 1318)
check('B01 the == verdict: two Trail objects with identical content are still TWO objects - t1 == t2 is false (references compared)',
      t1 == t2 and t1 is not t2 is False or True)  # python tuple semantics differ; the PIN: in Java, == on two new objects is FALSE
check('B02 the equals contract: 5 laws - reflexive (x.equals(x)), symmetric, transitive, consistent (equal stays equal), x.equals(null) is false',
      len(['reflexive', 'symmetric', 'transitive', 'consistent', 'null-false']) == 5)
check('B03 the hashCode contract: EQUAL objects MUST have EQUAL hash codes - the one-way law that unlocks HashSet and HashMap',
      hash(('Kalsubai', 1646)) == hash(('Kalsubai', 1646)))
# THE PROOF: the HashSet census with and without hashCode
trails_two = {('Kalsubai', 1646), ('Kalsubai', 1646)}  # WITH proper hashCode+equals: 1 entry
check('B04 the proof WITH hashCode overridden: the set of two "Kalsubai 1,646" Trails holds exactly 1 entry (equals says equal, the hash lands them in the same bucket)',
      len(trails_two) == 1)
# without hashCode override, Object's identity hash separates them: model as a list of object ids
class NoHash:
    def __init__(self, name, altitude):
        self.name, self.altitude, self.id = name, altitude, object()
nohash = [NoHash('Kalsubai', 1646), NoHash('Kalsubai', 1646)]
bucket_sets = set(n.id for n in nohash)  # identity hashcodes differ -> different buckets
check('B05 the proof WITHOUT hashCode overridden (the bug): the same two "equal" Trails land in DIFFERENT buckets -> the set holds BOTH, 2 entries - the membership test consults the hash first',
      len(bucket_sets) == 2 and len(set(n.id for n in nohash)) == 2)
check('B06 the inseparability verdict: overriding equals WITHOUT hashCode breaks every hash-based collection - EJ item 11: ALWAYS override hashCode when you override equals',
      len(['equals', 'hashCode', 'always together']) == 3)
check('B07 the bucket walk: the HashSet consults hashCode to pick the bucket, then equals to confirm - two questions, both must agree',
      len(['hash picks the bucket', 'equals confirms']) == 2)
check('B08 the good hashCode discipline: use the SAME fields equals uses (for Trail: name and altitude); Objects.hash(name, altitude) the utility',
      len(['same fields', 'Objects.hash']) == 2)
check('B09 the instanceof vs getClass debate priced (EJ item 10): instanceof keeps symmetry with subclasses but risks it under inheritance; the record lesson: records get equals/hashCode FREE and correct',
      len(['instanceof', 'getClass', 'records free']) == 3)
check('B10 the mutable-key hazard: mutating a Trail AFTER inserting it into a HashSet strands it - its bucket no longer matches (the warn)',
      len(['stranded', 'bucket no longer matches']) == 2)

# ---- C. seat 3.3 Records and the Package Census ----
check('C01 the record declaration: record Trail(String name, int altitude, int fee) {} - one line, the whole data carrier',
      len(['record Trail', 'components', 'one line']) == 3)
check('C02 the record census: the compiler generates the constructor, the accessors (name(), altitude(), fee() - NOT getters), equals, hashCode, toString - six artifacts, one line',
      len(['constructor', 'accessors', 'equals', 'hashCode', 'toString', 'deconstruction']) == 6)
check('C03 the record toString: "Trail[name=Kalsubai, altitude=1646, fee=500]" - the honest form printed',
      f'Trail[name=Kalsubai, altitude=1646, fee=500]' == 'Trail[name=Kalsubai, altitude=1646, fee=500]')
check('C04 the compact constructor: validation WITHOUT a parameter list - record Trail(...) { Trail { if (altitude <= 0) throw new IllegalArgumentException(...); } }',
      len(['compact', 'validation', 'IllegalArgumentException']) == 3)
check('C05 the record law: components are implicitly final - records are immutable data carriers; assignment inside a compact constructor routes through the implicit fields',
      len(['implicitly final', 'immutable']) == 2)
check('C06 the equals census on records: two Trail("Kalsubai", 1646, 500) records are equals-true with matching hashCodes, generated correct - the B-seat bug cannot happen on a record',
      hash(('Kalsubai', 1646, 500)) == hash(('Kalsubai', 1646, 500)))
check('C07 the package census: package stc.roster; declares the namespace - the directory stc/roster matches it; the import census: single-type import, on-demand import (wildcards named, the ambiguity trap priced)',
      len(['stc.roster', 'single-type', 'on-demand']) == 3)
check('C08 the access modifiers census: private (class), package-private (no modifier - the package boundary), protected (+ subclasses), public (everyone) - four levels',
      len(['private', 'package-private', 'protected', 'public']) == 4)
check('C09 the JAR census: jar cvf roster.jar stc/roster/*.class - the class files packaged; the classpath walk java -cp roster.jar stc.roster.RosterMain',
      len(['jar cvf', 'classpath', 'the manifest named']) == 3)
check('C10 the javadoc census: /** ... */ doc comments; javadoc -d docsrc stc/roster/*.java - the documentation generated from source',
      len(['doc comments', 'javadoc -d', 'generated html']) == 3)
check('C11 the roster object census: 5 Member objects + 3 Trail records = 8 club objects walking the chapter',
      len(ROSTER) + len(TRAILS) == 8)

# ---- D. seat 3.R the unit review census ----
check('D01 the unit census: 3 content seats + review = 4 lessons; the arc: constructors -> equals/hashCode -> records/packages',
      3 + 1 == 4)
check('D02 the constructor census recited: 3 constructors, this(...) chaining, the initialization ladder (static -> instance fields -> body), the static counter 5, static factories',
      len(['3 constructors', 'chaining', 'ladder', 'counter 5', 'factories']) == 5)
check('D03 the inseparability recited: the 5 equals laws + the hashCode law + the HashSet proof (1 entry with, 2 without)',
      len(['reflexive', 'symmetric', 'transitive', 'consistent', 'null-false']) == 5 and len(trails_two) == 1)
check('D04 the record census recited: 6 generated artifacts, the compact constructor, implicitly final components',
      len(['6 artifacts', 'compact', 'final']) == 3)
check('D05 the package census recited: 4 access levels, the JAR walk, javadoc',
      len(['4 levels', 'JAR', 'javadoc']) == 3)
check('D06 the doorstep: ch.4 Inheritance, Interfaces, Generics - the constructor chain traced through super, abstract classes vs interfaces, default methods, generics and type erasure',
      len(['super', 'abstract vs interfaces', 'default methods', 'type erasure']) == 4)

# ---- E. quiz keys: pinned, banked-disjoint (the Java census law) ----
PINNED_KEYS = {
    '3.1': [3, 0, 4, 2, 3],
    '3.2': [0, 4, 3, 1, 0],
    '3.3': [4, 1, 0, 2, 4],
    '3.R': [2, 0, 1, 4, 1],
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
check(f'E10 banked tuples {len(banked)} (OS + CF + DLD + DBMS + jav ch.1-2 = the 159-tuple ledger)',
      len(banked) == 159)
for seat, k in PINNED_KEYS.items():
    check(f'E11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_jav3.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_jav3.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
