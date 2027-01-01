# SEAT B SPEC — 5.2 'Davisson-Germer: The Electron Diffracts' (EXAM-GAP LANE RUN 65)

- id `mod-davisson-germer`, number '5.2', export `lessonMod5B`, part file
  `docs/research/mod-ch05-wip/part-mod5B.ts`, engine
  `docs/research/mod-ch05-wip/v-mod5B.ts`, harness
  `docs/research/mod-ch05-wip/check_mod5B.ts`.
- Quiz key PINNED **[2, 1, 2, 4, 0]**.
- prerequisites: ['mod-de-broglie-matter-waves', 'mod-photons-have-momentum']
  (5.1 resolves after assembly; both are this chapter / earlier WRITTEN).
- sources: ['codata-2018', 'davisson-germer-1927', 'openstax-up3-matter-waves', 'neet-2026-syllabus'].

OUTLINE (every number from pin_check_mod5.py GROUND):
1. THE STORY: 1925, the accident — liquid air splits the nickel target and
   polishes it into big crystals; 1927, the intentional experiment. A beam
   of 54-eV electrons hits a nickel single crystal; a detector walks a
   circular arc; at a detector angle of 50° the collected current SPIKES.
   Electrons are doing what X-rays do. Definition callout (elastic
   scattering peak) + five-year-old line.
2. THE PREDICTION: de Broglie's arithmetic at 54 V — engine λ = 12.264260/
   √54 = **1.668954 Å**. THE BRAGG READ: the crystal planes sit at 65° to
   the beam (φ = (180° − 50°)/2 — the detector-angle identity 180° − 2φ);
   d = 0.91 Å; λ = 2d·sinφ = **1.649480 Å**. Agreement within **1.16%** —
   the honest number, never "exact". DERIVATION block: the detector-angle
   identity + the Bragg path difference 2d·sinφ (>= 3 steps, result at
   block level).
3. THE VOLTAGE SCAN (the clincher): move the accelerating voltage and the
   peak WALKS the arc exactly as λ = 12.264260/√V says: 44 V → 1.848907 Å —
   LARGER than 2d = 1.82 Å, so sinφ > 1 has NO solution: the curve goes
   FLAT, the famous empty read; the onset where λ = 2d is **45.408 V**;
   48 V → 1.770193 Å; 54 V → the 50° peak; 59 V → 1.596671 Å; 64 V →
   1.533032 Å. No second order at 54 V: sinφ₂ = λ/d = 1.833887 > 1.
   TABLE block: V → λ → predicted peak.
4. THE MODEL-GEOMETRY HONESTY: the naive asin(λ/2d) model gives φ =
   66.475° → detector angle 47.050°, not 50° — a ~3° gap from refraction by
   the crystal's inner potential; the 65°/50° pair is the textbook register;
   NAME the correction, never hide it.
5. THE FAMILY PORTRAIT: G.P. Thomson's foil rings the same year (1927) —
   transmission through many tiny crystals gives circles, not one peak;
   Davisson + G.P. Thomson share the 1937 Nobel; Stern's helium-on-LiF
   diffraction (1930) carries it to whole atoms; neutron diffraction rides
   λ(300 K) = 1.778856 Å into crystallography.
6. THE USE: the electron microscope — λ(100 kV) = 3.878299 pm
   non-relativistic; the honest relativistic read pc = 334.957 keV →
   λ = 3.70144 pm; optical limit ≈ 250 nm vs EM ≈ 0.1 nm → about 2500×
   better (name the "about"). The exam corner: NEET/JEE Dual Nature named.

FIGURE PLAN (>= 4 body figures):
F1 the DG apparatus schematic (gun → collimated beam → Ni crystal → detector
   on the arc, the 50° marked); F2 the Bragg geometry (the planes at 65°,
   the two rays, the path difference 2d·sinφ); F3 the intensity-vs-angle
   panel (the 54 V curve peaking at 50°, the 44 V flat curve drawn beneath);
   F4 the λ-vs-V scan with the 45.408 V onset marked and the "no solution"
   region shaded. SOLUTION FIGURES: exactly 3, on 3 distinct exercises.

EXERCISES (15: L1 2, L2 3, L3 3, L4 3, L5 2, L6 2; >= 4 exam-style):
- L1 concept ×2 (what the 50° spike means; why 44 V shows no peak).
- L2 the Bragg read ×3: λ = 2d·sin65° = 1.649480 Å; the detector identity
  180° − 2×65° = 50°; the predicted-vs-measured 1.16% gap.
- L3 the scan arithmetic ×3: λ at 59 V = 1.596671 Å; the onset voltage
  45.408 V; why there is no second order at 54 V (sinφ₂ = 1.833887).
- L4 exam-style ×3: λ at 64 V = 1.533032 Å + the peak's direction of walk
  (up-angle as V grows); the 48 V read 1.770193 Å; the relativistic EM
  λ = 3.70144 pm at 100 kV from pc = 334.957 keV.
- L5 exam-style ×2: the EM resolution ratio ≈ 2500 (250 nm vs 0.1 nm);
  the neutron-diffraction wavelength 1.778856 Å at 300 K.
- L6 research ×2: derive the detector-angle identity 180° − 2φ from equal
  angles at the plane; explain WHY the liquid-air accident sharpened the
  beam (polycrystal → single crystal: many random planes wash the peak).
