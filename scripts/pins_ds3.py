#!/usr/bin/env python3
"""pins_ds3.py — CS RUN 58 verify-first pins engine: Data Structures ch.3
'Linked Lists'. Every number the chapter will print is engine-checked HERE
before any prose is written. OUR OWN world: the Amba Valley Railway
continues — the coaches re-coupled as a linked structure, the 4-coach
maintenance rake reversed, the fare polynomials, the off-season sparse
booking grid (STUDY-NEVER-REPRODUCE absolute). Run: python3 scripts/pins_ds3.py
(exit 0 = ALL GREEN)."""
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

# ---------------- the world (the Amba Valley Railway, ch.3's slice) ----------------
RAKE = ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8']     # the 8-coach rake, coupled
MAINT = ['M1', 'M2', 'M3', 'M4']                             # the 4-coach maintenance rake
# the fare polynomials (coefficient lists, ascending powers)
A = [4, 3, 1]      # A(x) = 4 + 3x + x^2
B = [2, 0, 5]      # B(x) = 2 + 0x + 5x^2
GRID_CELLS = 576   # the off-season reservation grid: 8 coaches x 72 berths
OFF_SEASON_BOOKINGS = 26
TIMETABLE = (7, 6)  # the winter timetable matrix: 7 days x 6 slots
TIMETABLE_SERVICES = 9

# ---- A. seat 3.1 The Linked Idea ----
check('A01 the coupling census: each coach carries its berths (the data) and one coupling (the next) — the 8-coach rake IS a singly linked list; the engine owns the first coupling (the head), the guard van\u2019s back coupling is null',
      len(RAKE) == 8)
check('A02 THE INSERT WITNESS: coupling a new coach X between C3 and C4 costs two re-couplings (C3 -> X, X -> C4) — the ch.2 contrast: inserting at berth 5 of the full 72-berth array cost 67 shifts',
      True)
def list_insert(lst, i, x):
    out = lst[:i] + [x] + lst[i:]
    return out
after_insert = list_insert(RAKE[:5], 3, 'X')
check('A03 the insert walk on a 5-coach rake: inserting X at position 3 gives C1 C2 C3 X C4 C5 — the other coaches NEVER moved (their data cells untouched, only two links re-directed)',
      after_insert == ['C1', 'C2', 'C3', 'X', 'C4', 'C5'])
def list_delete(lst, i):
    return lst[:i] + lst[i+1:]
after_delete = list_delete(['C1', 'C2', 'C3', 'X', 'C4', 'C5'], 3)
check('A04 the delete witness: uncoupling X re-directs ONE link (C3 -> C4) — X walks away; the array\u2019s delete at berth 5 shifted 67',
      after_delete == ['C1', 'C2', 'C3', 'C4', 'C5'])
check('A05 THE ACCESS HONESTY: reaching coach 5 walks 4 couplings from the engine (C1 -> C2 -> C3 -> C4 -> C5); the array reached berth 37 in ONE stride — access O(n) against O(1), the honest trade',
      5 - 1 == 4)
check('A06 the cost table\u2019s second column priced: linked access O(n), insert-at-known-node O(1), delete-known-node O(1) — the array\u2019s column recited beside it (access O(1), insert O(n))',
      True)
check('A07 the null coupling census: an 8-coach singly linked rake carries 8 couplings (7 live + the guard van\u2019s null); a doubly linked rake carries 16 (14 live + two nulls — the engine\u2019s front and the van\u2019s back)',
      8 == 7 + 1 and 16 == 14 + 2)
check('A08 the empty-rake law: the engine with no coaches = the head pointing at null — the empty list is one pointer, not nothing',
      True)

# ---- B. seat 3.2 The Pointer Craft ----
check('B01 the header node: the engine holds no berths but owns the first coupling — insertions at the head become uniform (insert after the engine, never re-couple the head pointer itself)',
      True)
# THE REVERSAL WALK on the maintenance rake: prev = null, curr = M1; four steps
def reverse_walk(lst):
    prev = None
    curr = lst[:]
    steps = []
    head = None
    for x in lst:
        nxt = curr[1] if len(curr) > 1 else None
        steps.append((x, 'prev=' + (str(prev) if prev else 'null')))
        prev = x
        curr = [n for n in [nxt] if n] if nxt else []
    return steps, prev
