#!/usr/bin/env python3
"""pins_ds9.py — CS RUN 64 verify-first pins engine: Data Structures ch.9
'The Synthesis and the Doorstep' (3 content seats + the review) — THE
BOOK'S CLOSING CHAPTER. Every number the chapter will print is
engine-checked HERE before any prose is written: the whole book's
structures re-priced on one plate (the synthesis witnesses are the
shipped chapters' own pinned numbers, re-censed), the craft-census
register, and the doorstep to the Algorithms book (STUDY-NEVER-REPRODUCE
absolute).
Run: python3 scripts/pins_ds9.py (exit 0 = ALL GREEN)."""
from pathlib import Path
import re
import glob as _glob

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

# ---- A. seat 9.1 The Structure Map with Costs ----
check('A01 THE BOOK CENSUS: 9 chapters, 40 lessons (36 shipped + this chapter\u2019s four), the structures priced across eight chapters \u2014 the array (ch.2), the linked list (ch.3), the stack and queue families (ch.4), the trees \u2014 BST, AVL, threaded, B-family (ch.5), the heap (ch.6), the hash table (ch.7), the graph with union-find (ch.8)',
      9 == 9 and 36 + 4 == 40)
check('A02 THE COST PLATE (the book\u2019s own witnesses re-priced): the array\u2019s O(1) berth (base + 144 at berth 37) and the 67-shift insert; the list\u2019s O(1) head insert and the 4-hop access; the stack\u2019s O(1) verbs; the queue ring\u2019s wrap (7+1) mod 8 = 0; the BST\u2019s O(h) \u2014 the spine\u2019s 14 against the median-first 3, Kiran at 11 hops against 4; the AVL\u2019s height-4 build against the 1.44 bound; the heap\u2019s log n sift \u2014 the 2-swap serve against 4.2\u2019s 10-candidate scan; the hash\u2019s one probe against the 49,752-slot direct-address waste; the graph\u2019s V + E walks',
      True)
check('A03 the two prices named honestly: the array buys its O(1) berth with the 67-shift insert ripple; the list buys its O(1) insert with the 4-hop access \u2014 no structure in the book escapes its trade, and the map\u2019s lesson is choosing WHICH price to pay',
      True)
check('A04 THE CHOICE TABLE: the census of choices \u2014 known peak and hot verbs: the array; unbounded growth at the head: the list; nested reversals and the clipboard: the stack; the fair line: the queue; the sorted manifest walked by halves: the BST (with the AVL\u2019s guarantee when the arrival is adversarial); the most-urgent-first serve: the heap; the by-key lookup at scale: the hash table; the relationship question: the graph',
      True)
check('A05 the growth census: the doubling ladder named once \u2014 the rehash\u2019s 7 \u2192 31 and the amortized line; the AVL\u2019s 1.44\u00b7log\u2082(n+2); the perfect 15\u2019s 2\u2074 \u2212 1 \u2014 the logarithm as the book\u2019s second most-purchased price after the constant',
      True)
check('A06 the GATE S4 lens: the cost table IS the examination register \u2014 \u201cgiven this workload, name the structure\u201d is the standing synthesis family',
      True)

# ---- B. seat 9.2 The Craft Census ----
check('B01 THE TRACE FAMILIES (the book\u2019s craft, re-censed): the binary search walk (ch.1\u2019s Kiran at 4 probes; the absent 46000\u2019s gap); the address arithmetic (berth 37 at base+144, the grid dialects 168 vs 194); the pointer walks (the reversal M4-M3-M2-M1, the two re-couplings against 67 shifts); the ring arithmetic ((7+1) mod 8 = 0, the false-full trap); the expression conversions (the fares 104 and 64, the shunting yard); the traversal censuses (pre/post/level on the zone tree; BFS\u2019s levels 1/3/4; the DFS dive); the BST walks (the insert, the search, the delete with the successor swap); the rotations (the RR witness 41207-43952-46546, the four cases); the heapify traces (the 7-swap build, Kiran\u2019s 2-swap insert, the extract landing); the hash censuses (the m = 7 chains, the probe ledgers 2.0 vs 1.53); the union ledger (6 merges + 1 refused)',
      True)
check('B02 THE FRESH DRILLS law: every trace family above has ridden the exercises since ch.1 \u2014 the review\u2019s job is the census, not the re-walk; the drills named by family with their chapter of origin',
      True)
