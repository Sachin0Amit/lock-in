# SEAT C SPEC — 6.3 'Radioactivity's Law' (EXAM-GAP LANE RUN 66)

- id `mod-radioactivity-law`, number '6.3', export `lessonMod6C`,
  part file `docs/research/mod-ch06-wip/part-mod6C.ts`, engine
  `docs/research/mod-ch06-wip/v-mod6C.ts`, harness
  `docs/research/mod-ch06-wip/check_mod6C.ts`.
- Quiz key PINNED **[3, 0, 4, 4, 2]**.
- prerequisites: ['mod-mass-defect', 'mod-nuclear-arithmetic'] (both WRITTEN).
- sources: ['codata-2018', 'ame2020-atomic-masses', 'openstax-up3-matter-waves', 'jee-main-2026-syllabus'].

OUTLINE (the teaching order; every number from pin_check_mod6.py GROUND):
1. THE SHAKE THAT WON'T STOP: some nuclei are overweight (the A = 40 K−Ar
   gap previewed the instability). They shed pieces — radioactivity.
   Home-first: a popcorn kernel that pops when IT decides, not when you
   ask. The 1902 Rutherford-Soddy law named. Definition callout
   (radioactive decay) + the five-year-old line. History: Becquerel 1896,
   the Curies 1898, Rutherford's α/β 1899, Villard's γ 1900, Marie's 1911
   second Nobel, Soddy's 'isotope' 1913.
2. THE LAW: N = N₀e^(−λt). λ the decay constant (per-atom per-second
   probability); no atom ages — the odds never change. DERIVATION block
   (>= 3 steps, result at block level): dN/dt = −λN → the exponential;
   λ = ln2/T½ (ln2 = 0.69314718056).
3. THE THREE DIALS: half-life T½, mean life τ = 1/λ = T½/ln2 ≈ 1.4427·T½,
   activity A = λN (the becquerel). N/N₀ at one mean life = e⁻¹ =
   0.36787944 (37 percent — the mean life's honest meaning). The ladder
   table: 1 → 0.5; 2 → 0.25 (75 percent decayed); 3 → 0.125; 4 → 0.0625;
   10 → 9.77e-4.
4. THE CURIE REGISTER: Ra-226 T½ = 1600 y → λ = 1.37278e-11 s⁻¹ (Julian
   year 3.1557600e7 s); τ = 2308.19 y; 1 g of Ra-226 = 2.664432e21 atoms →
   A = 3.65658e10 Bq vs the historical Ci = 3.7e10 Bq — the −1.1749 percent
   gap NAMED (the 1910 Ci sat on crude mass estimates; the engine ledger is
   today's AME2020 mass). EXAMPLE: the 1-gram radium ledger worked.
5. THE DATING REGISTER: C-14 T½ = 5730 y → λ = 3.83330e-12 s⁻¹; τ = 8266.79
   y; pure C-14 → 1.64939e11 Bq/g (the safety register 1.65e11 — the
   engine lands within 0.04 percent); living carbon: the 1.2e-12 isotope
   ratio → 6.022e10 C-14 atoms per gram → engine A₀ = 0.23078 Bq/g vs the
   1950 laboratory standard 0.226 Bq/g (the −2.077 percent gap NAMED);
   ages: half → 5730 y; quarter → 11460 y; a sample at 0.115 Bq/g → 5752.9
   y; living/16 → 22920 y. EXAMPLE: the wood-cloving ledger worked.
6. THE MEDICAL + GEOLOGY REGISTERS: I-131 T½ = 8.0252 d → λ = 9.99668e-7
   s⁻¹, τ = 11.5786 d; after 24 d → 0.12582 remains, 48 d → 0.01583; Co-60
   5.2714 y → λ = 4.16673e-9 s⁻¹; Rn-222 3.8235 d; U-238 4.468e9 y → λ =
   4.91589e-18 s⁻¹; U-235 7.04e8 y → λ = 3.11996e-17 s⁻¹ (the ratio 6.3432
   — why rock dating works). EXAM corner: JEE/NEET Nuclei register named.

FIGURE PLAN (>= 4 body figures, vivid warm palette, halo'd text):
F1 the popcorn-lottery decay panel (a grid of kernels, some popped each
   tick — constant odds); F2 the exponential curve N/N₀ vs t with the
   half-life ladder marked (0.5/0.25/0.125/0.0625 at T½ gridlines); F3 the
   three-dials panel (T½ / τ / A as three labeled gauges with their engine
   values for Ra-226); F4 the C-14 dating timeline (living 0.23078 Bq/g →
   5730 y → 11460 y → 22920 y with the sample's 0.115 read marked).
   SOLUTION FIGURES: exactly 3, on 3 distinct exercises.

EXERCISES (15: L1 2, L2 3, L3 3, L4 3, L5 2, L6 2; >= 4 exam-style):
- L1 concept ×2 (what λ measures; why decay is a lottery not an aging).
- L2 ladder reads ×3: remaining after 3 half-lives (0.125); the percent
  decayed after 2 (75); N/N₀ at one mean life (0.36787944).
- L3 λ arithmetic ×3: Ra-226's λ = 1.37278e-11 s⁻¹; I-131's λ = 9.99668e-7
  s⁻¹ and τ = 11.5786 d; C-14's λ = 3.83330e-12 s⁻¹.
- L4 activity arithmetic ×3: the 1-g Ra ledger → 3.65658e10 Bq; the Ci gap
  −1.1749 percent; pure-C-14 1.64939e11 Bq/g.
- L5 exam-style ×2: the 0.115 Bq/g sample's age (5752.9 y); I-131's 48-day
  washout (0.01583 remains).
- L6 research ×2: derive τ = T½/ln2 and the 1.4427 factor; the U-235/U-238
  λ ratio 6.3432 and what it does for geology clocks.
