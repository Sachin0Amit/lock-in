# SPEC seat A — lesson 6.1 'The Page Discipline'

id `db-page-discipline`, number `6.1`, title `The Page Discipline`.
prerequisites: `["db-when-to-stop-normalizing", "db-relations-tuples-keys"]`.
Quiz key (PINNED): **[0, 1, 1, 4, 3]** — arrange options so the correct
answers sit at these indices.
concepts (6-8): the page discipline, fixed-width record layout, slot
directory, heap versus sorted file, sequential versus random I/O, the
buffer pool, the normalization dividend in I/Os.
sources: ["cs-db-sks7e-ch9-10", "cs-db-gate-s9", "cs-db-ugcnet-u4"].

## Outline (headings in this order)
1. The Club Buys a Machine — pages 4096 B, header 24, usable 4072; why fixed pages.
2. Laying the Fee Table Down — the 32 B record field by field (roman list), the floor derivation (127/page, 8 B slack), the four-table census table, F2 page stacks.
3. The I/O Census — 8 ms anatomy (seek 5 + rotation 2.4 + transfer 0.6), 11.24 vs 632 ms = 56.2x, F3 cost bars + exam callout.
4. Heap versus Sorted — scan 79 vs binary search ceil(log2(80)) = 7 reads (11.3x), F4 probe ladder, the insert-shift weakness.
5. The Buffer Pool — 64 pages = 256 KiB; 5 passes: 395 vs 79 reads, 316 saved; F5 timeline; the warn callout (a scan re-references nothing).
6. The Normalization Dividend, Priced in I/Os — Cara's move = 2 I/Os; the insight callout joining ch.5's cell census to ch.6's page census.
7. What the Page Cannot Give — 7 reads is still 7 arm movements; the B+ tree doorstep; exam callout.

Figure plan: F1 page anatomy (header/slots/slack), F2 archive page stacks (79+4+2+1 = 86, 344.0 KiB), F3 the 56.2x bars + the 8 ms decomposition, F4 heap vs sorted + probes, F5 pool timeline. Solution figures: S1 byte map, S2 probe ladder, S3 pool ledger.
Exercise arcs: L1 record fields/page parts; L2 records-page floor, member pages (last page 2184 B), KiB totals; L3 scan-vs-random, binary-search bound, 20-season 158 pages (last 61 rows); L4 pool ledger, scan hit-rate 0, Cara's 2-I/O walk; L5 pool-rule proof, transfer-rate crossover (t < 624/79 ≈ 7.9 ms/page ≈ 0.52 MB/s); L6 variable-width redesign (22.5 B avg, directory tax, ~161-181 vs 127), federation design (1575 fee pages, 1623 total ≈ 6.34 MiB, fee = 97.0%).

Output paths: engine `v-db6A.ts`, part `part-db6A.ts`. Engine first, run green, then the part. Save often.
