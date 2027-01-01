# SEAT D SPEC — 5.4 'Thought Experiments Priced' (EXAM-GAP LANE RUN 65)

- id `mod-thought-experiments`, number '5.4', export `lessonMod5D`, part file
  `docs/research/mod-ch05-wip/part-mod5D.ts`, engine
  `docs/research/mod-ch05-wip/v-mod5D.ts`, harness
  `docs/research/mod-ch05-wip/check_mod5D.ts`.
- Quiz key PINNED **[1, 3, 2, 0, 0]**.
- prerequisites: ['mod-uncertainty-pair', 'mod-compton-kinematics']
  (5.3 resolves after assembly; mod-compton-kinematics is WRITTEN ch.4 —
  the photon-collision craft this lesson spends).
- sources: ['codata-2018', 'heisenberg-1927', 'openstax-up3-matter-waves', 'jee-main-2026-syllabus'].

OUTLINE (every number from pin_check_mod5.py GROUND):
1. THE MICROSCOPE PROBLEM: Heisenberg's gamma-ray microscope — to SEE the
   electron you must bounce light off it; to RESOLVE detail Δx you need
   λ ≤ Δx; to enter the objective the photon must arrive inside a cone of
   half-angle α. Definition callout (resolving power) + five-year-old line.
   The Rayleigh register: d = λ/(2·sinα).
2. THE KICK: the scattered photon came from the cone, so the electron's
   x-momentum is uncertain by Δp_x ≈ (h/λ)·sinα. ENGINE at λ = 10 pm,
   α = 60°: d = **5.773503e-12 m**, Δp_x = **5.738336e-23 kg·m/s**, product
   = **3.3130351e-34 J·s = h/2 exactly**. DERIVATION block: d·Δp_x =
   (λ/2sinα)(h sinα/λ) = h/2 ≥ ħ/2 — the microscope cannot beat the pair,
   and the ceiling is EXACT (>= 3 steps, result at block level).
3. THE TRADE INVARIANCE: λ = 1 pm, α = 60° → d = **5.773503e-13 m**,
   Δp_x = **5.738336e-22 kg·m/s**, product IDENTICAL h/2. Ten times sharper
   sight, ten times harder kick. The α dial: 30° → d = 1.0e-11 m (worse);
   90° → d = 5.0e-12 m (the best 10 pm can give). The microscope is not a
   bad tool — it is the pair itself speaking.
4. THE WHICH-PATH LEDGER (priced, not waved): watching the electron in the
   double slit needs light; 500-nm light carries p = 1.3252140e-27 kg·m/s =
   only **0.2453%** of a 1-eV electron's momentum (5.402748e-25 kg·m/s) —
   too soft to localize, the fringes survive but you see nothing; 10-pm
   X-rays carry **122.656×** that momentum — you learn the path, the kick
   erases the fringes. The complementarity ledger as ARITHMETIC.
   EXAMPLE block walking the two readings.
5. THE REAL EXPERIMENTS: Jönsson's electron double-slit (1961) — the
   fringes with matter; Tonomura's single-electron build-up (1989) — one
   dot at a time, the fringe pattern emerges; the Solvay Congress (1927),
   Bohr vs Einstein — the debates that forced the reading. The honest
   modern verdict: uncertainty is NOT instrument clumsiness; it is the
   wave grammar of 5.1-5.3 priced at every measurement.
6. THE CLOSING MAP: where this book goes next — the nucleus at first pass
   (ch.6) and the semiconductor register (ch.7); the deep books
   (quantum-mechanics, atomic, nuclear, solid-state) named as doors. The
   exam corner: JEE Main register named; the chapter's three formulas
   (λ = h/p; Δx·Δp ≥ h/4π; d = λ/2sinα) as the carry-out set.

FIGURE PLAN (>= 4 body figures):
F1 the gamma-ray microscope geometry (electron, scattered photon cone,
   objective half-angle α, the resolved spot d); F2 the trade-invariance
   panel (λ → λ/10: d sharpens ×10, the kick grows ×10, product h/2 both
   rows); F3 the which-path ledger (the two rows: 500 nm soft — fringes
   live; 10 pm hard — fringes die); F4 the single-electron build-up (dots →
   fringes, 1961/1989 register). SOLUTION FIGURES: exactly 3, on 3 distinct
   exercises.

EXERCISES (15: L1 2, L2 3, L3 3, L4 3, L5 2, L6 2; >= 4 exam-style):
- L1 concept ×2 (why seeing requires kicking; what complementarity claims).
- L2 the microscope arithmetic ×3: d at (10 pm, 60°) = 5.773503e-12 m;
  Δp_x = 5.738336e-23 kg·m/s; the product = h/2 = 3.3130351e-34 J·s.
- L3 the α dial ×3: d at 30° = 1.0e-11 m; d at 90° = 5.0e-12 m; why 90° is
  unreachable in a real lens (the cone edge).
- L4 exam-style ×3: the trade at 1 pm — d = 5.773503e-13 m, Δp_x =
  5.738336e-22, product h/2; the kick ratio 122.656 at 10 pm vs a 1-eV
  electron; the soft-light ratio 0.2453% at 500 nm.
- L5 exam-style ×2: the 1961/1989 experiment register (who saw what);
  the carry-out set — which formula answers "can we know path AND fringe?".
- L6 research ×2: derive d·Δp_x = h/2 from the cone geometry (the full
  chain, result at block level); explain in your own words why the
  microscope ceiling being EXACT (h/2) is the deep fact, not a defect.
