#!/usr/bin/env python3
"""assemble_ds5.py — CS RUN 60: assemble data-structures ch.5
'Trees' (THE SEVEN-SEAT CHAPTER — the book's biggest) from the 7-seat
swarm bank (21 part files in docs/research/ds-ch05-wip/) into
src/data/library/books/computer-science/data-structures/ch-05.ts, and
wire book.ts (import + the ch.5 entry swap + the STATUS header advance —
this run also repairs the header that had been stale since RUN 57).
The assemble_ds4.py pattern: byte-pass-through of the part files,
import-stripped, concatenated a->b->c per seat; word floors checked
(7,000 engine floor per seat); quiz keys checked against the pinned
tuples."""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/ds-ch05-wip'
CH = ROOT / 'src/data/library/books/computer-science/data-structures/ch-05.ts'
BOOK = ROOT / 'src/data/library/books/computer-science/data-structures/book.ts'

SEATS = [
    ('51', 'ds-tree-idea-traversal-census', '5.1', 'The Tree Idea and the Traversal Census', [0, 0, 2, 4, 3],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['The branching idea: a node may own many children — the hierarchy arrives',
      'The tree law: n nodes carry exactly n − 1 edges (one parent each, no cycles)',
      'The vocabulary census: root, parent, child, leaf, sibling, depth, height',
      'The three general-tree traversals: preorder, postorder, level order',
      'The recursive census: a tree is a node and zero or more subtrees',
      'The inorder honesty: the inorder walk is a binary-tree census (5.2’s arrival)'],
     ['Recite the zone census: 1 HQ, 3 zones, 8 stations = 12 nodes, 11 edges',
      'Walk the preorder: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi',
      'Walk the postorder: stations first, zones after their children, HQ last',
      'Walk the level order breadth first on chapter 4’s queue ring',
      'Read height and depth off the zone tree: height 2, the stations at depth 2'],
     ['ds-unit-4-completion-review']),
    ('52', 'ds-binary-trees-properties', '5.2', 'Binary Trees and Their Properties', [0, 3, 1, 4, 1],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['The binary constraint: at most two named children, left and right',
      'The level census: level i holds at most 2ⁱ nodes (1/2/4/8)',
      'The perfect tree: height 3 holds 2⁴ − 1 = 15 nodes (1+2+4+8)',
      'The height law: n nodes force height at least ⌈log₂(n+1)⌉ − 1',
      'The full/complete census: the complete tree’s shape is the array representation’s',
      'The skew witness: a chain of n nodes has height n − 1 — the linked list in disguise'],
     ['Count the levels: 1/2/4/8 at levels 0-3',
      'Seat the roster: the perfect 15-node tree = 1+2+4+8',
      'Apply the height law: 15 nodes force height 3; the 8 stations force 3',
      'Map the array representation: parent ⌊i/2⌋, children 2i and 2i+1 (node 4 to 8 and 9)',
      'Walk pre/in/post on a binary tree: the same recursion, the visit moved'],
     ['ds-tree-idea-traversal-census']),
    ('53', 'ds-bst-search-as-structure', '5.3', 'BST: Search Organised as Structure', [1, 2, 0, 2, 3],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['The BST law: left < node < right, recursively — ch.1’s binary search standing upright',
      'The degenerate witness: sorted insertion builds a right spine (height 14, Kiran at 11 hops)',
      'The balanced witness: median-first insertion builds height 3 (Kiran at 4 hops)',
      'The search path: too small / too large / found, hop by hop',
      'The inorder law: both trees’ inorder = the identical sorted roster',
      'The delete census: leaf detach, one-child splice, two-children successor swap'],
     ['Trace the degenerate build: the 15 sorted PNRs build the height-14 spine',
      'Trace the median-first build: 45264, 42640, 47828, … height 3',
      'Walk the search: Kiran 47187 through 45264 → 47828 → 46546 → found',
      'Walk the absent case: 46000 to 45905’s null right link, 4 probes',
      'Run the delete census: Harsh 45264’s cancellation swaps in Indrayani 45905'],
     ['ds-binary-trees-properties']),
    ('54', 'ds-avl-balance-problem', '5.4', 'The Balance Problem: AVL', [2, 3, 0, 0, 1],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['The balance problem: the degenerate spine is the linked list',
      'The balance factor census: height(left) − height(right), legal −1/0/+1',
      'The rotation witness: 41207 → 43952 → 46546 and the RR left rotation',
      'The four cases: LL, RR, LR, RL — read from the two steps of imbalance',
      'The AVL law: |BF| ≤ 1 at every node, height within 1.44·log₂(n+2)',
      'The red-black hand-off: the exam’s other balanced tree lives in Algorithms'],
     ['Read the BF census at every node of a drawn tree',
      'Run the RR rotation: 43952 promoted, height 1, every BF 0',
      'Identify the four cases from the node → child → grandchild directions',
      'Price the AVL build: the sorted 15-key spine keeps height 4 (against the spine’s 14)',
      'Price every rotation O(1): pointer re-directions, no data moves'],
     ['ds-bst-search-as-structure']),
    ('55', 'ds-threaded-binary-tree', '5.5', 'The Threaded Binary Tree, Named', [3, 2, 4, 3, 1],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['The null-link census: a binary tree with n nodes carries n + 1 null links',
      'The thread idea: null right → inorder successor, null left → predecessor',
      'The stackless walk: the inorder traversal rides the threads, no stack, no recursion',
      'The tag census: child-or-thread per link, 2 bits per node',
      'The representation cost named honestly: memory against the recursion’s walk cost'],
     ['Count the nulls on the balanced 15-node tree: 16 = 15 + 1',
      'Convert the 16 nulls to 16 threads',
      'Walk the threaded inorder hop by hop: the successor always one hop away',
      'Read the tags: which links are children, which are threads',
      'Identify threaded trees on the exam register: where each thread points'],
     ['ds-avl-balance-problem']),
    ('56', 'ds-external-balance-b-trees', '5.6', 'External Balance: B, B+ and B* Trees', [4, 2, 3, 1, 1],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['The disk demand: disk reads blocks, the tree must fan out (the 3-probe archive)',
      'The B-tree census: degree t, t−1..2t−1 keys, t..2t children per node',
      'The height law: height at most ⌈logₜ((n+1)/2)⌉',
      'The B+ variant: all data in the linked leaves, pure-index internals',
      'The B* variant: nodes at least 2/3 full — shallower trees',
      'The DBMS hand-off: B+ trees as indexes are the DBMS book’s subject'],
     ['Price the binary tree on disk: 1,000,000 bookings ≈ 20 reads',
      'Price the 100-way B-tree: height 3 (100³ = 1,000,000)',
      'Run the t-census: t = 2 is the 2-3-4 tree (1-3 keys, 2-4 children)',
      'Walk the between-dates query along the B+ leaf chain once',
      'Do the order/height arithmetic the GATE register demands'],
     ['ds-threaded-binary-tree']),
    ('5R', 'ds-unit-5-completion-review', '5.R', 'Unit 5 Completion Review', [4, 4, 1, 0, 3],
     ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
     ['The unit recited: six content seats + the review, the book’s biggest chapter',
      'The concept map: idea → binary census → BST → AVL → threads → disk',
      'The witnesses re-run: every engine-pinned number walked again',
      'The craft census: traversal traces, BST walks, rotation identification, B-tree arithmetic',
      'The cost table: every structure priced so far'],
     ['Re-run the zone tree’s three traversals',
      'Re-run the height laws: the perfect 15 and the 8 stations at 3',
      'Re-run the two BST builds: Kiran at 11 hops against 4',
      'Re-run the RR rotation and the null census 16 = 15 + 1',
      'Re-run the 3-probe archive and the t-census',
      'Name the ch.6 doorstep: heaps — the waitlist’s O(n) scan improved to O(log n)'],
     ['ds-tree-idea-traversal-census', 'ds-binary-trees-properties', 'ds-bst-search-as-structure',
      'ds-avl-balance-problem', 'ds-threaded-binary-tree', 'ds-external-balance-b-trees']),
]


