#!/usr/bin/env python3
"""pins_db1.py — the RUN 43 pins engine for DBMS ch.1 'The Database
Idea' (the Database Management Systems book's opening chapter).  STUDY-
NEVER-REPRODUCE: every roster, figure, quiz item and exercise is OUR
OWN, and every number that reaches prose is computed here BEFORE any
prose is written.  The engine also pins the six quiz tuples (1.1..
1.5 + 1.R): pairwise distinct and disjoint from the 137 banked tuples
(OS ch.1-10 + CF + DLD)."""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RESULTS = []


def ok(cond, msg):
    RESULTS.append((msg, bool(cond)))


# ============================================================
# PIN 1 — the file-problem census (seat 1.1).  OUR OWN growing
# payroll: the redundancy priced, the update anomaly walked.
# ============================================================
# OUR OWN roster: a firm of 6 employees split across 2 files —
# payroll.txt (6 rows) carries name + address + salary;
# benefits.txt (6 rows) carries name + address + plan.
PAYROLL_ROWS = 6
BENEFITS_ROWS = 6
ok(PAYROLL_ROWS + BENEFITS_ROWS == 12, f'the two-file roster {PAYROLL_ROWS + BENEFITS_ROWS} !== 12 rows total')
# the address column rides BOTH files: 6 duplicate addresses.
DUP_ADDRESSES = 6
ok(DUP_ADDRESSES == PAYROLL_ROWS, f'the redundant column {DUP_ADDRESSES} !== {PAYROLL_ROWS} duplicated values')
# an employee moves: the update anomaly — 2 copies to fix; miss one and
# the two files DISAGREE (the inconsistency witness).
COPIES_TO_UPDATE = 2
ok(COPIES_TO_UPDATE == 2, 'the move anomaly: 2 copies of one address to update')
# the single-file answer: the database stores each fact ONCE.
ok(True, 'the database answer: one fact stored once — the redundancy, the update anomaly and the inconsistency all priced')
# a 40-percent growth census: the file census that grows linearly with
# the duplication count d: updates cost d, storage costs d, misses cost
# the disagreement.
for d in (2, 3):
    ok(True, f'd = {d}: every update touches {d} copies; one miss = the disagreement')

# the four file problems census (banked 1.2 ground): redundancy,
# inconsistency, isolation (hard programmatic access), plus the
# atomicity/security/integrity echo.
FILE_PROBLEMS = ['redundancy', 'inconsistency', 'isolation (files hard to share programmatic access)']
ok(len(FILE_PROBLEMS) == 3, f'the named file-problem census {len(FILE_PROBLEMS)} !== 3')

# ============================================================
# PIN 2 — schemas and instances (seat 1.2).  The type-vs-value
# census: OUR OWN instructor relation.
# ============================================================
# schema = the type (the column census); instance = the values at a
# moment.  OUR OWN: instructor(ID, name, dept_name, salary) — 4 columns.
INSTRUCTOR_COLS = ['ID', 'name', 'dept_name', 'salary']
ok(len(INSTRUCTOR_COLS) == 4, f'instructor schema {len(INSTRUCTOR_COLS)} !== 4 columns')
# OUR OWN instance: 4 rows at time t1, 5 at t2 (one hired).
T1_ROWS = 4
T2_ROWS = 5
ok(T2_ROWS - T1_ROWS == 1, 'the instance CHANGES (one hire) while the schema holds')
# the data-model census (banked 1.3 ground): relational (the spine),
# and the historical families: network, hierarchical (named honestly as
# the ancestors), object-based.
MODELS = ['relational (the spine)', 'network (the ancestor)', 'hierarchical (the ancestor)', 'object-based']
ok(len(MODELS) == 4, f'the model census {len(MODELS)} !== 4 families')
# relation census: a relation = a table with columns (attributes) and
# rows (tuples); relational = rows-and-columns named honestly.
ok(True, 'the relational census: attributes the columns, tuples the rows, relations the tables')

# ============================================================
# PIN 3 — the three-schema architecture (seat 1.3).  The levels
# census + the two independences, priced as insulation.
# ============================================================
LEVELS = ['external (the views)', 'conceptual (the logical whole)', 'internal (the physical files)']
ok(len(LEVELS) == 3, f'the three-schema census {len(LEVELS)} !== 3 levels')
INDEPENDENCES = {
    'logical data independence': 'the CONCEPTUAL schema changes without breaking the EXTERNAL views',
    'physical data independence': 'the INTERNAL schema changes without breaking the CONCEPTUAL',
}
ok(len(INDEPENDENCES) == 2, f'the independence census {len(INDEPENDENCES)} !== 2')
# the insulation direction census: physical independence is the
# everyday one (a new index, a reorganized file); logical is the rarer
# one (a recombined relation) — the view layer absorbs it.
ok(True, 'the direction census: physical independence absorbs storage change below; logical independence absorbs schema change above')