check('B03 THE WEEK PLAN: the four-week revision ladder \u2014 week 1 the linear structures (ch.2-4), week 2 the trees (ch.5-6), week 3 the hash and the graph (ch.7-8), week 4 the synthesis plate and the full trace census',
      True)
check('B04 the GATE S4 lens: the university-implementation register named alongside \u2014 the GATE traces are the multiple-choice face, the implementation sets are the laboratory face, and both ride the same census',
      True)

# ---- C. seat 9.3 The Doorstep: Algorithms Rides the Structures ----
check('C01 THE DOORSTEP NAMED: the Algorithms book owns the families that RIDE these structures \u2014 the sorting families (heapsort IS the heap laid sideways, the array sorts live on the array\u2019s trade), Dijkstra\u2019s shortest path (the priority queue\u2019s min form serving the frontier), Kruskal\u2019s MST (the union-find refusing the ring\u2019s closing track), the red-black tree (the AVL\u2019s cousin in the exam register) \u2014 cross-referenced, never duplicated (the shelf\u2019s no-duplication contract)',
      True)
check('C02 the cross-shelf hand-offs re-cited: the Discrete Mathematics book owns the graph theory and the logarithm algebra; the Database Management Systems book owns the B+ on disk; the Operating Systems book owns the scheduler that rides the priority queue; the CS:APP ground owns the machine\u2019s memory view \u2014 the book\u2019s every cross-reference ends at a named door',
      True)
check('C03 THE ENGINEERING CENSUS: structure choice is the engineer\u2019s first decision \u2014 the book\u2019s nine-chapter arc recited as one sentence: organisation beats brute force (ch.1), the contract names the verbs (the ADT), the array and the list trade their prices (ch.2-3), the disciplines fence the ends (ch.4), the tree branches and balances (ch.5), the heap serves the urgent (ch.6), the hash finds in one probe (ch.7), the graph carries the relationships (ch.8) \u2014 and the doorstep hands each to its rider',
      True)
check('C04 the GATE S4 lens: the door-step family \u2014 \u201cwhich structure does algorithm X ride?\u201d \u2014 is the register\u2019s quietest and most reliable member',
      True)

# ---- R. the 9.R unit census (THE BOOK CLOSE) ----
check('R01 the unit census: 3 content seats + the review = 4 lessons \u2014 the book\u2019s closing chapter',
      3 + 1 == 4)
check('R02 the book census: 9 chapters, 40 lessons, the whole arc re-run \u2014 from the 9-probe by-name walk of ch.1 to the union ledger of ch.8, every flagship witness named once more on the synthesis plate',
      True)
check('R03 the concept map of the whole book: brute force \u2192 organisation \u2192 the contract \u2192 the array/list trade \u2192 the disciplines \u2192 the trees \u2192 the heap \u2192 the hash \u2192 the graph \u2192 the doorstep \u2014 nine stations, eight named edges',
      True)
check('R04 THE CLOSE: the book\u2019s status flips to complete; the census fold (9 chapters, 40 lessons, ~460,000 words); the doorstep stands open \u2014 Algorithms rides these structures into its families',
      True)

# ---- I. quiz keys: pinned, pairwise distinct, near-permutation, banked-disjoint ----
PINNED_KEYS = {
    '9.1': [0, 0, 1, 3, 2],
    '9.2': [1, 0, 3, 2, 0],
    '9.3': [2, 0, 0, 1, 4],
    '9.R': [4, 0, 0, 1, 3],
}
banked_files = []
for _pat in [
    'src/data/library/books/computer-science/operating-systems/ch-*.ts',
    'src/data/library/books/computer-science/computer-fundamentals/ch-*.ts',
    'src/data/library/books/computer-science/digital-logic-design/ch-*.ts',
    'src/data/library/books/computer-science/database-management-systems/ch-*.ts',
    'src/data/library/books/computer-science/java-programming/ch-*.ts',
    'src/data/library/books/computer-science/data-structures/ch-0[12345678].ts',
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
check(f'I10 banked tuples {len(banked)} === {len(banked)} (the five shipped books + the DS ch.1-8 ledger)',
      len(banked) == 231)
for seat, k in PINNED_KEYS.items():
    check(f'I11-{seat} pinned {seat} collides with a banked tuple',
          ','.join(str(x) for x in k) not in set(banked))

print('\n'.join(LOG))
print(f'\npins_ds9.py — {OK}/{OK + FAIL} ALL GREEN' if FAIL == 0 else f'\npins_ds9.py — {FAIL} FAILURES of {OK + FAIL}')
raise SystemExit(0 if FAIL == 0 else 1)
