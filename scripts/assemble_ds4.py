#!/usr/bin/env python3
"""assemble_ds4.py — CS RUN 59: assemble data-structures ch.4
'Stacks and Queues' from the 4-seat swarm bank (12 part files in
docs/research/ds-ch04-wip/) into src/data/library/books/computer-science/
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
WIP = ROOT / 'docs/research/ds-ch04-wip'
CH = ROOT / 'src/data/library/books/computer-science/data-structures/ch-04.ts'
BOOK = ROOT / 'src/data/library/books/computer-science/data-structures/book.ts'

SEATS = [
    ('41', 'ds-the-stack-lifo-push-pop', '4.1', 'The Stack: LIFO, PUSH and POP', [2, 4, 0, 3, 2],
     ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
     ['The one-open-end discipline: LIFO, last in first out',
      'The four verbs: push, pop, peek, isEmpty — all O(1)',
      'The top-index arithmetic: one index is the whole array state',
      'The overflow and underflow refusals priced honestly',
      'The application census: the reversal, the call stack, the bracket gate'],
     ['Walk the plate dispenser: push t1 t2 t3 t4, pop four serves t4 first',
      'Read the peek law: t4 without removing, the length unchanged',
      'Price the top-index arithmetic: 4 after four pushes, 2 after two pops',
      'Name the refusals: the 7th plate on a 6-plate dispenser, the empty pop',
      'Re-run the siding reversal: the rake M1-M4 reversed in 8 moves'],
     ['ds-the-linked-idea', 'ds-unit-3-completion-review']),
    ('42', 'ds-the-queue-family', '4.2', 'The Queue Family: FIFO, the Deque, the Priority Queue', [3, 0, 2, 1, 3],
     ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
     ['The two-ended discipline: enqueue at the rear, dequeue at the front',
      'The ring: the circular array queue and the wrap arithmetic',
      'The false-full trap: both dialects named (the sacrificed slot vs the count)',
      'The deque: four verbs, both ends live',
      'The priority queue: the ADT named, the heap deferred to ch.6'],
     ['Walk the tea-stall line: Anaya served first, Bhaskar at front, length 3',
      'Run the wrap arithmetic: (7 + 1) mod 8 = 0 — the ring never leaves its slots',
      'Read the false-full state: front = 2, rear = 1, seven riders of eight',
      'Census the deque verbs: pushFront, pushBack, popFront, popBack',
      'Price the waitlist: the O(n) scan against ch.6\u2019s O(log n) promise'],
     ['ds-the-stack-lifo-push-pop']),
    ('43', 'ds-expressions-infix-prefix-postfix', '4.3', 'Expressions: Infix, Prefix, Postfix — Stacks at Work', [0, 2, 4, 4, 1],
     ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
     ['The notation question: same numbers, different fares (104 against 64)',
      'The three forms: infix, postfix, prefix',
      'The precedence census: the tiers and the left-to-right tiebreak',
      'The shunting yard: the operator stack and the conversion walk',
      'The evaluation walk: two pops and a push per operator, one scan'],
     ['Price the two fares: (40 + 12) x 2 = 104 against 40 + 12 x 2 = 64',
      'Write the postfix forms: 40 12 + 2 x and 40 12 2 x +',
      'Walk the conversion: the closer pops the plus, the times rides to the end',
      'Evaluate the first fare: the + collapse to 52, the x collapse to 104',
      'Evaluate the second fare: the x collapse to 24, the + collapse to 64'],
     ['ds-the-queue-family']),
    ('4R', 'ds-unit-4-completion-review', '4.R', 'Unit 4 Completion Review', [2, 3, 4, 0, 4],
     ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
     ['The unit recited: the stack, the family, the expressions',
      'The concept map: three stations, three named edges',
      'The witnesses re-run: every pinned number walked again',
      'The craft census: the after-state and conversion GATE register',
      'The ch.5 doorstep: the hierarchy and the traversal census named forward'],
     ['Recite the four structures priced: array, list, stack, queue',
      'Re-walk the ring arithmetic and both full-detection dialects',
      'Re-run the fare walks: 104 and 64 with both evaluation traces',
      'Answer the exam-lens plates: after-states, ring indices, conversions',
      'Name the doorstep: trees — pre/in/post is the expression census’s cousin'],
     ['ds-the-stack-lifo-push-pop', 'ds-the-queue-family', 'ds-expressions-infix-prefix-postfix']),
]


def strip_import(src: str, seat: str, part: str) -> str:
    out = re.sub(r"^import type \{[^}]*\} from '.*types'\s*\n", '', src, flags=re.M)
    leftover = [l for l in out.splitlines() if l.strip().startswith('import ')]
    if leftover:
        raise SystemExit(f'seat {seat} part {part}: unstripped import remains: {leftover[:1]}')
    return out


def count_words(seat: str) -> int:
    out = subprocess.run(['bun', str(ROOT / 'scripts/wordcheck-ds4.ts')],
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

/** Data Structures - chapter 4 "Stacks and Queues"
 * (whole-chapter 4-of-4: CS RUN 59, 2026-12-11 — the discipline chapter,
 * under the owner directive 'pause dbms and start authoring data structure
 * book and finish it completely'). The bank-first swarm: pins-ds4.txt 46
 * witnesses ALL GREEN before any prose; four seats authored against
 * COMMON_SPEC + seat specs on the SAME railway world (the plate dispenser,
 * the platform bench ring, the waitlist, the fare expressions). Seat 4.1
 * walks the stack (the plate walk t4-first, the peek law, the top-index
 * arithmetic, the overflow/underflow refusals, the siding reversal M4-M3-
 * M2-M1 in 8 moves, the call-stack clipboard, the bracket gate); 4.2
 * walks the queue family (the tea-stall line, THE RING with the wrap
 * arithmetic (7+1) mod 8 = 0 and the false-full trap front=2 rear=1 with
 * both dialects, the deque's four verbs, the priority waitlist with the
 * O(n) scan against ch.6's O(log n) promise); 4.3 works the expressions
 * (the fares 104 and 64, the postfix forms 40 12 + 2 x and 40 12 2 x +,
 * the shunting-yard conversion, the evaluation traces 52→104 and 24→64,
 * the single-scan census); 4.R recites the unit (the concept map, every
 * witness re-run, the fresh drills (24+18)×3 = 126 and the 6-slot ring,
 * the ch.5 doorstep). Quiz keys pairwise distinct, banked-disjoint
 * near-permutations against the 207-tuple ledger. The palette is the DLD
 * slate scheme — the library-wide standard.
 *
 * PROVENANCE: ground = cs-ds-clrs3e (ch.10.1 stacks and queues, the banked
 * extract) + cs-ds-skiena3e (ch.3 the containers, the banked extract) +
 * cs-ds-gate-s4 — absorbed, never reproduced. OUR OWN Amba Valley Railway
 * world replaces the books' examples throughout.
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
export const chapter4: Chapter = {{
  number: 4,
  slug: 'stacks-and-queues',
  title: 'Stacks and Queues',
  summary: 'The last-in-first-out discipline (LIFO — push, pop, the peek) and the first-in-first-out family (FIFO — the linear queue, the circular ring, the deque, the priority queue), each priced on its honest cost table, and the application census — infix, prefix and postfix expressions converted and evaluated on a stack, function calls, parsing, and BFS’s frontier.',
  status: 'complete',
  lessons: [
  {ch_lessons}
  ],
  plannedLessons: [],
}}''')

CH.write_text(chr(10).join(out) + '\n')
print(f'ch-04.ts written: {CH.stat().st_size} bytes')
for s, w in all_words.items():
    print(f'  seat {s}: {w} words')
print('  chapter total:', sum(all_words.values()))

# ---- book.ts wiring
bt = BOOK.read_text()
if "import { chapter4 } from './ch-04'" in bt:
    print('book.ts already wired — skipping')
    sys.exit(0)
bt = "import { chapter4 } from './ch-04'\n" + bt
i = bt.find('const chapters: Chapter[] = [')
j = bt.find('{', bt.find('chapter3,', i))
# the inline ch.4 object runs from that '{' to its matching close before number: 5
k = bt.find('number: 5,', j)
close = bt.rfind('},', j, k)
if close == -1:
    raise SystemExit('could not find the inline ch.1 object end')
bt = bt[:j] + 'chapter4,' + bt[close + 2:]
# the STATUS header comment advance
bt = bt.replace(
    " * STATUS: IN PROGRESS — ch.1 'The Organisation of Data', ch.2 'Arrays and\n *   Strings' and ch.3 'Linked Lists' COMPLETE (CS RUN 58, 2026-12-11,\n *   whole-chapter 4-of-4 — the coupling answers the fixed capacity).\n *   Chapters 4-9 planned.",
    " * STATUS: IN PROGRESS — ch.1-4 COMPLETE ('The Organisation of Data',\n *   'Arrays and Strings', 'Linked Lists', 'Stacks and Queues' — CS RUN 59,\n *   2026-12-11, whole-chapter 4-of-4, the discipline chapter).\n *   Chapters 5-9 planned.")
# status header comment
bt = bt.replace(
    " * STATUS: PLANNED (CS full-shelf planning pass, 2026-11-15) — 9 chapters /\n * 31 planned lessons, zero written.",
    " * STATUS: IN PROGRESS — ch.1 'The Organisation of Data' COMPLETE (CS RUN 59,\n *   2026-12-11, whole-chapter 4-of-4 under the owner directive 'pause dbms\n *   and start authoring data structure book and finish it completely').\n *   Chapters 2-9 planned.")
BOOK.write_text(bt)
print('book.ts wired: chapter4 import + the chapters array + the STATUS comment advance')
print('DONE')
