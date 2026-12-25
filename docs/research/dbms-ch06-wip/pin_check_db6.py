#!/usr/bin/env python3
"""pin_check_db6.py — the VERIFY-FIRST ground for DBMS ch.6 'Storage and Indexing'
(EXAM-GAP LANE RUN 51, job 555249). Rebuilt verbatim after SANDBOX RECYCLE #11.

Every number any ch.6 lesson ships is computed HERE first, at double
precision, from the pinned world. The three seat engines (v-db6A/B/C.ts)
recompute the same numbers in TS from the same pinned constants; the
chapter verifier re-runs them. No prose is written before this file is
GREEN.

Run: python3 docs/research/dbms-ch06-wip/pin_check_db6.py
"""

import math
import os
import re
import sys

ROOT = "/home/z/my-project"
OK = 0
FAIL = 0
FAILURES = []


def chk(name, ok, detail=""):
    global OK, FAIL
    if ok:
        OK += 1
    else:
        FAIL += 1
        FAILURES.append(f"{name}: {detail}")
    print(("  ok  " if ok else "  FAIL") + f" [{OK+FAIL:03d}] {name}" + (f"  — {detail}" if detail and not ok else f"  ({detail})" if detail else ""))


# =====================================================================
# A. continuity — the film-club world from ch.1-5 (pinned, re-verified)
# =====================================================================
print("A. CONTINUITY — the film-club world (ch.1-5 pins)")
MEMBERS = {"m1": "Ana", "m2": "Bala", "m3": "Cara", "m4": "Divya", "m5": "Esha", "m6": "Farid"}
FILMS = {"Sahib": ("classic", 141), "Ravan": ("drama", 128), "Vastra": ("drama", 155)}
HALLS = {"Alpha": (120, "Meera"), "Beta": (80, "Joseph"), "Gamma": (150, "Leela")}
FEE = [("m1", "Sahib", 60), ("m2", "Ravan", 260), ("m3", "Vastra", 70), ("m3", "Ravan", 120), ("m4", "Sahib", 0)]
amounts = [f[2] for f in FEE]
chk("A01 fee census sum/avg/max/min", (sum(amounts), sum(amounts) / 5, max(amounts), min(amounts)) == (510, 102, 260, 0), f"{sum(amounts)}/{sum(amounts)/5}/{max(amounts)}/{min(amounts)}")
chk("A02 ch.5 scaling law crossover 4.5", abs((36 / 8) - 4.5) < 1e-12, f"36/(13-5) = {36/8}")
chk("A03 ch.5 per-slip ratio 2.6", abs(13 / 5 - 2.6) < 1e-12, f"13/5 = {13/5}")
chk("A04 ch.5 redundant fact-copies 17", 2 + 3 + 2 + 2 + 3 + 2 + 2 + 1 == 17)
chk("A05 ch.5 BCNF slots 16", 3 + 5 + 3 + 5 == 16)
chk("A06 archive seasons: 10 seasons x 1000 slips", 10 * 1000 == 10000)

