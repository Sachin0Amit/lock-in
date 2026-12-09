# SPEC seat # SPEC7.R — 'Unit 7 Completion Review' (part files part-os7R-a/b/c.ts, blocks7Ra/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-unit-7-completion-review, number 7.R. Sources: cs-os-osc10e-ch11-14 + cs-os-hlw3e-ch1-5-6 (the unit's two ground keys, both logged in SOURCE_LOG.md).

**Arc (sections):**
1. The unit census — four seats, four engine-verified flagships: 7.1 the inode census (the name-inode split, the reach ladder 48 KB + 4 MB + 4 GB); 7.2 the allocation census (the three methods priced, the FAT echo, the bitmap walk 9-free with the 5-block refusal); 7.3 the write path (the page cache, the four schedulers 324/112/131/84); 7.4 the durability ledger (the crash window, the journal replay with tx3 ignored, the flush barrier).
2. The concept map — one honest edge chain: ch.6's backing-store promise → the file as the durable unit → the name-inode split → the allocation methods → the free map → the write path through the page cache → the disk schedulers → the crash window → the journal → the real ext4 (ch.8). Name the bridge each edge carries.
3. The three bloodlines: (i) the METADATA line — attributes → inode → directories → the DAG; (ii) the LAYOUT line — contiguous → linked → indexed → the FAT → the bitmap; (iii) the DURABILITY line — write-through vs write-back → the crash window → fsck → the journal → the flush.
4. The honest trades recap: random access vs fragmentation; the small-file index tax; write-back speed vs the crash window; journal throughput vs full-data safety.
5. The self-test ladder: 10+ questions spanning L1 recall (the attribute census, the three methods), L2 combine (compute a reach for a given file size; walk a bitmap; price a scheduler queue cold), L3 synthesize (design a filesystem for a given workload census — small files vs streaming giants — and defend the choices). Answers worked, keys honest.
6. The spaced-repetition week plan: forgettables (the scheduler step orders) versus keepers (the name-inode split, the crash window, the journaling three-step).
7. The doorstep: ch.8 'The Linux Practice Pole' — the real ext4/procfs/sysctl craft on this ground; the GATE exam's file-system questions are this unit's register.

**Pinned witnesses you may print (all engine-verified in pins-os7.txt sections A-D):** any of the unit's census values — quote them exactly.

**Quiz key (V-OS7R): [0, 2, 3, 1, 4]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE UNIT MAP — the four seats as stations with the bridges named; (2) THE THREE BLOODLINES — the metadata/layout/durability lines walked the full width. SOLUTION figures (2-3): the self-test ledger (a fresh small census priced in the answers); the week-plan calendar; the trades quadrant.

**Illustrations:** no new Illustrations required (the review re-works the unit's classics); 2-3 solution figures. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os7RUnitMapSvg()`, `os7RBloodlinesSvg()`; part-b: `os7RTradesQuadrantSvg()`, `os7RWeekPlanSvg()`; part-c: `os7RSelfTestLedgerSvg()`.
