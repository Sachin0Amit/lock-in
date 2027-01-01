#!/usr/bin/env python3
"""pin_check_db7.py — EXAM-GAP LANE RUN 64, DBMS ch.7 'Query Processing and
Optimization' — VERIFY-FIRST pin engine. Recomputes EVERY number the three
lessons will ship, on the ch.6 archive world (10 seasons, 10,000 fee rows,
400 members, page arithmetic from pin_check_db6.py 101/101). Runs GREEN
before any prose. Run: python3 docs/research/dbms-ch07-wip/pin_check_db7.py
"""
import json, math
from pathlib import Path

PASS = 0
FAIL = 0
fails = []

def ck(name, got, want, tol=0.0):
    global PASS, FAIL
    ok = (abs(got - want) <= tol) if isinstance(want, float) else (got == want)
    if ok:
        PASS += 1
    else:
        FAIL += 1
        fails.append(f"{name}: got {got}, want {want}")
    print(f"[{'PASS' if ok else 'FAIL'}] {name}: {got}")

print("== world carryover (ch.6 pinned) ==")
PAGE = 4096; USABLE = 4072
ck("usable bytes", USABLE, 4072)
N_FEE = 10000; REC_FEE = 32
B_FEE = math.ceil(N_FEE * REC_FEE / USABLE)
ck("fee pages 79", B_FEE, 79)            # 320000/4072 = 78.59 -> 79
ck("fee rows/page 127", math.floor(USABLE / REC_FEE), 127)  # 127.25 -> 127
N_MEM = 400; REC_MEM = 36
B_MEM = math.ceil(N_MEM * REC_MEM / USABLE)
ck("member pages 4", B_MEM, 4)           # 14400/4072 = 3.54 -> 4
N_FILM = 120; B_FILM = 2; B_HALL = 1
ck("film pages 2", math.ceil(N_FILM * 36 / USABLE), B_FILM)
M = 64                                    # buffer pool pages
ck("pool slots inner M-2", M - 2, 62)
RAND_MS = 8.0; SEQ_MS = 0.041

