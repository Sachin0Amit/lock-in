# SPEC seat # SPEC6.R — 'Unit 6 Completion Review' (part files part-os6R-a/b/c.ts, blocks6Ra/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-unit-6-completion-review, number 6.R. Sources: cs-os-osc10e-ch9-10 + cs-os-hlw3e-ch1-5-6 (the unit's two ground keys, both logged in SOURCE_LOG.md).

**Arc (sections):**
1. The unit census — four seats, four engine-verified flagships: 6.1 the contiguous disease (the relocation walk, the three fit policies, the 190-KB-yet-refused witness); 6.2 the translation walked (the 2,171 walk, the TLB arithmetic 130 ns / 121 ns, the two-level split); 6.3 the replacement census (12/15/15 on our string, the Belady pair 9 vs 10, copy-on-write); 6.4 the thrashing spiral (the working-set peak 5, the deadly feedback, the admission arithmetic).
2. The concept map — one honest edge chain: the address space (ch.2) → the two addresses and the MMU → the contiguous disease → paging's cure → the table-size problem → the TLB → the resident set shrunk (virtual memory) → the replacement census → the frame supply → the admission control. Name the bridge each edge carries.
3. The three bloodlines: (i) the TRANSLATION line — base/limit → page table → TLB → multi-level; (ii) the ILLUSION line — whole program resident → demand paging → copy-on-write; (iii) the CONTROL line — fit policies → replacement policies → working sets → PFF.
4. The honest trades recap: first vs best vs worst; external vs internal; table size vs depth; hit ratio vs EAT; FIFO's anomaly vs LRU's monotonicity; window Δ vs PFF thresholds.
5. The self-test ladder: 10+ questions spanning L1 recall (the bit names, the walk orders), L2 combine (translate a logical address cold; walk a reference string on 3 frames; compute a working set), L3 synthesize (size a system — given the address space, the page size, the hit ratio and the process count, decide the fault tolerance and defend the frame budget). Answers worked, keys honest.
6. The spaced-repetition week plan: forgettables (the exact policy step orders) versus keepers (the offset-never-changes law, the EAT formula, the Belady anomaly's ownership, the thrashing feedback).
7. The doorstep: ch.7 'File Systems and I/O' — the backing store that made the whole illusion possible gets its own craft (the inode, the write paths); the GATE exam's memory-management questions are this unit's register.

**Pinned witnesses you may print (all engine-verified in pins-os6.txt sections A-D):** any of the unit's census values — quote them exactly.

**Quiz key (V-OS6R): [4, 3, 0, 2, 1]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE UNIT MAP — the four seats as stations with the bridges named; (2) THE THREE BLOODLINES — the translation/illusion/control lines walked the full width. SOLUTION figures (2-3): the self-test ledger (a fresh small translation + census priced in the answers); the week-plan calendar; the trades quadrant.

**Illustrations:** no new Illustrations required (the review re-works the unit's classics); 2-3 solution figures. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os6RUnitMapSvg()`, `os6RBloodlinesSvg()`; part-b: `os6RTradesQuadrantSvg()`, `os6RWeekPlanSvg()`; part-c: `os6RSelfTestLedgerSvg()`.
