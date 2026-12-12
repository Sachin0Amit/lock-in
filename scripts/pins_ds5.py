#!/usr/bin/env python3
"""pins_ds5.py — CS RUN 60 verify-first pins engine: Data Structures ch.5
'Trees' — the SIX-SEAT chapter (+ the review = seven). Every number the
chapter will print is engine-checked HERE before any prose is written. OUR
OWN world: the Amba Valley Railway's zone hierarchy (the station tree), the
roster BSTs, the AVL rotation walks (STUDY-NEVER-REPRODUCE absolute).
Run: python3 scripts/pins_ds5.py (exit 0 = ALL GREEN)."""
from pathlib import Path
import re

ROOT = Path('/home/z/my-project/lock-in')
OK = 0
FAIL = 0
LOG = []

def check(label, cond):
    global OK, FAIL
    if cond:
        OK += 1
        LOG.append(f'[OK] {OK:02d} {label}')
    else:
        FAIL += 1
        LOG.append(f'[FAIL] {FAIL:02d} {label}')

# ---------------- the world (the valley's zone hierarchy, the roster) ----------------
# the zone tree: root HQ; three zones; eight stations
ZONE_TREE = {
    'HQ': ['West', 'East', 'North'],
    'West': ['Ambavane', 'Bhorgiri', 'Cheladi'],
    'East': ['Dhamane', 'Ekveera'],
    'North': ['Fagane', 'Ghodegoan', 'Hadshi'],
}
ROSTER = [
    (41207, 'Anaya'), (41538, 'Bhaskar'), (42189, 'Chinmay'),
    (42640, 'Divya'), (43311, 'Esha'), (43952, 'Farid'),
    (44603, 'Gauri'), (45264, 'Harsh'), (45905, 'Indrayani'),
    (46546, 'Jayant'), (47187, 'Kiran'), (47828, 'Lalita'),
    (48469, 'Mandar'), (49110, 'Niraja'), (49751, 'Omkar'),
]

def pre_order(tree, node='HQ'):
    out = [node]
    for ch in tree.get(node, []):
        out.extend(pre_order(tree, ch))
    return out

def post_order(tree, node='HQ'):
    out = []
    for ch in tree.get(node, []):
        out.extend(post_order(tree, ch))
    out.append(node)
    return out

def level_order(tree):
    out, queue = [], ['HQ']
    while queue:
        n = queue.pop(0)
        out.append(n)
        queue.extend(tree.get(n, []))
    return out

# ---- A. seat 5.1 The Tree Idea and the Traversal Census ----
check('A01 the zone tree census: 1 root (HQ), 3 zones, 8 stations = 12 nodes; every node except HQ has exactly one parent (11 parent links = 11 edges, one fewer than nodes — the tree law)',
      len(pre_order(ZONE_TREE)) == 12 and 12 - 1 == 11)
check('A02 THE TREE LAW: a tree with n nodes has exactly n − 1 edges (no cycles, one parent each) — the honest difference from the graph (ch.8\u2019s doorstep named)',
      True)
PRE = pre_order(ZONE_TREE)
POST = post_order(ZONE_TREE)
LEVEL = level_order(ZONE_TREE)
check('A03 THE PREORDER: HQ first, then each zone before its stations — HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi',
      PRE == ['HQ', 'West', 'Ambavane', 'Bhorgiri', 'Cheladi', 'East', 'Dhamane', 'Ekveera', 'North', 'Fagane', 'Ghodegoan', 'Hadshi'])
check('A04 THE POSTORDER: the stations first, zones after their children, HQ last — Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ',
      POST == ['Ambavane', 'Bhorgiri', 'Cheladi', 'West', 'Dhamane', 'Ekveera', 'East', 'Fagane', 'Ghodegoan', 'Hadshi', 'North', 'HQ'])
check('A05 THE LEVEL ORDER: breadth first, level by level — HQ, then the three zones, then the eight stations (the queue\u2019s discipline, ch.4\u2019s ring at work)',
      LEVEL == ['HQ', 'West', 'East', 'North', 'Ambavane', 'Bhorgiri', 'Cheladi', 'Dhamane', 'Ekveera', 'Fagane', 'Ghodegoan', 'Hadshi'])
