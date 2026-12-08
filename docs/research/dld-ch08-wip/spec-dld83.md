# SPEC seat 8.3 — 'Analysis of Fundamental-Mode Circuits' (part files part-dld83-a/b/c.ts, blocks83a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id dld-analysis-fundamental-mode, number 8.3. Sources: cs-dld-mano-ch6 (banked) + cs-dld-async-census (the canonical analysis-procedure arc; URLs logged in SOURCE_LOG.md).

**Arc (sections):**
1. Opening — 6.2 analysed CLOCKED circuits with four instruments (state table, diagram, equations, minterms); async analysis runs on the same spine with two new twists: stability is per-CELL (not per-row) and the memory lives in DELAYS not flip-flops; the analysis procedure census (SIX steps): (1) label each feedback path (excitation $Y_i$, secondary $y_i$); (2) write the excitation equations $Y = f(\text{inputs}, y)$; (3) plot the transition table over inputs × secondaries; (4) circle the stable cells ($Y = y$); (5) name the stable states and draw the flow table; (6) write the output equations $z = f(\text{inputs}, y)$ — the honest note: the procedure is 6.2's four instruments wearing async clothes.
2. THE FLAGSHIP ANALYSIS (our own circuit): $Y = S + Ey$ — the set-dominant gated cell; the engine's stability census: (S,E)=(0,0) stable only at y=0; (0,1) stable at BOTH y=0 and y=1 (the enabled-hold column — memory while E=1); (1,0) and (1,1) settle to y=1 (set dominates); 4 columns × 2 rows = 8 total states; every cell's next-secondary read straight off the excitation.
3. THE ANALYSIS WALK (the census read as a machine): from y=0: pulse set (1,0) → y=1; drop to (0,0) → y=0 (no hold without E); raise E with S=0 → holds y=0; pulse (1,1) → y=1 (set through the gate); back to (0,1) → HOLDS 1 (the enabled memory column) — the engine walked all five legs; the walk table printed as the lesson's spine.
4. FROM TRANSITION TABLE TO FLOW TABLE: naming the stable states; rows = states, columns = inputs, entries = the NEXT state (with stability marked); the merge step (equivalent rows combined — 6.3's reduction lesson returning at async level); the output map and the Mealy/Moore honesty at async level (outputs must also be hazard-free).
5. THE STABILITY LEDGER: every unstable cell specifies exactly one next secondary — the circuit moves and (if a stable state exists in that column) settles; the oscillation audit: a column with NO stable state = an oscillator (8.1's witness returning); the unstable-cell walk (the state changes, the input does not, until stability).
6. LATCHES AS THE HONEST ASYNC SUBSET: every latch IS a fundamental-mode circuit (8.1's census); the gated D latch = analysis applied to $Y = DE + yE'$; why level-sensitive latches are used for temporary storage but never in feedback paths (6.1's warning returning); the master-slave and edge-trigger constructions as the SYNC cures for ASYNC diseases — the full-circle close of ch.6.
7. Close: analysis-before-design is the async discipline; forward to ch.9 (programmable logic — where the tool audits races for you), COA (arbiter analysis), GATE lens: transition-table reading and stable-cell circling are repeat marks.

**Pinned witnesses you may print (all engine-verified in pins-dld8.txt section C):** the six-step procedure census; the flagship census (Y = S + Ey: (0,0)→[0]; (0,1)→[0,1]; (1,0)→[1]; (1,1)→[1]); the five-leg analysis walk; the stability ledger (no oscillation in the flagship); the gated-D census (from 8.1's engine section A).

**Quiz key (V-DLD83): [1, 2, 4, 0, 3]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE PROCEDURE LADDER — the six steps drawn as a pipeline from circuit to flow table; (2) THE TRANSITION TABLE — the 4x2 table with stable cells circled and the walk's five legs arrowed. SOLUTION figures (2-3): the circuit panel (the set-dominant cell wired: the OR gate, the AND gate, the feedback); the flow table with named states; the oscillation-audit strip (a column with no stable cell).

**Illustrations:** Illustration 1 the flagship census built cell by cell; Illustration 2 the five-leg walk narrated. Word floor 7,300 (engine floor 7,000).

**Builder-name registry (orchestrator-assigned; parts must match exactly):** part-a: `dld83ProcedureSvg()`, `dld83CircuitPanelSvg()`; part-b: `dld83TransitionSvg()`, `dld83FlowTableSvg()`; part-c: `dld83WalkSvg()`, `dld83LatchSubsetSvg()`.
