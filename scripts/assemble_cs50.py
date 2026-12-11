#!/usr/bin/env python3
"""assemble_cs50.py — CS RUN 50 chapter assembler for java-programming ch.5
'Exceptions, IO and Annotations' (four seats 5.1..5.R authored by the swarm
against the banked specs + pins — pins_jav5.py ALL GREEN 53/53 before any
prose; the orchestrator's post-swarm escape scan found ZERO corruptions —
the escape law taught in the COMMON_SPEC held). Concatenates the 12 staged
part files into
src/data/library/books/computer-science/java-programming/ch-05.ts
with lesson exports + the chapter5 export (status 'complete', lessons
5.1..5.R, plannedLessons []). book.ts: wires the chapter5 import + entry,
keeps 'in-progress' (5 of 9) and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/jav-ch05-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/java-programming'

SEATS = ['51', '52', '53', '5R']
PARTS = {s: [f'part-jav{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Java Programming - chapter 5 "Exceptions, IO and Annotations" (
 * whole-chapter 4-of-4: CS RUN 50, 2026-12-11). The pins engine ALL GREEN
 * 53/53 before any prose: the robustness machinery on the trek-club world.
 * The exception hierarchy (Throwable -> Error + Exception ->
 * RuntimeException; the checked RefundDeniedException and the unchecked
 * RatingBugException; the catch-or-declare rule; the refund walk on a
 * 500-rupee Kalsubai seat - 8 days 100 percent 500, 3 days 50 percent
 * 250, day of departure REFUSED; the ratings census 4-5-4-5-3 sum 21 mean
 * 4.2 with the index-5 refusal; the multi-catch and the chaining; the EJ
 * verdicts 69/70/72/75/77 with the five standard doors). The resource
 * discipline (the roster file roster.txt - 5 lines, the fee sum 10,400,
 * the mean 2,080; the byte/character IO door census; IOException checked
 * with FileNotFoundException its subclass; the old try/finally three
 * failures; try-with-resources with AutoCloseable, the reverse close
 * order, the suppressed exception; the Files/Path modern short doors).
 * The wiring layer (the four standing annotations cashed; @interface
 * LedCapable with maxSeats 24; the reflection read Guide true / Trekker
 * false; the SOURCE/CLASS/RUNTIME retention census; the naming-pattern
 * lie - 3 spelled, 2 meant; EJ items 39/40/41). The palette is the DLD
 * slate scheme - the library-wide standard since 2284c81f.)
 *
 * PROVENANCE: ground = cs-jav-cj12e (Horstmann, Core Java 12e vol 1
 * ch.7 'Exceptions, Assertions, and Logging' - the jav-src extract) +
 * cs-jav-ej3e (Bloch, Effective Java 3e ch.10 items 69-77 + ch.6 items
 * 34-41). STUDY-NEVER-REPRODUCE absolute: every class, roster, program,
 * output, figure, quiz item and exercise below is OUR OWN, engine-pinned
 * in scripts/pins_jav5.py and closed per-lesson by the Z census
 * (verify-cs-jav-ch05.ts).
 */
'''

LESSON_META = {
    '51': ("lesson51", 'jav-checked-unchecked-priced', '5.1',
           'Checked versus Unchecked, Priced',
           ['the van leaves at dawn: a member cancels the day of departure — the return-code world priced honestly (return -1? a null? the ambiguity when -1 is a legal fee) → Java’s alternative exit path: the method throws; the mission: transfer control from where the error occurred to a handler that can deal with it', 'THE HIERARCHY: Throwable → Error + Exception; Exception → RuntimeException + the checked rest; Error = the runtime’s internal failures; RuntimeException = YOUR fault (bad cast, out-of-bounds, null dereference); the checked rest = a bad thing happened to an otherwise good program; the JLS verdict: Error + RuntimeException unchecked, everything else checked', 'CHECKED, PRICED: the club’s own class RefundDeniedException extends Exception; the header advertises it — public int refund(int daysBefore) throws RefundDeniedException; THE COMPILER’S RULE: catch or declare; the refund walk on a Kalsubai seat (500): 8 days → 100 percent → 500 back; 3 days → 50 percent → 250 back; 0 days → REFUSED (the van leaves, the seat released, no rupees back)', 'UNCHECKED, PRICED: class RatingBugException extends RuntimeException — a programming error, the fix is code not a handler; the ratings census {4, 5, 4, 5, 3} sum 21 mean 4.2; the index-5 walk on a length-5 array refused: ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5', 'the craft close: the multi-catch (one handler, two unrelated types); the exception chaining with getCause(); the EJ verdicts — item 69 exceptions only for exceptional conditions, item 70 checked for recoverable / runtime for programming errors, item 72 favor the standard exceptions (the five doors), item 75 failure-capture information in the message, item 77 never ignore (the empty catch block priced)',
            ],
           ['price the return-code world against the throw on the dawn cancellation',
            'read the hierarchy and place any exception on its branch (Error, RuntimeException, checked)',
            'walk the refund ladder on all three windows and say which throws',
            'predict the compile verdict on five unhandled calls (the catch-or-declare gate)',
            'choose the honest door for a given mistake from the five standard exceptions'],
           [],
           ['cs-jav-cj12e', 'cs-jav-ej3e']),
    '52': ("lesson52", 'jav-try-with-resources-io-census', '5.2',
           'try-with-resources and the IO Census',
           ['the roster graduates to a file: roster.txt carries 5 lines, one per member; the read-back census: the fee sum 10,400, the honest mean 2,080; the IO door census: the BYTE doors (InputStream / OutputStream — raw 8-bit, binary) versus the CHARACTER doors (Reader / Writer — text, the charset applied)', 'THE CHECKED IO VERDICT: IOException is checked — every file door declares it; FileNotFoundException its subclass (the missing roster.txt caught by its own arm first); the ch.2 Scanner cashed: new Scanner(Path.of("roster.txt")) walking hasNextLine / nextLine / nextInt', 'THE OLD WAY PRICED: try { open } finally { close } — three honest failures: the close can be forgotten (the leak), the close itself throws (the masked exception), two resources need two nested try blocks; the leak walked on the roster read', 'TRY-WITH-RESOURCES: the resource declared in the header, AutoCloseable implemented, the close called AUTOMATICALLY even on exception; THE CLOSE-ORDER LAW: opened A then B then C, closed C then B then A (the reverse of creation); THE SUPPRESSED EXCEPTION: the body throws the primary and the close throws too — the close’s exception rides alongside as suppressed; ex.getSuppressed()[0] carries it', 'THE MODERN SHORT DOORS: Path.of the modern name (the File class the legacy door); Files.readString returns the WHOLE file as one String; Files.writeString writes it back; Files.lines streams it lazily (the ch.6 streams doorstep); Files.exists; the printf census cashed from ch.2',
            ],
           ['read the roster file back and verify the fee census 10,400 / 2,080',
            'choose the byte or the character door for a given file and justify it',
            'price the old try/finally way’s three failures on the roster read',
            'walk a two-resource close order and name the suppressed exception',
            'route a roster read through the modern Files short doors'],
           ['jav-checked-unchecked-priced'],
           ['cs-jav-cj12e', 'cs-jav-ej3e']),
    '53': ("lesson53", 'jav-annotations-wiring-layer', '5.3',
           'Annotations: the Wiring Layer',
           ['the roster tool’s old answer was a naming convention: any method spelled lead-something means lead-capable — THE NAMING-PATTERN LIE: the old roster carried 3 methods spelled lead-something (leadKalsubai, leadRajgad, leadCleanup) but only 2 meant it; a misspelled convention fails SILENTLY', 'THE STANDING CENSUS CASHED: @Override (the typo-catcher), @FunctionalInterface (the one-abstract-method verifier), @SuppressWarnings (the raw-type silencer), @Deprecated (the sunset marker — the compiler warns at every use) — four standing annotations, each doing work the naming convention cannot', 'THE DECLARATION: @interface LedCapable { int maxSeats() default 24; } — the annotation TYPE declared like an interface with an @; the elements look like methods with defaults; the use @LedCapable(maxSeats = 24) on class Guide', 'THE WIRING: reflection reads runtime annotations — Guide.class.isAnnotationPresent(LedCapable.class) true; the ordinary Trekker false; LedCapable led = Guide.class.getAnnotation(LedCapable.class); led.maxSeats() == 24; THE RETENTION CENSUS: SOURCE / CLASS / RUNTIME; THE TARGETS census: @Target({ElementType.METHOD, ElementType.TYPE}) — the misplaced use a compile error', 'the craft close: the EJ verdicts — item 39 prefer annotations to naming patterns; item 40 consistently use @Override; item 41 marker interfaces (Serializable) versus annotations — both keep their jobs; the ecosystem wiring named as doorsteps only: @Test, @Entity / @Table, @Component',
            ],
           ['price the naming convention against the annotation on the roster (3 spelled, 2 meant)',
            'expand the standing census and say what each annotation checks',
            'declare an annotation type with an element and a default, and use it',
            'wire a tool by reflection: isAnnotationPresent, getAnnotation, the element read',
            'place an annotation on the retention ladder and say who can read it'],
           ['jav-checked-unchecked-priced', 'jav-try-with-resources-io-census'],
           ['cs-jav-cj12e', 'cs-jav-ej3e']),
    '5R': ("lesson5R", 'jav-unit-5-completion-review', '5.R',
           'Unit 5 Completion Review',
           ['the unit census: the failure doors (the hierarchy, the checked RefundDeniedException / unchecked RatingBugException, the refund walk 500 / 250 / refused, the multi-catch, the EJ verdicts 69/70/72/75/77), the resource discipline (the roster file 5 lines, the fee sum 10,400 / mean 2,080, the door census, the reverse close order, the suppressed exception, the Files short doors), the wiring layer (the 4 standing annotations, @interface LedCapable maxSeats 24, the reflection read, the retention census, the naming-pattern lie)', 'the concept map walked edge by edge: the trip goes wrong → the throw → the hierarchy → the checked verdict → the unchecked verdict → the handler → the resource → the automatic close → the suppressed rider → the metadata → the wiring; the map redrawn as a table: seat | the law it taught | the pinned witness', 'the exam craft: the predict-the-compile (five unhandled calls; the close-order walk; the retention question), the find-the-bug (the empty catch block; the forgotten close; the misspelled naming pattern), the recognition trivia (the five standard doors; SOURCE vs RUNTIME; byte vs character) — the OCA/OCP registers named', 'the week plan: one seat per day (3 days), the map redrawn, the doorstep on day 5', 'the doorstep: ch.6 The Collections and Streams — the List/Set/Map census with cost tables (Data Structures cross-referenced), iterators and the fail-fast discipline, streams as declarative pipelines (Files.lines already streaming), Optional named honestly',
            ],
           ['recite the unit census seat by seat with every pinned number (500 / 250 / refused; 21 / 4.2; 10,400 / 2,080; 24)',
            'walk the concept map and name each edge’s law',
            'solve the three exam question shapes cold (predict-the-compile, find-the-bug, recognition)',
            'walk a two-resource close order and name the suppressed rider',
            'say what chapter 6 adds to the platform (the collections spine)'],
           ['jav-checked-unchecked-priced', 'jav-try-with-resources-io-census', 'jav-annotations-wiring-layer'],
           ['cs-jav-cj12e', 'cs-jav-ej3e']),
}

CHAPTER_SUMMARY = ("The robustness machinery: the exception hierarchy with the "
                   "checked/unchecked divide priced on the club's own "
                   "RefundDeniedException and RatingBugException (the catch-"
                   "or-declare rule, the refund walk 500/250/refused, the "
                   "multi-catch, the chaining, the EJ verdicts with the five "
                   "standard doors), try-with-resources and the IO census "
                   "(the roster file, the byte/character doors, the old way's "
                   "three failures, the reverse close order, the suppressed "
                   "exception, the Files/Path modern short doors), and the "
                   "annotation wiring layer (the standing census cashed, the "
                   "@interface declaration, the reflection read, the retention "
                   "ladder, the naming-pattern lie priced).")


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

export const chapter5: Chapter = {{
  number: 5,
  slug: 'exceptions-and-io',
  title: 'Exceptions, IO and Annotations',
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
    if "import { chapter5 } from './ch-05'" not in bt:
        bt = bt.replace("import { chapter4 } from './ch-04'",
                        "import { chapter4 } from './ch-04'\nimport { chapter5 } from './ch-05'", 1)
        print('book.ts: chapter5 import added')
    planned_re = re.compile(r"  \{\n    number: 5,\n    slug: 'exceptions-and-io',.*?\n  \},\n", re.S)
    if planned_re.search(bt):
        bt = planned_re.sub("  chapter5,\n", bt, count=1)
        print('book.ts: planned ch.5 object replaced by chapter5 entry')
    elif re.search(r"^  chapter5,\n", bt, re.M):
        print('book.ts: chapter5 entry already present')
    else:
        raise SystemExit('book.ts: neither a planned ch.5 object nor a chapter5 entry — unexpected state')
    new_status = (" * STATUS: IN PROGRESS — ch.1-5 COMPLETE (CS RUNS 46-50, 2026-12-10/11:\n"
                  " *   the platform chapter, the vocabulary chapter, the objects\n"
                  " *   chapter, the type machinery chapter, the robustness chapter\n"
                  " *   — 22 lessons). Chapters 6-9 planned (the collections and\n"
                  " *   streams, concurrency, the effective craft, the synthesis). The\n"
                  " *   DBMS book is PAUSED per the owner directive (2 of 10 chapters,\n"
                  " *   ch.3 banked for its next fire).\n")
    status_re = re.compile(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*")
    if status_re.search(bt):
        bt = status_re.sub(new_status.replace('\\', '\\\\'), bt, count=1)
        print('book.ts: STATUS header refreshed (ch.1-5 complete, book in-progress)')
    book.write_text(bt, encoding='utf-8')


def main() -> None:
    target = BOOK / 'ch-05.ts'
    target.write_text(build_chapter(), encoding='utf-8')
    n_lines = target.read_text(encoding='utf-8').count('\n')
    print(f'ch-05.ts written: {n_lines} lines')
    wire_book()
    print('assemble_cs50.py done')


if __name__ == '__main__':
    main()
