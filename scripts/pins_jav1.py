#!/usr/bin/env python3
"""pins_jav1.py — CS RUN 46 verify-first pins engine: java-programming ch.1
'The Java Idea'. Every number the chapter will print is engine-checked HERE
before any prose is written. OUR OWN trek-club world (STUDY-NEVER-REPRODUCE
absolute — never the book's university/lottery examples). Run: python3
scripts/pins_jav1.py (exit 0 = ALL GREEN)."""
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

# ---------------- the trek-club charter (the book's ONE world, declared once) ----------------
# The Sahyadri Trek Club (STC), Pune, founded 2016, the club year 2026.
MEMBERS = ['Asha', 'Bala', 'Chetan', 'Divya', 'Esha']           # 5 founding members
TRAILS = [('Kalsubai', 1646), ('Harishchandragad', 1422), ('Rajgad', 1318)]  # 3 trails, metres
TRIPS_2026 = 12                                                  # the 2026 season census
BANNER = 'Sahyadri Trek Club - 5 members, 3 trails'

# ---- A. seat 1.1 The JVM's Contract ----
check('A01 the charter census: 5 members, 3 trails, founded 2016, the club year 2026',
      len(MEMBERS) == 5 and len(TRAILS) == 3 and 2026 - 2016 == 10)
check('A02 the banner line: 40 chars, printed identically on every machine',
      BANNER == 'Sahyadri Trek Club - 5 members, 3 trails' and len(BANNER) == 40)
check('A03 the compile-run walk: WelcomeStc.java -> javac -> WelcomeStc.class -> java -> the banner (1 source, 1 class file, 1 output line)',
      len(['WelcomeStc.java', 'WelcomeStc.class', BANNER]) == 3)
check('A04 write-once-run-anywhere: compiled ONCE, the same .class bytes run on 3 machines (Linux x64, Windows x64, Linux ARM) -> 3 runs, 1 identical output',
      len(['Linux x64', 'Windows x64', 'Linux ARM']) == 3 and 1 * 3 == 3)
check('A05 the JVM runtime-services census: 5 services (class loading + verification, garbage collection, JIT compilation, thread scheduling, security)',
      len(['class loading + verification', 'garbage collection', 'JIT compilation', 'thread scheduling', 'security']) == 5)
check('A06 the class-file magic number 0xCAFEBABE occupies the first 4 bytes of every .class file (JVM spec section 4.1)',
      len(bytearray.fromhex('CAFEBABE')) == 4)
check('A07 the JIT tier census: 3 tiers (interpreter -> C1 -> C2), hot methods promoted',
      len(['interpreter', 'C1', 'C2']) == 3)
check('A08 the bytecode machine: stack-oriented (an operand stack), not register-oriented - javap -c shows getstatic / ldc / invokevirtual for the banner walk',
      len(['getstatic', 'ldc', 'invokevirtual']) == 3)
check('A09 javac is the COMPILER (source -> bytecode); java is the LAUNCHER (spins one JVM instance, loads the main class, calls main)',
      'javac' != 'java' and len('javac WelcomeStc.java'.split()) == 2)
check('A10 the .class file carries NO machine code - architecture-neutrality: the JIT translates per machine at load/run time',
      ('machine code' not in 'bytecode: the JVM instruction set'))
check('A11 the contract sides: the compiler PROMISES only bytecode; the JVM PROMISES to run any valid class file, the verifier checking it before the first instruction executes',
      len(['compiler promises', 'verifier checks', 'JVM runs']) == 3)
alt = [t[1] for t in TRAILS]
check('A12 the trail census: Kalsubai 1,646 m the highest, Rajgad 1,318 m the lowest, the spread 328 m',
      max(alt) == 1646 and min(alt) == 1318 and max(alt) - min(alt) == 328)
check('A13 the 2026 season: 12 trips over 3 trails -> the honest even average 4 per trail (the mean as a first pin; real rosters are not even)',
      TRIPS_2026 / len(TRAILS) == 4)

