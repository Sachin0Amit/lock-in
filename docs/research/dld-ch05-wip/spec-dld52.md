# SPEC seat 5.2 — 'Multiplexers: the Data Selector' (part files part-dld52-a/b/c.ts, blocks52a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id dld-multiplexers-data-selector, number 5.2. Sources: cs-dld-mano-ch5 (Mano ch.5 §5.6, real book) + cs-dld-nptel-comb (banked, L36 mux-based design).

**Arc (sections):**
1. Opening — many sources, one channel: multiplexing in plain language; the data selector. Where the device lives in real machines (one honest paragraph: bus steering, register files feeding the ALU, communication time-sharing) — breadth only, no fabricated numbers.
2. THE 4-TO-1 MUX ANATOMY: four data lines $I_0..I_3$, selects $s_1 s_0$, the AND-OR skeleton; the select law $Y = I_{2s_1+s_0}$ (pinned, sampled on data word 1010); the function table. The structural insight (ties to 5.1): the mux's AND bank IS a decoder — a multiplexer is a decoder with the OR gate already wired in, and the data lines choose which minterms join the sum.
3. THE 8-TO-1 MUX REALIZES ANY n-VARIABLE FUNCTION: wire the truth-table column into the data lines. Flagship (pinned): $f = \Sigma m(0,1,3,6)$, 3 variables, 8-to-1 mux, data word $\mathbf{I} = [1,1,0,1,0,0,1,0]$ — engine-verified on all 8 rows. This is the ROM idea one size down (5.4 foreshadow).
4. THE n+1-VARIABLE TRICK (the residual/Shannon method): n selects + one residual variable on the data lines — data entries from $\{0, 1, z, z'\}$. OUR OWN worked function: $f = \Sigma m(0,1,3,6)$ with selects $(x,y)$ → residual table (pinned): $(x_0y_0) \to (1,1) = 1$; $(x_0y_1) \to (0,1) = z$; $(x_1y_0) \to (0,0) = 0$; $(x_1y_1) \to (1,0) = z'$ — data lines $[1,\; z,\; 0,\; z']$, engine-verified on all 8 rows. Second witness (pinned): $g = \Sigma m(1,3,5,6)$ → data lines $[z, z, z, z']$ — three $z$'s and one $z'$. The size law: an $(n{+}1)$-variable function needs only a $2^n$-to-1 mux.
5. THE QUAD 2-TO-1 (74157-class): four 2-to-1 muxes, common select S, common enable E; the E/S law (pinned 4/4): $E=1$ → all outputs low; $E=0, S=0$ → the A lines; $E=0, S=1$ → the B lines. Read it honestly: four muxes that select one PAIR of 4-bit words. Enables expand muxes into bigger ones.
6. GATE LENS: the residual method is the exam speed drill — given $\Sigma m$-lists, produce the data word fast; one worked exam-style item inside the prose.
7. Close: forward to 5.3 — from selecting data to JUDGING data (comparators) and counting in tens (decimal adders).

**Pinned witnesses you may print (all engine-verified in pins-dld5.txt):** the select law sample; $f$'s data word $[1,1,0,1,0,0,1,0]$; the residual table and data lines $[1, z, 0, z']$; $g$'s data lines $[z, z, z, z']$; the E/S law 4/4; the 74157-class fact. NOTHING else numeric.

**Quiz key (V-DLD52): [4, 1, 0, 2, 3]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE 4-TO-1 MUX PANEL — the AND-OR skeleton with selects decoded, one $s_1s_0 = 10$ path highlighted to $I_2$; (2) THE RESIDUAL METHOD PANEL — the 4-to-1 mux with data lines labelled $1, z, 0, z'$, selects $(x,y)$, and the residual table beside it. SOLUTION figures (2-3): the 8-to-1 data-word wiring strip for $f$ (the column $[1,1,0,1,0,0,1,0]$ against the minterm labels); the $[z,z,z,z']$ pattern panel for $g$; the quad 2-to-1 E/S truth strip.

**Illustrations:** Illustration 1 the 8-to-1 realization of $f$ walked minterm by minterm; Illustration 2 the residual derivation of $[1, z, 0, z']$ narrated row by row. Word floor 7,300 (engine floor 7,000).

**Builder-name registry (orchestrator-assigned; parts must match exactly):** part-a: `dld52Mux41Svg()`; part-b: `dld52ResidualPanelSvg()`, `dld52DataWordStripSvg()`; part-c: `dld52QuadEsSvg()`, `dld52PatternGPanelSvg()`.
