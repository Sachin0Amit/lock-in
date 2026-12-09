# SPEC seat # SPEC7.4 — 'The Durability Ledger: Journaling and Recovery' (part files part-os74-a/b/c.ts, blocks74a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-durability-journaling-recovery, number 7.4. Sources: cs-os-osc10e-ch11-14 (the banked extract — 14.7) + cs-os-hlw3e-ch1-5-6 (the banked HLW extracts — the real ext4 craft).

**Arc (sections):**
1. Opening — 7.3's write-back left a window: the crash between the data write and the metadata write. This seat owns the crash.
2. THE CRASH-CONSISTENCY WITNESS (banked 14.7 — the seat's spine): appending a block touches TWO structures (the data block, and the inode's size + the free-map update); a crash between the writes leaves (i) the data written but the size not (the orphaned block — paid for, invisible) or (ii) the size updated but the data not (the file claims garbage); the reorder is the whole problem.
3. THE FSCK HONESTY (banked 14.7): the old cure — on boot, walk the whole disk, check every inode and block against the free map, fix orphans and lies; SLOW (minutes on big disks), run on EVERY crash; the journal cures the cure.
4. THE JOURNAL WALK (the seat's engine — OUR OWN): the write-ahead log records each transaction BEFORE the disk structures are touched; OUR OWN 3-transaction journal — tx1 (inode.size 4100 + block 25 = data A) committed; tx2 (free_map.clear 26 + block 26 = data B) committed; tx3 (inode.size 4600 + block 30 = data C) UNCOMMITTED; the crash after tx2's commit; on reboot the replay re-applies tx1 and tx2 (both committed) and IGNORES tx3 (no commit record — its 2 operations were never promised); the replay is IDEMPOTENT — running it twice lands the same state.
5. THE JOURNALING CENSUS (banked 14.7): the three-step discipline (write the intent, write the COMMIT record, later CHECKPOINT the real structures and free the log space); the metadata journal (ext4 default — journals only metadata, orders the data writes) vs the full-data journal (the original ext3 mode — both, at a throughput price); NTFS named as the journaling lineage.
6. THE ORDERING CURE + THE FLASH HONESTY (banked): even without a journal, ordering helps (metadata-after-data for the common append); the SSD/flash honesty — the wear-levelling FTL reorders internally, so the flush command (fsync) is the only true barrier.
7. Close: durability is now priced and paid; ch.8 'The Linux Practice Pole' walks the real ext4 craft on this ground. GATE lens: the crash-consistency scenarios are repeat marks.

**Pinned witnesses you may print (all engine-verified in pins-os7.txt section D):** the crash-consistency witness; the fsck honesty; the journal replay (tx1/tx2 applied, tx3 ignored, idempotent); the journaling census; the ordering cure; the flush honesty.

**Quiz key (V-OS74): [4, 0, 1, 2, 3]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE CRASH WINDOW — the two-structure write with the crash landing between them, both corruption outcomes drawn; (2) THE JOURNAL LEDGER — the write-ahead log as a panel of three transactions with the commit flags, the replay arrows for tx1/tx2 and the ignore for tx3. SOLUTION figures (2-3): the idempotent-replay witness (the replay run twice, the same state); the metadata-vs-full-data journal comparison; the fsck walk vs the journal replay (the time ledger).

**Illustrations:** Illustration 1 the crash window walked; Illustration 2 the replay computed; Illustration 3 the flush barrier priced. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os74CrashWindowSvg()`, `os74JournalLedgerSvg()`; part-b: `os74IdempotentReplaySvg()`, `os74JournalModesSvg()`; part-c: `os74TimeLedgerSvg()`.

---
