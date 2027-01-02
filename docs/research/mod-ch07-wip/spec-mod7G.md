# SEAT G SPEC — 7.7 'Special Purpose Diodes' (EXAM-GAP LANE RUN 67)

- id `mod-special-purpose-diodes`, number '7.7', export `lessonMod7G`, part `docs/research/mod-ch07-wip/part-mod7G.ts`, engine `v-mod7G.ts`, harness `check_mod7G.ts`.
- Quiz key PINNED **[4, 1, 3, 4, 2]**.
- prerequisites: ['mod-pn-junction', 'mod-current-gains-in-a-transistor'] (both WRITTEN).
- sources: ['openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus', 'codata-2018'].

OUTLINE (every number from pin_check_mod7.py GROUND S7):
1. THE FAMILY PORTRAIT: one p-n junction, four jobs — Zener (the voltage keeper), LED (the light maker), photodiode (the light reader), solar cell (the power plant); the varactor named. Home-first: same door, different jobs. Definition callouts + the five-year-old lines.
2. THE ZENER: reverse-biased breakdown as a FEATURE; the load holds V_z; the series-resistor ledger: V_in = 12, V_z = 6.2, I_z = 20 mA → R_s = 290 Ω; V_z = 5.1 → R_s = 345 Ω. DERIVATION block (>= 3 steps, result at block level): R_s = (V_in − V_z)/I_z.
3. THE LED: forward-biased; E(eV) = 1240/λ(nm): red 660 nm → 1.8788 eV; green 550 → 2.2545; blue 470 → 2.6383; IR GaAs 940 → 1.3191; the red knee ~1.9 V register; the color↔energy ledger. TABLE: the LED register.
4. THE PHOTODIODE + THE SOLAR CELL: reverse-biased reader vs forward-biased generator (no bias supply); V_oc ~0.62 V register for Si; the energy-harvest honesty.
5. THE VARACTOR: the reverse-biased capacitance knob (named, survey depth).
6. THE CHAPTER'S CLOSE + THE BOOK'S DOOR: ch.8 'The Modern Synthesis' next (the survey consolidates); the deep books named. EXAM corner: JEE/NEET register named.

FIGURE PLAN: F1 the family-portrait panel (four diode symbols with their jobs); F2 the Zener V-I curve (the sharp reverse knee at V_z with the load line); F3 the LED color-energy ladder (660/550/470/940 nm → 1.8788/2.2545/2.6383/1.3191 eV); F4 the photodiode-vs-solar-cell bias panel (reverse reader vs forward generator). SOLUTION FIGURES: exactly 3, on 3 distinct exercises.

EXERCISES (15: 2/3/3/3/2/2; >= 4 exam-style): L1 concept ×2 (why Zener runs in reverse; why the LED kneels at ~1.9 V); L2 Zener ×3 (R_s = 290; R_s = 345; the load holds V_z); L3 LED ×3 (1.8788 at 660; 2.2545 at 550; 1.3191 at 940); L4 roles ×3 (the photodiode's reverse bias; the solar cell's bias-free operation; the varactor's knob); L5 exam-style ×2 (the 2.6383 blue read; the Zener regulation vs the rectifier's ripple — 7.3's callback); L6 research ×2 (derive E = 1240/λ from hc; why the Zener's knee is sharp — the breakdown register named qualitatively).
