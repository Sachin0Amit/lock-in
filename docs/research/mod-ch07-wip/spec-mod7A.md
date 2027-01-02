# SEAT A SPEC — 7.1 'Doping and Carriers' (EXAM-GAP LANE RUN 67)

- id `mod-doping-and-carriers`, number '7.1', export `lessonMod7A`, part `docs/research/mod-ch07-wip/part-mod7A.ts`, engine `v-mod7A.ts`, harness `check_mod7A.ts`.
- Quiz key PINNED **[2, 4, 0, 1, 0]**.
- prerequisites: ['mod-size-of-nuclei', 'mod-the-series-census'] (both WRITTEN).
- sources: ['codata-2018', 'openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus'].

OUTLINE (every number from pin_check_mod7.py GROUND S1):
1. THE FLOODGATE: ch.6 ended in the nucleus; ch.7 steps into the crystal — the third big material story (conductor/insulator/semiconductor). Home-first: a gate that opens only when the right key arrives. The band-gap register: Si 1.12 eV (the exam 1.1 rounding named), Ge 0.72 (0.7 named). Definition callout (semiconductor) + the five-year-old line.
2. THE INTRINSIC CRYSTAL: n_i(Si) = the published 1.0e10 /cm³ register (the naive √(NcNv)exp(−Eg/2kT) formula gives 6.676e9 — the honesty beat: it misses the temperature-dependent gap; the textbook 1.5e10 register named as the exam currency); Ge 2.4e13. TABLE: the Si/Ge register.
3. THE MASS-ACTION LADDER (the 1.5e10 arithmetic): n_i² = 2.25e20; N_D = 1e16 → p = 2.25e4 /cm³; N_D = 5e16 → 4.5e3; N_A = 1e15 → n = 2.25e5; the np = n_i² identity. DERIVATION block (>= 3 steps, result at block level): the mass-action law.
4. DOPING: donors (P, 0.045 eV below Ec) and acceptors (B, 0.045 eV above Ev); kT/level = 0.5745 (ionization near-complete at 300 K); n ≈ N_D, the majority/minority language.
5. THE CONDUCTIVITY LEDGER (µn = 1350, µp = 480 cm²/V·s): σ = e(nµn + pµp); N_D = 1e16 → σ = 2.162938 (Ω·cm)⁻¹ → ρ = 0.462334 Ω·cm; intrinsic ρ = 227377.4 Ω·cm (the ~2.3e5 register); copper 5.96e5 — 275551× the doped Si, ~1.36e11× the intrinsic Si. EXAMPLE blocks: the full N_D = 1e16 ledger worked.
6. THE EXAM REGISTER: JEE/NEET 'Semiconductor Electronics' unit named; the history: the transistor 1947, Nobel 1956.

FIGURE PLAN (>= 4 body figures, vivid warm palette, halo'd text):
F1 the conductor/insulator/semiconductor three-gate panel (gap widths to scale); F2 the doping before/after panel (the donor rung 0.045 eV below Ec, the acceptor rung above Ev); F3 the mass-action seesaw (N_D up → p down, the n_i² balance drawn); F4 the conductivity ladder bar (intrinsic 2.3e5 → doped 0.462334 → copper 1.7e-6 Ω·cm, log-feel labels honest). SOLUTION FIGURES: exactly 3, on 3 distinct exercises.

EXERCISES (15: L1 2, L2 3, L3 3, L4 3, L5 2, L6 2; >= 4 exam-style): L1 concept ×2 (what doping buys; why n_i is tiny); L2 mass-action ×3 (2.25e4 at 1e16; 4.5e3 at 5e16; 2.25e5 at N_A=1e15); L3 conductivity ×3 (σ = 2.162938; ρ = 0.462334; the intrinsic 227377.4); L4 registers ×3 (the 1.5e10 vs 1.0e10 vs naive 6.676e9 honesty; the 0.045 eV levels; the kT/level 0.5745); L5 exam-style ×2 (the copper contrast 275551×; Ge 2.4e13 vs Si); L6 research ×2 (derive σ = e(nµn+pµp) and the ρ ladder; why the naive formula undershoots — the T-dependent gap).
