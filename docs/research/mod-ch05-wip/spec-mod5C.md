# SEAT C SPEC — 5.3 'The Uncertainty Pair' (EXAM-GAP LANE RUN 65)

- id `mod-uncertainty-pair`, number '5.3', export `lessonMod5C`, part file
  `docs/research/mod-ch05-wip/part-mod5C.ts`, engine
  `docs/research/mod-ch05-wip/v-mod5C.ts`, harness
  `docs/research/mod-ch05-wip/check_mod5C.ts`.
- Quiz key PINNED **[4, 4, 0, 2, 3]**.
- prerequisites: ['mod-de-broglie-matter-waves', 'mod-davisson-germer']
  (both resolve after assembly — within-chapter, earlier lessons).
- sources: ['codata-2018', 'heisenberg-1927', 'openstax-up3-matter-waves'].

OUTLINE (every number from pin_check_mod5.py GROUND):
1. THE PRICE TICKET: you can know where AND how fast — but the product has
   a floor. Heisenberg, 1927, age 25. Definition callout (the uncertainty
   principle: Δx·Δp ≥ ħ/2) + the five-year-old line ("squeezing a wave
   into a small box forces it to wiggle faster — the wiggle IS momentum
   spread"). The exam form h/4π — the exact identity ħ/2 = h/4π
   (5.2728591e-35 J·s, engine-pinned both ways).
2. WHY IT IS TRUE IN ONE PICTURE: a wave boxed to Δx must carry wavelengths
   from ~2Δx down; the momentum spread follows from p = h/λ. The single-slit
   demonstration: a = 1 µm, λ = 500 nm → sinθ₁ = 0.5, θ₁ = 30°, Δp_x =
   p·sinθ₁ = 6.6260701e-28 kg·m/s and a·Δp_x = **h exactly** (h ≥ ħ/2 —
   satisfied with a factor 4π to spare). DERIVATION block: the boxed-wave
   argument → Δx·Δp ≥ h/4π (>= 3 steps, result at block level).
3. THE ELECTRON IN AN ATOM (Δx = 1e-10 m): Δp_min = 5.2728591e-25 kg·m/s;
   KE_min = **0.952496 eV**; Δv = 5.788382e5 m/s (same order as the Bohr
   speed 2.1876913e6 — the estimate is honest to within a few ×).
4. THE NUCLEON IN A NUCLEUS (Δx = 1e-14 m): Δp_min = 5.2728591e-21 kg·m/s;
   KE_min = **51874.53 eV = 51.875 keV**; Δv = 3.152451e6 m/s =
   **1.051545% c**. THE IMPOSSIBILITY: squeeze an ELECTRON into the same
   box and it needs **95.250 MeV** — no beta spectrum ever showed such
   electrons; electrons cannot live in nuclei (the 1930s verdict, now one
   number deep). The honesty contrast: a nucleon in atom-sized box would
   need only 5.18745e-4 eV.
5. THE TOUR DE FORCE — HYDROGEN FROM NOTHING: set Δx = a₀, minimize
   E = (Δp)²/2me: Δp = ħ/a₀ = **1.992852e-24 kg·m/s** = me·v₁ exactly (the
   Bohr momentum, identity to 1e-8); KE = **13.605693 eV** = the Rydberg
   EXACTLY (engine rel dev 9.0436e-9). The uncertainty principle does not
   just limit knowledge — it prices the ground state. EXAMPLE block.
6. THE ENERGY-TIME PAIR: ΔE·Δt ≥ ħ/2. The natural linewidth: τ = 1e-8 s →
   ΔE = ħ/(2τ) = 5.2728591e-27 J = **3.290962e-8 eV**; Δf = ΔE/h =
   **7.957747e6 Hz** ≈ 8.0 MHz — every spectral line is born this wide.
   (A short lifetime cannot fake a pure tone.)
7. WHY YOUR ROOM LOOKS CLASSICAL: dust (m = 1e-9 kg) localized to 1 µm
   wobbles by Δv = **5.2728591e-20 m/s** — unmeasurable; ħ is tiny. The
   exam corner: JEE/NEET order-of-magnitude register named.

FIGURE PLAN (>= 4 body figures):
F1 the boxed-wave picture (a wave squeezed into a box, short-λ components
   sketched in); F2 the single-slit geometry (a, θ₁, the spreading fan,
   sinθ₁ = 0.5 → 30° marked); F3 the confinement-estimate bar panel (0.952
   eV electron-atom / 51.875 keV nucleon-nucleus / 95.250 MeV electron-
   nucleus — log-feel honest labels); F4 the linewidth sketch (the natural
   line shape, Δf ≈ 7.957747e6 Hz marked) OR the Δx·Δp floor hyperbola
   (choose one, reference it). SOLUTION FIGURES: exactly 3, on 3 distinct
   exercises.

EXERCISES (15: L1 2, L2 3, L3 3, L4 3, L5 2, L6 2; >= 4 exam-style):
- L1 concept ×2 (what the pair floors; why the slit broadens a beam).
- L2 the atom box ×3: Δp_min = 5.2728591e-25 kg·m/s at 1 Å; KE_min =
  0.952496 eV; Δv = 5.788382e5 m/s.
- L3 the nucleus box ×3: Δp_min = 5.2728591e-21 at 10 fm; KE nucleon =
  51.875 keV; the electron verdict 95.250 MeV.
- L4 exam-style ×3: the hydrogen estimate — Δp = ħ/a₀ = 1.992852e-24 and
  KE = 13.605693 eV; the linewidth Δf = 7.957747e6 Hz at τ = 1e-8 s; the
  slit product a·Δp_x = h for a = 1 µm, λ = 500 nm.
- L5 exam-style ×2: the exam-form identity ħ/2 = h/4π (5.2728591e-35);
  the proton wobble 3.152451e6 m/s = 1.051545% c.
- L6 research ×2: derive KE_min = ħ²/(8·me·Δx²)? NO — keep the pinned
  form: derive KE_min = (ħ/2)²/(2·me·Δx²) and evaluate at 1 Å →
  0.952496 eV; explain why a short lifetime broadens a line (ΔE·Δt ≥ ħ/2).
