#!/usr/bin/env python3
"""assemble_cs43.py — CS RUN 43 chapter assembler for DBMS ch.1
'The Database Idea', the OPENING chapter of the Database Management
Systems book (the CS shelf's book #10; six seats 1.1..1.R authored by the
relaunched swarm after the sixth recycle ate the first swarm's 18 part
files — the bank survived committed, the swarm re-delivered green, three
collision families repaired at the WIP source: seat 13's per-file SVG
helpers suffixed, seats 14/15's part-c builder copies renamed to *Sol).
Concatenates the 18 staged part files into
src/data/library/books/computer-science/database-management-systems/ch-01.ts
with lesson exports + the chapter1 export (status 'complete', lessons
1.1..1.R, plannedLessons []). book.ts: wires the chapter1 import + entry
(the planned ch.1 object replaced), flips the BOOK status to
'in-progress' (1 of 10 chapters, 6 lessons) and refreshes the STATUS
header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/db-ch01-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/database-management-systems'

SEATS = ['11', '12', '13', '14', '15', '1R']
PARTS = {s: [f'part-db{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Database Management Systems - chapter 1 "The Database Idea"
 * (whole-chapter 6-of-6: CS RUN 43, 2026-12-09 — the OPENING chapter of
 * the CS shelf's book #10. The pins engine ALL GREEN 35/35 before any
 * prose: OUR OWN two-file roster (6 employees x 2 files = 12 rows, the 6
 * duplicated addresses, the 2-copy update anomaly, the d-census at d = 2
 * and d = 3), the schema-vs-instance contract on the 4-column instructor
 * relation (4 tuples at t1, 5 at t2, the schema held), the three-schema
 * ladder with its two independences (logical: conceptual->external;
 * physical: internal->conceptual), the 5-family enhanced census
 * (temporal, multimedia, deductive, mobile, spatial) with the
 * cross-references declared, and the engine census (3 components, the
 * 4/3/3 sub-censuses, the 3-architecture census). The first swarm's 18
 * part files were eaten by the sixth recycle — the bank survived
 * committed (929b72dd) and the swarm RELAUNCHED clean from the specs
 * after the library-wide palette migration (2284c81f), authoring the DLD
 * slate scheme from the start; three collision families repaired at the
 * WIP source per the RUN 37 precedent.)
 *
 * PROVENANCE: ground = cs-db-sks7e-ch1 (Silberschatz, Korth, Sudarshan,
 * Database System Concepts 7e ch.1 'Introduction', the banked extract)
 * + cs-db-gate-s9 (the GATE CSE Section 9 exam line). STUDY-NEVER-
 * REPRODUCE absolute: every roster, walk, table, figure, quiz item and
 * exercise below is OUR OWN, engine-pinned in scripts/pins_db1.py and
 * closed per-lesson by the Z census (verify-cs-db-ch01.ts).
 */
'''

LESSON_META = {
    '11': ("lesson11", 'db-why-files-stop-being-enough', '1.1',
           'Why Files Stop Being Enough',
           ['the two-file roster: payroll.txt and benefits.txt, 12 rows, 6 duplicated addresses', 'the update anomaly walked: one move, two copies, one missed — the disagreement witness', 'the duplication census: d copies priced — every update touches d, one miss disagrees', 'the file-problem census: redundancy, inconsistency, isolation', 'the echo census: atomicity, security, integrity named honestly', 'the database contract: one fact stored once'],
           ['price the redundancy on a two-file roster', 'walk the update anomaly to its disagreement witness', 'compute the duplication census at d = 2 and d = 3', 'recite the file-problem census with its echoes', 'state the database contract the census motivates'],
           [],
           ['cs-db-sks7e-ch1', 'cs-db-gate-s9']),
    '12': ("lesson12", 'db-schemas-instances-data-models', '1.2',
           'Schemas, Instances and Data Models',
           ['the type-vs-value contract: schema the type, instance the values at a moment', 'the instructor relation: ID, name, dept_name, salary — 4 columns', 'the instance walk: 4 tuples at t1, 5 at t2, the schema held', 'the model census: relational the spine, network and hierarchical the ancestors, object-based the fourth', 'the relational dictionary: relations the tables, attributes the columns, tuples the rows', 'the keys preview: the candidate key as a schema promise'],
           ['state the schema-instance contract in one sentence', 'walk the instructor instance from t1 to t2 with the schema held', 'recite the four-family model census', 'translate the relational dictionary into table language', 'explain why the keys preview belongs to the schema'],
           ['db-why-files-stop-being-enough'],
           ['cs-db-sks7e-ch1', 'cs-db-gate-s9']),
    '13': ("lesson13", 'db-three-schema-data-independence', '1.3',
           'The Three-Schema Architecture and Data Independence',
           ['the levels census: external views, conceptual whole, internal files', 'logical data independence: the conceptual changes without breaking the external views', 'physical data independence: the internal changes without breaking the conceptual', 'the direction census: physical the everyday one, logical the rarer one', 'the language census: DDL defines, DML manipulates', 'the SQL preview named as chapter 3\u2019s subject'],
           ['walk the three-schema ladder level by level', 'price each independence with its direction', 'classify a change ticket physical or logical', 'split DDL from DML on a command roster', 'map the ladder onto a real system\u2019s components'],
           ['db-schemas-instances-data-models'],
           ['cs-db-sks7e-ch1', 'cs-db-gate-s9']),
    '14': ("lesson14", 'db-enhanced-model-census', '1.4',
           'The Enhanced-Model Census: Temporal, Deductive, Spatial',
           ['the enhanced census: temporal, multimedia, deductive, mobile, spatial — 5 families', 'valid time against transaction time: the temporal honesty', 'the blob ground: the multimedia family', 'rules plus facts: the deductive family walked on a 3-fact advising chain', 'the cross-references declared: Distributed Systems, Big Data Engineering, Big Data', 'the history echo: the ancestors, the relational turn, the NoSQL eventual-consistency trade'],
           ['recite the five-family enhanced census with each one-line law', 'separate valid time from transaction time on a worked week', 'walk a three-fact advising derivation', 'declare the cross-references without duplicating their ground', 'name the NoSQL eventual-consistency trade honestly'],
           ['db-three-schema-data-independence'],
           ['cs-db-sks7e-ch1', 'cs-db-gate-s9']),
    '15': ("lesson15", 'db-engine-census', '1.5',
           'The Engine Census',
           ['the engine census: the storage manager, the query processor, the transaction manager', 'the storage sub-census: file manager, buffer manager, authorization and integrity manager, DDL interpreter', 'the query sub-census: DML compiler, query interpreter, query optimizer', 'the transaction sub-census: concurrency control, recovery, the deadlock echo', 'the architecture census: centralized, client/server two-tier, three-tier', 'the history echo: the tape and disk ancestors to the relational turn'],
           ['recite the three-component engine census', 'walk a query through its engine path', 'price the 4/3/3 sub-censuses', 'classify the three architecture generations', 'connect the transaction manager to the OS book\u2019s ch.4/5 cross-references'],
           ['db-three-schema-data-independence', 'db-enhanced-model-census'],
           ['cs-db-sks7e-ch1', 'cs-db-gate-s9']),
    '1R': ("lesson1R", 'db-unit-1-completion-review', '1.R',
           'Unit 1 Completion Review',
           ['the unit census: five seats, five engines', 'the concept map: the file problem to the contract to the levels to the families to the engine', 'the bloodlines: one fact stored once, type vs value, insulation', 'the week plan: one seat per day, the map redrawn, the doorstep', 'the doorstep: chapter 2, the relational model'],
           ['recite the unit census seat by seat', 'walk the concept map edge by edge', 'recall the three bloodlines', 'price the cousins cold across all five seats', 'state the chapter 2 doorstep'],
           ['db-why-files-stop-being-enough', 'db-schemas-instances-data-models', 'db-three-schema-data-independence', 'db-enhanced-model-census', 'db-engine-census'],
           ['cs-db-sks7e-ch1', 'cs-db-gate-s9']),
}

CHAPTER_SUMMARY = ("The opening chapter prices the file problem on our own two-file "
                   "payroll (12 rows, 6 duplicated addresses, the d-census and the "
                   "update anomaly walked to its disagreement witness), sets the "
                   "schema-vs-instance contract on the four-column instructor "
                   "relation, walks the three-schema ladder with its two "
                   "independences, censuses the data-model families (relational the "
                   "spine; temporal, multimedia, deductive, mobile and spatial the "
                   "enhanced five, their cross-references declared), and maps the "
                   "engine — the storage manager, the query processor and the "
                   "transaction manager with the 4/3/3 sub-censuses and the "
                   "three-architecture census.")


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
  slug: 'the-database-idea',
  title: 'The Database Idea',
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
        bt = bt.replace("import type { Book, Chapter } from '../../../types'",
                        "import type { Book, Chapter } from '../../../types'\nimport { chapter1 } from './ch-01'", 1)
        print('book.ts: chapter1 import added')
    planned_re = re.compile(r"  \{\n    number: 1,\n    slug: 'the-database-idea',.*?\n  \},\n", re.S)
    if planned_re.search(bt):
        bt = planned_re.sub("  chapter1,\n", bt, count=1)
        print('book.ts: planned ch.1 object replaced by chapter1 entry')
    elif re.search(r"^  chapter1,\n", bt, re.M):
        print('book.ts: chapter1 entry already present')
    else:
        raise SystemExit('book.ts: neither a planned ch.1 object nor a chapter1 entry — unexpected state')
    if "  status: 'planned',\n  accent:" in bt:
        bt = bt.replace("  status: 'planned',\n  accent:", "  status: 'in-progress',\n  accent:", 1)
        print('book.ts: book status flipped to in-progress')
    new_status = (" * STATUS: IN PROGRESS — ch.1 'The Database Idea' COMPLETE (CS RUN 43,\n"
                  " *   2026-12-09, whole-chapter 6-of-6: the two-file roster, the\n"
                  " *   schema-vs-instance contract, the three-schema ladder, the\n"
                  " *   enhanced-model census, the engine census, the unit review).\n"
                  " *   Chapters 2-10 planned (the relational model, SQL, E-R design,\n"
                  " *   normalization, storage and indexing, query processing,\n"
                  " *   transactions, concurrency control, recovery, the synthesis).\n")
    status_re = re.compile(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*")
    if status_re.search(bt):
        bt = status_re.sub(new_status.replace('\\', '\\\\'), bt, count=1)
        print('book.ts: STATUS header refreshed (ch.1 complete, book in-progress)')
    book.write_text(bt, encoding='utf-8')


def main() -> None:
    target = BOOK / 'ch-01.ts'
    target.write_text(build_chapter(), encoding='utf-8')
    n_lines = target.read_text(encoding='utf-8').count('\n')
    print(f'ch-01.ts written: {n_lines} lines')
    wire_book()
    print('assemble_cs43.py done')


if __name__ == '__main__':
    main()
