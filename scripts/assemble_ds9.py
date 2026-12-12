#!/usr/bin/env python3
"""assemble_ds9.py — CS RUN 64: assemble data-structures ch.9
'The Synthesis and the Doorstep' (the book's closing chapter) from the 4-seat
swarm bank (12 part files in docs/research/ds-ch09-wip/) into
src/data/library/books/computer-science/data-structures/ch-09.ts, and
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
WIP = ROOT / 'docs/research/ds-ch09-wip'
CH = ROOT / 'src/data/library/books/computer-science/data-structures/ch-09.ts'
BOOK = ROOT / 'src/data/library/books/computer-science/data-structures/book.ts'

SEATS = [
    ('91', 'ds-structure-map-costs', '9.1', 'The Structure Map with Costs', [0, 0, 1, 3, 2],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['THE COST PLATE: every structure re-priced with its own shipped witnesses',
      'THE TWO PRICES named honestly: the array buys its berth with the ripple, the list buys its insert with the walk',
      'THE CHOICE TABLE: given the workload, name the structure — the nine-row census',
      'The growth census: the logarithm as the book\u2019s second most-purchased price',
      'The synthesis law: every number a shipped witness — the book priced on one plate'],
     ['Re-price the array: the O(1) berth at base + 144, the 67-shift ripple',
      'Re-price the list: the O(1) head insert, the 4-hop access',
      'Re-price the BST: the spine 14 against the median-first 3, Kiran 11 vs 4',
      'Re-price the heap and the hash: the 2-swap serve, the one-probe promise',
      'Read the choice table: the workload names the structure'],
     ['ds-unit-8-completion-review']),
    ('92', 'ds-craft-census', '9.2', 'The Craft Census', [1, 0, 3, 2, 0],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['THE TRACE FAMILIES re-censed by family with their chapter of origin',
      'THE FRESH DRILLS LAW: the census names the family, the exercises drilled it',
      'THE WEEK PLAN: the four-week revision ladder',
      'The university-implementation register named alongside the GATE traces',
      'The two registers as one census: the multiple-choice face and the laboratory face'],
     ['Census the founding crafts: the search walk, the address arithmetic, the pointer walks, the ring',
      'Census the branching crafts: the traversals, the BST walks, the rotations, the heapify traces',
      'Census the later crafts: the hash censuses, the probe ledgers, the BFS/DFS orders, the union ledger',
      'Walk the four-week revision ladder',
      'Read the two registers: the GATE traces and the implementation sets'],
     ['ds-structure-map-costs']),
    ('93', 'ds-the-doorstep-algorithms', '9.3', 'The Doorstep: Algorithms Rides the Structures', [2, 0, 0, 1, 4],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['THE DOORSTEP NAMED: heapsort, the array sorts, Dijkstra\u2019s frontier, Kruskal\u2019s refusal, the red-black cousin — cross-referenced, never duplicated',
      'The cross-shelf hand-offs re-cited: Discrete Mathematics, DBMS, Operating Systems, CS:APP',
      'THE ENGINEERING CENSUS: the nine-chapter arc recited as one sentence',
      'The quietest exam family: which structure does algorithm X ride?',
      'The book\u2019s close: the doorstep stands open — Algorithms rides these structures'],
     ['Name the riders: what each structure lends its family in the Algorithms book',
      'Walk the four cross-shelf doors: the graph theory, the B+ on disk, the scheduler, the machine\u2019s memory',
      'Recite the arc: organisation through the doorstep',
      'Answer the door-step family: the rider of each named algorithm',
      'Close the book: the doorstep stands open'],
     ['ds-craft-census']),
    ('9R', 'ds-unit-9-completion-review', '9.R', 'Unit 9 Completion Review', [4, 0, 0, 1, 3],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['The unit recited: 3 + 1 = 4 — the book\u2019s closing chapter',
      'THE CONCEPT MAP OF THE WHOLE BOOK: nine stations, eight named edges',
      'THE BOOK CENSUS re-run: every flagship witness from the 9-probe walk to the union ledger',
      'THE CRAFT CENSUS at book scale and THE CLOSE: the status flips to complete',
      'The final review census: twelve families, the whole arc, the doorstep handed over'],
     ['Re-run the whole book\u2019s flagship witnesses on the synthesis plate',
      'Walk the whole-book concept map: nine stations, eight edges',
      'Census the twelve trace families by chapter',
      'Name the riders and the cross-shelf doors one last time',
      'Close the book: the doorstep stands open — Algorithms rides these structures'],
     ['ds-structure-map-costs', 'ds-craft-census', 'ds-the-doorstep-algorithms']),
]


def strip_import(src: str, seat: str, part: str) -> str:
    out = re.sub(r"^import type \{[^}]*\} from '.*types'\s*\n", '', src, flags=re.M)
    leftover = [l for l in out.splitlines() if l.strip().startswith('import ')]
    if leftover:
        raise SystemExit(f'seat {seat} part {part}: unstripped import remains: {leftover[:1]}')
    return out


def count_words(seat: str) -> int:
    out = subprocess.run(['bun', str(ROOT / 'scripts/wordcheck-ds9.ts')],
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

/** Data Structures - chapter 9 "The Synthesis and the Doorstep" (the book's
 * closing chapter; whole-chapter 4-of-4: CS RUN 64, 2026-12-12, under the
 * owner directive 'pause dbms and start authoring data structure book and
 * finish it completely' — THE BOOK CLOSES). The bank-first swarm:
 * pins-ds9.txt 28 witnesses ALL GREEN before any prose — the synthesis
 * law: every number this chapter prints is a number an earlier chapter
 * already pinned. Seat 9.1 walks the structure map (THE COST PLATE with
 * every shipped witness re-priced — the array's base + 144 and the 67
 * shifts, the list's 4-hop walk, the ring's (7+1) mod 8 = 0, the fares
 * 104/64, the spine 14 against the median-first 3 with Kiran 11-vs-4, the
 * AVL height-4 build under the 1.44 bound, the heap's 2-swap serve, the
 * 49,752-slot waste, the ledgers 2.0/1.53, the handshake 22 = 2E; THE TWO
 * PRICES; THE CHOICE TABLE; the growth census); 9.2 the craft census (the
 * twelve trace families re-censed with their chapter origins, the fresh
 * drills law, the four-week plan, the two registers); 9.3 the doorstep
 * (heapsort, Dijkstra's frontier, Kruskal's refusal, the red-black cousin
 * — cross-referenced, never duplicated; the four cross-shelf doors; the
 * engineering census as the one-sentence arc); 9.R the unit review — THE
 * BOOK'S FINAL LESSON (the whole-book concept map, every flagship witness
 * re-run, THE CLOSE). Quiz keys pairwise distinct, banked-disjoint
 * near-permutations against the 231-tuple ledger. The palette is the DLD
 * slate scheme — the library-wide standard.
 *
 * PROVENANCE: ground = cs-ds-clrs3e + cs-ds-gate-s4 — absorbed, never
 * reproduced; every number a shipped chapter's own pinned witness. OUR OWN
 * Amba Valley Railway world rides the census one last time.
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
export const chapter9: Chapter = {{
  number: 9,
  slug: 'the-synthesis-and-the-doorstep',
  title: 'The Synthesis and the Doorstep',
  summary: 'The structure map (one page from array to union-find with the costs beside), the craft census (tracing questions at gate-exam level — infix-to-postfix conversions, rotations, probing, searching and sorting traced on the structures), and the doorstep — Algorithms rides these structures into its families, and Database Management Systems grows them onto disk.',
  status: 'complete',
  lessons: [
  {ch_lessons}
  ],
  plannedLessons: [],
}}''')

CH.write_text(chr(10).join(out) + '\n')
print(f'ch-09.ts written: {CH.stat().st_size} bytes')
for s, w in all_words.items():
    print(f'  seat {s}: {w} words')
print('  chapter total:', sum(all_words.values()))

# ---- book.ts wiring
bt = BOOK.read_text()
if "import { chapter9 } from './ch-09'" in bt:
    print('book.ts already wired — skipping')
    sys.exit(0)
bt = "import { chapter9 } from './ch-09'\n" + bt
i = bt.find('const chapters: Chapter[] = [')
j = bt.find('{', bt.find('chapter8,', i))
# the inline ch.9 object runs from that '{' to its matching close before the closing ]
k = bt.find('\n]', j)
close = bt.rfind('},', j, k)
if close == -1:
    raise SystemExit('could not find the inline ch.6 object end')
bt = bt[:j] + 'chapter9,' + bt[close + 2:]
# THE BOOK CLOSE: the status flips to complete
bt = bt.replace("  status: 'in-progress',", "  status: 'complete',", 1)
# the STATUS header comment advance
old_status = (
    " * STATUS: IN PROGRESS — ch.1-8 COMPLETE ('The Organisation of Data', 'Arrays\n"
    " *   and Strings', 'Linked Lists', 'Stacks and Queues', 'Trees', 'Heaps and\n"
    " *   Priority Queues', 'Hash Tables', 'Graphs and Sets' — CS RUN 63, 2026-12-12,\n"
    " *   whole-chapter 5-of-5, the connectivity chapter flown through four\n"
    " *   recycles). Chapter 9 planned. Lesson ids use the `ds-` prefix (verified\n"
    " *   unused across all existing lesson ids).")
new_status = (
    " * STATUS: COMPLETE — all 9 chapters, 40 lessons ('The Organisation of Data'\n"
    " *   through 'The Synthesis and the Doorstep' — CS RUN 64, 2026-12-12, the\n"
    " *   book closed under the owner directive 'pause dbms and start authoring\n"
    " *   data structure book and finish it completely'). Lesson ids use the `ds-`\n"
    " *   prefix (verified unused across all existing lesson ids).")
if old_status not in bt:
    raise SystemExit('the STATUS header block not found — inspect book.ts header shape')
bt = bt.replace(old_status, new_status)
BOOK.write_text(bt)
print('book.ts wired: chapter9 import + the chapters array + the STATUS comment advance')
print('DONE')
