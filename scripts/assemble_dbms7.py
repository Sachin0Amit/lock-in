#!/usr/bin/env python3
"""assemble_dbms7.py — the EXAM-GAP LANE RUN 64 assembler for DBMS
ch.7 'Query Processing and Optimization'. Assembles the three seat parts into
src/data/library/books/computer-science/database-management-systems/ch-07.ts,
wires chapter7 into book.ts (replacing the planned inline object), updates the
STATUS header, and TOUCHES the generated files. Run:
  cd /home/z/my-project && python3 scripts/assemble_dbms7.py
"""
import re, os, time
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/dbms-ch07-wip'
CH = ROOT / 'src/data/library/books/computer-science/database-management-systems/ch-07.ts'
BOOK = ROOT / 'src/data/library/books/computer-science/database-management-systems/book.ts'

SEATS = {
    'A': ('part-db7A.ts', 'lessonDb7A'),
    'B': ('part-db7B.ts', 'lessonDb7B'),
    'C': ('part-db7C.ts', 'lessonDb7C'),
}
ORDER = ['A', 'B', 'C']
PLANNED_TITLES = {
    'A': 'The Operator Cost Census',
    'B': 'Join Algorithms Compared',
    'C': "The Optimizer's Transformation Rules",
}

bodies = []
for s in ORDER:
    fname, export = SEATS[s]
    text = (WIP / fname).read_text(encoding='utf-8')
    text = re.sub(r"import type \{ Lesson \} from '[^']+'\n", '', text)
    assert (f'export const {export}' in text) or (f'export {{ {export} }}' in text), fname
    bodies.append(text.rstrip())

shipped = [PLANNED_TITLES[s] for s in ORDER]
lesson_refs = ', '.join(SEATS[s][1] for s in ORDER)

summary = (
    'The operator census priced in page reads (scans, access paths, external '
    'merge sort at 316 I/Os, the aggregation census, the materialization tax), '
    'the join algorithms compared on the archive join (nested loops, the pool '
    'law 87 and 83, indexed, sort-merge 399, hash 249), and the optimizer\\u2019s '
    'transformation rules with the four priced plans (245/207/8,959/2,229) and '
    'the estimate law.'
)

merged = []
merged.append(f'''import type {{ Chapter, Lesson }} from '../../../types'

/**
 * Database Management Systems — chapter 7 — "Query Processing and
 * Optimization" — COMPLETE 3 of 3 ({'; '.join(shipped)}).
 * Authored by the EXAM-GAP LANE RUN 64 (2027-01-01, the ALL-SUBJECTS
 * rotation, slot 8 computer-science — ch.1-3 closed by CS RUNs 43-55,
 * ch.4 RUN 26, ch.5 RUN 38, ch.6 RUN 51). The seat parts are INLINED
 * here from docs/research/dbms-ch07-wip/part-db7{{A,B,C}}.ts (the db7
 * prefix law keeps every helper unique); the engines v-db7A/B/C.ts
 * (104 + 88 + 93 checks green), the orchestrator's chapter verifier
 * scripts/verify-dbms-ch07.ts and pin_check_db7.py (107/107 GREEN
 * pre-prose) carry the gate. Seats A and B were ORCHESTRATOR
 * DIRECT-WRITTEN after two empty gateway waves each (the run-56..63
 * ladder). The quiz keys are library-fresh against the live book
 * census (1,216 lessons / 864 distinct) and pairwise-distinct across
 * the whole book ([2,4,0,2,3] / [1,0,1,4,2] / [0,3,2,4,0]).
 * Ground: SKS 7e banked arc (ch.12-13) + the official GATE 2026 CSE
 * syllabus PDF fetched live (Section 9 verbatim) + the Georgia Tech
 * CS-4420 join slides fetched live — study-never-reproduce absolute,
 * every register OUR OWN on the archive world.
 *
 * Palette: the CS shelf's DLD slate census (blue IS a member here).
 */''')
merged.extend(bodies)
merged.append(f'''
export const chapter7: Chapter = {{
  number: 7,
  slug: 'query-processing-and-optimization',
  title: 'Query Processing and Optimization',
  summary: '{summary}',
  status: 'complete',
  lessons: [{lesson_refs}],
}}
''')

ch_src = '\n'.join(merged)
CH.write_text(ch_src, encoding='utf-8')
print(f'wrote {CH} ({len(ch_src)} chars)')

# ---------------------------------------------------------------- book.ts swap
book = BOOK.read_text(encoding='utf-8')

assert "import { chapter6 } from './ch-06'" in book
if "import { chapter7 } from './ch-07'" not in book:
    book = book.replace(
        "import { chapter6 } from './ch-06'",
        "import { chapter6 } from './ch-06'\nimport { chapter7 } from './ch-07'",
        1,
    )

pat = re.compile(
    r"  \{\n    number: 7,\n    slug: 'query-processing-and-optimization',[\s\S]*?\n  \},\n"
)
m = pat.search(book)
if m:
    book = book[:m.start()] + '  chapter7,\n' + book[m.end():]
else:
    assert '  chapter7,' in book, 'neither planned ch.7 object nor chapter7 ref found'

book = book.replace(
    "COMPLETE (ch.1-3: CS RUNs 43-55; ch.4: EXAM-GAP LANE RUN 26,\n   2026-12-16, whole-chapter 3-of-3; ch.5: EXAM-GAP LANE RUN 38,\n   2026-12-20, whole-chapter 4-of-4 on the season-ledger continuation\n   of the film-club world, pin engine 191/191 pre-prose; ch.6:\n   EXAM-GAP LANE RUN 51, 2026-12-26, whole-chapter 3-of-3 on the\n   archive world (10 seasons, 10,000 fee rows), pin_check_db6.py\n   101/101 pre-prose, engines 46+52+53 = 151 checks green, quiz keys\n   probed FREE vs the LIVE 782-key census, the swarm wall ridden by\n   the orchestrator direct-write after nine empty deaths and one\n   mid-run sandbox recycle rebuilt from origin/main).\n   Chapters 7-10 planned (query processing, transactions and\n   concurrency, recovery, the synthesis).",
    "COMPLETE (ch.1-3: CS RUNs 43-55; ch.4: EXAM-GAP LANE RUN 26,\n   2026-12-16, whole-chapter 3-of-3; ch.5: EXAM-GAP LANE RUN 38,\n   2026-12-20, whole-chapter 4-of-4 on the season-ledger continuation\n   of the film-club world, pin engine 191/191 pre-prose; ch.6:\n   EXAM-GAP LANE RUN 51, 2026-12-26, whole-chapter 3-of-3 on the\n   archive world; ch.7 'Query Processing and Optimization':\n   EXAM-GAP LANE RUN 64, 2027-01-01, whole-chapter 3-of-3 — pin\n   107/107 pre-prose, engines 104+88+93 green, quiz keys probed FREE\n   vs the LIVE 1,216-key census, seats A/B orchestrator-direct-written\n   after two empty gateway waves each).\n   Chapters 8-10 planned (transactions and concurrency, recovery,\n   the synthesis).",
    1,
)

BOOK.write_text(book, encoding='utf-8')
print(f'wrote {BOOK} ({len(book)} chars)')

# ---------------------------------------------------------------- TOUCH
stamp = time.time()
os.utime(CH, (stamp, stamp))
os.utime(BOOK, (stamp, stamp))
print(f'touched {CH.name} + book.ts; chapter status: complete; shipped 3 of 3')