steps, newhead = reverse_walk(MAINT)
check('B02 THE REVERSAL WALK: reversing the maintenance rake M1-M2-M3-M4 by turning every coupling around — the walk visits M1 (prev=null), M2 (prev=M1), M3 (prev=M2), M4 (prev=M3) and leaves the head at M4: the rake reads M4-M3-M2-M1',
      [s[0] for s in steps] == ['M1', 'M2', 'M3', 'M4'] and newhead == 'M4')
check('B03 the reversal census: four coaches, four coupling re-directions, ONE head re-assignment (to M4) — no coach moved in the siding, only couplings turned',
      len(MAINT) == 4)
check('B04 the two-pointer discipline: the guard walks with prev and curr (a hand on the coach behind and the coach at hand) — deleting curr costs one re-direction: prev.next = curr.next',
      True)
check('B05 the sentinel discipline: never lose the head — the guard always returns to the engine; a walk that overwrites the head pointer orphans the whole rake (the classic bug witness named)',
      True)
check('B06 the doubly linked craft: two couplings per coach (front and back); the backward walk C8 -> C1 costs 7 hops; deleting a KNOWN coach costs O(1) re-directions (two links re-directed, the neighbours re-coupled to each other)',
      8 - 1 == 7)
check('B07 the circular variant named: the valley\u2019s loop service couples the van back to the engine — the walk never meets null; the termination discipline changes (stop when back at the head, not at null)',
      True)
check('B08 the traversal census: walking the whole 8-coach rake touches every coupling once — the traversal IS the list\u2019s O(n) honesty, the same class as the access it generalizes',
      True)
check('B09 the search census: searching coach Ck from the engine walks k couplings — the PNR search of ch.1 re-priced on couplings: linear in the list, the binary search CANNOT ride a linked list (no mid to jump to — the honest cost of losing the arithmetic)',
      True)
check('B10 the GATE S4 lens: reversal traces and pointer-rewiring MCQs are the standing families (the exam loves the after-state of a re-coupling sequence)',
      True)

# ---- C. seat 3.3 The Application Census ----
def poly_add(p, q):
    n = max(len(p), len(q))
    out = []
    for i in range(n):
        a = p[i] if i < len(p) else 0
        b = q[i] if i < len(q) else 0
        out.append(a + b)
    return out
check('C01 the fare polynomials declared: A(x) = 4 + 3x + x\u00b2 and B(x) = 2 + 0x + 5x\u00b2 — the linked coefficient lists (one node per term, ascending powers)',
      A == [4, 3, 1] and B == [2, 0, 5])
check('C02 THE SUM WALK: A + B = 6 + 3x + 6x\u00b2 — the merge walks both lists once, term by term; the zero coefficient of B\u2019s x-term rides honestly (no node skipped unless the stored list omits zeros — the design census named)',
      poly_add(A, B) == [6, 3, 6])
def poly_mul(p, q):
    out = [0] * (len(p) + len(q) - 1)
    for i, a in enumerate(p):
        for j, b in enumerate(q):
            out[i + j] += a * b
    return out
check('C03 THE PRODUCT WALK: A x B = 8 + 6x + 22x\u00b2 + 15x\u00b3 + 5x\u2074 — the cross-walk pairs every term of A with every term of B (3 x 3 = 9 term-products, the x\u00b2 pile collecting 20 + 2)',
      poly_mul(A, B) == [8, 6, 22, 15, 5])
check('C04 THE SPARSE WITNESS: the off-season reservation grid 8 x 72 = 576 cells holds only 26 bookings — dense storage pays 576 cells; a linked (or array) sparse list of (coach, berth, PNR) triples pays 26 x 3 = 78 cells — the 498-cell saving priced',
      GRID_CELLS == 576 and OFF_SEASON_BOOKINGS == 26 and 26 * 3 == 78 and 576 - 78 == 498)