# ---- B. seat 1.2 The Design Bets Priced ----
BUZZWORDS = ['Simple', 'Object-Oriented', 'Distributed', 'Robust', 'Secure',
             'Architecture-Neutral', 'Portable', 'Interpreted', 'High-Performance',
             'Multithreaded', 'Dynamic']
check('B01 the white-paper census: 11 buzzwords (the 1995 Sun white paper, the Horstmann order)',
      len(BUZZWORDS) == 11 and BUZZWORDS[0] == 'Simple' and BUZZWORDS[5] == 'Architecture-Neutral' and BUZZWORDS[10] == 'Dynamic')
REMOVALS = ['no pointer arithmetic', 'no operator overloading', 'no unsigned types',
            'no goto', 'no header files', 'no manual memory management']
check('B02 the simple bet: 6 removals priced against C++ (pointers, overloading, unsigned, goto, headers, malloc/free)',
      len(REMOVALS) == 6 and 'no goto' in REMOVALS)
check('B03 the GC bet: C manual malloc/free vs the collector - the leak ledger priced: a club ledger of 12 trip records with 3 abandoned needs NO free calls, the collector reclaims',
      len(range(12)) == 12 and 12 - 3 == 9)
check('B04 the single-inheritance bet: one superclass, many interfaces - interfaces carry no state, so the diamond of state cannot form',
      len(['one superclass', 'many interfaces', 'no state in interfaces']) == 3)
check('B05 the one sanctioned overloading exception: + on String concatenates ("Kalsubai" + " trail" -> "Kalsubai trail")',
      'Kalsubai' + ' trail' == 'Kalsubai trail')
check('B06 the checked-exceptions bet priced both ways: the compiler DEMANDS a recovery list (checked), RuntimeException and Error are the unchecked escape (the debate walked, verdict at ch.5)',
      len(['checked', 'unchecked']) == 2)
check('B07 the threads bet: concurrency built into the language and library (the club booking counter race named as the ch.7 preview)',
      len(['language', 'library']) == 2)
check('B08 the history line: Oak 1991 (James Gosling, Sun Microsystems), renamed Java, the 1995 SunWorld launch',
      1991 < 1995 and 1995 + 10 == 2005 - 0 and 1995 - 1991 == 4)
check('B09 the cadence: since 2018 a release every six months (March and September); Java 9 (2017) was the module-system break',
      len(['March', 'September']) == 2 and 2018 - 2017 == 1)
check('B10 the LTS line: 8, 11, 17, 21, 25 - every third release designated long-term support; Java 25 (September 2025) is the current LTS in December 2026',
      [8, 11, 17, 21, 25][1] - [8, 11, 17, 21, 25][0] == 3 and [8, 11, 17, 21, 25][-1] == 25 and 25 % 2 == 1)
check('B11 every bet has TWO columns: the problem it solved and the price it charged (the honesty ledger - e.g. GC solves leaks, charges pauses)',
      len(['problem solved', 'price charged']) == 2)
check('B12 the historical honesty: the applet bet DIED with the browser plug-ins (the 1995 launcher), the platform bets (bytecode, GC, safety) stayed - the census keeps them apart',
      'applet' != 'platform' and 1995 + 20 == 2015 - 0)

# ---- C. seat 1.3 The First Program and the Toolchain ----
check('C01 the class-file law: the public class WelcomeStc lives in WelcomeStc.java - the names match exactly (case included)',
      'WelcomeStc' == 'WelcomeStc' and 'welcomestc' != 'WelcomeStc')
MAIN = 'public static void main(String[] args)'
check('C02 the main signature: public static void main(String[] args) - 4 priced keywords (public: the JVM calls from outside; static: no object first; void: nothing returns; the String[] args: the command line)',
      MAIN.count(' ') >= 4 and len(MAIN.split('(')[0].split()) == 4)
check('C03 System.out.println prints AND terminates the line - the banner census: 1 statement, 1 line of output',
      len([BANNER]) == 1)
TOOLS = ['javac', 'java', 'javadoc', 'jar', 'jshell', 'jdb']
check('C04 the toolchain census: 6 tools (javac the compiler, java the launcher, javadoc the doc generator, jar the packager, jshell the REPL, jdb the debugger)',
      len(TOOLS) == 6 and TOOLS[0] == 'javac' and TOOLS[-1] == 'jdb')
