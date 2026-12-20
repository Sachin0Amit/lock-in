#!/usr/bin/env python3
"""assemble_db5.py — the EXAM-GAP LANE RUN 38 assembler for the LockIn Library.

CLOSES DATABASE MANAGEMENT SYSTEMS (CS shelf, book #10) chapter 5
'Normalization' COMPLETE: builds ch-05.ts from the four wip parts (engines
green: db5A 46/46, db5B 52/52, db5C 48/48, db5D 45/45; pin_check_db5.py
191/191 GREEN pre-prose), swaps book.ts's planned ch.5 object for the shipped
chapter5, and refreshes the book STATUS header.
(The assemble_db4.py pattern, RUN 26.)

  JOB 1  build src/.../computer-science/database-management-systems/ch-05.ts
         (four lessons + the chapter export)
  JOB 2  swap book.ts chapter5 + refresh the STATUS header
  JOB 3  TOUCH every written file after assembly (the mtime law)

Run:  cd /home/z/my-project && python3 scripts/assemble_db5.py
"""

import os
import re

ROOT = "/home/z/my-project"
DB = os.path.join(ROOT, "src/data/library/books/computer-science/database-management-systems")
WIP = os.path.join(ROOT, "docs/research/dbms-ch05-wip")
CH05 = os.path.join(DB, "ch-05.ts")
BOOK = os.path.join(DB, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-db5A.ts", "part-db5B.ts", "part-db5C.ts", "part-db5D.ts"]
LESSONS = ["lessonDb5A", "lessonDb5B", "lessonDb5C", "lessonDb5D"]

IMPORT_RE = re.compile(
    r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
    re.M,
)

HEADER = """import type { Chapter, Lesson } from '../../../types'

/**
 * Database Management Systems - chapter 5 "Normalization"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 38, 2026-12-20 - the ALL-SUBJECTS
 * rotation slot 8's second DBMS visit. The one-message four-seat launch died
 * on the gateway wall (two empty, two deadline - the run-26/36/37 class);
 * seat B staged whole, seats A and D landed on the single-seat relaunch and
 * the proven-agent resume per the amendment-5 ladder, seat C authored whole
 * by the proven agent after two empty deaths. The season ledger continues
 * the film-club world from ch.1-4; every number pinned by pin_check_db5.py
 * 191/191 pre-prose and recomputed in the four engines (db5A 46/46, db5B
 * 52/52, db5C 48/48, db5D 45/45): 5.1 'The Anomaly Census' (the door desk's
 * 5-row x 13-column season ledger priced - 65 cells, the 17 redundant
 * fact-copies city 2 / genre 3 / minutes 2 / hall 2 / hour 3 / seats 2 /
 * caretaker 2 / name 1, Cara's 2-row update cost vs Ana's 1 with the
 * missed-row lie, the insert nulls 10 and 6, the delete that takes Nashik
 * and Divya with slip 5, the scaling law 13S vs 36+5S crossing at S = 4.5,
 * the 2.6x per-new-slip ratio); 5.2 'Functional Dependencies and Closure'
 * (the six-rule business cover, Armstrong's axioms priced on the club, the
 * closure walks mid+ 3 / ftitle+ 7 / (mid,ftitle)+ 13 / slip+ 13, the
 * candidate-key lattice finding EXACTLY TWO keys {slip} and {mid, ftitle},
 * prime 3 / non-prime 10, the seasonal probe holding the key census while
 * the film card drops hall/hour, the minimal cover's extraneous checks);
 * 5.3 'The Normal-Form Ladder' (1NF pass, the 2NF partial census 3 FDs / 6
 * columns and the 3+7+5 split, the lossless-join pairwise tests member/fee
 * via mid and film/fee via ftitle with the direct pair honestly FALSE, the
 * 3NF census film2's one violation hall -> seats, cname and the 5+3 split,
 * the BCNF audit 4 tables / 16 slots with preservation 6 of 6, and the
 * circle witness where BCNF costs preservation 1 of 2); 5.4 'When to Stop
 * Normalizing' (Ana's 2x2 cartesian sheet = 4 rows, the independent MVDs,
 * the 4NF split recovering the SHIPPED member_phone + companion, 5NF named
 * with the computed sponsor witness, the stopping rule BCNF-with-
 * preservation / 3NF-with-excuse / 4NF-check, and the door desk rebuilt as
 * a VIEW - the zero-drift reversal). Quiz keys [2,0,3,1,1] / [4,1,3,2,2] /
 * [1,3,4,0,0] / [3,2,0,4,4] - one-repeat class, pairwise distinct, pairwise
 * Hamming spread >= 4, probed FREE against the LIVE shipped census. The
 * palette is the DLD slate scheme - the library-wide standard.
 *
 * PROVENANCE: ground = cs-db-sks7e-ch7 (Silberschatz, Korth, Sudarshan,
 * Database System Concepts 7e, the normalization chapters, absorbed, never
 * reproduced) + cs-db-gate-s9 (the GATE CSE Section 9 line 'Integrity
 * constraints, normal forms') + cs-db-ugcnet-u4 (the UGC-NET unit 4 line
 * 'Normalization: functional dependencies, normal forms'). OUR OWN
 * film-club world replaces the book's examples throughout. STUDY-NEVER-
 * REPRODUCE: every figure, Illustration, quiz item and exercise is OUR OWN.
 */
// ---------------------------------------------------------------------------
// seat A part part-db5A.ts (the lesson object: lessonDb5A)
// seat B part part-db5B.ts (the lesson object: lessonDb5B)
// seat C part part-db5C.ts (the lesson object: lessonDb5C)
// seat D part part-db5D.ts (the lesson object: lessonDb5D)
// ---------------------------------------------------------------------------

"""

CHAPTER_TAIL = """
export const chapter5: Chapter = {
  number: 5,
  slug: 'normalization',
  title: 'Normalization',
  summary: 'Why some tables lie: the season ledger priced - the door desk\u2019s 5-row by 13-column sheet, the 17 redundant fact-copies, the update/insert/delete anomalies walked with witnesses (Cara\u2019s two-row move and the missed-row lie, Ranbhoomi\u2019s null ghosts, the delete that takes Nashik and Divya with slip 5), the storage scaling law 13S vs 36+5S crossing at S = 4.5; the dependency machinery that explains it - six business rules as a minimal cover, Armstrong\u2019s axioms priced on the club, the closure walks (mid+ 3, ftitle+ 7, (mid,ftitle)+ 13, slip+ 13) and the candidate-key lattice finding exactly two keys, the seasonal probe that moves hall/hour off the film card; the normal-form ladder run on the ledger - the 2NF partial census and the 3+7+5 split with lossless joins proved at every edge, the 3NF sweep finding film2\u2019s one transitive violation and the 5+3 split, the BCNF audit landing 4 tables in 16 slots with all 6 FDs preserved, and the circle witness where BCNF honestly costs preservation; and the honest stop - Ana\u2019s cartesian sheet lifting the ladder to 4NF and recovering ch.4\u2019s own member_phone and companion tables, 5NF named with a computed sponsor witness, the stopping rule stated, and the door desk rebuilt as a VIEW over normalized storage - every number recomputed by the engines, never transcribed.',
  status: 'complete',
  lessons: [
    lessonDb5A,
    lessonDb5B,
    lessonDb5C,
    lessonDb5D,
  ],
}
"""


def main():
    # JOB 1 — build ch-05.ts
    pieces = []
    for part in PARTS:
        src = READ(os.path.join(WIP, part))
        src = IMPORT_RE.sub("", src)
        pieces.append(src.strip())
    body = HEADER + "\n\n// ===================== SEAT A — lesson 5.1 =====================\n\n" + \
        pieces[0] + "\n\n// ===================== SEAT B — lesson 5.2 =====================\n\n" + \
        pieces[1] + "\n\n// ===================== SEAT C — lesson 5.3 =====================\n\n" + \
        pieces[2] + "\n\n// ===================== SEAT D — lesson 5.4 =====================\n\n" + \
        pieces[3] + "\n" + CHAPTER_TAIL
    # sanity: the four lesson exports must be present exactly once
    for lesson in LESSONS:
        n = len(re.findall(r"export const " + lesson + r": Lesson", body))
        assert n == 1, f"{lesson} export count = {n}"
    # no stray wip IMPORTS (comments mentioning the wip path are provenance, legal)
    assert not re.search(r"from\s+'[^']*docs/research", body), "stray wip import"
    assert not re.search(r"from\s+'[^']*part-db5", body), "stray part import"
    # the duplicate-const guard: any top-level const name declared twice -> fail
    names = re.findall(r"^const ([A-Za-z0-9_]+)", body, re.M)
    dup = {n for n in names if names.count(n) > 1}
    assert not dup, f"duplicate top-level consts: {sorted(dup)[:8]}"
    WRITE(CH05, body)
    print(f"JOB 1 ch-05.ts written: {len(body):,} chars")

    # JOB 2 — swap book.ts
    book = READ(BOOK)
    # 2a. the import
    if "import { chapter5 } from './ch-05'" not in book:
        book = book.replace(
            "import { chapter4 } from './ch-04'",
            "import { chapter4 } from './ch-04'\nimport { chapter5 } from './ch-05'",
        )
        assert "import { chapter5 } from './ch-05'" in book
    # 2b. the chapters array: planned ch.5 object -> chapter5 import (idempotent)
    if "  chapter5,\n" not in book:
        m = re.search(
            r"  \{\n    number: 5,\n    slug: 'normalization',.*?\n  \},\n",
            book, re.S)
        assert m, "planned ch.5 object not found"
        book = book.replace(m.group(0), "  chapter5,\n")
    # 2c. refresh the STATUS header
    m = re.search(r" \* STATUS: IN PROGRESS — ch\.1.*?\n( \* [^\n]*\n)*", book)
    assert m, "STATUS block not found"
    new_status = (
        " * STATUS: IN PROGRESS — ch.1 'The Database Idea', ch.2 'The Relational\n"
        " *   Model', ch.3 'SQL: the Standard Voice', ch.4 'Database Design and\n"
        " *   E-R Modeling' and ch.5 'Normalization' COMPLETE (ch.1-3: CS RUNs\n"
        " *   43-55; ch.4: EXAM-GAP LANE RUN 26, 2026-12-16, whole-chapter 3-of-3;\n"
        " *   ch.5: EXAM-GAP LANE RUN 38, 2026-12-20, whole-chapter 4-of-4 on the\n"
        " *   season-ledger continuation of the film-club world, pin engine\n"
        " *   191/191 pre-prose, engines 46+52+48+45 = 191 checks green, quiz\n"
        " *   keys probed FREE vs the LIVE census). Chapters 6-10 planned (storage\n"
        " *   and indexing, query processing, transactions and concurrency,\n"
        " *   recovery, the synthesis).\n"
    )
    book = book.replace(m.group(0), new_status)
    WRITE(BOOK, book)
    print("JOB 2 book.ts swapped: ch.5 -> chapter5 import + STATUS refreshed")

    # JOB 3 — TOUCH
    for f in [CH05, BOOK] + [os.path.join(DB, f"ch-0{i}.ts") for i in (1, 2, 3, 4)]:
        os.utime(f)
    print("JOB 3 touched: ch-05.ts, book.ts, ch-01..04.ts")

    # quick parse check
    import subprocess
    r = subprocess.run(
        ["bun", "-e", f"const m = require('{CH05}'); console.log('parse OK:', m.chapter5.number, m.chapter5.lessons.length, 'lessons')"],
        capture_output=True, text=True)
    print(r.stdout.strip() or r.stderr.strip()[:600])


if __name__ == "__main__":
    main()
