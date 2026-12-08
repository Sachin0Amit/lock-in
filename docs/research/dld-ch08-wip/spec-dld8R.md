# SPEC seat 8.R — 'Unit 8 Completion Review' (part files part-dld8R-a/b/c.ts, blocks8Ra/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id dld-unit-8-completion-review, number 8.R. Sources: cs-dld-mano-ch6 + cs-dld-async-census (the same ground as the unit's three seats).

**Arc (sections):**
1. THE UNIT CENSUS: three seats, three engine-verified flagships — 8.1 designing without the clock (the SR-latch fundamental-mode census with the (0,0) memory column, the gated-D census, the oscillation witness, the 16-total-state census), 8.2 races and essential hazards (the non-critical and critical witnesses, the race-free coding versus the racing coding, the essential-hazard 0→1→0 witness with the delay-order cure, the static-1 census [1,0,1] with the consensus cure, the static-0 dual), 8.3 analysis (the six-step procedure, the Y = S + Ey flagship census, the five-leg walk, the stability ledger).
2. THE CONCEPT MAP (walk edge by edge): clocked flip-flop (6.1) → the async view (8.1: memory = delay, stability per cell) → the race problem (8.2: simultaneous secondary changes) → the analysis discipline (8.3: the six-step procedure) → the honest verdict (the clock's correctness-by-construction); each edge named (what the arrow carries).
3. THE BLOODLINES (three threads): the INSTABILITY thread: 6.1's race-around → 8.1's oscillator → 8.2's essential hazard → COA's arbiter problem; the CODING thread: 6.3's assignment orbits → 8.2's race-free adjacency → ch.9's state encodings; the CENSUS thread: 6.2's four instruments → 8.3's six steps → 7.x's whole-chapter verifiers.
4. THE HONEST TRADES RECAP: clocked versus clockless (correctness-by-construction versus speed and idle-power); fundamental versus pulse mode (levels versus pulses, the two-law contract); race-free coding versus delay control (restructure the assignment versus order the delays — the two cures for the two hazard families).
5. THE SELF-TEST LADDER: TEN questions cold, graded against the pinned witnesses — L1 recall (4): the two fundamental-mode laws; the race taxonomy (critical versus non-critical); the essential hazard's cause (unequal delays from one input); the six-step procedure. L2 combine (3): build the stability census for a given excitation (Y = S + R'y style); classify a given race from its two variable orders; apply the consensus cure to a given 2-level function. L3 synthesize (3): design a race-free coding for a given state-transition cycle; audit a given flow table for oscillation columns; explain why the master-slave construction is a cure for an async disease. FULL ANSWERS from the unit's pinned witnesses.
6. THE SPACED-REPETITION SCHEDULE: drill the forgettables (the race taxonomy and the essential-hazard cause — re-derive weekly), keep the keepers (the stability census and the six-step procedure — they recur everywhere); the week plan (day 1 reread 8.1+8.2; day 3 self-test cold; day 5 the L3 designs; day 7 the map from memory).
7. THE DOORSTEP: ch.9 'Programmable and Modern Logic' — HDLs and synthesis where the tool inserts hazard covers and audits races; COA takes async thinking into handshakes and arbiters; the GATE radar: hazards, races and flow tables are repeat marks across the papers.

**Pinned witnesses you may print (all in pins-dld8.txt):** every seat's flagship verdict (the census list above); the L2/L3 answers that are one-step derivations of pinned numbers.

**Quiz key (V-DLD8R): [4, 3, 2, 1, 0]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body (2): (1) THE UNIT CENSUS BANNER — three columns, one per seat, each carrying its flagship verdict; (2) THE CONCEPT MAP — the five-node edge-labelled walk from clocked flip-flop to the honest verdict. SOLUTION figures (2): the bloodline ladder (three threads as three vertical strands); the self-test ladder strip.

**Illustrations:** none new (the review cites the unit's own Illustrations). Word floor 7,300 (engine floor 7,000).

**Builder-name registry (orchestrator-assigned; parts must match exactly):** part-a: `dld8RCensusSvg()`, `dld8RMapSvg()`; part-b: `dld8RLadderSvg()`; part-c: `dld8RScheduleSvg()`.
