# SPEC seat 2.3 — 'Threads: Sharing the Address Space' (part files part-os23-a/b/c.ts, blocks23a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-threads-sharing, number 2.3. Sources: cs-os-osc10e-ch3-4 (the banked extract osc-ch4-ref.txt — 4.1-4.3) + cs-os-hlw3e-ch1-5-6 (the banked HLW extracts — the Linux memory-layout view of what sharing means).

**Arc (sections):**
1. Opening — 2.2 ended with the copy question: forking a process to run a small task copies an ENTIRE address space — a heavy price for a small job. The thread is the honest answer: an execution unit INSIDE one address space.
2. THE OWN/SHARE CENSUS (the seat's spine): a thread OWNS its stack, its registers, its program counter, its stack pointer; the threads of a process SHARE the code section, the data section (globals), the heap, the open files, the signals. The anatomy figure: one address space box, multiple thread lanes inside it, the owned registers drawn per lane, the shared sections drawn once.
3. THE MOTIVATION CENSUS (the four benefits): responsiveness (the UI thread keeps answering while the worker blocks), resource sharing (one address space serves many threads), economy (creating a thread is cheaper than creating a process), scalability (the multicore machine runs threads truly in parallel) — each benefit priced in one honest paragraph.
4. CONCURRENCY VERSUS PARALLELISM (the 4.2 honesty): concurrent = the appearance of simultaneous execution (a single core interleaves); parallel = actual simultaneous execution (multiple cores). The single-core interleaving honesty: on one core the threads of a process still run one at a time — the manager interleaves them so fast the illusion holds. The parallelism census: data parallelism (same operation, many data), task parallelism (different operations, split across threads).
5. THE SWITCH-COST HONESTY: a thread context switch does NOT change the address space (no page-table swap) — cheaper than a process switch; a process switch pays the address-space change too. The heavyweight/lightweight census: a process = an address space + resources; a thread = a lightweight execution unit inside it.
6. THE SINGLE-CORE LESSON priced on a browser (our own flagship, honest): three threads (UI, network fetch, render) on one core interleaved — the UI stays responsive BECAUSE the fetch blocks a thread, not the process; the same browser on a multicore machine with the render thread truly parallel. The interleaving diagram priced step by step.
7. Close: sharing one address space is the thread's whole point AND its whole danger — the shared data has no walls between threads (the race problem is ch.4's to solve; name it, do not solve it). Forward to 2.4 (the libraries that create and herd threads). GATE lens: the own/share census is a repeat mark; the concurrency/parallelism distinction is another.

**Pinned witnesses you may print (all engine-verified in pins-os2.txt section C):** the own/share census; the four benefits; the concurrency/parallelism census; the single-core interleaving honesty; the switch-cost honesty; the heavyweight/lightweight pair.

**Quiz key (V-OS23): [3, 4, 2, 0, 1]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE THREAD ANATOMY — one address space (code/data/heap drawn once, shared) with three thread lanes (each with its own stack/registers/PC drawn per lane); (2) THE INTERLEAVING LADDER — the three browser threads on one core as interleaved slices, the block-and-switch moments marked. SOLUTION figures (2-3): the own/share audit table as a diagram; the multicore panel (the same three threads on four cores, truly parallel); the switch-cost comparison (thread switch vs process switch as two stacked cost bars).

**Illustrations:** Illustration 1 the anatomy walked (what is owned, what is shared); Illustration 2 the browser interleaved on one core; Illustration 3 the same browser parallel on four cores. Word floor 7,300 (engine floor 7,000).

**Builder-name registry (orchestrator-assigned; parts must match exactly):** part-a: `os23ThreadAnatomySvg()`, `os23InterleavingSvg()`; part-b: `os23MulticorePanelSvg()`, `os23SwitchCostSvg()`; part-c: `os23OwnShareAuditSvg()`.
