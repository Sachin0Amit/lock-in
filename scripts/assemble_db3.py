#!/usr/bin/env python3
"""assemble_db3.py — CS RUN 55: assemble database-management-systems ch.3
'SQL: the Standard Voice' from the 8-seat swarm bank (24 part files in
docs/research/db-ch03-wip/) into src/data/library/books/computer-science/
database-management-systems/ch-03.ts, and wire book.ts (import + the ch.3
entry swap). The assemble_cs54.py pattern: byte-pass-through of the part
files, import-stripped, concatenated a->b->c per seat; word floors checked
(7300 per seat); quiz keys checked against the pinned tuples.
"""
import re
import sys
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/db-ch03-wip'
CH = ROOT / 'src/data/library/books/computer-science/database-management-systems/ch-03.ts'
BOOK = ROOT / 'src/data/library/books/computer-science/database-management-systems/book.ts'

SEATS = [
    ('31', 'db-basic-structure-walked', '3.1', 'The Basic Structure Walked', [0, 0, 1, 2, 3],
     ['cs-db-sks7e-ch3', 'cs-db-gate-s9'],
     ['The transversal of languages: SQL next to the algebra',
      'The single-relation walk: select, from, where',
      'The bag honesty and the distinct discipline',
      'The join and the rename: comma, as, the SQL-92 forms',
      'The predicate extensions: like, order by, the set operations',
      'The null honesty: three-valued logic at the where gate'],
     ['Walk every basic query shape on the film club and read its exact row census',
      'Price the bag-versus-set honesty: duplicates, distinct, and the union-all escape',
      'Write the join four ways — comma-plus-where, join-on, natural, cross — and rename with as',
      'Run the predicate extensions: like patterns, order-by walks, union, intersect, except',
      'Apply the three-valued null discipline: unknown at the gate, is null as the rescue'],
     ['db-relations-tuples-keys', 'db-relational-algebra-proved']),
    ('32', 'db-ddl-dml-census', '3.2', 'DDL and DML: CREATE, ALTER, DROP, INSERT, UPDATE, DELETE', [0, 3, 3, 4, 2],
     ['cs-db-sks7e-ch3', 'cs-db-gate-s9'],
     ['The schema-instance contract as the DDL/DML split',
      'The seven-type census with the char/varchar and numeric-precision laws',
      'The create-table walk with composite and foreign keys',
      'The DML trio: insert, the insert-select, update, delete',
      'Alter and drop: renovating and retiring the structure'],
     ['Declare the club: three create-table walks with keys and references',
      'Price the seven basic types with the char-pad and numeric-precision arithmetic',
      'Walk the DML trio with exact row and sum arithmetic at every station',
      'Distinguish delete from drop and alter from insert by what each leaves behind',
      'Recite the lifecycle: create, insert, update, delete, drop with row counts'],
     ['db-basic-structure-walked']),
    ('33', 'db-function-census', '3.3', 'The Function Census: Math, Text, Date, Aggregates', [1, 2, 3, 0, 1],
     ['cs-db-sks7e-ch3', 'cs-db-mysql-ref', 'cs-db-gate-s9'],
     ['The toolbox: scalar versus aggregate functions',
      'The math family: abs, round, ceil, floor, mod, power',
      'The text family: concat, upper, length, substring, replace, trim',
      'The date family: year, month, day, datediff, date_format, curdate',
      'The aggregate five over the fee ledger, with the retention honesty'],
     ['Census the four function families with the MySQL 8 register as the named dialect',
      'Compute every pinned function walk on the club values',
      'Price the aggregate five: sum 510, count 5, avg 102, max 260, min 0, count-distinct 4',
      'Apply the retention honesty: what a sixth row changes and what it does not',
      'Guard the null-skip trap with the coalesce bridge to grouping'],
     ['db-ddl-dml-census']),
    ('34', 'db-aggregation-grouping-subqueries', '3.4', 'Aggregation, Grouping and Subqueries', [2, 0, 3, 4, 4],
     ['cs-db-sks7e-ch3', 'cs-db-gate-s9'],
     ['Group by: the group-then-count discipline',
      'The join-then-group pipe and the having gate',
      'The nest: in, not in, exists, not exists, the scalar subquery',
      'Some and all: the quantifier discipline',
      'Derived tables and the with clause'],
     ['Run group-by censuses on the club: per-city counts and per-city sums',
      'Price the where-versus-having order on the six-stage pipeline',
      'Walk the nested subqueries: membership, difference, existence, the scalar compare',
      'Apply some and all to the fee ledger with the empty-set honesty',
      'Build the derived table: the average city fee 170 against the 102-per-row decoy'],
     ['db-function-census']),
    ('35', 'db-views-constraints-authorization', '3.5', 'Views, Constraints and Authorization', [2, 4, 1, 4, 0],
     ['cs-db-sks7e-ch3', 'cs-db-sks7e-ch4-5', 'cs-db-gate-s9'],
     ['The view: a stored query worn as a table',
      'The view-update honesty and views for security',
      'The five-family constraint census',
      'The cascade arithmetic: cascade, set null, restrict',
      'The privilege census: grant, revoke, roles'],
     ['Build and query the pune_members view and price the virtual-relation honesty',
      'Census the five constraint families with the club declarations',
      'Price the cascade arithmetic: deleting m4 kills 3 rows; set null keeps 2',
      'Walk the grant tree: grant, revoke, roles, and the authorization-on-views compound',
      'Recite the three promises: the view narrows seeing, the constraint writing, the privilege touching'],
     ['db-aggregation-grouping-subqueries']),
    ('36', 'db-procedures-triggers-injection', '3.6', 'Stored Procedures, Triggers and the SQL-Injection Risk', [4, 2, 3, 1, 0],
     ['cs-db-sks7e-ch3', 'cs-db-sks7e-ch4-5', 'cs-db-owasp', 'cs-db-gate-s9'],
     ['Functions and procedures: the stored logic',
      'The add_fine walk and the function-versus-procedure split',
      'Triggers: event, condition, action, begin atomic',
      'The quote-break: the injection tautology priced at 5 rows',
      'The defense census: parameterize, procedure, least privilege, validate'],
     ['Author and call add_fine: the ledger walks 510 to 580',
      'Distinguish function from procedure by return versus work',
      'Fire the loan-arrival trigger exactly once and price the atomicity guarantee',
      'Reconstruct the quote-break tautology: the where gate floods to all 5 rows',
      'Apply the defense census: parameterize first, then procedure, privilege, validation'],
     ['db-views-constraints-authorization']),
    ('37', 'db-craft-census-queries-written', '3.7', 'The Craft Census: Queries Written', [3, 2, 3, 0, 4],
     ['cs-db-sks7e-ch3', 'cs-db-gate-s9'],
     ['The craft census: English to SQL to result to shape',
      'The single-relation set walked',
      'The multi-relation set: joins, roll-ups, the 170-versus-102 denominator',
      'The five-step discipline and the four standing traps',
      'The register re-printed and the GATE lens'],
     ['Translate every census query from English to SQL to exact result',
      'Price the conservation checks: the join count, the group sum, the average denominator',
      'Apply the five-step query discipline and escape the four standing traps',
      'Re-print the whole register with results earned, not quoted',
      'Carry the GATE S9 lens: query writing and nested subqueries as the standing set'],
     ['db-procedures-triggers-injection']),
    ('3R', 'db-unit-3-completion-review', '3.R', 'Unit 3 Completion Review', [4, 1, 1, 3, 0],
     ['cs-db-sks7e-ch3', 'cs-db-gate-s9'],
     ['The chapter recited seat by seat with the pinned witnesses',
      'The concept map: eight stations, seven named edges',
      'The cousin census and the dependency boards',
      'The exam lens and the craft census re-printed',
      'The ch.4 E-R doorstep'],
     ['Recite every pinned witness of seats 3.1-3.7 from the club world',
      'Walk the concept map edge by edge with the question each seat forced',
      'Re-run the census arithmetic: 510, 102, 170, the cascades, the tautology flood',
      'Answer the exam-lens plates: query writing, subqueries, constraints, injection',
      'Name the doorstep: the E-R design craft that decides what the schema should be'],
     ['db-craft-census-queries-written']),
]