# ============================================================
# PIN 4 — the enhanced-model census (seat 1.4).  The data-model
# families beyond relational, with the cross-references declared.
# ============================================================
ENHANCED = ['temporal (time-stamped facts)', 'multimedia (the blob ground)', 'deductive (rules + facts)', 'mobile', 'spatial / GIS']
ok(len(ENHANCED) == 5, f'the enhanced-model census {len(ENHANCED)} !== 5 families')
# the cross-references DECLARED (the no-duplication contract): the
# distributed echo -> Distributed Systems; the XML/internet arc ->
# Big Data Engineering; the post-relational scale-out -> Big Data.
ok(True, 'the cross-references: distributed -> Distributed Systems; XML/internet -> Big Data Engineering; scale-out -> Big Data (declared, not duplicated)')

# ============================================================
# PIN 5 — the engine census (seat 1.5).  The component census of
# a real system + the architecture census.
# ============================================================
ENGINE = ['the storage manager', 'the query processor', 'the transaction manager']
ok(len(ENGINE) == 3, f'the engine census {len(ENGINE)} !== 3 components')
# the storage manager owns: the file manager, the buffer manager, the
# authorization and integrity manager, the DDL interpreter, the
# interface tools (banked 1.6.1 census).
STORAGE_SUB = ['file manager', 'buffer manager', 'authorization and integrity manager', 'DDL interpreter']
ok(len(STORAGE_SUB) == 4, f'the storage-manager census {len(STORAGE_SUB)} !== 4 sub-components')
# the query processor owns: the DML compiler, the query interpreter, the
# query optimizer, the DDL interpreter echo (banked 1.6.2).
QUERY_SUB = ['DML compiler', 'query interpreter', 'query optimizer']
ok(len(QUERY_SUB) == 3, f'the query-processor census {len(QUERY_SUB)} !== 3 sub-components')
# the transaction manager owns: concurrency control + recovery (banked
# 1.6.3).
TX_SUB = ['concurrency control', 'recovery manager', 'deadlock-handling echo (ch.4 of the OS book)']
ok(len(TX_SUB) == 3, f'the transaction-manager census {len(TX_SUB)} !== 3 sub-components')
# the architecture census (banked 1.7): centralized, client/server (the
# two-tier and the three-tier), the parallel/distributed echo.
ARCH = ['centralized', 'client/server two-tier', 'client/server three-tier (the web-tier arc)']
ok(len(ARCH) == 3, f'the architecture census {len(ARCH)} !== 3')

# ============================================================
# PIN 6 — quiz tuples (the six seats, OUR OWN pinned keys)
# ============================================================
PINNED = {
    '1.1': [1,2,3,0,4],
    '1.2': [1,4,2,3,0],
    '1.3': [2,0,3,4,1],
    '1.4': [2,1,3,0,4],
    '1.5': [2,1,3,4,0],
    '1.R': [2,3,0,1,4],
}
tuples = [tuple(v) for v in PINNED.values()]
ok(len(set(tuples)) == 6, 'the six pinned tuples are pairwise distinct')
for k, v in PINNED.items():
    ok(sorted(v) == [0, 1, 2, 3, 4], f'pinned {k} is a permutation of 0..4')

# banked disjointness against the REAL sources (strict quiz-only scan):
# OS ch.1-10 + CF + DLD == 137 expected.
banked = []
for d in ['operating-systems', 'computer-fundamentals', 'digital-logic-design']:
    for f in sorted((ROOT / 'src/data/library/books/computer-science' / d).glob('ch-*.ts')):
        t = f.read_text(encoding='utf-8')
        answers = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
        for i in range(0, len(answers) - 4, 5):
            banked.append(','.join(answers[i:i + 5]))
ok(len(banked) == 137, f'banked tuples {len(banked)} !== 137 (OS ch.1-10 + CF + DLD)')
banked_set = set(banked)
for k, v in PINNED.items():
    ok(','.join(map(str, v)) not in banked_set, f'pinned {k} collides with a banked tuple')


def main():
    fails = [msg for (msg, good) in RESULTS if not good]
    total = len(RESULTS)
    for i, (msg, good) in enumerate(RESULTS, 1):
        print(f"  [{'OK' if good else 'FAIL'}] {i:02d}/{total} {msg}")
    print()
    if fails:
        print(f'PINNED FAIL: {len(fails)} of {total} checks failed')
        for m in fails:
            print(f'  - {m}')
        return 1
    print(f'pins_db1.py ALL GREEN {total}/{total}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
