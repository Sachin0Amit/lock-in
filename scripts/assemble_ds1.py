#!/usr/bin/env python3
"""assemble_ds1.py — CS RUN 56: assemble data-structures ch.1
'The Organisation of Data' from the 4-seat swarm bank (12 part files in
docs/research/ds-ch01-wip/) into src/data/library/books/computer-science/
data-structures/ch-01.ts, and wire book.ts (import + the ch.1 entry swap +
the book status flip planned -> in-progress). The assemble_db3.py pattern:
byte-pass-through of the part files, import-stripped, concatenated
a->b->c per seat; word floors checked (7,000 engine floor per seat);
quiz keys checked against the pinned tuples."""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/ds-ch01-wip'
CH = ROOT / 'src/data/library/books/computer-science/data-structures/ch-01.ts'
BOOK = ROOT / 'src/data/library/books/computer-science/data-structures/book.ts'

SEATS = [
    ('11', 'ds-why-organisation-beats-brute-force', '1.1', 'Why Organisation Beats Brute Force', [2, 0, 3, 1, 0],
     ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
     ['The linear scan: one probe per passenger, the line walked honestly',
      'The sort-honesty: a PNR-sorted manifest buys PNR search only',
      'The binary walk: halve the ledger, probe the mid, verdict every step',
      'The worst-case law: the 15-roster answered in 4 probes',
      'The scale honesty: twenty times the passengers for 5 extra probes'],
     ['Walk the by-name scan on the 15-roster: 9 probes to Indrayani, 15 to Omkar',
      'Trace the canonical binary walk: Kiran 47187 through mids 8-12-10-11',
      'Trace the absent walk: 46000 through 8-12-10-9 with the gap verdict named',
      'Price the festival census: 60 linear worst, 30.5 average, 6 binary',
      'Price the mela census: 1,200 linear against 11 binary'],
     []),
    ('12', 'ds-abstract-data-type-idea', '1.2', 'The Abstract Data Type Idea', [1, 3, 0, 4, 3],
     ['cs-ds-sedgewick4e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
     ['The ADT contract: operations named, representation hidden',
      'The stack: push, pop, peek, isEmpty — LIFO priced on the plate dispenser',
      'The queue: enqueue, dequeue, front, isEmpty — FIFO priced on the tea stall',
      'The List: access, insert, delete, search, length — the manifest’s five verbs',
      'One contract, two prices: the array door and the linked door'],
     ['Define the abstract data type as the honest what-not-how contract',
      'Walk the buffet plate stack: four pushed, the fourth served first',
      'Walk the tea-stall queue: Anaya out first, Bhaskar at front, length 3',
      'Census the List, Stack and Queue operations: five, four, four',
      'Price the two-prices preview: O(1) versus O(n) on access and head-insert'],
     ['ds-why-organisation-beats-brute-force']),
    ('13', 'ds-complexity-contract-borrowed', '1.3', 'The Complexity Contract, Borrowed', [4, 1, 3, 0, 4],
     ['cs-ds-clrs3e', 'cs-ds-sedgewick4e', 'cs-ds-gate-s4'],
     ['The probe unit: one array read plus one comparison',
      'The constant class: berth i at base + i, computed not searched',
      'The doubling ladder: every doubling adds exactly one probe',
      'The borrowed boundary: Algorithms owns the craft, this book owns the tables',
      'The cost-table discipline: operations priced on one honest table'],
     ['Define the probe and price the five register classes on the festival world',
      'Walk the doubling ladder 60-120-240-480-960-1920 through 6-11',
      'Price the sort-once investment: 60 probes deep against the linear 60',
      'Price the handshake: 60 passengers, 1,770 greetings on the platform',
      'Name the borrowed boundary: what this book prices and what Algorithms owns'],
     ['ds-abstract-data-type-idea']),
    ('1R', 'ds-unit-1-completion-review', '1.R', 'Unit 1 Completion Review', [0, 2, 4, 1, 2],
     ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-sedgewick4e', 'cs-ds-gate-s4'],
     ['The unit recited: three seats plus the review on one valley line',
      'The concept map: brute force, organisation, contract, price',
      'The witnesses re-run: every pinned number walked again',
      'The craft census: the GATE S4 register drilled',
      'The ch.2 doorstep: the contiguous contract of arrays'],
     ['Recite the 15-name roster and its PNR ledger whole',
      'Re-walk the canonical and absent binary traces with every verdict named',
      'Re-run the arithmetic: 60/30.5/6, 1,200/11, the sort-once, the handshake, the ladder',
      'Answer the exam-lens plates: probe walks, complexity classes, ADT contracts',
      'Name the doorstep: arrays and strings, the address arithmetic made real'],
     ['ds-why-organisation-beats-brute-force', 'ds-abstract-data-type-idea', 'ds-complexity-contract-borrowed']),
]


def strip_import(src: str, seat: str, part: str) -> str:
    out = re.sub(r"^import type \{[^}]*\} from '.*types'\s*\n", '', src, flags=re.M)
    leftover = [l for l in out.splitlines() if l.strip().startswith('import ')]
    if leftover:
        raise SystemExit(f'seat {seat} part {part}: unstripped import remains: {leftover[:1]}')
    return out


def count_words(seat: str) -> int:
    out = subprocess.run(['bun', str(ROOT / 'scripts/wordcheck-ds1.ts')],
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
 * Data Structures - chapter 1 "The Organisation of Data"
 * (whole-chapter 4-of-4: CS RUN 56, 2026-12-11 — the book's opener,
 * written under the 2026-12-11 owner directive 'pause dbms and start
 * authoring data structure book and finish it completely'). The
 * bank-first swarm: pins-ds1.txt 46 witnesses ALL GREEN before any prose;
 * four seats authored against COMMON_SPEC + seat specs on the SAME
 * railway world (the Amba Valley Railway: 8 valley stations, the
 * 15-passenger 8:05 Ambavane roster, the 60-passenger Diwali Special, the
 * 1,200-passenger Mela Special). Seat 1.1 prices organisation against
 * brute force (the 9-probe name walk, the PNR-sort honesty, THE canonical
 * binary walk 8-12-10-11 found at 4, the absent walk 8-12-10-9 landing in
 * the 45905/46546 gap, the 60/30.5-vs-6 festival census, the 1,200-vs-11
 * mela, the 20x-for-5 honesty); 1.2 defines the abstract data type (the
 * operations-named representation-hidden contract, the plate stack t4
 * first, the tea-stall queue Anaya first, the List's five verbs, the
 * two-prices preview, the nine-structure census); 1.3 borrows the
 * complexity register (the probe unit, berth arithmetic, the doubling
 * ladder 6-7-8-9-10-11, the sort-once 360, the handshake 1,770, the
 * borrowed boundary named); 1.R recites the unit (the concept map, every
 * witness re-run, the craft census with the 44970 drill 8-4-6-7, the
 * ch.2 doorstep). Quiz keys pairwise distinct, banked-disjoint
 * near-permutations against the 195-tuple five-book ledger. The palette
 * is the DLD slate scheme — the library-wide standard.
 *
 * PROVENANCE: ground = cs-ds-clrs3e (Cormen, Leiserson, Rivest, Stein,
 * Introduction to Algorithms 3e — ch.1, ch.3, ch.10 opening, the banked
 * extracts) + cs-ds-skiena3e (Skiena, The Algorithm Design Manual 3e —
 * ch.2, ch.3, the banked extracts) + cs-ds-sedgewick4e (Sedgewick &
 * Wayne, Algorithms 4e — sections 1.2-1.5, the banked extracts) +
 * cs-ds-gate-s9-style GATE CSE Section 4 exam lens — absorbed, never
 * reproduced. OUR OWN Amba Valley Railway world replaces the books'
 * examples throughout.
 */''')

for seat, lid, num, title, keys, sources, concepts, objectives, prereqs in SEATS:
    parts = []
    for p in 'abc':
        f = WIP / f'part-ds{seat}-{p}.ts'
        if not f.exists():
            raise SystemExit(f'MISSING part file: {f}')
        parts.append(strip_import(f.read_text(encoding='utf-8'), seat, p))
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
const lesson{seat.replace('R', 'R')}: Lesson = {{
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

ch_lessons = ',\n  '.join(f'lesson{s.replace("R", "R")}' for s, *_ in SEATS)
out.append(f'''
export const chapter1: Chapter = {{
  number: 1,
  slug: 'the-organisation-of-data',
  title: 'The Organisation of Data',
  summary: 'Why organisation beats brute force priced on a search\\u2019s cost, the abstract data type as the honest contract (what a structure promises, never how), and the complexity vocabulary borrowed briefly from Algorithms — the book\\u2019s own spine for every later claim.',
  status: 'complete',
  lessons: [
  {ch_lessons}
  ],
  plannedLessons: [],
}}''')

CH.write_text(chr(10).join(out) + '\n')
print(f'ch-01.ts written: {CH.stat().st_size} bytes')
for s, w in all_words.items():
    print(f'  seat {s}: {w} words')
print('  chapter total:', sum(all_words.values()))

# ---- book.ts wiring
bt = BOOK.read_text()
if "import { chapter1 } from './ch-01'" in bt:
    print('book.ts already wired — skipping')
    sys.exit(0)
bt = "import { chapter1 } from './ch-01'\n" + bt
i = bt.find('const chapters: Chapter[] = [')
j = bt.find('{', i)
# the inline ch.1 object runs from that '{' to its matching close before number: 2
k = bt.find('number: 2,', j)
close = bt.rfind('},', j, k)
if close == -1:
    raise SystemExit('could not find the inline ch.1 object end')
bt = bt[:j] + 'chapter1,' + bt[close + 2:]
# the book status flip: planned -> in-progress (the first chapter shipped)
bt = bt.replace("  status: 'planned',\n  accent: ['#7c3aed', '#5b21b6'],",
                "  status: 'in-progress',\n  accent: ['#7c3aed', '#5b21b6'],")
# status header comment
bt = bt.replace(
    " * STATUS: PLANNED (CS full-shelf planning pass, 2026-11-15) — 9 chapters /\n * 31 planned lessons, zero written.",
    " * STATUS: IN PROGRESS — ch.1 'The Organisation of Data' COMPLETE (CS RUN 56,\n *   2026-12-11, whole-chapter 4-of-4 under the owner directive 'pause dbms\n *   and start authoring data structure book and finish it completely').\n *   Chapters 2-9 planned.")
BOOK.write_text(bt)
print('book.ts wired: import + chapters array + status flip planned -> in-progress')
print('DONE')
