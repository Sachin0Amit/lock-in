#!/usr/bin/env python3
"""assemble_cs46.py — CS RUN 46 chapter assembler for java-programming ch.1
'The Java Idea' (the book's OPENING chapter; four seats 1.1..1.R authored by
the swarm against the banked specs + pins — the pins engine ALL GREEN 54/54
before any prose; the sixth-recycle event mid-swarm recovered with zero
content loss via the standing protocol: local store rewound to f85b3758,
origin/main held the bank at 4e9bb0fb, reset --hard, all 12 untracked part
files survived; one silent single-backslash KaTeX corruption ($\\div$) in
seat 11 part-c caught by the seat-1R flag and fixed at the WIP source).
Concatenates the 12 staged part files into
src/data/library/books/computer-science/java-programming/ch-01.ts
with lesson exports + the chapter1 export (status 'complete', lessons
1.1..1.R, plannedLessons []). book.ts: wires the chapter1 import + entry
(the planned ch.1 object replaced), sets the book status 'in-progress'
(1 of 9 chapters) and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/jav-ch01-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/java-programming'

SEATS = ['11', '12', '13', '1R']
PARTS = {s: [f'part-jav{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Java Programming - chapter 1 "The Java Idea" (the book's OPENING
 * chapter, whole-chapter 4-of-4: CS RUN 46, 2026-12-10). The owner
 * directive paused DBMS (2 of 10 chapters, ch.3 banked) and opened the
 * Java lane: author the book COMPLETE. The pins engine ALL GREEN 54/54
 * before any prose: OUR OWN trek-club world (the Sahyadri Trek Club,
 * Pune, founded 2016, the club year 2026 — members Asha, Bala, Chetan,
 * Divya, Esha; trails Kalsubai 1,646 m, Harishchandragad 1,422 m, Rajgad
 * 1,318 m; 12 trips in the 2026 season, the honest even mean 4 per
 * trail; the 40-char banner 'Sahyadri Trek Club - 5 members, 3
 * trails'). The JVM's contract walked on the club's own first program
 * (the compile-run pipeline, the magic number 0xCAFEBABE over the
 * first 4 bytes, the stack-machine honesty of getstatic / ldc /
 * invokevirtual, the three machines one banner census, the 5
 * runtime-service windows with the 3-tier JIT ladder inside, the
 * verifier's before-first-instruction gate); the design bets priced
 * on a two-column ledger (the 11 white-paper buzzwords, the 6 removals,
 * the 3 additions — GC on the club's 12-record ledger with 3 abandoned,
 * the diamond of state priced against one-superclass-many-interfaces,
 * checked exceptions both ways, the release cadence six months since
 * 2018 with the LTS line 8/11/17/21/25); the first program and the
 * toolchain (the main signature priced keyword by keyword, the
 * file-name law, the 6-tool bench, the single-file launch, jshell,
 * the honest diagnostics — NoClassDefFoundError and the semicolon
 * pointing at the NEXT line); and the unit review (the 8-edge concept
 * map, the exam craft, the week plan, the ch.2 doorstep). The palette
 * is the DLD slate scheme — the library-wide standard since 2284c81f.)
 *
 * PROVENANCE: ground = cs-jav-cj12e (Horstmann, Core Java 12e vol 1,
 * ch.1-2 and ch.3 §3.1-3.2 — the jav-src extracts) + cs-jav-tij4e
 * (Eckel, Thinking in Java 4e ch.1 — the WHY pole) + cs-jav-ap-csa
 * (the AP CS A unit census + the OCA/OCP certification registers).
 * STUDY-NEVER-REPRODUCE absolute: every roster, program, output,
 * figure, quiz item and exercise below is OUR OWN, engine-pinned in
 * scripts/pins_jav1.py and closed per-lesson by the Z census
 * (verify-cs-jav-ch01.ts).
 */
'''

LESSON_META = {
    '11': ("lesson11", 'jav-the-jvm-contract', '1.1',
           'The JVM’s Contract',
           ['the charter census: the Sahyadri Trek Club — 5 members, 3 trails (Kalsubai 1,646 m, Harishchandragad 1,422 m, Rajgad 1,318 m), founded 2016, the club year 2026, 12 trips with the honest even mean 4 per trail', 'the compile-run walk: WelcomeStc.java → javac → WelcomeStc.class → java → the 40-char banner — 1 source, 1 class file, 1 output line', 'the class-file census: the magic number 0xCAFEBABE over the first 4 bytes (JVM spec §4.1), bytecode as the JVM’s instruction set — not machine code, the stack-machine honesty (getstatic / ldc / invokevirtual)', 'javac the COMPILER and java the LAUNCHER (spins one JVM instance, loads the main class, calls main); write-once-run-anywhere priced: compiled once, the same bytes run on 3 machines with 1 identical output', 'the runtime-services census: 5 services (class loading + verification, garbage collection, JIT compilation with the 3-tier ladder interpreter → C1 → C2, thread scheduling, security) — each cross-referenced to the OS book that owns its theory', 'the contract’s two sides: the compiler promises only bytecode; the JVM promises to run any valid class file, the verifier checking it BEFORE the first instruction executes'],
           ['walk the banner’s compile-run pipeline and name every artifact it produces', 'read the class file’s opening bytes and say what the magic number certifies', 'tell javac and java apart by what each one does to the same file', 'recite the five runtime services and name the OS theory behind each', 'price write-once-run-anywhere on the three-machine census'],
           [],
           ['cs-jav-cj12e', 'cs-jav-ap-csa']),
    '12': ("lesson12", 'jav-design-bets-priced', '1.2',
           'The Design Bets Priced',
           ['every language is a ledger of bets: the 1995 Sun white paper’s 11 buzzwords (Simple, Object-Oriented, Distributed, Robust, Secure, Architecture-Neutral, Portable, Interpreted, High-Performance, Multithreaded, Dynamic) as the design-goal census', 'the removal ledger — 6 bets against C++: no pointer arithmetic, no operator overloading (the + on String the one sanctioned exception), no unsigned types, no goto, no header files, no manual memory management', 'the GC bet priced on the club: a 12-record ledger with 3 abandoned needs no free calls — what GC solves (leaks, dangling pointers, double frees) and what it charges (pauses, overhead)', 'the single-inheritance bet + the interface invention: the diamond of state cannot form when one superclass and many stateless interfaces rule', 'the checked-exceptions bet priced both ways (the compiler demands a recovery list; RuntimeException and Error the unchecked escape) and the threads bet (the booking-counter race named as the ch.7 preview)', 'the release ledger: Oak 1991 → Java 1995, the six-month cadence since 2018, the LTS line 8, 11, 17, 21, 25 — every third release, Java 25 (September 2025) the current LTS in the club year 2026'],
           ['recite the 11-buzzword census in the white paper’s order', 'price each removal on its two-column ledger: the problem solved and the price charged', 'walk the GC ledger and say what the collector reclaims and at what cost', 'draw the diamond of state both ways and say why Java’s answer forbids it', 'read the release timeline: the cadence, the LTS line, the current LTS'],
           ['jav-the-jvm-contract'],
           ['cs-jav-cj12e', 'cs-jav-tij4e']),
    '13': ("lesson13", 'jav-first-program-toolchain', '1.3',
           'The First Program and the Toolchain',
           ['the smallest honest Java program: 1 class, 1 method, 1 statement — the 40-char banner on the screen', 'the main signature priced keyword by keyword: public (the JVM calls from outside), static (no object first), void (nothing returns), main (the agreed name), String[] args (the command line: args[0] is "kalsubai", args.length 1)', 'the file-name law: the public class WelcomeStc lives in WelcomeStc.java — the names match exactly, case included', 'the toolchain census: 6 tools (javac, java, javadoc, jar, jshell, jdb) + the two-command walk and the Java 11+ single-file launch that compiles in memory', 'the honest diagnostics: the case law (java welcomestc → NoClassDefFoundError, the classpath miss), the semicolon law (1 deletion → exactly 1 error, pointing at the NEXT line), the brace discipline', 'jshell the REPL (Java 9+): 2 + 2 → 4, no class shell needed, /exit closes the session'],
           ['write and run the banner program through the two-command walk, reading every artifact', 'price each keyword of the main signature by what breaks without it', 'run the toolchain census and match each tool to its one-line job', 'break the program twice on purpose and read the diagnostics like sentences', 'try the program in jshell and explain what the REPL leaves out'],
           ['jav-the-jvm-contract', 'jav-design-bets-priced'],
           ['cs-jav-cj12e', 'cs-jav-ap-csa']),
    '1R': ("lesson1R", 'jav-unit-1-completion-review', '1.R',
           'Unit 1 Completion Review',
           ['the unit census: the contract (1 source → 1 class → 1 banner; 3 machines one banner; 0xCAFEBABE 4 bytes; 3 JIT tiers; 5 services), the bets (11 buzzwords, 6 removals + 3 additions), the first program (the signature priced, 6 tools, the honest diagnostics)', 'the concept map walked edge by edge (8 edges: javac, .class, the verifier, the class loader, the JIT, the GC, main, println) — the banner’s journey told as pipeline then as bets', 'the exam craft: the role question (compiler vs launcher vs verifier vs JIT), the signature question (which keyword missing → which break), the diagnostic question — each with its answer strategy', 'the week plan: one seat per day (4 days), the map redrawn from memory on day 5, the doorstep on day 6', 'the doorstep: chapter 2 The Fundamental Structures — types (the primitives/references two worlds), operators, selection and iteration, strings’ immutability, arrays incl. the AP-style 2D craft, and the algorithmic spine (searching, sorting, recursion)'],
           ['recite the unit census seat by seat with every pinned number', 'walk the 8-edge concept map and name each edge’s promise and service', 'solve the three exam question shapes cold (role, signature, diagnostic)', 'state the two-column honesty for every design bet recited', 'say what chapter 2 gives the club and why it starts with the two worlds'],
           ['jav-the-jvm-contract', 'jav-design-bets-priced', 'jav-first-program-toolchain'],
           ['cs-jav-cj12e', 'cs-jav-ap-csa']),
}

CHAPTER_SUMMARY = ("The platform chapter prices the promise: the JVM's "
                   "contract walked on the club's own first program (the "
                   "compile-run pipeline, bytecode and its magic number, "
                   "the stack-machine honesty, write-once-run-anywhere on "
                   "three machines, the five runtime services with the "
                   "tiered JIT inside), the language's design bets priced "
                   "on a two-column ledger (the white-paper buzzwords, the "
                   "six removals against C++, GC on the club's abandoned "
                   "records, single inheritance with stateless interfaces "
                   "against the diamond, checked exceptions both ways, the "
                   "release cadence and the LTS line), and the first "
                   "program through the real toolchain (the main signature "
                   "priced keyword by keyword, the file-name law, the "
                   "six-tool bench, jshell, and the honest diagnostics "
                   "read like sentences), closed by the unit review.")


def ts_list(items):
    if not items:
        return '[]'
    lines = ',\n'.join(f"    '{i}'" for i in items)
    return '[\n' + lines + ',\n  ]'


def build_chapter() -> str:
    out = [HEADER]
    # ---- 1) part files: strip the type import, keep everything else ----
    for seat in SEATS:
        for part in PARTS[seat]:
            src = (WIP / part).read_text(encoding='utf-8')
            src = re.sub(r"^import type \{[^}]*\} from '.*types'\s*\n", '', src, flags=re.M)
            if [l for l in src.splitlines() if l.startswith('import ')]:
                raise SystemExit(f'{part}: unstripped import remains')
            src = src.replace('\n\n\n', '\n\n')
            out.append('// ---------------------------------------------------------------------------\n// seat {0} part {1}\n// ---------------------------------------------------------------------------\n\n'.format(seat, part))
            out.append(src.rstrip() + '\n\n')

    # ---- 2) lesson exports ----
    for seat in SEATS:
        var, lid, number, title, concepts, objectives, prereqs, sources = LESSON_META[seat]
        out.append('''// ---------------------------------------------------------------------------
// Lesson {number} export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const {var}: Lesson = {{
  id: '{lid}',
  number: '{number}',
  title: '{title}',
  concepts: {concepts},
  objectives: {objectives},
  prerequisites: {prereqs},
  sources: {sources},
  blocks: [...blocks{seat}a, ...blocks{seat}b, ...blocks{seat}c],
}}

'''.format(number=number, var=var, lid=lid, title=title,
           concepts=ts_list(concepts), objectives=ts_list(objectives),
           prereqs=ts_list(prereqs), sources=ts_list(sources), seat=seat))

    # ---- 3) chapter export ----
    lessons_ts = ',\n'.join('  ' + LESSON_META[s][0] for s in SEATS)
    out.append('''// ---------------------------------------------------------------------------
// Chapter 1 export
// ---------------------------------------------------------------------------

export const chapter1: Chapter = {{
  number: 1,
  slug: 'the-java-idea',
  title: 'The Java Idea',
  summary: '{summary}',
  status: 'complete',
  lessons: [
{lessons}
  ],
  plannedLessons: [],
}}
'''.format(summary=CHAPTER_SUMMARY.replace("'", "\\'"), lessons=lessons_ts))
    return ''.join(out)


def wire_book() -> None:
    book = BOOK / 'book.ts'
    bt = book.read_text(encoding='utf-8')
    if "import { chapter1 } from './ch-01'" not in bt:
        bt = bt.replace("const chapters: Chapter[] = [",
                        "import { chapter1 } from './ch-01'\n\nconst chapters: Chapter[] = [", 1)
        print('book.ts: chapter1 import added')
    planned_re = re.compile(r"  \{\n    number: 1,\n    slug: 'the-java-idea',.*?\n  \},\n", re.S)
    if planned_re.search(bt):
        bt = planned_re.sub("  chapter1,\n", bt, count=1)
        print('book.ts: planned ch.1 object replaced by chapter1 entry')
    elif re.search(r"^  chapter1,\n", bt, re.M):
        print('book.ts: chapter1 entry already present')
    else:
        raise SystemExit('book.ts: neither a planned ch.1 object nor a chapter1 entry — unexpected state')
    new_status = (" * STATUS: IN PROGRESS — ch.1 'The Java Idea' COMPLETE (CS RUN 46,\n"
                  " *   2026-12-10, whole-chapter 4-of-4: the JVM's contract, the design\n"
                  " *   bets priced, the first program and the toolchain, the unit review).\n"
                  " *   Chapters 2-9 planned (fundamental structures, objects and classes,\n"
                  " *   inheritance/interfaces/generics, exceptions/IO/annotations, the\n"
                  " *   collections and streams, concurrency, the effective craft, the\n"
                  " *   synthesis). The DBMS book is PAUSED per the owner directive (2 of\n"
                  " *   10 chapters, ch.3 banked for its next fire).\n")
    status_re = re.compile(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*")
    if status_re.search(bt):
        bt = status_re.sub(new_status.replace('\\', '\\\\'), bt, count=1)
        print('book.ts: STATUS header refreshed (ch.1 complete, book in-progress)')
    bt = bt.replace("  status: 'planned',\n  accent: ['#ea580c', '#c2410c'],",
                    "  status: 'in-progress',\n  accent: ['#ea580c', '#c2410c'],")
    book.write_text(bt, encoding='utf-8')


def main() -> None:
    target = BOOK / 'ch-01.ts'
    target.write_text(build_chapter(), encoding='utf-8')
    n_lines = target.read_text(encoding='utf-8').count('\n')
    print(f'ch-01.ts written: {n_lines} lines')
    wire_book()
    print('assemble_cs46.py done')


if __name__ == '__main__':
    main()
