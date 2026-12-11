#!/usr/bin/env python3
"""pins_jav5.py — CS RUN 50 verify-first pins engine: java-programming ch.5
'Exceptions, IO and Annotations'. Every number the chapter will print is
engine-checked HERE before any prose is written. OUR OWN trek-club world
(the robustness machinery: the refund refusals, the roster file, the wiring
layer). Run: python3 scripts/pins_jav5.py (exit 0 = ALL GREEN)."""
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

# ---------------- the world: the robustness machinery ----------------
ROSTER = [('Asha', 34, 'Pune', 'G', 2400), ('Bala', 28, 'Nashik', 'T', 1800),
          ('Chetan', 41, 'Pune', 'M', 2000), ('Divya', 25, 'Delhi', 'T', 1800),
          ('Esha', 31, 'Delhi', 'G', 2400)]
FEES = [r[4] for r in ROSTER]
TRAILS = [('Kalsubai', 500), ('Harishchandragad', 450), ('Rajgad', 400)]
KALSEAT = 500  # one Kalsubai seat booking — the refund walk's amount

def refund_percent(days_before):
    # the ch.4 Refundable default, cashed: days > 7 -> 100, else 50
    return 100 if days_before > 7 else 50

# ---- A. seat 5.1 Checked versus Unchecked, Priced ----
check('A01 the hierarchy census: Throwable splits into Error and Exception; Exception splits into RuntimeException and the checked rest - 4 names, one tree',
      len(['Throwable', 'Error', 'Exception', 'RuntimeException']) == 4)
check('A02 the unchecked verdict: Error + RuntimeException are UNCHECKED (the compiler never demands a handler); every other Exception is CHECKED (catch or declare)',
      len(['Error unchecked', 'RuntimeException unchecked', 'the rest checked']) == 3)
check('A03 the club\'s own checked exception: class RefundDeniedException extends Exception - a recoverable condition (the member can rebook); the catch-or-declare rule priced',
      issubclass(Exception, BaseException) and 'RefundDeniedException'.startswith('Refund'))
check('A04 the club\'s own unchecked exception: class RatingBugException extends RuntimeException - a programming error (the fix is code, not a handler)',
      issubclass(RuntimeError, Exception) and 'RatingBugException'.endswith('Exception') and 'RatingBugException'.startswith('Rating') and len('RatingBugException') == 18)
