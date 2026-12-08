# SPEC seat 3.1 — 'The Criteria, Defined Honestly' (part files part-os31-a/b/c.ts, blocks31a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-the-criteria-defined-honestly, number 3.1. Sources: cs-os-osc10e-ch5 (Silberschatz OSC 10e ch.5, the banked extract osc-ch5-ref.txt — 5.1-5.2) + cs-os-hlw3e-ch1-5-6 (the banked HLW extracts — the top(1) window on utilization).

**Arc (sections):**
1. Opening — ch.2 left a ready queue of processes; this chapter asks the manager's hardest question: WHO runs next? The question cannot be answered until the criteria are named — and the criteria pull in different directions.
2. THE CRITERIA CENSUS (the seat's spine, all banked): the five criteria, each defined honestly — CPU utilization (0-100%; 40% lightly loaded to 90% heavily loaded in a real system); throughput (processes completed per time unit); turnaround time (submission to completion — the sum of waiting, executing and I/O); waiting time (the periods spent in the ready queue — THE ONLY PART THE SCHEDULER MOVES); response time (submission until the FIRST response, not the last).
3. THE OPTIMIZATION DIRECTION: maximize utilization and throughput; minimize turnaround, waiting and response. The variance honesty (banked): interactive systems prefer low VARIANCE in response time over a lower average — predictable beats occasionally-fast.
4. THE CPU-I/O BURST CYCLE (the 5.1 ground): process execution is a cycle of CPU bursts and I/O bursts; the histogram is exponential — short bursts dominate; the I/O-bound program has many very short bursts, the CPU-bound program a few long ones; the scheduler's job is to favor short bursts (more device overlap) without starving long ones.
5. THE PREEMPT CENSUS (when may the scheduler act): at running→waiting, at exit — always; at running→ready (interrupt) and waiting→ready (completion) — only if PREEMPTIVE. The non-preemptive scheduler runs a burst to its end. The honest trade: preemption buys responsiveness at the cost of switch overhead and shared-data races (ch.4's problem, named not solved).
6. THE DISPATCHER: the module that gives the CPU to the chosen process — the switch, the mode switch, the jump; dispatch latency is its price. (2.1's context-switch reading returns at one remove.)
7. Close: the criteria are a PANEL of judges — an algorithm that wins on average waiting may lose on response variance. Forward to 3.2 (the algorithm census — each algorithm priced on this panel) and 3.3 (the multilevel feedback and Linux answers). GATE lens: the criteria definitions and the preempt census are repeat marks.

**Pinned witnesses you may print (all engine-verified in pins-os3.txt section A):** the five criteria with their exact definitions; the optimization directions; the variance honesty; the scheduler's-lever honesty; the burst-cycle census (exponential histogram, short bursts dominate); the preempt census; the dispatcher census.

**Quiz key (V-OS31): [1, 4, 3, 0, 2]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE CRITERIA PANEL — the five criteria as gauges with their optimization directions (maximize/minimize) and the variance footnote; (2) THE BURST CYCLE — a process timeline alternating CPU bursts and I/O bursts, the exponential histogram inset (short bursts dominate). SOLUTION figures (2-3): the turnaround decomposition (one process's timeline with waiting/executing/I/O periods coloured and summed); the preempt census table as a diagram; the dispatcher walk.

**Illustrations:** Illustration 1 a turnaround decomposed into its parts; Illustration 2 the burst histogram read honestly. Word floor 7,300 (engine floor 7,000).

**Builder-name registry (orchestrator-assigned; parts must match exactly):** part-a: `os31CriteriaPanelSvg()`, `os31BurstCycleSvg()`; part-b: `os31TurnaroundSvg()`, `os31PreemptCensusSvg()`; part-c: `os31DispatcherWalkSvg()`.