def strip_import(src: str, seat: str, part: str) -> str:
    out = re.sub(r"^import type \{[^}]*\} from '.*types'\s*\n", '', src, flags=re.M)
    leftover = [l for l in out.splitlines() if l.strip().startswith('import ')]
    if leftover:
        raise SystemExit(f'seat {seat} part {part}: unstripped import remains: {leftover[:1]}')
    return out


def count_words(seat: str) -> int:
    out = subprocess.run(['bun', str(ROOT / 'scripts/wordcheck-ds5.ts')],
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

/** Data Structures - chapter 5 "Trees" (THE SEVEN-SEAT CHAPTER — the book's
 * biggest; whole-chapter 7-of-7: CS RUN 60, 2026-12-12, under the owner
 * directive 'pause dbms and start authoring data structure book and finish
 * it completely'). The bank-first swarm: pins-ds5.txt 69 witnesses ALL
 * GREEN before any prose; seven seats authored against COMMON_SPEC + seat
 * specs on the SAME railway world (the zone hierarchy, the 15-PNR roster
 * BSTs, the AVL rotations, the reservation archive). Seat 5.1 walks the
 * tree idea (the zone tree 12 nodes / 11 edges — the tree law n-1; the
 * three traversals pinned exact; the recursive census); 5.2 the binary
 * census (the perfect 15 = 1+2+4+8; the height law with the 8 stations at
 * 3; the array representation parent ⌊i/2⌋ children 2i/2i+1; the skew
 * witness); 5.3 the BST (THE DEGENERATE WITNESS: the 15 sorted PNRs build
 * a right spine of height 14 with Kiran at 11 hops; THE BALANCED WITNESS:
 * median-first height 3 with Kiran at 4; the search paths found and
 * absent; the inorder law; the delete census with the successor swap);
 * 5.4 the AVL balance (the RR rotation 41207-43952-46546; the four cases;
 * the 1.44·log2(n+2) bound; the sorted 15-key spine kept at height 4);
 * 5.5 the threaded variant (the null census 16 = 15+1; the threads; the
 * stackless walk; the tag census); 5.6 the external B-family (the 3-probe
 * archive 100-cubed = 1,000,000; the t-census; the B+/B* variants; the
 * DBMS hand-off); 5.R the unit review. Quiz keys pairwise distinct,
 * banked-disjoint near-permutations against the 211-tuple ledger. The
 * palette is the DLD slate scheme — the library-wide standard.
 *
 * PROVENANCE: ground = cs-ds-clrs3e (ch.10.4 rooted trees + ch.12 binary
 * search trees, the banked extracts) + cs-ds-gate-s4 — absorbed, never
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
export const chapter5: Chapter = {{
  number: 5,
  slug: 'trees',
  title: 'Trees',
  summary: 'The tree idea and its vocabulary (root, height, depth, the traversal census pre/in/post/level), binary trees and their properties (the threaded variant named — threads replacing null pointers for predecessor/successor walks), the binary search tree — search organised as structure with the deletion craft, the balance problem that AVL answers (red-black hands off to Algorithms), and the external balance the disk demands — B, B+ and B* trees (Database Management Systems grows them onto disk).',
  status: 'complete',
  lessons: [
  {ch_lessons}
  ],
  plannedLessons: [],
}}''')

CH.write_text(chr(10).join(out) + '\n')
print(f'ch-05.ts written: {CH.stat().st_size} bytes')
for s, w in all_words.items():
    print(f'  seat {s}: {w} words')
print('  chapter total:', sum(all_words.values()))

# ---- book.ts wiring
bt = BOOK.read_text()
if "import { chapter5 } from './ch-05'" in bt:
    print('book.ts already wired — skipping')
    sys.exit(0)
bt = "import { chapter5 } from './ch-05'\n" + bt
i = bt.find('const chapters: Chapter[] = [')
j = bt.find('{', bt.find('chapter4,', i))
# the inline ch.5 object runs from that '{' to its matching close before number: 6
k = bt.find('number: 6,', j)
close = bt.rfind('},', j, k)
if close == -1:
    raise SystemExit('could not find the inline ch.5 object end')
bt = bt[:j] + 'chapter5,' + bt[close + 2:]
# the STATUS header comment advance (also repairing the RUN-57-era stale text)
old_status = (
    " * STATUS: IN PROGRESS — ch.1 'The Organisation of Data' and ch.2 'Arrays and\n"
    " *   Strings' COMPLETE (CS RUN 57, 2026-12-11, whole-chapter 4-of-4 — the\n"
    " *   first structure on the table). Chapters 3-9 planned. Lesson ids use\n"
    " *   the `ds-` prefix (verified unused across all existing lesson ids).")
new_status = (
    " * STATUS: IN PROGRESS — ch.1-5 COMPLETE ('The Organisation of Data', 'Arrays\n"
    " *   and Strings', 'Linked Lists', 'Stacks and Queues', 'Trees' — CS RUN 60,\n"
    " *   2026-12-12, whole-chapter 7-of-7, the book's biggest chapter — the stale\n"
    " *   header repaired at the ch.5 close). Chapters 6-9 planned. Lesson ids use\n"
    " *   the `ds-` prefix (verified unused across all existing lesson ids).")
if old_status not in bt:
    raise SystemExit('the STATUS header block not found — inspect book.ts header shape')
bt = bt.replace(old_status, new_status)
BOOK.write_text(bt)
print('book.ts wired: chapter5 import + the chapters array + the STATUS comment advance (stale header repaired)')
print('DONE')
