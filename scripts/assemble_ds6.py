#!/usr/bin/env python3
"""assemble_ds6.py — CS RUN 61: assemble data-structures ch.6
'Heaps and Priority Queues' (the debt-paying chapter) from the 4-seat
swarm bank (12 part files in docs/research/ds-ch06-wip/) into
src/data/library/books/computer-science/data-structures/ch-06.ts, and
wire book.ts (import + the ch.6 entry swap + the STATUS header advance).
The assemble_ds5.py pattern: byte-pass-through of the part files,
import-stripped, concatenated a->b->c per seat; word floors checked
(7,000 engine floor per seat); quiz keys checked against the pinned
tuples."""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/ds-ch06-wip'
CH = ROOT / 'src/data/library/books/computer-science/data-structures/ch-06.ts'
BOOK = ROOT / 'src/data/library/books/computer-science/data-structures/book.ts'

SEATS = [
    ('61', 'ds-heap-property-array-encoding', '6.1', 'The Heap Property and Array Encoding', [0, 0, 1, 2, 4],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['The debt recited: ch.4’s priority waitlist scanned O(n) per serve — this chapter’s promise',
      'The monsoon waitlist census: 10 passengers with priorities, arrival order pinned',
      'THE HEAP PROPERTY (max form): every node ≥ its children — the root holds the most urgent; the min form mirrors',
      'THE ARRAY ENCODING (ch.5’s B07 kept): parent ⌊i/2⌋, children 2i and 2i + 1',
      'The leaf band ⌊n/2⌋ + 1 … n and the height law ⌊log₂ n⌋',
      'The root found in one read — O(1)'],
     ['Recite the waitlist census: 10 passengers, priorities 42/87/19/65/8/53/74/31/96/26 in arrival order',
      'Check the heap property on a drawn array, both dialects (max and min)',
      'Walk the index arithmetic: node 4’s children at 8 and 9, node 9’s parent at 4, node 5’s parent at 2',
      'Name the leaf band on the 10-list: indices 6..10 hold the five leaves',
      'Count the levels: 1 + 2 + 4 full, level 3 holds the remaining 3, left to right'],
     ['ds-unit-5-completion-review']),
    ('62', 'ds-sift-up-down-build-heap', '6.2', 'Sift Up, Sift Down, Build-Heap', [1, 0, 0, 2, 3],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['THE SIFT-UP WITNESS: Kiran 91 rides 2 swaps up — over Jayant 26, then over Bhaskar 87 — stopping under Indrayani 96',
      'THE EXTRACT-MAX WITNESS: serving Indrayani 96 moves Jayant 26 to the root and sifts 2 swaps — Kiran landing at the root',
      'THE BUILD-HEAP WITNESS: the scrambled arrival heapified bottom-up costs exactly 7 swaps',
      'The honest O(n) build bound against the naive insert’s 8',
      'The heapsort hand-off: the sorting families live in the Algorithms book'],
     ['Trace Kiran 91’s insert: 2 swaps, over Jayant 26 (11 → 5), then over Bhaskar 87 (5 → 2)',
      'Trace Indrayani 96’s serve: Jayant 26 to the root, sifts with Kiran 91 then Bhaskar 87',
      'Run the bottom-up build: i = ⌊10/2⌋ = 5 down to 1, exactly 7 swaps, landing the pinned array',
      'Price the honest build: Σ ⌈n/2^(k+1)⌉ · O(k) = O(n) against the naive 8',
      'Read a heapify trace after one operation — the GATE register'],
     ['ds-heap-property-array-encoding']),
    ('63', 'ds-priority-queue-practice', '6.3', 'The Priority Queue in Practice', [2, 0, 0, 1, 3],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['The ADT census: insert, extract-max, peek, isEmpty — and the change-priority verb',
      'THE IMPROVEMENT PROMISE KEPT: the scan 10 against the heap’s 2 swaps on Indrayani’s serve',
      'THE CHANGE-PRIORITY WITNESS: Harsh 31 re-scored 92 rides 2 swaps to index 2',
      'The scheduler and Dijkstra cross-references (cross-referenced, never duplicated)',
      'The two dialects named honestly: max form and min form — the comparison flipped'],
     ['Price the verbs: peek O(1), insert/extract O(log n) at the height ⌊log₂ 10⌋ = 3',
      'Walk Harsh’s promotion: over Divya 65 (8 → 4), then over Bhaskar 87 (4 → 2)',
      'Read the after-state register: what the array reads after one operation',
      'Name the riders: the OS ready queue and Dijkstra’s frontier',
      'Answer the O(n) vs O(log n) census: the scan 10 against the serve’s 2 swaps'],
     ['ds-sift-up-down-build-heap']),
    ('6R', 'ds-unit-6-completion-review', '6.R', 'Unit 6 Completion Review', [4, 0, 0, 1, 2],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['The unit recited: 3 content seats + the review — the debt-paying unit',
      'The concept map: the complete tree → the array encoding → the heap property → the sift discipline → the priority queue',
      'The witnesses re-run: every engine-pinned number walked again',
      'The craft census: the after-state register — the GATE S4 lens',
      'The cost table updated: every structure priced so far, the O(n) waitlist debt paid'],
     ['Re-run the arrival census and the index arithmetic at nodes 4, 5, 9',
      'Re-run the build: 7 swaps bottom-up against the naive 8',
      'Re-run Kiran’s insert and Indrayani’s serve — Kiran landing at the root',
      'Re-run Harsh’s promotion to 92',
      'Name the ch.7 doorstep: hash tables — the roster found in one probe, the birthday collision problem'],
     ['ds-heap-property-array-encoding', 'ds-sift-up-down-build-heap', 'ds-priority-queue-practice']),
]