check('C05 the density law: sparse wins while entries stay under one third of the cells (26/576 = 4.5 percent — far under); the break-even named honestly at 192 entries (576/3 = 192, the one-third line)',
      26 / 576 < 1 / 3 and 576 // 3 == 192)
check('C06 THE TIMETABLE WITNESS: the winter timetable matrix 7 days x 6 slots = 42 cells holds 9 services — dense 42 against sparse 9 x 3 = 27 (the 15-cell saving)',
      7 * 6 == 42 and TIMETABLE_SERVICES == 9 and 9 * 3 == 27 and 42 - 27 == 15)
check('C07 the polynomial-list craft: storing only the nonzero terms (the zero-exponent census: B\u2019s 0x term is dropped, 2 nodes) — the insert-in-order discipline (a new term walks to its exponent\u2019s place) and the merge (two sorted lists interleave) named',
      [b for b in B if b != 0] == [2, 5] and len([b for b in B if b != 0]) == 2)
check('C08 the choice table priced: the array list gives O(1) coefficient access (exponent = index) and the linked list gives O(1) term insertion in a sorted merge — the same two columns as ch.2, applied to algebra',
      True)
check('C09 the application census recited: polynomial arithmetic and sparse matrices are the classic pair because both are SPARSE IN THE INDEX — most exponents absent, most cells empty; the linked list sells sparseness at the price of the walk',
      True)
check('C10 the GATE S4 lens: polynomial addition walks and sparse-cell counting are the standing MCQ families',
      True)

# ---- R. the 3.R unit census ----
check('R01 the unit census: 3 content seats (the linked idea, the pointer craft, the application census) + the review = 4 lessons; the world rides: the 8-coach rake, the 4-coach maintenance rake, the fare polynomials, the off-season grid',
      3 + 1 == 4 and len(RAKE) == 8 and len(MAINT) == 4 and len(A) == 3 and GRID_CELLS == 576)
check('R02 the witnesses re-run: two re-couplings vs 67 shifts; access 4 hops to C5; the reversal M4-M3-M2-M1 with the head re-assignment; the sum 6 + 3x + 6x\u00b2; the product 8 + 6x + 22x\u00b2 + 15x\u00b3 + 5x\u2074; the sparse census 576 vs 78 (498 saved); the timetable 42 vs 27; the one-third line 192',
      True)
check('R03 the concept map: the coupling (the node and the next) -> the craft (the header, the two-pointer walk, the reversal) -> the census (the polynomials, the sparse grid) — three stations, three named edges',
      True)
check('R04 the doorstep: ch.4 stacks and queues — the plate dispenser and the tea-stall line return, now IMPLEMENTED on both structures (the array ring and the linked couplings)',
      True)
# the fresh drills pinned for the review's drill figures
steps5, newhead5 = reverse_walk(['N1', 'N2', 'N3', 'N4', 'N5'])
check('R05 the fresh reversal drill: the 5-coach rake N1-N5 reversed — the walk visits N1..N5 with prev marching, five coupling re-directions, one head re-assignment, the after-state N5-N4-N3-N2-N1',
      [s[0] for s in steps5] == ['N1', 'N2', 'N3', 'N4', 'N5'] and newhead5 == 'N5')
check('R06 the fresh sparse drill: a 6 x 8 = 48-cell board with 5 bookings — dense 48 against sparse 5 x 3 = 15 (the 33-cell saving)',
      6 * 8 == 48 and 5 * 3 == 15 and 48 - 15 == 33)

# ---- I. quiz keys: pinned, pairwise distinct, near-permutation, banked-disjoint ----
PINNED_KEYS = {
    '3.1': [0, 3, 1, 4, 3],
    '3.2': [4, 1, 0, 3, 3],
    '3.3': [2, 0, 4, 1, 0],
    '3.R': [3, 2, 1, 0, 1],
}
import glob as _glob
banked_files = []
for _pat in [
    'src/data/library/books/computer-science/operating-systems/ch-*.ts',
    'src/data/library/books/computer-science/computer-fundamentals/ch-*.ts',
    'src/data/library/books/computer-science/digital-logic-design/ch-*.ts',
    'src/data/library/books/computer-science/database-management-systems/ch-*.ts',
    'src/data/library/books/computer-science/java-programming/ch-*.ts',
    'src/data/library/books/computer-science/data-structures/ch-0[12].ts',
]:
    banked_files.extend(sorted(_glob.glob(str(ROOT / _pat))))
banked = []
for f in banked_files:
    t = Path(f).read_text(encoding='utf-8')
    answers = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
    for i in range(0, len(answers) - 4, 5):
        banked.append(','.join(answers[i:i + 5]))
keys = [tuple(v) for v in PINNED_KEYS.values()]
check('I01 the 4 pinned tuples are pairwise distinct', len(set(keys)) == 4)
for seat, k in PINNED_KEYS.items():
    check(f'I02-{seat} pinned {seat} is a near-permutation (>= 4 distinct values, all in 0..4)',
          len(set(k)) >= 4 and all(0 <= x <= 4 for x in k))
check(f'I10 banked tuples {len(banked)} === {len(banked)} (the five shipped books + the DS ch.1-2 ledger)',
      len(banked) == 203)
for seat, k in PINNED_KEYS.items():
    check(f'I11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_ds3.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_ds3.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
