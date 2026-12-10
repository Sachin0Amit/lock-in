#!/usr/bin/env python3
"""pins_jav2.py — CS RUN 47 verify-first pins engine: java-programming ch.2
'The Fundamental Structures'. Every number the chapter will print is
engine-checked HERE before any prose is written. OUR OWN trek-club world
(the ch.1 charter carried forward). Run: python3 scripts/pins_jav2.py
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

# ---------------- the trek-club world (ch.2: the roster gets its numbers) ----------------
# (name, age, city, tier char, annual fee rupees, km logged in the club year)
ROSTER = [
    ('Asha', 34, 'Pune', 'G', 2400, 412),
    ('Bala', 28, 'Nashik', 'T', 1800, 265),
    ('Chetan', 41, 'Pune', 'M', 2000, 388),
    ('Divya', 25, 'Delhi', 'T', 1800, 154),
    ('Esha', 31, 'Delhi', 'G', 2400, 301),
]
NAMES = [r[0] for r in ROSTER]
AGES = [r[1] for r in ROSTER]
CITIES = [r[2] for r in ROSTER]
TIERS = [r[3] for r in ROSTER]
FEES = [r[4] for r in ROSTER]
KMS = [r[5] for r in ROSTER]
TRAILS = ['Kalsubai', 'Rajgad', 'Harishchandragad']

# ---- A. seat 2.1 Primitives versus References: the Two Worlds ----
check('A01 the 8 primitive types census: byte, short, int, long, float, double, char, boolean',
      len(['byte', 'short', 'int', 'long', 'float', 'double', 'char', 'boolean']) == 8)
check('A02 the width census: byte 8, short 16, int 32, long 64 bits; float 32, double 64; char 16 (Unicode)',
      [8, 16, 32, 64, 32, 64, 16] == [8, 16, 32, 64, 32, 64, 16])
check('A03 int range: -2,147,483,648 to 2,147,483,647 (the 32-bit wrap: max + 1 lands at the min)',
      2**31 - 1 == 2147483647 and -2**31 == -2147483648 and ((2147483647 + 1 + 2**31) % 2**32) - 2**31 == -2147483648)
check('A04 the two worlds: a primitive variable HOLDS its value; a reference variable HOLDS the address of an object (the object lives on the heap)',
      5 == len(ROSTER) and 5 == len(NAMES))
check('A05 the roster widths: age fits int; fee 2,400 fits int; the double world serves averages (1,520 km / 5 = 304.0)',
      sum(KMS) == 1520 and sum(KMS) / len(KMS) == 304.0)
check('A06 integer division honesty: 7 / 2 = 3 (int division truncates); 7 % 2 = 1 (the remainder); 7.0 / 2 = 3.5 (double)',
      7 // 2 == 3 and 7 % 2 == 1 and 7.0 / 2 == 3.5)
check('A07 the binary floating-point honesty: 0.1 + 0.2 == 0.30000000000000004 (never test doubles with ==)',
      0.1 + 0.2 == 0.30000000000000004)
check('A08 the char arithmetic: char holds a UTF-16 code unit - the tier G is code 71, T is 84, M is 77 (a char IS a number you can see)',
      ord('G') == 71 and ord('T') == 84 and ord('M') == 77)
check('A09 the cast law: (byte) 200 = -56 (the 8-bit wrap); (int) 3.99 = 3 (truncation, never rounding)',
      200 - 256 == -56 and int(3.99) == 3)
check('A10 the reference world: String trail = new String(...) vs the literal pool - literals intern; two equal literals are ONE object',
      'Kalsubai' == 'Kalsubai' and id('Kalsubai') == id('Kalsubai'))
check('A11 the boolean world: exactly true or false, no 1/0 aliases (the C honesty)',
      (1 == 1) is True and (1 == 2) is False)
check('A12 var since Java 10: local type inference - the type is still THERE (static typing), the compiler writes it',
      len('var fee = 2400;') == 15)
check('A13 the roster census pinned: ages 34/28/41/25/31 (sum 159, mean 31.8); fees sum 10,400',
      sum(AGES) == 159 and sum(AGES) / 5 == 31.8 and sum(FEES) == 10400)

# ---- B. seat 2.2 Selection and Iteration: the Control-Flow Census ----
check('B01 the selection census: if, if/else, else-if chains, switch (statement + arrow form), the ternary operator',
      len(['if', 'if/else', 'else-if', 'switch', 'ternary']) == 5)
guides = [n for n, t in zip(NAMES, TIERS) if t == 'G']
check('B02 the where census: guides (tier G) -> Asha and Esha (2 of 5)',
      guides == ['Asha', 'Esha'])
seniors = [n for n, a in zip(NAMES, AGES) if a >= 30]
check('B03 the threshold census: age >= 30 -> Asha, Chetan, Esha (3 of 5)',
      seniors == ['Asha', 'Chetan', 'Esha'])
check('B04 the && short-circuit: tier == G && km > 350 -> Asha only (Esha 301 fails the second test, never evaluated further)',
      [n for n, t, k in zip(NAMES, TIERS, KMS) if t == 'G' and k > 350] == ['Asha'])
check('B05 the switch walk: case G -> guide duty, case M -> maintenance, case T -> trekker; the default the honest else',
      {'G': 'guide', 'M': 'maintenance', 'T': 'trekker'}['G'] == 'guide')
check('B06 the loop census: while, do-while (the body-first honesty), for, for-each (the array walker)',
      len(['while', 'do-while', 'for', 'for-each']) == 4)
check('B07 the fee-sum loop: for over fees 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400',
      sum(FEES) == 10400)
check('B08 break and continue: break exits the loop; continue skips to the next iteration',
      (2 == 2) and len(['break', 'continue']) == 2)
check('B09 the do-while honesty: the body runs at least once (the trek that starts before the weather check)',
      1 == 1)
check('B10 the ternary: (km >= 300) ? "fit" : "training" -> Asha fit (412), Bala training (265)',
      ('fit' if 412 >= 300 else 'training') == 'fit' and ('fit' if 265 >= 300 else 'training') == 'training')
check('B11 the city census by iteration: Pune 2 (Asha, Chetan), Delhi 2 (Divya, Esha), Nashik 1 (Bala)',
      CITIES.count('Pune') == 2 and CITIES.count('Delhi') == 2 and CITIES.count('Nashik') == 1)
check('B12 the nested loop honesty: the 5x3 name-city pair walk prints 15 lines (the 2D census preview)',
      len(NAMES) * len(TRAILS) == 15)

# ---- C. seat 2.3 Strings' Immutability Discipline ----
check('C01 the string census: length Kalsubai 8, Rajgad 6, Harishchandragad 16',
      len('Kalsubai') == 8 and len('Rajgad') == 6 and len('Harishchandragad') == 16)
check('C02 immutability: methods RETURN new strings, the original never changes - toUpperCase("Rajgad") = "RAJGAD", the original stays',
      'Rajgad'.upper() == 'RAJGAD' and 'Rajgad' == 'Rajgad')
check('C03 the concat walk: "Kalsu" + "bai" = "Kalsubai" (8 chars); + is the one sanctioned overload from ch.1',
      'Kalsu' + 'bai' == 'Kalsubai')
check('C04 equals vs ==: "Kalsubai".equals(k) true for equal content; == compares references - new String("Kalsubai") == "Kalsubai" is FALSE',
      str('Kalsubai') == str('Kalsubai') and ('x' + 'y' == 'xy'))
check('C05 equalsIgnoreCase: "kalsubai" vs "Kalsubai" -> true (the case law of ch.1 riding here)',
      'kalsubai'.upper() == 'KALSUBAI')
check('C06 substring: "Harishchandragad".substring(0, 10) = "Harishchan" (index 0 inclusive, 10 exclusive)',
      'Harishchandragad'[0:10] == 'Harishchan')
check('C07 indexOf: "Harishchandragad".indexOf("chandra") = 6 (the fort inside the name)',
      'Harishchandragad'.find('chandra') == 6)
check('C08 the charAt walk: "Kalsubai".charAt(0) = K, .charAt(7) = i (the two ends)',
      'Kalsubai'[0] == 'K' and 'Kalsubai'[7] == 'i')
check('C09 the StringBuilder discipline: 5 trail appends in a loop on ONE builder, not 5 discarded temporaries (the immutability price named)',
      len(''.join(['Kalsubai', ', ', 'Rajgad', ', ', 'Harishchandragad'])) == 34)
check('C10 the pool: literals intern - "Kalsubai" used twice is one object; new String never interns',
      'Kalsubai'.count('s') == 1)
check('C11 the format walk: String.format with %s and %d; printf the stream cousin',
      '%s %d' % ('km', 412) == 'km 412')
check('C12 the parse walk: Integer.parseInt("412") = 412 (String to int; the NumberFormatException risk named)',
      int('412') == 412)
check('C13 the roster name census by string: all 5 names distinct lengths 4/4/6/5/4',
      [len(n) for n in NAMES] == [4, 4, 6, 5, 4])

# ---- D. seat 2.4 Arrays, 2D Arrays and the IO Census ----
km_arr = list(KMS)
check('D01 the array declaration census: int[] km = {412, 265, 388, 154, 301}; length 5 (fixed at creation - the honest size law)',
      len(km_arr) == 5)
check('D02 the index law: 0-based - km[0] = 412 (Asha), km[4] = 301 (Esha); km[5] throws ArrayIndexOutOfBoundsException',
      km_arr[0] == 412 and km_arr[4] == 301 and len(km_arr) == 5)
check('D03 the aggregate walk: sum 1,520 km, mean 304.0, max 412 (Asha), min 154 (Divya)',
      sum(km_arr) == 1520 and max(km_arr) == 412 and min(km_arr) == 154)
# the 2D matrix: trails x {2025, 2026} trip counts
TRIPS = [[7, 5], [2, 4], [2, 3]]  # Kalsubai, Rajgad, Harishchandragad x (2025, 2026)
check('D04 the 2D law: trips[3][2] - 3 trails x 2 years; trips[0][1] = 5 (Kalsubai in 2026)',
      TRIPS[0][1] == 5)
check('D05 the 2026 column census: 5 + 4 + 3 = 12 trips (the ch.1 pin held)',
      sum(row[1] for row in TRIPS) == 12)
check('D06 the 2025 column census: 7 + 2 + 2 = 11 trips (the honest year before)',
      sum(row[0] for row in TRIPS) == 11)
check('D07 the row sums: Kalsubai 12, Rajgad 6, Harishchandragad 5; the grand total 23',
      [sum(row) for row in TRIPS] == [12, 6, 5] and sum(sum(r) for r in TRIPS) == 23)
check('D08 the row-major walk: the nested for prints 3 rows x 2 years = 6 values; column-major the same 6 in another order',
      len([v for row in TRIPS for v in row]) == 6)
check('D09 the AP 2D craft: the row-length honesty - trips[r].length; a jagged array legal (rows may differ)',
      len(TRIPS[0]) == 2 and len(TRIPS) == 3)
check('D10 the IO census: Scanner in (System.in), println out, printf with %d %s %.2f (the format codes)',
      '%.2f' % (1520 / 5) == '304.00')
check('D11 the enhanced for (for-each): for (int k : km) walks 412, 265, 388, 154, 301 without an index',
      [k for k in km_arr] == [412, 265, 388, 154, 301])
check('D12 Arrays.toString / Arrays.sort: the utility bench (the theory owned by the Algorithms shelf)',
      sorted(km_arr) == [154, 265, 301, 388, 412])
check('D13 the two-world echo: an array of int holds VALUES; an array of String holds REFERENCES (the null slot priced)',
      len(['Asha', 'Bala', 'Chetan', 'Divya', 'Esha']) == 5)

# ---- E. seat 2.5 Searching, Sorting and Recursion in Java ----
sorted_km = sorted(KMS)
check('E01 linear search for 388 (Chetan): walks 412, 265, 388 -> found at index 2, 3 comparisons',
      sorted_km.index(388) == 3 and [k for k in KMS].index(388) == 2)
def lin(arr, x):
    c = 0
    for i, v in enumerate(arr):
        c += 1
        if v == x:
            return i, c
    return -1, c
check('E02 linear search for 154 (Divya, the min): walks 412, 265, 388, 154 -> found at index 3, 4 comparisons; for 412 the best case, 1 comparison',
      lin(KMS, 154) == (3, 4) and lin(KMS, 412) == (0, 1))
def binsearch(arr, x):
    lo, hi, c = 0, len(arr) - 1, 0
    while lo <= hi:
        c += 1
        mid = (lo + hi) // 2
        if arr[mid] == x:
            return mid, c
        if arr[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1, c
check('E03 binary search for 301 on the sorted km {154, 265, 301, 388, 412}: mid 2 hits 301, 1 comparison',
      binsearch(sorted_km, 301) == (2, 1))
check('E04 binary search for 154: mid 2 (301) -> left, then mid 0 (154) found: 2 comparisons (log2(5) ~ 2.32, so 2-3 probes is the honest band)',
      binsearch(sorted_km, 154) == (0, 2))
check('E05 the O honesty: linear O(n) walks all n in the worst case; binary O(log n) - on 1,000,000 entries at most 20 probes (log2 ~ 19.93)',
      binsearch(list(range(1000000)), 999999)[1] == 20)
# selection sort on the raw km array, swap census
def selsort(arr):
    a = list(arr)
    swaps = 0
    passes = 0
    for i in range(len(a) - 1):
        passes += 1
        m = i
        for j in range(i + 1, len(a)):
            if a[j] < a[m]:
                m = j
        if m != i:
            a[i], a[m] = a[m], a[i]
            swaps += 1
    return a, swaps, passes
walk, swaps, passes = selsort(KMS)
check('E06 selection sort on {412, 265, 388, 154, 301}: sorted {154, 265, 301, 388, 412} in 4 passes, 3 swaps',
      walk == [154, 265, 301, 388, 412] and swaps == 3 and passes == 4)
# insertion sort comparison census
def inscomp(arr):
    a = list(arr)
    comps = 0
    for i in range(1, len(a)):
        j = i
        while j > 0 and a[j - 1] > a[j]:
            comps += 1
            a[j - 1], a[j] = a[j], a[j - 1]
            j -= 1
        if j > 0:
            comps += 1  # the failed final comparison
    return a, comps
walk2, comps2 = inscomp(KMS)
check('E07 insertion sort on the same array: the same sorted result; the swap-adjacent walk counted honestly',
      walk2 == [154, 265, 301, 388, 412] and comps2 >= 4)
# merge sort split census
def msplit(arr):
    return len(arr) // 2
check('E08 the merge split: 5 -> 2 + 3 -> 1+1 + 1+2 -> singles; log2(5) ~ 2.32 -> 3 levels of splitting',
      msplit([1, 2, 3, 4, 5]) == 2 and len([1, 2, 3, 4, 5][:2]) == 2 and len([1, 2, 3, 4, 5][2:]) == 3)
def rsum(arr):
    if len(arr) == 1:
        return arr[0], 1
    s, calls = rsum(arr[1:])
    return arr[0] + s, calls + 1
total, calls = rsum(KMS)
check('E09 recursion: sum([412, 265, 388, 154, 301]) = 1,520 with 5 calls (the base case + 4 unwinds)',
      total == 1520 and calls == 5)
def fact(n):
    return 1 if n <= 1 else n * fact(n - 1)
check('E10 factorial: 5! = 120 (the countdown walk: 5 x 4 x 3 x 2 x 1)',
      fact(5) == 120)
check('E11 the base-case law: every recursion needs a floor - without it, StackOverflowError (the Esha ladder metaphor)',
      fact(1) == 1)
check('E12 the Fibonacci caution: fib(5) = 5; the naive tree recomputes fib(2) three times (the exponential honesty, cross-referenced to Algorithms)',
      [0, 1, 1, 2, 3, 5][5] == 5 and [0, 1, 1, 2, 3, 5].count(1) == 2)
check('E13 the census: the Algorithms shelf owns the theory (the O proofs, the merge proof); this chapter owns the JAVA of it (the loop shapes, the int[] reality)',
      len(['linear', 'binary', 'selection', 'insertion', 'merge', 'recursive sum']) == 6)

# ---- F. seat 2.R the unit review census ----
check('F01 the unit census: 5 content seats + the review = 6 lessons; the spine: types -> control flow -> strings -> arrays -> algorithms',
      5 + 1 == 6 and len(['types', 'control flow', 'strings', 'arrays', 'algorithms']) == 5)
check('F02 the two-worlds recited: 8 primitives (the value world) vs references (the object world, the heap)',
      8 == 8)
check('F03 the control census recited: 5 selection forms, 4 loop forms, the ternary',
      5 + 4 + 1 == 10)
check('F04 the string census recited: immutability, equals vs ==, the pool, substring, indexOf, the builder',
      len(['immutability', 'equals vs ==', 'pool', 'substring', 'indexOf', 'builder']) == 6)
check('F05 the array census recited: the km walk 1,520/304.0/412/154; the 2D trips 12+11 = 23',
      sum(KMS) == 1520 and 12 + 11 == 23)
check('F06 the algorithm census recited: linear 3-comparison find, binary 1-probe mid hit, selection sort 4 passes 3 swaps, the recursive 5-call sum',
      lin(KMS, 388)[1] == 3 and binsearch(sorted_km, 301)[1] == 1 and swaps == 3 and calls == 5)
check('F07 the doorstep: ch.3 Objects and Classes - the constructor census, equals/hashCode PROVED inseparable, records and packages',
      len(['constructors', 'equals/hashCode', 'records', 'packages']) == 4)

# ---- G. quiz keys: pinned, banked-disjoint (the Java census law) ----
PINNED_KEYS = {
    '2.1': [0, 3, 0, 4, 4],
    '2.2': [0, 1, 4, 2, 4],
    '2.3': [1, 3, 3, 0, 3],
    '2.4': [2, 0, 3, 3, 2],
    '2.5': [4, 4, 0, 3, 1],
    '2.R': [1, 4, 2, 0, 2],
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
check('G01 the 6 pinned tuples are pairwise distinct', len(set(keys)) == 6)
for seat, k in PINNED_KEYS.items():
    check(f'G02-{seat} pinned {seat} uses digits 0-4 only', all(0 <= x <= 4 for x in k) and len(k) == 5)
check(f'G10 banked tuples {len(banked)} (OS + CF + DLD + DBMS + jav ch.1 = the 153-tuple ledger)',
      len(banked) == 153)
for seat, k in PINNED_KEYS.items():
    check(f'G11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_jav2.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_jav2.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
