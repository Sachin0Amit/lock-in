#!/usr/bin/env python3
"""assemble_cs54.py — CS RUN 54 chapter assembler for java-programming ch.6
'The Collections and Streams' (three seats 9.1..9.R authored by the swarm
against the banked specs + pins — pins_jav9.py ALL GREEN 32/32 before any
prose; the orchestrator's post-swarm escape scan found ZERO corruptions —
the escape law taught in the COMMON_SPEC held). Concatenates the 12 staged
part files into
src/data/library/books/computer-science/java-programming/ch-09.ts
with lesson exports + the chapter9 export (status 'complete', lessons
5.1..5.R, plannedLessons []). book.ts: wires the chapter9 import + entry,
flips the BOOK STATUS to 'complete' (9 of 9 — THE CLOSE) and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/jav-ch09-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/java-programming'

SEATS = ['91', '92', '9R']
PARTS = {s: [f'part-jav{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Java Programming - chapter 9 "The Synthesis and the Doorstep" (
 * whole-chapter 3-of-3: CS RUN 54, 2026-12-11 — THE BOOK CLOSE). The
 * pins engine ALL GREEN 32/32 before any prose: the full eight-chapter
 * arc recited with every pinned witness. The platform on one page (the
 * arc ch.1-9; the world census 4,386 / 10,400 / 2,080; the type
 * machinery 1,920 / 3,840 / 6,000 / 7,000 / 13,000; the robustness
 * 500 / 250 / refused / 21 / 4.2; the library spine the sorted walk /
 * 4,800 / Pune 2 Delhi 2 Nashik 1; the concurrency the counter 2,000
 * / the tiny walk the honest 43 / the Futures 13,000; the craft 8,400
 * / 9,400 / the Integer cache -128 to 127; the six disciplines beside
 * the arc). The craft census (the eight predict-the-output shapes,
 * the eight find-the-bug traps, the six recognition families - 22
 * rows; the registers OCA chs 1-6 / OCP chs 4-8 / AP CS A chs 1-4).
 * The review and the book close (the census 4+6+4+4+4+4+5+4+3 = 38
 * lessons; the four poles recited; the synthesis strip summing the
 * twelve witnesses to 52,400; the doorsteps Spring / Kotlin / Groovy
 * / Scala; the DBMS resumption 2 of 10 with the ch.3 bank standing).
 * The palette is the DLD slate scheme - the library-wide standard
 * since 2284c81f.)
 *
 * PROVENANCE: ground = all four poles - cs-jav-cj12e (Horstmann,
 * Core Java 12e vol 1), cs-jav-ej3e (Bloch, Effective Java 3e),
 * cs-jav-jcip (Goetz et al.), cs-jav-tij4e (Eckel, Thinking in Java
 * 4e) - the jav-src extracts. STUDY-NEVER-REPRODUCE absolute: every
 * roster, program, output, figure, quiz item and exercise below is
 * OUR OWN, engine-pinned in scripts/pins_jav9.py and closed
 * per-lesson by the Z census (verify-cs-jav-ch09.ts).
 */
'''

LESSON_META = {
    '91': ("lesson91", 'jav-platform-one-page', '9.1',
           'The Platform on One Page',
           ['the book census: 9 chapters, 38 lessons (35 shipped + these three), the four-pole home complete; THE PLATFORM ARC RECITED: the JVM contract (ch.1) → the fundamental structures (ch.2) → the objects (ch.3) → the type machinery (ch.4) → the robustness machinery (ch.5) → the library spine (ch.6) → the concurrency craft (ch.7) → the effective craft (ch.8) → the synthesis (ch.9)',
            'the world census recited: 5 members, 3 trails (Kalsubai 1,646 m / Harishchandragad 1,422 m / Rajgad 1,318 m), the 4,386-meter roster; the fees 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400, the honest mean 2,080 — the numbers that carried every chapter',
            'the type machinery and the robustness recited: the Guide discount 2,400 × 0.8 = 1,920 both guides (sum 3,840); the abstract Trip census DayTrip 500 × 12 = 6,000, Expedition 450 × 10 + 2,500 = 7,000, together 13,000; the refund walk 8 days → 500, 3 days → 250, day-of-departure refused; the ratings {4, 5, 4, 5, 3} sum 21 mean 4.2; the roster file 5 lines',
            'the library spine and the concurrency recited: the sorted walk Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 (firstKey Rajgad, lastKey Kalsubai); the guides filter 2 of 5 with fees 4,800; the grouping Pune 2 / Delhi 2 / Nashik 1; the broken counter (each desk 1,000, the honest 2,000, the broken fewer-that-varies); the tiny walk 41 → 42/42 with one lost of the honest 43; the Futures merging 6,000 + 7,000 = 13,000',
            'the craft and the disciplines beside: the builder itinerary 500 × 12 + 2,400 = 8,400 with the with-pattern sibling 9,400; the Integer cache −128 to 127 (100 true, 200 false); the six disciplines on one strip — catch or declare; the reverse close order; the 5 equals laws + the hash law; the five happens-before rules; the recipe; red-green-refactor. The platform on one page, honestly: what the reader now owns'],
           ['recite the platform arc chapter by chapter with one witness each',
            'recite the world census cold (the roster, the trails, the fees)',
            'walk the synthesis number strip and say which chapter owns each',
            'recite the six disciplines and name the chapter that taught each',
            'say what the reader now owns and what the doorsteps are'],
           [],
           ['cs-jav-cj12e', 'cs-jav-ej3e', 'cs-jav-jcip', 'cs-jav-tij4e']),
    '92': ("lesson92", 'jav-craft-census', '9.2',
           'The Craft Census',
           ['the exam census: everything the book taught, priced the way the registers ask it; THE EIGHT QUESTION SHAPES: the constructor order (chs 3-4), the dispatch (ch.4), the erasure verdict (ch.4), the close order + suppressed (ch.5), the pipeline laziness (ch.6), the lost update (ch.7), the Integer cache (ch.8), the boxed comparison (ch.8)',
            'THE PREDICT-THE-OUTPUT BATTERY: the constructor-order walk (the static counter to 5, the super rungs first); the dispatch verdict (a Member variable holding a Guide answering 1,920 through the override); the erasure verdict (both lists java.util.ArrayList at runtime); the close-order walk (two resources closed reverse, the suppressed rider)',
            'THE FIND-THE-BUG BATTERY: the empty catch (EJ 77); the forgotten close; the for-each remove (the ConcurrentModificationException); the blind Optional get; the null-returning find; the mutable key; the exposure bug; the this-escape — eight traps with their one-line fixes',
            'THE RECOGNITION BATTERY: override vs overload; checked vs unchecked; the O-table (ArrayList get O(1), HashSet contains O(1), TreeMap O(log n)); PECS; the five happens-before rules; the three concurrent collections; THE CENSUS TABLE: 8 shapes + 8 traps + 6 families = 22 rows, every row carrying its unit and its pinned witness',
            'the close: the OCA/OCP registers named for the whole book (the Java SE Programmer I covers chs 1-6; the Programmer II covers chs 4-8; the AP CS A units ride chs 1-4); the study method recited (the week plans of the eight reviews); the doorstep to the final review'],
           ['recite the eight question shapes and their chapters',
            'walk a constructor-order predict-the-output cold',
            'solve one trap from each battery and name its one-line fix',
            'recite the census table’s 22 rows with their witnesses',
            'map the book’s chapters onto the OCA/OCP/AP registers'],
           ['jav-platform-one-page'],
           ['cs-jav-cj12e', 'cs-jav-ej3e', 'cs-jav-jcip', 'cs-jav-tij4e']),
    '9R': ("lesson9R", 'jav-unit-9-completion-review', '9.R',
           'Unit 9 Completion Review — and the Book Closes',
           ['the unit census: 2 content seats + review = 3 lessons; THE BOOK CLOSES at 9 of 9 / 38 lessons; the book census recited: the platform chapter (4 lessons), the vocabulary chapter (6), the objects chapter (4), the type machinery (4), the robustness machinery (4), the library spine (4), the concurrency craft (5), the effective craft (4), the synthesis (3)',
            'THE FOUR POLES CASHED: Core Java 12e (the reference arc), Thinking in Java 4e (the WHY pole), Effective Java 3e (the idioms), Java Concurrency in Practice (the craft) — the book’s provenance recited; THE SYNTHESIS STRIP: the whole book’s most-quoted witnesses on one bar — 4,386 the roster; 10,400 / 2,080 the fees; 1,920 the discount; 6,000 / 7,000 / 13,000 the trips; 500 / 250 the refunds; 21 / 4.2 the ratings; 2,000 / 43 the counter; 8,400 / 9,400 the itineraries — the strip’s sum 52,400',
            'the unit review: the platform-on-one-page walk and the craft census recited; the exam craft: one worked predict-the-output, one find-the-bug, one recognition — each a 4+ step chain; the OCA/OCP registers named',
            'THE DOORSTEPS: Backend Engineering’s Spring ecosystem (the dependency-injection world of 8.1 cashed into the framework; the annotations of 5.3 cashed into the wiring); the JVM’s modern language family named — Kotlin, Groovy, Scala (the same bytecode, the same platform)',
            'THE CLOSE: the shelf resumes — the DBMS book waits at 2 of 10 with its ch.3 bank standing (the SKS 7e arc); the CS shelf’s remaining planned books continue per the standing never-stop directive; the reader’s hand-off — the server doorstep, the idioms in production, the next book; the book’s last word priced on the world that carried it'],
           ['recite the book census chapter by chapter (4+6+4+4+4+4+5+4+3 = 38)',
            'recite the four poles and the synthesis strip (the 52,400 sum)',
            'solve one exam shape from each battery cold',
            'walk the doorsteps and choose a road',
            'say where the shelf goes next (the DBMS resumption)'],
           ['jav-platform-one-page', 'jav-craft-census'],
           ['cs-jav-cj12e', 'cs-jav-ej3e', 'cs-jav-jcip', 'cs-jav-tij4e']),
}


CHAPTER_SUMMARY = ("The synthesis: the platform on one page (the nine-chapter "
                   "arc recited with every pinned witness, the disciplines "
                   "beside it), the craft census at exam level (the 22-row "
                   "table — eight predict-the-output shapes, eight "
                   "find-the-bug traps, six recognition families — mapped "
                   "onto the OCA/OCP registers), and the doorsteps — Spring's "
                   "ecosystem, the JVM's language family, and the shelf's "
                   "resumption. The book closes at 9 of 9 chapters, 38 "
                   "lessons.")


def ts_list(items):
    if not items:
        return '[]'
    lines = ',\n'.join(f"    '{i}'" for i in items)
    return '[\n' + lines + ',\n  ]'


def build_chapter() -> str:
    out = [HEADER]
    for seat in SEATS:
        for part in PARTS[seat]:
            src = (WIP / part).read_text(encoding='utf-8')
            src = re.sub(r"^import type \{[^}]*\} from '.*types'\s*\n", '', src, flags=re.M)
            if [l for l in src.splitlines() if l.startswith('import ')]:
                raise SystemExit(f'{part}: unstripped import remains')
            src = src.replace('\n\n\n', '\n\n')
            out.append('// ---------------------------------------------------------------------------\n// seat {0} part {1}\n// ---------------------------------------------------------------------------\n\n'.format(seat, part))
            out.append(src.rstrip() + '\n\n')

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

    lessons_ts = ',\n'.join('  ' + LESSON_META[s][0] for s in SEATS)
    out.append('''// ---------------------------------------------------------------------------
// Chapter 5 export
// ---------------------------------------------------------------------------

export const chapter9: Chapter = {{
  number: 9,
  slug: 'the-synthesis-and-the-doorstep',
  title: 'The Synthesis and the Doorstep',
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
    if "import { chapter9 } from './ch-09'" not in bt:
        bt = bt.replace("import { chapter8 } from './ch-08'",
                        "import { chapter8 } from './ch-08'\nimport { chapter9 } from './ch-09'", 1)
        print('book.ts: chapter9 import added')
    planned_re = re.compile(r"  \{\n    number: 9,\n    slug: 'the-synthesis-and-the-doorstep',.*?\n  \},\n", re.S)
    if planned_re.search(bt):
        bt = planned_re.sub("  chapter9,\n", bt, count=1)
        print('book.ts: planned ch.9 object replaced by chapter9 entry')
    elif re.search(r"^  chapter9,\n", bt, re.M):
        print('book.ts: chapter9 entry already present')
    else:
        raise SystemExit('book.ts: neither a planned ch.9 object nor a chapter9 entry — unexpected state')
    new_status = (" * STATUS: COMPLETE — 9 of 9 chapters, 38 lessons (CS RUNS 46-54,\n"
                  " *   2026-12-10/11: the platform, vocabulary, objects, type\n"
                  " *   machinery, robustness, library-spine, concurrency,\n"
                  " *   effective-craft and synthesis chapters — the four-pole\n"
                  " *   home closed whole). The DBMS book is PAUSED per the owner\n"
                  " *   directive (2 of 10 chapters, ch.3 banked for its next fire).\n")
    status_re = re.compile(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*")
    if status_re.search(bt):
        bt = status_re.sub(new_status.replace('\\', '\\\\'), bt, count=1)
        print('book.ts: STATUS header refreshed (ch.1-6 complete, book in-progress)')
    book.write_text(bt, encoding='utf-8')


def main() -> None:
    target = BOOK / 'ch-09.ts'
    target.write_text(build_chapter(), encoding='utf-8')
    n_lines = target.read_text(encoding='utf-8').count('\n')
    print(f'ch-09.ts written: {n_lines} lines')
    wire_book()
    print('assemble_cs54.py done')


if __name__ == '__main__':
    main()
