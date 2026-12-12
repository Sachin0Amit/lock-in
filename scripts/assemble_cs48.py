#!/usr/bin/env python3
"""assemble_cs48.py — CS RUN 48 chapter assembler for java-programming ch.3
'Objects and Classes' (four seats 3.1..3.R authored by the swarm against
the banked specs + pins — pins_jav3.py ALL GREEN 49/49 first-try before
any prose; the orchestrator's post-swarm escape scan found ZERO
corruptions). Concatenates the 12 staged part files into
src/data/library/books/computer-science/java-programming/ch-03.ts
with lesson exports + the chapter3 export (status 'complete', lessons
3.1..3.R, plannedLessons []). book.ts: wires the chapter3 import + entry,
keeps 'in-progress' (3 of 9) and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/jav-ch03-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/java-programming'

SEATS = ['31', '32', '33', '3R']
PARTS = {s: [f'part-jav{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Java Programming - chapter 3 "Objects and Classes" (whole-chapter
 * 4-of-4: CS RUN 48, 2026-12-10). The pins engine ALL GREEN 49/49 before
 * any prose: the roster becomes objects (class Member with 6 fields name
 * age city tier fee km, the roster Asha 34 Pune G 2,400 412 / Bala 28
 * Nashik T 1,800 265 / Chetan 41 Pune M 2,000 388 / Divya 25 Delhi T
 * 1,800 154 / Esha 31 Delhi G 2,400 301; class Trail name/altitude/fee
 * with Kalsubai 1,646 m fee 500 / Harishchandragad 1,422 m fee 450 /
 * Rajgad 1,318 m fee 400). The constructor census (three constructors
 * with this(...) chaining, the initialization ladder static once ->
 * instance fields -> body, the static counter reaching 5, static
 * factories named from Effective Java item 1, encapsulation, the null
 * reference and NPE, the toString discipline); equals and hashCode
 * PROVED inseparable on the HashSet census (the 5 equals laws + the
 * hashCode law; 1 entry with the override, 2 without - the identity-hash
 * bucket separation, the contains() lie, EJ items 10-11); and records
 * with the package census (the record's 6 generated artifacts, the
 * compact constructor, package stc.roster, the 4 access levels, the JAR
 * and javadoc walks, the 8-object closing census). The palette is the
 * DLD slate scheme - the library-wide standard since 2284c81f.)
 *
 * PROVENANCE: ground = cs-jav-cj12e (Horstmann, Core Java 12e vol 1
 * ch.4 'Objects and Classes' + ch.5 §5.2 Object the cosmic superclass -
 * the jav-src extracts) + cs-jav-ej3e (Bloch, Effective Java 3e items
 * 1-11 - static factories, builders, equals, hashCode). STUDY-NEVER-
 * REPRODUCE absolute: every class, roster, program, output, figure,
 * quiz item and exercise below is OUR OWN, engine-pinned in
 * scripts/pins_jav3.py and closed per-lesson by the Z census
 * (verify-cs-jav-ch03.ts).
 */
'''

LESSON_META = {
    '31': ("lesson31", 'jav-constructor-census', '3.1',
           'The Constructor Census',
           ['the roster becomes a type: class Member with 6 fields (name, age, city, tier, fee, km) — 5 roster objects from one blueprint; a Member variable holds a reference to a heap object (the ch.2 two-worlds echo)', 'the THREE-constructor census: the full 6-arg, the 3-arg convenience (fee 0, km 0 honest defaults), the no-arg — this(...) chaining keeps ONE initialization path; the compiler’s free no-arg vanishes the moment you declare any constructor', 'the initialization ladder: static field initializers + static blocks ONCE per class → instance field initializers every object → the constructor body; the static member counter: 5 constructions leave Member.count == 5', 'static factories (EJ item 1): Trail.of("Kalsubai", 1646) names what it builds; from/of/valueOf the conventional names; the wins priced (names, caching, instance control); the EJ builder named with its full treatment at ch.8', 'encapsulation: private fields + public accessors + constructors — the fee-corruption priced at the boundary; the null reference and NullPointerException; the toString discipline (the honest "Asha (G, Pune, 412 km)" against Member@1b6d3586)', 'the fee census 10,400 held through the object world (the ch.2 pin riding the constructors)'],
           ['declare the Member class and construct the roster through all three doors, predicting every field', 'trace the initialization ladder on one construction and say what runs once versus every time', 'price the static factory against the constructor for Trail.of', 'explain why the fee field must be private and what the accessor door refuses', 'predict the output of a construction that includes static and instance initializers'],
           [],
           ['cs-jav-cj12e', 'cs-jav-ej3e']),
    '32': ("lesson32", 'jav-equals-hashcode-inseparable', '3.2',
           'equals and hashCode, Proved Inseparable',
           ['the meeting: t1 = new Trail("Kalsubai", 1646, 500) and t2 = new Trail("Kalsubai", 1646, 500) — identical content, two objects; t1 == t2 is false (references compared); Object’s default equals IS identity', 'the equals contract: 5 laws — reflexive, symmetric, transitive, consistent, x.equals(null) false — each priced on a Trail walk (the symmetry break shown honestly)', 'the hashCode contract: equal objects MUST have equal hash codes — the law that unlocks HashSet and HashMap; hash picks the bucket, equals confirms: two questions, both must agree', 'THE PROOF: the HashSet census both ways — WITH hashCode overridden, two "Kalsubai 1,646" Trails collapse to 1 entry; WITHOUT it the identity hash separates them into different buckets → 2 entries, the silent bug until contains() lies (EJ item 11)', 'the craft: the good hashCode uses the SAME fields equals uses (Objects.hash(name, altitude)); the cheap constant hashCode priced at O(n); the instanceof vs getClass debate (EJ item 10); the mutable-key stranding hazard', 'the record verdict: records get equals/hashCode generated free and correct — the whole bug class cannot happen on a record'],
           ['predict == versus equals on two content-identical Trails', 'recite the 5 equals laws and the hashCode law and say which collection each unlocks', 'walk the HashSet census both ways and count the entries', 'break each equals law on a Trail and name what downstream behavior breaks', 'say why a mutable key strands in a set and what the record fixes'],
           ['jav-constructor-census'],
           ['cs-jav-cj12e', 'cs-jav-ej3e']),
    '33': ("lesson33", 'jav-records-package-census', '3.3',
           'Records and the Package Census',
           ['the honest data carrier: record Trail(String name, int altitude, int fee) {} — one line writes fields, accessors, equals, hashCode, toString, deconstruction', 'the record census: SIX generated artifacts — the constructor, the component-style accessors (name(), altitude(), fee() — NOT getters), equals, hashCode, toString "Trail[name=Kalsubai, altitude=1646, fee=500]"; the 3.2 verdict cashed: the bug class is dead on a record', 'the compact constructor: validation without a parameter list — if (altitude <= 0) throw new IllegalArgumentException; the implicitly final components (records are immutable data carriers)', 'the package census: package stc.roster with the matching directory; the import census (single-type and on-demand, the ambiguity trap); the FOUR access levels (private, package-private, protected, public)', 'the JAR census: jar cvf roster.jar stc/roster/*.class, the manifest, the classpath walk java -cp roster.jar stc.roster.RosterMain; javadoc from the /** ... */ doc comments', 'the 8-object closing census: 5 Member objects + 3 Trail records walking the chapter'],
           ['expand the record one-liner into its six artifacts and name each', 'write a compact constructor that refuses a negative altitude', 'read the import census and predict the ambiguity error', 'walk the JAR packaging and the classpath launch of the roster', 'choose between a class and a record for a given data carrier and say why'],
           ['jav-constructor-census', 'jav-equals-hashcode-inseparable'],
           ['cs-jav-cj12e', 'cs-jav-ej3e']),
    '3R': ("lesson3R", 'jav-unit-3-completion-review', '3.R',
           'Unit 3 Completion Review',
           ['the unit census: constructors (the 3-door census, the ladder, the counter 5, static factories), equality (the 5 laws + the hashCode law, the HashSet proof 1-with/2-without), records and packages (6 artifacts, the compact constructor, the 4 access levels, the JAR/javadoc walks, the 8-object census)', 'every number recited from the pins: 6 fields; 3 constructors; the counter 5; the fee census 10,400; the proof (1 entry with, 2 without); the 6 record artifacts; the 4 access levels; the 8 objects', 'the concept map walked edge by edge: class → constructor → object (references) → equality (== vs equals) → hashCode (the collections’ key) → the record (equality generated) → the package (the access boundary)', 'the exam craft: the predict-the-output (the ladder with a static counter; the set cardinality with/without hashCode), the find-the-bug (equals without hashCode; the mutable key; the broken symmetry), the contract trivia — the OCA/OCP registers named', 'the week plan: one seat per day (3 days), the map redrawn, the doorstep on day 5', 'the doorstep: chapter 4 Inheritance, Interfaces, Generics — the constructor chain through super, abstract classes vs interfaces, default methods, and generics’ type-erasure honesty'],
           ['recite the unit census seat by seat with every pinned number', 'walk the concept map and name each edge’s law', 'solve the three exam question shapes cold (predict, find-the-bug, contract trivia)', 'state the inseparability verdict and its HashSet proof', 'say what chapter 4 adds to the ladder and the roster'],
           ['jav-constructor-census', 'jav-equals-hashcode-inseparable', 'jav-records-package-census'],
           ['cs-jav-cj12e', 'cs-jav-ej3e']),
}

CHAPTER_SUMMARY = ("The objects chapter: the roster becomes classes — the "
                   "constructor census (three constructors with this(...) "
                   "chaining, the initialization ladder, the static counter, "
                   "static factories named from Effective Java, encapsulation, "
                   "the null reference), equals and hashCode proved inseparable "
                   "on the HashSet census (the five equals laws, the hashCode "
                   "law, the one-entry/two-entry proof, the contains() lie), "
                   "and records as the honest data carrier with the package "
                   "census (the six generated artifacts, the compact "
                   "constructor, the four access levels, the JAR and javadoc "
                   "walks).")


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
// Chapter 3 export
// ---------------------------------------------------------------------------

export const chapter3: Chapter = {{
  number: 3,
  slug: 'objects-and-classes',
  title: 'Objects and Classes',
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
    if "import { chapter3 } from './ch-03'" not in bt:
        bt = bt.replace("import { chapter2 } from './ch-02'",
                        "import { chapter2 } from './ch-02'\nimport { chapter3 } from './ch-03'", 1)
        print('book.ts: chapter3 import added')
    planned_re = re.compile(r"  \{\n    number: 3,\n    slug: 'objects-and-classes',.*?\n  \},\n", re.S)
    if planned_re.search(bt):
        bt = planned_re.sub("  chapter3,\n", bt, count=1)
        print('book.ts: planned ch.3 object replaced by chapter3 entry')
    elif re.search(r"^  chapter3,\n", bt, re.M):
        print('book.ts: chapter3 entry already present')
    else:
        raise SystemExit('book.ts: neither a planned ch.3 object nor a chapter3 entry — unexpected state')
    new_status = (" * STATUS: IN PROGRESS — ch.1-3 COMPLETE (CS RUNS 46-48, 2026-12-10:\n"
                  " *   the platform chapter, the vocabulary chapter, the objects\n"
                  " *   chapter — 14 lessons). Chapters 4-9 planned\n"
                  " *   (inheritance/interfaces/generics, exceptions/IO/annotations, the\n"
                  " *   collections and streams, concurrency, the effective craft, the\n"
                  " *   synthesis). The DBMS book is PAUSED per the owner directive (2 of\n"
                  " *   10 chapters, ch.3 banked for its next fire).\n")
    status_re = re.compile(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*")
    if status_re.search(bt):
        bt = status_re.sub(new_status.replace('\\', '\\\\'), bt, count=1)
        print('book.ts: STATUS header refreshed (ch.1-3 complete, book in-progress)')
    book.write_text(bt, encoding='utf-8')


def main() -> None:
    target = BOOK / 'ch-03.ts'
    target.write_text(build_chapter(), encoding='utf-8')
    n_lines = target.read_text(encoding='utf-8').count('\n')
    print(f'ch-03.ts written: {n_lines} lines')
    wire_book()
    print('assemble_cs48.py done')


if __name__ == '__main__':
    main()