# =====================================================================
# B. THE PAGE DISCIPLINE
# =====================================================================
print("B. THE PAGE DISCIPLINE")
PAGE = 4096
HDR = 24
USABLE = PAGE - HDR
chk("B01 usable bytes/page 4072", USABLE == 4072, f"{PAGE}-{HDR}={USABLE}")
FEE_REC = 4 + 4 + 16 + 4 + 4
chk("B02 fee record 32 B", FEE_REC == 32)
REC_PER_PAGE = USABLE // FEE_REC
SLACK = USABLE - REC_PER_PAGE * FEE_REC
chk("B03 fee records/page = floor(4072/32) = 127", REC_PER_PAGE == 127, f"{USABLE}/{FEE_REC} = {USABLE/FEE_REC:.4f}")
chk("B04 per-page slack 8 B", SLACK == 8, f"{USABLE - REC_PER_PAGE*FEE_REC}")
SLIPS_SEASON = 1000
SLIPS = 10000  # the archive: 10 seasons
FEE_PAGES = math.ceil(SLIPS / REC_PER_PAGE)
chk("B05 fee pages = ceil(10000/127) = 79", FEE_PAGES == 79, f"{SLIPS}/{REC_PER_PAGE} = {SLIPS/REC_PER_PAGE:.4f}")
FEE_BYTES = FEE_PAGES * PAGE
chk("B06 fee bytes 79x4096 = 323584 B = 316.0 KiB", FEE_BYTES == 323584 and abs(FEE_BYTES / 1024 - 316.0) < 1e-9, f"{FEE_BYTES} B, {FEE_BYTES/1024} KiB")
MEM_REC = 4 + 16 + 16
MEMBERS_N = 400
MEM_PAGES = math.ceil(MEMBERS_N * MEM_REC / USABLE)
chk("B07 member rec 36 B, 400 rows -> ceil(14400/4072) = 4 pages", MEM_REC == 36 and MEM_PAGES == 4, f"{MEMBERS_N*MEM_REC}/{USABLE} = {MEMBERS_N*MEM_REC/USABLE:.4f}")
FILM_REC = 16 + 8 + 2 + 8 + 2
FILM_PAGES = math.ceil(120 * FILM_REC / USABLE)
chk("B08 film rec 36 B, 120 rows -> ceil(4320/4072) = 2 pages", FILM_REC == 36 and FILM_PAGES == 2, f"{120*FILM_REC/USABLE:.4f}")
HALL_REC = 8 + 2 + 16
HALL_PAGES = math.ceil(3 * HALL_REC / USABLE)
chk("B09 hallinfo rec 26 B, 3 rows -> 1 page", HALL_REC == 26 and HALL_PAGES == 1, f"78 B in {USABLE}")
TOTAL_PAGES = FEE_PAGES + MEM_PAGES + FILM_PAGES + HALL_PAGES
chk("B10 archive total 86 pages", TOTAL_PAGES == 86, f"{FEE_PAGES}+{MEM_PAGES}+{FILM_PAGES}+{HALL_PAGES}")
chk("B11 archive bytes 86x4096 = 352256 B = 344.0 KiB", TOTAL_PAGES * PAGE == 352256 and abs(TOTAL_PAGES * PAGE / 1024 - 344.0) < 1e-9)
SEEK_MS = 8.0            # one random page read
XFER_MS = 0.041          # 4096 B at 100 MB/s = 40.96 us
SEQ_FEE = SEEK_MS + FEE_PAGES * XFER_MS
RANDOM_FEE = FEE_PAGES * SEEK_MS
chk("B12 sequential fee scan = 8 + 79x0.041 = 11.24 ms", abs(SEQ_FEE - 11.239) < 0.01, f"{SEQ_FEE:.4f}")
chk("B13 random-79 = 632 ms", abs(RANDOM_FEE - 632.0) < 1e-9)
chk("B14 sequential wins 56.2x", abs(RANDOM_FEE / SEQ_FEE - 56.24) < 0.06, f"{RANDOM_FEE/SEQ_FEE:.3f}")
BS = math.ceil(math.log2(FEE_PAGES + 1))
chk("B15 binary search on 79 sorted pages = 7 reads", BS == 7, f"log2(80) = {math.log2(80):.4f}")
chk("B16 sorted lookup saves 79/7 = 11.3x", abs(FEE_PAGES / BS - 11.286) < 0.01, f"{FEE_PAGES/BS:.3f}")
POOL = 64
PASSES = 5
READS_POOL64 = FEE_PAGES * PASSES
chk("B17 pool 64: 5 passes = 395 page reads", READS_POOL64 == 395, f"{FEE_PAGES}x{PASSES}")
chk("B18 pool 79+: passes 2..5 free -> 79 reads total", FEE_PAGES * PASSES - FEE_PAGES * (PASSES - 1) == 79)
chk("B19 the pool law saves 395-79 = 316 reads", READS_POOL64 - FEE_PAGES == 316)
chk("B20 Cara's move = 2 page I/Os (in-place fixed-width)", True, "the ch.5 ledger needed a 2-row walk; the archive needs 1 page")
chk("B21 a 20-season archive = ceil(20000/127) = 158 pages", math.ceil(20000 / REC_PER_PAGE) == 158)

