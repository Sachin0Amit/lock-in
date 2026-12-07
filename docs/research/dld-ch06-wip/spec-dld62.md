# SPEC seat 6.2 — 'Analysis of Clocked Sequential Circuits' (part files part-dld62-a/b/c.ts, blocks62a/b/c)

**Lesson meta:** id dld-analysis-sequential-circuits, number 6.2. Sources: cs-dld-mano-ch6 (Mano ch.6 §6.4) + cs-dld-nptel-seq.

**Arc (sections):**
1. Opening — analysis is design run backwards: given the logic diagram, predict the time sequence of states and outputs. The four instruments: the state table, the state diagram, the state equations, and the flip-flop input functions. The census law: $m$ flip-flops × $n$ inputs → $2^m$ state rows × $2^n$ input columns.
2. THE FLAGSHIP — THE DOUBLE-1 DETECTOR (OURS): two D flip-flops A, B, one input x, one output y; input functions $D_A = xB$, $D_B = x$, output $y = xB$ (the same gate feeds both $D_A$ and y — one gate, two jobs). Derive the state table on ALL 8 rows (pinned): x=0 → next 00 with y=0 always; x=1: 00→01/y0, 01→11/y1, 10→01/y0, 11→11/y1. Walk every row through the gates. The story: 00 idle, 01 'one 1 seen', 11 'two consecutive 1s — absorbing', y fires exactly on the 2nd and later pulses of every run of 1s (the run-law, verified on all 16 length-4 inputs).
3. THE STATE DIAGRAM: circles for states, directed edges labelled input/output; draw all 8 edges; the Mealy reading (output on the edge, depends on input AND state); the reachability census — from reset 00 the reachable set is {00, 01, 11}; state 10 is UNREACHABLE (dashed drawing), a synthesis don't-care when reset is guaranteed (bridge to 6.3/6.4).
4. STATE EQUATIONS: from table to algebra — read the 1s of each next-state column as minterms over (A, B, x): $A(t+1) = \Sigma m(3,7)$, $B(t+1) = x = \Sigma m(1,3,5,7)$ (a ONE-literal next-state function), $y = \Sigma m(3,7)$; the $D$-flip-flop shortcut: the next-state columns ARE the D inputs — no excitation table needed (contrast with the JK route below). The time notation $A(t+1)$.
5. THE JK ANALYSIS EXERCISE — THE XOR MACHINE (OURS): input functions $J_A = K_A = x$, $J_B = K_B = A$; substitute into the JK characteristic equation: $A(t+1) = x \oplus A$ ($\Sigma m(1,3,4,6)$ — the checkerboard), $B(t+1) = A \oplus B$ ($\Sigma m(2,3,4,5)$); the 8/8 state table; the x=1 closed 4-cycle 00→10→01→11→00 (a reflected walk); the x=0 split: self-loops on 00 and 01, the pair 10↔11 exchanging (the two components census). Connect to 4.5's XOR census.
6. FLIP-FLOP INPUT FUNCTIONS + the two-letter convention: $D_A$, $J_A$, $K_A$... — the algebraic form of a logic diagram; from equations → diagram and back; why the convention names the input first and the flip-flop second.
7. MEALY vs MOORE: the same detector re-encoded as a 3-state Moore machine S0 (00), S1 (01), S2 (11) with y = AB (fires only in S2); the census: S0 −(x=1)→ S1 −(x=1)→ S2 −(x=1)→ S2, every x=0 returns to S0; the timing-shift witness on input 0,1,1,0,1,1,1: Mealy fires during the pulse (outputs 0,0,1,0,0,1,1) while the Moore re-encode fires the SAME pattern one clock later (0,0,0,1,0,0,1) — when each is preferred (Mealy: fewer states; Moore: cleaner timing, glitch-free outputs).
8. THE TRACE CRAFT: the pinned witness trace — input 0,1,1,0,1,1,1 from reset: states 00, 00, 01, 11, 00, 01, 11, 11; outputs 0,0,1,0,0,1,1; reading a timing chart column by column.
9. Close: forward to 6.3 (state tables feed reduction). GATE lens: state-table completion and diagram→table translation are standard questions.

**Pinned witnesses (pins-dld6.txt sections E-F):** the 8/8 detector table; the x=1 edge census; reachability {00,01,11} with 10 unreachable; the trace states 00 00 01 11 00 01 11 11 and outputs 0,0,1,0,0,1,1; the minterm censuses Σm(3,7), Σm(1,3,5,7); the run-of-1s law on 16/16 inputs; the Mealy/Moore shift (0,0,1,0,0,1,1 vs 0,0,0,1,0,0,1); the XOR machine 8/8 table, the 4-cycle, the x=0 split, Σm(1,3,4,6) and Σm(2,3,4,5).

**Quiz key (V-DLD62): [1, 3, 0, 2, 4]**

**Figure plan:** body: (1) THE DETECTOR CIRCUIT PANEL — two D flip-flops A/B, the single $xB$ gate feeding BOTH $D_A$ and y, the $x$ wire to $D_B$, CP rail; (2) THE STATE DIAGRAM — four circles (10 dashed as unreachable), all 8 directed edges with input/output labels; SOLUTION figures (2-3): the Mealy-vs-Moore timing strip (two aligned timelines: inputs, Mealy y, Moore y); the trace timeline (input row, state row, output row over the 7 witness pulses); the XOR machine's 4-cycle ring.

**Illustrations:** Illustration 1 the full 8-row table derivation narrated row by row (at least three rows walked); Illustration 2 the Moore re-encoding walk. Word floor 7,300.

**Builder-name registry:** part-a: `dld62DetectorSvg()`, `dld62StateDiagramSvg()`; part-b: `dld62XorCycleSvg()`, `dld62TwoLetterSvg()`; part-c: `dld62MealyMooreSvg()`, `dld62TraceSvg()`, `dld62MintermMapsSvg()`.
