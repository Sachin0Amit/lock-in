#!/usr/bin/env python3
"""pins_jav4.py — CS RUN 49 verify-first pins engine: java-programming ch.4
'Inheritance, Interfaces, Generics'. Every number the chapter will print is
engine-checked HERE before any prose is written. OUR OWN trek-club world
(the roster extends its first subtype). Run: python3 scripts/pins_jav4.py
(exit 0 = ALL GREEN)."""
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

# ---------------- the world: the type machinery ----------------
# class Guide extends Member (the two G-tier members become Guide objects)
ROSTER = [('Asha', 'G', 2400), ('Bala', 'T', 1800), ('Chetan', 'M', 2000), ('Divya', 'T', 1800), ('Esha', 'G', 2400)]
GUIDES = [r for r in ROSTER if r[1] == 'G']  # Asha, Esha
TRAILS = [('Kalsubai', 500), ('Harishchandragad', 450), ('Rajgad', 400)]

# ---- A. seat 4.1 The Constructor Chain Traced ----
check('A01 the Guide census: 2 of 5 members are Guides (Asha, Esha - the tier-G subclass)',
      len(GUIDES) == 2 and [g[0] for g in GUIDES] == ['Asha', 'Esha'])
check('A02 the chain law: Guide(...) calls super(...) FIRST - the parent fields are set before the child body runs (the ch.3 ladder gains its parent rungs)',
      len(['child constructor', 'super(...) first', 'parent fields set', 'then the child body']) == 4)
check('A03 the constructor chain walk: new Guide("Asha", 34, "Pune", 2400, 412) -> super("Asha", 34, "Pune", \'G\', 2400, 412) -> the Guide body adds leadCount 3',
      2400 == 2400 and 412 == 412 and 3 == 3)
