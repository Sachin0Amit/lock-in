# SPEC seat # SPEC6.4 — 'Thrashing and Working Sets' (part files part-os64-a/b/c.ts, blocks64a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-thrashing-working-sets, number 6.4. Sources: cs-os-osc10e-ch9-10 (the banked extract — 10.5/10.6) + cs-os-hlw3e-ch1-5-6 (the banked HLW extracts).

**Arc (sections):**
1. Opening — 6.3 priced the replacement policies per process; this seat prices the FRAMES themselves: how many does each process need, what happens when the sum exceeds the supply, and the disease with a name.
2. FRAME ALLOCATION (banked 10.5): equal allocation (simple, ignores need), proportional (by size, still ignores locality), the working-set model (actual demand — the honest ladder).
3. THRASHING (banked 10.6 — the seat's spine): the definition (more time paging than executing); the mechanism as a causal chain: too high a multiprogramming degree → frames too thin → every process below its working set → every reference faults → the ready queue empties → CPU utilization collapses → the scheduler sees low CPU usage and admits MORE processes → worse (the deadly feedback loop, drawn).
4. THE WORKING-SET MODEL (banked 10.6 — the seat's engine): the window Δ over the reference trace; OUR OWN walk: Δ=10 over the 20-reference trace 1,2,1,3,1,2,4,1,2,3,1,2,5,1,2,3,4,1,2,3 — the set at t=9 is {1,2,3,4} (4 pages), at t=13 it grows to {1,2,3,4,5} (5), the PEAK working set is 5 — the process needs that many frames or it thrashes; the union of all processes' working sets is the honest frame DEMAND — if demand exceeds supply, SUSPEND (swap out) a process rather than starve everyone (the admission arithmetic).
5. THE PFF ALTERNATIVE (banked 10.6): the page-fault frequency control loop — above the upper threshold give frames, below the lower take them away; the two-threshold loop beats the static window when locality shifts.
6. Close: memory is now a managed, preemptible, priced resource — the virtual-memory illusion complete from address split to admission control. Forward to ch.7 'File Systems and I/O' (the backing store gets its own book-craft). GATE lens: the working-set arithmetic and the thrashing feedback are repeat marks.

**Pinned witnesses you may print (all engine-verified in pins-os6.txt section D):** the working-set walk (the sets {1,2,3,4} and {1,2,3,4,5}, the peak 5); the thrashing census with the deadly feedback; the working-set cure (the union-as-demand, the suspension rule); the PFF alternative; the frame-allocation census.

**Quiz key (V-OS64): [0, 2, 3, 4, 1]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE THRASHING SPIRAL — the CPU-utilization curve rising, peaking and collapsing as multiprogramming climbs, with the feedback loop drawn; (2) THE WORKING-SET WINDOW — the trace with the Δ=10 window sliding, the sets growing to the peak 5. SOLUTION figures (2-3): the demand-vs-supply panel (the union of working sets against the frame supply, the suspension decision); the PFF control loop (the two thresholds with a fault-rate trace); the allocation ladder (equal/proportional/working-set priced).

**Illustrations:** Illustration 1 the working set computed on our trace; Illustration 2 the thrashing mechanism traced; Illustration 3 the admission decision worked. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os64ThrashingSpiralSvg()`, `os64WorkingSetWindowSvg()`; part-b: `os64DemandSupplySvg()`, `os64PffLoopSvg()`; part-c: `os64AllocationLadderSvg()`.

---
