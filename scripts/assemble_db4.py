#!/usr/bin/env python3
"""assemble_db4.py — the EXAM-GAP LANE RUN 26 assembler for the LockIn Library.

CLOSES DATABASE MANAGEMENT SYSTEMS (CS shelf, book #10) chapter 4
'Database Design and E-R Modeling' COMPLETE: builds ch-04.ts from the three
wip parts (engines green: db4A 45/45, db4B 45/45, db4C 44/44;
pin_check_db4.py 99/99 GREEN pre-prose), swaps book.ts's planned ch.4 object
for the shipped chapter4, and refreshes the book STATUS header.
(The assemble_thermo4.py pattern, RUN 25.)

  JOB 1  build src/.../computer-science/database-management-systems/ch-04.ts
         (three lessons + the chapter export)
  JOB 2  swap book.ts chapter4 + refresh the STATUS header
  JOB 3  TOUCH every written file after assembly (the mtime law)

Run:  cd /home/z/my-project && python3 scripts/assemble_db4.py
"""

import os
import re

ROOT = "/home/z/my-project"
DB = os.path.join(ROOT, "src/data/library/books/computer-science/database-management-systems")
WIP = os.path.join(ROOT, "docs/research/dbms-ch04-wip")
CH04 = os.path.join(DB, "ch-04.ts")
BOOK = os.path.join(DB, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-db4A.ts", "part-db4B.ts", "part-db4C.ts"]
LESSONS = ["lessonDb4A", "lessonDb4B", "lessonDb4C"]

IMPORT_RE = re.compile(
    r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
    re.M,
)

HEADER = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Database Management Systems - chapter 4 "Database Design and E-R Modeling"
 * (whole-chapter 3-of-3: EXAM-GAP LANE RUN 26, 2026-12-16 - the ALL-SUBJECTS
 * rotation slot 8's DBMS visit. The gateway wall killed the three-seat launch
 * empty (the eighth consecutive fire) - all three lessons ORCHESTRATOR-WRITTEN
 * per the amendment-5 ladder and the standing run-25 precedent. The film-club
 * world continues from ch.1-3; every number pinned by pin_check_db4.py 99/99
 * pre-prose and recomputed in the three engines (db4A 45/45, db4B 45/45,
 * db4C 44/44): 4.1 'The E-R Model and Cardinality' (the vocabulary, the four
 * cardinality shapes priced on the club, participation claimed with witnesses,
 * the weak COMPANION machinery, Chen 1976 TODS 1(1) 9-36); 4.2 'Reducing
 * Diagrams to Relations' (the nine-card recipe, the two route censuses 10/31
 * unfolded vs 9/30 folded recomputed from per-table primitives, the union-key
 * arithmetic loan 3 / screening 3 / fee 4, the genre relocation loan 4->3 /
 * film 3->4, the shipped-DDL reckoning); 4.3 'The Design-Issues Census' (the
 * own-facts test, the SITS phantom census 8 admitted / 4 witnessed / 4
 * phantoms computed from the witness, the aggregation box reducing to
 * screening_eval 4 columns, the identity test COMPANION weak vs CARD strong,
 * the null's ledger on Farid's city, the seven-question design gate). Quiz
 * keys [0,0,4,1,3] / [0,1,0,4,2] / [0,1,1,2,4] - one-repeat class, pairwise
 * distinct, probed FREE against the LIVE 926-tuple shipped census. The palette
 * is the DLD slate scheme - the library-wide standard.
 *
 * PROVENANCE: ground = cs-db-sks7e-ch7 (Silberschatz, Korth, Sudarshan,
 * Database System Concepts 7e ch.7 'Entity-Relationship Model', absorbed,
 * never reproduced) + cs-db-chen1976 (Chen, ACM TODS 1(1) March 1976,
 * pp. 9-36, web-verified 2026-12-16 at dl.acm.org) + cs-db-gate-s9 (the GATE
 * CSE Section 9 line) + cs-db-ugc-net-u4 (the UGC-NET unit 4 line). OUR OWN
 * film-club world replaces the book's examples throughout. STUDY-NEVER-
 * REPRODUCE: every figure, Illustration, quiz item and exercise is OUR OWN.
 */
// ---------------------------------------------------------------------------
// seat A part part-db4A.ts (the lesson object: lessonDb4A)
// seat B part part-db4B.ts (the lesson object: lessonDb4B)
// seat C part part-db4C.ts (the lesson object: lessonDb4C)
// ---------------------------------------------------------------------------

"""

CHAPTER_TAIL = """
export const chapter4: Chapter = {
  number: 4,
  slug: 'database-design-and-er-modeling',
  title: 'Database Design and E-R Modeling',
  summary: 'Design before typing: the entity-relationship model on the film-club world — the vocabulary priced (entity sets and the five attribute kinds, relationship sets with their descriptive lives, the four mapping cardinalities read by the far-end rule, participation claimed only where a business witness can keep it, the weak COMPANION machinery with its borrowed (mid, name) identity), the reduction recipe run mechanically (nine rule cards; the two route censuses computed from per-table primitives — 10 tables / 31 columns unfolded, 9 / 30 folded, the fold saving exactly one table and one column; the union keys loan 3, screening 3, fee 4; the genre relocation loan 4→3 and film 3→4; the shipped-DDL reckoning reproducing fee and loan\u2019s pair while upgrading screening), and the design issues judged with instruments (the own-facts test, the SITS phantom census 8 admitted − 4 witnessed = 4 phantoms, the aggregation box reducing to screening_eval\u2019s 4 columns, the identity test separating COMPANION from CARD, the null\u2019s ledger keeping Farid\u2019s city nullable, and the seven-question design gate) — every number recomputed by the engines, never transcribed.',
  status: 'complete',
  lessons: [
    lessonDb4A,
    lessonDb4B,
    lessonDb4C,
  ],
}
"""


def main():
    # JOB 1 — build ch-04.ts
    pieces = []
    for part in PARTS:
        src = READ(os.path.join(WIP, part))
        src = IMPORT_RE.sub("", src)
        pieces.append(src.strip())
    body = HEADER + "\n\n// ===================== SEAT A — lesson 4.1 =====================\n\n" + \
        pieces[0] + "\n\n// ===================== SEAT B — lesson 4.2 =====================\n\n" + \
        pieces[1] + "\n\n// ===================== SEAT C — lesson 4.3 =====================\n\n" + \
        pieces[2] + "\n" + CHAPTER_TAIL
    # sanity: the three lesson exports must be present exactly once
    for lesson in LESSONS:
        n = len(re.findall(r"export const " + lesson + r": Lesson", body))
        assert n == 1, f"{lesson} export count = {n}"
    # no stray wip IMPORTS (comments mentioning the wip path are provenance, legal)
    assert not re.search(r"from\s+'[^']*docs/research", body), "stray wip import"
    assert not re.search(r"from\s+'[^']*part-db4", body), "stray part import"
    WRITE(CH04, body)
    print(f"JOB 1 ch-04.ts written: {len(body):,} chars")

    # JOB 2 — swap book.ts
    book = READ(BOOK)
    # 2a. the import
    if "import { chapter4 } from './ch-04'" not in book:
        book = book.replace(
            "import { chapter3 } from './ch-03'",
            "import { chapter3 } from './ch-03'\nimport { chapter4 } from './ch-04'",
        )
        assert "import { chapter4 } from './ch-04'" in book
    # 2b. the chapters array: planned ch.4 object -> chapter4 import (idempotent)
    if "  chapter4,\n" not in book:
        m = re.search(
            r"  \{\n    number: 4,\n    slug: 'database-design-and-er-modeling',.*?\n  \},\n",
            book, re.S)
        assert m, "planned ch.4 object not found"
        book = book.replace(m.group(0), "  chapter4,\n")
    # 2c. refresh the STATUS header
    m = re.search(r" \* STATUS: IN PROGRESS — ch\.1.*?\n( \* [^\n]*\n)*", book)
    assert m, "STATUS block not found"
    new_status = (
        " * STATUS: IN PROGRESS — ch.1 'The Database Idea', ch.2 'The Relational\n"
        " *   Model', ch.3 'SQL: the Standard Voice' and ch.4 'Database Design and\n"
        " *   E-R Modeling' COMPLETE (ch.1-3: CS RUNs 43-55; ch.4: EXAM-GAP LANE\n"
        " *   RUN 26, 2026-12-16, whole-chapter 3-of-3 orchestrator-written on the\n"
        " *   film-club world with the pin engine 99/99 pre-prose and the three\n"
        " *   engines 45/45 + 45/45 + 44/44). Chapters 5-10 planned (normalization,\n"
        " *   storage and indexing, query processing, transactions and concurrency,\n"
        " *   recovery, the synthesis).\n"
    )
    book = book.replace(m.group(0), new_status)
    # 2d. the ch.4 plannedLessons reference in the header prose (if any)
    book = book.replace("40 planned lessons, zero written.", "Ch.4's three planned lessons are WRITTEN (RUN 26).")
    WRITE(BOOK, book)
    print("JOB 2 book.ts swapped: ch.4 -> chapter4 import + STATUS refreshed")

    # JOB 3 — TOUCH
    for f in [CH04, BOOK, os.path.join(DB, "ch-01.ts"), os.path.join(DB, "ch-02.ts"), os.path.join(DB, "ch-03.ts")]:
        os.utime(f)
    print("JOB 3 touched: ch-04.ts, book.ts, ch-01/02/03.ts")

    # quick parse check
    import subprocess
    r = subprocess.run(
        ["bun", "-e", f"const m = require('{CH04}'); console.log('parse OK:', m.chapter4.number, m.chapter4.lessons.length, 'lessons')"],
        capture_output=True, text=True)
    print(r.stdout.strip() or r.stderr.strip()[:600])


if __name__ == "__main__":
    main()