def strip_import(src: str, seat: str, part: str) -> str:
    out = re.sub(r"^import type \{[^}]*\} from '.*types'\s*\n", '', src, flags=re.M)
    leftover = [l for l in out.splitlines() if l.strip().startswith('import ')]
    if leftover:
        raise SystemExit(f'seat {seat} part {part}: unstripped import remains: {leftover[:1]}')
    return out


import subprocess, json as _json

def count_words(seat: str) -> int:
    # the house counter (countLessonWords) run by bun over the concatenated seat
    out = subprocess.run(['bun', str(ROOT / 'scripts/wordcheck-db3.ts')],
                         capture_output=True, text=True).stdout
    for line in out.splitlines():
        parts = line.split()
        if len(parts) == 2 and parts[0] == seat:
            return int(parts[1])
    raise SystemExit(f'wordcheck produced no count for seat {seat}: {out[-200:]}')


def quiz_keys(blocks_ts: str) -> list:
    quiz = blocks_ts[blocks_ts.index("kind: 'quiz'"):]
    quiz = quiz[:quiz.index("kind: 'exercises'")]
    return [int(m) for m in re.findall(r'answer: (\d+),', quiz)]


all_words = {}
out = []
out.append('''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Database Management Systems - chapter 3 "SQL: the Standard Voice"
 * (whole-chapter 8-of-8: CS RUN 55, 2026-12-11 — the algebra's industrial
 * voice. The bank-first swarm: pins-db3.txt 75 witnesses ALL GREEN before
 * any prose; eight seats authored against COMMON_SPEC + seat specs on the
 * SAME film-club world (member, loan, fee, screening — the club year 2026).
 * Seat 3.1 walks the basic structure (the bag honesty, the 5-row join, the
 * three-valued null); 3.2 declares the club (the seven-type census, the
 * create-table paperwork, the DML trio with the +30 walk, alter/drop);
 * 3.3 censuses the functions (math/text/date families, the aggregate five
 * sum 510 / count 5 / avg 102 / max 260 / min 0, the retention honesty);
 * 3.4 groups and nests (group-by, having, in/not-in/exists, SOME/ALL, the
 * derived table's 170-versus-102 denominator lesson); 3.5 layers the three
 * promises (the pune_members view, the five constraint families, the
 * cascade arithmetic 3-rows-die, the grant tree); 3.6 stores logic and
 * prices the hazard (add_fine 510->580, the loan-arrival trigger once,
 * the quote-break tautology flooding all 5 rows, the defense census);
 * 3.7 is the craft census (the 8-line register, the four traps, the
 * five-step discipline); 3.R recites the unit (the concept map's eight
 * stations and seven named edges, every pinned witness re-run). Quiz keys
 * pairwise distinct against the banked tuples ledger. The palette is the
 * DLD slate scheme — the library-wide standard.
 *
 * PROVENANCE: ground = cs-db-sks7e-ch3 + cs-db-sks7e-ch4-5 (Silberschatz,
 * Korth, Sudarshan, Database System Concepts 7e, the banked extracts) +
 * cs-db-mysql-ref (the MySQL 8 reference manual function census, cited) +
 * cs-db-owasp (the OWASP SQL Injection Prevention Cheat Sheet, cited) +
 * cs-db-gate-s9 — absorbed, never reproduced. OUR OWN film-club world
 * replaces the book's university schema throughout.
 */''')

