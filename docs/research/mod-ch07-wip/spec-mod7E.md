# SEAT E SPEC — 7.5 'Three Configurations of a Transistor' (EXAM-GAP LANE RUN 67)

- id `mod-three-configurations-of-a-transistor`, number '7.5', export `lessonMod7E`, part `docs/research/mod-ch07-wip/part-mod7E.ts`, engine `v-mod7E.ts`, harness `check_mod7E.ts`.
- Quiz key PINNED **[0, 2, 3, 4, 0]**.
- prerequisites: ['mod-rectifiers-and-transistors', 'mod-doping-and-carriers'] (both WRITTEN).
- sources: ['openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus', 'codata-2018'].

OUTLINE (every number from pin_check_mod7.py GROUND S5):
1. THREE SEATS AT ONE TABLE: the same transistor wired three ways — CB, CE, CC (common-base, common-emitter, common-collector). Home-first: the same seesaw viewed from three seats. Definition callouts + the five-year-old lines.
2. THE α↔β LEDGER: β = 100 → α = 0.990099; β = 200 → 0.995025; β = 49 → 0.98; α = 0.99 → β = 99; α = 0.98 → β = 49; α = 0.975 → β = 39; α < 1 ALWAYS (β = 1e6 → α = 0.999999 — the honesty: no transistor amplifies current in CB). DERIVATION block (>= 3 steps, result at block level): β = α/(1−α).
3. THE COMMON-EMITTER REGISTER: 180° phase inversion; input ~1 kΩ, output ~50 kΩ; the highest power gain — the workhorse.
4. THE COMMON-BASE REGISTER: no phase inversion; current gain α < 1; voltage gain lives here.
5. THE COMMON-COLLECTOR REGISTER: no inversion, voltage gain ~1 — the buffer; input ~750 kΩ register, output ~50 Ω register. TABLE: the three-configuration register (the exam's favorite table).
6. THE EXAM REGISTER: JEE/NEET asks this table verbatim; the cross-references to 7.6 (the gain ledgers deep-dive).

FIGURE PLAN: F1 the three-seats panel (CB/CE/CC as three small schematics); F2 the α-vs-β curve (0.98 at 49, 0.990099 at 100, 0.995025 at 200, the α<1 ceiling drawn); F3 the phase-inversion panel (the CE in/out wave flipped); F4 the impedance ladder bar (CC 750 kΩ in / 50 Ω out vs CE 1 kΩ / 50 kΩ). SOLUTION FIGURES: exactly 3, on 3 distinct exercises.

EXERCISES (15: 2/3/3/3/2/2; >= 4 exam-style): L1 concept ×2 (what 'common' means; why α < 1); L2 α↔β ×3 (0.990099 at 100; 49 at α = 0.98; 39 at 0.975); L3 registers ×3 (the CE inversion; the CC buffer; the CB voltage gain); L4 impedance ×3 (the CE ~1 kΩ/~50 kΩ; the CC 750 kΩ/50 Ω; which configuration for a buffer); L5 exam-style ×2 (the α<1 honesty at β = 1e6; the power-gain ranking); L6 research ×2 (derive β = α/(1−α) from I_E = I_B + I_C; why CE inverts — the output below the collector rail).
