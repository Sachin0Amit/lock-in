# SPEC seat 9.R — 'Unit 9 Completion Review' (part files part-dld9R-a/b/c.ts, blocks9Ra/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id dld-unit-9-completion-review, number 9.R. Sources: cs-dld-proglogic-census + cs-dld-mano-ch5 (the unit's two ground keys, both logged in SOURCE_LOG.md).

**Arc (sections):**
1. The unit census — three seats, three engine-verified flagships: 9.1 the RTL idea (registers + clouds, three styles, two readers, the standards census 1364/1364.1/1800/1076); 9.2 the programmable ladder (PLA 16 x 48 x 8, PAL's fixed-OR trade, CPLD, FPGA with the LUT law 2^k and the 65,536 census); 9.3 the synthesis flow (7 stations, the 2-LUT full adder, the 64-LUT ripple flagship, the 18.0 ns budget, the verification census).
2. The concept map — one honest edge chain: 7.4's register-transfer NOTATION (RTL) → the HDL code of 9.1 → the fabric of 9.2 (the 82S100's program table growing into the LUT) → the flow of 9.3 (the same K-map equations, re-derived by tool) → ch.10's whole-book map and COA's data path. Name the bridge each edge carries (notation→code; code→fabric; fabric→bitstream).
3. The three bloodlines: (i) the ABSTRACTION line — from gates to RTL to netlist to bitstream (each level hides the one below); (ii) the ECONOMICS line — fixed-IC → PLA → PAL → CPLD → FPGA (unit cost versus NRE, the design-mask trade); (iii) the VERIFICATION line — from 6.5's eyeball check to testbench + coverage + equivalence (machines too big to check by hand).
4. The honest trades recap: hand-drawn versus synthesised (you still must KNOW 4.1's six-step discipline — the tool does not remove the understanding, it removes the drawing); simulation versus synthesis (the two readers and the subset law); PLA sharing versus PAL speed; the depth-32 ripple price versus the pipelined/carry-look-ahead cures.
5. The self-test ladder: a 10-question self-test spanning L1 recall (name the stations, the LUT bit count), L2 combine (compute the LUTs for an 8-bit adder = 16, the FFs for 9 states = 4), L3 synthesize (plan a small design's testbench). Answers worked, keys honest — the reader grades themselves.
6. The spaced-repetition schedule: forgettables (the standards numbers, the mux-tree counts) versus keepers (the RTL trio, the ladder census, the flow) — a one-week drill plan against the unit's censuses.
7. The doorstep: programmable logic was the modern arc; ch.10 maps the WHOLE book from axiom to data path and hands you to COA at register-level machines; the GATE exam's modern syllabus names HDL, PLDs and the flow.

**Pinned witnesses you may print (all engine-verified in pins-dld9.txt):** the three flagships' numbers (2-LUT per full adder, 64 LUTs depth 32, 18.0 ns, 65,536 functions, 2^k law, 82S100 16 x 48 x 8, 3 FFs for 5 states); the three bloodlines; the self-test ladder's computed answers (8-bit adder: 16 LUTs; 9 states: 4 FFs).

**Quiz key (V-DLD9R): [2, 2, 3, 0, 4]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE UNIT MAP — the three seats as islands with the bridges named (notation→code, code→fabric, fabric→bitstream), the bloodlines as three coloured threads left to right; (2) THE LADDER RECAP — the four rungs with each rung's pinned number printed (82S100, the LUT law, the flow stations). SOLUTION figures (1-2): the self-test grading panel; the week drill calendar.

**Illustrations:** Illustration 1 the self-test worked (three questions solved end to end); Illustration 2 the bloodlines walked. Word floor 7,300 (engine floor 7,000).

**Builder-name registry (orchestrator-assigned; parts must match exactly):** part-a: `dld9RUnitMapSvg()`, `dld9RLadderRecapSvg()`; part-b: `dld9RSelfTestSvg()`; part-c: `dld9RWeekPlanSvg()`.
