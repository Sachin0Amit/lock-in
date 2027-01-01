# SEAT A — lesson 7.1 'The Operator Cost Census' (id `db-operator-cost-census`)

Read `COMMON_SPEC.md` + `GROUND.md` first. Your lesson = section 7.1 of the
DBMS book (the file will be ch-07.ts of
src/data/library/books/computer-science/database-management-systems/).

- number: '7.1', title: 'The Operator Cost Census', id: 'db-operator-cost-census'
- prerequisites: ['db-ordered-vs-hashed', 'db-relations-tuples-keys']
- concepts (pin): 'query cost', 'page reads', 'linear scan', 'binary search',
  'external merge sort', 'materialization', 'pipelining'
- YOUR quiz key: **[2, 4, 0, 2, 3]** — arrange options so the correct answers
  sit at these indices.

## Outline (every number pinned by pin_check_db7.py 107/107 — recompute in v-db7A.ts)

1. Opening: the counter asks "the fees of member m200". Ch.6 bought the pages
   and the tree; ch.7 asks what a QUESTION costs. The currency: page reads
   (8 ms random vs 0.041 ms sequential — the 11.24 ms scan law).
2. The scan operator: linear scan 79 reads; binary search on the sorted fee
   file ceil(log2(80)) = 7 reads (ch.6 carryover).
3. Selection op census (three predicate shapes): point on slip via tree =
   2 reads (16 ms); equality on mid via hash = 1 + 25 = 26 reads (208 ms —
   rows scattered, fee is clustered on slip); range on amount: scan 79 reads
   = 11.24 ms vs the unclustered tree path 2 + ceil(2220/339) = 7 leaves →
   9 index reads + 2,220 scattered fetches = 2,229 reads = 17,832 ms — the
   scan wins 1,586x. THE TRAP: an index is not automatically faster.
4. Sorting: external merge sort of the 79-page fee file on mid — phase 1:
   read+write 79+79 = 158 I/Os, ceil(79/63) = 2 runs; phase 2: one merge
   (2 runs <= 63), 158 I/Os; total 316 I/Os = 12.96 ms sequential. The SKS
   formula 2b(ceil(log_(M-1)(b/M))+1) = 316. The federation echo: 1,575
   pages → 25 runs → one merge pass → 6,300 I/Os; recursion (extra merge
   passes) starts only past M(M-1) = 4,032 pages.
5. Aggregation without sorting: SUM(amount) GROUP BY mid three ways — sort
   316 I/Os; hash partition 3 x 79 = 237 I/Os; the pool-aware in-memory
   census (400 groups x 12 B = 4.8 KB fits the pool) = 79 reads. The
   honest beat: the engine is smarter than the textbook first-cut.
6. The evaluation pipeline: materialization vs pipelining. The 10,000-row
   intermediate = 79 pages, write+read = 158 I/Os of tax; pipelining pays 0.
   Projection pushdown shrinks rows to 24 B → 169/page → 60 pages → the tax
   drops to 120 I/Os.
7. The cost model's honesty: CPU ignored, the buffer-pool law from 6.1
   (re-references are free when the pool holds them), the random-vs-
   sequential duality; the census table of every operator cost.

## Figure plan (>= 4 body figures, exactly 3 solution figures)

Body: (1) the operator pipeline diagram (scan → select → join → project with
page counts); (2) the external-merge-sort run diagram (79 pages → 2 runs →
1 merge pass, I/Os labeled); (3) the access-path cost ladder for the three
predicate shapes (reads: 2 / 26 / 79 vs 2,229); (4) materialization vs
pipelining (the 158-I/O tax vs 0). Solutions: a run-diagram sketch, a
hash-bucket sketch, a cost-ladder sketch.
