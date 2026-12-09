# SPEC seat # SPEC7.2 — 'Allocation Methods and Directories' (part files part-os72-a/b/c.ts, blocks72a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-allocation-methods-directories, number 7.2. Sources: cs-os-osc10e-ch11-14 (the banked extract — 13.3 + 14.3 + 14.4-14.5) + cs-os-hlw3e-ch1-5-6.

**Arc (sections):**
1. Opening — 7.1 named the inode's pointers; this seat prices what they point AT: how the file's blocks get arranged on the store, and how directories map names to numbers.
2. THE THREE METHODS PRICED (banked 14.4 — the seat's spine): CONTIGUOUS — one run (blocks 20-21-22-25-30 style examples are OUR OWN; the honest price: random access is arithmetic, external fragmentation returns (6.1's disease, back for files), the size guess); LINKED — a block pointer per block, no external fragmentation, random access walks the chain, the pointer eats space; INDEXED — one pointer array in a block, random access is arithmetic on the index, small files pay a whole index block, large files chain (the multi-level echo of 6.2's page tables).
3. THE FAT ECHO (banked 14.4): the linked method with the pointers pulled OUT of the data blocks into one table (the File Allocation Table) — the chain walk stays but through the cached table, not the disk; the MS-DOS/USB-stick heritage named honestly.
4. THE FREE-SPACE MAP (banked 14.5 — the seat's engine): the bit vector — OUR OWN 16-block bitmap with 9 free blocks in runs 0-3, 7-8, 11-13: a 3-block file first-fits at 0,1,2 (the engine also finds 11,12,13); a 4-block file fits at 0-3; a 5-block file cannot fit anywhere (the longest run is 4) — fragmentation again, at the free-map level; the linked free list and the grouping honesty in one paragraph.
5. THE DIRECTORY (banked 13.3/14.3): the linear list (O(n) lookup, kept sorted); the hash table (O(1) with collisions); the dentry cache; the acyclic-graph honesty — hard links make the tree a DAG (the shared inode under two paths; the link-count guard).
6. Close: the arrangement is priced; getting the bytes to the disk is 7.3's write path. Forward to 7.3. GATE lens: the allocation-method trades and the bitmap walk are repeat marks.

**Pinned witnesses you may print (all engine-verified in pins-os7.txt section B):** the three-method census; the FAT echo; the bitmap walk (9 free, the runs, the 3/4/5-block placements); the directory census; the DAG honesty.

**Quiz key (V-OS72): [1, 0, 2, 3, 4]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE THREE METHODS — one file drawn three ways (a contiguous run, a linked chain with pointer arrows, an index block with the pointer array); (2) THE FREE-MAP LEDGER — the 16-bit bitmap as a grid with the runs shaded, the 3/4/5-block placements shown. SOLUTION figures (2-3): the FAT chain walk; the directory linear-vs-hash comparison; the DAG witness (two paths to one inode).

**Illustrations:** Illustration 1 the three methods drawn; Illustration 2 the bitmap walked; Illustration 3 the DAG audited. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os72ThreeMethodsSvg()`, `os72FreeMapLedgerSvg()`; part-b: `os72FatChainSvg()`, `os72DirectoryCompareSvg()`; part-c: `os72DagWitnessSvg()`.

---