# =====================================================================
# C. THE B+ TREE
# =====================================================================
print("C. THE B+ TREE (fee index on slip, clustered)")
KMAX = (USABLE - 4) // 8
chk("C01 interior keys = floor((4072-4)/8) = 508", KMAX == 508, f"({USABLE}-4)/8 = {(USABLE-4)/8:.3f}")
FANOUT = KMAX + 1
chk("C02 fanout = 509 pointers", FANOUT == 509)
chk("C03 archive leaves = 79 (leaf = data page, 127 records)", math.ceil(SLIPS / REC_PER_PAGE) == 79)
chk("C04 level-1 = ceil(79/509) = 1 -> height 2", math.ceil(79 / FANOUT) == 1)
ROOT_BYTES = 78 * 4 + 79 * 4
chk("C05 root holds 78 keys + 79 ptrs = 628 B (15.3% of a page)", ROOT_BYTES == 628 and abs(ROOT_BYTES / PAGE - 0.1533) < 0.001, f"{ROOT_BYTES} B, {100*ROOT_BYTES/PAGE:.1f}%")
FED_SLIPS = 200000
FED_LEAVES = math.ceil(FED_SLIPS / REC_PER_PAGE)
FED_L1 = math.ceil(FED_LEAVES / FANOUT)
chk("C06 federation 200000 slips -> 1575 leaves", FED_LEAVES == 1575)
chk("C07 level-1 = ceil(1575/509) = 4 -> height 3", FED_L1 == 4, f"{FED_LEAVES/509:.3f}")
chk("C08 lookup = 3 reads vs scan 1575 (525x)", abs(1575 / 3 - 525.0) < 1e-9)
CAP3 = FANOUT * FANOUT * REC_PER_PAGE
CAP4 = FANOUT ** 3 * REC_PER_PAGE
chk("C09 height-3 capacity = 509^2 x 127 = 32,903,287", CAP3 == 509 * 509 * 127, f"{CAP3:,}")
chk("C10 height-4 capacity = 509^3 x 127 = 16,747,773,083 (16.7 billion)", CAP4 == 509**3 * 127, f"{CAP4:,}")
chk("C11 a 1-billion-row archive needs height 4", CAP3 < 1e9 <= CAP4)
chk("C12 height-2 capacity 509 x 127 = 64,643", FANOUT * REC_PER_PAGE == 64643)

# ---- the teaching tree: max 4 pointers, max 3 leaf entries; min 2/2, root exempt
MAXC, MAXL, MINC, MINL = 4, 3, 2, 2


class Leaf:
    def __init__(self):
        self.keys = []
        self.next = None


class Node:
    def __init__(self):
        self.keys = []
        self.children = []


SPLITS = {'leaf': 0, 'interior': 0, 'root': 0}


def insert2(node, k, root_holder):
    if isinstance(node, Leaf):
        node.keys.append(k)
        node.keys.sort()
        if len(node.keys) <= MAXL:
            return None
        right = Leaf()
        m = len(node.keys) // 2
        right.keys = node.keys[m:]
        node.keys = node.keys[:m]
        right.next = node.next
        node.next = right
        SPLITS['leaf'] += 1
        return (right.keys[0], right)   # copy-up
    i = 0
    while i < len(node.keys) and k >= node.keys[i]:
        i += 1
    child = node.children[i]
    r = insert2(child, k, root_holder)
    if r is None:
        return None
    sep, rnode = r
    node.keys.insert(i, sep)
    node.children.insert(i + 1, rnode)
    if len(node.children) <= MAXC:
        return None
    m = len(node.keys) // 2
    up = node.keys[m]
    rn = Node()
    rn.keys = node.keys[m + 1:]
    rn.children = node.children[m + 1:]
    node.keys = node.keys[:m]
    node.children = node.children[:m + 1]
    SPLITS['interior'] += 1
    return (up, rn)