def strip_import(src: str, seat: str, part: str) -> str:
    out = re.sub(r"^import type \{[^}]*\} from '.*types'\s*\n", '', src, flags=re.M)
    leftover = [l for l in out.splitlines() if l.strip().startswith('import ')]
    if leftover:
        raise SystemExit(f'seat {seat} part {part}: unstripped import remains: {leftover[:1]}')
    return out


def count_words(seat: str) -> int:
    out = subprocess.run(['bun', str(ROOT / 'scripts/wordcheck-ds6.ts')],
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

/** Data Structures - chapter 6 "Heaps and Priority Queues" (the debt-paying
 * chapter: ch.4's O(n) waitlist promise kept; whole-chapter 4-of-4: CS RUN
 * 61, 2026-12-12, under the owner directive 'pause dbms and start authoring
 * data structure book and finish it completely'). The bank-first swarm:
 * pins-ds6.txt 40 witnesses ALL GREEN before any prose — OUR OWN heap
 * simulator on the monsoon waitlist; four seats authored against
 * COMMON_SPEC + seat specs on the SAME railway world. Seat 6.1 walks the
 * heap property and the array encoding (the 10-passenger arrival census;
 * the parent/children arithmetic kept from ch.5's B07; the leaf band; the
 * height law); 6.2 the sift discipline (THE SIFT-UP: Kiran 91's 2 swaps;
 * THE EXTRACT-MAX: Indrayani 96 served, Jayant 26 to the root, Kiran
 * landing at the root; THE BUILD-HEAP: 7 swaps bottom-up against the naive
 * 8 — the honest O(n) bound; the heapsort hand-off to Algorithms); 6.3
 * the priority queue in practice (the ADT census with change-priority;
 * the scan-10-against-2-swaps improvement census; Harsh 31-to-92's 2-swap
 * promotion; the OS ready-queue and Dijkstra cross-references; the
 * after-state register); 6.R the unit review. Quiz keys pairwise distinct,
 * banked-disjoint near-permutations against the 218-tuple ledger — the
 * first chapter to need one-repeat keys (no free full permutations
 * remain in the banked set). The palette is the DLD slate scheme — the
 * library-wide standard.
 *
 * PROVENANCE: ground = cs-ds-clrs3e (ch.6 'Heapsort' 6.1-6.5, the banked
 * extract) + cs-ds-gate-s4 — absorbed, never reproduced. OUR OWN Amba
 * Valley Railway world (the monsoon waitlist) replaces the books'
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
export const chapter6: Chapter = {{
  number: 6,
  slug: 'heaps-and-priority-queues',
  title: 'Heaps and Priority Queues',
  summary: 'The heap property and its array encoding (the parent-child index arithmetic), insertion and extraction with their sift discipline, build-heap\\u2019s honest linear cost, heapsort cross-referenced to Algorithms, and the priority queue as the structure every scheduler and Dijkstra ride.',
  status: 'complete',
  lessons: [
  {ch_lessons}
  ],
  plannedLessons: [],
}}''')

CH.write_text(chr(10).join(out) + '\n')
print(f'ch-06.ts written: {CH.stat().st_size} bytes')
for s, w in all_words.items():
    print(f'  seat {s}: {w} words')
print('  chapter total:', sum(all_words.values()))

# ---- book.ts wiring
bt = BOOK.read_text()
if "import { chapter6 } from './ch-06'" in bt:
    print('book.ts already wired — skipping')
    sys.exit(0)
bt = "import { chapter6 } from './ch-06'\n" + bt
i = bt.find('const chapters: Chapter[] = [')
j = bt.find('{', bt.find('chapter5,', i))
# the inline ch.6 object runs from that '{' to its matching close before number: 7
k = bt.find('number: 7,', j)
close = bt.rfind('},', j, k)
if close == -1:
    raise SystemExit('could not find the inline ch.6 object end')
bt = bt[:j] + 'chapter6,' + bt[close + 2:]
# the STATUS header comment advance
old_status = (
    " * STATUS: IN PROGRESS — ch.1-5 COMPLETE ('The Organisation of Data', 'Arrays\n"
    " *   and Strings', 'Linked Lists', 'Stacks and Queues', 'Trees' — CS RUN 60,\n"
    " *   2026-12-12, whole-chapter 7-of-7, the book's biggest chapter — the stale\n"
    " *   header repaired at the ch.5 close). Chapters 6-9 planned. Lesson ids use\n"
    " *   the `ds-` prefix (verified unused across all existing lesson ids).")
new_status = (
    " * STATUS: IN PROGRESS — ch.1-6 COMPLETE ('The Organisation of Data', 'Arrays\n"
    " *   and Strings', 'Linked Lists', 'Stacks and Queues', 'Trees', 'Heaps and\n"
    " *   Priority Queues' — CS RUN 61, 2026-12-12, whole-chapter 4-of-4, the\n"
    " *   debt-paying chapter: ch.4's O(n) waitlist promise kept). Chapters 7-9\n"
    " *   planned. Lesson ids use the `ds-` prefix (verified unused across all\n"
    " *   existing lesson ids).")
if old_status not in bt:
    raise SystemExit('the STATUS header block not found — inspect book.ts header shape')
bt = bt.replace(old_status, new_status)
BOOK.write_text(bt)
print('book.ts wired: chapter6 import + the chapters array + the STATUS comment advance')
print('DONE')
