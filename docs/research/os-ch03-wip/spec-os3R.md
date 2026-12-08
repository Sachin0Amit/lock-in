# SPEC seat 3.R — 'Unit 3 Completion Review' (part files part-os3R-a/b/c.ts, blocks3Ra/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-unit-3-completion-review, number 3.R. Sources: cs-os-osc10e-ch5 + cs-os-cfs-census (the unit's two ground keys, both logged in SOURCE_LOG.md).

**Arc (sections):**
1. The unit census — three seats, three engine-verified flagships: 3.1 the criteria (five judges, the optimization directions, the variance honesty, the burst cycle); 3.2 the algorithm census (the flagship workload A 20/B 4/C 6 priced on FCFS 14.67, SJF 4.67, RR-5 7.67; the convoy; the SRTF switch; the aging table; the quantum trade); 3.3 the two roads (the feedback ladder and CFS — vruntime, the red-black tree, the leftmost pick, the nice race).
2. The concept map — one honest edge chain: ch.2's ready queue (the dispatch edge of the state diagram) → the criteria panel → each algorithm as a pricing of the panel → the mixed-workload problem → the multilevel feedback answer → Linux's accounting answer. Name the bridge each edge carries.
3. The three bloodlines: (i) the MEASUREMENT line — utilization, throughput, turnaround, waiting, response (each algorithm judged); (ii) the FAIRNESS line — convoy, starvation, aging, vruntime (the starvation disease and its two cures); (iii) the PREEMPTION line — the non-preemptive floor, the interrupt switch, the quantum (the responsiveness bought at switch overhead — ch.4's races named again).
4. The honest trades recap: FCFS's simplicity versus its convoy; SJF's optimality versus its clairvoyance; RR's responsiveness versus the stretched long job; feedback's tunability versus its fragility; CFS's exactness versus its accounting cost.
5. The self-test ladder: a 10-question self-test spanning L1 recall (the five criteria), L2 combine (price a NEW workload — D 12/E 2/F 6 arriving D,E,F — on FCFS and RR-4, worked end to end), L3 synthesize (choose an algorithm for a given system and defend it on the panel). Answers worked, keys honest.
6. The spaced-repetition schedule: forgettables (the CFS release numbers, the weight 1024) versus keepers (the Gantt arithmetic, the aging cure, the leftmost pick) — a one-week drill plan.
7. The doorstep: ch.4 takes the preemption this unit bought and meets the race problem (the shared buffer of 2.4 guarded at last); the GATE exam's scheduling numericals are this unit's register.

**Pinned witnesses you may print (all engine-verified in pins-os3.txt):** the three flagships' numbers (14.67/4.67/7.67 on the A-B-C workload; the SRTF cut 8.5→2; the aging rule +1 per 10 ms; the CFS census; the nice race 55.5/44.5). For the self-test's new workload, compute it honestly in the solution steps: D(12), E(2), F(6) arriving in order D, E, F — FCFS waits 0, 12, 14 (average 26/3 ≈ 8.67 ms); RR-4: D 0-4, E 4-6 (done), F 6-10, D 10-14, F 14-16 (done), D 16-22, D 22-24 (done) — waits D = 8, E = 4, F = 8 (average 20/3 ≈ 6.67 ms); turnarounds D = 24, E = 6, F = 16.

**Quiz key (V-OS3R): [0, 4, 1, 3, 2]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE UNIT MAP — the three seats as islands with the bridges named; (2) THE TRADES LEDGER — the five honest trades as a two-column panel. SOLUTION figures (1-2): the self-test's new-workload Gantt pair (FCFS and RR-4 stacked); the week drill calendar.

**Illustrations:** Illustration 1 the self-test's new workload priced on two algorithms; Illustration 2 the bloodlines walked. Word floor 7,300 (engine floor 7,000).

**Builder-name registry (orchestrator-assigned; parts must match exactly):** part-a: `os3RUnitMapSvg()`, `os3RTradesLedgerSvg()`; part-b: `os3RSelfTestGanttSvg()`; part-c: `os3RWeekPlanSvg()`.