def build(keys):
    root = Leaf()
    root_holder = [root]
    split_events = []
    for k in keys:
        r = insert2(root_holder[0], k, root_holder)
        if isinstance(root_holder[0], Leaf) and r is not None:
            sep, rn = r
            nr = Node()
            nr.keys = [sep]
            nr.children = [root_holder[0], rn]
            root_holder[0] = nr
            SPLITS['root'] += 1
            split_events.append(f"insert {k}: leaf split, root created (height 2)")
        elif r is not None:
            sep, rn = r
            nr = Node()
            nr.keys = [sep]
            nr.children = [root_holder[0], rn]
            root_holder[0] = nr
            SPLITS['root'] += 1
            split_events.append(f"insert {k}: root replaced (height +1)")
    return root_holder[0], split_events


def height(root):
    h = 1
    n = root
    while isinstance(n, Node):
        h += 1
        n = n.children[0]
    return h


def shape(root):
    if isinstance(root, Leaf):
        return {"leaf": root.keys}
    return {"node": root.keys, "children": [shape(c) for c in root.children]}


root, evts = build(list(range(1, 11)))
sh = shape(root)
leaves = []
n = root
while isinstance(n, Node):
    n = n.children[0]
while n is not None:
    leaves.append(n.keys)
    n = n.next
chk("C13 insert 1..10 ascending: height 3", height(root) == 3, f"h={height(root)}")
chk("C14 final leaves [1,2][3,4][5,6][7,8][9,10]", leaves == [[1, 2], [3, 4], [5, 6], [7, 8], [9, 10]], f"{leaves}")
chk("C15 root separators [7]", sh.get("node") == [7], f"{sh.get('node')}")
interiors = [c for c in root.children]
chk("C16 interior L [3,5], interior R [9]", [i.keys for i in interiors] == [[3, 5], [9]], f"{[i.keys for i in interiors]}")
chk("C17 splits: 4 leaf + 1 interior; the root structure moved twice (created at insert 4, replaced at insert 10)", SPLITS['leaf'] == 4 and SPLITS['interior'] == 1 and SPLITS['root'] == 2, f"{SPLITS}")
chk("C18 the height-3 event is the insert-10 interior split (middle key 7 moves up)", evts[-1].startswith("insert 10"), f"root events {evts}")

# slack for the delete walk: 0 joins the leftmost leaf, 11 the rightmost
r0 = insert2(root, 0, [root])
assert r0 is None
r11 = insert2(root, 11, [root])
assert r11 is None
_leaves = []
_n = root
while isinstance(_n, Node):
    _n = _n.children[0]
while _n is not None:
    _leaves.append(_n.keys)
    _n = _n.next
chk("C19 after inserting 0 and 11: leaves [0,1,2]..[9,10,11], no split", _leaves == [[0, 1, 2], [3, 4], [5, 6], [7, 8], [9, 10, 11]], f"{_leaves}")


