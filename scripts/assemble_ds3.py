#!/usr/bin/env python3
"""assemble_ds3.py — CS RUN 58: assemble data-structures ch.3
'Linked Lists' from the 4-seat swarm bank (12 part files in
docs/research/ds-ch03-wip/) into src/data/library/books/computer-science/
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
WIP = ROOT / 'docs/research/ds-ch03-wip'
CH = ROOT / 'src/data/library/books/computer-science/data-structures/ch-03.ts'
BOOK = ROOT / 'src/data/library/books/computer-science/data-structures/book.ts'

SEATS = [
    ('31', 'ds-the-linked-idea', '3.1', 'The Linked Idea', [0, 3, 1, 4, 3],
     ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
     ['The coupling: each coach carries its berths and one next link',
      'The insert witness: two re-couplings against the array’s 67 shifts',
      'The delete witness: one re-direction and the coach walks away',
      'The access honesty: four hops to coach 5 against the one-stride array',
      'The cost table’s second column: the coupling’s price and its purchase'],
     ['Walk the coupled rake C1 to C8 as a singly linked list with the engine as head',
      'Couple coach X between C3 and C4 in two re-directions and read the after-state',
      'Price the access: four coupling hops to coach 5, the walk the list charges',
      'Census the couplings: 8 links singly, 16 doubly, the null couplings named',
      'Price the second column: insert and delete O(1) at a known node, access O(n)'],
     ['ds-arrays-contiguous-contract', 'ds-strings-as-structures']),
    ('32', 'ds-pointer-craft', '3.2', 'The Pointer Craft: Headers, Traversals, Reversal', [4, 1, 0, 3, 3],
     ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
     ['The header node: the engine owns the first coupling, head inserts uniform',
      'The two-pointer discipline: prev and curr, never lose the head',
      'THE REVERSAL: four couplings turned around, one head re-assignment',
      'The doubly linked craft: two couplings per coach, the backward walk',
      'The circular variant: the loop service couples the van back to the engine'],
     ['Insert after the engine uniformly and never re-couple the head pointer',
      'Walk the maintenance rake reversal M1-M2-M3-M4 to M4-M3-M2-M1 hop by hop',
      'Delete with the prev.next = curr.next re-direction on the two-pointer walk',
      'Walk the doubly linked rake backward: seven hops from C8 to C1',
      'Name the circular variant with the stop-at-head termination discipline'],
     ['ds-the-linked-idea']),
    ('33', 'ds-application-census', '3.3', 'The Application Census: Polynomials and Sparse Matrices', [2, 0, 4, 1, 0],
     ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
     ['Sparse in the index: most exponents absent, most cells empty',
      'The sum walk: 6 + 3x + 6x², both lists walked once',
      'The product walk: 8 + 6x + 22x² + 15x³ + 5x⁴, nine term-products',
      'The sparse witness: 576 cells dense against 26 x 3 = 78, the 498 saved',
      'The density law: sparse wins under the one-third line (192 of 576)'],
     ['Walk the fare polynomials A and B as linked coefficient lists with the sum merge',
      'Cross-walk the product: every term of A against every term of B, the x² pile 20 + 2',
      'Price the off-season grid: 576 dense cells against 26 triples at 78',
      'Price the winter timetable: 42 cells against 9 services at 27',
      'State the choice table: the array list’s O(1) access against the linked insert'],
     ['ds-pointer-craft']),
    ('3R', 'ds-unit-3-completion-review', '3.R', 'Unit 3 Completion Review', [3, 2, 1, 0, 1],
     ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
     ['The unit recited: the coupling, the craft, the census',
      'The concept map: three stations, three named edges',
      'The witnesses re-run: every pinned number walked again',
      'The craft census: the reversal and pointer-rewiring GATE register',
      'The ch.4 doorstep: the plate dispenser and the tea-stall line return'],
     ['Recite the two-column cost table with every witness',
      'Re-walk the reversal M4-M3-M2-M1 and the fresh N1-N5 drill',
      'Re-run the polynomial walks: the sum 6 + 3x + 6x², the product 8 + 6x + 22x² + 15x³ + 5x⁴',
      'Re-run the sparse census: 576 vs 78, the line 192, the timetable 42 vs 27',
      'Name the doorstep: stacks and queues on the array ring and the linked couplings'],
     ['ds-the-linked-idea', 'ds-pointer-craft', 'ds-application-census']),
]


def strip_import(src: str, seat: str, part: str) -> str:
    out = re.sub(r"^import type \{[^}]*\} from '.*types'\s*\n", '', src, flags=re.M)
    leftover = [l for l in out.splitlines() if l.strip().startswith('import ')]
    if leftover:
        raise SystemExit(f'seat {seat} part {part}: unstripped import remains: {leftover[:1]}')
    return out


def count_words(seat: str) -> int:
    out = subprocess.run(['bun', str(ROOT / 'scripts/wordcheck-ds3.ts')],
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

/** Data Structures - chapter 3 "Linked Lists"
 * (whole-chapter 4-of-4: CS RUN 58, 2026-12-11 — the coupling answers the
 * fixed-capacity honesty, under the owner directive 'pause dbms and start
 * authoring data structure book and finish it completely'). The bank-first
 * swarm: pins-ds3.txt 44 witnesses ALL GREEN before any prose; four seats
 * authored against COMMON_SPEC + seat specs on the SAME railway world
 * (the coupled 8-coach rake, the maintenance rake, the fare polynomials,
 * the off-season grid). Seat 3.1 prices the linked idea (two re-couplings
 * against the 67-shift array, the 4-hop access honesty, the null census
 * 8=7+1 and doubly 16=14+2); 3.2 walks the pointer craft (the engine
 * header, the two-pointer discipline, THE REVERSAL M4-M3-M2-M1 with one
 * head re-assignment, the doubly backward walk, the circular loop
 * service); 3.3 censuses the applications (the sum walk 6+3x+6x², the
 * product walk 8+6x+22x²+15x³+5x⁴ with nine term-products, the sparse
 * witness 576 vs 78 — 498 saved — with the one-third line 192, the
 * timetable 42 vs 27); 3.R recites the unit (the concept map, every
 * witness re-run, the fresh drills N1-N5 reversed and the 48-cell board
 * at 15, the ch.4 doorstep). Quiz keys pairwise distinct, banked-disjoint
 * near-permutations against the 203-tuple ledger. The palette is the DLD
 * slate scheme — the library-wide standard.
 *
 * PROVENANCE: ground = cs-ds-clrs3e (ch.10.2 linked lists, the banked
 * extract) + cs-ds-skiena3e (ch.3 the contiguous-vs-linked comparison,
 * the banked extract) + cs-ds-gate-s4 — absorbed, never reproduced. OUR
 * OWN Amba Valley Railway world replaces the books' examples throughout.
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
export const chapter3: Chapter = {{
  number: 3,
  slug: 'linked-lists',
  title: 'Linked Lists',
  summary: 'The linked idea versus the array contract (insertion at the price of access), singly and doubly linked lists with their pointer craft (the header node, the traversal discipline, the reversal), and the application census — polynomial arithmetic and sparse matrices as the classic pair.',
  status: 'complete',
  lessons: [
  {ch_lessons}
  ],
  plannedLessons: [],
}}''')

CH.write_text(chr(10).join(out) + '\n')
print(f'ch-03.ts written: {CH.stat().st_size} bytes')
for s, w in all_words.items():
    print(f'  seat {s}: {w} words')
print('  chapter total:', sum(all_words.values()))

# ---- book.ts wiring
bt = BOOK.read_text()
if "import { chapter3 } from './ch-03'" in bt:
    print('book.ts already wired — skipping')
    sys.exit(0)
bt = "import { chapter3 } from './ch-03'\n" + bt
i = bt.find('const chapters: Chapter[] = [')
j = bt.find('{', bt.find('chapter2,', i))
# the inline ch.3 object runs from that '{' to its matching close before number: 4
k = bt.find('number: 4,', j)
close = bt.rfind('},', j, k)
if close == -1:
    raise SystemExit('could not find the inline ch.1 object end')
bt = bt[:j] + 'chapter3,' + bt[close + 2:]
# the STATUS header comment advance
bt = bt.replace(
    " * STATUS: IN PROGRESS — ch.1 'The Organisation of Data' COMPLETE (CS RUN 56,\n *   2026-12-11, whole-chapter 4-of-4 under the owner directive 'pause dbms\n *   and start authoring data structure book and finish it completely').\n *   Chapters 2-9 planned.",
    " * STATUS: IN PROGRESS — ch.1 'The Organisation of Data' and ch.2 'Arrays and\n *   Strings' COMPLETE (CS RUN 58, 2026-12-11, whole-chapter 4-of-4 — the\n *   first structure on the table). Chapters 3-9 planned.")
# status header comment
bt = bt.replace(
    " * STATUS: PLANNED (CS full-shelf planning pass, 2026-11-15) — 9 chapters /\n * 31 planned lessons, zero written.",
    " * STATUS: IN PROGRESS — ch.1 'The Organisation of Data' COMPLETE (CS RUN 58,\n *   2026-12-11, whole-chapter 4-of-4 under the owner directive 'pause dbms\n *   and start authoring data structure book and finish it completely').\n *   Chapters 2-9 planned.")
BOOK.write_text(bt)
print('book.ts wired: chapter3 import + the chapters array + the STATUS comment advance')
print('DONE')
