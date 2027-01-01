# SEAT B SPEC — 6.2 'The Mass Defect' (EXAM-GAP LANE RUN 66)

- id `mod-mass-defect`, number '6.2', export `lessonMod6B`,
  part file `docs/research/mod-ch06-wip/part-mod6B.ts`, engine
  `docs/research/mod-ch06-wip/v-mod6B.ts`, harness
  `docs/research/mod-ch06-wip/check_mod6B.ts`.
- Quiz key PINNED **[4, 2, 3, 1, 3]**.
- prerequisites: ['mod-nuclear-arithmetic', 'mod-einsteins-equation'] (both WRITTEN).
- sources: ['codata-2018', 'ame2020-atomic-masses', 'openstax-up3-matter-waves', 'neet-2026-syllabus'].

OUTLINE (the teaching order; every number from pin_check_mod6.py GROUND):
1. THE MISSING GRAMS: 6.1 counted the nucleons. Now weigh them: the parts
   weigh MORE than the whole. Home-first: two biscuits stuck together weigh
   a hair less than the two apart — the sticking ate a crumb. Definition
   callout (mass defect) + the five-year-old line: Δm = Z·mH + N·mn −
   M_atom; EB = Δm·c² (Einstein's bookkeeping, mod-einsteins-equation).
2. THE DEUTERON LEDGER (the smallest worked case): 1·mH + 1·mn − M(²H) =
   2.016489947848 − 2.01410177812 = 0.0023881701 u → EB = 2.224566 MeV = 
   3.563818e-13 J → 1.112283 MeV/nucleon. DERIVATION block (>= 3 steps,
   result at block level): the atomic-mass ledger — why the electron books
   cancel (Z electrons in Z·mH, Z in the atom).
3. HELIUM-4 (the leap): Δm = 0.030376641 u → EB = 28.2956 MeV = 4.533396e-12
   J → 7.0739 MeV/nucleon — the jump from 1.112 to 7.074 per nucleon (the
   +5.9616 gap) — why ⁴He is the cliff-edge isotope.
4. THE LIGHT LADDER: ¹²C 92.1617 MeV → 7.6801/n; ¹⁴N 104.6598 → 7.4750/n;
   ¹⁶O 127.6193 → 7.9762/n. TABLE: the per-nucleon ladder.
5. THE IRON PEAK: ⁵⁶Fe ledger 26·mH + 30·mn = 56.463399 u vs M = 55.93493633
   u → Δm = 0.528462 u → EB = 492.2537 MeV = 7.886862e-11 J → 8.7904/n;
   ⁵⁸Fe 8.7923/n; ⁶²Ni Δm = 0.585363 u → EB = 545.2612 MeV → 8.7946/n —
   THE TRUE PEAK (the honesty: Fe-56 is the textbook's shorthand; Ni-62
   leads by 0.0042 MeV/nucleon). EXAMPLE blocks: the full Fe-56 ledger
   worked; the Ni-62 vs Fe-56 comparison.
6. THE HEAVY TAIL + THE CURVE: ²³⁸U Δm = 1.9341924 u → EB = 1801.69 MeV →
   7.5701/n; ²²⁶Ra 7.6625/n. The BE/A curve's shape: steep climb to the
   ~8.5 terrace, the Ni-62 peak, the gentle fall. The two arms read off the
   peak: fusion gains 8.5 − 7.0739 = 1.4261 MeV/nucleon moving ⁴He up;
   fission gains 8.5 − 7.5701 = 0.93 moving ²³⁸U down — the preview 6.4
   prices. EXAM corner: NEET/JEE Nuclei register named.

FIGURE PLAN (>= 4 body figures, vivid warm palette, halo'd text):
F1 the biscuit-joinery mass-defect panel (parts apart vs joined, the crumb
   labeled Δm); F2 the deuteron ledger bar (mH + mn vs M(²H), the 0.002388
   gap highlighted); F3 the BE/A curve (the ladder points 1.112283 / 7.0739
   / 7.6801 / 7.9762 / 8.7904 / 8.7946 / 7.5701 marked, the Ni-62 peak
   crowned); F4 the two-arms panel (up-slope arrow from ⁴He, down-slope
   arrow from ²³⁸U, both pointing at the ~8.5 terrace). SOLUTION FIGURES:
   exactly 3, on 3 distinct exercises.

EXERCISES (15: L1 2, L2 3, L3 3, L4 3, L5 2, L6 2; >= 4 exam-style):
- L1 concept ×2 (what the mass defect measures; why per-nucleon is the
  fair currency).
- L2 ledger reads ×3: the deuteron's Δm = 0.0023881701 u and EB =
  2.224566 MeV; He-4's 7.0739/n; C-12's 92.1617 MeV total.
- L3 per-nucleon arithmetic ×3: N-14's 7.4750/n; O-16's 7.9762/n; Ra-226's
  7.6625/n.
- L4 the iron peak ×3: Fe-56's EB = 492.2537 MeV from Δm = 0.528462 u;
  Ni-62's 8.7946/n; the Ni-leads-Fe-by-0.0042 honesty.
- L5 exam-style ×2: U-238's EB = 1801.69 MeV (Δm = 1.9341924 u → 7.5701/n);
  the electron-books-cancel why (the atomic-mass ledger).
- L6 research ×2: derive EB = Δm·c² in joules for He-4 (4.533396e-12 J);
  the two-arms argument (why BOTH fusion and fission release energy — the
  1.4261 and 0.93 gains).