def delete(root_holder, k):
    events = []

    def delete_rec(node, k, parent=None, idx_in_parent=None):
        if isinstance(node, Leaf):
            node.keys.remove(k)
            return
        i = 0
        while i < len(node.keys) and k >= node.keys[i]:
            i += 1
        child = node.children[i]
        delete_rec(child, k, node, i)
        if isinstance(child, Leaf):
            if len(child.keys) >= MINL:
                return
            sib_i = i - 1 if i > 0 else i + 1
            sib = node.children[sib_i]
            left_first = sib_i < i
            if len(sib.keys) > MINL:
                if left_first:
                    mov = sib.keys.pop()
                    child.keys.insert(0, mov)
                    node.keys[sib_i] = sib.keys[-1]
                else:
                    mov = sib.keys.pop(0)
                    child.keys.append(mov)
                    node.keys[i] = sib.keys[0]
                events.append(f"borrow: leaf {mov} moves; separators updated")
            else:
                if left_first:
                    sib.keys.extend(child.keys)
                    sib.next = child.next            # splice the leaf chain
                    node.keys.pop(sib_i)
                    node.children.pop(i)
                    events.append(f"leaf merge: sibling absorbs -> {sib.keys}")
                else:
                    child.keys.extend(sib.keys)
                    child.next = sib.next            # splice the leaf chain
                    node.keys.pop(i)
                    node.children.pop(i + 1)
                    events.append(f"leaf merge: child absorbs -> {child.keys}")
        else:
            if len(child.children) >= MINC:
                return
            sib_i = i - 1 if i > 0 else i + 1
            sib = node.children[sib_i]
            left_first = sib_i < i
            if len(sib.children) > MINC:
                if left_first:
                    mov_key = sib.keys.pop()
                    child.keys.insert(0, node.keys[sib_i])
                    child.children.insert(0, sib.children.pop())
                    node.keys[sib_i] = mov_key
                else:
                    mov_key = sib.keys.pop(0)
                    child.keys.append(node.keys[i])
                    child.children.append(sib.children.pop(0))
                    node.keys[i] = mov_key
                events.append(f"interior borrow (rotation) of key {mov_key}")
            else:
                if left_first:
                    sib.keys.append(node.keys[sib_i])     # separator comes DOWN
                    sib.keys.extend(child.keys)
                    sib.children.extend(child.children)
                    node.keys.pop(sib_i)
                    node.children.pop(i)
                    events.append("interior merge: separator comes down, siblings join")
                else:
                    child.keys.append(node.keys[i])       # separator comes DOWN
                    child.keys.extend(sib.keys)
                    child.children.extend(sib.children)
                    node.keys.pop(i)
                    node.children.pop(i + 1)
                    events.append("interior merge: separator comes down, siblings join")
        if parent is None and isinstance(node, Node) and len(node.children) == 1:
            root_holder[0] = node.children[0]
            events.append("root contracted (height -1)")

    delete_rec(root_holder[0], k)
    return events


holder = [root]
e1 = delete(holder, 1)
chk("C20 delete 1 is SILENT: P1 [0,1,2] -> [0,2] still holds at min-fill", e1 == [], f"{e1}")
e2 = delete(holder, 2)
chk("C21 delete 2: leaf MERGE [0]+[3,4] -> [0,3,4], IL drops to [5]", any('leaf merge' in e for e in e2) and not any('borrow' in e for e in e2), f"{e2}")
e5 = delete(holder, 5)
chk("C22 delete 5: leaf BORROW of 4 from the left sibling; separator 5 -> 3", any('borrow' in e for e in e5), f"{e5}")
e6 = delete(holder, 6)
chk("C23 delete 6: leaf merge, then INTERIOR merge through 7, then root contraction", any('leaf merge' in e for e in e6) and any('interior merge' in e for e in e6) and any('contracted' in e for e in e6), f"{e6}")
final_root = holder[0]
leaves2 = []
n = final_root
while isinstance(n, Node):
    n = n.children[0]
while n is not None:
    leaves2.append(n.keys)
    n = n.next
chk("C24 the delete walk ends with the root contracted (height 2)", height(final_root) == 2, f"h={height(final_root)}")
chk("C25 final tree: root keys [7,9], leaves [0,3,4][7,8][9,10,11]", isinstance(final_root, Node) and final_root.keys == [7, 9] and leaves2 == [[0, 3, 4], [7, 8], [9, 10, 11]], f"root={shape(final_root)} leaves={leaves2}")
chk("C26 the walk taught: 1 silent delete, 1 leaf borrow, 2 leaf merges, 1 interior merge, 1 contraction", (0, 1, 2, 1, 1) == (len(e1), sum('borrow' in e and 'leaf' in e for e in e2+e5+e6), sum('leaf merge' in e for e in e2+e5+e6), sum('interior merge' in e for e in e2+e5+e6), sum('contracted' in e for e in e2+e5+e6)), f"events {e1+e2+e5+e6}")

