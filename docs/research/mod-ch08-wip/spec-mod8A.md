# SEAT A SPEC — 8.1 'The Duality Ledger' (EXAM-GAP LANE RUN 68, THE BOOK CLOSE)

- id `mod-the-duality-ledger`, number '8.1', export `lessonMod8A`, part `docs/research/mod-ch08-wip/part-mod8A.ts`, engine `v-mod8A.ts`, harness `check_mod8A.ts`.
- Quiz key PINNED **[2, 1, 3, 3, 4]**.
- prerequisites: ['mod-photons-have-momentum', 'mod-thought-experiments'] (both WRITTEN — ch.2.4, ch.5.4).
- sources: ['codata-2018', 'jee-main-2026-syllabus', 'neet-2026-syllabus', 'openstax-up3-matter-waves'].
  (If 'openstax-up3-matter-waves' looks wrong use the plain key 'codata-2018' plus
  'jee-main-2026-syllabus' + 'neet-2026-syllabus' — the sources array is free text
  keys; keep the codata + two exam keys at minimum.)

OUTLINE (every number from pin_check_mod8.py GROUND S1-S4):
1. THE ONE LEDGER: ch.7 closed the devices door; ch.8 steps back and opens the
   ledger the whole book has been writing — one world, two faces. Home-first:
   a coin that shows heads in one machine and tails in another, and BOTH
   readings are honest. Definition callout (wave-particle duality) + the
   five-year-old line.
2. LIGHT'S TWO FACES (the double experiment): the photoelectric face — light
   arrives as packets priced by E = hf; the price ladder re-priced: 500 nm →
   2.479684 eV, 400 nm → 3.099605 eV, 700 nm → 1.771203 eV (the hc = 1239.841984
   eV·nm register; the engine recomputes each); photon momentum p = h/λ at
   500 nm = 1.32521403e-27 kg·m/s [ch.2]. The wave face — Young's fringes:
   the same beam through two slits lands in stripes; the register: slits a
   few hundred nanometres wide [ch.5's sentence re-read]. TABLE: light's two
   faces (experiment / what it shows / the number it prices).
3. MATTER'S TWO FACES: the particle face — cathode-ray tracks, the charge-to-mass
   register (m_e = 9.1093837015e-31 kg); the wave face — Davisson-Germer:
   d = 1.65 Å, 2d = 1.82 Å, 44 V → λ = 1.848907 Å (NO first order), 48 V →
   1.770193 Å, the 50-degree detector register [ch.5 re-read]. The electron
   ladder re-priced: λ(Å) = 12.264260/√V — 1 V → 12.264260, 100 V → 1.226426,
   1000 V → 0.387830. Proton 1 V → 0.286211 Å; thermal neutron λ = 1.778856 Å
   (E = kT at 300 K) — crystals for neutrons too. DERIVATION block (>= 3 steps,
   result at block level): λ = h/√(2m eV) → the 12.264260 constant computed
   from the CODATA register.
4. THE LEDGER'S FOUR ENTRIES (one table, the whole chapter's spine):
   light-particle (photoelectric, 2.479684 eV at 500 nm); light-wave (two-slit
   fringes); matter-particle (the cloud-chamber track); matter-wave (DG,
   1.770193 Å at 48 V). Each row names the chapter that shipped it.
5. THE COMPTON WITNESS: λ_C = h/(m_e·c) = 2.426310238683092e-12 m — the
   photon's own wavelength as its momentum's ruler [ch.2 re-read]; X-ray
   doors: λ_min(50 kV) = 24.796840 pm [ch.4 re-read] — the same hc register
   pricing the electron's kinetic ledger.
6. THE EXAM REGISTER: JEE Main 'Dual Nature of Radiation and Matter' unit +
   NEET's photoelectric/DSR questions named; the pattern: one face per
   question, the trick is knowing WHICH face the setup shows.
7. HONESTY BEAT: duality is not a metaphor — it is the census of experiments;
   every claim in this lesson names its experiment. The two faces never
   quarrel: each experiment prices one face fully.

FIGURE PLAN (>= 4 body figures, vivid warm palette, halo'd text):
F1 the double-experiment panel (photoelectric face beside two-slit face, same
beam split); F2 the electron λ ladder (12.264260/√V drawn honestly — bars at
1/10/100/1000 V); F3 the DG geometry (the 1.65 Å rows, the 2d = 1.82 Bragg
register, the 48 V first order at the 50-degree detector); F4 the four-entry
ledger table drawn as a 2×2 map (light/matter × wave/particle, one experiment
+ one number per quadrant). SOLUTION FIGURES: exactly 3, on 3 distinct exercises.

EXERCISES (15: L1 2, L2 3, L3 3, L4 3, L5 2, L6 2; >= 4 exam-style):
L1 concept ×2 (what the ledger holds; why both faces are honest);
L2 photon prices ×3 (2.479684 eV at 500 nm; 1.771203 at 700; p = 1.32521403e-27);
L3 matter waves ×3 (λ at 100 V = 1.226426 Å; DG 48 V = 1.770193; proton 0.286211);
L4 registers ×4→3 (the 12.264260 constant derivation; λ_C 2.426310238683092e-12;
λ_min(50 kV) 24.796840 pm);
L5 exam-style ×2 (the four-entry census; the thermal neutron 1.778856 Å);
L6 research ×2 (derive the 12.264260 constant from CODATA; why no bench saw
electron fringes before 1927 — the 1.65 Å rows named).
