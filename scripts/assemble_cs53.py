#!/usr/bin/env python3
"""assemble_cs53.py — CS RUN 53 chapter assembler for java-programming ch.6
'The Collections and Streams' (four seats 8.1..8.R authored by the swarm
against the banked specs + pins — pins_jav8.py ALL GREEN 49/49 before any
prose; the orchestrator's post-swarm escape scan found ZERO corruptions —
the escape law taught in the COMMON_SPEC held). Concatenates the 12 staged
part files into
src/data/library/books/computer-science/java-programming/ch-08.ts
with lesson exports + the chapter8 export (status 'complete', lessons
5.1..5.R, plannedLessons []). book.ts: wires the chapter8 import + entry,
keeps 'in-progress' (8 of 9) and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/jav-ch08-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/java-programming'

SEATS = ['81', '82', '83', '8R']
PARTS = {s: [f'part-jav{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Java Programming - chapter 8 "The Effective Craft" (whole-chapter
 * 4-of-4: CS RUN 53, 2026-12-11). The pins engine ALL GREEN 49/49
 * before any prose: the professional idioms on the trek-club world.
 * The creation idioms (EJ item 1's five static-factory wins with
 * Trail.of on the 4,386 roster; the telescoping problem priced - the
 * Trip constructor 2 -> 4 -> 6 with the 4-arg ambiguity the compiler
 * cannot catch; THE BUILDER WALK with the named call sites and the
 * itinerary arithmetic 500 x 12 = 6,000 + the guide 2,400 = 8,400;
 * the with-pattern sibling 500 x 14 + 2,400 = 9,400; the utility
 * private door RosterMath; the DI verdict; the unnecessary-object
 * census; the obsolete reference; the cleaner verdict; the Integer
 * cache -128 to 127 with two boxed 100s true and two boxed 200s
 * false). The immutability playbook (the EJ item 17 recipe promoted
 * from 7.3 into the creation craft; the benefits census - simple,
 * thread-safe, freely shared, a new object per change; THE EXPOSURE
 * BUG - the mutable 3-trail list leaking through the getter, the
 * caller's 4th silently corrupting the census - with the
 * defensive-copy fix copy-in copy-out; the equals/hashCode craft
 * deepened with the 5 laws + the hash law; the record verdict; the
 * with-pattern). The pitfalls census and the ecosystem (the null
 * return vs the Optional door; empty never null; the boxed
 * comparison; the quadratic concatenation vs the linear
 * StringBuilder; the float exactness echo 0.1 + 0.2 =
 * 0.30000000000000004; the hidden varargs array; the
 * interface-reference verdict; Maven 2004 / Gradle 2012 the build
 * doors; the JUnit @Test census with arrange-act-assert and
 * red-green-refactor; the -ea debug door; the coverage honesty). The
 * palette is the DLD slate scheme - the library-wide standard since
 * 2284c81f.)
 *
 * PROVENANCE: ground = cs-jav-ej3e (Bloch, Effective Java 3e items
 * 1-11 + 17 + 50 + 53-54 + 60 + 63-64 - the ej3e-full extract) +
 * cs-jav-tij4e (Eckel, Thinking in Java 4e - the WHY pole).
 * STUDY-NEVER-REPRODUCE absolute: every roster, program, output,
 * figure, quiz item and exercise below is OUR OWN, engine-pinned in
 * scripts/pins_jav8.py and closed per-lesson by the Z census
 * (verify-cs-jav-ch08.ts).
 */
'''

LESSON_META = {
    '81': ("lesson81", 'jav-creation-idioms', '8.1',
           'The Creation Idioms',
           ['the creation census: how objects come into being, priced door by door; THE STATIC FACTORY (EJ item 1, the 3.1 cash deepened): from / of / valueOf / getInstance the conventional names; THE FIVE WINS priced against the constructor — a NAME (unlike any constructor), no new-object obligation (caching possible), any return TYPE (an interface), instance CONTROL, the provider door; Trail.of building the 3-trail roster (the 4,386-meter census again)',
            'THE TELESCOPING PROBLEM (EJ item 2): the Trip constructor growing 2 → 4 → 6 parameters; the 4-arg call cannot say which number is the fee and which the seats — the ambiguity the compiler cannot catch (the 7.1 silent-wrong-number echo)',
            'THE BUILDER WALK (EJ item 3): every parameter NAMED at its call site, the object immutable at the end, the invalid states unrepresentable; THE ITINERARY ARITHMETIC: the trail fee 500 × 12 = 6,000 plus the guide fee 2,400 = 8,400 the honest total',
            'the craft close: the utility verdict (EJ item 4: a private constructor for the static-method class — RosterMath, the instantiation refusal at the door); the DI verdict (EJ item 5: pass the resource in, do not reach out); the unnecessary-object census (EJ item 6: the loop-cached box, the concatenation, the autoboxing tax); the obsolete-reference verdict (EJ item 7: a leak the GC cannot see); the cleaner verdict (EJ item 8: finalizers dangerous and slow — the 5.2 try-with-resources was always the answer)',
            'THE INTEGER CACHE PIN: valueOf caches −128 to 127 — two boxed 100s compare true (cached), two boxed 200s compare false (fresh); the honest == for primitives, equals for boxes'],
           ['price the constructor against the factory for three club creations',
            'walk the telescoping ladder and say where the ambiguity first bites',
            'walk the builder chain and predict the itinerary total 8,400',
            'recite the five factory wins and price each honestly',
            'predict the two boxed comparisons (100 true / 200 false) and explain the cache'],
           [],
           ['cs-jav-ej3e', 'cs-jav-tij4e']),
    '82': ("lesson82", 'jav-immutability-playbook', '8.2',
           'The Immutability Playbook',
           ['THE RECIPE CASHED (EJ item 17 promoted from 7.3 into the creation craft): (1) no setters; (2) all fields final; (3) the class final OR private constructors + factories; (4) defensive copies for any mutable interior',
            'THE BENEFITS CENSUS: immutable objects are SIMPLE (one state, forever), THREAD-SAFE (the 7.3 verdict), FREELY SHARED (no defensive copies needed on read) — and the design cost priced honestly (a new object per change)',
            'THE EXPOSURE BUG: a Trip carrying a mutable List of 3 trails exposed through its getter; a caller adds a 4th — the census reads 4 where the construction pinned 3; the silent corruption priced; THE DEFENSIVE-COPY FIX (EJ item 50): the getter returns List.of(trails) — the caller’s add refused with an exception (the loud refusal preferred); the constructor-side copy too (copy in, copy out — both doors guarded)',
            'THE EQUALS/HASHCODE CRAFT DEEPENED (EJ items 10-11, the 3.2 proof cashed): the 5 laws + the hashCode law; the recipe — the SAME fields both sides, Objects.hash for the composite, getClass for the strict; equals on (name, altitude) for Trail — two Kalsubai 1,646 trails equal',
            'THE RECORD VERDICT (3.3 cashed): a record IS the playbook in one line (final components, no setters, equals/hashCode generated free); THE WITH-PATTERN: itinerary.withSeats(14) returns a NEW itinerary 500 × 14 + 2,400 = 9,400, the old 8,400 untouched'],
           ['apply the four seals to a mutable Trip and say what each removes',
            'recite the benefits census and the cost honestly',
            'walk the exposure bug and close both doors (copy in, copy out)',
            'recite the 5 equals laws + the hash law and build a compliant equals',
            'price the with-pattern: the fresh 9,400 sibling beside the untouched 8,400'],
           ['jav-creation-idioms'],
           ['cs-jav-ej3e', 'cs-jav-tij4e']),
    '83': ("lesson83", 'jav-pitfalls-census-ecosystem', '8.3',
           'The Pitfalls Census and the Ecosystem',
           ['THE NULL-RETURN PITFALL (EJ item 54, 6.3 cashed): find returning null forces the check on every caller — one forgotten check is the 3.3 NPE; the Optional door makes the absence visible in the type; THE EMPTY-RETURN CENSUS: return an empty collection, never null — the empty roster is a 0-row list; the caller’s for-each rides empty cleanly',
            'THE BOXED-COMPARISON PITFALL: == on boxed types compares REFERENCES — two Integer 200s are false (the 8.1 cache again), two 100s true; the honest == for primitives, equals for boxes; THE CONCATENATION VERDICT (EJ item 63): a loop building one String from thousands of appends re-copies the growing buffer — the quadratic cost; the StringBuilder the linear answer',
            'THE FLOAT-EXACTNESS ECHO (EJ item 60, ch.2 cashed): never float or double for exact answers — 0.1 + 0.2 = 0.30000000000000004; the rupee ledger priced in integers',
            'THE INTERFACE-REFERENCE VERDICT (EJ item 64): refer to objects by their interfaces — the List variable declared as List whatever the implementation; THE VARARGS HONESTY (EJ item 53): the hidden array creation behind every call — no varargs on the performance-critical path',
            'THE ECOSYSTEM TOUR: the build census — Maven (the pom.xml, convention over configuration, 2004) and Gradle (the build.gradle, incremental builds, the Kotlin/Groovy DSL, 2012) named as the two standard doors; the dependency coordinates (the group / artifact / version triple); the test census — JUnit the standard frame: @Test (the 5.3 annotation cashed), the assertion census, the arrange-act-assert discipline, the red-green-refactor cycle; the coverage honesty (what ran is not what was checked); the assert verdict (the −ea debug door versus the test frame)'],
           ['match each of the six traps to its fix cold',
            'predict the boxed comparisons and explain the cache boundary',
            'price the quadratic concatenation against the linear builder',
            'read a JUnit test and name its three phases',
            'state the coverage honesty and the −ea distinction'],
           ['jav-creation-idioms', 'jav-immutability-playbook'],
           ['cs-jav-ej3e', 'cs-jav-tij4e']),
    '8R': ("lesson8R", 'jav-unit-8-completion-review', '8.R',
           'Unit 8 Completion Review',
           ['the unit census: the creation doors (the five factory wins, the telescoping problem 2 → 4 → 6, the builder walk with the 8,400 itinerary, the utility private door, the DI verdict, the Integer cache −128 to 127), the immutable design (the 4-rule recipe, the benefits census, the exposure bug 3 + 1 = 4 with the defensive-copy fix, the equals craft with the 5 laws + the hash law, the with-pattern 9,400), the professional traps (the six traps with their fixes, the build census Maven 2004 / Gradle 2012, the JUnit discipline, the coverage honesty)',
            'the concept map walked edge by edge: the constructor → the factory → the cache → the builder → the immutable result → the exposure guarded → the equals contract → the pitfalls trapped → the ecosystem; the map redrawn as a table: seat | the law it taught | the pinned witness',
            'the exam craft: the recognition (which creation door for which job), the predict-the-output (the Integer cache 100 true / 200 false; the boxed comparison), the find-the-bug (the exposure bug; the telescoping ambiguity; the null-returning find) — the OCA/OCP registers named',
            'the week plan: one seat per day (3 days), the map redrawn, the doorstep on day 5',
            'the doorstep: ch.9 The Synthesis and the Doorstep — the platform on one page (types → objects → the type machinery → the library → concurrency with the disciplines beside), the craft census at exam level, the doorsteps — Backend Engineering’s Spring ecosystem and the JVM’s modern language family named'],
           ['recite the unit census seat by seat with every pinned number (8,400; 9,400; −128 to 127; 2004 / 2012)',
            'walk the concept map and name each edge’s law',
            'solve the three exam question shapes cold (recognition, predict-the-output, find-the-bug)',
            'state the five factory wins and the exposure fix in one breath',
            'say what chapter 9 adds (the synthesis and the doorsteps)'],
           ['jav-creation-idioms', 'jav-immutability-playbook', 'jav-pitfalls-census-ecosystem'],
           ['cs-jav-ej3e', 'cs-jav-tij4e']),
}


CHAPTER_SUMMARY = ("The professional idioms: the creation census (the five "
                   "static-factory wins, the telescoping problem priced, the "
                   "builder walk with the named call sites, the utility and DI "
                   "verdicts, the Integer cache), the immutability playbook "
                   "(the recipe promoted from the concurrency chapter into the "
                   "creation craft, the exposure bug with the defensive-copy "
                   "fix, the equals/hashCode craft deepened, the with-pattern), "
                   "and the pitfalls census with the ecosystem tour (the six "
                   "traps and their fixes, Maven and Gradle, the JUnit test "
                   "discipline, the coverage honesty).")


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

export const chapter8: Chapter = {{
  number: 8,
  slug: 'the-effective-craft',
  title: 'The Effective Craft',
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
    if "import { chapter8 } from './ch-08'" not in bt:
        bt = bt.replace("import { chapter7 } from './ch-07'",
                        "import { chapter7 } from './ch-07'\nimport { chapter8 } from './ch-08'", 1)
        print('book.ts: chapter8 import added')
    planned_re = re.compile(r"  \{\n    number: 8,\n    slug: 'the-effective-craft',.*?\n  \},\n", re.S)
    if planned_re.search(bt):
        bt = planned_re.sub("  chapter8,\n", bt, count=1)
        print('book.ts: planned ch.8 object replaced by chapter8 entry')
    elif re.search(r"^  chapter8,\n", bt, re.M):
        print('book.ts: chapter8 entry already present')
    else:
        raise SystemExit('book.ts: neither a planned ch.8 object nor a chapter8 entry — unexpected state')
    new_status = (" * STATUS: IN PROGRESS — ch.1-8 COMPLETE (CS RUNS 46-53, 2026-12-10/11:\n"
                  " *   the platform, vocabulary, objects, type machinery, robustness,\n"
                  " *   library-spine, concurrency and effective-craft chapters —\n"
                  " *   35 lessons). Chapter 9 planned (the synthesis). The DBMS\n"
                  " *   book is PAUSED per the owner directive (2 of 10 chapters,\n"
                  " *   ch.3 banked for its next fire).\n")
    status_re = re.compile(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*")
    if status_re.search(bt):
        bt = status_re.sub(new_status.replace('\\', '\\\\'), bt, count=1)
        print('book.ts: STATUS header refreshed (ch.1-6 complete, book in-progress)')
    book.write_text(bt, encoding='utf-8')


def main() -> None:
    target = BOOK / 'ch-08.ts'
    target.write_text(build_chapter(), encoding='utf-8')
    n_lines = target.read_text(encoding='utf-8').count('\n')
    print(f'ch-08.ts written: {n_lines} lines')
    wire_book()
    print('assemble_cs53.py done')


if __name__ == '__main__':
    main()