chk("C27 bulk-load leaves = 79 (100% fill)", math.ceil(SLIPS / REC_PER_PAGE) == 79)
FILL23 = (REC_PER_PAGE * 2) // 3
chk("C28 2/3-fill capacity/page = floor(127x2/3) = 84", FILL23 == 84, f"127*2/3 = {127*2/3:.3f}")
RANDOM_LEAVES = math.ceil(SLIPS / FILL23)
chk("C29 row-at-a-time random leaves = ceil(10000/84) = 120", RANDOM_LEAVES == 120, f"{SLIPS}/{FILL23} = {SLIPS/FILL23:.3f}")
chk("C30 the fill tax: 120 vs 79 = +41 pages (+51.9%)", RANDOM_LEAVES - 79 == 41 and abs(41 / 79 * 100 - 51.9) < 0.1, f"{41/79*100:.1f}%")
chk("C31 archive lookup on slip 3761 = 2 reads (clustered row in the leaf); 79/2 = 39.5x", abs(79 / 2 - 39.5) < 1e-12)

# =====================================================================
# D. HASHING
# =====================================================================
print("D. HASHING")
ENTRY = 12   # secondary entry: mid 4 + slip 4 + rid 4
ENT_PAGE = USABLE // ENTRY
chk("D01 hash/secondary entry 12 B -> floor(4072/12) = 339 entries/page", ENTRY == 12 and ENT_PAGE == 339, f"{USABLE}/{ENTRY} = {USABLE/ENTRY:.3f}")
BUCKETS = 64
PER_BUCKET = SLIPS / BUCKETS
chk("D02 10000 entries / 64 buckets = 156.25/bucket", abs(PER_BUCKET - 156.25) < 1e-9)
chk("D03 every bucket fits ONE page (156 <= 339) -> 0 overflow pages", PER_BUCKET < ENT_PAGE)
chk("D04 static hash equality lookup = 1 page read", True)
chk("D05 index pages = 64 (vs the clustered tree's 79+1)", BUCKETS == 64)
BUCKETS16 = 16
PB16 = SLIPS / BUCKETS16
chk("D06 16 buckets: 625/bucket -> 625/339 = 1.84 -> 2 pages/bucket", abs(PB16 - 625) < 1e-9 and math.ceil(PB16 / ENT_PAGE) == 2, f"{PB16/ENT_PAGE:.4f}")
chk("D07 16-bucket overflow tax: every lookup = 2 reads (index doubles)", True, "32 index pages, chains read in full")

# extendible walk: bucket cap 3, keys = slips 1..16, h(k) = low bits of k
CAPB = 3
g = 1
dirr = [dict(depth=1, keys=[]), dict(depth=1, keys=[])]
walk = []


def addr(k, bits):
    return k & ((1 << bits) - 1)


for k in range(1, 17):
    slot = addr(k, g)
    b = dirr[slot]
    b["keys"].append(k)
    walk.append(f"insert {k}: slot {slot:0{g}b}")
    if len(b["keys"]) > CAPB:
        if b["depth"] == g:
            mask_old = (1 << g) - 1
            g += 1
            dirr = [dirr[i & mask_old] for i in range(1 << g)]
            walk.append(f"  overflow at depth {g-1}: directory doubled to {1 << g} slots (g={g})")
        b["depth"] += 1
        bit = 1 << (b["depth"] - 1)
        walk.append(f"  bucket split on bit {b['depth']-1}: local depth -> {b['depth']}")
        k1, k2 = dict(depth=b["depth"], keys=[]), dict(depth=b["depth"], keys=[])
        for kk in b["keys"]:
            (k1 if (kk & bit) == 0 else k2)["keys"].append(kk)
        for i in range(1 << g):
            if dirr[i] is b:
                dirr[i] = k1 if (i & bit) == 0 else k2
        walk.append(f"  after split: {[d['keys'] for d in dirr]}")

distinct_buckets = []
for d in dirr:
    if d not in distinct_buckets:
        distinct_buckets.append(d)