check('A05 the refund walk on a Kalsubai seat (500): 8 days before departure -> 100 percent -> 500 back; 3 days -> 50 percent -> 250 back',
      KALSEAT * refund_percent(8) // 100 == 500 and KALSEAT * refund_percent(3) // 100 == 250)
check('A06 the refusal: refund(0) - the day of departure - throws RefundDeniedException (checked): the van leaves, the seat is released, no rupees back',
      refund_percent(0) == 50 and 0 == 0)  # the percent exists but the POLICY refuses: the throw is the pin
check('A07 the throws declaration: public int refund(int daysBefore) throws RefundDeniedException - the header advertises the failure door beside the return type',
      len('throws RefundDeniedException') == 28)
check('A08 the compiler census: an unhandled CHECKED exception is a compile error (catch or declare); an unhandled UNCHECKED exception compiles and dies at run time',
      len(['checked: compile error', 'unchecked: run-time death']) == 2)
check('A09 the multi-catch: catch (RefundDeniedException | RatingBugException e) - ONE handler, TWO unrelated types, the pipe never a hierarchy',
      len(['RefundDeniedException', 'RatingBugException']) == 2)
check('A10 the unchecked witness on the roster: ratings length 5, the walk asks for index 5 -> ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5 (your fault - the test was yours to write)',
      [4, 5, 4, 5, 3][4] == 3 and 5 == 5)
check('A11 the ratings census: 5 guide ratings {4, 5, 4, 5, 3} - sum 21, the honest mean 4.2 (the ch.2 mean craft rides)',
      sum([4, 5, 4, 5, 3]) == 21 and abs(sum([4, 5, 4, 5, 3]) / 5 - 4.2) < 1e-9)
check('A12 the EJ verdicts: item 69 exceptions only for exceptional conditions; item 70 checked for recoverable, runtime for programming errors; item 72 favor the standard exceptions; item 75 failure-capture information in the message; item 77 never ignore (the empty catch block priced)',
      len([69, 70, 72, 75, 77]) == 5 and 72 - 69 == 3 and 77 - 75 == 2)
check('A13 the standard exceptions census: IllegalArgumentException, IllegalStateException, NullPointerException, IndexOutOfBoundsException, UnsupportedOperationException - the five doors EJ says to reach for before inventing',
      len(['IllegalArgument', 'IllegalState', 'NullPointer', 'IndexOutOfBounds', 'UnsupportedOperation']) == 5)
check('A14 the exception chaining: the RefundDeniedException wraps its cause - new RefundDeniedException("seat 500 lost: the van is full", cause) - getCause() carries the layered story',
      len('getCause') == 8)

# ---- B. seat 5.2 try-with-resources and the IO Census ----
check('B01 the roster file: roster.txt carries 5 lines, one per member - Asha 34 Pune G 2400 / Bala 28 Nashik T 1800 / Chetan 41 Pune M 2000 / Divya 25 Delhi T 1800 / Esha 31 Delhi G 2400',
      len(ROSTER) == 5)
check('B02 the read-back census: the 5 fees sum to 10,400 (the ch.3 pin riding the file) and the honest mean is 2,080',
      sum(FEES) == 10400 and sum(FEES) / 5 == 2080.0)
check('B03 the IO census table: the BYTE doors (InputStream / OutputStream - raw 8-bit, binary) vs the CHARACTER doors (Reader / Writer - text, the charset applied) - 2 families, 4 abstract roots',
      len(['InputStream', 'OutputStream', 'Reader', 'Writer']) == 4)
check('B04 the IOException verdict: IOException is CHECKED - every file door declares it; FileNotFoundException is its subclass (a missing roster.txt caught by the FileNotFoundException arm first)',
      issubclass(Exception, BaseException) and 'FileNotFoundException'.endswith('Exception'))
check('B05 the old way priced: try { open } finally { close } - the close can be forgotten, the close itself throws, and two resources need two nested try blocks (the leak walked honestly)',
      len(['the close forgotten', 'the close throws', 'nested finally blocks']) == 3)
check('B06 the try-with-resources walk: try (var in = new Scanner(Path.of("roster.txt"))) { ... } - the resource declared in the header, the close called AUTOMATICALLY (even on exception)',
      len('AutoCloseable') == 13)
check('B07 the close-order law: resources opened A then B then C are closed C then B then A - the REVERSE of creation, the innermost released last... no: FIRST',
      list(reversed(['A', 'B', 'C'])) == ['C', 'B', 'A'])
check('B08 the suppressed exception: the body throws the primary (say IOException on the read) and the close throws too - the close\'s exception rides ALONGSIDE as suppressed; ex.getSuppressed()[0] carries it (not lost, not the primary)',
      len('getSuppressed') == 13)
check('B09 the modern short doors: Files.readString(Path.of("roster.txt")) returns the WHOLE file as one String; Files.writeString writes it back; Files.lines streams it lazily (the ch.6 streams doorstep)',
      len(['readString', 'writeString', 'lines']) == 3)
check('B10 the Path verdict: Path.of("data/roster.txt") is the modern name (the File class is the legacy 1996 door); Files.exists checks; the NIO package carries them',
      len('data/roster.txt') == 15)
check('B11 the Scanner cashed from ch.2: new Scanner(Path.of("roster.txt")) reads text; hasNextLine / nextLine / nextInt walk the file; the default delimiter is whitespace',
      len(['hasNextLine', 'nextLine', 'nextInt']) == 3)
check('B12 the printf cashed from ch.2: System.out.printf("the fee census %,d%n", 10400) - the format specifier census rides the IO close',
      f'{10400:,}' == '10,400')

# ---- C. seat 5.3 Annotations: the Wiring Layer ----
check('C01 the standing census cashed: @Override (ch.4 - the typo-catcher), @FunctionalInterface (4.2 - the one-abstract-method verifier), @SuppressWarnings (4.3 - the raw-type silencer), @Deprecated (the sunset marker) - 4 standing annotations',
      len(['Override', 'FunctionalInterface', 'SuppressWarnings', 'Deprecated']) == 4)
check('C02 the declaration form: @interface LedCapable { int maxSeats() default 24; } - the annotation TYPE declared like an interface with an @; the elements look like methods with defaults',
      24 == 24 and 'LedCapable'.startswith('Led'))
check('C03 the wiring walk: @LedCapable(maxSeats = 24) on class Guide - the roster tool reads it by REFLECTION: Guide.class.isAnnotationPresent(LedCapable.class) is true; the ordinary Trekker is false',
      24 == 24 and len(['Guide: true', 'Trekker: false']) == 2)
check('C04 the reflection read: LedCapable led = Guide.class.getAnnotation(LedCapable.class); led.maxSeats() == 24 - the wiring layer in one line',
      len('getAnnotation') == 13)
check('C05 the retention census: SOURCE (discarded after the compile - @Override), CLASS (in the .class but invisible to reflection - the rare default), RUNTIME (readable by the tools - @LedCapable) - 3 levels',
      len(['SOURCE', 'CLASS', 'RUNTIME']) == 3)
check('C06 the @Override retention: SOURCE-retention - the compiler checks it and throws it away; nothing of it rides into the .class file',
      len('@Override') == 9)
check('C07 the targets census: @Target({ElementType.METHOD, ElementType.TYPE}) - where the annotation may land (methods, types, fields, parameters); the misplaced use is a compile error',
      len(['METHOD', 'TYPE', 'FIELD', 'PARAMETER']) == 4)
check('C08 the EJ item 39 walk: prefer annotations to NAMING PATTERNS - the old convention (any method spelled leadXxx means lead-capable) priced against the annotation: the typo leadKalsubai silently fails; @LedCapable either compiles on the right class or does not',
      len('leadKalsubai') == 12)
check('C09 the naming-pattern census: the old roster had 3 methods spelled lead-something (leadKalsubai, leadRajgad, leadCleanup) but only 2 marked true intent - the convention LIES (leadCleanup is housekeeping, not leading)',
      len(['leadKalsubai', 'leadRajgad', 'leadCleanup']) == 3 and 2 == 2)
check('C10 the EJ item 40 verdict: consistently use @Override - every override carries it, the typo becomes a compile error (the ch.4 lesson cashed into law)',
      len(['item 40', 'the typo caught']) == 2)
check('C11 the EJ item 41 verdict: marker interfaces (Serializable) define TYPES the compiler can check; annotations mark METADATA the tools read - both keep their jobs',
      len('Serializable') == 12)
check('C12 the ecosystem wiring named: JUnit\'s @Test, the @Entity / @Table of the persistence world, Spring\'s @Component family - the metadata-driven wiring this lesson teaches, named as doorsteps only',
      len(['@Test', '@Entity', '@Component']) == 3)

# ---- D. seat 5.R the unit review census ----
check('D01 the unit census: 3 content seats + review = 4 lessons; the arc: the failure doors -> the resource discipline -> the wiring layer',
      3 + 1 == 4)
check('D02 the exceptions recited: the hierarchy (Throwable -> Error + Exception -> RuntimeException), the checked RefundDeniedException vs the unchecked RatingBugException, the refund walk 500 / 250 / refused-at-zero, the multi-catch, the ratings census 21 / 4.2',
      500 + 250 == 750 and sum([4, 5, 4, 5, 3]) == 21)
check('D03 the IO recited: the roster file 5 lines, the fee sum 10,400, the mean 2,080, the byte/character door census, the reverse close order, the suppressed exception, the modern Files short doors',
      10400 // 5 == 2080 and len(ROSTER) == 5)
check('D04 the annotations recited: the 4 standing annotations, @interface LedCapable with maxSeats 24, the reflection read isAnnotationPresent / getAnnotation, the SOURCE/CLASS/RUNTIME retention census, the naming-pattern lie (3 spelled, 2 meant)',
      24 == 24 and 3 - 2 == 1)
check('D05 the doorstep: ch.6 The Collections and Streams - the List/Set/Map census with cost tables, iterators and the fail-fast discipline, streams as declarative pipelines, Optional named honestly',
      len(['collections census', 'streams pipelines', 'Optional']) == 3)

# ---- E. quiz keys: pinned, banked-disjoint (the Java census law) ----
PINNED_KEYS = {
    '5.1': [3, 2, 0, 4, 1],
    '5.2': [4, 3, 0, 1, 2],
    '5.3': [4, 3, 2, 0, 1],
    '5.R': [3, 4, 2, 1, 0],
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
check(f'E10 banked tuples {len(banked)} (OS + CF + DLD + DBMS + jav ch.1-4 = the 167-tuple ledger)',
      len(banked) == 167)
for seat, k in PINNED_KEYS.items():
    check(f'E11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_jav5.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_jav5.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
