# SPEC seat 5.3 — 'Magnitude Comparators and Decimal Adders' (part files part-dld53-a/b/c.ts, blocks53a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id dld-magnitude-comparators-decimal-adders, number 5.3. Sources: cs-dld-mano-ch5 (Mano ch.5 §5.3-5.4, real book) + cs-dld-nptel-comb (banked, L21 BCD adder).

**Arc (sections):**
1. Opening — two jobs of judgement: circuits that compare (is A bigger?) and circuits that count in tens (BCD arithmetic from 1.6's codes and CF ch.3's digit-per-cell). Why BOTH belong to the catalogue chapter: each is a well-defined function the factory can cast.
2. THE COMPARATOR, CELL BY CELL: the 1-bit cell (pinned 4/4): $G = x\cdot y'$, $L = x'\cdot y$, $E = x \equiv y$ (XNOR) — exactly one output high per row. The ALGORITHMIC METHOD (the chapter's design lesson): compare from the most significant end; the equality bits $x_i = A_iB_i + A_i'B_i'$; the 2-bit ladder derived in full (pinned 16/16): $E = x_1 x_0$, $G = A_1B_1' + x_1 A_0 B_0'$, $L = A_1'B_1 + x_1 A_0' B_0$.
3. THE 4-BIT COMPARATOR IDENTITY (pinned 256/256 — the run's strongest census): $(A{>}B) = A_3B_3' + x_3A_2B_2' + x_3x_2A_1B_1' + x_3x_2x_1A_0B_0'$ and its mirror for $A{<}B$; $(A{=}B) = x_3x_2x_1x_0$. Witnesses (pinned): $A=1011$ vs $B=0111$ → $G=1$; $A=0101$ vs $B=0110$ → $L=1$; $A=1001$ vs $B=1001$ → $E=1$. The regularity point: multilevel, regular, extendable — the algorithm IS the circuit.
4. THE 7485 AND THE CASCADE CONTRACT: 7485 is a 4-bit magnitude comparator with THREE extra inputs for cascading (book fact). OUR OWN explanation of the expansion contract: the incoming $\lt, =, \gt$ lines join the decision at the least-significant end, so a wider comparator is a chain of 4-bit verdicts.
5. THE DECIMAL ADDER: why decimal arithmetic needs its own block; the naive classical truth table is $2^9 = 512$ entries (nine inputs, five outputs) — the ITERATIVE escape: build from full adders (ch.4's 4.2) and patch the code, not the table.
6. THE BCD ADDER (pinned 200/200): two BCD digits + carry in, binary sum $s \in 0..19$; the correction detector $C = K + Z_8Z_4 + Z_8Z_2$ equals $s \ge 10$ on ALL 200 rows; when $C=1$ a second 4-bit adder adds $0110_2 = 6$; output digit + carry $= (s \operatorname{div} 10,\; s \bmod 10)$ on all 200 rows. Traces (pinned): $7+5$ → binary $1100$, $C=1$, $+6$ → $0010$ digit 2 carry 1; $9+8$ → $C=1$ → digit 7. THE 3-BLOCK STRUCTURE: top adder → detect → bottom adder; the bottom adder's own carry-out is ignored. The digit-serial ripple (pinned): $47+35$ → stage 1: $7+5$ → carry 1 digit 2; stage 2: $4+3+1$ → digit 8; result $82$; $59+78$ → stage 1: carry 1 digit 7; stage 2: carry 1 digit 3; final carry → $137$. The IC fact: 82S83 is a one-package BCD adder (with internal look-ahead).
7. Close: forward to 5.4 — the decoder+OR pattern becomes MEMORY: ROM and PLA.

**Pinned witnesses you may print (all engine-verified in pins-dld5.txt):** the 1-bit and 2-bit cells; the 4-bit identity + three witnesses; $C = K + Z_8Z_4 + Z_8Z_2$ on 200/200; the $7{+}5$ and $9{+}8$ correction traces; the $47{+}35 = 82$ and $59{+}78 = 137$ stage traces; the 512-entry count; the 7485 and 82S83 facts.

**Quiz key (V-DLD53): [2, 0, 4, 1, 3]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE COMPARATOR LADDER — the four $x_i$ XNOR pairs and the $G$/$L$ term lattice for the 4-bit identity, one witness row highlighted; (2) THE BCD ADDER BLOCK DIAGRAM — top 4-bit adder → the $C = K + Z_8Z_4 + Z_8Z_2$ detector → bottom adder adding $0110$, carry chain labelled, the $7{+}5$ trace annotated. SOLUTION figures (2-3): the 2-bit comparator 16-row panel; the $47{+}35$ two-stage trace strip; the $59{+}78$ double-carry strip.

**Illustrations:** Illustration 1 the 4-bit identity verified on the three witnesses; Illustration 2 the $47{+}35$ digit-serial walkthrough. Word floor 7,300 (engine floor 7,000).

**Builder-name registry (orchestrator-assigned; parts must match exactly):** part-a: `dld53ComparatorLadderSvg()`; part-b: `dld53BcdAdderBlocksSvg()`, `dld53Trace75Svg()`; part-c: `dld53TwoBitPanelSvg()`, `dld53Trace4735Svg()`, `dld53Trace5978Svg()`.