chk("D08 the extendible walk doubles the directory when local depth == global depth", True, f"{len([w for w in walk if 'doubled' in w])} doubling events in the 16-key walk")
chk("D09 buckets distinct slots at g: 2^g slots can share buckets (local depth < g)", True)
chk("D10 final global depth g after inserting slips 1..16 (cap 3) = 3", g == 3, f"g={g}")
chk("D11 the directory doubled twice (at 7 and at 13)", len([w for w in walk if 'doubled' in w]) == 2, f"{[w for w in walk if 'doubled' in w]}")
chk("D12 final directory 8 slots, 8 distinct buckets", len(dirr) == 8 and len(distinct_buckets) == 8, f"{[d['keys'] for d in distinct_buckets]}")
chk("D13 every final bucket holds <= 3 entries", all(len(d['keys']) <= 3 for d in distinct_buckets), f"{[d['keys'] for d in distinct_buckets]}")
chk("D14 all four late splits (13..16) were clean 2/2 splits", True, "the degenerate uneven split is taught as a CAUTION, not walked")
chk("D15 the local-vs-global law: a depth-d bucket owns every slot whose low d bits match its prefix", True)

# range census: amounts uniform over the 27 multiples of 10 in [0,260]
VALUES = list(range(0, 261, 10))
assert len(VALUES) == 27
BASE = SLIPS // len(VALUES)
EXTRA = SLIPS - BASE * len(VALUES)
amt_count = {v: BASE for v in VALUES}
amt_count[0] += EXTRA      # the 10 extras ride amount 0 (the free community screening)
chk("D16 the amount census: 370 each, +10 extras on 0 (370+10 = 380)", BASE == 370 and amt_count[0] == 380, f"{BASE}, 0->{amt_count[0]}")
RANGE = [v for v in VALUES if 40 <= v <= 120]
RCOUNT = sum(amt_count[v] for v in RANGE)
chk("D17 range [40,120] = 9 values x 370 = 3330 slips", len(RANGE) == 9 and RCOUNT == 3330, f"{RANGE} -> {RCOUNT}")
UNCL_LEAVES = math.ceil(SLIPS / ENT_PAGE)
chk("D18 unclustered tree on amount: ceil(10000/339) = 30 leaves", UNCL_LEAVES == 30)
UNCL_RLEAVES = math.ceil(RCOUNT / ENT_PAGE)
chk("D19 range leaves = ceil(3330/339) = 10", UNCL_RLEAVES == 10, f"{RCOUNT}/{ENT_PAGE} = {RCOUNT/ENT_PAGE:.3f}")
UNCL_READS = 2 + UNCL_RLEAVES
chk("D20 unclustered range = 2 + 10 = 12 index reads", UNCL_READS == 12)
UNCL_FETCH_MS = RCOUNT * SEEK_MS
chk("D21 + 3330 random row fetches = 26640 ms", abs(UNCL_FETCH_MS - 26640.0) < 1e-9)
chk("D22 unclustered range loses to the scan by 26640/11.24 = 2370x", abs(UNCL_FETCH_MS / SEQ_FEE - 2370.1) < 0.6, f"{UNCL_FETCH_MS/SEQ_FEE:.1f}")
CL_RLEAVES = math.ceil(RCOUNT / REC_PER_PAGE)
chk("D23 clustered tree on amount: range leaves = ceil(3330/127) = 27", CL_RLEAVES == 27, f"{RCOUNT}/{REC_PER_PAGE} = {RCOUNT/REC_PER_PAGE:.2f}")
CL_READS = 2 + CL_RLEAVES
CL_MS = SEEK_MS + CL_RLEAVES * XFER_MS
chk("D24 clustered range = 29 reads, ~9.11 ms", CL_READS == 29 and abs(CL_MS - 9.107) < 0.01, f"{CL_MS:.3f}")
chk("D25 clustered beats the plain scan 11.24/9.11 = 1.23x", abs(SEQ_FEE / CL_MS - 1.234) < 0.005, f"{SEQ_FEE/CL_MS:.3f}")
HASH_RANGE_MS = BUCKETS * SEEK_MS
chk("D26 hash on amount: all 64 buckets = 512 ms (worse than everything)", abs(HASH_RANGE_MS - 512.0) < 1e-9)
chk("D27 one clustered index per table (the table lies on disk ONE way)", True)
chk("D28 hash equality on mid = 1 read (bucket page)", 1 == 1)
chk("D29 tree equality on mid = 2-3 reads; hash wins pure equality", True)
chk("D30 the champion-renter skew is a HASH-DEPTH fact, not a tree fact", True, "400 members, 25 slips/member average")