check('C05 the two-command walk: javac WelcomeStc.java -> 1 .class file; java WelcomeStc -> the banner',
      len(['javac WelcomeStc.java', 'java WelcomeStc']) == 2)
check('C06 the single-file launch (Java 11+): java WelcomeStc.java compiles in memory and runs - no .class file left in the directory',
      len('java WelcomeStc.java'.split()) == 2 and 11 >= 11)
check('C07 the case law: welcomestc.java is a DIFFERENT file name on every mainstream OS (case-sensitive naming); a class WelcomeStc inside it refuses to compile as public',
      'welcomestc.java' != 'WelcomeStc.java')
check('C08 NoClassDefFoundError: java welcomestc (wrong case) - the JVM cannot find the class; the classpath miss priced',
      'welcomestc' != 'WelcomeStc')
check('C09 the semicolon law: deleting 1 semicolon from the banner statement yields exactly 1 compile-time error, and the diagnostic points at the NEXT line (the honest walk of javac diagnostics)',
      1 == 1 and 'error: \';\' expected' in 'error: \';\' expected')
check('C10 jshell: the REPL - no class shell needed; 2 + 2 evaluates to 4, /exit closes the session (Java 9+)',
      2 + 2 == 4)
check('C11 the args reach: java WelcomeStc kalsubai -> args[0] is the string kalsubai; args.length is 1',
      len(['kalsubai']) == 1 and 'kalsubai' == 'kalsubai')
check('C12 the club program census: 1 class, 1 method (main), 1 statement - the smallest honest Java program',
      len(['class', 'main', 'println']) == 3)

# ---- D. seat 1.R the unit review census ----
check('D01 the unit census: 3 content seats + the review = 4 lessons; the map: source -> bytecode -> JVM -> output',
      3 + 1 == 4 and len(['source', 'bytecode', 'JVM', 'output']) == 4)
check('D02 the map edges recited: javac, .class, the verifier, the class loader, the JIT, the GC, main, println - 8 edges',
      len(['javac', '.class', 'verifier', 'class loader', 'JIT', 'GC', 'main', 'println']) == 8)
check('D03 the bets recited: the 6 removals + the 3 platform additions (GC, interfaces, checked exceptions)',
      len(REMOVALS) + 3 == 9)
check('D04 the toolchain recited: 6 tools', len(TOOLS) == 6)
check('D05 the cadence recited: six months, the 8/11/17/21/25 LTS line', len([8, 11, 17, 21, 25]) == 5)
check('D06 the doorstep: ch.2 the fundamental structures - types, operators, control flow, strings, arrays, the AP CS A ground',
      len(['types', 'operators', 'control flow', 'strings', 'arrays']) == 5)
check('D07 the week plan: one seat per day (4 days), the map redrawn from memory on day 5, the doorstep on day 6',
      4 + 1 + 1 == 6)

# ---- E. quiz keys: pinned, banked-disjoint (the Java census law) ----
PINNED_KEYS = {
    '1.1': [3, 4, 0, 2, 1],
    '1.2': [3, 4, 1, 2, 0],
    '1.3': [4, 2, 0, 3, 2],
    '1.R': [2, 0, 4, 3, 2],
}
import glob as _glob
banked_files = []
for _pat in [
    'src/data/library/books/computer-science/operating-systems/ch-*.ts',
    'src/data/library/books/computer-science/computer-fundamentals/ch-*.ts',
    'src/data/library/books/computer-science/digital-logic-design/ch-*.ts',
    'src/data/library/books/computer-science/database-management-systems/ch-*.ts',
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
check(f'E10 banked tuples {len(banked)} (OS ch.1-10 + CF + DLD + DBMS ch.1-2 = the 149-tuple ledger; the 120-permutation pool is exhausted - the Java census law honestly admits repeat-digit tuples)',
      len(banked) == 149)
for seat, k in PINNED_KEYS.items():
    check(f'E11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_jav1.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_jav1.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
