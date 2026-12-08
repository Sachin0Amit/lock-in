# SPEC seat 3.2 — 'The Algorithm Census with Gantt Arithmetic' (part files part-os32-a/b/c.ts, blocks32a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-algorithm-census-gantt, number 3.2. Sources: cs-os-osc10e-ch5 (the banked extract osc-ch5-ref.txt — 5.3's algorithm arcs) + cs-os-hlw3e-ch1-5-6 (the banked HLW extracts — the tools window).

**Arc (sections):**
1. Opening — the criteria named, the algorithms arrive. The honest method of this seat: ONE workload of our own, priced on EVERY algorithm — the Gantt chart as the shared instrument.
2. THE FLAGSHIP WORKLOAD (our own, pinned): A = 20 ms, B = 4 ms, C = 6 ms, all arriving at 0 in order A, B, C.
3. FCFS (first-come, first-served): the queue discipline; A 0-20, B 20-24, C 24-30; waits 0, 20, 24 — average 44/3 ≈ 14.67 ms; turnarounds 20, 24, 30 — average 74/3 ≈ 24.67 ms. THE CONVOY WITNESS: the same workload reordered B, C, A gives waits 0, 4, 10 — average 14/3 ≈ 4.67 ms, ONE THIRD — the convoy effect (banked): all the short processes wait for the one big process. FCFS is non-preemptive, simple, and troublesome for interactive systems.
4. SJF (shortest job first): the same workload runs B, C, A — waits 0, 4, 10, average ≈ 4.67 ms; SJF is provably optimal for average waiting time (all arriving together); the clairvoyance caveat: burst lengths are not known in advance. THE PREEMPTION WITNESS (our own): A (20 ms) arrives at 0 and starts; B (4 ms) arrives at t = 3 — non-preemptive SJF finishes A first (B waits 17 ms); SRTF (the remaining-time rule) switches at t = 3: B runs 3-7, A resumes 7-24 — A's wait 4 ms, B's 0, the average cut from 8.5 to 2 ms.
5. PRIORITY SCHEDULING: our own trio P1 (high, 8 ms), P2 (mid, 5 ms), P3 (low, 9 ms) — priority order runs P1, P2, P3: waits 0, 8, 13, average 7 ms. THE STARVATION HONESTY: an endless stream of high-priority arrivals starves P3; AGING (our rule: +1 priority point per 10 ms waited) is the classic cure.
6. ROUND ROBIN (the time-sliced workhorse): quantum 5 ms on the flagship — A 0-5, B 5-9 (done), C 9-14 (done), A 14-19, A 19-20 (done); completions B = 9, C = 14, A = 20; waits 9, 5, 9 — average 23/3 ≈ 7.67 ms; turnarounds 20, 9, 14 — average 43/3 ≈ 14.33 ms. RR gives every task a fast first response but stretches the long job's completion. THE QUANTUM TRADE (banked): a very large quantum degrades RR into FCFS; a very small one makes switch overhead dominate — the rule of thumb: 80 percent of CPU bursts should be shorter than the quantum.
7. THE CENSUS TABLE (the close): one workload, three honest prices — FCFS 14.67 ms average wait (convoy-honest, simplest), SJF 4.67 (optimal but clairvoyant), RR-5 7.67 (responsive to all). No algorithm wins every criterion; the panel of 3.1 judges each. Forward to 3.3 (the queues that mix them). GATE lens: the Gantt arithmetic IS the exam's numerical register — the walk, the waits, the averages.

**Pinned witnesses you may print (all engine-verified in pins-os3.txt section B):** the flagship workload and every Gantt walk above; the convoy witness; the SJF optimality + caveat; the SRTF preemption witness; the priority trio with the aging rule; the RR quantum trade with the 80-percent rule.

**Quiz key (V-OS32): [0, 1, 4, 2, 3]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE GANTT LADDER — the flagship workload's three Gantt charts stacked (FCFS, SJF, RR-5) with the wait rectangles shaded per process and the averages printed on each; (2) THE CONVOY PANEL — the same workload reordered, the two averages contrasted (14.67 vs 4.67). SOLUTION figures (2-3): the SRTF preemption walk (the t = 3 switch on a timeline); the priority trio with the aging table (P3's effective priority climbing +1 per 10 ms until it wins); the quantum-trade panel (q→∞ = FCFS, q→0 = overhead swamp).

**Illustrations:** Illustration 1 the FCFS Gantt walked bar by bar; Illustration 2 the SRTF switch walked; Illustration 3 the aging table walked. Word floor 7,300 (engine floor 7,000).

**Builder-name registry (orchestrator-assigned; parts must match exactly):** part-a: `os32GanttLadderSvg()`, `os32ConvoyPanelSvg()`; part-b: `os32SrtfWalkSvg()`, `os32AgingTableSvg()`; part-c: `os32QuantumTradeSvg()`.
