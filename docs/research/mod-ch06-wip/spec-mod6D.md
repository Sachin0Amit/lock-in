# SEAT D SPEC — 6.4 'Fission and Fusion Previewed' (EXAM-GAP LANE RUN 66)

- id `mod-fission-fusion-previewed`, number '6.4', export `lessonMod6D`,
  part file `docs/research/mod-ch06-wip/part-mod6D.ts`, engine
  `docs/research/mod-ch06-wip/v-mod6D.ts`, harness
  `docs/research/mod-ch06-wip/check_mod6D.ts`.
- Quiz key PINNED **[3, 2, 1, 4, 1]**.
- prerequisites: ['mod-radioactivity-law', 'mod-mass-defect'] (both WRITTEN).
- sources: ['codata-2018', 'ame2020-atomic-masses', 'wna-physics-of-nuclear-energy', 'neet-2026-syllabus'].

OUTLINE (the teaching order; every number from pin_check_mod6.py GROUND):
1. THE CURVE'S TWO ARMS: 6.2 drew the BE/A curve and read the two gains
   (1.4261 up-slope, 0.93 down-slope). Now price them. Home-first: a slide
   you can climb onto from either end. Definition callouts (fission,
   fusion) + the five-year-old lines. History: Hahn-Strassmann 1938;
   Meitner-Frisch 1939 (Frisch borrowed 'fission' from biology); CP-1 1942;
   Bethe's p-p paper 1938; NIF ignition 2022.
2. THE FISSION CHANNEL: n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n. The atomic-mass
   ledger (the 92 electron books balance 56 + 36): 235.0439299 +
   1.00866491595 − 140.914411 − 91.9261562 − 3×1.00866491595 = 0.18603287
   u → the PROMPT release 173.2927 MeV (the WNA register for this channel
   ~170 MeV); the fragment β-cascades + gammas + delayed-neutron carry ≈
   26.7 MeV more → the canonical ~200 MeV total available (the honesty:
   never conflate the channel's prompt mass ledger with the total). DERIVATION
   block (>= 3 steps, result at block level): the mass ledger → the Q value.
3. THE GRAM REGISTER: 200 MeV = 3.204353268e-11 J per fission (0.734293
   MeV/nucleon of the 236-nucleon system); 2.562123e21 fissions per gram of
   U-235 → 8.21066e10 J per gram = 82.1 TJ/kg (the WNA register) = 22807.4
   kWh = the coal equivalent 2736.89 kg at 30 MJ/kg (2802.27 kg at 29.3
   MJ/kg). EXAMPLE: the 1-gram ledger worked.
4. THE CHAIN: ~2.43 prompt neutrons per fission; the delayed-neutron
   fraction 0.66 percent (0.016038 per fission — tiny but the reactor's
   steering wheel); k = 1 criticality named plainly.
5. THE FUSION LEDGER: the p-p net reaction 4 ¹H → ⁴He + 2e⁺ + 2ν (the
   ATOMIC ledger 4×1.007825031898 − 4.00260325413 = 0.0286968735 u) →
   26.7309 MeV total (6.6827 MeV/nucleon) — the positron rest-mass book
   2×0.511 = 1.022 MeV named; the D-T primed shot: ²H + ³H → ⁴He + n, Δm =
   0.01888289 u → 17.5886 MeV (3.5177/n). The honesty ratio: fusion carries
   9.1016× more per nucleon than fission. EXAMPLE: the D-T ledger worked.
6. THE SUN'S LEDGER + THE BARRIER: L = 3.846e26 W → ṁ = L/c² = 4.27925e9
   kg/s converted to energy; the lifetime ledger (10 percent core, 0.7
   percent mass→energy) = 3.25347e17 s = 10.309 Gyr. The barrier honesty:
   D-T touching distance 3.24258 fm → the classical Coulomb barrier
   0.444126 MeV; the solar-core kT at 1.57e7 K = 1.35387 keV — only
   0.003049 of the barrier (tunneling carries the Sun — ch.5's discipline
   pays off). The ignition register: NIF 2022, 2.05 MJ in → 3.15 MJ out
   (gain 1.5366). EXAM corner: NEET/JEE Nuclei register named.

FIGURE PLAN (>= 4 body figures, vivid warm palette, halo'd text):
F1 the two-arms slide panel (the BE/A curve as a slide, climb from the
   ²³⁸U end and the ⁴He end, the Ni-62 peak at the top); F2 the fission
   ledger bar (235.0439299 + 1.00866491595 vs 140.914411 + 91.9261562 +
   3×1.00866491595, the 0.18603287 u gap highlighted, prompt 173.2927 +
   carry 26.7 → 200); F3 the chain-and-delayed panel (a fission scene: 3
   neutrons out, one re-strikes; the 0.66 percent delayed riders drawn as
   the steering wheel); F4 the Sun ledger panel (4 H → He + energy, the
   4.27925e9 kg/s mass-to-energy read, the kT-vs-barrier honesty 0.003049).
   SOLUTION FIGURES: exactly 3, on 3 distinct exercises.

EXERCISES (15: L1 2, L2 3, L3 3, L4 3, L5 2, L6 2; >= 4 exam-style):
- L1 concept ×2 (why BOTH arms release energy; what 'prompt' means vs the
  total available).
- L2 channel reads ×3: the fission channel's Δm = 0.18603287 u; the D-T Q
  = 17.5886 MeV; the p-p net 26.7309 MeV.
- L3 per-nucleon arithmetic ×3: the fission system's 0.734293 MeV/nucleon;
  the D-T's 3.5177/n; the p-p's 6.6827/n.
- L4 the gram register ×3: 1 g of U-235 → 8.21066e10 J; the kWh read
  (22807.4); the coal equivalent at 30 MJ/kg (2736.89 kg).
- L5 exam-style ×2: the prompt-vs-total honesty (173.2927 + 26.7 ≈ 200);
  the fusion-per-nucleon ratio 9.1016 over fission.
- L6 research ×2: the Sun's lifetime ledger (10.309 Gyr from the 0.7
  percent and 10 percent inputs); the barrier-vs-kT honesty (0.003049 and
  why tunneling rescues the Sun).