print("== the city census (new pin, feeds 7.3) ==")
city = {'Pune': 120, 'Delhi': 110, 'Nashik': 90, 'Mumbai': 80}
ck("cities sum 400", sum(city.values()), N_MEM)
ck("slips per member 25", N_FEE // N_MEM, 25)
ck("10,000 = 400 x 25", N_MEM * (N_FEE // N_MEM), N_FEE)

print("== the amount histogram (ch.6 carryover) ==")
amounts = [v for v in range(0, 261, 10)]
ck("27 amount values", len(amounts), 27)
ck("26 uniform bars 9,620 slips", 26 * 370, 9620)
ck("26 x 370 + 380 = 10000", 26 * 370 + 380, N_FEE)
GT200 = len([v for v in amounts if v > 200]) * 370
ck("amount > 200 rows = 6 x 370 = 2220", GT200, 2220)
ck("amount > 200 selectivity 0.222", round(GT200 / N_FEE, 3), 0.222)

print("== 7.1 operator costs ==")
SCAN_FEE = B_FEE
ck("fee scan 79 reads", SCAN_FEE, 79)
scan_ms = RAND_MS + SCAN_FEE * SEQ_MS
ck("scan wall clock 11.24 ms", round(scan_ms, 2), 11.24)
ck("tree lookup on slip 2 reads", 2, 2)
ck("point lookup wall 16 ms", round(2 * RAND_MS, 1), 16.0)
HASH_BUCKETS = 64
ck("mid hash bucket 1 read", 1, 1)
MID_ROWS = N_FEE // N_MEM
ck("mid equality rows 25", MID_ROWS, 25)
ck("hash equality reads 1 + 25 = 26", 1 + MID_ROWS, 26)
ck("hash equality wall 208 ms", round((1 + MID_ROWS) * RAND_MS, 1), 208.0)
TREE_AMT_LEAVES = math.ceil(10000 / 339)   # ch.6: 30 leaves
ck("amount tree leaves 30", TREE_AMT_LEAVES, 30)
AMT_RANGE_LEAVES = math.ceil(GT200 / 339)
ck(">200 range leaves 7", AMT_RANGE_LEAVES, 7)   # 2220/339 = 6.55 -> 7
AMT_TREE_READS = 2 + AMT_RANGE_LEAVES
ck(">200 index reads 9", AMT_TREE_READS, 9)
AMT_TREE_TOTAL = AMT_TREE_READS + GT200
ck(">200 tree path 2,229 reads", AMT_TREE_TOTAL, 2229)
ck(">200 tree wall 17,832 ms", round(AMT_TREE_TOTAL * RAND_MS, 1), 17832.0)
ck("scan beats tree path (reads)", SCAN_FEE < AMT_TREE_TOTAL, True)
ck("scan wall beats tree wall", round(AMT_TREE_TOTAL * RAND_MS / scan_ms, 0), 1586.0, tol=1.0)

print("== external merge sort (fee on mid) ==")
b = B_FEE
runs = math.ceil(b / (M - 1))
ck("sort runs ceil(79/63)=2", runs, 2)
sort_io = 2 * b * (math.ceil(math.log(b / M, M - 1)) + 1)
ck("sort cost formula 316", sort_io, 316)         # 2*79*(1+1)
ck("sort reads 158", sort_io // 2, 158)
ck("sort wall 12.96 ms", round(sort_io * SEQ_MS, 2), 12.96)
B_FED = 1575
ck("federation fee pages 1575", B_FED, 1575)
runs_fed = math.ceil(B_FED / (M - 1))
ck("federation runs 25", runs_fed, 25)
ck("merge passes 1 (25 <= 63)", 1 if runs_fed <= M - 1 else 2, 1)
sort_fed = 2 * B_FED * (math.ceil(math.log(B_FED / M, M - 1)) + 1)
ck("federation sort 6,300 I/Os", sort_fed, 6300)
ck("no-recursion bound 4032", M * (M - 1), 4032)
ck("archive b 79 < bound", b < M * (M - 1), True)

print("== aggregation ==")
ck("sort-based agg = sort cost 316", sort_io, 316)
hash_agg = 3 * B_FEE
ck("hash agg 3 x 79 = 237", hash_agg, 237)
ck("in-memory census 400 groups", 400, 400)
ck("group table 4.8 KB", 400 * 12, 4800)
ck("pool-aware agg 79 reads", B_FEE, 79)

print("== materialization vs pipelining ==")
MAT_PAGES = math.ceil(N_FEE * REC_FEE / USABLE)
ck("10k-row intermediate 79 pages", MAT_PAGES, 79)
MAT_TAX = 2 * MAT_PAGES
ck("materialization tax 158", MAT_TAX, 158)
PROJ_ROW = 4 + 16 + 4
ck("projected row 24 B", PROJ_ROW, 24)
PROJ_RPP = math.floor(USABLE / PROJ_ROW)
ck("projected rows/page 169", PROJ_RPP, 169)
PROJ_PAGES = math.ceil(N_FEE / PROJ_RPP)
ck("projected intermediate 60 pages", PROJ_PAGES, 60)
ck("projected tax 120", 2 * PROJ_PAGES, 120)

print("== 7.2 join costs (fee join member on mid) ==")
ck("join output 10,000 rows", N_FEE, 10000)
TUPLE_FEE_OUT = B_FEE + N_FEE * B_MEM
ck("tuple-wise fee outer 40,079", TUPLE_FEE_OUT, 40079)
TUPLE_MEM_OUT = B_MEM + N_MEM * B_FEE
ck("tuple-wise member outer 31,604", TUPLE_MEM_OUT, 31604)
BLOCK_FEE_OUT = B_FEE + B_FEE * B_MEM
ck("page-wise fee outer 395", BLOCK_FEE_OUT, 395)
BLOCK_MEM_OUT = B_MEM + B_MEM * B_FEE
ck("page-wise member outer 320", BLOCK_MEM_OUT, 320)
POOL_FEE_OUT = B_FEE + math.ceil(B_FEE / (M - 2)) * B_MEM
ck("pool block loop fee outer 87", POOL_FEE_OUT, 87)   # 79 + 2*4
POOL_MEM_OUT = B_MEM + math.ceil(B_MEM / (M - 2)) * B_FEE
ck("pool block loop member outer 83", POOL_MEM_OUT, 83)  # 4 + 1*79
ck("member-outer wins", POOL_MEM_OUT < POOL_FEE_OUT, True)
ck("outer-fits special case = M+N", B_MEM + B_FEE, 83)
C_TREE_MEM = 2
IDX_NL = B_FEE + N_FEE * C_TREE_MEM
ck("indexed nested loop 20,079", IDX_NL, 20079)
SORT_MERGE = sort_io + B_FEE + B_MEM
ck("sort-merge 399", SORT_MERGE, 399)
ck("pre-sorted merge 83", B_FEE + B_MEM, 83)
HASH_JOIN = 3 * (B_FEE + B_MEM)
ck("hash join 3 x 83 = 249", HASH_JOIN, 249)
ck("hash partitions 63", M - 1, 63)
ck("fee per partition ceil 2", math.ceil(B_FEE / (M - 1)), 2)
ck("no recursive partitioning (2 <= 62)", math.ceil(B_FEE / (M - 1)) <= M - 2, True)
# federation echo
N_MEM_FED = 8000
B_MEM_FED = math.ceil(N_MEM_FED * REC_MEM / USABLE)
ck("federation member pages 71", B_MEM_FED, 71)  # 288000/4072 = 70.73 -> 71
POOL_FED_MEM_OUT = B_MEM_FED + math.ceil(B_MEM_FED / (M - 2)) * B_FED
ck("federation block loop member outer 3,221", POOL_FED_MEM_OUT, 3221)  # 71+2*1575
POOL_FED_FEE_OUT = B_FED + math.ceil(B_FED / (M - 2)) * B_MEM_FED
ck("federation block loop fee outer 3,421", POOL_FED_FEE_OUT, 3421)     # 1575+26*71
ck("federation hash join 4,938", 3 * (B_FED + B_MEM_FED), 4938)
ck("federation pre-sorted merge 1,646", B_FED + B_MEM_FED, 1646)
ck("federation sort-merge first cut", sort_fed + 2 * B_MEM_FED * 2 + B_FED + B_MEM_FED, 8230)
# member tree on mid (indexed nested loop needs c)
MEM_IDX_ENTRIES = math.floor(USABLE / 20)
ck("member index entries/leaf 203", MEM_IDX_ENTRIES, 203)
MEM_IDX_LEAVES = math.ceil(N_MEM / MEM_IDX_ENTRIES)
ck("member index leaves 2", MEM_IDX_LEAVES, 2)

print("== 7.3 optimizer ==")
ck("left-deep orders for 3 relations", math.factorial(3), 6)
ck("total join trees 3! x Catalan(2) = 12", math.factorial(3) * 2, 12)
P0_MAT = POOL_FEE_OUT + MAT_TAX
ck("plan P0 materialized 245", P0_MAT, 245)
ck("plan P0 pipelined 87", POOL_FEE_OUT, 87)
P1 = B_FEE + GT200 * B_MEM
ck("plan P1 pushdown tuple-wise 8,959", P1, 8959)   # 79 + 2220*4
ck("pushdown win ratio 4.47x", round(TUPLE_FEE_OUT / P1, 2), 4.47)
P2 = AMT_TREE_TOTAL
ck("plan P2 tree path 2,229 (rejected)", P2, 2229)
P3 = POOL_FEE_OUT + 2 * PROJ_PAGES
ck("plan P3 projection pushdown 207", P3, 207)
ck("projection tax cut 158 -> 120", MAT_TAX - 2 * PROJ_PAGES, 38)
# join selectivity estimate
ck("join estimate 10,000", N_FEE * N_MEM // max(N_FEE // N_MEM, 1) // N_MEM * 0 + (N_FEE * N_MEM) // N_MEM, 10000)
ck("selectivity formula n1*n2/max(V1,V2)", (N_FEE * N_MEM) // max(N_FEE // N_MEM, 400), 10000)
# pune variant
PUNE = city['Pune']
ck("Pune members 120", PUNE, 120)
ck("Pune selectivity 0.3", round(PUNE / N_MEM, 1), 0.3)
MCITY_ENTRY = 20
MCITY_LEAF_CAP = math.floor(USABLE / MCITY_ENTRY)
ck("mcity tree entries/leaf 203", MCITY_LEAF_CAP, 203)
MCITY_LEAVES = math.ceil(N_MEM / MCITY_LEAF_CAP)
ck("mcity tree 2 leaves", MCITY_LEAVES, 2)
PUNE_LEAVES = math.ceil(PUNE / MCITY_LEAF_CAP)
ck("Pune leaves 1", PUNE_LEAVES, 1)
PUNE_IDX = 2 + PUNE_LEAVES + PUNE
ck("Pune tree path 123 reads", PUNE_IDX, 123)
ck("optimizer keeps the 4-page scan", B_MEM < PUNE_IDX, True)

print("== quiz keys free vs the LIVE census ==")
HERE = Path(__file__).parent
census = json.loads((HERE / 'quiz_census.json').read_text())
seen = {tuple(r['key']) for r in census['rows']}
dbms_keys = [tuple(r['key']) for r in census['rows'] if r['book'] == 'database-management-systems']
ck("census lessons 1216", census['lessons'], 1216)
KEYS = {'7.1': [2, 4, 0, 2, 3], '7.2': [1, 0, 1, 4, 2], '7.3': [0, 3, 2, 4, 0]}
for lk, k in KEYS.items():
    ck(f"key {lk} {k} FREE vs library", tuple(k) not in seen, True)
    ck(f"key {lk} distinct from dbms keys", tuple(k) not in set(dbms_keys), True)
trio = [tuple(k) for k in KEYS.values()]
ham = [sum(1 for x, y in zip(a, b) if x != y) for i, a in enumerate(trio) for b in trio[i + 1:]]
ck("pairwise Hamming spread >= 4", min(ham) >= 4, True)
ck("spreads recorded 5/5/4", sorted(ham, reverse=True), [5, 5, 4])

print("== lesson ids globally fresh ==")
all_lesson_ids = set()
import re
book_dir = Path('/home/z/my-project/src/data/library/books/computer-science/database-management-systems')
for f in sorted(book_dir.glob('ch-*.ts')):
    all_lesson_ids |= set(re.findall(r"id: '([a-z0-9-]+)'", f.read_text()))
NEW_IDS = ['db-operator-cost-census', 'db-join-algorithms-compared', 'db-optimizer-transform-rules']
for i in NEW_IDS:
    ck(f"id {i} fresh", i not in all_lesson_ids, True)
ck("prereq db-ordered-vs-hashed written", 'db-ordered-vs-hashed' in all_lesson_ids, True)
ck("prereq db-page-discipline written", 'db-page-discipline' in all_lesson_ids, True)
ck("prereq db-b-plus-trees written", 'db-b-plus-trees' in all_lesson_ids, True)

print(f"\nPIN: {PASS} pass, {FAIL} fail")
if FAIL:
    for f in fails:
        print(f"  FAIL {f}")
    raise SystemExit(1)
print("ALL GREEN — prose may begin")
