# SEAT BRIEF — fchem 3.5 'The Bohr Model Worked and Its Limits' (export lessonFchem305, file part-fchem305.ts)

Output: `docs/research/fchem-ch03-wip/part-fchem305.ts`, export `lessonFchem305`.

## Identity (exact)
- id `fchem-bohr-limits`, number `3.5`, title `The Bohr Model Worked and Its Limits`
- concepts: `['The Bohr model's successes', 'The photoelectric effect', 'de Broglie's matter waves', 'The Heisenberg uncertainty principle', 'Why orbits become orbitals', 'Zeeman and Stark splitting']`
- objectives: credit the model's real successes; run the uncertainty and de Broglie arithmetic on pinned numbers; explain honestly why the orbit picture must become the orbital picture.
- prerequisites: `['fchem-bohr-spectrum']`
- sources: `['ncert-class11-chem-u2', 'openstax-chem2e-ch6']`

## Pinned numbers (EVERY one engine-checked; do not introduce others)
- Planck constant $h = 6.626 \\times 10^{-34}$ J·s.
- Uncertainty: $\\Delta x \\cdot \\Delta p \\geq h/4\\pi$. Electron located to Δx = $10^{-10}$ m (atomic size) ⇒ Δp ≥ $5.27 \\times 10^{-25}$ kg·m/s; Δv = Δp/m = $5.27 \\times 10^{-25} / 9.109 \\times 10^{-31} = 5.79 \\times 10^{5}$ m/s — over a quarter of the Bohr orbital speed $2.18 \\times 10^{6}$ m/s (ratio 0.27): the classical trajectory collapses.
- de Broglie: $\\lambda = h/mv$. Electron at $10^{6}$ m/s ⇒ λ = $6.626 \\times 10^{-34} / (9.109 \\times 10^{-31} \\times 10^{6}) = 7.27 \\times 10^{-10}$ m = 0.727 nm — atomic-scale, observable in diffraction (Davisson–Germer 1927). Cricket ball 0.15 kg at 40 m/s ⇒ λ = $1.10 \\times 10^{-34}$ m — unobservable.
- Photon pocket knife: E(eV) = 1240/λ(nm): E(400) = 3.10 eV; E(500) = 2.48 eV; E(700) = 1.77 eV.
- Photoelectric: $KE_{max} = h\\nu - W_0$. A 400 nm photon on a metal with $W_0 = 2.00$ eV ⇒ KE = 1.10 eV; threshold wavelength λ0 = 1240/2.00 = 620 nm.
- Bohr speed (the 3.2 pin reused): $2.18 \\times 10^{6}$ m/s for n=1.
- Qualitative-only (NO invented numbers): Zeeman splitting (magnetic), Stark splitting (electric), the two-electron repulsion term that breaks the Bohr solution for He, ψ² as probability density, the orbital not a path.

## Arc (write ~6,900 words)
1. Opening: give the model its full credit first — the hydrogen spectrum, the radii, the ionization pin all landed.
2. The photoelectric effect: light carrying quanta; the threshold and KE walk on the pinned numbers; why it made Bohr's quantisation respectable.
3. de Broglie's matter waves: the electron's own wavelength on the pinned walk; the cricket-ball contrast; diffraction as the wave evidence (Davisson–Germer).
4. Heisenberg's uncertainty: the Δx/Δp/Δv walk; the honest punchline — the uncertainty in the electron's speed exceeds a quarter of the orbital speed itself, so a classical orbit is not a statement the atom allows.
5. Zeeman and Stark: the magnetic/electric splitting that the Bohr model could only patch, never predict (qualitative, no numbers).
6. The helium failure: one extra electron and the closed-form orbit dies — the model's honest epitaph.
7. Orbits become orbitals: ψ² probability clouds; the address from 3.3 re-read as the surviving picture; the ladder climbs on (the hand-off to the periodic-table chapter).

## Figures (body SVG ≥ 3 + 1 raster; solution SVGs where they aid)
- RASTER (embed after the uncertainty paragraph): src `/figures/foundation-chemistry/fchem-3-5-motion.webp` — alt: a tiny glowing particle racing along a dotted curve as blurred ghost positions with speed streaks, a stopwatch silhouette nearby; caption asserts structure only.
- SVG (i) the uncertainty walk map: Δx bar, Δp/Δv arithmetic boxes landing on $5.79 \\times 10^{5}$ m/s vs the orbital speed $2.18 \\times 10^{6}$ m/s (the 0.27 ratio).
- SVG (ii) de Broglie comparison: electron 0.727 nm (atomic-scale bar) vs cricket ball $1.10 \\times 10^{-34}$ m (invisible speck) — log-scale honest bars.
- SVG (iii) orbits→orbitals panel: three orbit circles fading into a probability cloud with ψ² labelled.
- Solution SVG candidates: the threshold-wavelength walk; the KE ledger for the photoelectric question.
- Quiz key EXACT: `[1, 3, 2, 0, 1]`.
- Exercises L1/L3/L5 × 2, fully worked; answers from the pins.