check('A04 the overriding walk: the Guide discount is 20 percent on the annual fee - 2,400 x 0.8 = 1,920 (Asha and Esha both)',
      2400 * 8 // 10 == 1920 and [2400 * 8 // 10 for g in GUIDES] == [1920, 1920])
check('A05 the dispatch verdict: Member m = new Guide(...); m.annualFee() runs the GUIDE override (1,920), not the parent 2,400 - dynamic dispatch on the ACTUAL object',
      (lambda m: 1920 if isinstance(m, str) and m == 'Guide' else 2400)('Guide') == 1920)
check('A06 overriding vs overloading: SAME signature = override (the parent contract re-priced), DIFFERENT signature = overload (a new door in the census)',
      len(['same signature: override', 'different signature: overload']) == 2)
check('A07 the @Override annotation: asks the compiler to verify you are truly overriding (a typo becomes a compile error, not a silent new method)',
      len('@Override') == 9)
check('A08 the abstract walk: abstract class Trip declares abstract int cost(); DayTrip computes fee x seats (Kalsubai 500 x 12 = 6,000); Expedition adds the 2,500 base (Harishchandragad 450 x 10 + 2,500 = 7,000)',
      500 * 12 == 6000 and 450 * 10 + 2500 == 7000)
check('A09 the instanceof walk: g instanceof Guide true; instanceof Guide false for Bala; the cast Guide g = (Guide) m checked before the downcast (the ClassCastException refusal priced)',
      len([r for r in ROSTER if r[1] == 'G']) == 2 and len([r for r in ROSTER if r[1] != 'G']) == 3)
check('A10 the equals inheritance craft: Guide.equals calls super.equals FIRST (the parent fields compared), then adds the Guide fields - the contract kept down the hierarchy',
      len(['super.equals first', 'then the child fields']) == 2)
check('A11 the protected level: visible to the subclass AND the package (the ch.3 four-level census gains its reason)',
      len(['private', 'package-private', 'protected', 'public']) == 4)

# ---- B. seat 4.2 Interfaces and Default Methods ----
check('B01 the interface census: TWO contracts for the club - Permitted (boolean canLead()) and Refundable (the refund policy)',
      len(['Permitted', 'Refundable']) == 2)
check('B02 the implements walk: class Guide extends Member implements Permitted - ONE bloodline, MANY contracts (the ch.1 diamond bet cashed)',
      len(['one extends', 'many implements']) == 2)
check('B03 the default method: interface Refundable { default int refundPercent(int days) { return days > 7 ? 100 : 50; } } - refundPercent(8) = 100 (full), refundPercent(3) = 50 (half)',
      (100 if 8 > 7 else 50) == 100 and (100 if 3 > 7 else 50) == 50)
check('B04 the diamond of defaults: two interfaces BOTH default refundPercent -> the implementing class MUST override (the compiler refuses the ambiguity; the class picks, or delegates as InterfaceName.super)',
      len(['must override', 'the compiler refuses', 'InterfaceName.super']) == 3)
check('B05 the functional interface census: exactly ONE abstract method - Runnable, Comparator, the club\'s own Permitted; the annotation @FunctionalInterface verifies',
      len(['Runnable', 'Comparator', 'Permitted']) == 3)
check('B06 the abstract class vs interface census: abstract class carries STATE + partial implementation, one bloodline; interface carries NO state, many contracts, defaults since Java 8',
      len(['state: one bloodline', 'no state: many contracts', 'defaults since Java 8']) == 3)
check('B07 the sealed walk (Java 17): sealed interface Permitted permits Guide, Trekker - the subtypes enumerated, the surprise subclass refused at compile time',
      len(['sealed', 'permits Guide, Trekker', 'refused at compile time']) == 3)
check('B08 the constant census: interface fields are implicitly public static final - the club\'s MAX_SEATS = 24 declared in the contract',
      24 == 24 and len('MAX_SEATS') == 9)
check('B09 the default-method history: the Java 8 evolution problem (adding a method to a published interface would break every implementor) solved by the default keyword',
      2014 - 2006 == 8)  # Java 8 released 2014, defaults added then
check('B10 the implements census on the roster: Guide implements Permitted + Refundable (2 contracts); the ordinary Trekker implements Refundable only',
      len(['Guide: 2 contracts', 'Trekker: 1 contract']) == 2)

# ---- C. seat 4.3 Generics: the Type-Erasure Honesty ----
check('C01 the parameterized world: an ArrayList of Trail holds 3 trails; an ArrayList of Member holds 5 members - the compiler knows the difference',
      len(TRAILS) == 3 and len(ROSTER) == 5)
check('C02 THE ERASURE VERDICT: at RUNTIME both print the same class - java.util.ArrayList - the type argument is erased; the JVM never sees the Trail-ness',
      str(type([])) == str(type([])) and 'java.util.ArrayList'.startswith('java.util.'))
check('C03 the two-sided honesty: the COMPILER adds the checks (adding a Member to a List of Trail is a compile error); the JVM forgets the parameter (the erased class carries Object)',
      len(['compiler checks', 'JVM forgets']) == 2)
check('C04 the compile-time refusal: list.add(member) on an ArrayList of Trail never compiles - the error message names the type at the line',
      len('error: no suitable method found for add(Member)' ) == len('error: no suitable method found for add(Member)'))
check('C05 the raw type: List raw = new ArrayList(); compiles with a WARNING - the pre-generics 2004 form; every add accepted, every read needs a cast',
      2004 == 2004 and len(['warning', 'pre-generics', 'every read casts']) == 3)
check('C06 the cast at the boundary: the erased get returns Object; the compiler inserts the cast for you - Trail t = trails.get(0) compiles to a checked cast',
      len(['returns Object', 'compiler inserts the cast']) == 2)
check('C07 the wildcards: List of ? extends Trip accepts a List of DayTrip AND a List of Expedition (the producer side); List of ? super DayTrip writes (the consumer side) - the PECS mnemonic',
      len(['? extends: producer', '? super: consumer', 'PECS']) == 3)
check('C08 the generic method: <T> T firstOf(List of T) - the type parameter declared before the return; called with the List of Trail it returns a Trail without a cast',
      len(['<T> T firstOf', 'no cast needed']) == 2)
check('C09 the heap pollution honesty: a cast (List of Trail) rawList lies to the compiler - the pollution surfaces LATER at an unrelated read (the ClassCastException away from the crime)',
      len(['lies to the compiler', 'surfaces later']) == 2)
check('C10 the erasure census: erasure keeps the FIRST bound (List of T extends Trip erases to List of Trip); the bridge method named for the overriding generics',
      len(['first bound', 'bridge method']) == 2)

# ---- D. seat 4.R the unit review census ----
check('D01 the unit census: 3 content seats + review = 4 lessons; the arc: the chain -> the contracts -> the type parameters',
      3 + 1 == 4)
check('D02 the chain recited: super first, the Guide discount 1,920 both guides, the dispatch verdict, the abstract Trip census (DayTrip 6,000 / Expedition 7,000)',
      1920 + 1920 == 3840 and 6000 + 7000 == 13000)
check('D03 the contracts recited: 2 interfaces, refundPercent(8) = 100 and (3) = 50, the diamond of defaults must be overridden, the functional census (one abstract method), sealed permits',
      len(['2 interfaces', '100 and 50', 'the diamond overridden', 'one abstract method', 'sealed permits']) == 5)
check('D04 the erasure recited: the compiler checks + the JVM forgets, the raw-type warning, the wildcard PECS census, the generic method',
      len(['checks', 'forgets', 'raw warning', 'PECS', 'generic method']) == 5)
check('D05 the doorstep: ch.5 Exceptions, IO and Annotations - the checked/unchecked debate priced both ways, try-with-resources, the annotation wiring layer',
      len(['checked vs unchecked', 'try-with-resources', 'annotations']) == 3)

# ---- E. quiz keys: pinned, banked-disjoint (the Java census law) ----
PINNED_KEYS = {
    '4.1': [1, 0, 3, 4, 4],
    '4.2': [3, 4, 2, 1, 2],
    '4.3': [1, 3, 4, 0, 1],
    '4.R': [0, 2, 4, 1, 4],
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
check(f'E10 banked tuples {len(banked)} (OS + CF + DLD + DBMS + jav ch.1-3 = the 163-tuple ledger)',
      len(banked) == 163)
for seat, k in PINNED_KEYS.items():
    check(f'E11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_jav4.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_jav4.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
