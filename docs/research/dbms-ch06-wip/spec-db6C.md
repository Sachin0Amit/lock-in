# SPEC seat C — lesson 6.3 'Ordered versus Hashed Indexing'

id `db-ordered-vs-hashed`, number `6.3`, title `Ordered versus Hashed Indexing`.
prerequisites: `["db-page-discipline", "db-b-plus-trees"]`.
Quiz key (PINNED): **[0, 1, 4, 2, 0]**.
concepts (6-8): static hashing, bucket arithmetic, extendible hashing, directory doubling, clustered versus unclustered, the range-scan trap, the LSM echo.
sources: ["cs-db-sks7e-ch9-10", "cs-db-gate-s9", "cs-db-ugcnet-u4"].

## Outline (headings in this order)
1. The Door Desk's Two Questions — equality ("all slips of m3") vs range ("fees 40 to 120"); F1 the two questions on the archive.
2. Static Hashing — entry 12 B -> 339/page; 64 buckets -> 156.25/bucket, 0 overflow, equality 1 read; the 16-bucket counter-example (625/bucket -> 2 pages, 2-read lookups); skew named; F2 the bucket census.
3. Extendible Hashing — directory 2^g slots, local vs global depth; the walk (cap 3, keys 1..16): doubled at 7 (g 1->2) and 13 (g 2->3), final g = 3, 8 slots, 8 buckets [8,16][1,9][2,10][3,11][4,12][5,13][6,14][7,15]; clean 2/2 splits; the DEGENERATE caution (described honestly, not walked); the slot-sharing derivation; F3 the directory 3 panels.
4. The Range Census — amounts uniform 27 values x 370 (+10 extras on 0 = 380); [40,120] = 3330 slips; the TRAP: unclustered 12 index reads + 3330 random fetches = 26,640 ms = 2370x worse than the 11.24 ms scan; clustered 29 reads 9.11 ms = 1.23x better; hash 512 ms; ONE clustered index per table; F4 the four-way cost bars; the derivation.
5. The Verdict Table — equality/range/order/prefix/min-max/insert/space; hash wins pure equality; the tree wins everything ordered; the exam corner; F5 the verdict matrix.
6. The LSM Echo — the counter 200 inserts/s vs 5 lookups/s (40:1); B+ insert writes 1-3 pages; memtable + sorted runs; merge 4+4 worst 7 comparisons; 3 descents; 8-hour day = 5,760,000 inserts; NAMED not built; historical callout.
7. The Chapter's Close — the archive priced end to end (86 pages, the 2-read tree, the hash choice, the clustered warning); the query-processing doorstep; exam callout.

Figure plan: F1 two questions, F2 static buckets, F3 extendible directory panels, F4 four-way cost bars, F5 verdict matrix. Solution figures: S1 the extendible split anatomy ({1,5,9,13} doubling at g 2->3 with slot repointing), S2 the unclustered range walk (12 reads + the 3330-fetch fan), S3 the LSM merge walk (7 comparisons).
Exercise arcs: L1 the two families/buckets; L2 339/page, 0-overflow bucket count, the 1-read claim; L3 range count 3330, trap cost, clustered 29; L4 the walk after insert 7 (g, slots, buckets), the 16-bucket tax, equality verdict; L5 the directory law 2^g, the crossover (R x 8 ms < 11.24 -> R < 1.4), the merge bound m+n-1; L6 the degenerate split design (keys 1,9,17,25 in a depth-2 bucket — bit 2 separates nothing), a 40-bit static scheme for 10^9 rows, the counter's write ledger (5,760,000).

Output paths: engine `v-db6C.ts`, part `part-db6C.ts`. Engine first (it SIMULATES extendible hashing), run green, then the part. Save often.
