#!/usr/bin/env python3
"""assemble_cs44.py — CS RUN 44 chapter assembler for DBMS ch.2
'The Relational Model' (the book's spine chapter; six seats 2.1..2.R
authored by the swarm against the banked specs + pins — the pins engine
ALL GREEN 51/51 before any prose; the chapter world ONE consistent
film-club roster repaired at the WIP source: seat 21's invented Gulaal
row reconciled to the pinned (m3, Ravan, drama, 12-02), and seat 22's
quoted \\text{'X'} KaTeX breaks normalized to \\text{X}).
Concatenates the 18 staged part files into
src/data/library/books/computer-science/database-management-systems/ch-02.ts
with lesson exports + the chapter2 export (status 'complete', lessons
2.1..2.R, plannedLessons []). book.ts: wires the chapter2 import + entry
(the planned ch.2 object replaced), keeps the book status 'in-progress'
(2 of 10 chapters) and refreshes the STATUS header. Re-run-safe."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/db-ch02-wip'
BOOK = ROOT / 'src/data/library/books/computer-science/database-management-systems'

SEATS = ['21', '22', '23', '24', '25', '2R']
PARTS = {s: [f'part-db{s}-{x}.ts' for x in ['a', 'b', 'c']] for s in SEATS}

HEADER = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Database Management Systems - chapter 2 "The Relational Model"
 * (whole-chapter 6-of-6: CS RUN 44, 2026-12-10 — the book's SPINE
 * chapter. The pins engine ALL GREEN 51/51 before any prose: OUR OWN
 * film-club world (member 5 x 3 with Ana Pune, Bala Delhi, Cara Pune,
 * Divya Nashik, Esha Delhi; loan 5 x 4 with Cara doubled and Esha
 * loanless), the relational algebra PROVED operation by operation
 * (sigma Pune 2 / Delhi 2, pi name 5, pi city 5-to-3, pi genre 3, the
 * union 4 under the arity law, the difference {m5}, the cartesian 25,
 * the natural join 5 with the duplication and drop-out witnesses, rho
 * and the assignment named), the relational calculus as the declarative
 * mirror (the tuple walk 2 loans due 03-02, the domain walk the same 2
 * films, the completeness equivalence, the quantifier census), the
 * identification craft (the patron roster with Ravi twice killing the
 * name column, pid and email the two candidates, the {pid, name}
 * non-minimal superkey, the screening composite {hall, hour} at 4
 * distinct pairs, the m9 dangling refusal) and Codd's twelve rules +
 * rule zero audited on the club. The palette is the DLD slate scheme
 * authored from the start — the library-wide standard since 2284c81f.)
 *
 * PROVENANCE: ground = cs-db-sks7e-ch2 (Silberschatz, Korth, Sudarshan,
 * Database System Concepts 7e ch.2 'Introduction to the Relational
 * Model', the banked extract) + cs-db-gate-s9 (the GATE CSE Section 9
 * exam line). STUDY-NEVER-REPRODUCE absolute: every roster, walk,
 * table, figure, quiz item and exercise below is OUR OWN, engine-pinned
 * in scripts/pins_db2.py and closed per-lesson by the Z census
 * (verify-cs-db-ch02.ts).
 */
'''

LESSON_META = {
    '21': ("lesson21", 'db-relations-tuples-keys', '2.1',
           'Relations, Tuples and Keys',
           ['the film club: member(mid, name, city) 5 tuples degree 3 and loan(mid, film, genre, due) 5 tuples degree 4 — the chapter world walked row by row', 'the relation as a SET: no duplicates, order carries no meaning — the retype refused at the door', 'the domain discipline: every attribute draws from a declared set of permitted values, the atomic-value law against set-valued cells', 'the tuple as the ordered value list matching the schema’s arity — every member tuple 3 values, one per well', 'the keys first pass: mid’s 5 distinct values name every member row, the primary-key underline convention, loan’s (mid, film) pairs', 'the schema-vs-instance contract repriced on the club: the schema declared once, the instance these 5 rows today'],
           ['walk the two relations row by row and read the degree against the cardinality', 'price the set law on a duplicate-refusal and an order shuffle', 'state the atomic-value law and refuse a set-valued cell', 'run the domain census: 3 lived city values for 5 tuples', 'underline the primary key honestly and say why loan’s mid is not one'],
           ['db-schemas-instances-data-models', 'db-three-schema-data-independence', 'db-unit-1-completion-review'],
           ['cs-db-sks7e-ch2', 'cs-db-gate-s9']),
    '22': ("lesson22", 'db-relational-algebra-proved', '2.2',
           'The Relational Algebra, Proved',
           ['the unary pair: σ selection — Pune 2 (Ana, Cara), Delhi 2 (Bala, Esha), predicates compounding with ∧ ∨ ¬', 'π projection — name 5 values, city the 5-to-3 collapse (Pune, Delhi, Nashik), genre 3 — the set-dedup witness', 'the set operations: ∪ the union 4 (m1, m2, m3, m5) under the arity discipline; − the difference {m5}, Esha the alone witness', '× the cartesian product 25 (5 × 5) and ⋈ the natural join 5 — Cara doubled (the duplication witness), Esha dropped (the drop-out witness)', 'the closure law: every output a relation again — π over σ over ⋈ composes like arithmetic', 'ρ the rename and ← the assignment: temporaries named honestly, the expression census proved on the club'],
           ['walk σ and π on the member relation tuple by tuple', 'price the union’s arity gate and the difference’s direction', 'compute the product 25 and the join 5 against each other', 'compose a three-stage expression and name every temporary', 'recite the closure law and say why it makes the algebra a query language'],
           ['db-relations-tuples-keys', 'db-schemas-instances-data-models'],
           ['cs-db-sks7e-ch2', 'cs-db-gate-s9']),
    '23': ("lesson23", 'db-relational-calculus', '2.3',
           'Relational Calculus: the Tuple and Domain Flavors',
           ['the procedural against the declarative: the algebra says HOW, the calculus says WHAT', 'the tuple flavor: { t | t ∈ loan ∧ t.due = 03-02 } — the walk computed, 2 loans (Sahib m1, Vastra m3)', 'the domain flavor: ⟨f⟩ under ∃m,g,d — the same 2 films from the shared attribute, attributes bound where tuples ranged', 'the free-variable discipline: what is not bound is the answer', 'the completeness equivalence: every algebra expression has a calculus mirror and back — the σ/π/⋈ mirrors written out', 'the quantifier census: ∈ and ∃ so far, the ∀ of the universal shown on the no-loan walk, the safety boundary named'],
           ['read a tuple-calculus expression clause by clause and evaluate it on the loan relation', 'rewrite the same query in the domain flavor', 'mirror σ, π and ⋈ into the calculus honestly', 'separate the bound variables from the free answer', 'state the completeness equivalence and the safety discipline that keeps queries computable'],
           ['db-relational-algebra-proved', 'db-relations-tuples-keys'],
           ['cs-db-sks7e-ch2', 'cs-db-gate-s9']),
    '24': ("lesson24", 'db-identification-craft', '2.4',
           'The Identification Craft: Superkeys to Foreign Keys',
           ['identification as a schema promise: a property of the whole relation, not of any single tuple', 'the patron roster: 5 tuples, 4 attributes, Ravi twice — the name column killed as a key (4 distinct of 5)', 'pid and email the two candidate keys; {pid, name} a superkey only — minimality is the craft', 'the key ladder: superkey → candidate key (minimal) → primary key (chosen) → alternate keys', 'the composite key: screening(hall, hour, film) — 4 tuples over 2 halls × 2 hours, only {hall, hour} identifies a screening', 'the foreign key: loan.mid → member.mid, every borrower ∈ member, the m9 dangling refusal, the schema-diagram arrow and underline conventions'],
           ['climb the key ladder on the patron roster and name every rung', 'kill a column as a key with the uniqueness census', 'test minimality and price the extraneous-attribute witness', 'read the screening grid and name the composite key', 'draw the foreign-key arrow and refuse the dangling insert honestly'],
           ['db-relations-tuples-keys', 'db-unit-1-completion-review'],
           ['cs-db-sks7e-ch2', 'cs-db-gate-s9']),
    '25': ("lesson25", 'db-codd-twelve-rules', '2.5',
           'Codd’s Twelve Rules, Audited',
           ['rule zero first: a system that cannot manage itself relationally cannot satisfy 1-12', 'the representation block (rules 1-6): information, guaranteed access, systematic nulls, the online catalog, the comprehensive sublanguage, view updating', 'the manipulation + independence block (rules 7-12): set-level manipulation, physical and logical independence, integrity independence, distribution independence, nonsubversion', 'the audit on our own film club: the catalog as tables, the 2-promise (key + column), the m9 refusal as rule 10’s witness, the join as rule 5’s proof', 'the cross-references declared: Distributed Systems owns rule 11’s arc, the OS book’s ch.7 file systems own the layer rule 8 insulates', 'the rules as a map, not a courtroom — most real systems score partial, honestly'],
           ['recite the twelve rules with rule zero gating them', 'audit the film club against the representation block rule by rule', 'tie rules 8 and 9 back to chapter 1’s two independences', 'price the m9 refusal as rule 10’s witness and the join as rule 5’s proof', 'grade a real system honestly against the census'],
           ['db-identification-craft', 'db-three-schema-data-independence'],
           ['cs-db-sks7e-ch2', 'cs-db-gate-s9']),
    '2R': ("lesson2R", 'db-unit-2-completion-review', '2.R',
           'Unit 2 Completion Review',
           ['the unit census: five seats, five engines — the film club, the algebra proved, the calculus mirror, the identification craft, the Codd audit', 'the concept map walked edge by edge: the tables → the set law → the operations → the declarative mirror → the identification promise → the audit', 'the bloodlines: the set law (the dedup witness at π), closure (every output a relation), the declarative mirror (completeness)', 'the week plan: one seat per day in census order, the map redrawn from memory on day 6, the doorstep on day 7', 'the doorstep: chapter 3 SQL, the algebra’s industrial voice — rule 5’s sublanguage arriving, the where-clause a calculus predicate'],
           ['recite the unit census seat by seat with every engine-checked count', 'walk the concept map edge by edge and name each edge', 'recall the three bloodlines and their witnesses', 'price the exam cousins cold across all five seats', 'state the chapter 3 doorstep honestly'],
           ['db-relations-tuples-keys', 'db-relational-algebra-proved', 'db-relational-calculus', 'db-identification-craft', 'db-codd-twelve-rules'],
           ['cs-db-sks7e-ch2', 'cs-db-gate-s9']),
}

CHAPTER_SUMMARY = ("The spine chapter makes the tables mathematics: relations as "
                   "sets of tuples over domains with the atomic-value law, the "
                   "relational algebra proved operation by operation on our own "
                   "film-club world (selection and projection, the set operations "
                   "under the arity discipline, the cartesian product against the "
                   "natural join with its duplication and drop-out witnesses, the "
                   "closure that composes them), the relational calculus as the "
                   "declarative mirror (tuple and domain flavors, the completeness "
                   "equivalence), the identification craft from superkeys through "
                   "candidate and composite keys to the foreign key's referential "
                   "promise, and Codd's twelve rules audited with rule zero.")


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
// Chapter 2 export
// ---------------------------------------------------------------------------

export const chapter2: Chapter = {{
  number: 2,
  slug: 'the-relational-model',
  title: 'The Relational Model',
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
    if "import { chapter2 } from './ch-02'" not in bt:
        bt = bt.replace("import { chapter1 } from './ch-01'",
                        "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'", 1)
        print('book.ts: chapter2 import added')
    planned_re = re.compile(r"  \{\n    number: 2,\n    slug: 'the-relational-model',.*?\n  \},\n", re.S)
    if planned_re.search(bt):
        bt = planned_re.sub("  chapter2,\n", bt, count=1)
        print('book.ts: planned ch.2 object replaced by chapter2 entry')
    elif re.search(r"^  chapter2,\n", bt, re.M):
        print('book.ts: chapter2 entry already present')
    else:
        raise SystemExit('book.ts: neither a planned ch.2 object nor a chapter2 entry — unexpected state')
    new_status = (" * STATUS: IN PROGRESS — ch.1 'The Database Idea' and ch.2 'The Relational\n"
                  " *   Model' COMPLETE (CS RUN 44, 2026-12-10, whole-chapter 6-of-6: the\n"
                  " *   film club, the algebra proved, the calculus mirror, the identification\n"
                  " *   craft, the Codd audit, the unit review). Chapters 3-10 planned\n"
                  " *   (SQL, E-R design, normalization, storage and indexing, query\n"
                  " *   processing, transactions, concurrency control, recovery, the\n"
                  " *   synthesis).\n")
    status_re = re.compile(r" \* STATUS: [^\n]*\n( \*   [^\n]*\n)*")
    if status_re.search(bt):
        bt = status_re.sub(new_status.replace('\\', '\\\\'), bt, count=1)
        print('book.ts: STATUS header refreshed (ch.1-2 complete, book in-progress)')
    book.write_text(bt, encoding='utf-8')


def main() -> None:
    target = BOOK / 'ch-02.ts'
    target.write_text(build_chapter(), encoding='utf-8')
    n_lines = target.read_text(encoding='utf-8').count('\n')
    print(f'ch-02.ts written: {n_lines} lines')
    wire_book()
    print('assemble_cs44.py done')


if __name__ == '__main__':
    main()
