# SEAT D SPEC — 7.4 'Logic Gates Previewed' (EXAM-GAP LANE RUN 67)

- id `mod-logic-gates-previewed`, number '7.4', export `lessonMod7D`, part `docs/research/mod-ch07-wip/part-mod7D.ts`, engine `v-mod7D.ts`, harness `check_mod7D.ts`.
- Quiz key PINNED **[3, 1, 1, 2, 4]**.
- prerequisites: ['mod-rectifiers-and-transistors', 'dld-boolean-algebra-axioms'] (both WRITTEN — the second is the CS shelf's own gate-algebra lesson: the cross-reference the no-duplication contract demands).
- sources: ['openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus', 'dld-gate-census-ic-families'].

OUTLINE (every number from pin_check_mod7.py GROUND S4):
1. THE SURVEY'S DOOR TO THE DIGITAL WORLD: the transistor as a switch — cutoff (both junctions reverse), saturation (both forward), active (BE forward, BC reverse). Home-first: a light switch, not a dimmer. Definition callout (logic level) + the five-year-old line.
2. THE THREE BASIC GATES: AND [0,0,0,1], OR [0,1,1,1], NOT [1,0] — truth tables read aloud. TABLE: the truth tables.
3. THE UNIVERSAL PAIR: NAND [1,1,1,0] and NOR [1,0,0,0] — every gate built from either (the identity checks: NAND = NOT·AND; NOR = NOT+OR).
4. DE MORGAN: (A·B)' = A'+B' and (A+B)' = A'·B' (the row-by-row verification [1,1,1,0] and [1,0,0,0]); XOR [0,1,1,0] named.
5. THE DIODE-LOGIC REGISTER (survey depth): the OR gate (any high pulls high), the AND gate (any low pulls low); the transistor switch completes NOT. CROSS-REFERENCE: the CS shelf's digital-logic-design book owns the deep — dld-gate-census-ic-families is the next rung (the no-duplication contract honored in prose).
6. THE EXAM REGISTER: the JEE/NEET unit carries the truth-table craft + the region identification; the IC history (Kilby 1958, Noyce 1959).

FIGURE PLAN: F1 the switch panel (cutoff/saturation as open/closed); F2 the AND/OR truth-table panels (the four row lamps each); F3 the NAND-universal panel (AND/OR/NOT built from NAND chips); F4 the diode-OR schematic (two diodes + a pull-down, survey depth). SOLUTION FIGURES: exactly 3, on 3 distinct exercises.

EXERCISES (15: 2/3/3/3/2/2; >= 4 exam-style): L1 concept ×2 (what a logic level is; why NAND is universal); L2 truth-tables ×3 (AND; OR; XOR rows); L3 identities ×3 (NAND = NOT·AND; De Morgan ×2); L4 regions ×3 (cutoff; saturation; active); L5 exam-style ×2 (the diode-OR pull; the diode-AND pull); L6 research ×2 (build OR from NORs; the NAND-only NOT).