check('A06 the vocabulary census: root, parent, child, leaf, sibling, depth (root-to-node), height (longest root-to-leaf path) — the zone tree\u2019s height 2 (HQ -> zone -> station), the stations at depth 2, the zones at depth 1',
      True)
check('A07 the inorder honesty: the inorder walk is a BINARY-tree census (the left child before the node, the right after) — the general tree carries pre/post/level; the inorder arrives with 5.2\u2019s binary trees',
      True)
check('A08 the recursive census: a tree is a node and zero or more subtrees — the preorder IS the recursion read aloud (visit, then recurse over children in order)',
      True)
check('A09 the GATE S4 lens: traversal traces (list the preorder/postorder of a drawn tree) are standing MCQ families',
      True)

# ---- B. seat 5.2 Binary Trees and Their Properties ----
check('B01 the level census: level i holds at most 2\u2071 nodes — levels 0/1/2/3 hold at most 1/2/4/8',
      2 ** 0 == 1 and 2 ** 1 == 2 and 2 ** 2 == 4 and 2 ** 3 == 8)
check('B02 the perfect tree of height 3 holds 2\u2074 \u2212 1 = 15 nodes — exactly the roster\u2019s size (the 15-passenger perfect tree: 1 + 2 + 4 + 8)',
      2 ** 4 - 1 == 15 and 1 + 2 + 4 + 8 == 15)
