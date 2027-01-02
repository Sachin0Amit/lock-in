# SEAT B SPEC — 7.2 'The p-n Junction' (EXAM-GAP LANE RUN 67)

- id `mod-pn-junction`, number '7.2', export `lessonMod7B`, part `docs/research/mod-ch07-wip/part-mod7B.ts`, engine `v-mod7B.ts`, harness `check_mod7B.ts`.
- Quiz key PINNED **[4, 2, 0, 0, 1]**.
- prerequisites: ['mod-doping-and-carriers'] (WRITTEN).
- sources: ['codata-2018', 'openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus'].

OUTLINE (every number from pin_check_mod7.py GROUND S2):
1. THE MEETING: p-side and n-side joined — the diffusion story, the depletion region built of immobile ions. Home-first: two crowds meeting in a doorway. Definition callout (depletion region) + the five-year-old line.
2. THE BUILT-IN POTENTIAL: V_bi = (kT/e)·ln(N_A·N_D/n_i²) — symmetric 1e16 doping → engine 0.69293 V (the 0.7 register named; Ge ~0.3 V); the asymmetric pair (1e15 × 1e17) → 0.693353 V — the SAME product N_A·N_D = 1e32 gives the SAME V_bi (the teaching beat). DERIVATION block (>= 3 steps, result at block level): V_bi from the balance.
3. THE DEPLETION WIDTH: symmetric 1e16 → 4.2378e-7 m = 0.42378 µm, half each side; asymmetric (1e15 × 1e17) → 9.516231e-7 m with 0.0099010 into the light side — the light side pays (the W ∝ 1/N law read).
4. THE DIODE EQUATION: I = I₀(e^(V/VT) − 1) with VT = 25.852 mV; e^(0.6/VT) − 1 = 1.2010370e10; e^(0.1/VT) − 1 = 46.8549; +60 mV → ×10.18487 (the ≈60 mV/decade register — VT·ln10 = 59.53 mV named); reverse −0.5 V → −1 (saturation). EXAMPLE: the I/I₀ ledger worked.
5. THE V-I CURVE + THE KNEE: Si 0.7 V, Ge 0.3 V; the forward conduction story; reverse saturation I₀; breakdown previewed for 7.7. TABLE: the Si/Ge knee register.
6. THE HISTORY: Braun 1874, Shockley's junction theory 1949. EXAM corner: JEE/NEET register named.

FIGURE PLAN: F1 the doorway-crowd depletion panel (p | depletion | n with the immobile-ion rows); F2 the V_bi band diagram (the bent bands, 0.69293 V marked); F3 the diode V-I curve (the knee at 0.7 V, the reverse saturation flat line); F4 the asymmetric depletion panel (the light side pays, 0.0099010 share drawn). SOLUTION FIGURES: exactly 3, on 3 distinct exercises.

EXERCISES (15: 2/3/3/3/2/2; >= 4 exam-style): L1 concept ×2 (why depletion forms; why V_bi is built-in); L2 V_bi ×3 (0.69293; the product-teaching beat 0.693353; Ge 0.3); L3 width ×3 (0.42378 µm symmetric; 0.9516231 µm asymmetric; the light-side share); L4 diode-equation ×3 (the 1.2010370e10 read at 0.6 V; the 46.8549 at 0.1 V; the 10.18487 decade); L5 exam-style ×2 (the knee register 0.7/0.3; the reverse saturation −1); L6 research ×2 (derive V_bi = VT·ln(NAND/ni²); why the width grows with reverse bias — the W ∝ √(V_bi+VR) law named qualitatively).