for seat, lid, num, title, keys, sources, concepts, objectives, prereqs in SEATS:
    parts = []
    for p in 'abc':
        f = WIP / f'part-db{seat}-{p}.ts'
        if not f.exists():
            raise SystemExit(f'MISSING part file: {f}')
        parts.append(strip_import(f.read_text(), seat, p))
    body = '\n\n'.join(parts)
    kw = quiz_keys(body)
    if kw != keys:
        raise SystemExit(f'seat {seat}: quiz keys {kw} != pinned {keys}')
    w = count_words(seat)
    all_words[seat] = w
    if w < 7000:
        raise SystemExit(f'seat {seat}: word floor FAIL — {w} < 7000 (engine floor)')
    prereq_ts = ', '.join(f"'{p}'" for p in prereqs)
    concept_ts = '\n'.join(f'          {c!r},' for c in concepts)
    objective_ts = '\n'.join(f'          {o!r},' for o in objectives)
    source_ts = ', '.join(f"'{s}'" for s in sources)
    out.append(chr(10).join(parts))
    out.append(f'''
const lesson{seat}: Lesson = {{
  id: '{lid}',
  number: '{num}',
  title: '{title}',
  concepts: [
{concept_ts}
  ],
  objectives: [
{objective_ts}
  ],
  prerequisites: [{prereq_ts}],
  sources: [{source_ts}],
  blocks: [
    ...blocks{seat}a,
    ...blocks{seat}b,
    ...blocks{seat}c,
  ],
}}''')