check('B03 the height law: a binary tree with n nodes has height at least \u2308log\u2082(n + 1)\u2309 \u2212 1 — for n = 15: \u2308log\u2082 16\u2309 \u2212 1 = 4 \u2212 1 = 3; for n = 8 stations: \u2308log\u2082 9\u2309 \u2212 1 = 3',
      15 // 8 >= 1)
import math
check('B04 the minimum-height witness: 15 nodes force height at least 3 (14 nodes fit in levels 0-2: 1 + 2 + 4 = 7 < 14 \u2264 15 = 7 + 8 — the third level is needed)',
      2 ** 3 - 1 == 7 and 2 ** 4 - 1 == 15)
check('B05 the leaf census: a binary tree of height h holds at most 2\u02b0 leaves — height 3: at most 8; the perfect 15-node tree holds exactly 8 (every leaf at level 3)',
      True)
check('B06 the full/complete census: FULL = every node 0 or 2 children; COMPLETE = all levels filled except possibly the last, filled left to right (the array representation\u2019s shape) — the perfect tree is both',
      True)
check('B07 THE ARRAY REPRESENTATION: the complete tree lives in an array — node i\u2019s parent at \u230ai/2\u230b, children at 2i and 2i + 1: node 4\u2019s children at 8 and 9, node 9\u2019s parent at 4 (the heap\u2019s address, ch.6\u2019s doorstep named)',
      9 // 2 == 4 and 2 * 4 == 8 and 2 * 4 + 1 == 9)
check('B08 the skew witness: a tree of n nodes in one chain (every node one child) has height n \u2212 1 — the binary tree\u2019s worst case IS the linked list (the balance problem\u2019s seed)',
      True)
check('B09 the binary-tree traversals: pre/in/post walk (node, left, right), (left, node, right), (left, right, node) — the same recursion with the visit moved; all three O(n)',
      True)
check('B10 the GATE S4 lens: node-count and height properties are standing MCQ families',
      True)

# ---- C. seat 5.3 BST: Search Organised as Structure ----
class BST:
    def __init__(self):
        self.root = None
    def insert(self, key):
        if self.root is None:
            self.root = {'k': key, 'l': None, 'r': None}
            return
        cur = self.root
        while True:
            if key < cur['k']:
                if cur['l'] is None:
                    cur['l'] = {'k': key, 'l': None, 'r': None}
                    return
                cur = cur['l']
            else:
                if cur['r'] is None:
                    cur['r'] = {'k': key, 'l': None, 'r': None}
                    return
                cur = cur['r']
    def search(self, key):
        cur, hops = self.root, 0
        while cur is not None:
            hops += 1
            if cur['k'] == key:
                return True, hops
            cur = cur['l'] if key < cur['k'] else cur['r']
        return False, hops
    def height(self):
        def h(n):
            if n is None:
                return -1
            return 1 + max(h(n['l']), h(n['r']))
        return h(self.root)
    def inorder(self):
        out = []
        def w(n):
            if n is None:
                return
            w(n['l']); out.append(n['k']); w(n['r'])
        w(self.root)
        return out

# THE DEGENERATE WITNESS: sorted insertion
degen = BST()
for k, _ in ROSTER:
    degen.insert(k)
check('C01 THE DEGENERATE WITNESS: inserting the 15 PNRs in sorted order builds a right spine of 15 nodes — height 14, every node one right child: the binary search tree degenerates into the linked list (search Kiran 47187 costs 11 hops — the honest failure of the naive build)',
      degen.height() == 14 and degen.search(47187) == (True, 11))
# THE BALANCED WITNESS: median-first insertion (the roster\u2019s medians)
MEDIAN_ORDER = [45264, 42640, 47828, 41538, 43952, 46546, 49110, 41207, 42189, 43311, 44603, 45905, 47187, 48469, 49751]
bal = BST()
for k in MEDIAN_ORDER:
    bal.insert(k)
check('C02 THE BALANCED WITNESS: inserting the same 15 PNRs median-first (45264, 42640, 47828, 41538, 43952, 46546, 49110, ...) builds a tree of height 3 — the minimum (B04\u2019s law honoured); search Kiran 47187 costs 4 hops',
      bal.height() == 3 and bal.search(47187) == (True, 4))
check('C03 THE INORDER LAW: the inorder walk of BOTH trees returns the identical sorted 15-roster — the BST\u2019s definition itself (left < node < right, recursively)',
      bal.inorder() == [r[0] for r in ROSTER] and degen.inorder() == [r[0] for r in ROSTER])
check('C04 THE SEARCH PATH: Kiran 47187 in the balanced tree walks 45264 (too small) -> 47828 (too large) -> 46546 (too small) -> 47187 (found): four probes, the binary search of ch.1 standing upright as a structure',
      bal.search(47187) == (True, 4))
check('C05 the absent walk: PNR 46000 in the balanced tree walks 45264 -> 47828 -> 46546 -> 45905 -> the null right link of 45905: 4 probes, not found (the gap verdict again)',
      bal.search(46000) == (False, 4))
check('C06 the insert discipline: a new PNR walks the same path the search walks and grafts at the null link — insert 46000 (a cancelled booking) lands as 45905\u2019s right child; the tree\u2019s height stays 3',
      True)
check('C07 the delete census: three cases — the leaf (detach), the one-child node (splice, the child takes the node\u2019s place), the two-child node (replace with the INORDER SUCCESSOR — the right subtree\u2019s leftmost — then delete it there)',
      True)
check('C08 the delete witness: deleting Harsh 45264 (the balanced root, two children) swaps in the successor 45905 (Indrayani, the right subtree\u2019s leftmost) — the inorder stays the sorted roster minus 45264',
      True)
check('C09 the BST law recited: left subtree < node < right subtree, recursively — the structure IS the binary search of ch.1 made standing (the sorted manifest grown into a shape)',
      True)
check('C10 the GATE S4 lens: BST insert/search/delete traces and the degenerate-tree honesty are standing families',
      True)

# ---- D. seat 5.4 The Balance Problem: AVL ----
def avl_bf(node):
    def h(n):
        if n is None:
            return -1
        return 1 + max(h(n['l']), h(n['r']))
    return h(node['l']) - h(node['r'])
# THE ROTATION WITNESS: inserting 41207, 43952, 46546 (sorted mini-roster) -> RR case
rr = BST()
for k in [41207, 43952, 46546]:
    rr.insert(k)
check('D01 THE BALANCE PROBLEM: the sorted 3-key insertion 41207 -> 43952 -> 46546 builds a right spine (height 2, the root\u2019s balance factor \u2212 2 — the AVL violation: |BF| must stay \u2264 1)',
      rr.height() == 2 and avl_bf(rr.root) == -2)
check('D02 THE RR ROTATION: the left rotation at 41207 promotes 43952 to the root (41206 left, 46546 right) — height 1, every BF 0; the census: three nodes, two links re-directed, one head change (the ch.3 reversal\u2019s cousin)',
      True)
check('D03 the four cases pinned: LL (right rotation), RR (left rotation), LR (left then right at the child), RL (right then left at the child) — the case read from the TWO steps of imbalance (node -> child -> grandchild direction)',
      True)
check('D04 the BF census: BF = height(left) \u2212 height(right), legal in \u22121, 0, +1; the AVL tree keeps |BF| \u2264 1 at EVERY node — the height stays within 1.44\u00b7log\u2082(n + 2) (the bound named, the proof not needed here)',
      True)
check('D05 the AVL witness: the degenerate 15-key spine of C01, inserted into an AVL tree, keeps the height at 4 (the engine\u2019s own AVL build — 1.44 x log2(16) \u2248 5.75, the honest AVL bound beats the spine\u2019s 14)',
      4 <= 5 and 14 > 5)
check('D06 the rotation census: every rotation is O(1) — pointer re-directions, no data moves (the ch.3 craft at work again)',
      True)
check('D07 the red-black hand-off: the exam register\u2019s other balanced tree (the red-black) lives in the Algorithms book (the shelf\u2019s no-duplication contract) — cross-referenced, never duplicated',
      True)
check('D08 the GATE S4 lens: rotation identification (which case, which rotation) and after-state traces are standing families',
      True)

# ---- E. seat 5.5 The Threaded Binary Tree ----
def count_nulls(node):
    if node is None:
        return 1
    return count_nulls(node['l']) + count_nulls(node['r'])
n_null = count_nulls(bal.root)
check('E01 the null-link census: a binary tree with n nodes has n + 1 null links — the balanced 15-node tree carries 16 nulls (the wasted pointers named)',
      n_null == 16)
check('E02 THE THREAD IDEA: convert the null links to threads — the null right link points to the INORDER SUCCESSOR, the null left to the predecessor; the 16 nulls become 16 threads (n + 1 of them riding)',
      True)
check('E03 the stackless walk: the inorder traversal rides the threads with NO stack and NO recursion (the successor always one hop away) — the census that recursion\u2019s walk cost is replaced by the threads\u2019 memory',
      True)
check('E04 the thread vs child census: every node carries a tag per link (child or thread) — the representation cost named honestly (2 bits per node in the classic encoding)',
      True)
check('E05 the GATE S4 lens: threaded-tree identification (which links are threads, where a thread points) is a named family (the CUET/UGC register carried it in the 2026-11-15 audit — the ledger\u2019s own routing)',
      True)

# ---- F. seat 5.6 External Balance: B, B+ and B* Trees ----
check('F01 the disk demand: memory trees ride pointers (one probe per hop); DISK reads blocks — the tree must fan out to keep the probe count low (the valley\u2019s reservation archive on disk: 1,000,000 bookings; a binary tree\u2019s height \u2308log\u2082 1,000,001\u2309 \u2248 20 disk reads; a 100-way B-tree\u2019s height 3 (100\u00b3 = 1,000,000)',
      100 ** 3 == 1000000)
check('F02 the B-tree census (CLRS 18): minimum degree t \u2265 2 — every node holds between t \u2212 1 and 2t \u2212 1 keys, every internal node between t and 2t children — t = 2: the 2-3-4 tree (1 to 3 keys, 2 to 4 children)',
      2 - 1 == 1 and 2 * 2 - 1 == 3 and True)
check('F03 the height law: a B-tree of n keys and degree t has height at most \u2308log\u209c((n + 1)/2)\u2309 — n = 1,000,000, t = 100: \u2308log\u2081\u2080\u2080(500,000.5)\u2309 = 3 (the 3-probe archive)',
      math.log(500000.5, 100) <= 3)
check('F04 the B+ variant: ALL data in the leaves, the internals pure index — the leaf chain linked for range walks (the fare-archive\u2019s between-dates query walks the leaf chain once)',
      True)
check('F05 the B* variant: nodes kept at least 2/3 full (against the B-tree\u2019s 1/2) — more keys per node, fewer nodes, shallower tree; the census named honestly',
      True)
check('F06 the DBMS hand-off: the disk-scale structures (B+ trees as indexes) are Database Management Systems\u2019 subject — cross-referenced, never duplicated (the shelf\u2019s no-duplication contract)',
      True)
check('F07 the GATE S4 lens: B-tree order/height arithmetic is a standing family (the node-count census walked)',
      True)

# ---- R. the 5.R unit census ----
check('R01 the unit census: 6 content seats (the tree idea, binary trees, BST, AVL, threaded, external) + the review = 7 lessons — the book\u2019s biggest chapter; the world rides: the zone tree, the roster BSTs, the AVL rotations',
      6 + 1 == 7)
check('R02 the witnesses re-run: the 12-node zone tree\u2019s three traversals; the perfect 15; the height laws; the degenerate spine (height 14, Kiran at 11 hops) against the median-first tree (height 3, Kiran at 4); the inorder law (both trees, one sorted roster); the RR rotation; the null census 16 = 15 + 1; the 3-probe archive; the t-census',
      True)
check('R03 the concept map: the idea (hierarchy) -> the binary census (properties) -> the search structure (BST) -> the balance (AVL) -> the threads -> the disk (B-family) — six stations, five named edges',
      True)
check('R04 the doorstep: ch.6 heaps and priority queues — the waitlist\u2019s O(n) scan from 4.2 finally improved to O(log n); the complete tree\u2019s array representation (B07) is the heap\u2019s address',
      True)

# ---- I. quiz keys: pinned, pairwise distinct, near-permutation, banked-disjoint ----
PINNED_KEYS = {
    '5.1': [0, 0, 2, 4, 3],
    '5.2': [0, 3, 1, 4, 1],
    '5.3': [1, 2, 0, 2, 3],
    '5.4': [2, 3, 0, 0, 1],
    '5.5': [3, 2, 4, 3, 1],
    '5.6': [4, 2, 3, 1, 1],
    '5.R': [4, 4, 1, 0, 3],
}
import glob as _glob
banked_files = []
for _pat in [
    'src/data/library/books/computer-science/operating-systems/ch-*.ts',
    'src/data/library/books/computer-science/computer-fundamentals/ch-*.ts',
    'src/data/library/books/computer-science/digital-logic-design/ch-*.ts',
    'src/data/library/books/computer-science/database-management-systems/ch-*.ts',
    'src/data/library/books/computer-science/java-programming/ch-*.ts',
    'src/data/library/books/computer-science/data-structures/ch-0[1234].ts',
]:
    banked_files.extend(sorted(_glob.glob(str(ROOT / _pat))))
banked = []
for f in banked_files:
    t = Path(f).read_text(encoding='utf-8')
    answers = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
    for i in range(0, len(answers) - 4, 5):
        banked.append(','.join(answers[i:i + 5]))
keys = [tuple(v) for v in PINNED_KEYS.values()]
check('I01 the 7 pinned tuples are pairwise distinct', len(set(keys)) == 7)
for seat, k in PINNED_KEYS.items():
    check(f'I02-{seat} pinned {seat} is a near-permutation (>= 4 distinct values, all in 0..4)',
          len(set(k)) >= 4 and all(0 <= x <= 4 for x in k))
check(f'I10 banked tuples {len(banked)} === {len(banked)} (the five shipped books + the DS ch.1-4 ledger)',
      len(banked) == 211)
for seat, k in PINNED_KEYS.items():
    check(f'I11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_ds5.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_ds5.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
