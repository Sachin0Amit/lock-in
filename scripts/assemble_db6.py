#!/usr/bin/env python3
"""assemble_db6.py — the EXAM-GAP LANE RUN 51 assembler for the LockIn Library.

CLOSES DATABASE MANAGEMENT SYSTEMS (CS shelf, book #10) chapter 6
'Storage and Indexing' COMPLETE: builds ch-06.ts from the three wip
parts (engines green: db6A 46/46, db6B 52/52, db6C 53/53; pin_check_db6.py
101/101 GREEN pre-prose), swaps book.ts's planned ch.6 object for the
shipped chapter6, and refreshes the book STATUS header.
(The assemble_db5.py pattern, RUN 38.)

  JOB 1  build src/.../computer-science/database-management-systems/ch-06.ts
         (three lessons + the chapter export)
  JOB 2  swap book.ts chapter6 + refresh the STATUS header
  JOB 3  TOUCH every written file after assembly (the mtime law)

Run:  cd /home/z/my-project && python3 scripts/assemble_db6.py
"""

import os
import re

ROOT = "/home/z/my-project"
DB = os.path.join(ROOT, "src/data/library/books/computer-science/database-management-systems")
WIP = os.path.join(ROOT, "docs/research/dbms-ch06-wip")
CH06 = os.path.join(DB, "ch-06.ts")
BOOK = os.path.join(DB, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-db6A.ts", "part-db6B.ts", "part-db6C.ts"]
LESSONS = ["lessonDb6A", "lessonDb6B", "lessonDb6C"]

IMPORT_RE = re.compile(
    r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
    re.M,
)

HEADER = """import type { Chapter, Lesson } from '../../../types'

/**
 * Database Management Systems - chapter 6 "Storage and Indexing"
 * (whole-chapter 3-of-3: EXAM-GAP LANE RUN 51, 2026-12-26 - the ALL-SUBJECTS
 * rotation slot 8's third DBMS visit. The swarm wall rode honestly: nine
 * empty/deadline subagent deaths across three waves (deaths #13-22, the
 * RUN 38/41/49/50 failure class), one sandbox recycle (#11) wiped the first
 * build mid-run and the ground was rebuilt verbatim and bank-first pushed
 * (86ddc154); seats A, B and C were then carried whole by the orchestrator
 * direct-write per the RUN 33/37/40/41/42 law. The archive world continues
 * the film-club census: 10 seasons x 1000 slips = 10,000 fee rows on 79
 * pages, 86 pages = 344.0 KiB total; every number pinned by pin_check_db6.py
 * 101/101 pre-prose and recomputed in the three engines (db6A 46/46, db6B
 * 52/52, db6C 53/53): 6.1 'The Page Discipline' (pages 4096/24/4072, the
 * 32-byte fee record, 127 rows/page with 8 B slack, the I/O census 11.24 ms
 * sequential vs 632 ms random = 56.2x, binary search ceil(log2(80)) = 7
 * reads, the buffer pool 395 vs 79 reads (316 saved), Cara's 2-I/O city
 * move as the normalization dividend); 6.2 'B+ Trees: the Structure Disk
 * Wants' (the fanout law 8k + 4 <= 4072 -> 509, the height ladder 64,643 /
 * 32,903,287 / 16,747,773,083, the federation tree at height 3 and 525x,
 * the teaching-tree walks - inserts 1..10 with 4 leaf splits and the
 * interior split whose middle key 7 moves up, deletes 1/2/5/6 with borrow,
 * merge, interior merge and root contraction to root [7,9], bulk load 79
 * leaves vs 2/3-fill 120 leaves +51.9%); 6.3 'Ordered versus Hashed
 * Indexing' (the 12-byte hash entry and 339 entries/page, 64 buckets at
 * 156.25 per bucket vs the 16-bucket overflow tax, the extendible walk
 * doubling at 7 and 13 to g = 3 with 8 slots and 8 buckets, the range
 * census 3,330 slips in [40,120], the unclustered trap 12 reads + 26,640 ms
 * = 2370x worse than the 11.24 ms scan, the clustered winner 29 reads
 * 9.11 ms, the one-clustered-index-per-table law, the verdict matrix, and
 * the LSM echo named with the 7-comparison merge bound). Quiz keys
 * [0,1,1,4,3] / [0,1,3,0,4] / [0,1,4,2,0] - one-repeat class, pairwise
 * distinct, pairwise Hamming spread 3/3/3, probed FREE against the LIVE
 * 782-key census. The palette is the DLD slate scheme - the library-wide
 * standard.
 *
 * PROVENANCE: ground = cs-db-sks7e-ch9-10 (Silberschatz, Korth, Sudarshan,
 * Database System Concepts 7e, the storage-and-file-structure and
 * indexing-and-hashing chapters, absorbed, never reproduced) +
 * cs-db-gate-s9 (the GATE CSE line 'file organization, indexing (e.g., B
 * and B+ trees)') + cs-db-ugcnet-u4. OUR OWN film-club world replaces the
 * book's examples throughout. STUDY-NEVER-REPRODUCE: every figure,
 * Illustration, quiz item and exercise is OUR OWN.
 */
// ---------------------------------------------------------------------------
// seat A part part-db6A.ts (the lesson object: lessonDb6A)
// seat B part part-db6B.ts (the lesson object: lessonDb6B)
// seat C part part-db6C.ts (the lesson object: lessonDb6C)
// ---------------------------------------------------------------------------

"""

CHAPTER_TAIL = """
export const chapter6: Chapter = {
  number: 6,
  slug: 'storage-and-indexing',
  title: 'Storage and Indexing',
  summary: 'The disk-scale structures: the page discipline that prices every layout - 4096-byte pages, the 32-byte fee record, 127 rows per page with 8 bytes of slack, the 86-page archive at 344.0 KiB, the arm law 11.24 ms sequential against 632 ms random (56.2x), the binary-search bound of 7 reads and the buffer pool\u2019s 316-read law; the B+ tree PROVED as the structure disk wants - fanout 509 from the byte law 8k + 4 <= 4072, the height ladder 64,643 / 32,903,287 / 16,747,773,083 rows, the federation archive at height 3 and 525x, the teaching-tree insert walk (four leaf splits and the interior split whose middle key moves up) and the delete walk (borrow, merge, interior merge, root contraction), and the fill-factor economics 79 vs 120 leaves; and the ordered-versus-hashed verdict - the 12-byte entry and 339 per page, 64 buckets with zero overflow against the 16-bucket tax, the extendible directory doubling at slips 7 and 13 to g = 3, the range census 3,330 slips in [40,120] priced four ways (the unclustered trap 2370x worse than the scan, the clustered winner 1.23x better, the hash blind to order), the one-clustered-index-per-table law, and the LSM echo named with its m + n - 1 merge bound - every number recomputed by the engines, never transcribed.',
  status: 'complete',
  lessons: [
    lessonDb6A,
    lessonDb6B,
    lessonDb6C,
  ],
}
"""


def main():
    # JOB 1 — build ch-06.ts
    pieces = []
    for part in PARTS:
        src = READ(os.path.join(WIP, part))
        src = IMPORT_RE.sub("", src)
        pieces.append(src.strip())
    body = HEADER + "\n\n// ===================== SEAT A — lesson 6.1 =====================\n\n" + \
        pieces[0] + "\n\n// ===================== SEAT B — lesson 6.2 =====================\n\n" + \
        pieces[1] + "\n\n// ===================== SEAT C — lesson 6.3 =====================\n\n" + \
        pieces[2] + "\n" + CHAPTER_TAIL
    # sanity: the three lesson exports must be present exactly once
    for lesson in LESSONS:
        n = len(re.findall(r"const " + lesson + r": Lesson", body))
        e = len(re.findall(r"export \{ " + lesson + r" \}", body))
        assert n == 1 and e == 1, f"{lesson} decl={n} export={e}"
    # no stray wip IMPORTS (comments mentioning the wip path are provenance, legal)
    assert not re.search(r"from\s+'[^']*docs/research", body), "stray wip import"
    assert not re.search(r"from\s+'[^']*part-db6", body), "stray part import"
    # the duplicate-const guard: any top-level const name declared twice -> fail
    names = re.findall(r"^const ([A-Za-z0-9_]+)", body, re.M)
    dup = {n for n in names if names.count(n) > 1}
    assert not dup, f"duplicate top-level consts: {sorted(dup)[:8]}"
    WRITE(CH06, body)
    print(f"JOB 1 ch-06.ts written: {len(body):,} chars")

    # JOB 2 — swap book.ts
    book = READ(BOOK)
    # 2a. the import
    if "import { chapter6 } from './ch-06'" not in book:
        book = book.replace(
            "import { chapter5 } from './ch-05'",
            "import { chapter5 } from './ch-05'\nimport { chapter6 } from './ch-06'",
        )
        assert "import { chapter6 } from './ch-06'" in book
    # 2b. the chapters array: planned ch.6 object -> chapter6 import (idempotent)
    if "  chapter6,\n" not in book:
        m = re.search(
            r"  \{\n    number: 6,\n    slug: 'storage-and-indexing',.*?\n  \},\n",
            book, re.S)
        assert m, "planned ch.6 object not found"
        book = book.replace(m.group(0), "  chapter6,\n")
    # 2c. refresh the STATUS header
    m = re.search(r" \* STATUS: IN PROGRESS — ch\.1.*?\n( \* [^\n]*\n)*", book)
    assert m, "STATUS block not found"
    new_status = (
        " * STATUS: IN PROGRESS — ch.1 'The Database Idea', ch.2 'The Relational\n"
        " *   Model', ch.3 'SQL: the Standard Voice', ch.4 'Database Design and\n"
        " *   E-R Modeling', ch.5 'Normalization' and ch.6 'Storage and Indexing'\n"
        " *   COMPLETE (ch.1-3: CS RUNs 43-55; ch.4: EXAM-GAP LANE RUN 26,\n"
        " *   2026-12-16, whole-chapter 3-of-3; ch.5: EXAM-GAP LANE RUN 38,\n"
        " *   2026-12-20, whole-chapter 4-of-4 on the season-ledger continuation\n"
        " *   of the film-club world, pin engine 191/191 pre-prose; ch.6:\n"
        " *   EXAM-GAP LANE RUN 51, 2026-12-26, whole-chapter 3-of-3 on the\n"
        " *   archive world (10 seasons, 10,000 fee rows), pin_check_db6.py\n"
        " *   101/101 pre-prose, engines 46+52+53 = 151 checks green, quiz keys\n"
        " *   probed FREE vs the LIVE 782-key census, the swarm wall ridden by\n"
        " *   the orchestrator direct-write after nine empty deaths and one\n"
        " *   mid-run sandbox recycle rebuilt from origin/main).\n"
        " *   Chapters 7-10 planned (query processing, transactions and\n"
        " *   concurrency, recovery, the synthesis).\n"
    )
    book = book.replace(m.group(0), new_status)
    WRITE(BOOK, book)
    print("JOB 2 book.ts swapped: ch.6 -> chapter6 import + STATUS refreshed")

    # JOB 3 — TOUCH
    for f in [CH06, BOOK] + [os.path.join(DB, f"ch-0{i}.ts") for i in (1, 2, 3, 4, 5)]:
        os.utime(f)
    print("JOB 3 touched: ch-06.ts, book.ts, ch-01..05.ts")

    # quick parse check
    import subprocess
    r = subprocess.run(
        ["bun", "-e", f"const m = require('{CH06}'); console.log('parse OK:', m.chapter6.number, m.chapter6.lessons.length, 'lessons')"],
        capture_output=True, text=True)
    print(r.stdout.strip() or r.stderr.strip()[:600])


if __name__ == "__main__":
    main()
