# SPEC seat 10.2 — 'The Craft Census' (part files part-dld102-a/b/c.ts, blocks102a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id dld-the-craft-census, number 10.2. Sources: cs-dld-mano-ch5 (the banked ch.5 extract — the MSI craft) + cs-dld-proglogic-census (the modern-flow craft of the census's last arm).

**Arc (sections):**
1. Opening — the map of 10.1 told you WHAT each layer is; the census tells you what you must be able to DO. The honest framing: gate-style numericals and university problem sets are the exam's shape, and every one of them is one of five crafts, each with a worked flagship of OUR OWN below (exam-style labelled, never claimed from a real paper).
2. CRAFT 1 — THE MAP METHOD (the K-map flagship): F(A,B,C,D) = Σm(0, 2, 5, 7, 8, 10, 13, 15). Walk it honestly: plot the 1s on the 16-cell map; find the two 4-cell groups — B′D′ (the WRAPPING group: the wrap law of 3.1) and BD; the cover F = B′D′ + BD; the punchline: F = B ⊙ D, the XNOR of two variables — engine-verified on all 16 rows.
3. CRAFT 2 — COUNTER DESIGN (the mod-6 flagship): 6 used states 000-101 on 3 flip-flops (ceil(log2 6) = 3), 110 and 111 the unused pair; the excitation table walk; the banked ch.7 cousin contrasted (the mod-6 Johnson with the 010↔101 stuck pair).
4. CRAFT 3 — TIMING ANALYSIS (the two witnesses): the banked 200-vs-70 ns law (7.2's trade); OUR OWN worked witness: one inverter (1.2 ns) + two 2-input AND stages (2.4 ns each) + a register setup (0.8 ns) = 6.8 ns.
5. CRAFT 4 — NUMBER-SYSTEM ARITHMETIC (the complement flagship): the 2's complement of 0101 is 1011 and of 1010 is 0110; the subtraction 7 − 3 in 4-bit 2's complement: 0111 + 1101 = (1)0100 — the carry DISCARDED, the answer 0100 = 4.
6. CRAFT 5 — THE MODERN ARM (the flow craft): a small RTL excerpt through 9.3's stations with each station's verifier named; the LUT-count arithmetic arm: the 4-bit adder = 8 LUTs at depth 4.
7. Close — the census table: five crafts, five flagships, each mapped to its home chapter and its drill; the honest advice: the exam is the MAP of 10.1 asked as arithmetic. Forward to 10.3. GATE lens: this census IS the section's numerical register.

**Pinned witnesses you may print (all engine-verified in pins-dld10.txt section B):** the flagship minimisation; the grouping law; the mod-6 census; the Johnson cousin; the 200-vs-70 ns law; the worked timing witness (6.8 ns); the complements; the 8-LUT 4-bit adder.

**Quiz key (V-DLD102): [0, 4, 1, 3, 0]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE FLAGSHIP MAP — the 16-cell K-map with the two 4-cell groups shaded, the XNOR punchline printed; (2) THE MOD-6 STATE RING. SOLUTION figures (2-3): the timing ladder (6.8 ns); the complement subtraction panel; the census table.

**Illustrations:** Illustration 1 the flagship map walked cell by cell; Illustration 2 the mod-6 excitation table built; Illustration 3 the timing witness summed. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `dld102FlagshipMapSvg()`, `dld102Mod6RingSvg()`; part-b: `dld102TimingLadderSvg()`, `dld102ComplementSvg()`; part-c: `dld102CensusTableSvg()`.
