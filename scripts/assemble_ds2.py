#!/usr/bin/env python3
"""assemble_ds2.py — CS RUN 57: assemble data-structures ch.2
'Arrays and Strings' from the 4-seat swarm bank (12 part files in
docs/research/ds-ch02-wip/) into src/data/library/books/computer-science/
data-structures/ch-02.ts, and wire book.ts (import + the ch.1 entry swap +
the book status flip planned -> in-progress). The assemble_db3.py pattern:
byte-pass-through of the part files, import-stripped, concatenated
a->b->c per seat; word floors checked (7,000 engine floor per seat);
quiz keys checked against the pinned tuples."""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/ds-ch02-wip'
CH = ROOT / 'src/data/library/books/computer-science/data-structures/ch-02.ts'
BOOK = ROOT / 'src/data/library/books/computer-science/data-structures/book.ts'

SEATS = [
    ('21', 'ds-arrays-contiguous-contract', '2.1', 'Arrays: the Contiguous Contract', [3, 0, 1, 4, 3],
     ['cs-ds-skiena3e', 'cs-ds-csapp3e', 'cs-ds-gate-s4'],
     ['The contiguous contract: berth i+1 immediately after berth i',
      'The fixed capacity: 72 declared at build time, no growth mid-journey',
      'The O(1) access: berth i computed as base + 4·(i−1), never searched',
      'The insert trap: 67 shifts for one berth, the 73rd passenger refused',
      'The trade named: contiguity buys the arithmetic and charges the shifting'],
     ['State the three-clause contract of the array on the 72-berth coach',
      'Compute berth offsets: berth 37 at base + 144, berth 72 at base + 284',
      'Walk the adjacency honesty: 23 forward and 36 back from berth 37',
      'Price the insert trap: berth 5 of a full coach shifts 67, refuses the 73rd',
      'Price the cost table first rows: access and update O(1), insert O(n), tail delete O(1)'],
     ['ds-why-organisation-beats-brute-force', 'ds-abstract-data-type-idea']),
    ('22', 'ds-address-arithmetic', '2.2', 'The Address Arithmetic', [2, 4, 2, 0, 3],
     ['cs-ds-csapp3e', 'cs-ds-webref', 'cs-ds-gate-s4'],
     ['Memory as a numbered byte street: base, offset, element width w',
      'The 1D law: LOC(A[i]) = base + w·(i−1)',
      'Row-major and column-major: the two flattening dialects',
      'The 0-based and 1-based formula families',
      'The w-trap and the 3D extension'],
     ['Price the roster as memory: Indrayani at position 9 sits at base + 32',
      'Census the reservation grid: 576 cells, 2,304 bytes',
      'Walk berth (3,25) both ways: 168 elements = 672 bytes row-major, 194 = 776 column-major',
      'Name the two formula families and the same-berth witness at byte 672',
      'Extend to three dimensions: the 1,728-cell bay stack with the 744 offset'],
     ['ds-arrays-contiguous-contract']),
    ('23', 'ds-strings-as-structures', '2.3', 'Strings as Structures', [4, 2, 0, 1, 2],
     ['cs-ds-webref', 'cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['The length question: where does a string end?',
      'The NUL sentinel: len + 1 bytes, the O(n) walk',
      'The length prefix: the O(1) read at the same byte price',
      'The sentinel trap: an embedded NUL truncates silently',
      'The two verdicts: O(1) length against a byte per string'],
     ['Census the station-name board: eight names, 9/9/8/8/8/7/10/7 bytes',
      'Price the length: strlen walks 9 probes on Ghodegoan; the prefix reads one',
      'Show the sentinel trap: a board holding NUL reads as 4 characters',
      'Walk the concat census: Fagane + Hadshi = 12 characters, 13 bytes',
      'State the two verdicts honestly with the capacity overflow at 20 slots'],
     ['ds-address-arithmetic']),
    ('2R', 'ds-unit-2-completion-review', '2.R', 'Unit 2 Completion Review', [1, 4, 2, 3, 1],
     ['cs-ds-skiena3e', 'cs-ds-csapp3e', 'cs-ds-webref', 'cs-ds-gate-s4'],
     ['The unit recited: the contract, the arithmetic, the bytes',
      'The concept map: three stations, three named edges',
      'The witnesses re-run: every pinned number walked again',
      'The craft census: the address-arithmetic GATE register',
      'The ch.3 doorstep: the coupling answers the fixed capacity'],
     ['Recite the cost table whole with the witnesses: 144, the 67-shift, 284',
      'Re-walk the grid dialects on (3,25): 168/672 against 194/776',
      'Re-run the string census: the boards, the truncation, the concat, the overflow',
      'Answer the exam-lens plates: offsets, shifts, byte counts',
      'Name the doorstep: linked lists — the coach that grows by re-coupling'],
     ['ds-arrays-contiguous-contract', 'ds-address-arithmetic', 'ds-strings-as-structures']),
]


def strip_import(src: str, seat: str, part: str) -> str:
    out = re.sub(r"^import type \{[^}]*\} from '.*types'\s*\n", '', src, flags=re.M)
    leftover = [l for l in out.splitlines() if l.strip().startswith('import ')]
    if leftover:
        raise SystemExit(f'seat {seat} part {part}: unstripped import remains: {leftover[:1]}')
    return out


