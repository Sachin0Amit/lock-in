# SPEC seat # SPEC6.3 — 'Virtual Memory and the Replacement Census' (part files part-os63-a/b/c.ts, blocks63a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-virtual-memory-replacement-census, number 6.3. Sources: cs-os-osc10e-ch9-10 (the banked extract — 10.1-10.4) + cs-os-hlw3e-ch1-5-6 (the banked HLW extracts).

**Arc (sections):**
1. Opening — 6.2 built the translation; virtual memory is the daring sentence on top of it: the resident set does not have to be the whole address space. The backing store completes the illusion (cross-reference ch.7's file systems).
2. DEMAND PAGING (banked 10.2): the page-fault walk in OUR OWN seven-step narration (the trap, the kernel check, the frame find, the disk read, the PTE update, the RESTART — the instruction that faulted runs a second time and succeeds); the effective-access-time honesty ((1 - p) × memory + p × page-fault-service — even a tiny p destroys the average); the pure-demand start (zero pages resident; locality carries it).
3. COPY-ON-WRITE (banked 10.3): fork maps the child onto the parent's read-only pages; the first write traps and only the single written page is copied — the 1-GB address space that writes one page copies one page; the connection to ch.2's fork/exec (the cheap-fork argument named).
4. THE REPLACEMENT CENSUS (banked 10.4 — the seat's engine): the resident set is full and a fault arrives — pick a victim. OUR OWN reference string 2,5,3,1,4,2,5,1,3,4,1,2,3,5,4,2 on 3 frames: FIFO 12 faults, LRU 15, clock 15 (the engine's enumeration — quote it exactly); LRU on 4 frames falls to 12 (stack-algorithm monotonicity); OPT the yardstick not a policy.
5. BELADY'S ANOMALY (banked 10.4): OUR OWN witness on spaced symbols — reference string 2,4,6,8,2,4,7,2,4,6,8,7: FIFO faults 9 on 3 frames but 10 on 4 — MORE memory made it WORSE; the anomaly belongs to FIFO (a non-stack algorithm), never to LRU or OPT; the stack-algorithm definition (the inclusion property) explains WHY.
6. Close: the census prices the policies; the frames themselves are the scarce resource — who gets how many is 6.4's question. Forward to 6.4 (thrashing and working sets). GATE lens: the fault-count walks and Belady's anomaly are repeat marks with numerical answers.

**Pinned witnesses you may print (all engine-verified in pins-os6.txt section C):** the seven-step fault walk; the demand-paging honesty; the copy-on-write census; the replacement census (12/15/15 on OUR string; LRU 12 on 4 frames); the Belady witness (9 vs 10); the optimality honesty.

**Quiz key (V-OS63): [0, 3, 2, 4, 1]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE FAULT WALK — the seven steps as a staircase from trap to restart; (2) THE CENSUS TABLE — OUR string's FIFO/LRU/clock walks side by side with the fault counts. SOLUTION figures (2-3): the Belady pair (the same string on 3 and 4 frames, the fault counts 9 vs 10 printed); the copy-on-write fork panel (parent+child sharing, the one written page copied); the EAT curve (fault rate vs effective access time — the milliseconds-vs-nanoseconds chasm).

**Illustrations:** Illustration 1 the fault walk narrated; Illustration 2 the census computed on our string; Illustration 3 the Belady witness audited. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os63FaultWalkSvg()`, `os63CensusTableSvg()`; part-b: `os63BeladyPairSvg()`, `os63CopyOnWriteSvg()`; part-c: `os63EatCurveSvg()`.

---
