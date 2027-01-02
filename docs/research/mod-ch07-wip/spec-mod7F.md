# SEAT F SPEC — 7.6 'Current Gains in a Transistor' (EXAM-GAP LANE RUN 67)

- id `mod-current-gains-in-a-transistor`, number '7.6', export `lessonMod7F`, part `docs/research/mod-ch07-wip/part-mod7F.ts`, engine `v-mod7F.ts`, harness `check_mod7F.ts`.
- Quiz key PINNED **[0, 3, 2, 1, 1]**.
- prerequisites: ['mod-three-configurations-of-a-transistor'] (WRITTEN).
- sources: ['openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus', 'codata-2018'].

OUTLINE (every number from pin_check_mod7.py GROUND S6):
1. THE CURRENT LEDGER: I_E = I_B + I_C; α = I_C/I_E; β = I_C/I_B. Home-first: a river splitting, the tiny branch steering the big one. Definition callout (current gain) + the five-year-old line.
2. THE WORKED LEDGER: I_E = 5.0 mA, I_B = 0.05 mA → I_C = 4.95 mA, α = 0.99, β = 99; β = α/(1−α). DERIVATION block (>= 3 steps, result at block level): the β identity.
3. THE BASE-FRACTION LADDER: I_B = 2% of I_E → β = 49; 1% → 99; 0.5% → 199 — the tiny base branch rules the gain. TABLE: the ladder.
4. THE OUTPUT CHARACTERISTICS: the CE family of I_C-vs-V_CE curves at fixed I_B; the active region flat; saturation knee.
5. THE LOAD LINE + THE Q-POINT: V_CC = 10 V, R_C = 1 kΩ → I_C(sat) = 10 mA, V_CE(off) = 10 V; the Q-point ledger I_B = 40 µA, β = 100 → I_C = 4 mA, V_CE = 6.0 V (active). EXAMPLE: the Q-point ledger worked.
6. THE EXAM REGISTER: JEE/NEET's gain + load-line craft; the amplifier preview (the CS/electronics deep books hold the small-signal story).

FIGURE PLAN: F1 the river-split panel (I_E = I_B + I_C drawn to scale 4.95/0.05); F2 the base-fraction ladder bar (2%/1%/0.5% → 49/99/199); F3 the CE output characteristics family (the flat active region, the saturation knee); F4 the load line with the Q-point (10 mA / 10 V ends, Q at 4 mA / 6.0 V). SOLUTION FIGURES: exactly 3, on 3 distinct exercises.

EXERCISES (15: 2/3/3/3/2/2; >= 4 exam-style): L1 concept ×2 (what β measures; why I_B is tiny); L2 ledger ×3 (the 4.95 mA read; α = 0.99; β = 99); L3 ladder ×3 (49 at 2%; 199 at 0.5%; β = α/(1−α) at α = 0.995 → 199); L4 load line ×3 (the 10 mA end; the 10 V end; the Q at 6.0 V); L5 exam-style ×2 (the I_E = I_B + I_C identity check; the active-region test for the Q); L6 research ×2 (derive β = α/(1−α); why the load line's slope is −1/R_C).
