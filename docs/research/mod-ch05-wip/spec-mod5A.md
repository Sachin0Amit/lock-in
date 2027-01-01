# SEAT A SPEC — 5.1 'de Broglie's Matter Waves' (EXAM-GAP LANE RUN 65)

- id `mod-de-broglie-matter-waves`, number '5.1', export `lessonMod5A`,
  part file `docs/research/mod-ch05-wip/part-mod5A.ts`, engine
  `docs/research/mod-ch05-wip/v-mod5A.ts`, harness
  `docs/research/mod-ch05-wip/check_mod5A.ts`.
- Quiz key PINNED **[2, 4, 1, 3, 3]**.
- prerequisites: ['mod-photons-have-momentum', 'mod-bohrs-rescue'] (both WRITTEN).
- sources: ['codata-2018', 'de-broglie-1926-nobel', 'openstax-up3-matter-waves', 'jee-main-2026-syllabus'].

OUTLINE (the teaching order; every number from pin_check_mod5.py GROUND):
1. THE FLIP: ch.4 gave light a momentum $p = h/\\lambda$. de Broglie 1924
   flips it — a particle of momentum p carries a wave of $\\lambda = h/p$.
   Home-first: a marching band's rhythm travels with the band. The thesis
   register: 1924, Nobel 1929. Definition callout (matter wave) + the
   five-year-old line.
2. THE ELECTRON WAVELENGTH REGISTER: KE = eV → λ = 12.27/√V Å textbook form;
   engine values: 1 V → 12.264260 Å (name the 12.27 rounding once); 10 V →
   3.878299 Å; 50 V → 1.734428 Å; 54 V → 1.668954 Å; 100 V → 1.226426 Å;
   150 V → 1.001373 Å; 200 V → 0.867214 Å; 500 V → 0.548473 Å; 1000 V →
   0.387830 Å; λ = 1 Å exactly at 150.412 V. By KE: 1 eV → 12.264260 Å;
   1.5 eV → 10.013726 Å; 2 eV → 8.672141 Å. TABLE block: the V-scan.
3. THE MASS LADDER: same 1 V — proton 0.286211 Å (√(mp/me) = 42.850352,
   mp/me = 1836.15267; the exam-law λ ∝ 1/√m); proton at 100 V = 2.862114
   pm; α particle 0.143598 Å. Thermal register (300 K, kT = 0.025852 eV):
   neutron 1.778856 Å (why neutron diffraction sees lattices), electron
   76.2765 Å, He atom 0.892977 Å.
4. WHY WE DON'T SEE IT: dust 1e-9 kg at 1 m/s → 6.62607015e-25 m; bullet
   20 g at 300 m/s → 1.104345e-34 m; tennis 58 g at 30 m/s → 3.808086e-34 m;
   car 1000 kg at 10 m/s → 6.62607015e-38 m — smaller than anything
   measurable. The honesty: the law is universal; the wavelengths are not.
5. THE BOHR WAVE COUNT (de Broglie's own consistency): fit n wavelengths on
   one orbit — nλ = 2πr → mvr = nh/2π. Engine: v₁ = 2.1876913e6 m/s,
   p₁ = 1.992852e-24 kg·m/s, λ₁ = 3.324918 Å = 2πa₀ (identity to 1e-8);
   the KE route λ(13.6057 eV) = 3.324919 Å agrees. The stationary states
   are the standing-wave states. DERIVATION block (>= 3 steps, result at
   block level): nλ = 2πr → the Bohr quantization re-derived.
6. THE WAVE PACKAGE: phase velocity u = c²/v — engine 4.108236e10 m/s,
   u/c = 137.03599 = 1/α, u/v = 18778.86 (faster than light — and why that
   is honest: no information rides it); group velocity = the particle speed;
   the internal clock f = me·c²/h = 1.235589e20 Hz; the packet picture.
7. THE PHOTON CONTRAST + THE KICK LEDGER: 2 eV photon = 619.920992 nm vs
   2 eV electron = 8.672141 Å (ratio 714.8419 — same energy, a 700-fold
   wavelength gap); photon momenta 500 nm → 1.3252140e-27 kg·m/s, 10 pm →
   6.6260701e-23 kg·m/s; electron at 1 eV carries 5.402748e-25 kg·m/s;
   kick ratios 0.0024533 (visible) vs 122.656 (X-ray) — the trade 5.4 will
   price. EXAM corner: JEE Main Dual Nature register named.

FIGURE PLAN (>= 4 body figures, vivid warm palette, halo'd text):
F1 the marching-band → matter-wave analogy panel (a band marching with its
   rhythm drawn as a wave riding the band); F2 the λ-vs-V decay curve
   (12.264260/3.878299/1.734428/1.226426/0.548473 Å at 1/10/50/100/500 V,
   points marked, log-feel axis labels honest); F3 the mass ladder bar panel
   (electron/proton/α at 1 V + the three thermal rows); F4 the Bohr orbit
   with exactly one wavelength wrapped on n=1 (2πa₀ = 3.324918 Å marked) and
   n=2 with two. SOLUTION FIGURES: exactly 3, on 3 distinct exercises.

EXERCISES (15: L1 2, L2 3, L3 3, L4 3, L5 2, L6 2; >= 4 exam-style):
- L1 concept ×2 (what λ = h/p says; why dust hides its wave).
- L2 λ reads ×3: 100 V → 1.226426 Å; 2 eV electron → 8.672141 Å; the 1 Å
  voltage 150.412 V.
- L3 mass-ladder arithmetic ×3: λ_p at 100 V = 2.862114 pm via the 42.850352
  ratio; thermal neutron 1.778856 Å from kT = 0.025852 eV; the 714.8419
  photon/electron contrast at 2 eV.
- L4 Bohr wave-count arithmetic ×3: λ₁ = 3.324918 Å from p₁ = 1.992852e-24;
  the identity vs 2πa₀; the n=3 orbit radius 4.7610 Å? NO — pinned only:
  r₃ = 9a₀ = 4.762595e-10 m (9 × 5.29177210903e-11, computed) and how many
  wavelengths fit (3).
- L5 exam-style ×2: the phase-velocity ledger (u/c = 137.03599 = 1/α);
  the kick ratio 122.656 at 10 pm.
- L6 research ×2: derive λ = h/√(2meK) from KE = p²/2m AND show the
  12.27/√V form; why u = c²/v breaks no speed limit (information rides the
  group velocity).
