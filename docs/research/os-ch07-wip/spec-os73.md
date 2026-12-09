# SPEC seat # SPEC7.3 — 'The Write Path and Disk Scheduling' (part files part-os73-a/b/c.ts, blocks73a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-write-path-disk-scheduling, number 7.3. Sources: cs-os-osc10e-ch11-14 (the banked extract — 11.2 + 12.1 + 12.7 + 14.6) + cs-os-hlw3e-ch1-5-6.

**Arc (sections):**
1. Opening — 7.2 arranged the blocks; this seat walks a write from the application call to the platter (and through the page cache that intercepts everything).
2. THE I/O STACK (banked 12.1): the application read/write → the system call → the page cache → the block/device drivers → the controller → the device; the interrupt on completion; the DMA honesty (the controller moves the block without the CPU, then interrupts once).
3. THE WRITE PATH (banked 14.6 — the seat's spine): a write lands in the PAGE CACHE first (dirty, marked for later); WRITE-THROUGH pushes to disk at each write (safe, slow); WRITE-BACK flushes lazily (fast — and the durability question 7.4's journal answers); the read-ahead prefetch; the page cache unifies with 6.2's virtual memory (the same page frame serving both).
4. DISK SCHEDULING (banked 11.2 — the seat's engine): OUR OWN queue — head at 40, requests 12, 78, 9, 90, 34, 58: FCFS total movement 324 cylinders (the arrival order walked); SSTF 112 (34 first, then 12, 9, 58, 78, 90 — the closest-first greed); SCAN (up) 131 (40 to 58, 78, 90, then down 34, 12, 9); C-SCAN 84 (40 up to 90, wrap, 0 up to 34); the spread SSTF < SCAN < FCFS prices the policies; the starvation honesty (SSTF starves far requests); the LOOK refinement; the SSD honesty (no seek arm — the scheduler degenerates).
5. THE PERFORMANCE LEDGER (banked 12.7): the latency chasm (nanoseconds to milliseconds); the I/O performance hierarchy (the register-to-controller-to-interrupt path priced).
6. Close: the write path's laziness (write-back) creates the crash window — 7.4's journaling closes it. Forward to 7.4. GATE lens: the disk-scheduling arithmetic is a repeat mark with numerical answers (the totals 324/112/131/84).

**Pinned witnesses you may print (all engine-verified in pins-os7.txt section C):** the write path census; the disk queue (FCFS 324, SSTF 112, SCAN 131, C-SCAN 84, the orderings); the scheduling census; the I/O stack census; the DMA honesty.

**Quiz key (V-OS73): [3, 0, 4, 1, 2]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE I/O STACK — the write path as a ladder from system call to platter with the DMA bypass drawn; (2) THE FOUR SCHEDULERS — one cylinder axis, four walks (FCFS's zigzag, SSTF's greed, SCAN's elevator, C-SCAN's one-way sweep) with the totals printed. SOLUTION figures (2-3): the page-cache write-back panel (dirty pages, the flush); the SSTF starvation witness (a far request never served); the latency chasm (the ms-vs-ns ledger).

**Illustrations:** Illustration 1 the four walks computed; Illustration 2 the write path narrated; Illustration 3 the starvation witnessed. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os73IoStackSvg()`, `os73FourSchedulersSvg()`; part-b: `os73WriteBackPanelSvg()`, `os73StarvationWitnessSvg()`; part-c: `os73LatencyChasmSvg()`.

---
