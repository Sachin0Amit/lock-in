# SEAT C SPEC — 7.3 'Rectifiers and Transistors' (EXAM-GAP LANE RUN 67)

- id `mod-rectifiers-and-transistors`, number '7.3', export `lessonMod7C`, part `docs/research/mod-ch07-wip/part-mod7C.ts`, engine `v-mod7C.ts`, harness `check_mod7C.ts`.
- Quiz key PINNED **[2, 0, 0, 4, 1]**.
- prerequisites: ['mod-pn-junction', 'mod-doping-and-carriers'] (both WRITTEN).
- sources: ['codata-2018', 'openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus'].

OUTLINE (every number from pin_check_mod7.py GROUND S3):
1. THE JOB: AC in, DC out — the diode as a one-way valve. Home-first: a turnstile that only turns one way. Definition callout (rectifier) + the five-year-old line.
2. THE HALF-WAVE RECTIFIER: V_dc = V_m/π = 0.31831 V_m; ripple 1.21 (engine 1.2112); efficiency 40.6%; PIV = V_m; f_out = f_in. DERIVATION block (>= 3 steps, result at block level): the average of the half-sine.
3. THE FULL-WAVE: V_dc = 2V_m/π = 0.63662 V_m (the exact 2× beat); ripple 0.48 (engine 0.4834); efficiency 81.2%; center-tap PIV = 2V_m, bridge PIV = V_m; f_out = 2f_in. TABLE: the HW/FW register.
4. THE CAPACITOR FILTER: ripple ≈ I/(2fC); the worked ledger V_m = 10 V, C = 100 µF, I = 50 mA, f = 50 Hz → Vr = 5.0 V, V_dc ≈ 7.5 V. EXAMPLE: the filter ledger worked.
5. THE WORKED DC LEDGERS at V_m = 20 V: HW 6.3662 V, FW 12.7324 V; the PIV craft (why the center-tap diode must hold 2V_m).
6. THE TRANSISTOR NAMED: the third terminal idea — the chapter's doorway to 7.4-7.6; the IC history (Kilby 1958, Noyce 1959). EXAM corner: JEE/NEET register named.

FIGURE PLAN: F1 the turnstile panel (the one-way valve drawn); F2 the HW waveform panel (the sine with every other hump removed, 0.31831·V_m dc line); F3 the FW bridge panel (the four-diode diamond, both humps kept, 0.63662·V_m dc line); F4 the filter panel (the ripple sawtooth Vr = 5.0 V on the 7.5 V mean). SOLUTION FIGURES: exactly 3, on 3 distinct exercises.

EXERCISES (15: 2/3/3/3/2/2; >= 4 exam-style): L1 concept ×2 (why a diode rectifies; why FW doubles f); L2 dc-reads ×3 (0.31831; 0.63662; the V_m = 20 ledgers 6.3662/12.7324); L3 registers ×3 (ripple 1.21 vs 0.48; efficiency 40.6/81.2; the PIV craft); L4 filter ×3 (the 5.0 V ripple; the 7.5 V mean; the I/(2fC) form); L5 exam-style ×2 (the bridge-vs-center-tap PIV; the 2× efficiency identity); L6 research ×2 (derive the HW average ∫; why ripple falls with C — the 1/C law).
