# GROUND — DBMS ch.7 'Query Processing and Optimization' (EXAM-GAP LANE RUN 64, job 555249, 2027-01-01)

## The world (the ch.6 archive carried forward — pin_check_db7.py 107/107 ALL GREEN pre-prose)

The club's BCNF archive on the office machine (10 seasons, **10,000 fee rows** on
**79 pages** clustered on slip; **400 members** on **4 pages** stored in mid order;
120 films on 2 pages; 3-row hallinfo on 1 page; page 4096 B, usable 4072 B;
buffer pool **M = 64 pages**; random read **8 ms**, sequential **0.041 ms/page**;
B+ tree on slip: fanout 509, height 2, lookup **2 reads**; hash on mid: 64 buckets,
339 entries/page, equality bucket **1 read**; amount histogram: 27 multiples of 10
in [0,260], **370 per value**, **380 at 0**; exactly **25 slips per member**).

NEW PINS this chapter (computed and asserted by pin_check_db7.py):
- the city census: **Pune 120, Delhi 110, Nashik 90, Mumbai 80** (sum 400).
- amount > 200: 6 values × 370 = **2,220 slips**, selectivity **0.222**.

## The three lessons

1. **7.1 'The Operator Cost Census'** — id `db-operator-cost-census`
   - scan 79 reads = 8 + 79×0.041 = **11.24 ms**; tree point lookup 2 reads = **16 ms**;
     hash equality on mid = 1 + 25 = **26 reads** (208 ms wall, rows scattered);
     σ_amount>200: scan **79** vs the unclustered tree path 2 + ceil(2220/339) = 7 leaves
     → **9 index reads + 2,220 fetches = 2,229 reads** (17,832 ms) — the scan wins **1,586x**;
   - external merge sort of fee on mid: runs ceil(79/63) = **2**, cost **316 I/Os**
     (158 R + 158 W), **12.96 ms**; federation (1,575 pages): 25 runs, one merge pass,
     **6,300 I/Os**; the no-recursion bound **M(M−1) = 4,032 pages**;
   - aggregation SUM GROUP BY mid: sort 316 / hash **237** (= 3×79) / the pool-aware
     in-memory census **79** (400 groups = 4.8 KB fits);
   - materialization tax: the 10,000-row intermediate = **79 pages**, write+read
     **158 I/Os**; pipelined = 0; projection (24-B rows, 169/page, 60 pages) cuts the
     tax to **120 I/Os**.

2. **7.2 'Join Algorithms Compared'** — id `db-join-algorithms-compared`
   - the join fee ⋈ member on mid outputs **10,000 rows**;
   - tuple-wise: fee outer **40,079** (79 + 10,000×4), member outer **31,604**;
   - page-wise: fee outer **395**, member outer **320**;
   - pool-aware block nested loop: fee outer 79 + ceil(79/62)×4 = **87**;
     member outer 4 + ceil(4/62)×79 = **83** (the outer-fits special case = M+N) — member leads;
   - indexed nested loop (tree on member.mid, c = 2; member index 203 entries/leaf,
     2 leaves): 79 + 20,000 = **20,079**;
   - sort-merge: 316 + 83 = **399**; pre-sorted **83**;
   - hash join: 3 × 83 = **249** (63 partitions, fee/partition ceil = 2 ≤ 62, no recursion);
   - federation echo: member 8,000 rows = **71 pages**; block loop member-outer
     **3,221** vs fee-outer **3,421**; hash **4,938**; pre-sorted merge **1,646**;
     sort-merge first cut **8,230**.

3. **7.3 'The Optimizer's Transformation Rules'** — id `db-optimizer-transform-rules`
   - plan space: 3 relations → **6 left-deep orders**, **12 join trees** (3! × Catalan(2));
   - the spine query π_mname(σ_amount>200(fee ⋈ member)):
     P0 join-first materialized 87 + 158 = **245**, pipelined **87**;
     P1 pushdown pipelined tuple-wise 79 + 2,220×4 = **8,959** (**4.47x** over 40,079);
     P2 tree path **2,229** — priced and REJECTED (the ch.6 trap inside the optimizer);
     P3 projection pushdown materialized 87 + 120 = **207** (the tax cut 158 → 120);
   - the Pune variant: σ_mcity='Pune' selects **120 of 400 (0.3)**; the mcity tree
     (203 entries/leaf, 2 leaves) gives 3 + 120 = **123 reads** — the optimizer keeps
     the **4-page scan**;
   - the estimate law: n1×n2/max(V1,V2) = 10,000×400/400 = **10,000** (exact on the
     uniform census); histogram = the 27-bar amount census; **Selinger 1979, System R**.

## Quiz keys (PINNED, probed FREE vs the live 1,216-lesson / 864-distinct census)

- 7.1 (seat A) **[2, 4, 0, 2, 3]**
- 7.2 (seat B) **[1, 0, 1, 4, 2]**
- 7.3 (seat C) **[0, 3, 2, 4, 0]**
Pairwise Hamming 5/5/4; distinct from all 30 DBMS keys and the whole library.

## Sources (the reference-scan law: 2+ independent references, one a real book)

- **SKS 7e** (Silberschatz, Korth, Sudarshan, Database System Concepts 7e) — the
  banked Drive book (docs/research/CS_TOC_SURVEY.md cs-11): the arc carries query
  processing and optimization as the two chapters after storage/indexing — study-
  never-reproduce, every register OUR OWN on the archive world.
- **GATE 2026 CSE syllabus PDF** (official, gate2026.iitg.ac.in/doc/GATE2026_Syllabus/
  CS_2026_Syllabus.pdf, fetched LIVE 2027-01-01): Section 9 Databases verbatim —
  "ER-model. Relational model: relational algebra, tuple calculus, SQL. Integrity
  constraints, normal forms. File organization, indexing (e.g., B and B+ trees).
  Transactions and concurrency control." (the query-processing topics ride the
  file-organization/indexing + relational-model lines — the exam's cost/join
  problems sit inside them).
- **Georgia Tech CS-4420 join slides** (faculty.cc.gatech.edu/~jarulraj/courses/
  4420-f20/slides/20-joins.pdf, fetched LIVE 2027-01-01): the cost formulas
  corroborated — naive M+(m×N); block M+⌈M/(B−2)⌉×N with the M+N outer-fits case;
  index M+(m×C); merge sort+(M+N); hash 3×(M+N).

SOURCE_LOG key: `cs-db-ch07-ground` (added at ship).
