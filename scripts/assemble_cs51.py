#!/usr/bin/env python3
"""assemble_cs51.py — CS RUN 51 chapter assembler for java-programming ch.6
'The Collections and Streams' (four seats 6.1..6.R authored by the swarm
against the banked specs + pins — pins_jav6.py ALL GREEN 50/50 before any
prose; the orchestrator's post-swarm escape scan found ZERO corruptions —
the escape law taught in the COMMON_SPEC held). Concatenates the 12 staged
part files into
src/data/library/books/computer-science/java-programming/ch-06.ts
with lesson exports + the chapter6 export (status 'complete', lessons
5.1..5.R, plannedLessons []). book.ts: wires the chapter6 import + entry,
keeps 'in-progress' (6 of 9) and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/jav-ch06-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/java-programming'

SEATS = ['61', '62', '63', '6R']
PARTS = {s: [f'part-jav{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Java Programming - chapter 6 "The Collections and Streams" (
 * whole-chapter 4-of-4: CS RUN 51, 2026-12-11). The pins engine ALL GREEN
 * 50/50 before any prose: the library spine on the trek-club world. The
 * collections census with costs (the two-family split; the List census
 * ArrayList versus LinkedList; the Set census with the 3.2 equals/hashCode
 * proof cashed; the Map census with the sorted trail walk Rajgad 1,318 ->
 * Harishchandragad 1,422 -> Kalsubai 1,646, the 4,386-meter census;
 * the O-table; the fail-fast trap with the Iterator's legal remove;
 * Iterable and the for-each in disguise; the legacy doors). The streams as
 * declarative pipelines (the lazy census; the guides filter 2 of 5 with
 * fees 4,800; the whole-roster terminals count 5 / sum 10,400 / mean
 * 2,080; the grouping census Pune 2 / Delhi 2 / Nashik 1; the ratings
 * pipeline 21 / 4.2; the collect census; Files.lines cashed; EJ items
 * 45/46/48). The Optional honesty (the three factories; findFirst Asha /
 * Divya / Chetan; the tier-Z empty verdict; the consumption census; the
 * anti-pattern census; EJ item 55; the primitive Optionals). The palette
 * is the DLD slate scheme - the library-wide standard since 2284c81f.)
 *
 * PROVENANCE: ground = cs-jav-cj12e (Horstmann, Core Java 12e vol 1
 * ch.9 'Collections' - the jav-src extract) + cs-jav-ej3e (Bloch,
 * Effective Java 3e ch.7 items 42-48 + item 55). STUDY-NEVER-REPRODUCE
 * absolute: every roster, program, output, figure, quiz item and
 * exercise below is OUR OWN, engine-pinned in scripts/pins_jav6.py and
 * closed per-lesson by the Z census (verify-cs-jav-ch06.ts).
 */
'''

LESSON_META = {
    '61': ("lesson61", 'jav-collections-census-costs', '6.1',
           'The Collections Census with Costs',
           ['the roster outgrows the array: the library’s answer to which container for which job; the TWO-FAMILY SPLIT — the Collection family (List / Set / Queue) and the separate Map family (a Map is NOT a Collection; its keys arrive only through views)',
            'the List census: ArrayList (O(1) indexed get, O(n) middle insert, the grown-at-the-end array) versus LinkedList (O(1) at the ends, O(n) indexed access); the insertion order law (Asha, Bala, Chetan, Divya, Esha survives every ArrayList walk); the autoboxing warning (a List of Integer, never a List of int — the 4.3 two-worlds echo)',
            'the Set census: HashSet (O(1) contains, hash order) versus LinkedHashSet (insertion order) versus TreeSet (O(log n), the NavigableSet sorted walk); the 3.2 HashSet proof CASHED — equals/hashCode is the contract the sets ride, the two Kalsubai copies collapse to 1 entry with the override',
            'the Map census: HashMap (O(1) with the bucket story) versus TreeMap (O(log n), sorted keys) versus LinkedHashMap (insertion order); THE SORTED TRAIL WALK — a TreeMap keyed on altitude walks Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 (the 4,386-meter census; firstKey Rajgad, lastKey Kalsubai)',
            'the discipline close: the O-TABLE census (ArrayList get O(1) / middle-insert O(n); LinkedList ends O(1) / get O(n); HashSet contains O(1); TreeSet/TreeMap O(log n)); THE FAIL-FAST TRAP — a for-each remove throws ConcurrentModificationException, the Iterator’s own remove() the legal door; Iterable + for-each (the ch.2 loop was the iterator in disguise); the legacy doors (Vector, Stack, Hashtable — kept, never chosen new)'],
           ['place each club job on the right family (which Collection, when a Map)',
            'price ArrayList against LinkedList for a given access pattern',
            'recite the three sets’ orders and the three maps’ orders',
            'walk the sorted trail census cold (firstKey, lastKey, the 4,386-meter total)',
            'explain the fail-fast refusal and use the Iterator’s legal door'],
           [],
           ['cs-jav-cj12e', 'cs-jav-ej3e']),
    '62': ("lesson62", 'jav-streams-declarative-pipelines', '6.2',
           'Streams: Declarative Pipelines',
           ['the external loop priced: the for-each census of ch.2 was US walking the container; the stream hands the walk to the library; THE PIPELINE CENSUS: source → intermediate operations (filter, map, sorted — LAZY) → terminal operation (collect, forEach, count — the switch that runs everything)',
            'THE LAZINESS VERDICT: intermediates do NOTHING until the terminal runs — the pipeline is a recipe, not a computation; the recipe priced on the roster',
            'the roster priced the pipeline way: the guides filter — tier-G → 2 of 5 (Asha, Esha), fees 2,400 and 2,400, sum 4,800; the whole-roster terminals — count 5, fee sum 10,400 (the 5.2 file census reborn), honest mean 2,080; the ratings pipeline — mapToInt on {4, 5, 4, 5, 3} → sum 21, average 4.2',
            'the collectors: toList (an immutable List), joining (one String with a delimiter), groupingBy (a Map of lists), counting (a Long); THE GROUPING CENSUS: groupingBy city → Pune 2 (Asha, Chetan), Delhi 2 (Divya, Esha), Nashik 1 (Bala); Files.lines cashed from 5.2 (the roster file IS a stream source, lazy and close-managed)',
            'the craft close: the lambda cash from 4.2 (a one-abstract-method test per element); the sorted-versus-order verdict (sorted() pays O(n log n) once; a TreeSet pays O(log n) on every insert); parallelStream named with the item 48 caution; the EJ verdicts — item 45 use streams judiciously, item 46 prefer side-effect-free functions'],
           ['read a pipeline into its census (source, intermediates, terminal) and say when it runs',
            'predict the terminal outputs of the roster’s pipelines cold (2, 4,800, 5, 10,400, 2,080)',
            'build the grouping census by city and read back its buckets',
            'price laziness honestly: what a filter without a terminal does (nothing)',
            'choose loop or stream for a given walk and justify it with items 45/46'],
           ['jav-collections-census-costs'],
           ['cs-jav-cj12e', 'cs-jav-ej3e']),
    '63': ("lesson63", 'jav-optional-named-honestly', '6.3',
           'Optional, Named Honestly',
           ['the null problem priced: the old find-returns force every caller to remember the check; the forgotten check is the 3.3 NPE; the search that returns null is a contract the type system cannot see',
            'THE OPTIONAL VERDICT: a container that either holds a value or is empty — the type system carries the absence so the caller CANNOT forget; THE THREE FACTORIES: Optional.of (never null — the NPE at the factory door), Optional.ofNullable (the honest one), Optional.empty (the explicit absence)',
            'THE FINDFIRST WALKS: the first tier-G guide is Asha (the roster order holds); the first member from Delhi is Divya (the fourth is first); the first tier-M member is Chetan; a tier-Z search finds nothing — Optional.empty (NOT null, NOT an exception)',
            'the consumption census: isPresent / isEmpty (Java 11), ifPresent (the consumer rides the presence), orElse / orElseGet (the fallback priced on the tier-Z walk), orElseThrow (the exception door — the 5.1 classes reborn); the chaining: map (the transform rides the presence) and flatMap (the nested Optional collapses one level)',
            'the honesty close: the anti-pattern census — never .get() without the check, never a field, never a parameter; the EJ item 55 verdict: return optionals judiciously — never for fields, never for parameters, never as map keys; the primitives honesty: OptionalInt / OptionalDouble / OptionalLong (an Optional of Integer is a box)'],
           ['price the null-return world against the Optional box',
            'choose the right factory for a given value and predict the refusal',
            'route three searches through findFirst and predict the box each returns',
            'distinguish orElse from orElseGet and price both on the tier-Z walk',
            'recite the anti-pattern census and the EJ 55 verdict'],
           ['jav-collections-census-costs', 'jav-streams-declarative-pipelines'],
           ['cs-jav-cj12e', 'cs-jav-ej3e']),
    '6R': ("lesson6R", 'jav-unit-6-completion-review', '6.R',
           'Unit 6 Completion Review',
           ['the unit census: the collections spine (the two-family split, the censuses with their orders, the sorted walk Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 with the 4,386-meter census, the O-table, the fail-fast trap), the pipelines (the lazy census, the guides 2 of 5 / 4,800, the terminals 5 / 10,400 / 2,080, the grouping Pune 2 / Delhi 2 / Nashik 1, the ratings 21 / 4.2), the honesty box (the three factories, the findFirst walks Asha / Divya / Chetan, the anti-pattern census, EJ 55)',
            'the concept map walked edge by edge: the container → the order → the cost → the contract (the 3.2 cash) → the walk (Iterable) → the recipe (the stream) → the laziness → the collector → the absence (the Optional box) → the honesty; the map redrawn as a table: seat | the law it taught | the pinned witness',
            'the exam craft: the recognition (which collection for which job — five jobs priced), the predict-the-output (the pipeline: what runs, how many times; the laziness: a filter without a terminal does nothing), the find-the-bug (the for-each remove; the Optional.get blind; the mutable key) — the OCA/OCP registers named',
            'the week plan: one seat per day (3 days), the map redrawn, the doorstep on day 5',
            'the doorstep: ch.7 Concurrency: the JVM Craft — atomicity and visibility priced on a broken counter, the memory model’s happens-before, immutability and safe publication, the executors, the concurrent collections (this chapter’s census made thread-safe)'],
           ['recite the unit census seat by seat with every pinned number (4,386; 4,800; 10,400; 2,080; 21 / 4.2)',
            'walk the concept map and name each edge’s law',
            'solve the three exam question shapes cold (recognition, predict-the-output, find-the-bug)',
            'state the laziness verdict and its recipe-not-meal honesty',
            'say what chapter 7 adds to the census (the thread-safe collections)'],
           ['jav-collections-census-costs', 'jav-streams-declarative-pipelines', 'jav-optional-named-honestly'],
           ['cs-jav-cj12e', 'cs-jav-ej3e']),
}


CHAPTER_SUMMARY = ("The library spine: the collections census with costs "
                   "(the two-family split, the List/Set/Map censuses with their "
                   "orders, the sorted trail walk, the O-table, the fail-fast "
                   "trap, the equals/hashCode contract cashed), the streams as "
                   "declarative pipelines (the lazy census, the roster priced "
                   "with its terminals and groupings, the collectors, the EJ "
                   "judgement), and the Optional honesty (the three factories, "
                   "the findFirst walks, the consumption census, the "
                   "anti-pattern census).")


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

export const chapter6: Chapter = {{
  number: 6,
  slug: 'the-collections-and-streams',
  title: 'The Collections and Streams',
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
    if "import { chapter6 } from './ch-06'" not in bt:
        bt = bt.replace("import { chapter5 } from './ch-05'",
                        "import { chapter5 } from './ch-05'\nimport { chapter6 } from './ch-06'", 1)
        print('book.ts: chapter6 import added')
    planned_re = re.compile(r"  \{\n    number: 6,\n    slug: 'the-collections-and-streams',.*?\n  \},\n", re.S)
    if planned_re.search(bt):
        bt = planned_re.sub("  chapter6,\n", bt, count=1)
        print('book.ts: planned ch.6 object replaced by chapter6 entry')
    elif re.search(r"^  chapter6,\n", bt, re.M):
        print('book.ts: chapter6 entry already present')
    else:
        raise SystemExit('book.ts: neither a planned ch.6 object nor a chapter6 entry — unexpected state')
    new_status = (" * STATUS: IN PROGRESS — ch.1-6 COMPLETE (CS RUNS 46-51, 2026-12-10/11:\n"
                  " *   the platform, vocabulary, objects, type machinery, robustness\n"
                  " *   and library-spine chapters — 26 lessons). Chapters 7-9\n"
                  " *   planned (concurrency, the effective craft, the synthesis).\n"
                  " *   The DBMS book is PAUSED per the owner directive (2 of 10\n"
                  " *   chapters, ch.3 banked for its next fire).\n")
    status_re = re.compile(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*")
    if status_re.search(bt):
        bt = status_re.sub(new_status.replace('\\', '\\\\'), bt, count=1)
        print('book.ts: STATUS header refreshed (ch.1-6 complete, book in-progress)')
    book.write_text(bt, encoding='utf-8')


def main() -> None:
    target = BOOK / 'ch-06.ts'
    target.write_text(build_chapter(), encoding='utf-8')
    n_lines = target.read_text(encoding='utf-8').count('\n')
    print(f'ch-06.ts written: {n_lines} lines')
    wire_book()
    print('assemble_cs51.py done')


if __name__ == '__main__':
    main()
