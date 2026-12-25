# SPEC seat B — lesson 6.2 'B+ Trees: the Structure Disk Wants'

id `db-b-plus-trees`, number `6.2`, title `B+ Trees: the Structure Disk Wants`.
prerequisites: `["db-page-discipline"]`.
Quiz key (PINNED): **[0, 1, 3, 0, 4]**.
concepts (6-8): B+ tree, fanout, search-key discrimination, leaf split, copy-up versus move-up, borrow and merge, bulk loading, the height bound.
sources: ["cs-db-sks7e-ch9-10", "cs-db-gate-s9", "cs-db-ugcnet-u4"].

## Outline (headings in this order)
1. Seven Reads Is Still Seven Too Many — the B+ tree definition (data in leaves, separators in interiors, linked leaves); F1 the archive tree (root + 79 leaves, height 2, 628 B root).
2. The Fanout Arithmetic — 8k + 4 <= 4072 -> k = 508, fanout 509; why multiway beats binary (one page buys 509 branches, not 2); the height-capacity table (2/3/4 levels -> 64,643 / 32,903,287 / 16,747,773,083); the derivation.
3. The Archive Tree, Measured — 79 leaves, height 2, root 628 B = 15.3%; the FEDERATION 200,000 -> 1575 leaves, 4 level-1 nodes, height 3, 3 reads vs 1575 = 525x; a billion rows needs height 4; F2 the federation descent.
4. The Teaching Tree: Inserts — max 4 pointers / max 3 entries / min 2-2, root exempt; the walk 1..10 ascending: 4 leaf splits (4, 6, 8, 10), FIRST-right-key COPIES up, interior split at 10 with MIDDLE key 7 MOVING up, root created at 4, replaced at 10; final root [7], interiors [3,5]/[9], leaves [1,2][3,4][5,6][7,8][9,10]; slack inserts 0 and 11; F3 the split sequence 3 panels; the convention WARN callout (Silberschatz n-pointers vs GATE order p).
5. The Teaching Tree: Deletes — delete 1 silent ([0,1,2] -> [0,2]); delete 2 -> leaf merge [0,3,4], IL [5]; delete 5 -> leaf borrow of 4, separator 5 -> 3; delete 6 -> leaf merge + interior merge (7 comes DOWN) + root contraction -> height 2; final root [7,9], leaves [0,3,4][7,8][9,10,11]; F4 the delete walk 3 panels; borrow-before-merge rule.
6. Filling the Leaves — bulk load 100% = 79 leaves vs row-at-a-time 2/3 fill = 84/page -> 120 leaves, +41 pages +51.9%; lookup slip 3761 = 2 reads, 39.5x; F5 fill bars.
7. The Exam Corner — GATE bankers (max/min keys at height h, the split sequence, which key moves up); UGC-NET; university internals; the exam callout.

Figure plan: F1 archive tree, F2 height-capacity ladder figure, F3 insert walk (3 panels), F4 delete walk (3 panels), F5 fill-factor bars. Solution figures: S1 leaf-split anatomy ([1,2,3]+4 -> [1,2][3,4] copy-up 3), S2 interior-split anatomy ([3,5,7,9] + 5 ptrs -> left [3,5], up 7, right [9]), S3 the borrow/merge decision flow.
Exercise arcs: L1 zones/what lives where; L2 k for a 1024 B page (8k+4 <= 1000 -> k 124, fanout 125), archive levels; L3 height-3 product, federation leaves, ratios; L4 walk inserts 1..8 (shape after 8: root [3,5,7], leaves [1,2][3,4][5,6][7,8]... per engine), copy-up vs move-up, delete-2 merge; L5 max keys at height h for fanout 509, 2/3-fill for 20,000 rows (ceil(20000/84) = 239), ascending inserts never underflow; L6 8 B keys + 8 B ptrs (8k+8 <= 4072 -> k 508... recompute: (4072-8)/16 = 254, fanout 255), the root-splits-twice design, 90%-fill bulk (ceil(10000/114) = 88).

Output paths: engine `v-db6B.ts`, part `part-db6B.ts`. Engine first (it SIMULATES the tree), run green, then the part. Save often.
