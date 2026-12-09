# SPEC seat # SPEC5.2 — 'The Resource-Allocation Graph' (part files part-os52-a/b/c.ts, blocks52a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-the-resource-allocation-graph, number 5.2. Sources: cs-os-osc10e-ch8 (the banked extract — 8.3.2 + 8.6.2) + cs-os-hlw3e-ch1-5-6 (the banked HLW extracts).

**Arc (sections):**
1. Opening — 5.1 defined the anatomy in words; this seat DRAWS it. The diagnostic picture of a deadlock is a graph, and the graph's shapes decide what the picture can prove.
2. THE RAG CENSUS (banked): processes are circles, resources are rectangles with a dot per instance; a REQUEST edge runs process → resource; an ASSIGNMENT edge runs resource → process. Read a graph aloud: who wants what, who holds what.
3. THE CYCLE VERDICTS (the seat's engine): (i) single-instance resources: a cycle in the RAG ⇔ deadlock — the cycle IS the verdict; OUR OWN walk: assignment R1→P1, R2→P2; requests P2→R1, P1→R2 — the wait-for graph closes P1→P2→P1, a 2-cycle, both processes deadlocked; (ii) the multiple-instance honesty: a cycle is NECESSARY but NOT sufficient — OUR OWN counterexample: P1 and P2 each hold one of TWO instances of R and each requests another — the wait-for graph shows the same 2-cycle, yet this is not necessarily deadlock: a released instance breaks it. Draw both; the difference is the dot-count inside the resource rectangle.
4. THE WAIT-FOR PROJECTION (banked): for single-instance systems the resource nodes can be deleted — the wait-for graph keeps only process-to-process edges (Pi → Pj iff Pi waits for a resource Pj holds); cycle detection runs there. The honest trade: the projection is cheaper to check but only tells the truth in the single-instance world.
5. THE CYCLE-DETECTION WALK (our own): the depth-first walk over the wait-for graph — mark, recurse, unmark; a node seen twice on the current path closes a cycle. Walked on a three-process chain-plus-ring with one hungry outsider (the pins' P1→P2→P3→P1 with P4 free).
6. Close: the graph is the DIAGNOSIS tool; the next seats are the cure families (prevention/avoidance in 5.3) and the confession that cure is expensive (5.4's detection-and-recovery). GATE lens: the cycle verdicts (sufficient vs necessary-only) are repeat marks.

**Pinned witnesses you may print (all engine-verified in pins-os5.txt section B):** the 2-cycle walk (P1/P2/R1/R2); the single-instance law; the multi-instance counterexample; the wait-for projection census; the 3-cycle detection walk with the hungry P4.

**Quiz key (V-OS52): [4, 0, 3, 2, 1]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE RAG CENSUS PANEL — the grammar of the picture (circle, rectangle, dot, request arrow, assignment arrow) with the OUR OWN 2-cycle graph drawn in full; (2) THE TWO-CYCLE PAIR — left: the single-instance deadlock (one dot per rectangle, the verdict DEADLOCK); right: the multi-instance counterexample (two dots per rectangle, the verdict 'cycle but not necessarily deadlock'). SOLUTION figures (2-3): the wait-for projection drawn step by step (delete the resource nodes, re-route the edges); the depth-first cycle walk with mark/unmark annotations on the 3-ring + hungry P4; a RAG-reading exercise panel (given a graph, name the deadlocked set).

**Illustrations:** Illustration 1 the 2-cycle graph read aloud; Illustration 2 the multi-instance counterexample walked; Illustration 3 the depth-first walk traced. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os52RagGrammarSvg()`, `os52TwoCyclePairSvg()`; part-b: `os52WaitForProjectionSvg()`, `os52DfsWalkSvg()`; part-c: `os52ReadingPanelSvg()`.

---
