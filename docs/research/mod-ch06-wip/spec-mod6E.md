# SEAT E SPEC — 6.5 'Size of Nuclei' (EXAM-GAP LANE RUN 66)

- id `mod-size-of-nuclei`, number '6.5', export `lessonMod6E`,
  part file `docs/research/mod-ch06-wip/part-mod6E.ts`, engine
  `docs/research/mod-ch06-wip/v-mod6E.ts`, harness
  `docs/research/mod-ch06-wip/check_mod6E.ts`.
- Quiz key PINNED **[2, 1, 4, 0, 2]**.
- prerequisites: ['mod-fission-fusion-previewed', 'mod-de-broglie-matter-waves'] (both WRITTEN).
- sources: ['codata-2018', 'ame2020-atomic-masses', 'openstax-up3-matter-waves', 'jee-main-2026-syllabus'].

OUTLINE (the teaching order; every number from pin_check_mod6.py GROUND):
1. THE RULER PROBLEM: the nucleus is too small for any ordinary ruler —
   light's wavelength (hundreds of nm) is a hundred-million times too long.
   Home-first: measuring a marble by rolling beach balls over it. The
   chapter's closer: how big IS the pit? Definition callout (nuclear
   radius) + the five-year-old line.
2. RUTHERFORD'S 1911 UPPER BOUND: the closest-approach ledger — a 5.5 MeV
   α on Au (Z = 79) stops at r = (1/4πε₀)·2Ze²/KE = 1.439964×2×79/5.5 =
   41.3626 fm — the nucleus is AT MOST that wide. The honesty: the TRUE Au
   radius is 6.98238 fm — the bound missed by 5.9244×. The Geiger-Marsden
   register: 7.7 MeV α on Au → 29.5484 fm; 5 MeV α on Cu (Z = 29) →
   16.7036 fm. DERIVATION block (>= 3 steps, result at block level): the
   closest-approach formula from energy conservation.
3. THE ELECTRON PROBE (Hofstadter's register): ħc = 197.3269804 MeV·fm; a
   200 MeV electron carries de Broglie λ = pc ≈ E → 0.986635 fm — under
   1 fm, so it RESOLVES the nucleus; 500 MeV → 0.394654 fm. The wave-side
   of ch.5 pays the bill. Nobel 1961.
4. THE R = R₀A^(1/3) LAW: the empirical radius law with R₀ = 1.2 fm:
   A = 1 → 1.2; 4 → 1.90488; 12 → 2.74731; 16 → 3.02389; 27 → 3.6 EXACTLY
   (the cube root of 27 is 3 — the exam's favorite); 56 → 4.59103; 63 →
   4.77487; 107 → 5.69695; 197 → 6.98238; 208 → 7.10999; 238 → 7.43659 fm.
   TABLE: the radius census. The A^(1/3) reading: volume ∝ A.
5. THE CONSTANT DENSITY (the liquid-drop teaser): ρ = M/(4πR³/3) = 3u/(4πR₀³)
   = 2.29412e17 kg/m³ — INDEPENDENT of A (the V/A identity verified for
   A = 56 vs 238); the teaspoon register: 5 cm³ → 1.14706e12 kg (≈ 2e-13
   of Earth's mass); the ratios: 2.02304e13 vs lead (11340 kg/m³), 2.29412e14
   vs water. EXAMPLE: the density derivation worked.
6. THE DOORWAY: the constant density + the two-arms energy story = the
   liquid-drop model's doorway — the deep nuclear-physics book opens
   there; this survey's first pass closes. EXAM corner: JEE/NEET Nuclei
   register named.

FIGURE PLAN (>= 4 body figures, vivid warm palette, halo'd text):
F1 the beach-ball ruler problem panel (a long wave rolling over a tiny
   pit — can't see it); F2 the 1911 closest-approach panel (the α's track
   bending in, the 41.3626 fm stop point vs the true 6.98238 fm radius
   circle); F3 the electron-probe panel (a 0.986635 fm wave rippling past
   a 7 fm nucleus — it resolves); F4 the radius-vs-A curve (1.2 / 1.90488
   / 2.74731 / 3.6 / 4.59103 / 6.98238 / 7.10999 / 7.43659 fm points with
   the A^(1/3) law drawn through). SOLUTION FIGURES: exactly 3, on 3
   distinct exercises.

EXERCISES (15: L1 2, L2 3, L3 3, L4 3, L5 2, L6 2; >= 4 exam-style):
- L1 concept ×2 (why ordinary light can't see a nucleus; what A^(1/3)
  implies about volume).
- L2 radius reads ×3: Al-27's 3.6 fm (the exact cube root); Pb-208's
  7.10999 fm; U-238's 7.43659 fm.
- L3 closest-approach arithmetic ×3: the 5.5 MeV α on Au bound (41.3626
  fm); the 7.7 MeV Geiger-Marsden register (29.5484 fm); the 5 MeV α on
  Cu (16.7036 fm).
- L4 probe arithmetic ×3: the 200 MeV electron's 0.986635 fm; the 500 MeV
  probe's 0.394654 fm; why the probe resolves but visible light doesn't.
- L5 exam-style ×2: the constant-density teaspoon register (1.14706e12 kg
  per 5 cm³); the density identity (V/A constant for A = 56 vs 238).
- L6 research ×2: derive ρ = 3u/(4πR₀³) from the radius law; the
  1911-bound honesty (41.3626 vs 6.98238 — why the bound could not and
  did not settle the size).
