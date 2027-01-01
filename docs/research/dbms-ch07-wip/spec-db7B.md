# SEAT B — lesson 7.2 'Join Algorithms Compared' (id `db-join-algorithms-compared`)

Read `COMMON_SPEC.md` + `GROUND.md` first. Your lesson = section 7.2 of the
DBMS book (the file will be ch-07.ts of
src/data/library/books/computer-science/database-management-systems/).

- number: '7.2', title: 'Join Algorithms Compared', id: 'db-join-algorithms-compared'
- prerequisites: ['db-operator-cost-census', 'db-page-discipline']
- concepts (pin): 'nested-loop join', 'block nested loop', 'indexed nested loop',
  'sort-merge join', 'hash join', 'join cost'
- YOUR quiz key: **[1, 0, 1, 4, 2]** — arrange options so the correct answers
  sit at these indices.

## Outline (every number pinned by pin_check_db7.py 107/107 — recompute in v-db7B.ts)

1. Opening: 7.1 priced the small operators; the big one is the join. The
   season audit joins fee (10,000 rows / 79 pages) to member (400 rows /
   4 pages) on mid; every fee matches exactly one member → 10,000 output
   rows. Buffer pool M = 64.
2. Tuple-wise nested loop: fee outer = 79 + 10,000 × 4 = 40,079 reads
   (≈ 5.3 minutes at 8 ms); member outer = 4 + 400 × 79 = 31,604.
3. Page-wise block loop: fee outer 79 × 4 + 79 = 395; member outer
   4 × 79 + 4 = 320.
4. THE POOL LAW (the lesson's crown): the formula b_outer +
   ceil(b_outer/(M−2)) × b_inner. Fee outer: 79 + ceil(79/62) × 4 = 79 + 8
   = 87. Member outer: 4 + ceil(4/62) × 79 = 4 + 79 = 83 (the outer-fits
   special case: when b_outer <= M−2 the cost is exactly b_outer + b_inner).
   Member leads by 4 reads — the smaller relation leads.
5. Indexed nested loop: build the tree on member.mid (203 entries/leaf,
   2 leaves, lookup c = 2): 79 + 10,000 × 2 = 20,079 — LOSES to 83 here.
   The honest framing: the index variant wins when the inner is huge and the
   pool cannot hold it.
6. Sort-merge join: fee is clustered on slip, NOT mid → sort first (316
   I/Os from 7.1) + merge (79 + 4 = 83) = 399; the pre-sorted dividend: if
   the season loader had loaded fee in mid order, the join = 83 only — the
   cheapest of all; sorted output is a free ORDER BY/GROUP BY.
7. Hash join: partition both on h(mid) into 63 buckets: read+write both
   sides (2 × 83 = 166) + probe (83) = 3 × 83 = 249; fee per partition
   ceil(79/63) = 2 pages <= 62 → no recursive partitioning; build side =
   the smaller (member).
8. The federation echo (200,000 slips / 1,575 pages; member 8,000 rows /
   71 pages): block loop member-outer 71 + ceil(71/62) × 1575 = 3,221 vs
   fee-outer 71-outer... fee-outer = 1575 + ceil(1575/62) × 71 = 3,421;
   hash 3 × 1,646 = 4,938; pre-sorted merge 1,646; sort-merge first cut
   6,300 + 284 + 1,646 = 8,230. The verdict ladder table.
9. The verdict: on the archive the pool-aware block loop (83) wins; each
   algorithm has its own scale where it wins — the exam's question is
   "which algorithm when", answered by the cost formulas, not by loyalty.

## Figure plan (>= 4 body figures, exactly 3 solution figures)

Body: (1) the tuple-vs-page nested-loop diagram; (2) the pool chunk diagram
(62 + 2 slots, the two member rescans); (3) the sort-merge two-run merge
diagram; (4) the hash partition diagram (63 buckets, build + probe) and/or
the verdict ladder (a stepped ladder of reads: 40,079 / 20,079 / 399 / 249 /
87 / 83 — no lying linear axis; use a stepped-ladder or labeled rows).
Solutions: a chunk sketch, a merge sketch, a ladder sketch.