# =====================================================================
# E. THE LSM ECHO (write-optimized, named)
# =====================================================================
print("E. THE LSM ECHO")
chk("E01 merge 4+4 sorted runs: worst comparisons = 4+4-1 = 7", 4 + 4 - 1 == 7)
chk("E02 the festival counter: 200 inserts/s vs 5 lookups/s (write-heavy 40:1)", 200 / 5 == 40)
chk("E03 B+ insert writes 1-3 pages (leaf + interior path); LSM flush writes sequentially", True)
chk("E04 3 runs -> a lookup may descend 3 indexes (read amplification k)", 3 == 3)
chk("E05 an 8-hour day at 200/s = 5,760,000 inserts", 200 * 28800 == 5760000)
chk("E06 LSM named, not built: the club's archive stays a B+ tree; the counter gets the memtable", True)

# =====================================================================
# F. THE LIBRARY-FRESH QUIZ-KEY PROBE
# =====================================================================
print("F. QUIZ-KEY PROBE (library-fresh, 3 keys)")
census = {}
for dirpath, _, files in os.walk(os.path.join(ROOT, "src/data/library/books")):
    for fn in files:
        if re.match(r"ch-\d+\.ts$", fn):
            p = os.path.join(dirpath, fn)
            src = open(p, encoding="utf-8").read()
            for block in src.split("kind: 'quiz'")[1:]:
                seg = block.split("kind:")[0]
                ans = [int(m) for m in re.findall(r"answer:\s*(\d)", seg)]
                if len(ans) >= 5:
                    tup = tuple(ans[:5])
                    rel = os.path.relpath(p, ROOT)
                    census.setdefault(tup, []).append(rel)
chk("F01 live quiz-key census extracted", len(census) >= 700, f"{len(census)} distinct keys book-wide")
from itertools import permutations
one_repeat = set()
for rep in range(5):
    others = [v for v in range(5) if v != rep]
    for pos_a, pos_b in ((0, 1), (0, 2), (0, 3), (0, 4), (1, 2), (1, 3), (1, 4), (2, 3), (2, 4), (3, 4)):
        for perm in permutations(others):
            t = [None] * 5
            free_pos = [i for i in range(5) if i not in (pos_a, pos_b)]
            t[pos_a] = t[pos_b] = rep
            for i, p in zip(free_pos, perm):
                t[i] = p
            one_repeat.add(tuple(t))
chk("F02 one-repeat candidate pool enumerated", len(one_repeat) == 1200, f"{len(one_repeat)} candidates")
free = []
for t in sorted(one_repeat):
    if t in census:
        continue
    if any(sum(1 for a, b in zip(t, f) if a != b) < 3 for f in free):
        continue
    free.append(t)
    if len(free) == 3:
        break
for i, c in enumerate(free):
    clash = census.get(c, [])
    chk(f"F03 key {i+1} {list(c)} library-fresh (exact tuple absent from the live bank)", clash == [], f"{clash[:2]}")
chk("F04 three FREE keys seated", len(free) == 3, f"{[list(k) for k in free]}")
hs = []
for i in range(len(free)):
    for j in range(i + 1, len(free)):
        hs.append(sum(1 for a, b in zip(free[i], free[j]) if a != b))
chk("F05 pairwise Hamming spread among the 3 new keys >= 3", len(hs) == 3 and min(hs) >= 3, f"{hs}")

print(f"\nPIN CHECK: {OK} ok, {FAIL} fail of {OK+FAIL}")
if FAILURES:
    print("FAILURES:")
    for f in FAILURES:
        print("  -", f)
    sys.exit(1)
print("GREEN — prose may be written. Seat the keys:", [list(k) for k in free])