def count_words(seat: str) -> int:
    out = subprocess.run(['bun', str(ROOT / 'scripts/wordcheck-ds2.ts')],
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

/** Data Structures - chapter 2 "Arrays and Strings"
 * (whole-chapter 4-of-4: CS RUN 57, 2026-12-11 — the first structure on
 * the table, under the owner directive 'pause dbms and start authoring
 * data structure book and finish it completely'). The bank-first swarm:
 * pins-ds2.txt 43 witnesses ALL GREEN before any prose; four seats
 * authored against COMMON_SPEC + seat specs on the SAME railway world
 * (the 72-berth coaches C1-C8, the 8x72 reservation grid, the
 * station-name board). Seat 2.1 prices the contiguous contract (berth 37
 * at base + 144, the 23/36 adjacency, THE INSERT TRAP: 67 shifts with
 * the 73rd refused, berth 72 at base + 284, the cost table's first
 * rows); 2.2 walks the address arithmetic (Indrayani at base + 32, the
 * 576-cell / 2,304-byte grid, the grid dialect map: berth (3,25) at 168
 * elements = 672 bytes row-major against 194 = 776 column-major, the
 * 104-byte disagreement, the 0-based/1-based same-berth, the w-trap
 * 4,608, the 1,728-cell bay stack with the 744 offset); 2.3 boards the
 * strings (the name census 9/9/8/8/8/7/10/7 bytes, the O(n) sentinel
 * walk against the O(1) prefix, the Amba truncation to 4, Fagane +
 * Hadshi 13 bytes, the 16-slot overflow at 20); 2.R recites the unit
 * (the concept map, every witness re-run, the fresh drill (5,40) at
 * 327/1,308 against 316/1,264, the ch.3 doorstep). The KaTeX
 * single-backslash class (115 escapes) caught by scan_cs57 and doubled
 * at the part source before assembly. Quiz keys pairwise distinct,
 * banked-disjoint near-permutations against the 199-tuple ledger. The
 * palette is the DLD slate scheme — the library-wide standard.
 *
 * PROVENANCE: ground = cs-ds-skiena3e + cs-ds-csapp3e (Bryant &
 * O'Hallaron, CS:APP 3e, section 3.8, the banked extract) + cs-ds-webref
 * (the row/column-major formula census and the null-terminated-vs-
 * length-prefixed trade-off, the internet register with URLs, cited) +
 * cs-ds-clrs3e + cs-ds-gate-s4 — absorbed, never reproduced. OUR OWN
 * Amba Valley Railway world replaces the books' examples throughout.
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
export const chapter2: Chapter = {{
  number: 2,
  slug: 'arrays-and-strings',
  title: 'Arrays and Strings',
  summary: 'The contiguous contract (O(1) indexing priced against the shifting cost), one- and two-dimensional arrays with the address arithmetic, the row-major and column-major census, and strings as structures (the classic null-terminated and length-prefixed designs with their trade-offs).',
  status: 'complete',
  lessons: [
  {ch_lessons}
  ],
  plannedLessons: [],
}}''')

CH.write_text(chr(10).join(out) + '\n')
print(f'ch-02.ts written: {CH.stat().st_size} bytes')
for s, w in all_words.items():
    print(f'  seat {s}: {w} words')
print('  chapter total:', sum(all_words.values()))

# ---- book.ts wiring
bt = BOOK.read_text()
if "import { chapter2 } from './ch-02'" in bt:
    print('book.ts already wired — skipping')
    sys.exit(0)
bt = "import { chapter2 } from './ch-02'\n" + bt
i = bt.find('const chapters: Chapter[] = [')
j = bt.find('{', i)
# the inline ch.2 object runs from that '{' to its matching close before number: 3
k = bt.find('number: 3,', j)
close = bt.rfind('},', j, k)
if close == -1:
    raise SystemExit('could not find the inline ch.1 object end')
bt = bt[:j] + 'chapter2,' + bt[close + 2:]
# the STATUS header comment advance
bt = bt.replace(
    " * STATUS: IN PROGRESS — ch.1 'The Organisation of Data' COMPLETE (CS RUN 56,\n *   2026-12-11, whole-chapter 4-of-4 under the owner directive 'pause dbms\n *   and start authoring data structure book and finish it completely').\n *   Chapters 2-9 planned.",
    " * STATUS: IN PROGRESS — ch.1 'The Organisation of Data' and ch.2 'Arrays and\n *   Strings' COMPLETE (CS RUN 57, 2026-12-11, whole-chapter 4-of-4 — the\n *   first structure on the table). Chapters 3-9 planned.")
# status header comment
bt = bt.replace(
    " * STATUS: PLANNED (CS full-shelf planning pass, 2026-11-15) — 9 chapters /\n * 31 planned lessons, zero written.",
    " * STATUS: IN PROGRESS — ch.1 'The Organisation of Data' COMPLETE (CS RUN 57,\n *   2026-12-11, whole-chapter 4-of-4 under the owner directive 'pause dbms\n *   and start authoring data structure book and finish it completely').\n *   Chapters 2-9 planned.")
BOOK.write_text(bt)
print('book.ts wired: chapter2 import + the chapters array + the STATUS comment advance')
print('DONE')
