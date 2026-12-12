#!/usr/bin/env python3
"""assemble_ds8.py — CS RUN 63: assemble data-structures ch.8
'Graphs and Sets' (the connectivity chapter) from the 5-seat
swarm bank (12 part files in docs/research/ds-ch08-wip/) into
src/data/library/books/computer-science/data-structures/ch-08.ts, and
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
WIP = ROOT / 'docs/research/ds-ch08-wip'
CH = ROOT / 'src/data/library/books/computer-science/data-structures/ch-08.ts'
BOOK = ROOT / 'src/data/library/books/computer-science/data-structures/book.ts'

SEATS = [
    ('81', 'ds-graph-idea-vocabulary', '8.1', 'The Graph Idea and Its Vocabulary', [0, 1, 0, 2, 4],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['The network arrives: the 8 stations as vertices, the 11 tracks as edges — the map IS the drawing',
      'The vocabulary census: vertex, edge, degree, adjacency, path, cycle, connected, component',
      'THE HANDSHAKE: the degree census sums to 22 = 2E — six odd stations, two even',
      'THE CYCLE WITNESS: the ring of five — the loop the tree forbids; the cycle rank E − V + 1 = 4',
      'The connectivity census: one component — 7 merging unions, 4 refused',
      'The Discrete Mathematics cross-reference: the theory owned across the shelf'],
     ['Recite the station and track census: 8 vertices, 11 edges',
      'Build the degree census from the register and sum it: 22 = 2 × 11',
      'Walk the ring of five and name the cycle rank 4',
      'Read the union ledger: 7 merges bring 8 islands to 1, 4 refused',
      'Refuse the impossible censuses: odd degree sums, five odd vertices'],
     ['ds-unit-7-completion-review']),
    ('82', 'ds-representations-matrix-list', '8.2', 'Representations: Matrix versus List', [1, 3, 0, 4, 0],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['THE MATRIX: the 8 × 8 adjacency matrix — 64 cells, 22 non-zero, 42 zero, the diagonal empty',
      'THE LIST: the adjacency list — 22 entries, the eight pinned chains, ch.3’s pointer craft riding',
      'THE SPACE PRICE: the dense V² = 64 against the sparse V + 2E = 30 — the list wins on the sparse map',
      'THE QUERIES PRICED: the edge query one cell read against the degree walk; the degree query the list’s length',
      'The choice table: the two storages priced on space and both queries'],
     ['Build the matrix cell by cell: 64 cells, 22 non-zero mirrored pairs',
      'Build the lists entry by entry: the eight pinned chains totalling 22',
      'Price the space: 64 against 30 on the sparse map, the tie on the dense counterfactual',
      'Price the edge query: one cell read against the 3-entry walk',
      'Choose the storage from the workload with the one-plate table'],
     ['ds-graph-idea-vocabulary']),
    ('83', 'ds-traversals-structure-discipline', '8.3', 'Traversals as Structure Discipline', [2, 1, 0, 0, 3],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['THE BFS: the queue’s discipline — from Ambavane the pinned order with the frontier levels 1/3/4',
      'THE DFS: the stack’s discipline — from Ambavane the pinned deepest-first order',
      'The order honesty: both walks visit all 8 — the same reachability, two disciplines',
      'Both O(V + E): every station and every track touched once',
      'The traversals as structure discipline: BFS’s frontier IS the level census, DFS’s walk IS the recursion'],
     ['Trace the BFS from Ambavane: the queue trace and the frontier levels',
      'Trace the DFS from Ambavane: the deepest-first order with the dive and the back-outs',
      'Compare the two orders on one plate: the same 8 stations, two disciplines',
      'Price both walks at O(V + E): every station and track once',
      'Read the level census off a BFS trace — the GATE register'],
     ['ds-representations-matrix-list']),
    ('84', 'ds-disjoint-sets-union-find', '8.4', 'Disjoint Sets: Union-Find', [3, 0, 2, 0, 4],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['THE FLOOD: 4 cross-zone tracks severed, 7 survive — the connectivity question named',
      'THE UNION-FIND: FIND and UNION — each station starts its own component',
      'THE CONNECTIVITY WITNESS: 6 merging unions and 1 REFUSED — the ring’s closing track',
      'THE COMPONENT CENSUS: the East pair isolated, the six-station West+North one',
      'The craft: path compression and union by rank — the inverse-Ackermann bound named honestly; the Kruskal doorstep'],
     ['Name the flood’s four severed tracks and the seven survivors',
      'Walk the union ledger: six merges and one refusal named',
      'Read the after-state: two components, the East pair isolated',
      'Walk a FIND with path compression on a concrete chain',
      'Name the Kruskal doorstep: the union-find is the MST engine — cross-referenced'],
     ['ds-traversals-structure-discipline']),
    ('8R', 'ds-unit-8-completion-review', '8.R', 'Unit 8 Completion Review', [4, 3, 0, 1, 0],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['The unit recited: 4 content seats + the review — the connectivity unit',
      'The concept map: the idea → the representation → the walk → the connectivity question',
      'The witnesses re-run: every engine-pinned number walked again',
      'The craft census: order censuses, representation arithmetic, after-state unions',
      'The cost table updated: eleven structures priced, array through graph'],
     ['Re-run the handshake census and the cycle rank',
      'Re-run the matrix and list censuses with the queries priced',
      'Re-run both walks: the BFS levels and the DFS order',
      'Re-run the flood: the union ledger and the after-state',
      'Name the ch.9 doorstep: the synthesis — the structure map with costs, the Algorithms families'],
     ['ds-graph-idea-vocabulary', 'ds-representations-matrix-list', 'ds-traversals-structure-discipline', 'ds-disjoint-sets-union-find']),
]


def strip_import(src: str, seat: str, part: str) -> str:
    out = re.sub(r"^import type \{[^}]*\} from '.*types'\s*\n", '', src, flags=re.M)
    leftover = [l for l in out.splitlines() if l.strip().startswith('import ')]
    if leftover:
        raise SystemExit(f'seat {seat} part {part}: unstripped import remains: {leftover[:1]}')
    return out


def count_words(seat: str) -> int:
    out = subprocess.run(['bun', str(ROOT / 'scripts/wordcheck-ds8.ts')],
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

/** Data Structures - chapter 8 "Graphs and Sets" (the connectivity chapter:
 * the network as a structure; whole-chapter 5-of-5: CS RUN 63, 2026-12-12,
 * under the owner directive 'pause dbms and start authoring data structure
 * book and finish it completely'). The bank-first swarm: pins-ds8.txt 42
 * witnesses ALL GREEN before any prose — OUR OWN monsoon maintenance map
 * (the 8 stations, the 11 tracks); five seats authored against COMMON_SPEC
 * + seat specs on the SAME railway world — flown through FOUR sandbox
 * recycles (the eleventh destroyed the first swarm's untracked parts; the
 * seats were re-flown and shelter-committed one by one, seat 81's last
 * third orchestrator-written). Seat 8.1 walks the idea (the vocabulary
 * census, THE HANDSHAKE 22 = 2E, the ring of five with the cycle rank 4,
 * the one-component ledger 7 merges + 4 refused); 8.2 the representations
 * (the matrix 64/22/42 against the list's 22 entries; the space price;
 * the queries priced; the choice table); 8.3 the traversals (THE BFS
 * order and frontier levels, THE DFS order, both O(V + E)); 8.4 the
 * union-find (THE FLOOD's 4 severed tracks, the 6+1 union ledger with the
 * refused ring track, the 2-component after-state, path compression and
 * union by rank, the inverse-Ackermann bound, the Kruskal doorstep); 8.R
 * the unit review. Quiz keys pairwise distinct, banked-disjoint
 * near-permutations against the 226-tuple ledger. The palette is the DLD
 * slate scheme — the library-wide standard.
 *
 * PROVENANCE: ground = cs-ds-clrs3e (ch.22.1-22.3 'Elementary Graph
 * Algorithms', the banked extract) + cs-ds-sedgewick4e (ch.1.5 union-find,
 * the banked extract) + cs-ds-gate-s4 — absorbed, never reproduced. OUR
 * OWN Amba Valley Railway world (the monsoon maintenance map) replaces
 * the books' examples throughout.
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
export const chapter8: Chapter = {{
  number: 8,
  slug: 'graphs-and-sets',
  title: 'Graphs and Sets',
  summary: 'The graph idea with its vocabulary (cross-referenced to Discrete Mathematics\u2019 theory), the representation census (adjacency matrix versus list priced on space and degree queries), depth-first and breadth-first traversals as structure discipline, and the disjoint-set/union-find structure with its near-constant craft.',
  status: 'complete',
  lessons: [
  {ch_lessons}
  ],
  plannedLessons: [],
}}''')

CH.write_text(chr(10).join(out) + '\n')
print(f'ch-08.ts written: {CH.stat().st_size} bytes')
for s, w in all_words.items():
    print(f'  seat {s}: {w} words')
print('  chapter total:', sum(all_words.values()))

# ---- book.ts wiring
bt = BOOK.read_text()
if "import { chapter8 } from './ch-08'" in bt:
    print('book.ts already wired — skipping')
    sys.exit(0)
bt = "import { chapter8 } from './ch-08'\n" + bt
i = bt.find('const chapters: Chapter[] = [')
j = bt.find('{', bt.find('chapter7,', i))
# the inline ch.8 object runs from that '{' to its matching close before number: 9
k = bt.find('number: 9,', j)
close = bt.rfind('},', j, k)
if close == -1:
    raise SystemExit('could not find the inline ch.6 object end')
bt = bt[:j] + 'chapter8,' + bt[close + 2:]
# the STATUS header comment advance
old_status = (
    " * STATUS: IN PROGRESS — ch.1-7 COMPLETE ('The Organisation of Data', 'Arrays\n"
    " *   and Strings', 'Linked Lists', 'Stacks and Queues', 'Trees', 'Heaps and\n"
    " *   Priority Queues', 'Hash Tables' — CS RUN 62, 2026-12-12, whole-chapter\n"
    " *   4-of-4, the O(1)-honest chapter: the roster found in one probe). Chapters\n"
    " *   8-9 planned. Lesson ids use the `ds-` prefix (verified unused across all\n"
    " *   existing lesson ids).")
new_status = (
    " * STATUS: IN PROGRESS — ch.1-8 COMPLETE ('The Organisation of Data', 'Arrays\n"
    " *   and Strings', 'Linked Lists', 'Stacks and Queues', 'Trees', 'Heaps and\n"
    " *   Priority Queues', 'Hash Tables', 'Graphs and Sets' — CS RUN 63, 2026-12-12,\n"
    " *   whole-chapter 5-of-5, the connectivity chapter flown through four\n"
    " *   recycles). Chapter 9 planned. Lesson ids use the `ds-` prefix (verified\n"
    " *   unused across all existing lesson ids).")
if old_status not in bt:
    raise SystemExit('the STATUS header block not found — inspect book.ts header shape')
bt = bt.replace(old_status, new_status)
BOOK.write_text(bt)
print('book.ts wired: chapter8 import + the chapters array + the STATUS comment advance')
print('DONE')