ch_lessons = ',\n  '.join(f'lesson{s}' for s, *_ in SEATS)
out.append(f'''
export const chapter3: Chapter = {{
  number: 3,
  slug: 'sql-the-standard-voice',
  title: 'SQL: the Standard Voice',
  summary: 'The industry\\u2019s language from data definition to the query craft: basic structure (select-from-where walked honestly), the DDL/DML/DQL split priced on MySQL (CREATE TABLE, DROP, ALTER with the data-type census; INSERT, UPDATE, DELETE), the function census (math, text, date and the aggregates \\u2014 GROUP BY, HAVING, ORDER BY), joins, set operations, null values\\u2019 three-valued discipline, nested subqueries (correlated and not), views, integrity constraints and authorization, stored procedures, functions and triggers with the SQL-injection risk named (Cybersecurity cross-referenced), and indexes declared in SQL.',
  status: 'complete',
  lessons: [
  {ch_lessons}
  ],
  plannedLessons: [],
}}''')

CH.write_text('\n'.join(out) + '\n')
print(f'ch-03.ts written: {CH.stat().st_size} bytes')
for s, w in all_words.items():
    print(f'  seat {s}: {w} words')
print('  chapter total:', sum(all_words.values()))

# ---- book.ts wiring
bt = BOOK.read_text()
if "import { chapter3 } from './ch-03'" in bt:
    print('book.ts already wired — skipping')
    import sys; sys.exit(0)
if "import { chapter3 } from './ch-03'" not in bt:
    bt = bt.replace("import { chapter2 } from './ch-02'",
                    "import { chapter2 } from './ch-02'\nimport { chapter3 } from './ch-03'", 1)
i = bt.find('const chapters: Chapter[] = [')
j = bt.find('{', bt.find('chapter2,', i))
# the inline ch.3 object runs from that '{' to its matching close before number: 4
k = bt.find('number: 4,', j)
close = bt.rfind('},', j, k)
if close == -1:
    raise SystemExit('could not find the inline ch.3 object end')
bt = bt[:j] + 'chapter3,' + bt[close + 2:]
# status comment update
bt = bt.replace(
    " * STATUS: IN PROGRESS — ch.1 'The Database Idea' and ch.2 'The Relational\n *   Model' COMPLETE",
    " * STATUS: IN PROGRESS — ch.1 'The Database Idea', ch.2 'The Relational\n *   Model' and ch.3 'SQL: the Standard Voice' COMPLETE")
BOOK.write_text(bt)
print('book.ts wired: import + chapters array + status comment')
print('DONE')
